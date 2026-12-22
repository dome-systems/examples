import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { Approvals, mayDecide, verifyWebhook, visitors } from "../src/lib/approvals.ts";
import { personFrom } from "../src/lib/people.ts";

const theo = { sub: "theo", name: "Theo", role: "office-admin" };
const nadia = { sub: "nadia", name: "Nadia", role: "therapist" };
const june = { sub: "june", name: "June", role: "supervisor" };
const ask = (id, who, patient_id = "P-201") => ({ id, tool: "t", patient_id, reason: "r", requester: { sub: who.sub, name: who.name } });
const link = (id) => ({ action_url: `https://dome.test/?t=${id}` });

test("notices match their own request, in any order", () => {
  const a = new Approvals();
  a.notice("two", link("two")); // arrives before the request is saved
  a.add(ask("one", theo));
  a.add(ask("two", nadia));
  assert.equal(a.get("one").status, "sending");
  assert.equal(a.get("two").action_url, "https://dome.test/?t=two");
  a.notice("one", link("one"));
  assert.equal(a.get("one").action_url, "https://dome.test/?t=one");
});

test("the decision link never leaves the server", () => {
  const a = new Approvals();
  a.add(ask("one", theo));
  a.notice("one", link("one"));
  assert.ok(!JSON.stringify(a.list(june)).includes("dome.test"));
});

test("people see their own requests, supervisors see all", () => {
  const a = new Approvals();
  a.add(ask("one", theo));
  a.add(ask("two", nadia));
  assert.deepEqual([theo, june].map((p) => a.list(p).length), [1, 2]);
});

test("only a supervisor decides, and never their own request", () => {
  assert.ok(mayDecide(june, ask("one", theo)));
  assert.ok(!mayDecide(nadia, ask("one", theo)));
  assert.ok(!mayDecide(june, ask("one", june)));
});

test("a used or late request is closed", () => {
  const a = new Approvals();
  a.add(ask("one", theo));
  a.notice("one", { ...link("one"), expires_at: new Date(Date.now() - 1).toISOString() });
  assert.equal(a.list(theo)[0].status, "expired");
  a.add(ask("two", theo));
  a.set("two", "used");
  assert.equal(a.open("theo", "t", "P-201"), undefined);
});

test("requests survive a restart", () => {
  const file = join(mkdtempSync(join(tmpdir(), "kc-")), "a.json");
  new Approvals(file).add(ask("one", theo));
  assert.equal(new Approvals(file).get("one").patient_id, "P-201");
});

test("only a signed, recent webhook is accepted", () => {
  const key = Buffer.from("a-test-signing-key");
  const secret = `whsec_${key.toString("base64")}`;
  const at = 1_800_000_000;
  const headers = (body, t = at) => new Headers({ "webhook-id": "m1", "webhook-timestamp": String(t), "webhook-signature": `v1,AAAA v1,${createHmac("sha256", key).update(`m1.${t}.${body}`).digest("base64")}` });
  assert.ok(verifyWebhook(headers("{}"), "{}", secret, at * 1000));
  assert.ok(!verifyWebhook(headers("{}"), '{"x":1}', secret, at * 1000));
  assert.ok(!verifyWebhook(headers("{}"), "{}", secret, (at + 301) * 1000));
  assert.ok(!verifyWebhook(new Headers(), "{}", secret, at * 1000));
});

test("a person without a known group has no role", () => {
  assert.equal(personFrom({ sub: "x", groups: ["constructor"] }), null);
  assert.equal(personFrom({ sub: "x", groups: ["supervisors"] }).role, "supervisor");
});

test("a reset clears the list, and an open request comes back when it is asked for again", () => {
  const a = new Approvals();
  a.add(ask("one", theo));
  a.notice("one", link("one"));
  a.add(ask("two", theo, "P-202"));
  a.set("two", "used");
  a.reset();
  assert.equal(a.list(june).length, 0);
  assert.equal(a.get("two"), undefined);
  const open = a.open("theo", "t", "P-201");
  assert.equal(open.action_url, "https://dome.test/?t=one", "Dome sends one notice, so keep it");
  a.show(open.id);
  assert.equal(a.list(june).length, 1);
});

/** A public site with a shared cache. `asks` is a visitor signed in as Theo whose call Dome paused. */
function site() {
  const kept = new Map();
  const v = visitors({ load: async (k) => structuredClone(kept.get(k)), save: async (k, x) => void kept.set(k, structuredClone(x)) });
  const asks = async (browser, callId, patient_id = "P-201") => {
    const id = await v.first("theo", "t", patient_id, callId);
    const mine = await v.list(browser);
    mine.add(ask(id, theo, patient_id));
    await v.keep(browser, mine);
    return id;
  };
  const sees = async (browser) => (await v.list(browser)).list(june).map((r) => r.status);
  return { v, asks, sees };
}

test("two visitors asking for the same patient both reach June, from one notice", async () => {
  const { v, asks, sees } = site();
  assert.equal(await asks("a", "one"), "one");
  assert.equal(await asks("b", "two"), "one", "Dome sends no notice for the second call");
  assert.equal(await asks("b", "three", "P-202"), "three", "another patient is another request");
  await v.notice("one", link("one"));
  assert.deepEqual(await sees("a"), ["waiting"]);
  assert.deepEqual(await sees("b"), ["sending", "waiting"]);
  assert.equal((await v.list("b")).get("one").action_url, "https://dome.test/?t=one");
});

test("one decision answers both visitors, and the next call is a new request", async () => {
  const { v, asks, sees } = site();
  await asks("a", "one");
  await asks("b", "two");
  await v.notice("one", link("one"));
  await v.answer("one", { status: "approved", decided_by: "June" });
  assert.deepEqual([await sees("a"), await sees("b")], [["approved"], ["approved"]]);
  assert.equal(await asks("b", "three"), "three");
});

test("one visitor's reset leaves the other's request alone", async () => {
  const { v, asks, sees } = site();
  await asks("a", "one");
  await asks("b", "two");
  const mine = await v.list("a");
  mine.reset();
  await v.keep("a", mine);
  await v.notice("one", link("one"));
  assert.deepEqual([await sees("a"), await sees("b")], [[], ["waiting"]]);
});

test("a request that ran out is not waited for again", async () => {
  const { v, asks } = site();
  await asks("a", "one");
  await v.notice("one", { ...link("one"), expires_at: new Date(Date.now() - 1).toISOString() });
  assert.equal(await asks("b", "two"), "two");
});

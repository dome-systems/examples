import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { Approvals, mayDecide, verifyWebhook } from "../src/lib/approvals.ts";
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

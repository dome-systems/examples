import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { afterEach, test } from "node:test";
import { isCurator, loans, LOAN, verifyWebhook } from "../src/loans.ts";

const ambrose = { sub: "a", name: "Ambrose", groups: ["registrars"], token: "ta" };
const cordelia = { sub: "c", name: "Cordelia", groups: ["curators"], token: "tc" };
const teapot = { object_id: "H-07", borrower: "Port Lomas Museum", weeks: 4 };
const real = globalThis.fetch;
afterEach(() => (globalThis.fetch = real));

/** A store, and a gateway that answers in the order given. */
function desk(...answers) {
  const kept = new Map();
  const book = loans({ load: async (k) => structuredClone(kept.get(k)), save: async (k, v) => void kept.set(k, structuredClone(v)) });
  let n = 0;
  const call = async (tool, args) => ({ kind: "tool", tool, arguments: args, request_id: `r${++n}`, ...answers.shift() });
  const ask = (browser = "b1", args = teapot) => book.watch(browser, ambrose, call)(LOAN, args);
  const notice = (id) => book.heard({ event_type: "escalation.judgment.create", correlation: { trace_id: id }, data: { action_url: `https://dome.test/d?t=${id}`, judgment_id: `j-${id}` } });
  return { book, ask, notice };
}
const paused = { outcome: "waiting" };
const old = { outcome: "refused", reason: "denied by escalation" };

test("a paused loan reaches the curator, is decided in Dome, and is spent once", async () => {
  const { book, ask, notice } = desk(paused, { outcome: "returned" }, paused);
  await ask();
  assert.equal((await book.list("b1", cordelia))[0].ready, false);
  await notice("r1");
  const sent = [];
  globalThis.fetch = async (url, init) => (sent.push([url, init.headers["x-dome-act-as"], String(init.body)]), new Response("This request was approved"));
  assert.equal((await book.decide("b1", cordelia, "r1", "approve")).status, 200);
  assert.deepEqual(sent, [["https://dome.test/d", "tc", "t=r1&verdict=approve"]]);
  await ask();
  assert.equal((await book.list("b1", cordelia))[0].status, "used");
  await ask();
  assert.deepEqual((await book.list("b1", cordelia)).map((l) => [l.id, l.status]), [["r3", "waiting"], ["r1", "used"]]);
});

test("only a curator in the same browser decides", async () => {
  const { book, ask, notice } = desk(paused);
  await ask();
  await notice("r1");
  assert.equal((await book.decide("b1", ambrose, "r1", "approve")).status, 403);
  assert.equal((await book.decide("b2", cordelia, "r1", "approve")).status, 404);
  assert.deepEqual(await book.list("b2", cordelia), []);
  assert.ok(!isCurator(ambrose));
  assert.ok(!JSON.stringify(await book.list("b1", cordelia)).includes("dome.test"), "the link stays on the server");
});

test("after a reset, or in another browser, the same loan finds its one notice", async () => {
  const { book, ask, notice } = desk(paused, paused, paused);
  await ask();
  await notice("r1");
  await book.reset("b1");
  assert.deepEqual(await book.list("b1", cordelia), []);
  for (const browser of ["b1", "b2"]) {
    await ask(browser);
    const [loan] = await book.list(browser, cordelia);
    assert.deepEqual([loan.id, loan.ready], ["r1", true]);
  }
});

test("an old refusal is asked again, and the curator's own no is passed on", async () => {
  const first = desk(old, paused);
  assert.equal((await first.ask()).outcome, "waiting");

  const { book, ask, notice } = desk(paused, old, paused);
  await ask();
  await notice("r1");
  await book.heard({ event_type: "escalation.judgment.resolve", data: { judgment_id: "j-r1", verdict: "deny" } });
  assert.equal((await book.list("b1", cordelia))[0].status, "denied", "decided in Dome");
  assert.equal((await ask()).outcome, "refused");
  assert.equal((await ask()).outcome, "waiting");
});

test("a delivery needs a fresh, correct signature", () => {
  const secret = `whsec_${Buffer.from("key").toString("base64")}`;
  const at = Math.floor(Date.now() / 1000);
  const headers = (t, sig) => new Headers({ "webhook-id": "1", "webhook-timestamp": String(t), "webhook-signature": `v1,${sig}` });
  const sign = (t) => createHmac("sha256", "key").update(`1.${t}.{}`).digest("base64");
  assert.ok(verifyWebhook(headers(at, sign(at)), "{}", secret));
  assert.ok(!verifyWebhook(headers(at, sign(at)), "{ }", secret));
  assert.ok(!verifyWebhook(headers(at - 600, sign(at - 600)), "{}", secret));
});

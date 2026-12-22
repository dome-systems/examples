import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { test } from "node:test";
import { relay, signSlack } from "../src/lib/relay.ts";

const key = Buffer.from("a-test-key-of-some-length");
const env = { slackSigningSecret: "s", channelId: "C1", domeUrl: "https://dome.test/hook", domeSecret: `whsec_${key.toString("base64")}` };

function slack(payload, { secret = "s", at = Math.floor(Date.now() / 1000) } = {}) {
  const raw = JSON.stringify(payload);
  return [raw, new Headers({ "x-slack-request-timestamp": String(at), "x-slack-signature": signSlack(secret, String(at), raw) })];
}
const mention = (event = {}) => ({ type: "event_callback", event_id: "Ev1", event: { type: "app_mention", channel: "C1", user: "U1", ts: "1.2", text: "hi", ...event } });
const never = () => assert.fail("must not call Dome");

test("matches Slack's published signature example", () => {
  const body = "token=xyzz0WbapA4vBCDEFasx0q6G&team_id=T1DC2JH3J&team_domain=testteamnow&channel_id=G8PSS9T3V&channel_name=foobar&user_id=U2CERLKJA&user_name=roadrunner&command=%2Fwebhook-collect&text=&response_url=https%3A%2F%2Fhooks.slack.com%2Fcommands%2FT1DC2JH3J%2F397700885554%2F96rGlfmibIGlgcZRskXaIFfN&trigger_id=398738663015.47445629121.803a0bc887a14d10d2c447fce8b6703c";
  assert.equal(signSlack("8f742231b10e8888abcd99yyyzzz85a5", "1531420618", body), "v0=a2114d57b48eac39b9ad189dd8316235a7b4a8d21a10bd27519666489c69b503");
});

test("refuses a forged or old request", async () => {
  assert.equal((await relay(...slack(mention(), { secret: "x" }), env, never)).status, 401);
  assert.equal((await relay(...slack(mention(), { at: 1000 }), env, never)).status, 401);
});

test("answers Slack's URL check", async () => {
  assert.deepEqual((await relay(...slack({ type: "url_verification", challenge: "abc" }), env, never)).body, { challenge: "abc" });
});

test("skips bots, other channels, and other events", async () => {
  for (const event of [{ bot_id: "B1" }, { channel: "C2" }, { type: "message" }]) {
    const { status, body } = await relay(...slack(mention(event)), env, never);
    assert.equal(status, 200);
    assert.ok(body.ignored);
  }
});

test("signs the forwarded mention the way Dome expects", async () => {
  let sent;
  const send = async (url, init) => ((sent = { url, ...init }), Response.json({ run_id: "r1" }, { status: 202 }));
  assert.deepEqual(await relay(...slack(mention()), env, send), { status: 200, body: { run_id: "r1", duplicate: false } });
  const h = sent.headers;
  assert.equal(h["webhook-id"], "Ev1");
  assert.equal(h["webhook-signature"], `v1,${createHmac("sha256", key).update(`Ev1.${h["webhook-timestamp"]}.${sent.body}`).digest("base64")}`);
  assert.equal(JSON.parse(sent.body).thread_ts, "1.2");
});

test("asks Slack to retry when Dome does not accept", async () => {
  assert.equal((await relay(...slack(mention()), env, async () => new Response("", { status: 429 }))).status, 502);
});

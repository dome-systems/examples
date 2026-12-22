import assert from "node:assert/strict";
import { test } from "node:test";
import { handlePostTool } from "../src/lib/post-tool.ts";

const env = { toolToken: "t", slackBotToken: "xoxb-test" };
const call = (args, name = "post_message") => JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } });
const never = () => assert.fail("Slack must not be called");

test("only the right token gets in", async () => {
  assert.equal((await handlePostTool(call({}), "wrong", env, never, never)).status, 401);
  assert.equal((await handlePostTool(call({}), null, env, never, never)).status, 401);
  assert.equal((await handlePostTool(call({}), "", {}, never, never)).status, 503);
});

test("without a bot token it keeps the message and calls nobody", async () => {
  const kept = [];
  const { body } = await handlePostTool(call({ channel: "C1", text: "hi" }), "t", { toolToken: "t" }, (p) => kept.push(p), never);
  assert.equal(body.result.isError, false);
  assert.deepEqual([kept[0].channel, kept[0].sent], ["C1", false]);
});

test("a post cannot notify the whole channel", async () => {
  let sent;
  const slack = async (_, init) => ((sent = JSON.parse(init.body)), Response.json({ ok: true, ts: "1.2" }));
  const { body } = await handlePostTool(call({ channel: "C1", text: "<!channel> drill & bits", thread_ts: "9.9" }), "t", env, () => {}, slack);
  assert.equal(sent.text, "&lt;!channel&gt; drill &amp; bits");
  assert.equal(sent.thread_ts, "9.9");
  assert.equal(body.result.structuredContent.ts, "1.2");
});

test("Slack's reason for a failure reaches the agent", async () => {
  const { body } = await handlePostTool(call({ channel: "C1", text: "hi" }), "t", env, never, async () => Response.json({ ok: false, error: "not_in_channel" }));
  assert.equal(body.result.isError, true);
  assert.match(body.result.structuredContent.error, /not_in_channel/);
});

import { timingSafeEqual } from "node:crypto";

/**
 * A one-tool MCP server that posts to Slack as Borrow Bot.
 *
 * It does what it is asked: which channel is allowed is decided by a Rule in
 * Dome, before a call gets here. Only Dome can call it, with a shared token.
 */
export type Post = { at: string; channel: string; text: string; thread_ts?: string; sent: boolean; question?: string };
export type PostEnv = { toolToken?: string; slackBotToken?: string };

const TOOL = {
  name: "post_message",
  description: "Post one plain-text message to a Slack channel, as Borrow Bot.",
  inputSchema: {
    type: "object",
    properties: {
      channel: { type: "string", description: "Channel ID, for example C0123456789" },
      text: { type: "string", description: "The message" },
      thread_ts: { type: "string", description: "Reply in this thread" },
    },
    required: ["channel", "text"],
  },
};

const sameToken = (given: string, expected: string) => {
  const [a, b] = [Buffer.from(given), Buffer.from(expected)];
  return a.length === b.length && timingSafeEqual(a, b);
};
/** Slack reads <...> as a link or a mention. Escaped, a message cannot notify a whole channel. */
const plain = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function handlePostTool(raw: string, token: string | null, env: PostEnv, record: (post: Post) => void, send: typeof fetch = fetch): Promise<{ status: number; body?: unknown }> {
  if (!env.toolToken) return { status: 503, body: { error: "set POST_TOOL_TOKEN" } };
  if (!sameToken(token ?? "", env.toolToken)) return { status: 401, body: { error: "unauthorized" } };
  let message;
  try {
    message = JSON.parse(raw);
  } catch {
    return { status: 400, body: { jsonrpc: "2.0", id: null, error: { code: -32700, message: "invalid JSON" } } };
  }
  // A notification has no id and expects no answer.
  if (message?.id === undefined) return { status: 202 };
  const ok = (result: unknown) => ({ status: 200, body: { jsonrpc: "2.0", id: message.id, result } });
  const fail = (code: number, text: string) => ({ status: 200, body: { jsonrpc: "2.0", id: message.id, error: { code, message: text } } });
  const answer = (value: Record<string, unknown>, isError = false) => ok({ content: [{ type: "text", text: JSON.stringify(value) }], structuredContent: value, isError });

  if (message.method === "initialize") {
    return ok({ protocolVersion: message.params?.protocolVersion ?? "2025-06-18", capabilities: { tools: {} }, serverInfo: { name: "borrow-bot-slack", version: "0.1.0" } });
  }
  if (message.method === "ping") return ok({});
  if (message.method === "tools/list") return ok({ tools: [TOOL] });
  if (message.method !== "tools/call") return fail(-32601, "unknown method");
  if (message.params?.name !== TOOL.name) return fail(-32602, "unknown tool");

  const { channel, text, thread_ts } = message.params.arguments ?? {};
  if (typeof channel !== "string" || typeof text !== "string" || !text.trim() || text.length > 3000) return answer({ error: "channel and text are required" }, true);
  const post = { at: new Date().toISOString(), channel, text, ...(typeof thread_ts === "string" && thread_ts ? { thread_ts } : {}) };

  // No Slack app yet: keep the message for the test page.
  if (!env.slackBotToken) {
    record({ ...post, sent: false });
    return answer({ ok: true, note: "Dry run. Set SLACK_BOT_TOKEN to post to Slack." });
  }
  try {
    const res = await send("https://slack.com/api/chat.postMessage", {
      method: "POST",
      headers: { authorization: `Bearer ${env.slackBotToken}`, "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({ channel, text: plain(text), thread_ts: post.thread_ts, unfurl_links: false }),
      signal: AbortSignal.timeout(10_000),
    });
    // Slack answers 200 for most failures and puts the reason in the body.
    const slack = await res.json();
    if (!slack.ok) return answer({ error: `Slack refused the message: ${slack.error}` }, true);
    record({ ...post, sent: true });
    return answer({ ok: true, ts: slack.ts });
  } catch {
    return answer({ error: "Slack could not be reached" }, true);
  }
}

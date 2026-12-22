import { randomInt, randomUUID } from "node:crypto";
import { remember } from "@/lib/posts";
import { relay, relayEnv, signSlack } from "@/lib/relay";

/**
 * Sends the relay a mention signed the way Slack signs one, so the path into
 * Dome can be tested before a Slack app exists. It signs with the real
 * secret, so it answers only on this computer: not in a deployed copy, and not
 * through the public tunnel that Slack uses to reach the relay.
 */
export async function POST(req: Request) {
  const host = (req.headers.get("host") ?? "").replace(/:\d+$/, "");
  if (process.env.NODE_ENV === "production" || !["localhost", "127.0.0.1"].includes(host)) return Response.json({ error: "not found" }, { status: 404 });
  const env = relayEnv();
  if (!env) return Response.json({ error: "Fill in .env.local, then restart the app." }, { status: 503 });

  const { text, mode, event_id } = await req.json();
  if (typeof text !== "string" || !text.trim() || text.length > 1000) return Response.json({ error: "Write a message of up to 1,000 characters." }, { status: 400 });

  const now = String(Math.floor(Date.now() / 1000));
  const id = typeof event_id === "string" ? event_id : `Ev${randomUUID()}`;
  // Slack gives every message its own timestamp, so two tests never share a thread.
  const ts = `${now}.${String(randomInt(1_000_000)).padStart(6, "0")}`;
  const body = JSON.stringify({
    type: "event_callback",
    event_id: id,
    event: { type: "app_mention", channel: env.channelId, user: "U_TEST", ts, text },
  });
  const secret = mode === "forged" ? "not-the-signing-secret" : env.slackSigningSecret;
  const headers = new Headers({ "x-slack-request-timestamp": now, "x-slack-signature": signSlack(secret, now, body) });
  const result = await relay(body, headers, env);
  if (result.body.run_id) remember(ts, text);
  return Response.json({ event_id: id, ...result });
}

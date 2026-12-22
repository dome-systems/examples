import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Slack signs requests its own way, and a Dome webhook trigger accepts only
 * Standard Webhooks signatures. This relay checks the first and writes the second.
 * It makes no decisions: what the agent may do is decided by Rules in Dome.
 */
export type RelayEnv = {
  slackSigningSecret: string;
  channelId: string;
  domeUrl: string;
  domeSecret: string;
};

export type RelayResult = { status: number; body: Record<string, unknown> };

const FIVE_MINUTES = 5 * 60;

export function signSlack(secret: string, timestamp: string, rawBody: string) {
  return `v0=${createHmac("sha256", secret).update(`v0:${timestamp}:${rawBody}`).digest("hex")}`;
}

export function verifySlack(secret: string, headers: Headers, rawBody: string, now = Date.now()) {
  const timestamp = headers.get("x-slack-request-timestamp") ?? "";
  // Reject old requests, so a captured one cannot be replayed later.
  if (!/^\d+$/.test(timestamp) || Math.abs(now / 1000 - Number(timestamp)) > FIVE_MINUTES) return false;
  const expected = Buffer.from(signSlack(secret, timestamp, rawBody));
  const given = Buffer.from(headers.get("x-slack-signature") ?? "");
  return expected.length === given.length && timingSafeEqual(expected, given);
}

export function signDome(secret: string, id: string, timestamp: string, body: string) {
  const key = Buffer.from(secret.replace(/^whsec_/, ""), "base64");
  return `v1,${createHmac("sha256", key).update(`${id}.${timestamp}.${body}`).digest("base64")}`;
}

export async function relay(rawBody: string, headers: Headers, env: RelayEnv, send: typeof fetch = fetch): Promise<RelayResult> {
  if (!verifySlack(env.slackSigningSecret, headers, rawBody)) return { status: 401, body: { error: "invalid Slack signature" } };

  let payload;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return { status: 400, body: { error: "invalid JSON" } };
  }
  // Slack sends this once, when you save the request URL.
  if (payload.type === "url_verification") return { status: 200, body: { challenge: payload.challenge } };

  const event = payload.event;
  // Answer 200 to anything we skip. Any other status makes Slack retry it.
  if (payload.type !== "event_callback" || event?.type !== "app_mention") return { status: 200, body: { ignored: "not a mention" } };
  if (event.bot_id) return { status: 200, body: { ignored: "posted by a bot" } };
  if (event.channel !== env.channelId) return { status: 200, body: { ignored: "another channel" } };

  // This becomes the first message of the agent's run.
  const body = JSON.stringify({
    channel: event.channel,
    thread_ts: event.thread_ts ?? event.ts,
    message: event.text,
  });
  const timestamp = String(Math.floor(Date.now() / 1000));
  let response;
  try {
    response = await send(env.domeUrl, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        // Slack's own event ID. If Slack retries, Dome sees a repeat and starts nothing.
        "webhook-id": payload.event_id,
        "webhook-timestamp": timestamp,
        "webhook-signature": signDome(env.domeSecret, payload.event_id, timestamp, body),
      },
      body,
      // Slack waits three seconds for an answer.
      signal: AbortSignal.timeout(2500),
    });
  } catch {
    return { status: 502, body: { error: "Dome could not be reached" } };
  }
  const answer = await response.json().catch(() => ({}));
  if (!response.ok) return { status: 502, body: { error: "Dome refused the webhook", dome_status: response.status } };
  return { status: 200, body: { run_id: answer.run_id || null, duplicate: answer.duplicate ?? false } };
}

export function relayEnv(): RelayEnv | null {
  const { SLACK_SIGNING_SECRET, SLACK_CHANNEL_ID, DOME_WEBHOOK_URL, DOME_WEBHOOK_SECRET } = process.env;
  if (!SLACK_SIGNING_SECRET || !SLACK_CHANNEL_ID || !DOME_WEBHOOK_URL || !DOME_WEBHOOK_SECRET) return null;
  return { slackSigningSecret: SLACK_SIGNING_SECRET, channelId: SLACK_CHANNEL_ID, domeUrl: DOME_WEBHOOK_URL, domeSecret: DOME_WEBHOOK_SECRET };
}

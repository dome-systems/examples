import { relay, relayEnv } from "@/lib/relay";

/** The request URL to give Slack: https://<your address>/api/slack/events */
export async function POST(req: Request) {
  const env = relayEnv();
  if (!env) return Response.json({ error: "the relay is not configured" }, { status: 503 });
  // The signature covers the exact bytes Slack sent, so read text, not JSON.
  const { status, body } = await relay(await req.text(), req.headers, env);
  return Response.json(body, { status });
}

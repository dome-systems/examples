import { setting } from "@/lib/setting";
import { verifyWebhook } from "@/lib/approvals";
import { notice } from "@/lib/store";

/** Dome posts here when a call pauses for review. This is the one route open to the internet. */
export async function POST(req: Request) {
  const secret = setting("DOME_APPROVALS_SECRET");
  if (!secret) return Response.json({ error: "Set DOME_APPROVALS_SECRET." }, { status: 503 });
  const body = await req.text();
  if (!verifyWebhook(req.headers, body, secret)) return Response.json({ error: "invalid signature" }, { status: 401 });
  const event = JSON.parse(body);
  const id = event.correlation?.trace_id;
  if (event.event_type === "escalation.judgment.create" && id && event.data?.action_url) {
    await notice(id, { action_url: event.data.action_url, expires_at: event.data.expires_at });
  }
  return Response.json({ ok: true });
}

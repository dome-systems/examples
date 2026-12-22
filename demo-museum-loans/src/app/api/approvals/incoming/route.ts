import { setting } from "@dome-demos/kit/server";
import { loans, verifyWebhook } from "@/loans";
import { store } from "@/store";

/** Dome posts here when a loan is paused or decided. This is the one route that needs to be public. */
export async function POST(req: Request) {
  const secret = setting("DOME_APPROVALS_SECRET");
  if (!secret) return Response.json({ error: "Set DOME_APPROVALS_SECRET." }, { status: 503 });
  const body = await req.text();
  if (!verifyWebhook(req.headers, body, secret)) return Response.json({ error: "invalid signature" }, { status: 401 });
  await loans(store).heard(JSON.parse(body));
  return Response.json({ ok: true });
}

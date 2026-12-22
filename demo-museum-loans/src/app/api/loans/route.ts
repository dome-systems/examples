import { setting } from "@dome-demos/kit/server";
import { auth } from "@/auth";
import { loans } from "@/loans";
import { browser, store } from "@/store";

const fail = (error: string, status: number) => Response.json({ error }, { status });

/** `here` says whether this app can record decisions, or whether that happens in Dome. */
export async function GET() {
  const who = await auth.session();
  if (!who) return fail("Sign in again.", 401);
  return Response.json({ here: !!setting("DOME_APPROVALS_SECRET"), loans: await loans(store).list(await browser(), who) });
}

export async function POST(req: Request) {
  const who = await auth.session();
  if (!who) return fail("Sign in again.", 401);
  const { id, verdict } = await req.json().catch(() => ({}));
  if (typeof id !== "string" || (verdict !== "approve" && verdict !== "deny")) return fail("Choose a loan, and approve or deny it.", 400);
  const { status, error } = await loans(store).decide(await browser(), who, id, verdict);
  return error ? fail(error, status) : Response.json({ ok: true });
}

import { mayDecide } from "@/lib/approvals";
import { session } from "@/lib/session";
import { browser } from "@/lib/cache";
import { answered, approvals, keep } from "@/lib/store";

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function GET() {
  const who = await session();
  return who ? Response.json({ requests: (await approvals(await browser())).list(who.person) }) : fail("Sign in again.", 401);
}

/** Record a supervisor's decision in Dome, with their own token. Requests start in the chat: see src/lib/access.ts. */
export async function POST(req: Request) {
  const who = await session();
  if (!who) return fail("Sign in again.", 401);
  const body = await req.json();

  const id = await browser();
  const mine = await approvals(id);
  const request = mine.get(String(body.id));
  if (!request) return fail("Request not found.", 404);

  if (body.action === "decide") {
    if (!mayDecide(who.person, request)) return fail("Only a supervisor can decide, and never their own request.", 403);
    if (body.verdict !== "approve" && body.verdict !== "deny") return fail("Unknown verdict.", 400);
    if (request.status !== "waiting" || !request.action_url) return fail("This request is no longer waiting.", 409);
    const link = new URL(request.action_url);
    const res = await fetch(link.origin + link.pathname, {
      method: "POST",
      headers: { "x-dome-act-as": who.token },
      body: new URLSearchParams({ t: link.searchParams.get("t") ?? "", verdict: body.verdict }),
    });
    const page = await res.text();
    const recorded = body.verdict === "approve" ? "This request was approved" : "This request was denied";
    if (!res.ok || !page.includes(recorded)) return fail("Dome did not record the decision. Try again.", 502);
    const status = body.verdict === "approve" ? "approved" : "rejected";
    mine.set(request.id, status, who.person.name);
    await Promise.all([keep(id, mine), answered(request.id, status, who.person.name)]);
    return Response.json({ ok: true });
  }
  return fail("Unknown action.", 400);
}

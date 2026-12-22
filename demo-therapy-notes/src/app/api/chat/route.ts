import { requestAccess, redeem } from "@/lib/access";
import { browser } from "@/lib/cache";
import { converse, DomeError, type Said, type Step } from "@/lib/dome";
import { session } from "@/lib/session";
import { approvals } from "@/lib/store";

export const maxDuration = 90;

const fail = (error: string, status: number) => Response.json({ error }, { status });

/** The browser sends the chat with every message, so check its shape. It is only ever what the visitor says was said. */
function read(chat: unknown): Said[] | undefined {
  if (!Array.isArray(chat) || JSON.stringify(chat).length > 100_000) return;
  if (!chat.every((m) => m && ["user", "assistant"].includes(m.role) && typeof m.text === "string")) return;
  return chat.slice(-20).map(({ role, text }) => ({ role, text }));
}

/**
 * Answer a chat ({ said }), or carry on after a supervisor's decision ({ said, after }).
 * Nothing is stored here. Answers as one JSON object per line: each step as it
 * happens, then the reply.
 */
export async function POST(req: Request) {
  const signedIn = await session();
  if (!signedIn) return fail("Sign in again.", 401);
  const body = await req.json().catch(() => ({}));
  // A conversation is about one patient, or it is the person's general one.
  const thread = body.thread;
  if (typeof thread !== "string" || !/^(P-\d+|general)$/.test(thread)) return fail("Unknown conversation.", 400);
  const said = read(body.said);
  if (!said) return fail("That chat could not be read. Clear it and try again.", 400);
  const who = { ...signedIn, browser: await browser() };

  const last = said[said.length - 1];
  const request = typeof body.after === "string" ? (await approvals(who.browser)).get(body.after) : undefined;
  if (typeof body.after === "string") {
    if (request?.requester.sub !== who.person.sub) return fail("Request not found.", 404);
    // An approval that was used is marked "used", so it cannot carry on twice.
    if (!["approved", "rejected"].includes(request.status)) return fail("Nothing to carry on with.", 409);
  } else if (last?.role !== "user" || !last.text.trim() || last.text.length > 1000) {
    return fail("Send a message of up to 1,000 characters.", 400);
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (line: object) => {
        try {
          controller.enqueue(encoder.encode(`${JSON.stringify(line)}\n`));
        } catch {
          // The person moved on.
        }
      };
      const onStep = (step: Step) => send({ step });
      try {
        let decision;
        if (request) {
          const result = request.status === "rejected" ? ("rejected" as const) : await redeem(who, request);
          if (result !== "rejected") onStep(result);
          decision = { tool: request.tool, patient_id: request.patient_id, result };
        }
        const reply = await converse({
          token: who.token,
          role: who.person.role,
          patient: thread === "general" ? undefined : thread,
          said,
          decision,
          onStep,
          requestAccess: (tool, patient_id, reason) => requestAccess(who, tool, patient_id, reason),
        });
        send({ reply });
      } catch (err) {
        if (!(err instanceof DomeError)) console.error(err);
        send({ error: err instanceof DomeError ? err.message : "The gateway could not be reached." });
      }
      try {
        controller.close();
      } catch {
        // Already closed.
      }
    },
  });
  return new Response(stream, { headers: { "content-type": "application/x-ndjson", "cache-control": "no-store" } });
}

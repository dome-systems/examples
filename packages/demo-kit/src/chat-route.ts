import "server-only";
import { DomeError } from "./gateway";
import type { Said, Step } from "./types";

type Who = { sub: string };

/** For a demo where nobody signs in. */
export const visitor = async (): Promise<Who> => ({ sub: "visitor" });

/** The browser sends the chat with every message, so check its shape. It is only ever what the visitor says was said. */
function read(chat: unknown): Said[] | undefined {
  if (!Array.isArray(chat) || JSON.stringify(chat).length > 300_000) return;
  const fits = chat.every((m) => m && ["user", "assistant"].includes(m.role) && typeof m.text === "string" && (m.steps === undefined || (Array.isArray(m.steps) && m.steps.every((s: unknown) => s && typeof s === "object"))));
  const last = chat[chat.length - 1];
  if (!fits || last?.role !== "user" || !last.text.trim() || last.text.length > 1000) return;
  return chat.slice(-20);
}

/**
 * For app/api/chat/route.ts. Nothing is stored: the browser sends the chat so far,
 * and gets one JSON object per line back, each step as it happens and then the reply.
 * `session` says who is asking: auth.session, or visitor when nobody signs in.
 */
export function chatRoutes<W extends Who>(session: () => Promise<W | null>, reply: (chat: { who: W; said: Said[]; onStep: (step: Step) => void }) => Promise<string>) {
  const fail = (error: string, status: number) => Response.json({ error }, { status });

  return {
    async POST(req: Request) {
      const who = await session();
      if (!who) return fail("Sign in again.", 401);
      const said = read((await req.json().catch(() => ({})))?.said);
      if (!said) return fail("Send a message of up to 1,000 characters.", 400);

      const encoder = new TextEncoder();
      return new Response(
        new ReadableStream({
          async start(controller) {
            const send = (line: object) => {
              try {
                controller.enqueue(encoder.encode(`${JSON.stringify(line)}\n`));
              } catch {
                // The person moved on.
              }
            };
            try {
              send({ reply: await reply({ who, said, onStep: (step) => send({ step }) }) });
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
        }),
        { headers: { "content-type": "application/x-ndjson", "cache-control": "no-store" } },
      );
    },
  };
}

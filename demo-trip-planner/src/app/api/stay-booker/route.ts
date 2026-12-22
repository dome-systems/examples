import { DomeError } from "@dome-demos/kit/server";
import { answer, fromDome } from "@/stay-booker";

export const maxDuration = 90;

/** The stay booker's door. It speaks A2A, the open protocol for one agent calling another. */
export async function POST(req: Request) {
  const token = await fromDome(req.headers.get("authorization")).catch(() => null);
  if (!token) return Response.json({ error: "This agent only answers Dome." }, { status: 401 });

  const { id = null, method, params } = await req.json().catch(() => ({}));
  const fail = (code: number, message: string) => Response.json({ jsonrpc: "2.0", id, error: { code, message } });
  if (method !== "message/send") return fail(-32601, "Only message/send is supported.");
  const parts: { text?: string }[] = params?.message?.parts ?? [];
  const request = parts.flatMap((p) => p.text ?? []).join("\n").slice(0, 2000);
  if (!request) return fail(-32602, "Send some text.");

  try {
    const { reply, steps } = await answer(request, token);
    return Response.json({
      jsonrpc: "2.0",
      id,
      // The steps are extra. They let the demo show what this agent did.
      result: { kind: "message", role: "agent", messageId: crypto.randomUUID(), parts: [{ kind: "text", text: reply }, { kind: "data", data: { steps } }] },
    });
  } catch (err) {
    if (!(err instanceof DomeError)) console.error(err);
    return fail(-32603, err instanceof DomeError ? err.message : "The stay booker could not finish.");
  }
}

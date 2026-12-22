import "server-only";
import { setting } from "./setting";
import { NEEDS_APPROVAL } from "./approvals";
import type { Role } from "./people";

/**
 * The app's only route to a tool or a model. Both go through the Dome gateway
 * with the agent's key and the signed-in person's token. There is no provider
 * key here, and no direct call to the records.
 */
export type ToolStep = {
  kind: "tool";
  tool: string;
  arguments: Record<string, unknown>;
  /** What the gateway did. Read from its response, never from model prose. */
  outcome: "returned" | "refused" | "blocked" | "waiting" | "error";
  /** Exactly what crossed the gateway, when anything did. */
  received?: unknown;
  reason?: string;
  /** The gateway's ID for this call. */
  request_id?: string;
};
/** One call to the model: what it asked for next, or that it wrote the answer. */
export type ModelStep = { kind: "model"; model: string; asked: string[]; tokens?: number };
export type Step = ToolStep | ModelStep;

type Message = Record<string, unknown> & { role: string };
type Schema = { type?: string; properties?: object; required?: string[] };
type ToolCall = { id: string; function: { name: string; arguments: string } };

export class DomeError extends Error {}

function config(person: string) {
  const url = setting("DOME_GATEWAY_URL")?.replace(/\/$/, "");
  const token = setting("DOME_AGENT_TOKEN");
  if (!url || !token) throw new DomeError("Set DOME_GATEWAY_URL and DOME_AGENT_TOKEN in .env.local, then restart the app.");
  return { url, headers: { authorization: `Bearer ${token}`, "x-dome-act-as": person, "content-type": "application/json", accept: "application/json, text/event-stream" } };
}

async function rpc(person: string, method: string, params: unknown) {
  const { url, headers } = config(person);
  const res = await fetch(`${url}/mcp`, {
    method: "POST",
    headers,
    body: JSON.stringify({ jsonrpc: "2.0", id: crypto.randomUUID(), method, params }),
  });
  const text = await res.text();
  // Streamable HTTP may answer as JSON or as a single server-sent event.
  const json = text.startsWith("{") ? text : (text.match(/^data: (.*)$/m)?.[1] ?? "{}");
  return { status: res.status, request_id: res.headers.get("x-request-id") ?? undefined, body: JSON.parse(json) };
}

export async function callTool(person: string, tool: string, args: Record<string, unknown>): Promise<ToolStep> {
  const { status, body, request_id } = await rpc(person, "tools/call", { name: tool, arguments: args });
  if (body.error || status >= 400) {
    const reason = body.error?.data?.reason ?? body.error?.message ?? `HTTP ${status}`;
    const waiting = body.error?.data?.escalation?.final_outcome === "pending";
    return { kind: "tool", tool, arguments: args, outcome: waiting ? "waiting" : "refused", reason, request_id };
  }
  const result = body.result ?? {};
  const received = result.structuredContent ?? result.content;
  // A guard block is not a JSON-RPC error: the gateway replaces the tool's result with this text.
  if (result.isError && result.content?.[0]?.text === "Tool blocked by Guards.") {
    return { kind: "tool", tool, arguments: args, outcome: "blocked", reason: result.content[0].text, request_id };
  }
  return { kind: "tool", tool, arguments: args, outcome: result.isError ? "error" : "returned", received, request_id };
}

const SYSTEM = `You are the assistant at Kettle & Couch, a small therapy practice. Patients are known by number, such as P-201.

Use the tools for every fact. To compare sessions, read the notes of each one first: the list only has themes.
Dome decides what each person may open, not you. When someone asks for something, make the call and report what happened. If it is refused or blocked, say so in one sentence and do not try another route.
Some fields arrive as [REDACTED] or are missing. That is expected: do not guess at them, and do not mention them.

get_billing_contact and get_patient_identity need a supervisor's approval. Call one only when the person asks for those details, or needs them for what they want to do. If they have not said why, ask them first. If the call waits, say that June, the supervisor, has been asked, and that you will carry on here when June answers. When approved details arrive, give the person the ones they need for what they are doing, and say what to do next.

Answer in at most four short sentences of plain text, with no Markdown. Do not mention tool names.`;

const JOB: Record<Role, string> = {
  therapist: "You are talking to a therapist, who prepares for sessions. Call the patient \"the client\".",
  "office-admin": "You are talking to the office admin, who fixes billing and scheduling problems. Look up the billing problem when they mention one.",
  supervisor: "You are talking to the clinical supervisor.",
};

const wireName = (tool: string) => tool.replace(/[^a-zA-Z0-9_-]/g, "__");

export type Said = { role: "user" | "assistant"; text: string };
type Conversation = {
  token: string;
  role: Role;
  patient?: string;
  said: Said[];
  /** A supervisor's decision on an earlier call. Approved, it carries that call's result. */
  decision?: { tool: string; patient_id: string; result: ToolStep | "rejected" };
  onStep: (step: Step) => void;
  /** Runs a call that needs approval, so the app can remember who asked and why. */
  requestAccess: (tool: string, patient_id: string, reason: string) => Promise<ToolStep>;
};

/** What the model is told about a call: what the gateway returned, or why it returned nothing. */
function forModel(step: ToolStep) {
  if (step.outcome === "waiting") return { status: "waiting for the supervisor", note: step.reason };
  return step.received ?? { [step.outcome]: step.reason };
}

export async function converse({ token, role, patient, said, decision, onStep, requestAccess }: Conversation): Promise<string> {
  const { url, headers } = config(token);
  const listed = await rpc(token, "tools/list", {});
  if (listed.body.error) throw new DomeError(listed.body.error.message);
  const catalog: { name: string; description?: string; inputSchema?: Schema }[] = listed.body.result?.tools ?? [];

  // Model APIs do not accept "/" in a function name; Dome tool names use it.
  const wire = new Map(catalog.map((t) => [wireName(t.name), t.name]));
  const tools = catalog.map((t) => {
    const schema: Schema = t.inputSchema ?? { type: "object", properties: {} };
    // The supervisor reads the reason. It stays in this app and is not sent to the tool.
    const parameters = NEEDS_APPROVAL.includes(t.name)
      ? { ...schema, properties: { ...schema.properties, reason: { type: "string", description: "Why the person needs it, in one short sentence, using only what they said" } }, required: [...(schema.required ?? []), "reason"] }
      : schema;
    return { type: "function", function: { name: wireName(t.name), description: t.description, parameters } };
  });

  const messages: Message[] = [
    { role: "system", content: `${SYSTEM}\n\n${JOB[role]}${patient ? ` This conversation is about patient ${patient}.` : ""}` },
    ...said.map((m) => ({ role: m.role, content: m.text })),
  ];
  if (decision) {
    // Continue as if the paused call had just finished.
    const { tool, patient_id, result } = decision;
    const call = { id: "after_decision", type: "function", function: { name: wireName(tool), arguments: JSON.stringify({ patient_id, reason: "Decided by June" }) } };
    messages.push(
      { role: "user", content: `June has ${result === "rejected" ? "rejected" : "approved"} the request about patient ${patient_id}. Carry on.` },
      { role: "assistant", content: null, tool_calls: [call] },
      { role: "tool", tool_call_id: call.id, content: JSON.stringify(result === "rejected" ? { rejected: "June rejected this request." } : forModel(result)) },
    );
  }
  const model = setting("DOME_MODEL") ?? "demo-model";

  for (let turn = 0; turn < 8; turn++) {
    const res = await fetch(`${url}/v1/chat/completions`, { method: "POST", headers, body: JSON.stringify({ model, messages, tools, max_tokens: 700 }) });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new DomeError(body.error?.message ?? `Model call failed with HTTP ${res.status}`);

    const message = body.choices?.[0]?.message;
    const calls: ToolCall[] = message?.tool_calls ?? [];
    onStep({ kind: "model", model: body.model ?? model, asked: calls.map((c) => wire.get(c.function.name) ?? c.function.name), tokens: body.usage?.total_tokens });
    if (!calls.length) return message?.content || "I have nothing to add.";

    messages.push(message);
    for (const call of calls) {
      const tool = wire.get(call.function.name) ?? call.function.name;
      let args: Record<string, unknown> = {};
      try {
        args = JSON.parse(call.function.arguments || "{}");
      } catch {
        // The tool reports what is missing.
      }
      const step = NEEDS_APPROVAL.includes(tool) ? await requestAccess(tool, String(args.patient_id ?? ""), String(args.reason ?? "")) : await callTool(token, tool, args);
      onStep(step);
      messages.push({ role: "tool", tool_call_id: call.id, content: JSON.stringify(forModel(step)) });
    }
  }
  return "I stopped after eight steps without finishing. Try a narrower question.";
}

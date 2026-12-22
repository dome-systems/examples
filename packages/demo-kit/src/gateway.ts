import "server-only";
import { Agent, fetch } from "undici";
import { setting } from "./setting";
import type { AgentStep, ModelStep, Step, ToolStep } from "./types";

/** A problem to show the person as it is. Never put a key in one. */
export class DomeError extends Error {}

export type Message = Record<string, unknown> & { role: string };
export type Tool = { name: string; description?: string; inputSchema?: object };
type Call = { id: string; function: { name: string; arguments: string } };

// Recent versions of Node send requests to one host over a single HTTP/2 connection,
// and hold each POST until the one before it has finished. Agents that work at the
// same time, or that call each other, need their own connections.
const dispatcher = new Agent({ allowH2: false, headersTimeout: 90_000 });

type Options = {
  /** The agent's key. */
  key?: string;
  /** The signed-in person's token. Dome checks it, and Rules can read it. */
  person?: string;
  /** Joins several agents' calls into one story in the audit log. */
  activity?: string;
  /** The agent's name, when a demo shows more than one. */
  by?: string;
};

/** A gateway with safe tool names says hotel__refund_booking__65fb0b. Rules and people say hotel/refund_booking. */
export const plainName = (tool: string) => tool.replace(/^(.+?)__(.+)__[0-9a-f]{6}$/, "$1/$2");

/**
 * An app's only route to tools, models, and other agents. Every call goes
 * through the Dome gateway with the agent's key. The app holds no model key and
 * no tool credential.
 */
export function gateway({ key = setting("DOME_AGENT_TOKEN"), person, activity, by }: Options = {}) {
  const url = setting("DOME_GATEWAY_URL")?.replace(/\/$/, "");
  if (!url || !key) throw new DomeError("Set the gateway address and agent key in .env.local, then restart the app.");
  const headers: Record<string, string> = {
    authorization: `Bearer ${key}`,
    "content-type": "application/json",
    accept: "application/json, text/event-stream",
    ...(person && { "x-dome-act-as": person }),
    ...(activity && { "x-dome-activity-id": activity }),
  };

  async function rpc(path: string, method: string, params: unknown) {
    const res = await fetch(path, { dispatcher, method: "POST", headers, body: JSON.stringify({ jsonrpc: "2.0", id: crypto.randomUUID(), method, params }) });
    const text = await res.text();
    // The gateway may answer as JSON or as one server-sent event.
    const json = text.startsWith("{") ? text : (text.match(/^data: (.*)$/m)?.[1] ?? "{}");
    return { status: res.status, request_id: res.headers.get("x-request-id") ?? undefined, body: JSON.parse(json) };
  }
  const why = (status: number, error?: { message?: string; data?: { reason?: string } }) => error?.data?.reason ?? error?.message ?? `HTTP ${status}`;

  return {
    async listTools(): Promise<Tool[]> {
      const { status, body } = await rpc(`${url}/mcp`, "tools/list", {});
      if (body.error || status >= 400) throw new DomeError(why(status, body.error));
      return body.result?.tools ?? [];
    },

    async callTool(tool: string, args: Record<string, unknown> = {}): Promise<ToolStep> {
      const { status, body, request_id } = await rpc(`${url}/mcp`, "tools/call", { name: tool, arguments: args });
      const step = { kind: "tool" as const, tool: plainName(tool), arguments: args, request_id, by, activity };
      const needs = body.error?.data;
      if (needs?.type === "dome.credential_required") {
        return { ...step, outcome: "unconnected", connect_url: needs.provision_url, connect_until: needs.expires_at, reason: `${needs.connection} is not connected for this person. The app shows them a button to connect it` };
      }
      if (body.error || status >= 400) {
        const waiting = body.error?.data?.escalation?.final_outcome === "pending";
        return { ...step, outcome: waiting ? "waiting" : "refused", reason: why(status, body.error) };
      }
      const result = body.result ?? {};
      // A guard replaces a tool's result with this text. It is not a JSON-RPC error.
      if (result.isError && result.content?.[0]?.text === "Tool blocked by Guards.") return { ...step, outcome: "blocked", reason: result.content[0].text };
      return { ...step, outcome: result.isError ? "error" : "returned", received: result.structuredContent ?? result.content };
    },

    async callModel(body: { model: string; messages: Message[]; tools?: object[]; max_tokens: number }): Promise<{ step: ModelStep; message?: Message & { content?: string; tool_calls?: Call[] } }> {
      const res = await fetch(`${url}/v1/chat/completions`, { dispatcher, method: "POST", headers, body: JSON.stringify({ ...body, tools: body.tools?.length ? body.tools : undefined }) });
      const answer: any = await res.json().catch(() => ({}));
      if (!res.ok) {
        const reason = answer.error?.message ?? `HTTP ${res.status}`;
        return { step: { kind: "model", outcome: stopped(res.status), asked: [], reason, by } };
      }
      const choice = answer.choices?.[0];
      // A guard block is a normal answer with nothing in it, and this reason.
      if (choice?.finish_reason === "content_filter" && !choice.message?.content) return { step: { kind: "model", outcome: "blocked", asked: [], reason: "content_filter", by } };
      const message = choice?.message;
      const asked = (message?.tool_calls ?? []).map((c: Call) => c.function.name);
      return { step: { kind: "model", outcome: "answered", model: answer.model, asked, tokens: answer.usage?.total_tokens, by }, message };
    },

    /** Ask another agent, by its ID. Dome checks the Rules, then passes the person and the chain of agents along. */
    async callAgent(agent: { id: string; name: string }, request: string): Promise<AgentStep> {
      const { status, body } = await rpc(`${url}/a2a/${agent.id}`, "message/send", {
        message: { kind: "message", role: "user", messageId: crypto.randomUUID(), parts: [{ kind: "text", text: request }] },
      });
      const step = { kind: "agent" as const, agent: agent.name, request };
      if (body.error || status >= 400) return { ...step, outcome: status === 403 || body.error?.data?.reason ? "refused" : "error", reason: why(status, body.error) };
      const parts: { text?: string; data?: { steps?: Step[] } }[] = body.result?.parts ?? body.result?.status?.message?.parts ?? [];
      return { ...step, outcome: "answered", reply: parts.flatMap((p) => p.text ?? []).join("\n"), steps: parts.flatMap((p) => p.data?.steps ?? []) };
    },
  };
}

export type Gateway = ReturnType<typeof gateway>;

/** Why Dome stopped a model call. */
function stopped(status: number): ModelStep["outcome"] {
  if (status === 429) return "limited";
  return status === 401 || status === 403 ? "refused" : "error";
}

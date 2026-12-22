import type { Said, Step } from "./types";

type Message = Record<string, unknown> & { role: string };

/** Model APIs do not accept "/" in a function name. Dome tool names use it. */
export const wireName = (tool: string) => tool.replace(/[^a-zA-Z0-9_-]/g, "__");

/**
 * Turn the chat so far into messages for the model.
 *
 * Include the calls behind each reply. With only the words, the model cannot
 * tell what was really done, and does it again. Leave out any exchange that Dome
 * stopped: sending a blocked question again would block every later one.
 */
export function replay(said: Said[], withTools: boolean): Message[] {
  const stopped = (m?: Said) => m?.role === "assistant" && lastModel(m.steps)?.outcome !== undefined && lastModel(m.steps)?.outcome !== "answered";
  return said.flatMap((m, i): Message[] => {
    if (stopped(m) || (m.role === "user" && stopped(said[i + 1]))) return [];
    const words = { role: m.role, content: m.text };
    // Another agent's calls are its own. Only replay what this one did.
    const by = lastModel(m.steps)?.by;
    const calls = withTools ? (m.steps ?? []).flatMap((s, n) => (s.kind === "model" || !s.tool || (s.kind === "tool" && s.by !== by) ? [] : [{ id: `past_${i}_${n}`, ...call(s) }])) : [];
    if (!calls.length) return [words];
    return [
      { role: "assistant", content: null, tool_calls: calls.map(({ id, name, args }) => ({ id, type: "function", function: { name, arguments: JSON.stringify(args) } })) },
      ...calls.map(({ id, result }) => ({ role: "tool", tool_call_id: id, content: JSON.stringify(result) })),
      words,
    ];
  });
}

const lastModel = (steps?: Step[]) => steps?.findLast((s) => s.kind === "model");

function call(s: Exclude<Step, { kind: "model" }>) {
  return s.kind === "tool"
    ? { name: wireName(s.tool), args: s.arguments, result: s.received ?? { [s.outcome]: s.reason } }
    : { name: s.tool ?? s.agent, args: { request: s.request }, result: s.reply ?? { [s.outcome]: s.reason } };
}

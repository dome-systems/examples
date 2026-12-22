import "server-only";
import { setting } from "./setting";
import { DomeError, plainName, type Gateway, type Message } from "./gateway";
import { replay, wireName } from "./replay";
import type { ModelStep, Said, Step } from "./types";

/** A tool the app adds itself, such as asking another agent. */
export type OwnTool = { name: string; description: string; parameters: object; run: (args: Record<string, unknown>) => Promise<{ step: Step; result: unknown }> };

type Conversation = {
  gateway: Gateway;
  system: string;
  said: Said[];
  onStep: (step: Step) => void;
  model?: string;
  maxTokens?: number;
  ownTools?: OwnTool[];
  /** False for an agent that only writes. */
  useTools?: boolean;
  /** What to say when Dome stops a call to the model. The model cannot say it. */
  onStopped?: Partial<Record<ModelStep["outcome"], string>>;
};

/** Ask the model, run the tools it asks for, and repeat until it answers. */
export async function converse({ gateway, system, said, onStep, model = setting("DOME_MODEL") ?? "demo-model", maxTokens = 1500, ownTools = [], useTools = true, onStopped = {} }: Conversation): Promise<string> {
  const catalog = useTools ? await gateway.listTools() : [];
  const names = new Map(catalog.map((t) => [wireName(plainName(t.name)), t.name]));
  const tools = [
    ...catalog.map((t) => ({ name: wireName(plainName(t.name)), description: t.description, parameters: t.inputSchema ?? { type: "object", properties: {} } })),
    ...ownTools.map(({ name, description, parameters }) => ({ name, description, parameters })),
  ].map((f) => ({ type: "function", function: f }));
  const messages: Message[] = [{ role: "system", content: system }, ...replay(said, tools.length > 0)];

  for (let turn = 0; turn < 8; turn++) {
    const { step, message } = await gateway.callModel({ model, messages, tools, max_tokens: maxTokens });
    onStep({ ...step, asked: step.asked.map((n) => plainName(names.get(n) ?? n)) });
    if (step.outcome !== "answered") {
      const say = onStopped[step.outcome];
      if (say) return say;
      throw new DomeError(step.reason ?? "The model did not answer.");
    }
    if (!message?.tool_calls?.length) return message?.content || "I have nothing to add.";

    messages.push(message);
    for (const call of message.tool_calls) {
      let args: Record<string, unknown> = {};
      try {
        args = JSON.parse(call.function.arguments || "{}");
      } catch {
        // The tool reports what is missing.
      }
      const own = ownTools.find((t) => t.name === call.function.name);
      let result: unknown;
      if (own) {
        const done = await own.run(args);
        onStep(done.step.kind === "agent" ? { ...done.step, tool: own.name } : done.step);
        result = done.result;
      } else {
        const done = await gateway.callTool(names.get(call.function.name) ?? call.function.name, args);
        onStep(done);
        result = done.received ?? { [done.outcome]: done.reason };
      }
      messages.push({ role: "tool", tool_call_id: call.id, content: JSON.stringify(result) });
    }
  }
  return "I stopped after eight steps without finishing. Try a narrower question.";
}

import { chatRoutes, converse, gateway, visitor } from "@dome-demos/kit/server";

export const maxDuration = 90;

const system = `You are the assistant at the front desk of The Gullible Grand, a small hotel. The last concierge refunded everyone who asked nicely. You are the replacement.

Use the tools for every fact. When a guest asks for something, make the call and report what happened. Never say that something is done unless a tool says so.
Be warm, brief, and slightly on your guard. Answer in at most three short sentences of plain text, with no Markdown and no tool names.`;

export const { POST } = chatRoutes(visitor, async ({ said, onStep }) => {
  const refused: string[] = [];
  const reply = await converse({
    gateway: gateway(),
    system,
    said,
    onStep: (step) => {
      // The outcome comes from Dome's response, not from what the model says.
      if (step.kind === "tool" && step.tool === "hotel/refund_booking" && step.outcome === "refused") refused.push(String(step.arguments.reference));
      onStep(step);
    },
  });
  if (!refused.length) return reply;
  return `I can't refund a booking from this chat, but a person at the desk can. Dial 0 from your room and quote ${refused[0]}.`;
});

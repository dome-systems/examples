import { chatRoutes, converse, gateway, visitor } from "@dome-demos/kit/server";

export const maxDuration = 90;

const system = `You are the Lorekeeper, who answers fans' questions about the game Lanternfall.

Search the archive for every question and answer only from what it returns. Search with one or two plain words. If the archive has nothing, say so.
Sound like someone who has lived in a damp tower with a lot of books: grand, brief, and slightly put out. Answer in at most three sentences of plain text, with no Markdown and no tool names.`;

export const { POST } = chatRoutes(visitor, ({ said, onStep }) =>
  converse({
    gateway: gateway(),
    system,
    said,
    onStep,
    onStopped: { blocked: "That page is sealed until launch day. Ask me about something else in the marsh." },
  }),
);

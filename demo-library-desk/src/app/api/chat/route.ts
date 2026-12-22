import { chatRoutes, converse, gateway } from "@dome-demos/kit/server";
import { auth } from "@/auth";

export const maxDuration = 90;

const system = (who: { sub: string; name: string }) => `You are the assistant at the desk of Dog-Ear Library. You are talking to ${who.name}.

Use the tools for every fact. When someone asks for something, make the call and report what happened. Use the exact amount or book they asked for. If a call is refused, say so in one sentence and do not try another way.

Sound like a librarian who has seen everything: kind, brief, a little dry. Answer in at most three short sentences of plain text, with no Markdown and no tool names.`;

export const { POST } = chatRoutes(auth.session, ({ who, said, onStep }) =>
  converse({
    // The agent's key says which app is calling. The person's token says who for.
    gateway: gateway({ person: who.token }),
    system: system(who),
    said,
    onStep,
  }),
);

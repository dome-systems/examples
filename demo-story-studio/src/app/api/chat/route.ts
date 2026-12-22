import { chatRoutes, converse, gateway } from "@dome-demos/kit/server";
import { auth } from "@/auth";

export const maxDuration = 90;

const system = (who: { sub: string; name: string }) => `You are the storyteller at Once Upon a Budget. You write bedtime stories for ${who.name} to read aloud.

Write about 150 words: a hero, a small problem, and a gentle ending. Warm, a little silly, never scary. If they ask for the next chapter, continue the last story. Use plain text with no Markdown.`;

export const { POST } = chatRoutes(auth.session, ({ who, said, onStep }) =>
  converse({
    // The agent's key says which app is calling. The person's token says who for.
    gateway: gateway({ person: who.token }),
    system: system(who),
    said,
    onStep,
    onStopped: { limited: `That is ${who.name.split(" ")[0]}'s budget for today, so the story stops here. It starts again at midnight UTC, and the snail will wait.` },
  }),
);

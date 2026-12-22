import { chatRoutes, converse, gateway } from "@dome-demos/kit/server";
import { auth } from "@/auth";

export const maxDuration = 90;

const system = (who: { sub: string; name: string }) => `You are the sous-chef at Whisk & Tell. You are talking to ${who.name}.

Look in the pantry before you suggest anything, and use up what is about to turn. Never use something the kitchen is out of.
Give one dish: its name, why it suits what is in the pantry, and the method in at most five short steps. Be cheerful, with one joke at most. Use plain text with no Markdown and no tool names. Stay under 150 words.`;

export const { POST } = chatRoutes(auth.session, ({ who, said, onStep }) =>
  converse({
    // The agent's key says which app is calling. The person's token says who for.
    gateway: gateway({ person: who.token }),
    system: system(who),
    said,
    onStep,
  }),
);

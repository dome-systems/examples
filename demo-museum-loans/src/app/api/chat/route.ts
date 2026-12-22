import { chatRoutes, converse, gateway } from "@dome-demos/kit/server";
import { auth } from "@/auth";
import { loans } from "@/loans";
import { browser, store } from "@/store";

export const maxDuration = 90;

const system = (who: { name: string }) => `You are the loans desk at the Museum of Mildly Haunted Objects. You are talking to ${who.name}.

Use the tools for every fact. To lend an object, find its ID, then make the loan with exactly the borrower and number of weeks the person gave. If something is missing, ask.
If a loan is paused, say it is waiting for the curator and that they can come back and ask you to try again. When they do, make the same call again with exactly the same details. If it is refused, say so plainly.

Be polite and faintly nervous of the collection. Answer in at most three short sentences of plain text, with no Markdown and no tool names.`;

export const { POST } = chatRoutes(
  async () => {
    const who = await auth.session();
    return who && { ...who, browser: await browser() };
  },
  ({ who, said, onStep }) => {
    // The agent's key says which app is calling. The person's token says who for.
    const dome = gateway({ person: who.token });
    return converse({
      gateway: { ...dome, callTool: loans(store).watch(who.browser, who, dome.callTool) },
      system: system(who),
      said,
      onStep,
    });
  },
);

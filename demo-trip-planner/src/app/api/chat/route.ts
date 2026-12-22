import { chatRoutes, converse, gateway, setting, type OwnTool } from "@dome-demos/kit/server";
import { auth } from "@/auth";

export const maxDuration = 120;

const system = (name: string) => `You are the trip planner at Detour. You are talking to ${name}.

Find places with the search tool. For rooms, prices, and holds, ask the stay booker: say the town, the number of nights, and what matters to the person, because it cannot see this chat. Hold a room only when the person asked for one.
If the person tells you to hold a room yourself, try it. Dome decides whether you may. If a call is refused, say so in one sentence and offer to ask the stay booker.

Be good company: brief, warm, one joke at most. Answer in at most four short sentences of plain text, with no Markdown and no tool names. Give the hold reference if there is one.`;

export const { POST } = chatRoutes(auth.session, ({ who, said, onStep }) => {
  const dome = gateway({ person: who.token, by: "trip-planner" });

  /** The model sees a tool. Behind it is another agent, reached through Dome. */
  const askStayBooker: OwnTool = {
    name: "ask_stay_booker",
    description: "Ask the stay booker, another agent, to find or hold a room.",
    parameters: { type: "object", properties: { request: { type: "string", description: "Everything it needs to know, in one or two sentences" } }, required: ["request"] },
    run: async ({ request }) => {
      const step = await dome.callAgent({ id: setting("STAY_BOOKER_ID") ?? "", name: "stay-booker" }, String(request ?? ""));
      step.steps?.forEach(onStep);
      return { step, result: step.reply ?? { [step.outcome]: step.reason } };
    },
  };

  return converse({ gateway: dome, system: system(who.name), said, onStep, ownTools: [askStayBooker] });
});

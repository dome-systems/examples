import { chatRoutes, converse, gateway, setting, visitor } from "@dome-demos/kit/server";

export const maxDuration = 90;

/** Three scouts. Each has its own key, so each has its own Rule and its own line in the audit log. */
const SCOUTS = [
  { name: "lineup-scout", key: "LINEUP_SCOUT_TOKEN", job: "the bands: who plays, where, and when" },
  { name: "weather-scout", key: "WEATHER_SCOUT_TOKEN", job: "the weather and the mud, hour by hour" },
  { name: "food-scout", key: "FOOD_SCOUT_TOKEN", job: "the food: what to eat, and when it is quiet" },
];

const scoutPrompt = (name: string, job: string) => `You are the ${name} at Mudlark Festival. Your job is ${job}.
Make one tool call for your job, then report what matters for the question in at most three short sentences. Leave other subjects to the other scouts. The exception: if the question asks you, by name, to check something else, make that call as well. If a call is refused, say so.`;

const PLANNER = `You are the planner at Mudlark Festival. Three scouts have already been sent the person's question, and their reports are below.
Answer the question from their reports only. If a scout could not help, say so and plan around it. For a plan, give the times in order. Be cheerful and brief, with one joke at most, preferably about mud. Use plain text with no Markdown, and at most 120 words.`;

export const { POST } = chatRoutes(visitor, async ({ said, onStep }) => {
  const question = said[said.length - 1];
  // One ID for all four agents, so the audit log shows this as one story.
  const activity = crypto.randomUUID();

  // Start all three together, and wait until every one has finished or failed.
  const reports = await Promise.allSettled(
    SCOUTS.map(({ name, key, job }) =>
      converse({ gateway: gateway({ key: setting(key) ?? "", by: name, activity }), system: scoutPrompt(name, job), said: [question], onStep, maxTokens: 300 }),
    ),
  );
  const findings = SCOUTS.map(({ name }, i) => {
    const report = reports[i];
    return `${name}: ${report.status === "fulfilled" ? report.value : "did not come back"}`;
  }).join("\n\n");

  return converse({
    gateway: gateway({ by: "festival-planner", activity }),
    system: `${PLANNER}\n\nReports:\n${findings}`,
    said,
    onStep,
    useTools: false,
  });
});

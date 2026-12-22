import type { Demo } from "@dome-demos/kit/types";

/** What this demo says, and what to try in it. */
export const demo: Demo = {
  name: "Mudlark Festival",
  tagline: "Plans your day at a muddy music festival.",
  shows: { feature: "agents", docs: "build/agents", how: "three scouts work at once, each with its own access" },
  tutorial: "run-agents-in-parallel",
  assistant: { name: "Festival planner", hello: "Tell me what kind of Saturday you want. I will send my three scouts out, then give you one plan and a view on footwear." },
  examples: ["Plan my Saturday. I like folk and hate queues", "Where should I be when it rains?", "Ask the weather scout to check the lineup as well"],
  scenarios: [
    {
      title: "Plan a day",
      steps: ["Ask for a plan for Saturday.", "Select See how."],
      see: "Three scouts, each with one tool call, then one plan.",
      how: "The app starts all three together. Each scout has its own key.",
    },
    {
      title: "Send a scout somewhere else",
      steps: ["Ask the weather scout to check the lineup as well."],
      see: "Refused for that scout. The other two carry on.",
      how: "A rule gives each scout one tool.",
    },
  ],
  labels: {
    "festival/get_lineup": "Check the bands",
    "festival/get_forecast": "Check the weather",
    "festival/get_food_stalls": "Check the food",
    "lineup-scout": "the lineup scout",
    "weather-scout": "the weather scout",
    "food-scout": "the food scout",
    "festival-planner": "the planner",
  },
};

export const mark = (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M24 8v8" stroke="#f6c24b" strokeWidth="2.500" strokeLinecap="round" />
    <path d="M24 8l8 3-8 3V8Z" fill="#f6c24b" />
    <path d="M24 16c3 8 9 14 18 18v6H6v-6c9-4 15-10 18-18Z" fill="#fbf3ff" />
    <path d="M24 22c1 7 3 13 6 18H18c3-5 5-11 6-18Z" fill="#47265e" />
    <path d="M4 42c4-2 6 2 10 0s6 2 10 0 6 2 10 0 6 2 10 0" stroke="#f6c24b" strokeWidth="2.500" strokeLinecap="round" />
  </svg>
);

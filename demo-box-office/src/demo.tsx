import type { Demo } from "@dome-demos/kit/types";

/** What this demo says, and what to try in it. */
export const demo: Demo = {
  name: "The Understudy",
  tagline: "The box office of a small theatre.",
  shows: { feature: "pools", docs: "connect/pools", how: "when one model fails, another takes over" },
  tutorial: "switch-when-a-model-fails",
  assistant: { name: "Box office", hello: "Ask me what is on. If I sound different today, the lead is unwell and the understudy is thrilled." },
  examples: ["What is on this Friday?", "Which show is shortest?", "Are there seats for The Umbrella Heist?"],
  scenarios: [
    {
      title: "Meet the lead",
      steps: ["Ask: What is on this Friday?", "Select See how."],
      see: "The lead model answered.",
      how: "The app asks for on-stage. That is a pool in Dome, not a model.",
    },
    {
      title: "Send in the understudy",
      steps: ["Make the lead fail, with the command in the tutorial.", "Ask again and select See how."],
      see: "An answer as usual, from the other model.",
      how: "Dome tried the lead, saw it fail, and sent the same request to the next model in the pool.",
    },
  ],
  labels: { "shows/list_shows": "Look up this week's shows" },
};

export const mark = (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M8 10h32v6c-3 0-5 5-5 11s2 9 5 9v2H8v-2c3 0 5-3 5-9s-2-11-5-11v-6Z" fill="#f4c95d" />
    <circle cx="24" cy="25" r="6" fill="#7d1128" />
    <path d="M15 38c1-5 5-7 9-7s8 2 9 7" fill="#7d1128" />
  </svg>
);

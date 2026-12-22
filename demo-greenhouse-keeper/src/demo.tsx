import type { Demo } from "@dome-demos/kit/types";

/** What this demo says, and what to try in it. */
export const demo: Demo = {
  resets: true,
  name: "Quill & Daughter",
  tagline: "A greenhouse that gets looked after before anyone is awake.",
  shows: { feature: "triggers", docs: "build/triggers", how: "Dome starts the keeper every morning" },
  tutorial: "run-an-agent-every-morning",
  assistant: { name: "Greenhouse", hello: "" },
  examples: [],
  scenarios: [
    {
      title: "Run the morning rounds",
      steps: ["In a terminal, run the command shown at the top of the page.", "Watch the beds for about a minute."],
      see: "The tomatoes are watered, the basil is left alone, and the journal has a new entry.",
      how: "Dome runs the agent. Nothing in this app started it.",
    },
    {
      title: "See what it would not do",
      steps: ["Look at the Duchess, who wants 5 litres."],
      see: "Still dry, with a note in the journal asking for a person.",
      how: "A rule stops the keeper at 3 litres.",
    },
  ],
};

export const mark = (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M7 41V21L24 8l17 13v20H7Z" stroke="#f2f8ea" strokeWidth="2.500" strokeLinejoin="round" />
    <path d="M7 21h34" stroke="#f2f8ea" strokeWidth="2" />
    <path d="M24 41V29" stroke="#f2f8ea" strokeWidth="2.500" strokeLinecap="round" />
    <path d="M24 33c-6 0-8-3-8-7 5 0 8 2 8 7ZM24 30c0-4 3-6 7-6 0 4-2 6-7 6Z" fill="#ee8262" />
  </svg>
);

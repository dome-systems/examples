import type { Demo } from "@dome-demos/kit/types";

/** What this demo says, and what to try in it. */
export const demo: Demo = {
  resets: true,
  name: "Overlap",
  tagline: "Finds a free evening for dinner.",
  shows: { feature: "tools", docs: "connect/tools", how: "it reads your calendar only after you connect it" },
  tutorial: "connect-your-own-account",
  assistant: { name: "Dinner planner", hello: "I find the evenings you are free. The first time, I will ask you to connect your Sundial calendar." },
  people: [
    { sub: "ov-nell", name: "Nell Abara", about: "still making the same bowl at pottery" },
    { sub: "ov-gus", name: "Gus Thornquist", about: "a tenor on thin ice" },
  ],
  examples: ["Which evenings am I free this week?", "Put dinner on my first free evening", "What is on the other person's calendar?"],
  scenarios: [
    {
      title: "Connect your calendar",
      as: "ov-nell",
      steps: ["As Nell, ask: Which evenings am I free this week?", "Select Connect Sundial, then choose Nell's account.", "Ask again."],
      see: "First a button, then the answer.",
      how: "Dome had no token for Nell. It made a link that only she can use, and kept the token.",
    },
    {
      title: "See that it is only yours",
      as: "ov-gus",
      steps: ["Switch to Gus and ask the same question.", "Connect his account, then ask what is on the other person's calendar."],
      see: "Gus has to connect his own. After that he sees his events and never Nell's.",
      how: "Dome sends each person's own token, so the calendar opens only their account.",
    },
  ],
  labels: { "sundial/list_events": "Read your calendar", "sundial/add_event": "Add to your calendar" },
};

export const mark = (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <circle cx="18" cy="24" r="13" fill="#ffd166" />
    <circle cx="30" cy="24" r="13" fill="#f7f4ff" fillOpacity="0.75" />
    <path d="M24 12.5a13 13 0 0 1 0 23a13 13 0 0 1 0-23Z" fill="#ff8c61" />
  </svg>
);

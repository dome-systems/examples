import type { Demo } from "@dome-demos/kit/types";

/** What this demo says, and what to try in it. */
export const demo: Demo = {
  name: "Once Upon a Budget",
  tagline: "A bedtime story writer that takes requests.",
  shows: { feature: "quotas", docs: "govern/quotas", how: "each person has their own budget for the day" },
  tutorial: "set-a-budget-per-person",
  assistant: { name: "Storyteller", hello: "Give me a hero and a small problem. I will do the rest, for as long as your budget lasts." },
  people: [
    { sub: "ob-juno", name: "Juno Vale", about: "who always wants one more chapter" },
    { sub: "ob-teddy", name: "Teddy Brandt", about: "who has not started yet" },
  ],
  examples: ["A snail who enters a bicycle race", "A dragon who is afraid of toast", "Now write the next chapter"],
  scenarios: [
    {
      title: "Use up a budget",
      as: "ob-juno",
      steps: ["As Juno, ask for a story.", "Keep asking for the next chapter."],
      see: "After a few chapters the answer is no, and the model is not called.",
      how: "A quota counts the tokens each person uses in a day.",
    },
    {
      title: "Check that it is only Juno's",
      as: "ob-teddy",
      steps: ["Switch to Teddy and ask for a story."],
      see: "Teddy gets a story straight away.",
      how: "The budget belongs to the person, not to the app or the model.",
    },
  ],
};

export const mark = (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M10 8h23c3 0 5 2 5 5v27H15c-3 0-5-2-5-5V8Z" fill="#fdf6ea" />
    <path d="M10 35c0-3 2-5 5-5h23" stroke="#5b3a1e" strokeWidth="2.5" />
    <circle cx="24" cy="19" r="7" fill="#f0a35e" />
    <path d="M24 15v8M26.500 17c-1-1-4-1-4 .7 0 1.800 4 1 4 2.700s-3.500 1.800-4.500.6" stroke="#5b3a1e" strokeWidth="1.600" strokeLinecap="round" />
  </svg>
);

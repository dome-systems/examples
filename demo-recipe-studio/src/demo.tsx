import type { Demo } from "@dome-demos/kit/types";

/** What this demo says, and what to try in it. */
export const demo: Demo = {
  name: "Whisk & Tell",
  tagline: "A recipe helper for home cooks and the head chef.",
  shows: { feature: "pools", docs: "connect/pools", how: "Dome picks the model from your role" },
  tutorial: "choose-models-by-person",
  assistant: { name: "Sous-chef", hello: "Tell me who is hungry. I will look in the pantry first, and I will not judge what I find." },
  people: [
    { sub: "wt-bea", name: "Bea Lindgren", about: "a home cook" },
    { sub: "wt-otis", name: "Otis Bram", about: "the head chef" },
  ],
  examples: ["What can I make tonight with what is in the pantry?", "Give me one soup for a cold evening", "Use up the pear before it becomes a legal matter"],
  scenarios: [
    {
      title: "Ask the same thing as two cooks",
      as: "wt-bea",
      steps: ["As Bea, ask what you can make tonight. Select See how.", "Switch to Otis, ask the same, and select See how."],
      see: "A different model answered each of them.",
      how: "The app asks for \"recipes\". Dome picks the model from the cook's role.",
    },
  ],
  labels: { "pantry/look_in_pantry": "Look in the pantry" },
};

export const mark = (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M24 5c7 0 9 7 9 14 0 6-4 10-9 10s-9-4-9-10c0-7 2-14 9-14Z" stroke="#fff4ef" strokeWidth="2.5" />
    <path d="M24 5v24M24 5c-4 5-5 17 0 24M24 5c4 5 5 17 0 24" stroke="#fff4ef" strokeWidth="2" />
    <path d="M24 29v14" stroke="#f3c969" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

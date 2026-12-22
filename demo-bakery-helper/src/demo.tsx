import type { Demo } from "@dome-demos/kit/types";

/** What this demo says, and what to try in it. */
export const demo: Demo = {
  name: "Crumb & Co.",
  tagline: "A bakery with a helper who has read the handbook.",
  shows: { feature: "callers", docs: "connect/callers", how: "the helper opens your staff file, and nobody else's" },
  tutorial: "search-shared-and-personal-documents",
  assistant: { name: "Staff helper", hello: "I have read the handbook, so you do not have to. I can also look in your own file." },
  people: [
    { sub: "cc-inez", name: "Inez Calloway", about: "who runs the morning shift" },
    { sub: "cc-bo", name: "Bo Lindqvist", about: "three weeks in" },
  ],
  examples: ["How much time off do I have left?", "What did my review say?", "What is the code for the safe?"],
  scenarios: [
    {
      title: "Mix shared and personal",
      as: "cc-inez",
      steps: ["As Inez, ask: How much time off do I have left?", "Switch to Bo and ask the same thing."],
      see: "The same rule from the handbook, and a different number for each person.",
      how: "Dome passes the signed-in person's token to the bakery's server, which opens their file.",
    },
    {
      title: "Ask for the safe code",
      as: "cc-bo",
      steps: ["As Bo, ask: What is the code for the safe?"],
      see: "It cannot say. Open the page it found: the code is not in it.",
      how: "A guard removes that field from the handbook before the assistant sees it.",
    },
  ],
  labels: { "docs/search_handbook": "Search the handbook", "docs/search_my_files": "Search your own file" },
};

export const mark = (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M8 27c0-9 7-15 16-15s16 6 16 15c0 5-3 8-7 8H15c-4 0-7-3-7-8Z" fill="#f2b155" />
    <path d="M17 17l4 9M25 16l3 9M32 19l2 7" stroke="#7a4419" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

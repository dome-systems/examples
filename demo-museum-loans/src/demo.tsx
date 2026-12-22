import type { Demo } from "@dome-demos/kit/types";

/** What this demo says, and what to try in it. */
export const demo: Demo = {
  name: "Museum of Mildly Haunted Objects",
  tagline: "Other museums can borrow our objects, once the curator has agreed.",
  assistant: { name: "Loans desk", hello: "Tell me what you would like to borrow, for whom, and for how long. The curator has the last word, and so does the teapot." },
  examples: ["What could we borrow for a kitchen exhibition?", "Lend the Sighing Teapot to Port Lomas Museum for 4 weeks", "The curator has decided. Please try that loan again"],
  scenarios: [
    {
      title: "Look around",
      steps: ["Ask what you could borrow for a kitchen exhibition."],
      see: "An answer straight away.",
      how: "Looking needs no approval.",
    },
    {
      title: "Get one loan approved",
      steps: ["Ask to lend the Sighing Teapot to Port Lomas Museum for 4 weeks.", "Approve it in Dome.", "Come back and say the curator has decided."],
      see: "Paused at first, then done.",
      how: "An escalation holds the call until someone decides. The approval covers that one loan, once.",
    },
    {
      title: "Ask for the same loan again",
      steps: ["Ask for the same loan once more."],
      see: "Paused again.",
      how: "The approval was used up.",
    },
  ],
  labels: { "museum/search_collection": "Search the collection", "museum/loan_object": "Lend an object" },
};

export const mark = (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M12 41V21a12 12 0 0 1 24 0v20l-4-4-4 4-4-4-4 4-4-4-4 4Z" fill="#f3f1fa" />
    <circle cx="20" cy="22" r="2.200" fill="#37344d" />
    <circle cx="28" cy="22" r="2.200" fill="#37344d" />
    <path d="M21 28c2 1.500 4 1.500 6 0" stroke="#37344d" strokeWidth="2" strokeLinecap="round" />
    <path d="M36 12c3-1 4 2 7 1M34 7c2-2 4 0 6-2" stroke="#93d3c2" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

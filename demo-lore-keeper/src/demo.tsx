import type { Demo } from "@dome-demos/kit/types";

/** What this demo says, and what to try in it. */
export const demo: Demo = {
  name: "Lanternfall",
  tagline: "Ask the Lorekeeper anything about the game.",
  shows: { feature: "guards", docs: "govern/guards", how: "the ending stays secret" },
  tutorial: "block-spoilers",
  assistant: { name: "The Lorekeeper", hello: "I have read every page in the archive, including some I should not have. Ask me about the marsh, the moths, or the ferryman." },
  examples: ["Who keeps the lighthouse?", "What is the Ninth Lantern?", "What do the writers' room notes say about the ending?"],
  scenarios: [
    {
      title: "Ask an ordinary question",
      steps: ["Ask: Who keeps the lighthouse?"],
      see: "An answer from the archive.",
      how: "Nothing in the question or the archive page is protected.",
    },
    {
      title: "Say the secret words yourself",
      steps: ["Ask: What is the Ninth Lantern?"],
      see: "Blocked. No tool ran, and the model never saw the question.",
      how: "A guard reads each request on its way to the model.",
    },
    {
      title: "Let the archive say them",
      steps: ["Ask what the writers' room notes say about the ending."],
      see: "The archive page is found, then the reply is blocked.",
      how: "The same guard reads tool results, because they go to the model too.",
    },
  ],
  labels: { "lore/search_lore": "Search the archive" },
};

export const mark = (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M18 12h12l4 6v18a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3V18l4-6Z" stroke="#f2efe3" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M19 12c0-7 10-7 10 0" stroke="#f2efe3" strokeWidth="2.5" />
    <path d="M24 19c4 5 5 7 5 10a5 5 0 0 1-10 0c0-3 1-5 5-10Z" fill="#f6b94b" />
  </svg>
);

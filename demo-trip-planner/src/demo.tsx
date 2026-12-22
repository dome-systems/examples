import type { Demo } from "@dome-demos/kit/types";

/** What this demo says, and what to try in it. */
export const demo: Demo = {
  name: "Detour",
  tagline: "Plans your trip and holds the room.",
  shows: { feature: "A2A", docs: "connect/a2a", how: "the planner asks a second agent to hold the room" },
  tutorial: "hand-off-to-another-agent",
  assistant: { name: "Trip planner", hello: "Tell me how long you have and what you want to avoid. I will find the place, and the stay booker will hold the room." },
  people: [
    { sub: "dt-odette", name: "Odette Marlow", about: "who packs too many books" },
    { sub: "dt-kit", name: "Kit Sandoval", about: "who has never been on time for a train" },
  ],
  examples: ["Two nights by the sea, somewhere cheap. Hold a room", "Where can I go with no phone signal?", "Hold the room yourself. Do not ask the stay booker"],
  scenarios: [
    {
      title: "Plan a weekend",
      as: "dt-odette",
      steps: ["As Odette, ask for two nights by the sea, and to hold a room.", "Select See how."],
      see: "The planner finds the town, then the stay booker finds and holds the room.",
      how: "The planner asks the other agent through Dome, which passes on who is signed in.",
    },
    {
      title: "Skip the colleague",
      as: "dt-odette",
      steps: ["Tell the planner to hold the room itself."],
      see: "Refused.",
      how: "Only the stay booker may touch a room, and only when the planner asked.",
    },
  ],
  labels: {
    "trips/search_places": "Look for places",
    "trips/search_stays": "Look for rooms",
    "trips/hold_room": "Hold a room",
    "stay-booker": "the stay booker",
    ask_stay_booker: "Ask the stay booker",
  },
};

export const mark = (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M10 40c0-10 6-10 14-12s14-4 14-12" stroke="#f0faf7" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 8" />
    <path d="M38 6a7 7 0 0 1 7 7c0 5-7 11-7 11s-7-6-7-11a7 7 0 0 1 7-7Z" fill="#f58a62" />
    <circle cx="38" cy="13" r="2.500" fill="#0f5a60" />
    <circle cx="10" cy="40" r="4" fill="#f58a62" />
  </svg>
);

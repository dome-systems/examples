import type { Demo } from "@dome-demos/kit/types";

/** What this demo says, and what to try in it. */
export const demo: Demo = {
  name: "Chess Coach",
  tagline: "Play chess, with a coach to ask when you're stuck.",
  shows: { feature: "callers", docs: "connect/callers", how: "the coach always knows who is asking" },
  tutorial: "interactive-agent",
  assistant: { name: "Coach", hello: "I can see the board. Ask me about any position, before or after you move." },
  people: [
    { sub: "alex", name: "Alex Rivera", about: "a club player rated 1780" },
    { sub: "sam", name: "Sam Doyle", about: "a beginner rated 900" },
  ],
  examples: ["What should I play here?", "Was that a blunder?", "Which piece should I develop next?"],
  scenarios: [
    {
      title: "Ask the same question as two people",
      as: "alex",
      steps: ["As Alex, ask: What should I play here?", "Switch to Sam and ask the same thing."],
      see: "Alex gets a line of moves. Sam gets the idea in plain words.",
      how: "Alex and Sam are callers. The coach's requests say which one is asking, and Dome checks that every time.",
    },
    {
      title: "Play against an agent that works alone",
      as: "alex",
      steps: ["Move a white piece.", "When Black replies, select See how under the board."],
      see: "The opponent asks the chess engine, then a model, and plays its move.",
      how: "The opponent has its own key and acts for nobody. It cannot use the coach's model.",
    },
    {
      title: "Give the opponent a stronger pool",
      as: "alex",
      steps: ["Set the opponent to Master.", "Make a move, then select See how under the board."],
      see: "The model call goes to a different pool than before.",
      how: "Each skill has its own pool in Dome. The app names a pool, and Dome chooses the model behind it.",
    },
  ],
  labels: { "stockfish/chess_engine": "Ask the chess engine", chess_engine: "Ask the chess engine" },
};

export const mark = (
  <svg viewBox="4 3.5 24 24" aria-hidden="true">
    <path d="M14.9 4h2.2v2.2h2.2v2.2h-2.2v2.4h-2.2V8.4h-2.2V6.2h2.2zM16 11.6c3-2 8.5-1.2 8.5 3 0 3-2.6 4.5-3.5 7.4H11c-.9-2.9-3.5-4.4-3.5-7.4 0-4.2 5.5-5 8.5-3zM10.7 23.5h10.6a1.2 1.2 0 0 1 1.2 1.2V27h-13v-2.3a1.2 1.2 0 0 1 1.2-1.2z" fill="#f3ebe0" />
  </svg>
);

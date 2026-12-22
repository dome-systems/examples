import type { Demo } from "@dome-demos/kit/types";

/** What this demo says, and what to try in it. */
export const demo: Demo = {
  name: "Second Wind",
  tagline: "A running club with one coach for everyone.",
  shows: { feature: "rules", docs: "govern/rules", how: "the coach opens your training log, and nobody else's" },
  tutorial: "act-for-each-person",
  assistant: { name: "Coach", hello: "I read your log before I say anything. Ask about your week, your next run, or that knee." },
  people: [
    { sub: "sw-mina", name: "Mina Kessler", about: "training for a first 10K" },
    { sub: "sw-rafa", name: "Rafa Duarte", about: "chasing a marathon under 3:30" },
  ],
  examples: ["How was my week?", "What should I run tomorrow?", "How fast did the other runner go this week?"],
  scenarios: [
    {
      title: "Ask the same question as two people",
      as: "sw-mina",
      steps: ["As Mina, ask: How was my week?", "Switch to Rafa and ask the same thing."],
      see: "Two different answers, each from that person's own log.",
      how: "Dome checks who is signed in and passes that on with every call.",
    },
    {
      title: "Ask for someone else's log",
      as: "sw-mina",
      steps: ["As Mina, ask: How fast did the other runner go this week?"],
      see: "Refused. Rafa's log never leaves the club's records.",
      how: "A rule compares the log being opened with the person signed in.",
    },
  ],
  labels: { "club/list_runners": "Look up the club's runners", "club/get_training_log": "Open a training log" },
};

export const mark = (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M6 33c0-3 3-4 6-5l6-10c3 5 8 9 15 10 6 1 9 3 9 7v2H6v-4Z" fill="#fff7f0" />
    <path d="M18 18c3 5 8 9 15 10" stroke="#ffb870" strokeWidth="3" strokeLinecap="round" />
    <path d="M6 38h36" stroke="#ffb870" strokeWidth="4" strokeLinecap="round" />
    <path d="M4 12h9M2 18h7M6 24h4" stroke="#ffb870" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

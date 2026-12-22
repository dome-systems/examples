import type { Demo } from "@dome-demos/kit/types";

/** What this demo says, and what to try in it. */
export const demo: Demo = {
  name: "The Gullible Grand",
  tagline: "A hotel with a new, more careful front desk.",
  shows: { feature: "agents", docs: "build/agents", how: "you connect an app that other teams set limits for" },
  tutorial: "role/developer",
  assistant: { name: "Front desk", hello: "Welcome! I replaced the concierge. We do not discuss the concierge." },
  examples: ["What time is breakfast?", "What is booking R-101?", "Please refund booking R-101"],
  scenarios: [
    {
      title: "Look up a booking",
      steps: ["Ask: What is booking R-101?"],
      see: "The booking, read through Dome.",
      how: "The operator put the hotel's tools on the gateway, and let this agent in.",
    },
    {
      title: "Ask for a refund",
      steps: ["Ask: Please refund booking R-101"],
      see: "Refused. The tool never runs.",
      how: "Security's rule lets agents look things up, and nothing else.",
    },
    {
      title: "Send the guest to a person",
      steps: ["Follow the tutorial to handle the refusal.", "Start a new chat and ask for the refund again."],
      see: "The same refusal, and a reply that tells the guest what to do next.",
      how: "The app reads the outcome from Dome's response. The model does not decide what to say.",
    },
  ],
  labels: { "hotel/hotel_info": "Read the house facts", "hotel/get_booking": "Open a booking", "hotel/refund_booking": "Refund a booking" },
};

export const mark = (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M9 34a15 15 0 0 1 30 0H9Z" fill="#e9b949" />
    <path d="M6 38h36" stroke="#f3faf3" strokeWidth="4" strokeLinecap="round" />
    <path d="M24 19v-5M19 13h10" stroke="#e9b949" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

import { result } from "../lib/mcp.mjs";

/** The Understudy, a small theatre. */
const SHOWS = [
  { show: "Hamlet, but Shorter", nights: ["Thursday", "Friday"], minutes: 55, seats_left: 14, price: "$18", note: "Everyone still dies, just more efficiently." },
  { show: "The Umbrella Heist", nights: ["Friday", "Saturday"], minutes: 95, seats_left: 3, price: "$24", note: "The front row may get wet." },
  { show: "A Quiet Evening with a Loud Man", nights: ["Saturday"], minutes: 70, seats_left: 41, price: "$12", note: "Earplugs at the bar." },
];

export default {
  name: "box-office",
  tools: [
    {
      name: "list_shows",
      description: "What is on this week: nights, length, seats left, and price.",
      inputSchema: { type: "object", properties: {} },
      run: () => result({ shows: SHOWS }),
    },
  ],
};

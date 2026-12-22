import { result } from "../lib/mcp.mjs";

/** Second Wind, a running club. Every runner and run is invented. */
const RUNNERS = {
  "sw-mina": {
    name: "Mina Kessler", goal: "First 10K, on 14 February", note: "Left knee grumbles after hills.",
    runs: [
      { date: "2026-12-14", km: 3.2, pace_per_km: "7:05", felt: "Fine until the hill had opinions" },
      { date: "2026-12-16", km: 4.0, pace_per_km: "6:58", felt: "Steady, talked the whole way" },
      { date: "2026-12-19", km: 5.1, pace_per_km: "6:52", felt: "Longest yet, knee a bit sore after" },
    ],
  },
  "sw-rafa": {
    name: "Rafa Duarte", goal: "Marathon under 3:30, in April", note: "Skips rest days, then blames the shoes.",
    runs: [
      { date: "2026-12-13", km: 24.0, pace_per_km: "5:20", felt: "Heavy legs from km 18" },
      { date: "2026-12-15", km: 10.0, pace_per_km: "4:41", felt: "Threshold session, just held on" },
      { date: "2026-12-18", km: 12.5, pace_per_km: "5:15", felt: "Should have rested" },
    ],
  },
};

export default {
  name: "running-club",
  tools: [
    {
      name: "list_runners",
      description: "The club's runners: each runner_id and name.",
      inputSchema: { type: "object", properties: {} },
      run: () => result({ runners: Object.entries(RUNNERS).map(([runner_id, r]) => ({ runner_id, name: r.name })) }),
    },
    {
      name: "get_training_log",
      description: "One runner's goal, health note, and recent runs.",
      inputSchema: { type: "object", properties: { runner_id: { type: "string" } }, required: ["runner_id"] },
      // Anyone who reaches this gets whichever log they name. Dome decides who may.
      run: ({ runner_id }) => (Object.hasOwn(RUNNERS, runner_id) ? result({ runner_id, ...RUNNERS[runner_id] }) : result({ error: "no such runner" }, true)),
    },
  ],
};

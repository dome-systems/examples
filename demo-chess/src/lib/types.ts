import type { Step } from "@dome-demos/kit/types";

export type StockfishMode = "wasm" | "local" | "remote";

/** `steps` is what the agent did through Dome to write this. */
export type ChatMessage = { id: string; role: "user" | "coach"; text: string; steps?: Step[] };

export type EvalSnapshot = {
  scoreCp: number | null;
  bestMove: string | null;
  depth: number | null;
  raw?: string[];
  error?: string;
};

/** Black's last move, and what the opponent did through Dome to choose it. */
export type OpponentMove = { san: string; steps: Step[] };

/**
 * Quota status as reported by Dome. The app never counts usage itself. The
 * gateway enforces spend caps for each person and answers 429.
 */
export type QuotaState = {
  source: "dome" | "unenforced";
  state: "ok" | "exceeded";
  /** Which Dome quota subject tripped (act_as, agent, workspace, pool, model) */
  subject?: string;
  detail?: string;
};

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  groups: string[];
  level: string;
  /** Only the demo's own players have one. */
  rating?: number;
  /** The coach's voice when the agent's metadata cannot be read. */
  coachStyle: string;
  /** How deep the engine looks for this player. */
  maxDepth: number;
  tools: string[];
};

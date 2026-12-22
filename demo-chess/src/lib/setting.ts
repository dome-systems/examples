import { base } from "./base";

/**
 * A setting from the environment. Demos that share one deployment also share its
 * environment, so each reads its own first: CHESS_DOME_GATEWAY_URL for /chess.
 */
export const setting = (name: string) =>
  process.env[`${base.slice(1).replace(/-/g, "_").toUpperCase()}_${name}`] ??
  process.env[name];

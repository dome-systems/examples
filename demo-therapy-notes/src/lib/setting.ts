import "server-only";
import { base } from "./base";

/**
 * A setting from the environment. Demos that share one deployment also share its
 * environment, so each reads its own first: THERAPY_DOME_AGENT_TOKEN for /therapy.
 */
export const setting = (name: string) => process.env[`${base.slice(1).replace(/-/g, "_").toUpperCase()}_${name}`] ?? process.env[name];

/** This app's own address, with its path. A Vercel preview knows its own. */
export const appUrl = () => (setting("APP_URL") ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")).replace(/\/$/, "") + base;

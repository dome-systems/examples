import "server-only";
import { getCache } from "@vercel/functions";
import { cookies } from "next/headers";
import { base } from "@dome-demos/kit/base";
import type { Store } from "./loans";

// Loans are kept because Dome reports them from outside the browser. On your
// computer they last until the app stops. On Vercel a request can reach any copy
// of the app, so the copies share a cache, and it forgets after an hour.
const hosted = process.env.VERCEL === "1";
const g = globalThis as typeof globalThis & { museum?: Map<string, unknown> };
const memory = (g.museum ??= new Map());
const cache = () => getCache({ namespace: `demo${base}` });

export const store: Store = {
  load: async <T>(key: string) => ((hosted ? await cache().get(key) : memory.get(key)) ?? undefined) as T | undefined,
  save: async (key, value) => void (hosted ? await cache().set(key, value, { ttl: 3600 }) : memory.set(key, value)),
};

/** A random name for this browser, so strangers on a public site do not see each other's loans. */
export async function browser() {
  const jar = await cookies();
  const known = jar.get("visitor")?.value;
  const id = known ?? crypto.randomUUID();
  if (!known) jar.set("visitor", id, { httpOnly: true, sameSite: "lax", secure: hosted, path: base || "/" });
  return id;
}

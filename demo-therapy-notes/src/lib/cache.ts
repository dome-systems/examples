import "server-only";
import { getCache } from "@vercel/functions";
import { cookies } from "next/headers";
import { base } from "./base";

// Only approval requests are kept, because Dome reports them from outside the
// browser. On Vercel a request can reach any copy of the app, so the copies share
// a cache, and it forgets after an hour.
export const hosted = process.env.VERCEL === "1";
const cache = () => getCache({ namespace: `demo${base}` });

export const load = async <T>(key: string) => ((await cache().get(key)) ?? undefined) as T | undefined;
export const save = async (key: string, value: unknown) => void (await cache().set(key, value, { ttl: 3600 }));

/** A random name for this browser, kept in a cookie. It proves nothing about who is using it. */
export async function browser() {
  const jar = await cookies();
  const known = jar.get("visitor")?.value;
  const id = known ?? crypto.randomUUID();
  if (!known) jar.set("visitor", id, { httpOnly: true, sameSite: "lax", secure: hosted, path: base || "/" });
  return id;
}

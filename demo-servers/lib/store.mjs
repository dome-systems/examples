// What the demos change, such as a watered plant. On your computer it lasts until the
// server stops. On Vercel a request can reach any copy of the server, so they share a
// cache, and a change lasts an hour. That also clears away what strangers typed.
const memory = new Map();
const cache = async () => (await import("@vercel/functions")).getCache({ namespace: "demo-servers" });
const hosted = process.env.VERCEL === "1";

export const load = async (key) => (hosted ? await (await cache()).get(key) : memory.get(key)) ?? undefined;
export const save = async (key, value) => void (hosted ? await (await cache()).set(key, value, { ttl: 3600 }) : memory.set(key, value));

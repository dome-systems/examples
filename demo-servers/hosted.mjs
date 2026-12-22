import { createDemoServer } from "./server.mjs";

/** For Vercel, which runs a function and not a server. A preview knows its own address. */
const { PUBLIC_URL = `https://${process.env.VERCEL_URL}` } = process.env;
const server = createDemoServer({ ...process.env, PUBLIC_URL });
export default (req, res) => server.emit("request", req, res);

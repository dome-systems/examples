import "server-only";
import { setting } from "./setting";

/**
 * For app/api/reset/route.ts, when a demo's tools remember things. It puts one tool
 * server back to how it started. This is upkeep for a demo and not something an
 * agent does, so it goes to demo-servers and not through Dome.
 */
export const resetTools = (server: string) => ({
  async POST() {
    const url = (setting("DEMO_SERVER_URL") || "https://examples.domesystems.ai/api").replace(/\/$/, "");
    const res = await fetch(`${url}/${server}/reset`, { method: "POST", headers: { "x-demo-token": setting("DEMO_MCP_TOKEN") || "public" } }).catch(() => null);
    return res?.ok ? Response.json({ ok: true }) : Response.json({ error: "The tool server did not answer. Check DEMO_SERVER_URL and DEMO_MCP_TOKEN." }, { status: 502 });
  },
});

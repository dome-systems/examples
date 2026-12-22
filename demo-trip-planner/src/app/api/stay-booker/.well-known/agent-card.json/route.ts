import { base } from "@dome-demos/kit/base";
import { setting } from "@dome-demos/kit/server";

/** The Agent Card: what this agent does, and where Dome can reach it. */
export function GET() {
  return Response.json({
    protocolVersion: "0.3.0",
    name: "Stay booker",
    description: "Finds places to stay and holds a room for 24 hours.",
    version: "1.0.0",
    url: `${setting("PUBLIC_APP_URL")?.replace(/\/$/, "")}${base}/api/stay-booker`,
    preferredTransport: "JSONRPC",
    capabilities: { streaming: false },
    defaultInputModes: ["text/plain"],
    defaultOutputModes: ["text/plain", "application/json"],
    skills: [{ id: "hold-a-room", name: "Hold a room", description: "Find a stay in a town and hold it for a number of nights.", tags: ["travel"] }],
  });
}

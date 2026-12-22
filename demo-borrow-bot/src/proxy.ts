import { NextResponse, type NextRequest } from "next/server";

/**
 * Slack and Dome reach this app through a public address. Only the two routes
 * that check a signature or a token answer there. The test page stays local.
 */
const PUBLIC = ["/api/slack/events", "/api/mcp"];

export function proxy(req: NextRequest) {
  const host = (req.headers.get("host") ?? "").replace(/:\d+$/, "");
  if (["localhost", "127.0.0.1"].includes(host) || PUBLIC.includes(req.nextUrl.pathname)) return NextResponse.next();
  return new NextResponse("Not found", { status: 404 });
}

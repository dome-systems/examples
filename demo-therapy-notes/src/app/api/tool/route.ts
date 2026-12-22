import { callTool, DomeError } from "@/lib/dome";
import { session } from "@/lib/session";

/**
 * Tools a screen may call directly. Every person can try every one of these:
 * the app does not hide what someone may not do, so you can see Dome refuse it.
 * The two tools that need approval start in the chat.
 */
const TOOLS = ["notes/list_sessions", "notes/get_session_notes", "notes/list_billing_issues", "notes/delete_session"];

export async function POST(req: Request) {
  const who = await session();
  if (!who) return Response.json({ error: "Sign in again." }, { status: 401 });
  const { tool, args } = await req.json();
  if (!TOOLS.includes(tool) || typeof args !== "object" || !args) return Response.json({ error: "Unknown tool." }, { status: 400 });
  try {
    return Response.json(await callTool(who.token, tool, args));
  } catch (err) {
    return Response.json({ error: err instanceof DomeError ? err.message : "The gateway could not be reached." }, { status: 502 });
  }
}

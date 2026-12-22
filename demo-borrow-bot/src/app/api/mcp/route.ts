import { handlePostTool } from "@/lib/post-tool";
import { record } from "@/lib/posts";

/** The address Dome calls: https://<your address>/api/mcp */
export async function POST(req: Request) {
  const env = { toolToken: process.env.POST_TOOL_TOKEN, slackBotToken: process.env.SLACK_BOT_TOKEN };
  const { status, body } = await handlePostTool(await req.text(), req.headers.get("x-post-tool-token"), env, record);
  return body === undefined ? new Response(null, { status }) : Response.json(body, { status });
}

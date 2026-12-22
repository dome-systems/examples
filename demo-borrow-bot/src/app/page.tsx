import { Shed } from "@/components/shed";

export const dynamic = "force-dynamic";

export default function Page() {
  const settings = ["POST_TOOL_TOKEN", "SLACK_CHANNEL_ID", "SLACK_SIGNING_SECRET", "DOME_WEBHOOK_URL", "DOME_WEBHOOK_SECRET", "SLACK_BOT_TOKEN"].map((name) => ({ name, set: Boolean(process.env[name]), optional: name === "SLACK_BOT_TOKEN" }));
  return <Shed settings={settings} />;
}

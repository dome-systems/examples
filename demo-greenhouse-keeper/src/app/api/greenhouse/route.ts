import { DomeError, gateway } from "@dome-demos/kit/server";

/** What the window shows. This agent may look, and a Rule stops it doing anything else. */
export async function GET() {
  try {
    const dome = gateway();
    const [beds, journal] = await Promise.all([dome.callTool("greenhouse/read_beds"), dome.callTool("greenhouse/read_journal")]);
    const refused = [beds, journal].find((s) => s.outcome !== "returned");
    if (refused) return Response.json({ error: `Dome refused to show the greenhouse: ${refused.reason}` }, { status: 502 });
    return Response.json({ ...(beds.received as object), ...(journal.received as object) });
  } catch (err) {
    return Response.json({ error: err instanceof DomeError ? err.message : "The gateway could not be reached." }, { status: 502 });
  }
}

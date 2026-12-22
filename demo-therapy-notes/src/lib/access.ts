import "server-only";
import type { AccessRequest } from "./approvals";
import { callTool, type ToolStep } from "./dome";
import type { Person } from "./people";
import { approvals, keep } from "./store";

type Who = { person: Person; token: string; browser: string };

/**
 * Make a call that needs approval. Dome pauses it and tells this app through a
 * webhook, and this app remembers who asked and why.
 */
export async function requestAccess(who: Who, tool: string, patient_id: string, reason: string): Promise<ToolStep> {
  const step = { kind: "tool" as const, tool, arguments: { patient_id } };
  if (!/^P-\d+$/.test(patient_id)) return { ...step, outcome: "error", reason: "Say which patient, for example P-201." };
  if (!reason.trim()) return { ...step, outcome: "error", reason: "Ask the person why they need it." };

  const asked = await approvals(who.browser);
  const open = asked.open(who.person.sub, tool, patient_id);
  if (open?.hidden) {
    asked.show(open.id);
    await keep(who.browser, asked);
  }
  if (open?.status === "approved") return redeem(who, open);
  if (open) return { ...step, outcome: "waiting", reason: "Already requested, and still waiting.", request_id: open.id };

  let result = await callTool(who.token, tool, { patient_id });
  // Dome reports a rejected or expired request once more before it opens a new one.
  if (result.outcome === "refused" && /denied by escalation/.test(result.reason ?? "")) result = await callTool(who.token, tool, { patient_id });
  if (result.outcome === "waiting" && result.request_id) {
    const mine = await approvals(who.browser);
    mine.add({ id: result.request_id, tool, patient_id, reason: reason.trim().slice(0, 300), requester: { sub: who.person.sub, name: who.person.name } });
    await keep(who.browser, mine);
  }
  return result;
}

/** Make the same call again after approval. Dome lets it through once. */
export async function redeem(who: Who, request: AccessRequest): Promise<ToolStep> {
  const mine = await approvals(who.browser);
  mine.set(request.id, "used");
  await keep(who.browser, mine);
  try {
    return await callTool(who.token, request.tool, { patient_id: request.patient_id });
  } catch (err) {
    mine.set(request.id, "approved");
    await keep(who.browser, mine);
    throw err;
  }
}

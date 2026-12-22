import "server-only";
import type { AccessRequest } from "./approvals";
import { callTool, type ToolStep } from "./dome";
import type { Person } from "./people";
import { approvals, firstId, keep } from "./store";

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

  return call(who, tool, patient_id, reason.trim().slice(0, 300));
}

/** Make the call. If Dome pauses it, remember who asked and why. */
async function call(who: Who, tool: string, patient_id: string, reason: string): Promise<ToolStep> {
  let result = await callTool(who.token, tool, { patient_id });
  // Dome reports a rejected or expired request once more before it opens a new one.
  if (result.outcome === "refused" && /denied by escalation/.test(result.reason ?? "")) result = await callTool(who.token, tool, { patient_id });
  if (result.outcome !== "waiting" || !result.request_id) return result;
  const id = await firstId(who.person.sub, tool, patient_id, result.request_id);
  const mine = await approvals(who.browser);
  mine.add({ id, tool, patient_id, reason, requester: { sub: who.person.sub, name: who.person.name } });
  await keep(who.browser, mine);
  return { ...result, request_id: id };
}

/**
 * Make the same call again after approval. Dome lets it through once. On a public
 * site another visitor may have used that approval, and then Dome asks June again.
 */
export async function redeem(who: Who, request: AccessRequest): Promise<ToolStep> {
  const mine = await approvals(who.browser);
  mine.set(request.id, "used");
  await keep(who.browser, mine);
  try {
    const result = await call(who, request.tool, request.patient_id, request.reason);
    return result.outcome === "waiting" ? { ...result, reason: "Another visitor used that approval first. June has been asked again." } : result;
  } catch (err) {
    mine.set(request.id, "approved");
    await keep(who.browser, mine);
    throw err;
  }
}

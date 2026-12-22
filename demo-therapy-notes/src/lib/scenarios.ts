import type { Role } from "./people";

export const TUTORIAL = "https://developer.domesystems.ai/tutorials/examples/protect-sensitive-records";

/** What to try, in order, and what each one shows. */
export const SCENARIOS = [
  {
    title: "Get ready without a name",
    who: "kc-nadia",
    steps: ["As Nadia, open Patient P-201.", "Ask what changed since the last session."],
    see: "The assistant compares both sessions. The name, birth date, and address never reach it.",
    how: "A guard hides those fields on their way back from the records.",
  },
  {
    title: "Ask for something outside your job",
    who: "kc-theo",
    steps: ["As Theo, ask what happened in P-201's last session."],
    see: "Refused. Theo fixes billing, so session notes are not his to read.",
    how: "A rule checks who is signed in before any tool runs.",
  },
  {
    title: "Get approval for one call",
    who: "kc-theo",
    steps: ["As Theo, say you want to call about P-201's claim.", "Switch to June and approve it.", "Switch back to Theo."],
    see: "The assistant carries on with a phone and insurance number, and nothing else.",
    how: "An escalation pauses the call for June. A guard then trims what comes back.",
  },
  {
    title: "Try a record under legal hold",
    who: "kc-theo",
    steps: ["As Theo, say you want to call about P-203's claim.", "Approve it as June, then switch back."],
    see: "Still blocked, even though June said yes.",
    how: "A guard withholds the whole record for everyone.",
  },
] as const;

/** What each person can do, shown where they start. */
export const ABOUT: Record<Role, { can: string; asks: string; never: string }> = {
  therapist: { can: "Read session notes, with the patient's identity hidden", asks: "A patient's name, birth date, and address", never: "Billing details, or deleting a record" },
  "office-admin": { can: "See billing and scheduling problems", asks: "A patient's phone and insurance number", never: "Session notes, or a patient's identity" },
  supervisor: { can: "Approve or reject requests, and read session notes with the identity hidden", asks: "Nothing. June decides", never: "Decide a request of their own" },
};

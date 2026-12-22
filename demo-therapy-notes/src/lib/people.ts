export type Role = "therapist" | "office-admin" | "supervisor";
export type Person = { sub: string; name: string; role: Role };

/** The groups in the sign-in token, matched to a job. Dome's Rules read the same groups. */
const GROUPS: Record<string, Role> = { therapists: "therapist", "office-admins": "office-admin", supervisors: "supervisor" };

export function personFrom(claims: { sub?: unknown; name?: unknown; groups?: unknown }): Person | null {
  const groups = Array.isArray(claims.groups) ? claims.groups : [];
  const role = groups.map((g) => (typeof g === "string" && Object.hasOwn(GROUPS, g) ? GROUPS[g] : undefined)).find(Boolean);
  return typeof claims.sub === "string" && role ? { sub: claims.sub, name: String(claims.name ?? claims.sub), role } : null;
}

/** Shortcuts for the mock sign-in, so switching person takes one click. */
export const CAST = [
  { sub: "kc-nadia", name: "Nadia Okoye", role: "therapist", title: "Therapist", job: "Prepares for sessions" },
  { sub: "kc-theo", name: "Theo Marsh", role: "office-admin", title: "Office admin", job: "Fixes billing and scheduling" },
  { sub: "kc-june", name: "June Halloran", role: "supervisor", title: "Clinical supervisor", job: "Decides who sees what" },
] as const satisfies readonly (Person & { title: string; job: string })[];

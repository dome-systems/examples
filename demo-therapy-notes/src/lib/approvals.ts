import { createHmac, timingSafeEqual } from "node:crypto";
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import type { Person } from "./people";

/** The tools dome/approve.tf sends to a supervisor. */
export const NEEDS_APPROVAL = ["notes/get_billing_contact", "notes/get_patient_identity"];

/**
 * Requests waiting for a supervisor.
 *
 * Dome holds the decision and enforces it. This file only remembers who asked
 * for what, because Dome's notice does not carry the person or the patient.
 */
export type Status = "sending" | "waiting" | "approved" | "rejected" | "used" | "expired";
export type AccessRequest = {
  /** The gateway's x-request-id for the paused call. Dome's notice repeats it as trace_id. */
  id: string;
  tool: string;
  patient_id: string;
  reason: string;
  requester: { sub: string; name: string };
  status: Status;
  created_at: string;
  expires_at?: string;
  decided_by?: string;
  /** Cleared from the screen by a reset, while Dome still holds the request. */
  hidden?: boolean;
};
/** action_url can decide the request, so it stays on the server. */
export type Stored = AccessRequest & { action_url?: string };
/** Matches "lifetime" in dome/approve.tf. */
const LIFETIME_MS = 15 * 60_000;
export type Notice = { action_url: string; expires_at?: string };

export class Approvals {
  private requests: Stored[] = [];
  private notices: Record<string, Notice> = {};

  private file?: string;

  /** Start from a file that keeps them, or from a list. */
  constructor(from?: string | Stored[]) {
    if (Array.isArray(from)) this.requests = from;
    if (typeof from !== "string") return;
    const file = (this.file = from);
    try {
      ({ requests: this.requests, notices: this.notices } = JSON.parse(readFileSync(file, "utf8")));
    } catch {
      // Nothing saved yet.
    }
  }

  private save() {
    if (!this.file) return;
    mkdirSync(dirname(this.file), { recursive: true });
    writeFileSync(`${this.file}.tmp`, JSON.stringify({ requests: this.requests, notices: this.notices }), { mode: 0o600 });
    renameSync(`${this.file}.tmp`, this.file);
  }

  /** Requesters see their own. Supervisors see everyone's. */
  list(person: Person): AccessRequest[] {
    const expired = this.requests.filter((r) => (r.status === "waiting" || r.status === "sending") && Date.parse(r.expires_at ?? r.created_at) + (r.expires_at ? 0 : LIFETIME_MS) < Date.now());
    for (const r of expired) r.status = "expired";
    if (expired.length) this.save();
    return this.requests
      .filter((r) => !r.hidden && (person.role === "supervisor" || r.requester.sub === person.sub))
      .map(({ action_url, ...rest }) => rest)
      .reverse();
  }

  /** Everything, for whoever saves it. It holds action_url, so never send it to a browser. */
  all() {
    return this.requests;
  }

  /** Requests that Dome's notice has not reached yet. */
  sending() {
    return this.requests.filter((r) => r.status === "sending").map((r) => r.id);
  }

  get(id: string) {
    return this.requests.find((r) => r.id === id);
  }

  /** The request this person still has open for one tool and patient. */
  open(sub: string, tool: string, patient_id: string) {
    return this.requests.find((r) => r.requester.sub === sub && r.tool === tool && r.patient_id === patient_id && ["sending", "waiting", "approved"].includes(r.status));
  }

  /**
   * Start over. Dome still holds an open request, and sends no second notice for
   * the same one, so keep it out of sight until someone asks for it again.
   */
  reset() {
    this.requests = this.requests.filter((r) => ["sending", "waiting", "approved"].includes(r.status));
    for (const r of this.requests) r.hidden = true;
    this.save();
  }

  show(id: string) {
    const request = this.get(id);
    if (request) delete request.hidden;
    this.save();
  }

  add(request: Omit<AccessRequest, "status" | "created_at">) {
    this.requests.push({ ...request, status: "sending", created_at: new Date().toISOString() });
    const early = this.notices[request.id];
    if (early) this.attach(request.id, early);
    this.save();
  }

  /** Match a notice to a request by ID. Never by arrival order: two people can be waiting at once. */
  notice(id: string, notice: Notice) {
    this.notices[id] = notice;
    this.attach(id, notice);
    this.save();
  }

  private attach(id: string, notice: Notice) {
    const request = this.get(id);
    if (!request || request.status !== "sending") return;
    Object.assign(request, notice, { status: "waiting" });
    delete this.notices[id];
  }

  set(id: string, status: Status, decided_by?: string) {
    const request = this.get(id);
    if (!request) return;
    request.status = status;
    if (decided_by) request.decided_by = decided_by;
    if (status !== "waiting") delete request.action_url;
    this.save();
  }
}

/**
 * Dome checks that a decision comes from a signed-in person. It does not check
 * which person, so this app must: supervisors only, and never your own request.
 */
export function mayDecide(person: Person, request: AccessRequest): boolean {
  return person.role === "supervisor" && request.requester.sub !== person.sub;
}

/** Check a delivery the Standard Webhooks way. */
export function verifyWebhook(headers: Headers, body: string, secret: string, now = Date.now()): boolean {
  const id = headers.get("webhook-id");
  const timestamp = headers.get("webhook-timestamp");
  if (!id || !timestamp || !(Math.abs(now / 1000 - Number(timestamp)) <= 300)) return false;
  const expected = createHmac("sha256", Buffer.from(secret.replace(/^whsec_/, ""), "base64")).update(`${id}.${timestamp}.${body}`).digest();
  return (headers.get("webhook-signature") ?? "").split(" ").some((part) => {
    const given = Buffer.from(part.replace(/^v1,/, ""), "base64");
    return part.startsWith("v1,") && given.length === expected.length && timingSafeEqual(given, expected);
  });
}

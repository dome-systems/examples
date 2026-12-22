import "server-only";
import { join } from "node:path";
import { Approvals, visitors, type Notice } from "./approvals";
import { hosted, load, save } from "./cache";

// On your computer: one store, in a file, kept across hot reloads.
const g = globalThis as typeof globalThis & { kcApprovals?: Approvals };
const local = hosted ? undefined : (g.kcApprovals ??= new Approvals(join(process.cwd(), ".data/approvals.json")));
const shared = visitors({ load, save });

/** The requests this browser can see. */
export const approvals = async (browser: string) => local ?? shared.list(browser);

/** Save after a change. The file saves itself. */
export const keep = async (browser: string, changed: Approvals) => {
  if (!local) await shared.keep(browser, changed);
};

/** Dome's notice names the request and not the browser, so it waits here until a browser looks. */
export const notice = async (id: string, value: Notice) => (local ? local.notice(id, value) : shared.notice(id, value));

/** Tell every browser that is waiting for the same request. */
export const answered = async (id: string, status: "approved" | "rejected", decided_by: string) => {
  if (!local) await shared.answer(id, { status, decided_by });
};

/** The ID to wait for. See visitors() for why it can be an earlier one. */
export const firstId = async (sub: string, tool: string, patient_id: string, id: string) => (local ? id : shared.first(sub, tool, patient_id, id));

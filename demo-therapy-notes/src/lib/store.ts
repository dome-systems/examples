import "server-only";
import { join } from "node:path";
import { Approvals, type Notice, type Stored } from "./approvals";
import { hosted, load, save } from "./cache";

// On your computer: one store, in a file, kept across hot reloads.
const g = globalThis as typeof globalThis & { kcApprovals?: Approvals };
const local = hosted ? undefined : (g.kcApprovals ??= new Approvals(join(process.cwd(), ".data/approvals.json")));

/**
 * The requests this browser can see. On a public site, strangers sign in as the
 * same invented people, so one stranger's requests stay out of the next one's list.
 */
export async function approvals(browser: string): Promise<Approvals> {
  if (local) return local;
  const mine = new Approvals((await load<Stored[]>(`requests ${browser}`)) ?? []);
  for (const id of mine.sending()) {
    const notice = await load<Notice>(`notice ${id}`);
    if (notice) mine.notice(id, notice);
  }
  return mine;
}

/** Save after a change. The file saves itself. */
export const keep = async (browser: string, changed: Approvals) => {
  if (!local) await save(`requests ${browser}`, changed.all());
};

/** Dome's notice names the request and not the browser, so it waits here until the right browser looks. */
export const notice = async (id: string, value: Notice) => (local ? local.notice(id, value) : save(`notice ${id}`, value));

import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import type { ToolStep } from "@dome-demos/kit/types";

/**
 * Loans waiting for the curator. Dome holds each decision and enforces it. This
 * file only remembers what was asked, because Dome's notice does not carry the
 * object, the borrower, or the weeks.
 */
export const LOAN = "museum/loan_object";
/** Matches "lifetime" in dome/approve-in-app.tf. */
const LIFETIME_MS = 15 * 60_000;

export type Who = { sub: string; name: string; groups: string[]; token: string };
export type Status = "waiting" | "approved" | "denied" | "used" | "expired";
/** `id` is the x-request-id of the paused call. Dome's notice repeats it as trace_id. */
export type Loan = { id: string; details: Record<string, unknown>; by: { sub: string; name: string }; at: number; status: Status; decided_by?: string };
/** `ready` says Dome's notice has arrived. The link in it can decide the loan, so it stays on the server. */
export type Shown = Loan & { ready: boolean };
export type Notice = { action_url: string; judgment_id: string };
export type Store = { load: <T>(key: string) => Promise<T | undefined>; save: (key: string, value: unknown) => Promise<void> };
type Call = (tool: string, args?: Record<string, unknown>) => Promise<ToolStep>;

/** Dome treats the same person asking for exactly the same loan as one request. So does this. */
const same = (who: { sub: string }, details: Record<string, unknown>) => createHash("sha256").update(JSON.stringify([who.sub, Object.entries(details).sort(([a], [b]) => (a < b ? -1 : 1))])).digest("hex");

export function loans({ load, save }: Store) {
  async function read(id: string | undefined): Promise<Shown | undefined> {
    const loan = id && (await load<Loan>(`loan ${id}`));
    if (!loan) return;
    const notice = await load<Notice>(`notice ${id}`);
    // Someone may have decided in Dome instead.
    const verdict = loan.status === "waiting" && notice && (await load<string>(`verdict ${notice.judgment_id}`));
    if (verdict) loan.status = verdict === "approve" ? "approved" : "denied";
    if (loan.status === "waiting" && Date.now() - loan.at > LIFETIME_MS) loan.status = "expired";
    return { ...loan, ready: !!notice };
  }
  const write = ({ ready, ...loan }: Shown) => save(`loan ${loan.id}`, loan);
  const ids = async (browser: string) => (await load<string[]>(`browser ${browser}`)) ?? [];

  return {
    /** The curator sees every loan asked for in this browser. Everyone else sees their own. */
    async list(browser: string, who: Who) {
      const all = await Promise.all((await ids(browser)).map(read));
      return all.filter((l): l is Shown => !!l && (isCurator(who) || l.by.sub === who.sub)).reverse();
    },

    /** Forget this browser's loans. One that Dome still holds comes back when it is asked for again. */
    reset: (browser: string) => save(`browser ${browser}`, []),

    /** Wrap the gateway's callTool, to remember each loan that Dome pauses. */
    watch: (browser: string, who: Who, call: Call): Call => async (tool, args = {}) => {
      let step = await call(tool, args);
      if (step.tool !== LOAN) return step;
      const key = `asked ${same(who, args)}`;
      const loan = await read(await load<string>(key));
      const mine = await ids(browser);
      // Dome reports a decided request once more before it opens a new one. Pass that
      // on if the curator said no here. Otherwise it is about an old request, so ask again.
      const over = step.outcome === "refused" && /denied by escalation/.test(step.reason ?? "");
      if (over && !(loan?.status === "denied" && mine.includes(loan.id))) step = await call(tool, args);

      if (step.outcome === "waiting" && step.request_id) {
        const id = loan?.status === "waiting" ? loan.id : step.request_id;
        if (id !== loan?.id) await write({ id, details: args, by: { sub: who.sub, name: who.name }, at: Date.now(), status: "waiting", ready: false });
        await save(key, id);
        await save(`browser ${browser}`, [...mine.filter((m) => m !== id), id].slice(-20));
      } else if (loan) {
        if (step.outcome === "returned") await write({ ...loan, status: "used" });
        await save(key, "");
      }
      return step;
    },

    /**
     * Record a decision in Dome, with the curator's own token. Dome checks that the
     * decision comes from a signed-in person. It does not check which person, so
     * this does: a curator, and never for their own loan.
     */
    async decide(browser: string, who: Who, id: string, verdict: "approve" | "deny"): Promise<{ status: number; error?: string }> {
      const loan = (await ids(browser)).includes(id) ? await read(id) : undefined;
      if (!loan) return { status: 404, error: "That loan was not found." };
      if (!isCurator(who) || loan.by.sub === who.sub) return { status: 403, error: "Only a curator can decide, and never their own loan." };
      const notice = await load<Notice>(`notice ${id}`);
      if (loan.status !== "waiting" || !notice) return { status: 409, error: "This loan is no longer waiting." };
      const link = new URL(notice.action_url);
      const res = await fetch(link.origin + link.pathname, {
        method: "POST",
        headers: { "x-dome-act-as": who.token },
        body: new URLSearchParams({ t: link.searchParams.get("t") ?? "", verdict }),
      });
      const recorded = verdict === "approve" ? "This request was approved" : "This request was denied";
      if (!res.ok || !(await res.text()).includes(recorded)) return { status: 502, error: "Dome did not record the decision. Try again." };
      await write({ ...loan, status: verdict === "approve" ? "approved" : "denied", decided_by: who.name });
      return { status: 200 };
    },

    /** Something Dome sent: a loan was paused, or somebody decided one. */
    async heard(event: { event_type?: string; correlation?: { trace_id?: string }; data?: Record<string, string> }) {
      const { event_type, correlation, data = {} } = event;
      if (event_type === "escalation.judgment.create" && correlation?.trace_id && data.action_url) await save(`notice ${correlation.trace_id}`, { action_url: data.action_url, judgment_id: data.judgment_id });
      if (event_type === "escalation.judgment.resolve" && data.judgment_id) await save(`verdict ${data.judgment_id}`, data.verdict);
    },
  };
}

export const isCurator = (who: { groups: string[] }) => who.groups.includes("curators");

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

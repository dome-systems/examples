"use client";

import { useCallback, useEffect, useState } from "react";
import { base } from "@dome-demos/kit/base";
import { Badge, Button } from "@dome-systems/ds-demos/components";
import type { Shown } from "./loans";
import "./decisions.css";

const OBJECTS: Record<string, string> = { "H-07": "The Sighing Teapot", "H-12": "A Chair That Has Heard Things", "H-31": "The Reluctant Umbrella" };
const STATUS = {
  waiting: { color: "warning", label: "Waiting for you" },
  approved: { color: "success", label: "Approved" },
  denied: { color: "error", label: "Denied" },
  used: { color: "success", label: "Approved and lent" },
  expired: { color: "neutral", label: "Expired" },
} as const;

const what = ({ details }: Shown) => OBJECTS[String(details.object_id)] ?? String(details.object_id);
const where = ({ details }: Shown) => `To ${details.borrower}, for ${details.weeks} ${details.weeks === 1 ? "week" : "weeks"}`;

/** What the curator sees instead of the chat. */
export function Decisions({ name }: { name: string }) {
  const [view, setView] = useState<{ here: boolean; loans: Shown[] } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    const res = await fetch(`${base}/api/loans`).catch(() => null);
    if (res?.status === 401) window.location.reload();
    if (res?.ok) setView(await res.json());
  }, []);
  useEffect(() => {
    void refresh();
    const timer = setInterval(() => !document.hidden && refresh(), 2500);
    return () => clearInterval(timer);
  }, [refresh]);

  const decide = async (id: string, verdict: "approve" | "deny") => {
    setBusy(true);
    setError("");
    const res = await fetch(`${base}/api/loans`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id, verdict }) }).catch(() => null);
    if (!res?.ok) setError((await res?.json().catch(() => null))?.error ?? "The app could not be reached.");
    await refresh();
    setBusy(false);
  };

  const open = view?.loans.filter((l) => l.status === "waiting") ?? [];
  const past = view?.loans.filter((l) => l.status !== "waiting") ?? [];
  return (
    <main className="dk-chat">
      <header className="dk-head">
        <div className="dk-column dk-row">
          <h1 className="text-label-2">
            Loans <span className="text-body-3">You are {name}, the curator</span>
          </h1>
        </div>
      </header>
      <div className="dk-log">
        <div className="dk-column">
          {error && (
            <p className="dk-notice text-body-3" role="alert">
              {error}
            </p>
          )}
          {view && !open.length && (
            <div className="mu-none">
              <h2 className="text-label-1">Nobody is waiting on you</h2>
              <p className="text-body-2">When Ambrose asks to lend something, Dome pauses it and it appears here.</p>
            </div>
          )}
          {open.map((l) => (
            <article className="mu-loan" key={l.id}>
              <header className="dk-row">
                <h2 className="text-label-1">{what(l)}</h2>
                <Badge color="warning">{STATUS.waiting.label}</Badge>
              </header>
              <p className="text-body-2">{where(l)}</p>
              <p className="text-body-3">Asked for by {l.by.name}. Your answer covers this one loan, once.</p>
              {!view!.here ? (
                <p className="text-body-3">
                  Decide this one in Dome. Request ID: <code>{l.id}</code>
                </p>
              ) : l.ready ? (
                <div className="mu-answers">
                  <Button size="sm" color="primary" emphasis="high" disabled={busy} onClick={() => decide(l.id, "approve")}>
                    Approve once
                  </Button>
                  <Button size="sm" emphasis="low" disabled={busy} onClick={() => decide(l.id, "deny")}>
                    Deny
                  </Button>
                </div>
              ) : (
                <p className="text-body-3" role="status">
                  Dome is still sending this one. It can take about 20 seconds.
                </p>
              )}
            </article>
          ))}
          {past.length > 0 && (
            <section>
              <h2 className="text-label-2">Earlier</h2>
              <ul>
                {past.map((l) => (
                  <li className="mu-past dk-row" key={l.id}>
                    <span className="text-body-2">
                      {what(l)}
                      <small className="text-body-3">{where(l)}</small>
                    </span>
                    <Badge color={STATUS[l.status].color}>{STATUS[l.status].label}</Badge>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}

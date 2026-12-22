"use client";

import { useState } from "react";
import { Button } from "@dome-systems/ds-demos/components";
import type { AccessRequest } from "@/lib/approvals";
import { api } from "@/lib/client";
import { Face } from "./brand";
import { Page } from "./page";
import { StatusBadge, WANTS } from "./request-card";

export function Decisions({ requests, onDecided }: { requests: AccessRequest[]; onDecided: () => Promise<void> }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const open = requests.filter((r) => r.status === "waiting" || r.status === "sending");
  const past = requests.filter((r) => !open.includes(r)).slice(0, 8);
  const decide = async (id: string, verdict: "approve" | "deny") => {
    setBusy(true);
    setError("");
    try {
      await api("/api/requests", { action: "decide", id, verdict });
    } catch (err) {
      setError((err as Error).message);
    }
    await onDecided();
    setBusy(false);
  };
  return (
    <Page title={open.length ? `${open.length} ${open.length === 1 ? "request needs" : "requests need"} you` : "Nobody is waiting on you"}>
      <p className="quiet">You are June, the clinical supervisor. An approval covers one person, one patient, and one lookup. The person and the assistant both see what comes back.</p>
      {error && <p className="notice" role="alert">{error}</p>}
      {open.map((r) => (
        <article className="entry" key={r.id}>
          <header>
            <div className="named">
              <Face name={r.requester.name} sub={r.requester.sub} />
              <div>
                <h2>{r.requester.name}</h2>
                <small>
                  Wants the {WANTS[r.tool]} of patient {r.patient_id}
                </small>
              </div>
            </div>
          </header>
          <blockquote>{r.reason}</blockquote>
          {r.status === "sending" ? (
            <p className="quiet">Dome is still sending this one. It can take about 20 seconds.</p>
          ) : (
            <div className="actions">
              <Button size="sm" color="primary" emphasis="high" disabled={busy} onClick={() => decide(r.id, "approve")}>
                Approve once
              </Button>
              <Button size="sm" emphasis="low" disabled={busy} onClick={() => decide(r.id, "deny")}>
                Reject
              </Button>
            </div>
          )}
        </article>
      ))}
      {past.length > 0 && (
        <section className="past">
          <h2>Earlier</h2>
          {past.map((r) => (
            <div key={r.id}>
              <span>
                {r.requester.name}, patient {r.patient_id}
                <small>{WANTS[r.tool]}</small>
              </span>
              <StatusBadge status={r.status} />
            </div>
          ))}
        </section>
      )}
    </Page>
  );
}

"use client";

import { useEffect, useState } from "react";
import { base } from "@dome-demos/kit/base";
import { Badge } from "@dome-systems/ds-demos/components";
import "./greenhouse.css";

type Bed = { bed: string; name: string; moisture: number; needs_litres: number; note: string };
type View = { beds: Bed[]; journal: { at: string; entry: string }[] };

const when = (at: string) => new Date(at).toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

export function Greenhouse() {
  const [view, setView] = useState<View | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const look = async () => {
      if (document.hidden) return;
      const res = await fetch(`${base}/api/greenhouse`).catch(() => null);
      const body = await res?.json().catch(() => null);
      if (res?.ok) setView(body);
      setError(res?.ok ? "" : (body?.error ?? "This page could not reach its own server."));
    };
    void look();
    const timer = setInterval(look, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="gh">
      <div className="dk-head">
        <div className="dk-column dk-row">
          <h1 className="text-label-2">
            Greenhouse <span className="text-body-3">Looked after by the keeper, every day at 7:00</span>
          </h1>
        </div>
      </div>
      <div className="dk-column gh-body">
        <p className="gh-run text-body-3">
          Too early for you as well? Start the morning rounds yourself: <code>dome triggers fire morning-rounds</code>
        </p>
        {error && (
          <p className="dk-notice text-body-3" role="alert">
            {error}
          </p>
        )}
        <section aria-label="Beds">
          <ul className="gh-beds">
            {view?.beds.map((b) => (
              <li key={b.bed}>
                <div className="dk-row">
                  <h2 className="text-label-2">{b.name}</h2>
                  <Badge size="sm" color={b.needs_litres ? "warning" : "success"}>
                    {b.needs_litres ? `Needs ${b.needs_litres} litres` : "Fine"}
                  </Badge>
                </div>
                <div className="gh-meter" role="meter" aria-label={`${b.name} moisture`} aria-valuenow={b.moisture} aria-valuemin={0} aria-valuemax={100} data-dry={b.needs_litres ? "" : undefined}>
                  <span style={{ width: `${b.moisture}%` }} />
                </div>
                <p className="text-body-3">
                  Moisture {b.moisture}%. {b.note}
                </p>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="journal">
          <h2 id="journal" className="text-label-2">
            Journal
          </h2>
          <ol className="gh-journal">
            {view?.journal.map((j) => (
              <li key={j.at}>
                <time className="text-body-3" dateTime={j.at} suppressHydrationWarning>
                  {when(j.at)}
                </time>
                <p className="text-body-2">{j.entry}</p>
              </li>
            ))}
          </ol>
        </section>
        {!view && !error && <p className="dk-thinking text-body-2">Looking in</p>}
      </div>
    </main>
  );
}

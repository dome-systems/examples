"use client";

import { base } from "@/lib/base";
import { useEffect, useState } from "react";
import { Button } from "@dome-systems/ds-demos/components";
import { Close } from "@dome-systems/ds-demos/icons";
import { CAST } from "@/lib/people";
import { SCENARIOS, TUTORIAL } from "@/lib/scenarios";

/** Which thing to try is open, or null when the guide is closed. Switching person reloads the page, so the browser remembers it. */
const PLACE = `guide:${base}`;
const keepPlace = (at: number | null) => (at === null ? sessionStorage.removeItem(PLACE) : sessionStorage.setItem(PLACE, String(at)));

export function useGuide() {
  const [at, setAt] = useState<number | null>(null);
  useEffect(() => {
    const kept = sessionStorage.getItem(PLACE);
    if (kept !== null) setAt(Number(kept));
  }, []);
  return [at, (next: number | null) => (keepPlace(next), setAt(next))] as const;
}

/** Which part of Dome the demo is about. */
export function Shows() {
  return (
    <p className="shows">
      Shows <a href="https://developer.domesystems.ai/docs/govern/guards">filters</a> in Dome: patient details stay hidden until June approves.
    </p>
  );
}

/** The steps, beside the app so that people can read them while they do them. */
export function Guide({ current, at, onAt }: { current: string; at: number; onAt: (at: number | null) => void }) {
  return (
    <aside className="panel guide" aria-label="Things to try" onKeyDown={(e) => e.key === "Escape" && onAt(null)}>
      <header className="head">
        <h2>Things to try</h2>
        <Button size="sm" emphasis="ghost" iconStart={Close} aria-label="Close" onClick={() => onAt(null)} />
      </header>
      <Shows />
      <ol>
        {SCENARIOS.map((s, i) => {
          const name = CAST.find((p) => p.sub === s.who)!.name.split(" ")[0];
          const open = i === at;
          return (
            <li key={s.title} data-open={open || undefined}>
              {/* -1 keeps the guide open with nothing expanded. */}
              <button type="button" aria-expanded={open} onClick={() => onAt(open ? -1 : i)}>
                <span className="number">{i + 1}</span>
                {s.title}
              </button>
              {open && (
                <div>
                  {current !== s.who && (
                    <a className="switch" href={`${base}/api/auth/sign-in?person=${s.who}`}>
                      Switch to {name} to start
                    </a>
                  )}
                  <ol>
                    {s.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                  <h3>What you should see</h3>
                  <p>{s.see}</p>
                  <h3>Why</h3>
                  <p>{s.how}</p>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <p className="quiet">
        Want to build this? <a href={TUTORIAL}>Follow the tutorial</a>
      </p>
    </aside>
  );
}

/** The same list for the sign-in page. Choosing one signs you in with the guide open at it. */
export function Tries() {
  return (
    <ol className="tries">
      {SCENARIOS.map((s, i) => (
        <li key={s.title}>
          <a href={`${base}/api/auth/sign-in?person=${s.who}`} onClick={() => keepPlace(i)}>
            <span className="number">{i + 1}</span>
            <span>
              <strong>{s.title}</strong>
              <small>{s.see}</small>
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}

"use client";

import { useEffect, useState } from "react";
import { Button } from "@dome-systems/ds-demos/components";
import { Close } from "@dome-systems/ds-demos/icons";
import { base, tutorialUrl } from "./base";
import { Shows } from "./shows";
import type { Demo } from "./types";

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

/** The steps, beside the app so that people can read them while they do them. */
export function Guide({ demo, current, at, onAt }: { demo: Demo; current?: string; at: number; onAt: (at: number | null) => void }) {
  return (
    <aside className="dk-panel dk-guide" aria-label="Things to try" onKeyDown={(e) => e.key === "Escape" && onAt(null)}>
      <header className="dk-head dk-row">
        <h2 className="text-label-2">Things to try</h2>
        <Button size="sm" emphasis="ghost" iconStart={Close} aria-label="Close" onClick={() => onAt(null)} />
      </header>
      <Shows shows={demo.shows} />
      <ol>
        {demo.scenarios.map((s, i) => {
          const who = demo.people?.find((p) => p.sub === s.as);
          const open = i === at;
          return (
            <li key={s.title} data-open={open || undefined}>
              {/* -1 keeps the guide open with nothing expanded. */}
              <button type="button" className="text-label-2" aria-expanded={open} onClick={() => onAt(open ? -1 : i)}>
                <span className="dk-number">{i + 1}</span>
                {s.title}
              </button>
              {open && (
                <div className="text-body-3">
                  {who && who.sub !== current && (
                    <a className="dk-switch text-label-3" href={`${base}/api/auth/sign-in?person=${who.sub}`}>
                      Switch to {who.name.split(" ")[0]} to start
                    </a>
                  )}
                  <ol>
                    {s.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                  <h3 className="text-label-3">What you should see</h3>
                  <p>{s.see}</p>
                  <h3 className="text-label-3">Why</h3>
                  <p>{s.how}</p>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <p className="dk-more text-body-3">
        Want to build this? <a href={tutorialUrl(demo)}>Follow the tutorial</a>
      </p>
    </aside>
  );
}

/** The same list for the sign-in page. Choosing one signs you in with the guide open at it. */
export function Tries({ demo }: { demo: Demo }) {
  return (
    <ol className="dk-tries">
      {demo.scenarios.map((s, i) => (
        <li key={s.title}>
          <a href={`${base}/api/auth/sign-in?person=${s.as ?? demo.people?.[0].sub}`} onClick={() => keepPlace(i)}>
            <span className="dk-number">{i + 1}</span>
            <span>
              <strong className="text-label-2">{s.title}</strong>
              <small className="text-body-3">{s.see}</small>
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}

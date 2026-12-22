"use client";

import { base } from "@/lib/base";
import { useEffect, useRef } from "react";
import { Button } from "@dome-systems/ds-demos/components";
import { CAST } from "@/lib/people";
import { SCENARIOS } from "@/lib/scenarios";

export function Scenarios({ current }: { current?: string }) {
  return (
    <ol className="scenarios">
      {SCENARIOS.map((s, i) => {
        const name = CAST.find((p) => p.sub === s.who)!.name.split(" ")[0];
        return (
          <li key={s.title}>
            <h3>
              {i + 1}. {s.title}
            </h3>
            <ol>
              {s.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <dl>
              <dt>You see</dt>
              <dd>{s.see}</dd>
              <dt>How</dt>
              <dd>{s.how}</dd>
            </dl>
            {current !== s.who && <a href={`${base}/api/auth/sign-in?person=${s.who}`}>{current ? `Switch to ${name}` : `Start as ${name}`}</a>}
          </li>
        );
      })}
    </ol>
  );
}

export function Guide({ open, onClose, current }: { open: boolean; onClose: () => void; current: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (open) ref.current?.showModal();
    else ref.current?.close();
  }, [open]);
  return (
    <dialog ref={ref} className="guide" onClose={onClose} aria-labelledby="guide-title" onClick={(e) => e.target === ref.current && onClose()}>
      <div>
        <header>
          <h2 id="guide-title">What to try</h2>
          <Button size="sm" emphasis="low" onClick={onClose}>
            Close
          </Button>
        </header>
        <p>Three people share one assistant. Dome decides what each of them gets from it. Select the line under any reply to see how.</p>
        <Scenarios current={current} />
      </div>
    </dialog>
  );
}

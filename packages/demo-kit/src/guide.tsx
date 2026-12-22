"use client";

import { useEffect, useRef } from "react";
import { Button } from "@dome-systems/ds-demos/components";
import { Close } from "@dome-systems/ds-demos/icons";
import { base } from "./base";
import type { Demo } from "./types";

export function Scenarios({ demo, current }: { demo: Demo; current?: string }) {
  return (
    <ol className="dk-scenarios">
      {demo.scenarios.map((s, i) => {
        const who = demo.people?.find((p) => p.sub === s.as);
        return (
          <li key={s.title}>
            <h3 className="text-label-2">
              {i + 1}. {s.title}
            </h3>
            <ol className="text-body-3">
              {s.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <dl className="text-body-3">
              <dt>You see</dt>
              <dd>{s.see}</dd>
              <dt>Why</dt>
              <dd>{s.how}</dd>
            </dl>
            {who && who.sub !== current && (
              <a className="text-label-3" href={`${base}/api/auth/sign-in?person=${who.sub}`}>
                {current ? "Switch to" : "Start as"} {who.name.split(" ")[0]}
              </a>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export function Guide({ demo, current, open, onClose }: { demo: Demo; current?: string; open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (open) ref.current?.showModal();
    else ref.current?.close();
  }, [open]);
  return (
    <dialog ref={ref} className="dk-guide" onClose={onClose} aria-labelledby="guide-title" onClick={(e) => e.target === ref.current && onClose()}>
      <div>
        <header className="dk-row">
          <h2 id="guide-title" className="text-label-1">
            What to try
          </h2>
          <Button size="sm" emphasis="ghost" iconStart={Close} aria-label="Close" onClick={onClose} />
        </header>
        <Scenarios demo={demo} current={current} />
      </div>
    </dialog>
  );
}

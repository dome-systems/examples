"use client";

import { Badge, Button } from "@dome-systems/ds-demos/components";
import { Close } from "@dome-systems/ds-demos/icons";
import type { Step } from "./types";

type Labels = Record<string, string>;

const OUTCOME = {
  returned: { color: "success", label: "Allowed" },
  answered: { color: "success", label: "Allowed" },
  refused: { color: "error", label: "Refused" },
  blocked: { color: "error", label: "Blocked" },
  limited: { color: "error", label: "Over budget" },
  waiting: { color: "warning", label: "Paused" },
  unconnected: { color: "warning", label: "Not connected" },
  error: { color: "warning", label: "Not done" },
} as const;

const SAY: Record<string, string> = {
  "tool refused": "Dome refused this call, so the tool never ran.",
  "tool blocked": "A guard withheld the whole answer.",
  "tool waiting": "Dome paused this call until a person decides.",
  "tool unconnected": "Dome has no token for this person yet, so the tool never ran.",
  "tool error": "The tool ran and reported a problem.",
  "model refused": "Dome refused this call to the model.",
  "model blocked": "A guard stopped this text. The model's side returned nothing.",
  "model limited": "The budget is used up, so the model never ran.",
  "agent refused": "Dome refused this call, so the other agent was never asked.",
  "agent error": "The other agent did not answer.",
};

const plural = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;

/** One line under a reply. Selecting it opens the panel. */
export function Summary({ steps, open, onOpen }: { steps: Step[]; open: boolean; onOpen: () => void }) {
  const kind = (k: Step["kind"]) => steps.filter((s) => s.kind === k).length;
  const count = (o: Step["outcome"]) => steps.filter((s) => s.outcome === o).length;
  const parts = [
    kind("agent") && plural(kind("agent"), "agent call"),
    kind("tool") && plural(kind("tool"), "tool call"),
    kind("model") && plural(kind("model"), "model call"),
  ].filter(Boolean);
  const stopped = (["refused", "blocked", "limited", "waiting", "unconnected"] as const).filter(count);
  return (
    <button type="button" className="dk-summary text-body-3" aria-expanded={open} onClick={onOpen}>
      {parts.join(", ")}
      {stopped.map((o) => (
        <Badge key={o} size="sm" color={OUTCOME[o].color}>
          {count(o)} {OUTCOME[o].label.toLowerCase()}
        </Badge>
      ))}
      <span>See how</span>
    </button>
  );
}

function StepItem({ step, labels }: { step: Step; labels: Labels }) {
  const { color, label } = OUTCOME[step.outcome];
  const name = (id: string) => labels[id] ?? id;
  const title = step.kind === "tool" ? name(step.tool) : step.kind === "agent" ? `Ask ${name(step.agent)}` : step.outcome !== "answered" ? "Call the model" : step.asked.length ? "The model chose what to do" : "The model wrote the reply";
  const by = step.kind !== "agent" && step.by;
  return (
    <li>
      <header className="dk-row">
        <h3 className="text-label-3">{title}</h3>
        {(step.kind !== "model" || step.outcome !== "answered") && (
          <Badge size="sm" color={color}>
            {label}
          </Badge>
        )}
      </header>
      {by && <p className="text-body-3">By {name(by)}</p>}
      {step.kind === "tool" && <code>{[step.tool, ...Object.values(step.arguments).map(String)].join(" ")}</code>}
      {step.kind === "model" && step.model && (
        <code>
          {step.model}
          {step.tokens ? `, ${step.tokens.toLocaleString("en-US")} tokens` : ""}
        </code>
      )}
      {SAY[`${step.kind} ${step.outcome}`] && <p className="text-body-3">{SAY[`${step.kind} ${step.outcome}`]}</p>}
      {step.outcome !== "blocked" && step.outcome !== "unconnected" && step.reason && <p className="text-body-3">Dome said: {step.reason}.</p>}
      {step.kind === "tool" && step.outcome === "waiting" && step.request_id && <p className="text-body-3">Request ID: <code>{step.request_id}</code></p>}
      {step.kind === "agent" && (
        <details className="text-body-3">
          <summary>What was said</summary>
          <pre>{[step.request, step.reply].filter(Boolean).join("\n\n")}</pre>
        </details>
      )}
      {step.kind === "tool" && step.received !== undefined && (
        <details className="text-body-3">
          <summary>Exactly what came back</summary>
          <pre>{JSON.stringify(step.received, null, 2)}</pre>
        </details>
      )}
    </li>
  );
}

/** The steps behind one reply, read from the gateway's responses and never from the model's words. */
export function Panel({ steps, labels = {}, onClose }: { steps: Step[]; labels?: Labels; onClose: () => void }) {
  const activity = steps.find((s) => s.kind === "tool" && s.activity) as Extract<Step, { kind: "tool" }> | undefined;
  return (
    <aside className="dk-panel" aria-label="How this was made" onKeyDown={(e) => e.key === "Escape" && onClose()}>
      <header className="dk-head dk-row">
        <h2 className="text-label-2">How this was made</h2>
        <Button size="sm" emphasis="ghost" iconStart={Close} aria-label="Close" onClick={onClose} autoFocus />
      </header>
      <ol>
        {steps.map((s, i) => (
          <StepItem key={i} step={s} labels={labels} />
        ))}
      </ol>
      {activity && (
        <p className="dk-activity text-body-3">
          All of this shares one activity ID in the audit log: <code>{activity.activity}</code>
        </p>
      )}
    </aside>
  );
}

"use client";

import { useState } from "react";
import { Button } from "@dome-systems/ds-demos/components";
import { api, day } from "@/lib/client";
import type { Step, ToolStep } from "@/lib/dome";
import { Page } from "./page";
import type { Session } from "./patients";
import { FIELD, Summary } from "./trace";

type Notes = { summary?: string; homework?: string; patient?: Record<string, string> };

/** One patient's sessions, laid out to read. */
export function Records({ patient, sessions, note, canDelete, onSteps }: { patient: string; sessions: Session[]; note: React.ReactNode; canDelete: boolean; onSteps: (steps: Step[]) => void }) {
  return (
    <Page title={`Patient ${patient}`}>
      {note && <div className="quiet">{note}</div>}
      {sessions.filter((s) => s.patient_id === patient).reverse().map((s) => <Entry key={s.session_id} session={s} canDelete={canDelete} onSteps={onSteps} />)}
    </Page>
  );
}

function Entry({ session, canDelete, onSteps }: { session: Session; canDelete: boolean; onSteps: (steps: Step[]) => void }) {
  const [step, setStep] = useState<ToolStep>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const run = async (tool: string) => {
    setBusy(true);
    setError("");
    try {
      setStep(await api<ToolStep>("/api/tool", { tool, args: { session_id: session.session_id } }));
    } catch (err) {
      setError((err as Error).message);
    }
    setBusy(false);
  };
  const notes = step?.outcome === "returned" && step.tool === "notes/get_session_notes" ? (step.received as Notes) : undefined;
  return (
    <article className="entry">
      <header>
        <div>
          <h2>{day(session.date)}</h2>
          <small>{session.themes.join(", ")}</small>
        </div>
        <div className="actions">
          {!notes && (
            <Button size="sm" emphasis="low" disabled={busy} onClick={() => run("notes/get_session_notes")} aria-label={`Read notes from ${day(session.date)}`}>
              Read notes
            </Button>
          )}
          {canDelete && (
            <Button size="sm" emphasis="ghost" color="error" disabled={busy} onClick={() => run("notes/delete_session")} aria-label={`Delete ${day(session.date)}`}>
              Delete
            </Button>
          )}
        </div>
      </header>
      {error && <p className="notice" role="alert">{error}</p>}
      {notes && (
        <>
          <dl className="note">
            <dt>Summary</dt>
            <dd>{notes.summary}</dd>
            <dt>Homework</dt>
            <dd>{notes.homework}</dd>
          </dl>
          <dl className="who">
            {Object.entries(FIELD).map(([key, label]) => notes.patient?.[key] && (
              <div key={key}>
                <dt>{label}</dt>
                <dd>{notes.patient[key] === "[REDACTED]" ? <mark>Hidden</mark> : notes.patient[key]}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
      {step && !notes && (
        <p className="notice" role="status">
          {step.outcome === "blocked"
            ? "This record is blocked for everyone, and nothing in it came back."
            : step.tool === "notes/delete_session"
              ? "Not deleted. Nobody here may delete a record."
              : "You may not read these notes."}
        </p>
      )}
      {step && <Summary steps={[step]} onOpen={() => onSteps([step])} />}
    </article>
  );
}

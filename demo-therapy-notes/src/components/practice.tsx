"use client";

import { base } from "@/lib/base";
import { useCallback, useEffect, useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@dome-systems/ds-demos/components";
import type { AccessRequest } from "@/lib/approvals";
import { clearChats } from "@/lib/chats";
import { api, day } from "@/lib/client";
import type { Step, ToolStep } from "@/lib/dome";
import { CAST, type Person } from "@/lib/people";
import { TUTORIAL } from "@/lib/scenarios";
import { Billing, opener, type Issue } from "./billing";
import { Face, Mark } from "./brand";
import { Chat } from "./chat";
import { Decisions } from "./decisions";
import { Foot } from "./foot";
import { Guide, useGuide } from "./guide";
import { PhoneMenu } from "./menu";
import { Patients, type Session } from "./patients";
import { Records } from "./records";
import { Panel } from "./trace";

const TABS = {
  therapist: ["Chat", "Sessions"],
  "office-admin": ["Chat", "Billing"],
  supervisor: ["Decisions", "Patient records"],
} as const;

/** Load a list through Dome when the screen opens. */
function useList<T>(tool: string, key: string) {
  const [items, setItems] = useState<T[] | null>(null);
  const [problem, setProblem] = useState<string>();
  useEffect(() => {
    api<ToolStep>("/api/tool", { tool, args: {} })
      .then((s) => (s.outcome === "returned" ? setItems((s.received as Record<string, T[]>)[key]) : setProblem(s.reason ?? "No reason given.")))
      .catch((e: Error) => setProblem(e.message));
  }, [tool, key]);
  const note = problem ? (
    <>
      This list did not load. Refresh the page to try again.
      <details>
        <summary>Details</summary>
        <pre>{problem}</pre>
      </details>
    </>
  ) : items ? null : (
    "Loading."
  );
  return { items: items ?? [], note };
}

export function Practice({ person }: { person: Person }) {
  const admin = person.role === "office-admin";
  const [tab, setTab] = useState<string>(TABS[person.role][0]);
  const [patient, setPatient] = useState("P-201");
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [requests, setRequests] = useState<AccessRequest[]>([]);
  const [steps, setSteps] = useState<Step[] | null>(null);
  const [at, setAt] = useGuide();
  const [reset, setReset] = useState<"" | "busy" | "failed">("");
  const list = useList<Session | Issue>(admin ? "notes/list_billing_issues" : "notes/list_sessions", admin ? "issues" : "sessions");
  const sessions = admin ? [] : (list.items as Session[]);
  const issues = admin ? (list.items as Issue[]) : [];

  const refresh = useCallback(async () => {
    try {
      setRequests((await api<{ requests: AccessRequest[] }>("/api/requests")).requests);
    } catch {
      // The next refresh tries again.
    }
  }, []);
  useEffect(() => {
    void refresh();
    const timer = setInterval(refresh, 2500);
    return () => clearInterval(timer);
  }, [refresh]);

  // An open panel follows the newest reply.
  const answered = useCallback((latest: Step[]) => (setSteps((open) => open && latest), void refresh()), [refresh]);

  const resetLabel = reset === "failed" ? "Not reset. Try again" : "Reset demo";
  const startOver = async () => {
    setReset("busy");
    try {
      await api("/api/reset", {});
      clearChats();
      window.location.reload();
    } catch {
      setReset("failed");
    }
  };

  const thread = admin ? "general" : patient;
  const setDraft = useCallback((text: string) => setDrafts((d) => ({ ...d, [thread]: text })), [thread]);
  const waiting = requests.filter((r) => r.status === "waiting").length;
  const theirs = sessions.filter((s) => s.patient_id === patient);
  const choose = (id: string) => (setPatient(id), setSteps(null));

  const examples = admin
    ? [...issues.map(opener), "What happened in patient P-201's last session?"]
    : [
        theirs.length > 1 ? "What changed since the last session?" : "Summarize the last session",
        "Suggest an opening question for next time",
        "I need their full name and address for a referral letter",
        ...(theirs[0] ? [`Delete the ${day(theirs[0].date)} session`] : []),
      ];

  return (
    <div className="app">
      <header className="bar">
        <div className="brand">
          <Mark size={28} />
          <strong>Kettle &amp; Couch</strong>
        </div>
        <Tabs className="tabs" value={tab} onValueChange={(value) => (setTab(String(value)), setSteps(null))}>
          <TabsList variant="simple" width="hug" aria-label="Screens">
            {TABS[person.role].map((t) => (
              <TabsTrigger key={t} value={t} count={t === "Decisions" && waiting ? waiting : undefined}>
                {t}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <nav className="tools" aria-label="About this demo">
          <button type="button" aria-expanded={at !== null && !steps} onClick={() => (setSteps(null), setAt(at === null || steps ? Math.max(at ?? 0, 0) : null))}>
            Guide
          </button>
          <a href={TUTORIAL} target="_blank" rel="noreferrer">
            Tutorial
          </a>
          <button
            type="button"
            disabled={reset === "busy"}
            title="Clear every chat, tool call, and request, and start again"
            onClick={startOver}
          >
            {resetLabel}
          </button>
        </nav>
        <nav className="people" aria-label="Switch person">
          {CAST.map((p) => (
            <a key={p.sub} href={`${base}/api/auth/sign-in?person=${p.sub}`} aria-current={p.sub === person.sub ? "true" : undefined} title={`${p.sub === person.sub ? "Signed in as" : "Switch to"} ${p.name}, ${p.title.toLowerCase()}`}>
              <Face name={p.name} sub={p.sub} />
              <span>{p.name.split(" ")[0]}</span>
            </a>
          ))}
          <a className="leave" href={`${base}/api/auth/sign-out`}>
            Sign out
          </a>
        </nav>
        <PhoneMenu person={person} reset={resetLabel} busy={reset === "busy"} onReset={startOver} />
      </header>
      <div className="work">
        {(tab === "Sessions" || tab === "Patient records" || (tab === "Chat" && !admin)) && <Patients sessions={sessions} note={list.note} chosen={patient} role={person.role} onChoose={choose} />}
        <main>
          {tab === "Chat" && (
            <Chat
              key={thread}
              person={person}
              thread={thread}
              title={admin ? "Assistant" : `Patient ${patient}`}
              about={`You are ${person.name}, ${CAST.find((p) => p.sub === person.sub)?.title.toLowerCase()}`}
              examples={examples}
              draft={drafts[thread] ?? ""}
              requests={requests}
              onDraft={setDraft}
              onSteps={setSteps}
              onAnswered={answered}
            />
          )}
          {(tab === "Sessions" || tab === "Patient records") && <Records key={patient} patient={patient} sessions={sessions} note={list.note} canDelete={person.role === "therapist"} onSteps={setSteps} />}
          {tab === "Billing" && <Billing issues={issues} note={list.note} requests={requests} onStart={(text) => (setDraft(text), setTab("Chat"))} />}
          {tab === "Decisions" && <Decisions requests={requests} onDecided={refresh} />}
        </main>
        {steps && <Panel steps={steps} onClose={() => setSteps(null)} />}
        {/* It sits where the steps of a reply do, and gives way to them. */}
        {!steps && at !== null && <Guide current={person.sub} at={at} onAt={setAt} />}
      </div>
      <Foot />
    </div>
  );
}

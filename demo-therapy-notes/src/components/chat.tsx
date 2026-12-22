"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AIBubble, AIBubbleContent, AIComposer, AIComposerFooter, AIComposerSend, AIComposerTextarea, AIMessage, AIMessageContent, AISuggestion, Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@dome-systems/ds-demos/components";
import { ChevronDown, PencilSquare } from "@dome-systems/ds-demos/icons";
import type { AccessRequest } from "@/lib/approvals";
import { keepChat, loadChat, type Turn } from "@/lib/chats";
import { converse } from "@/lib/client";
import type { Step } from "@/lib/dome";
import type { Person } from "@/lib/people";
import { ABOUT } from "@/lib/scenarios";
import { Mark } from "./brand";
import { RequestCard } from "./request-card";
import { Summary } from "./trace";

const DOING: Record<string, string> = {
  "notes/list_sessions": "Looking up sessions",
  "notes/get_session_notes": "Reading session notes",
  "notes/list_billing_issues": "Looking up the billing problem",
  "notes/get_billing_contact": "Asking for contact details",
  "notes/get_patient_identity": "Asking for the patient's identity",
};
const doing = (steps: Step[]) => {
  const last = steps[steps.length - 1];
  return last?.kind === "model" && last.asked.length ? (DOING[last.asked[0]] ?? "Working") : "Thinking";
};

type Props = { person: Person; thread: string; title: string; about: string; examples: string[]; draft: string; requests: AccessRequest[]; onDraft: (text: string) => void; onSteps: (steps: Step[]) => void; /** The reply is in, with the steps behind it. */ onAnswered: (steps: Step[]) => void };

export function Chat({ person, thread, title, about, examples, draft, requests, onDraft, onSteps, onAnswered }: Props) {
  const [turns, setTurns] = useState<Turn[] | null>(null);
  const [live, setLive] = useState<Step[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const sending = useRef(false);
  const log = useRef<HTMLDivElement>(null);
  const tried = useRef(new Set<string>());

  const chat = `${person.sub} ${thread}`;
  useEffect(() => setTurns(loadChat(chat)), [chat]);
  const cardsNow = requests.map((r) => r.status).join();
  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [turns, live, busy, cardsNow]);

  const go = useCallback(
    async (body: { text?: string; after?: string }) => {
      if (sending.current) return;
      sending.current = true;
      setBusy(true);
      setError("");
      setLive([]);
      const steps: Step[] = [];
      const before = turns ?? [];
      const asked: Turn[] = body.text ? [...before, { id: crypto.randomUUID(), role: "user", text: body.text }] : before;
      const answer = (text: string) => {
        const now: Turn[] = [...asked, { id: crypto.randomUUID(), role: "assistant", text, steps, after: body.after }];
        setTurns(now);
        keepChat(chat, now);
      };
      setTurns(asked);
      try {
        answer(
          await converse({ thread, said: asked, after: body.after }, (step) => {
            steps.push(step);
            setLive([...steps]);
          }),
        );
      } catch (err) {
        const problem = (err as Error).message;
        // A lookup that already ran cannot run again, so say so in the chat rather than losing it.
        if (body.after) answer(`June answered, but I could not finish: ${problem} Ask me again.`);
        else {
          setTurns(before);
          setError(problem);
          if (body.text) onDraft(body.text);
        }
      }
      sending.current = false;
      setBusy(false);
      setLive([]);
      onAnswered(steps);
    },
    [turns, chat, thread, onDraft, onAnswered],
  );

  // Carry on by itself once June has answered something asked here.
  useEffect(() => {
    if (!turns || busy) return;
    const asked = new Set(turns.flatMap((t) => t.steps ?? []).map((s) => (s.kind === "tool" && s.outcome === "waiting" ? s.request_id : undefined)));
    const ready = requests.find((r) => asked.has(r.id) && (r.status === "approved" || r.status === "rejected") && !turns.some((t) => t.after === r.id) && !tried.current.has(r.id));
    if (!ready) return;
    tried.current.add(ready.id);
    void go({ after: ready.id });
  }, [turns, requests, busy, go]);

  const send = (text: string) => {
    if (busy || !text.trim()) return;
    onDraft("");
    void go({ text: text.trim() });
  };
  const shown = new Set<string>();

  return (
    <section className="chat" aria-label="Chat">
      <header className="head">
        <div className="column">
          <h1>
            {title} <small>{about}</small>
          </h1>
          {!!turns?.length && (
            <Button size="sm" emphasis="ghost" iconStart={PencilSquare} disabled={busy} onClick={() => (keepChat(chat, []), setTurns([]), setError(""))}>
              Clear chat
            </Button>
          )}
        </div>
      </header>
      <div className="log" ref={log} aria-live="polite">
        <div className="column">
        {turns?.length === 0 && <Welcome person={person} examples={examples} onAsk={send} />}
        {turns?.map((t) => {
          const cards = (t.steps ?? []).flatMap((s) => (s.kind === "tool" && s.outcome === "waiting" && s.request_id && !shown.has(s.request_id) ? (shown.add(s.request_id), requests.filter((r) => r.id === s.request_id)) : []));
          if (t.role === "user")
            return (
              <AIMessage key={t.id} align="end">
                <AIMessageContent>
                  <AIBubble align="end" variant="muted">
                    <AIBubbleContent>{t.text}</AIBubbleContent>
                  </AIBubble>
                </AIMessageContent>
              </AIMessage>
            );
          return (
            <div key={t.id} className="turn">
              {t.after && <p className="quiet">June answered{requests.filter((r) => r.id === t.after).map((r) => ` about patient ${r.patient_id}`)}</p>}
              <p className="reply">{t.text}</p>
              {cards.map((r) => (
                <RequestCard key={r.id} request={r} />
              ))}
              {t.steps && <Summary steps={t.steps} onOpen={() => onSteps(t.steps!)} />}
            </div>
          );
        })}
        {busy && (
          <p className="thinking" role="status">
            {doing(live)}
          </p>
        )}
        {error && (
          <p className="notice" role="alert">
            {error}
          </p>
        )}
        </div>
      </div>
      <form
        className="composer column"
        onSubmit={(e) => {
          e.preventDefault();
          send(draft);
        }}
      >
        <AIComposer>
          <AIComposerTextarea
            aria-label="Message"
            placeholder="Ask the assistant"
            rows={2}
            maxLength={1000}
            value={draft}
            onChange={(e) => onDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
              e.preventDefault();
              send(draft);
            }}
          />
          <AIComposerFooter>
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button size="sm" emphasis="ghost" iconEnd={ChevronDown} disabled={busy} />}>Examples</DropdownMenuTrigger>
              <DropdownMenuContent align="start" side="top">
                {examples.map((e) => (
                  <DropdownMenuItem key={e} onClick={() => send(e)}>
                    {e}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <AIComposerSend type="submit" aria-label="Send" disabled={busy || !draft.trim()} />
          </AIComposerFooter>
        </AIComposer>
      </form>
    </section>
  );
}

/** Who you are here, before you say anything. */
function Welcome({ person, examples, onAsk }: { person: Person; examples: string[]; onAsk: (text: string) => void }) {
  const { can, asks, never } = ABOUT[person.role];
  return (
    <div className="welcome">
      <span className="tile">
        <Mark size={32} />
      </span>
      <h2>You are {person.name}</h2>
      <dl>
        <dt>You can</dt>
        <dd>{can}</dd>
        <dt>Needs June&apos;s approval</dt>
        <dd>{asks}</dd>
        <dt>You cannot</dt>
        <dd>{never}</dd>
      </dl>
      {examples.map((e) => (
        <AISuggestion key={e} suggestion={e} onSuggestion={onAsk} />
      ))}
    </div>
  );
}

"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AIBubble, AIBubbleContent, AIComposer, AIComposerFooter, AIComposerSend, AIComposerTextarea, AIMessage, AIMessageContent, AISuggestion, Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@dome-systems/ds-demos/components";
import { ChevronDown, PencilSquare } from "@dome-systems/ds-demos/icons";
import { tutorialUrl } from "./base";
import { keepChat, loadChat, sendChat, startOver } from "./client";
import { Foot } from "./foot";
import { Guide, useGuide } from "./guide";
import { PhoneMenu } from "./menu";
import { PeopleSwitch } from "./people";
import { Panel, Summary } from "./trace";
import type { Demo, Step, Turn } from "./types";

type Frame = { demo: Demo; mark: ReactNode; /** Who is signed in, and their name. */ current?: string; name?: string; /** Another panel is open where the guide goes, and how to close it. */ covered?: boolean; onUncover?: () => void; children: ReactNode };

/** The bar and the guide, around whatever a demo shows. */
export function DemoFrame({ demo, mark, current, name, covered, onUncover, children }: Frame) {
  const [at, setAt] = useGuide();
  const [resetting, setResetting] = useState(false);
  const [problem, setProblem] = useState("");
  const reset = async () => {
    setResetting(true);
    setProblem("");
    // The page reloads when this works.
    await startOver(demo.resets).catch((err: Error) => (setProblem(err.message), setResetting(false)));
  };
  return (
    <div className="dk-app">
      <header className="dk-bar dk-row">
        <div className="dk-brand">
          <span className="dk-mark">{mark}</span>
          <strong className="text-label-1">{demo.name}</strong>
        </div>
        <nav className="dk-tools" aria-label="About this demo">
          <button type="button" className="text-label-3" aria-expanded={at !== null && !covered} onClick={() => (onUncover?.(), setAt(at === null || covered ? Math.max(at ?? 0, 0) : null))}>
            Guide
          </button>
          <a className="text-label-3" href={tutorialUrl(demo)} target="_blank" rel="noreferrer">
            Tutorial
          </a>
          <button type="button" className="text-label-3" disabled={resetting} title="Clear every chat and tool call, and start again" onClick={reset}>
            Reset demo
          </button>
        </nav>
        {demo.people && <PeopleSwitch people={demo.people} current={current} name={name} />}
        <PhoneMenu demo={demo} current={current} name={name} resetting={resetting} onReset={reset} />
      </header>
      {problem && (
        <p className="dk-notice text-body-3" role="alert">
          The demo was not reset. {problem}
        </p>
      )}
      <div className="dk-work">
        {children}
        {at !== null && !covered && <Guide demo={demo} current={current} at={at} onAt={setAt} />}
      </div>
      <Foot />
    </div>
  );
}

/** A chat, and the steps behind each reply. */
export function DemoApp({ demo, mark, current, name }: Omit<Frame, "children">) {
  const [shown, setShown] = useState<{ id: string; steps: Step[] } | null>(null);
  return (
    <DemoFrame demo={demo} mark={mark} current={current} name={name} covered={!!shown} onUncover={() => setShown(null)}>
      <Chat demo={demo} mark={mark} current={current} shown={shown?.id} onShow={setShown} />
      {shown && <Panel steps={shown.steps} labels={demo.labels} onClose={() => setShown(null)} />}
    </DemoFrame>
  );
}

function doing(steps: Step[], labels: Record<string, string> = {}) {
  const last = steps[steps.length - 1];
  const next = last?.kind === "model" ? last.asked[0] : undefined;
  return next ? (labels[next] ?? "Working") : "Thinking";
}

/** Dome's link to connect an account belongs to the person, so it goes on the page and not to the model. */
function Connect({ steps = [] }: { steps?: Step[] }) {
  const step = steps.find((s) => s.kind === "tool" && s.outcome === "unconnected");
  const until = step?.kind === "tool" ? Date.parse(step.connect_until ?? "") : NaN;
  const [note, setNote] = useState("");
  useEffect(() => {
    // Dome returns the person to return_url in dome.tf, which ends in ?connected.
    // Clear it, so that a later reply can offer the button again.
    if (new URLSearchParams(window.location.search).has("connected")) {
      window.history.replaceState(null, "", window.location.pathname);
      return setNote("You are back from connecting. Ask again to continue.");
    }
    if (Number.isNaN(until)) return;
    const timer = setTimeout(() => setNote("That link has expired. Ask again for a new one."), Math.max(0, until - Date.now()));
    return () => clearTimeout(timer);
  }, [until]);
  if (step?.kind !== "tool" || !step.connect_url || !/^https?:/.test(step.connect_url)) return null;
  const service = step.tool.split("/")[0];
  if (note) return <p className="dk-connected text-body-3">{note}</p>;
  return (
    <a className="dk-connect text-label-3" href={step.connect_url}>
      Connect {service[0].toUpperCase() + service.slice(1)}
    </a>
  );
}

function Chat({ demo, mark, current, shown, onShow }: { demo: Demo; mark: ReactNode; current?: string; shown?: string; onShow: (reply: { id: string; steps: Step[] } | null) => void }) {
  const [turns, setTurns] = useState<Turn[] | null>(null);
  const [live, setLive] = useState<Step[]>([]);
  const [busy, setBusy] = useState(false);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const sending = useRef(false);
  const log = useRef<HTMLDivElement>(null);
  const person = demo.people?.find((p) => p.sub === current);
  const examples = Array.isArray(demo.examples) ? demo.examples : (demo.examples[current ?? ""] ?? []);

  useEffect(() => setTurns(loadChat(current)), [current]);
  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [turns, live, busy]);

  const send = async (text: string) => {
    if (sending.current || busy || !text.trim()) return;
    sending.current = true;
    setBusy(true);
    setError("");
    setDraft("");
    setLive([]);
    const before = turns ?? [];
    const asked: Turn[] = [...before, { id: crypto.randomUUID(), role: "user", text: text.trim() }];
    setTurns(asked);
    const steps: Step[] = [];
    try {
      const reply = await sendChat(asked, (step) => (steps.push(step), setLive([...steps])));
      const answer: Turn = { id: crypto.randomUUID(), role: "assistant", text: reply, steps };
      setTurns([...asked, answer]);
      keepChat(current, [...asked, answer]);
      // An open panel follows the newest reply.
      if (shown) onShow({ id: answer.id, steps });
    } catch (err) {
      setTurns(before);
      setError((err as Error).message);
      setDraft(text);
    }
    sending.current = false;
    setBusy(false);
  };
  const clear = () => (keepChat(current, []), setTurns([]), onShow(null), setError(""));

  return (
    <main className="dk-chat">
      <header className="dk-head">
        <div className="dk-column dk-row">
          <h1 className="text-label-2">
            {demo.assistant.name}
            {person && <span className="text-body-3">You are {person.name}, {person.about}</span>}
          </h1>
          {!!turns?.length && (
            <Button size="sm" emphasis="ghost" iconStart={PencilSquare} disabled={busy} onClick={clear}>
              New chat
            </Button>
          )}
        </div>
      </header>
      <div className="dk-log" ref={log} aria-live="polite">
        <div className="dk-column">
          {turns?.length === 0 && (
            <div className="dk-empty">
              <span className="dk-mark" data-size="md">{mark}</span>
              <h2 className="text-label-1">{demo.assistant.name}</h2>
              <p className="text-body-2">{demo.assistant.hello}</p>
              {examples.map((e) => (
                <AISuggestion key={e} suggestion={e} onSuggestion={send} />
              ))}
            </div>
          )}
          {turns?.map((t, i) =>
            t.role === "user" ? (
              <AIMessage key={t.id} align="end">
                <AIMessageContent>
                  <AIBubble align="end" variant="muted">
                    <AIBubbleContent>{t.text}</AIBubbleContent>
                  </AIBubble>
                </AIMessageContent>
              </AIMessage>
            ) : (
              <AIMessage key={t.id}>
                <AIMessageContent>
                  <p className="dk-reply">{t.text}</p>
                  {i === turns.length - 1 && <Connect steps={t.steps} />}
                  {t.steps && <Summary steps={t.steps} open={shown === t.id} onOpen={() => onShow(shown === t.id ? null : { id: t.id, steps: t.steps! })} />}
                </AIMessageContent>
              </AIMessage>
            ),
          )}
          {busy && (
            <p className="dk-thinking text-body-2" role="status">
              {doing(live, demo.labels)}
            </p>
          )}
          {error && (
            <p className="dk-notice text-body-3" role="alert">
              {error}
            </p>
          )}
        </div>
      </div>
      <form
        className="dk-composer dk-column"
        onSubmit={(e) => {
          e.preventDefault();
          void send(draft);
        }}
      >
        <AIComposer>
          <AIComposerTextarea
            aria-label="Message"
            placeholder="Ask a question"
            rows={2}
            maxLength={1000}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
              e.preventDefault();
              void send(draft);
            }}
          />
          <AIComposerFooter>
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button size="sm" emphasis="ghost" iconEnd={ChevronDown} disabled={busy} />}>Examples</DropdownMenuTrigger>
              <DropdownMenuContent align="start" side="top">
                {examples.map((e) => (
                  <DropdownMenuItem key={e} onClick={() => void send(e)}>
                    {e}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <AIComposerSend type="submit" aria-label="Send" disabled={busy || !draft.trim()} />
          </AIComposerFooter>
        </AIComposer>
      </form>
    </main>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { AIBubble, AIBubbleContent, AIComposer, AIComposerFooter, AIComposerSend, AIComposerTextarea, AIMessage, AIMessageContent, AISuggestion, Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@dome-systems/ds-demos/components";
import { ChevronDown } from "@dome-systems/ds-demos/icons";
import { Summary } from "@dome-demos/kit/ui";
import { CoachMarkdown } from "@/components/CoachMarkdown";
import { demo, mark } from "@/demo";
import type { ChatMessage } from "@/lib/types";

const EXAMPLES = demo.examples as string[];

type Props = {
  messages: ChatMessage[];
  pending: boolean;
  /** The reply whose steps are open. */
  shown?: string;
  onShow: (message: ChatMessage) => void;
  onAsk: (text: string) => void;
};

export function CoachPanel({ messages, pending, shown, onShow, onAsk }: Props) {
  const [draft, setDraft] = useState("");
  const log = useRef<HTMLDivElement>(null);
  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, pending]);
  const send = (text: string) => {
    if (pending || !text.trim()) return;
    setDraft("");
    onAsk(text.trim());
  };

  return (
    <section className="coach" aria-label="Coach">
      <header className="dk-head">
        <h2 className="dk-column text-label-2">{demo.assistant.name}</h2>
      </header>
      <div className="dk-log" ref={log} aria-live="polite">
        <div className="dk-column">
          {messages.length === 0 && (
            <div className="dk-empty">
              <span className="dk-mark" data-size="md">{mark}</span>
              <p className="text-body-2">{demo.assistant.hello}</p>
              {EXAMPLES.map((e) => (
                <AISuggestion key={e} suggestion={e} onSuggestion={send} />
              ))}
            </div>
          )}
          {messages.map((m) =>
            m.role === "user" ? (
              <AIMessage key={m.id} align="end">
                <AIMessageContent>
                  <AIBubble align="end" variant="muted">
                    <AIBubbleContent>{m.text}</AIBubbleContent>
                  </AIBubble>
                </AIMessageContent>
              </AIMessage>
            ) : (
              <AIMessage key={m.id}>
                <AIMessageContent>
                  <CoachMarkdown text={m.text} />
                  {!!m.steps?.length && <Summary steps={m.steps} open={shown === m.id} onOpen={() => onShow(m)} />}
                </AIMessageContent>
              </AIMessage>
            ),
          )}
          {pending && (
            <p className="dk-thinking text-body-2" role="status">
              Looking at the board
            </p>
          )}
        </div>
      </div>
      <form
        className="dk-composer dk-column"
        onSubmit={(e) => {
          e.preventDefault();
          send(draft);
        }}
      >
        <AIComposer>
          <AIComposerTextarea
            aria-label="Message"
            placeholder="Ask about this position"
            rows={2}
            maxLength={1000}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
              e.preventDefault();
              send(draft);
            }}
          />
          <AIComposerFooter>
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button size="sm" emphasis="ghost" iconEnd={ChevronDown} disabled={pending} />}>Examples</DropdownMenuTrigger>
              <DropdownMenuContent align="start" side="top">
                {EXAMPLES.map((e) => (
                  <DropdownMenuItem key={e} onClick={() => send(e)}>
                    {e}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <AIComposerSend type="submit" aria-label="Send" disabled={pending || !draft.trim()} />
          </AIComposerFooter>
        </AIComposer>
      </form>
    </section>
  );
}

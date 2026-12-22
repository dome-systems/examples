"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Chess, type Square } from "chess.js";
import { Chessboard } from "react-chessboard";
import { Button, ToggleGroup, ToggleGroupItem } from "@dome-systems/ds-demos/components";
import { DemoFrame, Panel, Summary } from "@dome-demos/kit/ui";
import type { Step } from "@dome-demos/kit/types";
import { CoachPanel } from "@/components/CoachPanel";
import { demo, mark } from "@/demo";
import type { UserProfile } from "@/lib/types";
import { base } from "@/lib/base";
import { defaultSkillForUser, isOpponentSkill, OPPONENT_SKILLS, type OpponentSkill } from "@/lib/dome-broker";
import { loadGame, saveGame } from "@/lib/persist";
import type { ChatMessage, EvalSnapshot, OpponentMove } from "@/lib/types";

/** What the server says an agent did. Fields are missing when a call did not go through Dome. */
type Trace = { tool?: string; pool?: string; model?: string | null; engine?: unknown; depth?: number; quota?: { state: string } };

function stepsOf(trace: Trace, by: string): Step[] {
  const steps: Step[] = [];
  if (trace.tool) steps.push({ kind: "tool", tool: trace.tool, arguments: trace.depth ? { depth: `depth ${trace.depth}` } : {}, outcome: "returned", received: trace.engine, by });
  if (trace.quota?.state === "exceeded") steps.push({ kind: "model", outcome: "limited", asked: [], model: trace.pool, by });
  else if (trace.model && trace.pool) steps.push({ kind: "model", outcome: trace.model.startsWith("model error") ? "error" : "answered", asked: [], model: `${trace.pool}, ${trace.model}`, by });
  return steps;
}

async function post<T>(path: string, body: unknown): Promise<T & { error?: string }> {
  const res = await fetch(base + path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  if (res.status === 401) window.location.reload();
  return res.json();
}

function lead(cp: number) {
  if (Math.abs(cp) < 30) return "The position is even";
  return `${cp > 0 ? "White" : "Black"} is ahead by ${(Math.abs(cp) / 100).toFixed(1)} pawns`;
}

function Score({ score }: { score: EvalSnapshot | null }) {
  if (score?.scoreCp == null) return null;
  const white = 50 + Math.max(-500, Math.min(500, score.scoreCp)) / 10;
  return (
    <div className="score text-body-3">
      <div aria-hidden="true">
        <div style={{ width: `${white}%` }} />
      </div>
      <span>{lead(score.scoreCp)}</span>
    </div>
  );
}

export function ChessApp({ user }: { user: UserProfile }) {
  const [game, setGame] = useState(() => new Chess());
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [asking, setAsking] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [problem, setProblem] = useState("");
  const [score, setScore] = useState<EvalSnapshot | null>(null);
  const [reply, setReply] = useState<OpponentMove | null>(null);
  const [skill, setSkill] = useState<OpponentSkill>(() => defaultSkillForUser(user.level));
  const [picked, setPicked] = useState<string | null>(null);
  const [shown, setShown] = useState<{ id: string; steps: Step[] } | null>(null);
  // Nothing is saved until the saved game has been read, or the empty board would replace it.
  const [restored, setRestored] = useState(false);
  // Replies to an earlier game are ignored.
  const round = useRef(0);
  const person = demo.people?.find((p) => p.sub === user.id);
  const first = user.name.split(" ")[0];

  const measure = useCallback(async (fen: string) => {
    const mine = round.current;
    const next = await post<EvalSnapshot>("/api/stockfish/analyze", { fen }).catch(() => null);
    if (mine === round.current) setScore(next?.error ? null : next);
  }, []);

  const playBlack = useCallback(
    async (pgn: string, level: OpponentSkill) => {
      const mine = round.current;
      const next = new Chess();
      next.loadPgn(pgn);
      setThinking(true);
      setProblem("");
      try {
        const data = await post<Trace & { from?: string; to?: string; promotion?: string }>("/api/opponent/move", { fen: next.fen(), skill: level });
        if (mine !== round.current) return;
        if (!data.from || !data.to) throw new Error(data.error);
        const move = next.move({ from: data.from, to: data.to, promotion: data.promotion ?? "q" });
        const steps = stepsOf(data, "opponent-stockfish, acting for nobody");
        setGame(next);
        setReply({ san: move.san, steps });
        setShown((open) => (open?.id === "opponent" ? { id: "opponent", steps } : open));
        if (!next.isGameOver()) void measure(next.fen());
      } catch {
        if (mine === round.current) setProblem("The opponent did not move.");
      } finally {
        if (mine === round.current) setThinking(false);
      }
    },
    [measure],
  );

  useEffect(() => {
    const saved = loadGame(user.id);
    if (saved) {
      const resumed = new Chess();
      resumed.loadPgn(saved.pgn);
      // The server cannot read this tab's storage, so it can only happen after the page loads.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setGame(resumed);
      setMessages(saved.messages);
      setSkill(saved.skill);
      setScore(saved.score);
      setReply(saved.reply);
      // A refresh during Black's turn loses the request, so ask again.
      if (resumed.turn() === "b" && !resumed.isGameOver()) void playBlack(resumed.pgn(), saved.skill);
    }
    setRestored(true);
  }, [user.id, playBlack]);

  useEffect(() => {
    if (restored) saveGame(user.id, { pgn: game.pgn(), messages, skill, score, reply });
  }, [restored, user.id, game, messages, skill, score, reply]);

  const yours = game.turn() === "w" && !thinking && !game.isGameOver();

  const move = (from: string, to: string | null) => {
    setPicked(null);
    if (!to || !yours) return false;
    const next = new Chess();
    next.loadPgn(game.pgn());
    try {
      next.move({ from, to, promotion: "q" });
    } catch {
      return false;
    }
    setGame(next);
    setReply(null);
    if (!next.isGameOver()) {
      void measure(next.fen());
      void playBlack(next.pgn(), skill);
    }
    return true;
  };

  // Select a piece and then a square, for anyone who would rather not drag.
  const select = (square: string) => {
    if (!yours) return;
    if (game.get(square as Square)?.color === "w") setPicked(square === picked ? null : square);
    else if (picked) move(picked, square);
  };

  const restart = () => {
    round.current += 1;
    setGame(new Chess());
    setThinking(false);
    setProblem("");
    setScore(null);
    setReply(null);
    setPicked(null);
    setShown((open) => (open?.id === "opponent" ? null : open));
  };

  const ask = async (text: string) => {
    setMessages((m) => [...m, { id: crypto.randomUUID(), role: "user", text }]);
    setAsking(true);
    const data = await post<Trace & { reply?: string }>("/api/coach", { message: text, fen: game.fen(), pgn: game.pgn() }).catch(() => ({ error: "The coach did not answer. Ask again." }) as Trace & { reply?: string; error?: string });
    const steps = stepsOf(data, `chess-coach, acting for ${first}`);
    const answer: ChatMessage = { id: crypto.randomUUID(), role: "coach", text: data.reply ?? data.error ?? "The coach did not answer. Ask again.", steps };
    setMessages((m) => [...m, answer]);
    // Open steps follow the newest reply.
    setShown((open) => (open && open.id !== "opponent" ? { id: answer.id, steps } : open));
    setAsking(false);
  };

  const toggle = (id: string, steps: Step[]) => setShown((open) => (open?.id === id ? null : { id, steps }));
  const status = game.isCheckmate() ? (game.turn() === "w" ? "Checkmate. Black wins" : "Checkmate. You win") : game.isDraw() ? "A draw" : thinking ? "Black is thinking" : game.isCheck() ? "You are in check" : game.turn() === "w" ? "Your move" : "Black to move";
  const targets = picked ? game.moves({ square: picked as Square, verbose: true }).map((m) => m.to) : [];

  return (
    <DemoFrame demo={demo} mark={mark} current={user.id} name={user.name} covered={!!shown} onUncover={() => setShown(null)}>
      <main className="table">
        <header className="dk-head">
          <div className="dk-column dk-row">
            <h1 className="text-label-2">
              Your game
              <span className="text-body-3">
                You are {user.name}, {person?.about ?? `a ${user.level.toLowerCase()}`}
              </span>
            </h1>
            {game.history().length > 0 && (
              <Button size="sm" emphasis="ghost" onClick={restart}>
                New game
              </Button>
            )}
          </div>
        </header>
        <div className="game">
          <div className="dk-row">
            <strong className="text-label-1" role="status">
              {status}
            </strong>
            <ToggleGroup aria-label="Opponent" value={[skill]} disabled={thinking} onValueChange={(value: unknown[]) => isOpponentSkill(value[0]) && setSkill(value[0])}>
              {OPPONENT_SKILLS.map((s) => (
                <ToggleGroupItem key={s.id} value={s.id} title={s.detail}>
                  {s.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
          <div className="board">
            <Chessboard
              options={{
                id: "board",
                position: game.fen(),
                allowDragging: yours,
                canDragPiece: ({ piece }) => piece.pieceType.startsWith("w"),
                onPieceDrop: ({ sourceSquare, targetSquare }) => move(sourceSquare, targetSquare),
                onSquareClick: ({ square }) => select(square),
                squareStyles: Object.fromEntries([
                  ...targets.map((t) => [t, { boxShadow: "inset 0 0 0 4px rgb(47 93 80 / 0.55)" }]),
                  ...(picked ? [[picked, { backgroundColor: "rgb(47 93 80 / 0.45)" }]] : []),
                ]),
                darkSquareStyle: { backgroundColor: "var(--board-dark)" },
                lightSquareStyle: { backgroundColor: "var(--board-light)" },
              }}
            />
          </div>
          {!game.isGameOver() && <Score score={score} />}
          <div className="dk-row text-body-2">
            {problem ? (
              <>
                <span role="alert">{problem}</span>
                <Button size="sm" emphasis="low" onClick={() => void playBlack(game.pgn(), skill)}>
                  Try again
                </Button>
              </>
            ) : reply ? (
              <>
                <span>Black played {reply.san}</span>
                {reply.steps.length > 0 && <Summary steps={reply.steps} open={shown?.id === "opponent"} onOpen={() => toggle("opponent", reply.steps)} />}
              </>
            ) : (
              game.history().length === 0 && <span className="dk-connected">You play White. Drag a piece, or select it and then a square.</span>
            )}
          </div>
        </div>
      </main>
      <CoachPanel messages={messages} pending={asking} shown={shown?.id} onShow={(m) => toggle(m.id, m.steps ?? [])} onAsk={(text) => void ask(text)} />
      {shown && <Panel steps={shown.steps} labels={demo.labels} onClose={() => setShown(null)} />}
    </DemoFrame>
  );
}

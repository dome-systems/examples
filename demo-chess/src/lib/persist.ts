import { base } from "@/lib/base";
import type { OpponentSkill } from "@/lib/dome-broker";
import type { ChatMessage, EvalSnapshot, OpponentMove } from "@/lib/types";

// A game lives in this browser tab and nowhere else. The key starts the way every
// demo's chat does, so Reset demo clears it too.
const key = (user: string) => `chat ${base} game ${user}`;

export type SavedGame = {
  pgn: string;
  messages: ChatMessage[];
  skill: OpponentSkill;
  score: EvalSnapshot | null;
  reply: OpponentMove | null;
};

export function loadGame(user: string): SavedGame | null {
  try {
    return JSON.parse(sessionStorage.getItem(key(user)) ?? "null");
  } catch {
    return null;
  }
}

export function saveGame(user: string, game: SavedGame) {
  try {
    sessionStorage.setItem(key(user), JSON.stringify({ ...game, messages: game.messages.slice(-40) }));
  } catch {
    // Storage is full or turned off. The game still works until a refresh.
  }
}

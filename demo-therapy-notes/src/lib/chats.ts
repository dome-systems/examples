import { base } from "./base";
import type { Said, Step } from "./dome";

/** One message. The assistant's keep the steps behind them. `after` names the request whose decision prompted one. */
export type Turn = Said & { id: string; steps?: Step[]; after?: string };

// A chat lives in this browser tab and nowhere else. Switching person and back
// keeps your place, and it is gone when the tab closes.
const key = (chat: string) => `chat ${base} ${chat}`;

export function loadChat(chat: string): Turn[] {
  try {
    return JSON.parse(sessionStorage.getItem(key(chat)) ?? "[]");
  } catch {
    return [];
  }
}

/** Forget every person's chat in this tab. */
export function clearChats() {
  try {
    for (const k of Object.keys(sessionStorage)) if (k.startsWith(key(""))) sessionStorage.removeItem(k);
  } catch {
    // Storage is turned off, so there is nothing to clear.
  }
}

export function keepChat(chat: string, turns: Turn[]) {
  try {
    sessionStorage.setItem(key(chat), JSON.stringify(turns.slice(-40)));
  } catch {
    // Storage is full or turned off. The chat still works until a refresh.
  }
}

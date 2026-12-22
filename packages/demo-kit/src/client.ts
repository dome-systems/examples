import { base } from "./base";
import type { Said, Step, Turn } from "./types";

// A chat lives in this browser tab and nowhere else. It survives a refresh or a
// switch of person, and it is gone when the tab closes.
const key = (sub?: string) => `chat ${base} ${sub ?? ""}`;

export function loadChat(sub?: string): Turn[] {
  try {
    return JSON.parse(sessionStorage.getItem(key(sub)) ?? "[]");
  } catch {
    return [];
  }
}

export function keepChat(sub: string | undefined, turns: Turn[]) {
  try {
    sessionStorage.setItem(key(sub), JSON.stringify(turns.slice(-40)));
  } catch {
    // Storage is full or turned off. The chat still works until a refresh.
  }
}

/** Undo everything done in this demo: every person's chat, and what its tools changed. */
export async function startOver(resets?: boolean) {
  if (resets) {
    const res = await fetch(`${base}/api/reset`, { method: "POST" });
    if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error ?? `Request failed with HTTP ${res.status}`);
  }
  try {
    for (const k of Object.keys(sessionStorage)) if (k.startsWith(key())) sessionStorage.removeItem(k);
  } catch {
    // Storage is turned off, so there is nothing to clear.
  }
  window.location.reload();
}

/** Send the chat so far, hear about each step as it happens, and get the reply. */
export async function sendChat(said: Said[], onStep: (step: Step) => void): Promise<string> {
  const recent = said.slice(-20).map(({ role, text, steps }) => ({ role, text, steps }));
  const res = await fetch(`${base}/api/chat`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ said: recent }) });
  if (res.status === 401) window.location.reload();
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error ?? `Request failed with HTTP ${res.status}`);

  const reader = res.body!.pipeThrough(new TextDecoderStream()).getReader();
  let rest = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) throw new Error("The reply was cut off. Try again.");
    const lines = (rest + value).split("\n");
    rest = lines.pop() ?? "";
    for (const line of lines) {
      const event: { step?: Step; reply?: string; error?: string } = JSON.parse(line);
      if (event.step) onStep(event.step);
      if (event.error) throw new Error(event.error);
      if (event.reply !== undefined) return event.reply;
    }
  }
}

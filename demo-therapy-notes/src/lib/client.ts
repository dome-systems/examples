import { base } from "./base";
import type { Said, Step } from "./dome";

/** Calls to this app's own server, from the browser. */
async function checked(res: Response) {
  if (res.status === 401) window.location.reload();
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error ?? `Request failed with HTTP ${res.status}`);
  return res;
}

const post = (path: string, body: unknown) => fetch(base + path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }).then(checked);

export async function api<T>(path: string, body?: unknown, method = "GET"): Promise<T> {
  return (await (body ? post(path, body) : fetch(base + path, { method }).then(checked))).json();
}

/** Send the chat so far, hear about each step as it happens, and get the reply. */
export async function converse(body: { thread: string; said: Said[]; after?: string }, onStep: (step: Step) => void): Promise<string> {
  const said = body.said.slice(-20).map(({ role, text }) => ({ role, text }));
  const res = await post("/api/chat", { ...body, said });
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

export const day = (d: string) => new Date(`${d}T00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long" });

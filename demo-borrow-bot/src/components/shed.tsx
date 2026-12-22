"use client";

import { useEffect, useState } from "react";
import { Alert, Badge, Button, Card, CardContent, CardHeader, CardTitle, Textarea } from "@dome-systems/ds-demos/components";
import type { Post } from "@/lib/post-tool";

type Attempt = { event_id: string; status: number; body: { run_id?: string | null; duplicate?: boolean; error?: string; dome_status?: number } };

function outcome({ status, body }: Attempt) {
  if (status === 401) return { color: "error", label: "Refused by the relay", text: body.error } as const;
  if (status !== 200) return { color: "error", label: "Not accepted", text: [body.error, body.dome_status].filter(Boolean).join(": ") } as const;
  if (body.duplicate) return { color: "neutral", label: "Repeat ignored", text: "Dome already accepted this event, so no second run started." } as const;
  return { color: "success", label: "Run started", text: `Run ${body.run_id}` } as const;
}

/** The shed in assets/borrow-bot.svg. */
function Portrait() {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="portrait" src="/icon.svg" alt="" width={56} height={56} />;
}

export function Shed({ settings }: { settings: { name: string; set: boolean; optional?: boolean }[] }) {
  const [text, setText] = useState("Is there a pressure washer I can borrow this weekend?");
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const ready = settings.every((s) => s.set || s.optional);
  const [posts, setPosts] = useState<Post[]>([]);
  useEffect(() => {
    const load = () => fetch("/api/posts").then((r) => r.json()).then((d) => setPosts(d.posts)).catch(() => {});
    void load();
    const timer = setInterval(load, 2000);
    return () => clearInterval(timer);
  }, []);
  const lastAccepted = attempts.find((a) => a.status === 200);

  async function send(extra: Record<string, string> = {}) {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/try", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text, ...extra }) });
      const data = await res.json();
      if (!res.ok) setError(data.error);
      else setAttempts((prev) => [data, ...prev]);
    } catch {
      setError("The app could not be reached.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="shell">
      <div className="hello">
        <Portrait />
        <div className="intro">
          <h1>Borrow Bot</h1>
          <p>Knows what&apos;s in the shed. Send it a test mention here, before you connect Slack.</p>
        </div>
      </div>
      <div className="columns">
        <div className="stack">
          <Card>
            <CardHeader>
              <CardTitle>Send a test mention</CardTitle>
            </CardHeader>
            <CardContent padding="md">
              <div className="ask">
                <Textarea aria-label="Message" rows={3} value={text} maxLength={1000} onChange={(e) => setText(e.target.value)} />
                <div className="actions">
                  <Button size="sm" color="primary" emphasis="high" disabled={busy || !ready || !text.trim()} onClick={() => send()}>
                    Send
                  </Button>
                  <Button size="sm" emphasis="low" disabled={busy || !lastAccepted} onClick={() => send({ event_id: lastAccepted!.event_id })}>
                    Send again
                  </Button>
                  <Button size="sm" emphasis="low" disabled={busy || !ready} onClick={() => send({ mode: "forged" })}>
                    Send forged
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Settings</CardTitle>
            </CardHeader>
            <CardContent padding="md">
              {settings.map((s) => (
                <div className="row" key={s.name}>
                  <code>{s.name}</code>
                  <Badge color={s.set ? "success" : "neutral"}>{s.set ? "Set" : s.optional ? "Dry run" : "Missing"}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
        <div className="stack">
          <Card>
            <CardHeader>
              <CardTitle>What Borrow Bot posted</CardTitle>
            </CardHeader>
            <CardContent padding="md">
              <div className="steps" aria-live="polite">
                <p className="quiet">Every recent post, newest first, from any tab and the morning schedule.</p>
                {posts.map((p) => (
                  <article className="post" key={p.at}>
                    <Portrait />
                    <div>
                      <header>
                        <strong>Borrow Bot</strong>
                        <small>
                          {p.channel}
                          {p.thread_ts ? ", in a thread" : ""}
                        </small>
                        <Badge color={p.sent ? "success" : "neutral"}>{p.sent ? "In Slack" : "Dry run"}</Badge>
                      </header>
                      <small>{p.question ? `Asked: ${p.question}` : p.thread_ts ? "Reply to a Slack mention" : "Not a reply"}</small>
                      <p>{p.text}</p>
                    </div>
                  </article>
                ))}
                {!posts.length && <p className="quiet">Nothing yet. A reply takes a few seconds, because the agent checks the shed first.</p>}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>What the relay did</CardTitle>
            </CardHeader>
            <CardContent padding="md">
              <div className="steps" aria-live="polite">
                {error && (
                  <Alert color="error" title="The test did not run">
                    {error}
                  </Alert>
                )}
                {attempts.map((a, i) => {
                  const o = outcome(a);
                  return (
                    <article className="step" key={attempts.length - i}>
                      <header>
                        <span>{a.event_id.slice(0, 14)}</span>
                        <Badge color={o.color}>{o.label}</Badge>
                      </header>
                      <p className="quiet">{o.text}</p>
                    </article>
                  );
                })}
                {!attempts.length && !error && <p className="quiet">Nothing sent yet.</p>}
              </div>
            </CardContent>
          </Card>
        </div>
        </div>
      </main>
    );
  }

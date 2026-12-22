import { Badge, Button } from "@dome-systems/ds-demos/components";
import { Close } from "@dome-systems/ds-demos/icons";
import type { Step, ToolStep } from "@/lib/dome";

const TOOL: Record<string, string> = {
  "notes/list_sessions": "List sessions",
  "notes/get_session_notes": "Read session notes",
  "notes/list_billing_issues": "List billing problems",
  "notes/get_billing_contact": "Get phone and insurance",
  "notes/get_patient_identity": "Get full identity",
  "notes/delete_session": "Delete a session",
};
const toolName = (tool: string) => TOOL[tool] ?? tool;

const OUTCOME = {
  returned: { color: "success", label: "Allowed", say: "Dome let this call through." },
  refused: { color: "error", label: "Refused", say: "Dome refused this call, so the tool never ran." },
  blocked: { color: "error", label: "Blocked", say: "A guard withheld the whole answer." },
  waiting: { color: "warning", label: "Paused", say: "An escalation paused this call for June." },
  error: { color: "warning", label: "Not done", say: "The call did not finish." },
} as const;

export const FIELD: Record<string, string> = { full_name: "Name", date_of_birth: "Birth date", home_address: "Address", phone: "Phone", insurance_id: "Insurance number" };

/** Fields a guard replaced. One it removes outright leaves no trace, so the app cannot count it. */
export function hidden(value: unknown, key = ""): string[] {
  if (value === "[REDACTED]") return [FIELD[key] ?? key];
  return value && typeof value === "object" ? Object.entries(value).flatMap(([k, v]) => hidden(v, k)) : [];
}

const plural = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;

/** One line under a reply. Selecting it opens the panel. */
export function Summary({ steps, onOpen }: { steps: Step[]; onOpen: () => void }) {
  const tools = steps.filter((s) => s.kind === "tool");
  const count = (outcome: ToolStep["outcome"]) => tools.filter((s) => s.outcome === outcome).length;
  const fields = tools.reduce((n, s) => n + hidden(s.received).length, 0);
  const models = steps.length - tools.length;
  const parts = [
    models && plural(models, "model call"),
    tools.length && plural(tools.length, "tool call"),
    fields && `${plural(fields, "field")} hidden`,
    count("refused") && `${count("refused")} refused`,
    count("blocked") && `${count("blocked")} blocked`,
    count("waiting") && `${count("waiting")} paused`,
  ].filter(Boolean);
  return (
    <button type="button" className="summary" onClick={onOpen}>
      {parts.join(" · ")} <span>See how</span>
    </button>
  );
}

function Received({ value }: { value: unknown }) {
  return (
    <pre>
      {JSON.stringify(value, null, 2).split("[REDACTED]").map((part, i) => (
        <span key={i}>
          {i > 0 && <mark>[REDACTED]</mark>}
          {part}
        </span>
      ))}
    </pre>
  );
}

function ToolItem({ step }: { step: ToolStep }) {
  const { color, label, say } = OUTCOME[step.outcome];
  const fields = [...new Set(hidden(step.received))];
  return (
    <li data-kind="tool">
      <header>
        <strong>{toolName(step.tool)}</strong>
        <Badge color={color}>{label}</Badge>
      </header>
      <code>
        {step.tool} {Object.values(step.arguments).join(" ")}
      </code>
      <p>
        {say}
        {step.reason && step.outcome !== "returned" ? ` It said: ${step.reason}` : ""}
      </p>
      {fields.length > 0 && <p className="guarded">A guard hid: {fields.join(", ").toLowerCase()}.</p>}
      {step.received !== undefined && (
        <details>
          <summary>Exactly what came back</summary>
          <Received value={step.received} />
        </details>
      )}
    </li>
  );
}

/** The steps behind one reply, read from the gateway's responses and never from the model's words. */
export function Panel({ steps, onClose }: { steps: Step[]; onClose: () => void }) {
  return (
    <aside className="panel" aria-label="How this was made" onKeyDown={(e) => e.key === "Escape" && onClose()}>
      <header className="head">
        <h2>How this was made</h2>
        <Button size="sm" emphasis="ghost" iconStart={Close} aria-label="Close" onClick={onClose} autoFocus />
      </header>
      <p className="quiet">Every step went through Dome.</p>
      <ol>
        {steps.map((s, i) =>
          s.kind === "tool" ? (
            <ToolItem key={i} step={s} />
          ) : (
            <li key={i} data-kind="model">
              <header>
                <strong>{s.asked.length ? "The model chose what to do" : "The model wrote the reply"}</strong>
              </header>
              <code>
                {s.model}
                {s.tokens ? `, ${s.tokens.toLocaleString("en-US")} tokens` : ""}
              </code>
              {s.asked.length > 0 && <p>Next: {[...new Set(s.asked.map(toolName))].join(", ").toLowerCase()}.</p>}
            </li>
          ),
        )}
      </ol>
    </aside>
  );
}

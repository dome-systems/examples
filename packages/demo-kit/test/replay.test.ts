import assert from "node:assert/strict";
import { test } from "node:test";
import { replay } from "../src/replay.ts";
import type { Said } from "../src/types.ts";

const ask = (text: string): Said => ({ role: "user", text });
const model = (outcome: "answered" | "blocked", by?: string) => ({ kind: "model" as const, outcome, asked: [], by });

test("a past call is replayed before the words that followed it", () => {
  const out = replay([ask("Hold it"), { role: "assistant", text: "Held.", steps: [{ kind: "tool", tool: "library/place_hold", arguments: { book_id: "B-3" }, outcome: "returned", received: { held: true } }, model("answered")] }, ask("Thanks")], true);
  assert.deepEqual(out.map((m) => m.role), ["user", "assistant", "tool", "assistant", "user"]);
  assert.equal((out[1].tool_calls as { function: { name: string } }[])[0].function.name, "library__place_hold");
});

test("an exchange that Dome stopped is left out, question and all", () => {
  const out = replay([ask("The secret?"), { role: "assistant", text: "Sealed.", steps: [model("blocked")] }, ask("The lighthouse?")], true);
  assert.deepEqual(out, [{ role: "user", content: "The lighthouse?" }]);
});

test("another agent's calls stay out of this agent's history", () => {
  const steps = [
    { kind: "tool" as const, tool: "trips/hold_room", arguments: {}, outcome: "returned" as const, by: "stay-booker" },
    { kind: "agent" as const, agent: "stay-booker", tool: "ask_stay_booker", request: "Hold one", outcome: "answered" as const, reply: "Held." },
    model("answered", "trip-planner"),
  ];
  const calls = replay([{ role: "assistant", text: "Done.", steps }], true)[0].tool_calls as unknown[];
  assert.equal(calls.length, 1);
});

test("an agent without tools gets only the words", () => {
  const out = replay([{ role: "assistant", text: "Hi.", steps: [{ kind: "tool", tool: "a/b", arguments: {}, outcome: "returned" }, model("answered")] }], false);
  assert.deepEqual(out, [{ role: "assistant", content: "Hi." }]);
});

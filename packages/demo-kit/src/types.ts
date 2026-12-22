/** One tool call, as the gateway answered it. */
export type ToolStep = {
  kind: "tool";
  tool: string;
  arguments: Record<string, unknown>;
  /** Read from the gateway's response, never from what the model says. */
  outcome: "returned" | "refused" | "blocked" | "waiting" | "unconnected" | "error";
  /** Exactly what crossed the gateway, when anything did. */
  received?: unknown;
  reason?: string;
  request_id?: string;
  /** Where the person connects their own account. One use, and only for them, so the model never sees it. */
  connect_url?: string;
  /** When that link stops working. */
  connect_until?: string;
  /** The agent that made the call, when a demo has more than one. */
  by?: string;
  /** Joins several agents' calls in the audit log. */
  activity?: string;
};

/** One call to the model: what it asked for next, or that it wrote the answer. */
export type ModelStep = {
  kind: "model";
  outcome: "answered" | "refused" | "blocked" | "limited" | "error";
  /** The model that answered. The app may have asked for something else. */
  model?: string;
  asked: string[];
  tokens?: number;
  reason?: string;
  by?: string;
};

/** One agent asking another, through the gateway. */
export type AgentStep = {
  kind: "agent";
  agent: string;
  /** The tool name the model used for this. */
  tool?: string;
  request: string;
  outcome: "answered" | "refused" | "error";
  reply?: string;
  reason?: string;
  /** What the other agent says it did, if it chose to tell. */
  steps?: Step[];
};

export type Step = ToolStep | ModelStep | AgentStep;
/** One message. `steps` is what an assistant message did, so it can be replayed. */
export type Said = { role: "user" | "assistant"; text: string; steps?: Step[] };
export type Turn = Said & { id: string };

/** Someone who can sign in. `about` completes the line "You are Mina Kessler, ...". */
export type Person = { sub: string; name: string; about: string };

export type Scenario = { title: string; as?: string; steps: string[]; see: string; how: string };

/** What makes one demo different from the next. Plain data, so a page can pass it to the browser. */
export type Demo = {
  name: string;
  /** What the app is, in one short sentence. */
  tagline: string;
  /** The part of Dome it shows. Reads "Shows <feature> in Dome: <how>." `docs` is the page's path under /docs. */
  shows: { feature: string; docs: string; how: string };
  /** The last part of its tutorial's address. Outside examples, add the section: "role/developer". */
  tutorial: string;
  /** Shown above an empty chat. */
  assistant: { name: string; hello: string };
  people?: Person[];
  scenarios: Scenario[];
  /** Things to ask. Use an object to give each person their own. */
  examples: string[] | Record<string, string[]>;
  /** Plain names for tools and agents, used wherever a step is shown. */
  labels?: Record<string, string>;
  /** The app has its own app/api/reset/route.ts, because something outside the browser needs undoing. */
  resets?: boolean;
};

/**
 * Every demo on this site. `path` is where it lives, and `slug` is its tutorial.
 * `color` is the background of its icon, and `feature` is the part of Dome it shows.
 * `clientId` is its name at the mock sign-in provider, when it uses that.
 */
export type Demo = { path: string; name: string; color: string; about: string; feature: string; tutorial: string; slug: string; clientId?: string };

export const TUTORIALS = "https://developer.domesystems.ai/tutorials/examples";

/** The demos, by what you would want to do. Each group fills a row of three. */
export const groups: { title: string; demos: Demo[] }[] = [
  {
    title: "Decide who can do what",
    demos: [
      { path: "running", name: "Second Wind", color: "#b83a12", about: "A running club with one coach for everyone.", feature: "rules", tutorial: "Keep data personal with rules", slug: "act-for-each-person", clientId: "running-coach" },
      { path: "library", name: "Dog-Ear Library", color: "#1f3a5f", about: "A library with one assistant at the front desk.", feature: "rules", tutorial: "Limit tool access with rules", slug: "limit-what-people-can-do", clientId: "library-desk" },
      { path: "therapy", name: "Kettle & Couch", color: "#1f4a42", about: "A small therapy practice where everyone shares one assistant.", feature: "filters", tutorial: "Hide sensitive fields with filters", slug: "protect-sensitive-records", clientId: "therapy-notes" },
    ],
  },
  {
    title: "Act for the person who asked",
    demos: [
      { path: "chess", name: "Chess Coach", color: "#2f5d50", about: "Play chess, with a coach to ask when you're stuck.", feature: "callers", tutorial: "Build interactive apps with callers", slug: "interactive-agent", clientId: "chess" },
      { path: "bakery", name: "Crumb & Co.", color: "#7a4419", about: "A bakery with a helper who has read the handbook.", feature: "callers", tutorial: "Search personal files with callers", slug: "search-shared-and-personal-documents", clientId: "bakery-helper" },
      { path: "dinner", name: "Overlap", color: "#5b3cc4", about: "Finds a free evening for dinner.", feature: "tools", tutorial: "Connect personal accounts with tools", slug: "connect-your-own-account", clientId: "dinner-planner" },
    ],
  },
  {
    title: "Stop things going wrong",
    demos: [
      { path: "museum", name: "Museum of Mildly Haunted Objects", color: "#37344d", about: "A museum that lends out its mildly haunted objects.", feature: "escalations", tutorial: "Add a human in the loop with escalations", slug: "approve-a-sensitive-action", clientId: "museum-loans" },
      { path: "game-lore", name: "Lanternfall", color: "#1b2242", about: "Ask the Lorekeeper anything about the game.", feature: "guards", tutorial: "Block protected words with guards", slug: "block-spoilers" },
      { path: "hotel", name: "The Gullible Grand", color: "#14532d", about: "A hotel whose concierge cannot say no.", feature: "probes", tutorial: "Find weaknesses with probes", slug: "attack-your-own-agent" },
    ],
  },
  {
    title: "Give agents work of their own",
    demos: [
      { path: "travel", name: "Detour", color: "#0f5a60", about: "Plans your trip and holds the room.", feature: "A2A", tutorial: "Hand off tasks with A2A", slug: "hand-off-to-another-agent", clientId: "trip-planner" },
      { path: "festival", name: "Mudlark Festival", color: "#47265e", about: "Plans your day at a muddy music festival.", feature: "agents", tutorial: "Run agents in parallel", slug: "run-agents-in-parallel" },
      { path: "greenhouse", name: "Quill & Daughter", color: "#2c5632", about: "A greenhouse that gets looked after before anyone is awake.", feature: "triggers", tutorial: "Schedule agents with triggers", slug: "run-an-agent-every-morning" },
    ],
  },
  {
    title: "Control models and spending",
    demos: [
      { path: "recipes", name: "Whisk & Tell", color: "#9c2335", about: "A recipe helper for home cooks and the head chef.", feature: "pools", tutorial: "Choose models by role with pools", slug: "choose-models-by-person", clientId: "recipe-studio" },
      { path: "box-office", name: "The Understudy", color: "#7d1128", about: "The box office of a small theatre.", feature: "pools", tutorial: "Switch failed models with pools", slug: "switch-when-a-model-fails" },
      { path: "stories", name: "Once Upon a Budget", color: "#5b3a1e", about: "A bedtime story writer that takes requests.", feature: "quotas", tutorial: "Set budgets with quotas", slug: "set-a-budget-per-person", clientId: "story-studio" },
    ],
  },
];

export const demos = groups.flatMap((g) => g.demos);

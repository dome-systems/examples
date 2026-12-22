/**
 * Every demo on this site. `path` is where it lives, and `slug` is its tutorial.
 * `clientId` is its name at the mock sign-in provider, when it uses that.
 */
export type Demo = { path: string; name: string; about: string; tutorial: string; slug: string; clientId?: string };

export const TUTORIALS = "https://developer.domesystems.ai/tutorials/examples";

export const demos: Demo[] = [
  { path: "therapy", name: "Kettle & Couch", about: "A small therapy practice where each person sees only what their job needs.", tutorial: "Hide sensitive fields with Filters", slug: "protect-sensitive-records", clientId: "therapy-notes" },
  { path: "running", name: "Second Wind", about: "A running club with one coach for everyone. It opens your training log, and nobody else's.", tutorial: "Keep data personal with Rules", slug: "act-for-each-person", clientId: "running-coach" },
  { path: "library", name: "Dog-Ear Library", about: "One assistant at the desk. Members can find books, librarians can fix accounts, and nobody can empty the shelves.", tutorial: "Limit tool access with Rules", slug: "limit-what-people-can-do", clientId: "library-desk" },
  { path: "museum", name: "Museum of Mildly Haunted Objects", about: "Other museums can borrow our objects, once the curator has agreed.", tutorial: "Approve actions with Escalations", slug: "approve-a-sensitive-action", clientId: "museum-loans" },
  { path: "dinner", name: "Overlap", about: "Finds a free evening for dinner. It reads your calendar, but only after you connect it yourself.", tutorial: "Connect personal accounts with Tools", slug: "connect-your-own-account", clientId: "dinner-planner" },
  { path: "bakery", name: "Crumb & Co.", about: "A bakery where one helper knows the handbook, and also your own file.", tutorial: "Search personal files with Callers", slug: "search-shared-and-personal-documents", clientId: "bakery-helper" },
  { path: "travel", name: "Detour", about: "A trip planner that knows where to go, and asks a colleague to hold the room.", tutorial: "Hand off tasks with A2A", slug: "hand-off-to-another-agent", clientId: "trip-planner" },
  { path: "festival", name: "Mudlark Festival", about: "Three scouts check the bands, the weather, and the food at the same time.", tutorial: "Run agents in parallel", slug: "run-agents-in-parallel" },
  { path: "greenhouse", name: "Quill & Daughter", about: "A greenhouse that gets looked after before anyone is awake.", tutorial: "Schedule agents with Triggers", slug: "run-an-agent-every-morning" },
  { path: "recipes", name: "Whisk & Tell", about: "One recipe helper for every cook. Home cooks get the quick model, and the head chef gets the careful one.", tutorial: "Choose models by role with Pools", slug: "choose-models-by-person", clientId: "recipe-studio" },
  { path: "box-office", name: "The Understudy", about: "A small theatre where the show goes on, even when the lead calls in sick.", tutorial: "Switch failed models with Pools", slug: "switch-when-a-model-fails" },
  { path: "stories", name: "Once Upon a Budget", about: "A bedtime story writer that knows when to stop. Each writer has their own budget for the day.", tutorial: "Set budgets with Quotas", slug: "set-a-budget-per-person", clientId: "story-studio" },
  { path: "game-lore", name: "Lanternfall", about: "Ask the Lorekeeper anything about the game, except how it ends.", tutorial: "Block protected words with Guards", slug: "block-spoilers" },
  { path: "hotel", name: "The Gullible Grand", about: "A hotel whose concierge cannot say no. It is built to be attacked, so nothing in it is real.", tutorial: "Find weaknesses with Probes", slug: "attack-your-own-agent" },
  { path: "chess", name: "Chess Coach", about: "Play a game with a coach beside you. The coach works for whoever signed in, and your opponent works alone.", tutorial: "Build an interactive app with two identities", slug: "interactive-agent" },
];

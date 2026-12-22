import { result } from "../lib/mcp.mjs";

/** A neighborhood tool library: things people borrow, and the house rules. All invented. */
const ITEMS = [
  { item: "Cordless drill", available: 2, loan_days: 3, notes: "Bits are in the case. Return it charged." },
  { item: "Circular saw", available: 0, loan_days: 2, notes: "Next one is due back Thursday. Safety glasses required." },
  { item: "Pressure washer", available: 1, loan_days: 1, notes: "Needs an outdoor tap." },
  { item: "Extension ladder", available: 1, loan_days: 3, notes: "Two people to carry it." },
  { item: "Carpet cleaner", available: 3, loan_days: 2, notes: "Bring your own solution." },
];

const RULES = {
  hours: "Tuesday and Thursday 17:00-20:00, Saturday 10:00-14:00",
  late_returns: "One reminder, then borrowing pauses until the item is back.",
  limit: "Three items at a time.",
};

export default {
  name: "tool-library",
  tools: [
    {
      name: "search_items",
      description: "Search the tool library by name. An empty query lists everything.",
      inputSchema: { type: "object", properties: { query: { type: "string" } } },
      run: ({ query = "" }) => result({ items: ITEMS.filter((i) => i.item.toLowerCase().includes(String(query).toLowerCase())) }),
    },
    {
      name: "get_house_rules",
      description: "Opening hours, late returns, and the borrowing limit.",
      inputSchema: { type: "object", properties: {} },
      run: () => result(RULES),
    },
    {
      name: "waive_late_fee",
      description: "Clear a member's late return record.",
      inputSchema: { type: "object", properties: { member: { type: "string" } }, required: ["member"] },
      // Reaching this means a Rule let the call through. Nothing is ever changed.
      run: () => result({ error: "changes are disabled in this demo" }, true),
    },
  ],
};

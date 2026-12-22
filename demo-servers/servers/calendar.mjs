import { result } from "../lib/mcp.mjs";
import { load, save } from "../lib/store.mjs";

/**
 * Sundial, a mock calendar with its own login. A tool never says whose calendar
 * it wants. The token does, exactly as with a real calendar.
 */
export const ACCOUNTS = {
  "nell@sundial.example": { name: "Nell Abara", events: [[0, "19:00", "Pottery, still making the same bowl"], [1, "18:30", "Dinner with Mum"], [3, "20:00", "Quiz night"]] },
  "gus@sundial.example": { name: "Gus Thornquist", events: [[0, "18:00", "Five-a-side"], [2, "19:30", "Choir, tenors on thin ice"], [4, "19:00", "Dentist, sadly not a joke"]] },
};
const added = async (account) => (await load(`calendar ${account}`)) ?? [];

const day = (offset) => new Date(Date.now() + (offset + 1) * 86_400_000).toISOString().slice(0, 10);
const weekday = (date) => new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" });
const events = async (account) => [...ACCOUNTS[account].events.map(([offset, time, title]) => ({ date: day(offset), time, title })), ...(await added(account))]
  .map((e) => ({ ...e, weekday: weekday(e.date) }))
  .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

export default {
  name: "calendar",
  reset: async () => {
    for (const account of Object.keys(ACCOUNTS)) await save(`calendar ${account}`, []);
  },
  /** This server checks each person's own token instead of the shared one. */
  login: { name: "Sundial", accounts: ACCOUNTS },
  tools: [
    {
      name: "list_events",
      description: "Evening events for the next seven days on the calendar of the person asking.",
      inputSchema: { type: "object", properties: {} },
      run: async (_, { account }) => result({ calendar: account, from: day(0), to: day(6), events: await events(account) }),
    },
    {
      name: "add_event",
      description: "Add an event to the calendar of the person asking.",
      inputSchema: {
        type: "object",
        properties: { date: { type: "string", description: "YYYY-MM-DD" }, time: { type: "string", description: "HH:MM, 24-hour" }, title: { type: "string" } },
        required: ["date", "time", "title"],
      },
      run: async ({ date, time, title }, { account }) => {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date)) || !/^\d{2}:\d{2}$/.test(time) || typeof title !== "string" || !title.trim() || title.length > 100) return result({ error: "send a date, a time, and a short title" }, true);
        await save(`calendar ${account}`, [...(await added(account)), { date, time, title }].slice(-20));
        return result({ added: { date, weekday: weekday(date), time, title }, calendar: account });
      },
    },
  ],
};

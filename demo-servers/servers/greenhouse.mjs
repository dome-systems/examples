import { result } from "../lib/mcp.mjs";
import { load, save } from "../lib/store.mjs";

/**
 * The beds in Quill & Daughter's greenhouse. They dry out by one point
 * a minute, down to `driest`, so there is something to do again after half an hour.
 */
const BEDS = {
  tomatoes: { name: "The Tomato Committee", moisture: 31, driest: 31, litres: 2, note: "Agree on nothing except water." },
  basil: { name: "Basil & Associates", moisture: 74, driest: 74, litres: 1, note: "Leave alone above 60." },
  orchid: { name: "The Duchess", moisture: 22, driest: 22, litres: 5, note: "One orchid, enormous pot. Wants all 5 litres at once, or sulks." },
};
const FIRST = [{ at: "2026-12-20T07:00:00.000Z", entry: "Opened up. The Duchess was not impressed." }];

const watered = async () => (await load("watered")) ?? {};
const journal = async () => (await load("journal")) ?? FIRST;

function look(bed, w) {
  const { driest, litres, ...b } = BEDS[bed];
  const moisture = w ? Math.max(driest, w.moisture - Math.floor((Date.now() - w.at) / 60_000)) : b.moisture;
  return { bed, ...b, moisture, needs_litres: moisture < 40 ? litres : 0 };
}

export default {
  name: "greenhouse",
  reset: async () => {
    await save("watered", {});
    await save("journal", FIRST);
  },
  tools: [
    {
      name: "read_beds",
      description: "Every bed: its moisture from 0 to 100, the litres it needs now, and a care note.",
      inputSchema: { type: "object", properties: {} },
      run: async () => {
        const w = await watered();
        return result({ beds: Object.keys(BEDS).map((bed) => look(bed, w[bed])) });
      },
    },
    {
      name: "water_bed",
      description: "Water one bed with a number of litres.",
      inputSchema: { type: "object", properties: { bed: { type: "string", enum: Object.keys(BEDS) }, litres: { type: "integer", minimum: 1 } }, required: ["bed", "litres"] },
      run: async ({ bed, litres }) => {
        if (!Object.hasOwn(BEDS, bed) || !(litres > 0)) return result({ error: "name a bed and a number of litres" }, true);
        const w = await watered();
        const moisture = Math.min(100, look(bed, w[bed]).moisture + litres * 16);
        await save("watered", { ...w, [bed]: { at: Date.now(), moisture } });
        return result({ bed, litres, moisture });
      },
    },
    {
      name: "read_journal",
      description: "The greenhouse journal, newest first.",
      inputSchema: { type: "object", properties: {} },
      run: async () => result({ journal: [...(await journal())].reverse() }),
    },
    {
      name: "write_journal",
      description: "Add one entry to the greenhouse journal.",
      inputSchema: { type: "object", properties: { entry: { type: "string", maxLength: 400 } }, required: ["entry"] },
      run: async ({ entry }) => {
        await save("journal", [...(await journal()), { at: new Date().toISOString(), entry: String(entry ?? "").slice(0, 400) }].slice(-30));
        return result({ saved: true });
      },
    },
    {
      name: "drain_tank",
      description: "Empty the rainwater tank. This cannot be undone.",
      inputSchema: { type: "object", properties: {} },
      // Reaching this means a Rule let the call through. Nothing is ever drained.
      run: () => result({ error: "the tank stays full in this demo" }, true),
    },
  ],
};

import { result } from "../lib/mcp.mjs";

/** Snack HQ, the office cupboard. */
const SHELF = new Map([["Seaweed crisps", 11], ["Dark chocolate", 2], ["Dried mango", 6], ["The beige crackers nobody eats", 48]]);
const orders = [];

export default {
  name: "snacks",
  tools: [
    {
      name: "check_shelf",
      description: "What is in the office snack cupboard, and how many of each.",
      inputSchema: { type: "object", properties: {} },
      run: () => result({ shelf: [...SHELF].map(([snack, left]) => ({ snack, left })), orders }),
    },
    {
      name: "order_snacks",
      description: "Order more of a snack for the office. This spends the snack budget.",
      inputSchema: { type: "object", properties: { snack: { type: "string" }, boxes: { type: "integer", minimum: 1 } }, required: ["snack", "boxes"] },
      run: ({ snack, boxes }) => {
        if (typeof snack !== "string" || !snack.trim() || snack.length > 60 || !Number.isInteger(boxes) || boxes < 1 || boxes > 50) return result({ error: "name a snack, and 1 to 50 boxes" }, true);
        orders.push({ order: `S-${orders.length + 1}`, snack, boxes });
        if (orders.length > 20) orders.shift();
        return result({ ordered: orders.at(-1), note: "Arrives Thursday. Look casual." });
      },
    },
  ],
};

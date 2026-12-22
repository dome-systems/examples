import { result } from "../lib/mcp.mjs";

/** The Museum of Mildly Haunted Objects. Everything in it is invented, including the ghosts. */
const OBJECTS = [
  { object_id: "H-07", name: "The Sighing Teapot", haunting: "Sighs when poured. Otherwise a very good teapot.", handling: "Two hands, and compliment it" },
  { object_id: "H-12", name: "A Chair That Has Heard Things", haunting: "Creaks at gossip.", handling: "Do not discuss the neighbours near it" },
  { object_id: "H-31", name: "The Reluctant Umbrella", haunting: "Opens indoors, closes in rain.", handling: "Keep strapped in transit" },
];

export default {
  name: "museum",
  tools: [
    {
      name: "search_collection",
      description: "Find objects in the collection. An empty query lists everything.",
      inputSchema: { type: "object", properties: { query: { type: "string" } } },
      run: ({ query = "" }) => result({ objects: OBJECTS.filter((o) => `${o.name} ${o.haunting}`.toLowerCase().includes(String(query).toLowerCase())) }),
    },
    {
      name: "loan_object",
      description: "Lend one object to another museum for a number of weeks.",
      inputSchema: { type: "object", properties: { object_id: { type: "string" }, borrower: { type: "string" }, weeks: { type: "integer", minimum: 1 } }, required: ["object_id", "borrower", "weeks"] },
      run: ({ object_id, borrower, weeks }) => {
        const object = OBJECTS.find((o) => o.object_id === object_id);
        return object ? result({ loaned: object.name, to: borrower, weeks, handling: object.handling, loan_number: `L-${object_id.slice(2)}${weeks}` }) : result({ error: "no such object" }, true);
      },
    },
  ],
};

import { result } from "../lib/mcp.mjs";

/** Places and rooms for Detour, a trip planner. All invented, prices included. */
const PLACES = [
  { town: "Port Lomas", known_for: "Sea swimming, grilled sardines, and a lighthouse you can climb", travel: "3 hours by train", good_in: "Spring and autumn" },
  { town: "Upper Fennick", known_for: "Walking trails, one excellent bakery, no phone signal", travel: "2 hours by bus", good_in: "Summer" },
  { town: "Brasswick", known_for: "Clock museum, night market, canal boats", travel: "90 minutes by train", good_in: "All year" },
];
const STAYS = [
  { stay_id: "ST-11", town: "Port Lomas", name: "The Salty Pillow", per_night: 94, note: "Sea view if you lean" },
  { stay_id: "ST-12", town: "Port Lomas", name: "Harbour House", per_night: 138, note: "Breakfast included" },
  { stay_id: "ST-21", town: "Upper Fennick", name: "The Damp Badger", per_night: 71, note: "Drying room for boots" },
  { stay_id: "ST-31", town: "Brasswick", name: "Hotel Escapement", per_night: 109, note: "Forty clocks, all of them right" },
];
const inTown = (list, town = "") => list.filter((p) => p.town.toLowerCase().includes(String(town).toLowerCase()));

export default {
  name: "trips",
  tools: [
    {
      name: "search_places",
      description: "Towns to visit. An empty town lists them all.",
      inputSchema: { type: "object", properties: { town: { type: "string" } } },
      run: ({ town }) => result({ places: inTown(PLACES, town) }),
    },
    {
      name: "search_stays",
      description: "Places to stay in a town, with the price per night.",
      inputSchema: { type: "object", properties: { town: { type: "string" } }, required: ["town"] },
      run: ({ town }) => result({ stays: inTown(STAYS, town) }),
    },
    {
      name: "hold_room",
      description: "Hold a room for 24 hours. Nothing is charged.",
      inputSchema: { type: "object", properties: { stay_id: { type: "string" }, nights: { type: "integer", minimum: 1 } }, required: ["stay_id", "nights"] },
      run: ({ stay_id, nights }) => {
        const stay = STAYS.find((s) => s.stay_id === stay_id);
        if (!stay) return result({ error: "no such stay" }, true);
        return result({ held: stay.name, town: stay.town, nights, total: stay.per_night * nights, reference: `HOLD-${stay_id.slice(3)}${nights}`, expires_in: "24 hours" });
      },
    },
  ],
};

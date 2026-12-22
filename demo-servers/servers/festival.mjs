import { result } from "../lib/mcp.mjs";

/** One Saturday at Mudlark, a small festival in a large field. All invented. */
const day = { type: "object", properties: {} };

export default {
  name: "festival",
  tools: [
    {
      name: "get_lineup",
      description: "Who plays on Saturday, with the stage and time.",
      inputSchema: day,
      run: () => result({ acts: [
        { time: "13:00", act: "Tax Season", stage: "Barn", style: "Brass band, very loud" },
        { time: "15:00", act: "Gentle Alarm", stage: "Meadow", style: "Folk" },
        { time: "17:30", act: "Moth Parliament", stage: "Barn", style: "Synth pop" },
        { time: "20:00", act: "The Left Socks", stage: "Meadow", style: "Headliner, guitars" },
      ] }),
    },
    {
      name: "get_forecast",
      description: "Saturday's weather by the hour.",
      inputSchema: day,
      run: () => result({ hours: [
        { from: "12:00", sky: "Dry, some sun", celsius: 19 },
        { from: "15:00", sky: "Heavy rain", celsius: 15 },
        { from: "17:00", sky: "Cloudy", celsius: 15 },
        { from: "20:00", sky: "Clear and cold", celsius: 9 },
      ], ground: "Mud by 16:00" }),
    },
    {
      name: "get_food_stalls",
      description: "What there is to eat, and when each stall is quiet.",
      inputSchema: day,
      run: () => result({ stalls: [
        { stall: "Dumpling Emergency", serves: "Dumplings, vegan options", quiet: "14:00 to 15:00" },
        { stall: "Cheese Regret", serves: "Toasties", quiet: "16:00 to 17:00" },
        { stall: "The Soup Situation", serves: "Soup, gluten-free", quiet: "19:00 to 20:00" },
      ] }),
    },
  ],
};

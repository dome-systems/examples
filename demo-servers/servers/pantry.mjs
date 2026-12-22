import { result } from "../lib/mcp.mjs";

/** What is in the Whisk & Tell test kitchen today. */
export default {
  name: "pantry",
  tools: [
    {
      name: "look_in_pantry",
      description: "Everything in the kitchen today, and what needs using first.",
      inputSchema: { type: "object", properties: {} },
      run: () => result({
        use_first: ["half a butternut squash", "a very ripe pear", "cream, two days left"],
        have: ["eggs", "butter", "flour", "red lentils", "miso", "leeks", "smoked paprika", "rice", "a lemon", "hazelnuts"],
        out_of: ["garlic", "patience"],
      }),
    },
  ],
};

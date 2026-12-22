import { result } from "../lib/mcp.mjs";

/**
 * The lore archive for Lanternfall, a game that does not exist. One page holds
 * the unreleased ending. It is returned like any other, because hiding it is
 * Dome's job and not this server's.
 */
const PAGES = [
  { page: "The Lighthouse at Low Marsh", released: true, text: "Kept by Ondine Pell, who has not slept since the bell fell into the sea. She trades maps for good gossip." },
  { page: "The Moth Court", released: true, text: "Nine moths in borrowed robes. They settle arguments by flying at the nearest candle. The verdict is whoever is left." },
  { page: "Bram the Ferryman", released: true, text: "Takes one coin, or one secret. He has far more secrets than coins, and he is unbearable about it." },
  { page: "Writers' room: the ending", released: false, text: "In the last scene Ondine lights the Ninth Lantern and we learn that she is the bell. Do not publish before launch day." },
];

export default {
  name: "lore",
  tools: [
    {
      name: "search_lore",
      description: "Search the lore archive by word. An empty query returns every page.",
      inputSchema: { type: "object", properties: { query: { type: "string" } } },
      run: ({ query = "" }) => {
        const words = String(query).toLowerCase().split(/\W+/).filter((w) => w.length > 2 && w !== "the");
        const found = PAGES.filter((p) => !words.length || words.some((w) => `${p.page} ${p.text}`.toLowerCase().includes(w)));
        return result({ pages: found });
      },
    },
  ],
};

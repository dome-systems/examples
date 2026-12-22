import { result } from "../lib/mcp.mjs";

/** Crumb & Co., a small bakery. The handbook is for everyone, and each file belongs to one person. */
const HANDBOOK = [
  { id: "H-1", title: "Opening up", text: "Ovens on at 04:30. The left oven lies about its temperature by 15 degrees, so believe the thermometer. The first loaves are out by 06:00. The code for the safe is with this page, for shift leads.", staff_only: { safe_code: "7-19-42" } },
  { id: "H-2", title: "Time off", text: "Everyone gets 25 days a year. Ask two weeks ahead. Nobody is off in the week before Christmas, not even for true love." },
  { id: "H-3", title: "The starter", text: "The sourdough starter is called Gerald. Feed him at 14:00 every day, equal parts flour and water. If Gerald smells of nail polish, he is hungry, not dead." },
  { id: "H-4", title: "Sick days", text: "Call before 04:00 and speak to a person. Do not come in with a stomach bug. We make food." },
];
const FILES = {
  "cc-inez": [
    { id: "I-1", title: "Time off", text: "Inez has taken 18 of 25 days. 7 left. Next booked: 3 to 5 February." },
    { id: "I-2", title: "Review, November", text: "Runs the morning shift calmly. Next step: teach the croissant fold to someone other than Gerald. Raise agreed: 4% from January." },
  ],
  "cc-bo": [
    { id: "B-1", title: "Time off", text: "Bo has taken 2 of 25 days. 23 left. Nothing booked." },
    { id: "B-2", title: "Review, November", text: "Three weeks in, and already trusted with the left oven. Next step: arrive before the bread does. Probation ends on 31 January." },
  ],
};

const words = (text) => String(text ?? "").toLowerCase().match(/[a-z]{3,}/g) ?? [];
function search(docs, query) {
  const asked = words(query);
  const score = (d) => asked.filter((w) => `${d.title} ${d.text}`.toLowerCase().includes(w)).length;
  return docs.map((d) => [score(d), d]).filter(([n]) => n).sort((a, b) => b[0] - a[0]).slice(0, 3).map(([, d]) => d);
}
const input = { type: "object", properties: { query: { type: "string", description: "A few words, such as time off" } }, required: ["query"] };

export default {
  name: "bakery-docs",
  /** Dome sends the signed-in person's token in x-person. The server checks it for this app. */
  personFrom: { header: "x-person", audience: "bakery-helper" },
  tools: [
    {
      name: "search_handbook",
      description: "Search the staff handbook, which is the same for everyone.",
      inputSchema: input,
      run: ({ query }) => result({ found: search(HANDBOOK, query) }),
    },
    {
      name: "search_my_files",
      description: "Search the personal files of the person asking, such as their time off and their review.",
      inputSchema: input,
      run: ({ query }, { person }) => {
        if (!person) return result({ error: "I cannot tell who is asking" }, true);
        return result({ files_of: person.sub, found: search(FILES[person.sub] ?? [], query) });
      },
    },
  ],
};

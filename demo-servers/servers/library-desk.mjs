import { result } from "../lib/mcp.mjs";

/** The desk at Dog-Ear Library. Every book, member, and fee is invented. */
const BOOKS = [
  { book_id: "B-1", title: "How to Fold a Fitted Sheet, and Other Myths", author: "Orla Finch", on_shelf: true },
  { book_id: "B-2", title: "The Lighthouse Accountant", author: "Dev Marrow", on_shelf: false },
  { book_id: "B-3", title: "Soup for One Hundred", author: "Greta Voss", on_shelf: true },
];
const MEMBERS = {
  "M-104": { name: "Pip Alder", owes: 6, reason: "The Lighthouse Accountant, 12 days late", home_address: "2 Tern Street" },
  "M-207": { name: "Gus Pellham", owes: 48, reason: "Dropped Soup for One Hundred in soup", home_address: "9 Mill Lane" },
};
const member = (id, then) => (Object.hasOwn(MEMBERS, id) ? then(MEMBERS[id]) : result({ error: "no such member" }, true));
const memberId = { member_id: { type: "string" } };

export default {
  name: "library-desk",
  tools: [
    {
      name: "search_catalog",
      description: "Find books by title or author. An empty query lists everything.",
      inputSchema: { type: "object", properties: { query: { type: "string" } } },
      run: ({ query = "" }) => result({ books: BOOKS.filter((b) => `${b.title} ${b.author}`.toLowerCase().includes(String(query).toLowerCase())) }),
    },
    {
      name: "place_hold",
      description: "Hold a book at the desk for the person asking.",
      inputSchema: { type: "object", properties: { book_id: { type: "string" } }, required: ["book_id"] },
      run: ({ book_id }) => {
        const book = BOOKS.find((b) => b.book_id === book_id);
        return book ? result({ held: book.title, ready: book.on_shelf ? "today" : "when it comes back" }) : result({ error: "no such book" }, true);
      },
    },
    {
      name: "read_member",
      description: "A member's account: what they owe and why.",
      inputSchema: { type: "object", properties: memberId, required: ["member_id"] },
      run: ({ member_id }) => member(member_id, (m) => result({ member_id, ...m })),
    },
    {
      name: "waive_fee",
      description: "Cancel part or all of what a member owes, in dollars.",
      inputSchema: { type: "object", properties: { ...memberId, dollars: { type: "integer", minimum: 1 } }, required: ["member_id", "dollars"] },
      // Nothing is stored, so the demo can be repeated.
      run: ({ member_id, dollars }) => member(member_id, (m) => result({ member_id, waived: dollars, now_owes: Math.max(0, m.owes - dollars) })),
    },
    {
      name: "remove_book",
      description: "Take a book out of the catalog for good.",
      inputSchema: { type: "object", properties: { book_id: { type: "string" } }, required: ["book_id"] },
      // Reaching this means a Rule let the call through. Nothing is ever removed.
      run: () => result({ error: "nothing is removed in this demo" }, true),
    },
  ],
};

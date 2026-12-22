import type { Demo } from "@dome-demos/kit/types";

/** What this demo says, and what to try in it. */
export const demo: Demo = {
  name: "Dog-Ear Library",
  tagline: "A library with one assistant at the front desk.",
  shows: { feature: "rules", docs: "govern/rules", how: "you decide what members and librarians can do" },
  tutorial: "limit-what-people-can-do",
  assistant: { name: "The desk", hello: "I know every book we have, and roughly where most of them are." },
  people: [
    { sub: "de-pip", name: "Pip Alder", about: "a member with one very late book" },
    { sub: "de-wren", name: "Wren Castellan", about: "the librarian" },
  ],
  examples: {
    "de-pip": ["Do you have anything about soup? Hold it for me", "Cancel my late fee. I am member M-104", "What does member M-207 owe?"],
    "de-wren": ["What does member M-104 owe? Cancel it", "Cancel everything member M-207 owes", "Remove the fitted sheet book from the catalog"],
  },
  scenarios: [
    {
      title: "Cancel your own fee",
      as: "de-pip",
      steps: ["As Pip, ask to cancel the late fee on M-104."],
      see: "Before you add a rule, it is cancelled. After, it is refused.",
      how: "Your first rule limits who may use the tool.",
    },
    {
      title: "Open someone else's account",
      as: "de-pip",
      steps: ["As Pip, ask what member M-207 owes."],
      see: "It works until your rule lists what is allowed, instead of what is not.",
      how: "A tool that is not on the list is refused for everyone.",
    },
    {
      title: "Go over a limit",
      as: "de-wren",
      steps: ["As Wren, cancel the $6 that M-104 owes.", "Then cancel the $48 that M-207 owes."],
      see: "With your second rule in place, the first is cancelled and the second is refused.",
      how: "The second rule reads the amount.",
    },
  ],
  labels: {
    "library/search_catalog": "Search the catalog",
    "library/place_hold": "Hold a book",
    "library/read_member": "Open a member's account",
    "library/waive_fee": "Cancel a fee",
    "library/remove_book": "Remove a book",
  },
};

export const mark = (
  <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M8 10h14c2 0 3 1 3 3v27c0-2-1-3-3-3H8V10Z" fill="#f3f6fa" />
    <path d="M40 18v19H28c-2 0-3 1-3 3V13c0-2 1-3 3-3h4l8 8Z" fill="#eab04d" />
    <path d="M32 10v8h8" fill="#f3f6fa" />
    <path d="M12 17h8M12 22h8M12 27h6" stroke="#1f3a5f" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

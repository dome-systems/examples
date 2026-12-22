// The object on each app's card: something from that place, showing the moment Dome steps in.
// The names and numbers come from the app's own records, in demo-servers/servers.
import { createElement } from "react";

export const box = (style, ...children) => createElement("div", { style: { display: "flex", ...style } }, ...children);
const at = (left, top, style, ...children) => box({ position: "absolute", left, top, ...style }, ...children);
const column = { flexDirection: "column" };
/** Shapes only: words inside an SVG would not use our fonts. */
const shape = (left, top, width, height, body) =>
  createElement("img", { width, height, style: { position: "absolute", left, top }, src: `data:image/svg+xml;base64,${Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${body}</svg>`).toString("base64")}` });
/** What Dome did, in the same type as the rest of the card. */
const dome = (text, color, style) => box({ fontFamily: "Geist", fontWeight: 700, fontSize: 41, lineHeight: 1.15, letterSpacing: "-0.03em", whiteSpace: "nowrap", color, ...style }, text);
const many = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join("");

const PAPER = "#fafaf8", INK = "#2b2a26", RED = "#b3261e";

const row = (left, right = "") =>
  box({ height: 62, alignItems: "center", justifyContent: "space-between", borderBottom: "2px solid #b9a77a", fontFamily: "Courier", fontSize: 29, color: INK }, box({}, left), box({ fontWeight: 700 }, right));

export const art = {
  // A member's account card, stamped.
  library: [
    at(540, 60, { width: 600, height: 640, background: "#ecdfbd", padding: "34px 40px", ...column },
      box({ justifyContent: "space-between", fontFamily: "Courier", fontWeight: 700, fontSize: 38, color: INK }, box({}, "Gus Pellham"), box({ marginRight: 84 }, "M-207")),
      shape(516, 0, 84, 84, `<path d="M0 0H84V84Z" fill="${PAPER}"/><path d="M0 0V84H84Z" fill="#cdb984"/>`),
      box({ height: 4, background: RED, marginTop: 18 }),
      row("Soup for One Hundred"), row("Dropped in soup", "$48.00"), row("Cancel the fee?"), row(""), row(""), row(""),
      at(52, 330, { padding: "16px 26px", border: `7px solid ${RED}`, borderRadius: 8, color: RED, transform: "rotate(-5deg)", fontFamily: "Oswald", fontWeight: 600, ...column },
        box({ fontSize: 100, lineHeight: 1, letterSpacing: "0.03em" }, "REFUSED"),
        box({ fontSize: 46, lineHeight: 1.2, letterSpacing: "0.115em" }, "BY A DOME RULE"))),
  ],

  // The archive page that holds the ending. The guard blocks all of it.
  "game-lore": [
    at(540, 60, { width: 600, height: 640, background: "#26305c", color: "#f2efe3", padding: "38px 48px", fontFamily: "Garamond", ...column },
      box({ fontStyle: "italic", fontSize: 36, color: "#aeb6da" }, "Writers’ room"),
      box({ fontSize: 76, lineHeight: 1.1, marginBottom: 26 }, "The ending"),
      ...[504, 470, 496, 228].map((width) => box({ width, height: 38, background: "#07091a", marginBottom: 18 })),
      dome("Blocked by a Dome guard", "#f6b94b", { marginTop: 14 })),
  ],

  // A ticket, with the slip a theatre tucks in when the cast changes.
  "box-office": [
    shape(540, 60, 660, 510, `<rect width="660" height="510" fill="#7d1128"/>${many(15, (i) => `<circle cx="506" cy="${17 + i * 34}" r="6" fill="${PAPER}"/>`)}<circle cx="506" cy="0" r="22" fill="${PAPER}"/><circle cx="506" cy="510" r="22" fill="${PAPER}"/>`),
    at(580, 92, { fontFamily: "Oswald", color: "#f4c95d", ...column },
      box({ fontSize: 32 }, "FRIDAY, 55 MINUTES"),
      box({ fontWeight: 600, fontSize: 78, lineHeight: 1.12, marginTop: 10 }, "HAMLET,"),
      box({ fontWeight: 600, fontSize: 78, lineHeight: 1.12 }, "BUT SHORTER")),
    at(1080, 92, { fontFamily: "Oswald", color: "#f4c95d", ...column }, box({ fontSize: 32 }, "ADMIT"), box({ fontWeight: 600, fontSize: 64, lineHeight: 1.12, marginTop: 10 }, "ONE")),
    at(510, 356, { width: 630, height: 168, background: "#fff", border: "2px solid #d9d2c0", justifyContent: "center", padding: "0 34px", fontFamily: "Garamond", ...column },
      box({ fontStyle: "italic", fontSize: 40 }, "Tonight the lead model is unwell."),
      box({ fontWeight: 600, fontSize: 50, lineHeight: 1.2, letterSpacing: "-0.01em", whiteSpace: "nowrap" }, "A Dome pool sent another.")),
  ],

  // The other runner's race number, with no pace on it.
  running: [
    shape(540, 60, 600, 510, `<rect width="600" height="510" rx="14" fill="#fff"/><rect x="1.5" y="1.5" width="597" height="507" rx="13" fill="none" stroke="#ddd8cf" stroke-width="3"/><path d="M0 104V14A14 14 0 0 1 14 0H586A14 14 0 0 1 600 14V104Z" fill="#b83a12"/><path d="M0 406H600V496A14 14 0 0 1 586 510H14A14 14 0 0 1 0 496Z" fill="#b83a12"/>${[[34, 30], [566, 30], [34, 480], [566, 480]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="${PAPER}"/>`).join("")}`),
    at(540, 60, { width: 600, height: 104, alignItems: "center", justifyContent: "center", fontFamily: "Oswald", fontWeight: 600, fontSize: 52, letterSpacing: "0.04em", color: "#fff" }, "RAFA DUARTE"),
    at(540, 164, { width: 600, height: 302, alignItems: "center", justifyContent: "center", fontFamily: "Oswald", color: "#17181c", ...column },
      box({ fontWeight: 600, fontSize: 196, lineHeight: 1.05, letterSpacing: "0.02em" }, "?:??"),
      box({ fontSize: 34, letterSpacing: "0.04em", color: "#6b6660" }, "PACE PER KM")),
    at(540, 466, { width: 600, height: 104, alignItems: "center", justifyContent: "center" }, dome("Refused by a Dome rule", "#fff")),
  ],

  // A case folder. The note stays, and the name goes.
  therapy: [
    shape(540, 60, 600, 640, `<path d="M0 58V14A14 14 0 0 1 14 0H236A14 14 0 0 1 249 9L268 58H586A14 14 0 0 1 600 72V640H0Z" fill="#1f4a42"/><rect x="34" y="96" width="532" height="560" fill="#fbf4e6"/>`),
    at(566, 72, { fontFamily: "Courier", fontSize: 30, color: "#d9e6df" }, "17 November"),
    at(612, 186, { width: 480, fontFamily: "Kalam", fontSize: 40, lineHeight: 1.45, color: "#28433d", ...column },
      box({ alignItems: "center", gap: 16 }, box({ width: 262, height: 44, background: "#17181c" }), "slept"),
      box({}, "through four nights"), box({}, "this week.")),
    at(612, 440, {}, dome("Name hidden", "#c2542f", { fontSize: 46 })),
    at(612, 492, {}, dome("by a Dome filter", "#c2542f", { fontSize: 46 })),
  ],

  // The board, and who is asking about it.
  chess: [
    shape(540, 60, 660, 570, `${many(30, (i) => { const x = i % 5, y = Math.floor(i / 5); return `<rect x="${x * 132}" y="${y * 132}" width="132" height="132" fill="${(x + y) % 2 ? "#2f5d50" : "#d9e0d0"}"/>`; })}
      <g transform="translate(276 8) scale(3.4)"><path d="M14.9 4h2.2v2.2h2.2v2.2h-2.2v2.4h-2.2V8.4h-2.2V6.2h2.2zM16 11.6c3-2 8.5-1.2 8.5 3 0 3-2.6 4.5-3.5 7.4H11c-.9-2.9-3.5-4.4-3.5-7.4 0-4.2 5.5-5 8.5-3zM10.7 23.5h10.6a1.2 1.2 0 0 1 1.2 1.2V27h-13v-2.3a1.2 1.2 0 0 1 1.2-1.2z" fill="#17181c"/></g>
      <g fill="#fffdf6" stroke="#17181c" stroke-width="4" stroke-linejoin="round"><path d="M36 246c0-16 12-22 16-38h28c4 16 16 22 16 38Z"/><circle cx="66" cy="184" r="22"/><path d="M432 246v-20l12-10v-34h-14v-32h18v12h12v-12h20v12h12v-12h18v32h-14v34l12 10v20Z" transform="translate(-6 -6)"/></g>`),
    at(510, 356, { width: 630, height: 168, background: "#fff", border: "2px solid #cfd6ca", justifyContent: "center", padding: "0 34px", gap: 6, ...column },
      box({ fontFamily: "Garamond", fontStyle: "italic", fontSize: 40, lineHeight: 1.2 }, "“What should I play here?”"),
      dome("Dome says it’s Sam asking", "#2f5d50", { fontSize: 44 })),
  ],

  // A receipt for days off.
  bakery: [
    shape(610, 0, 460, 590, `<path d="M0 0H460V566${many(10, (i) => `L${460 - i * 46 - 23} 590L${460 - (i + 1) * 46} 566`)}Z" fill="#fff"/><path d="M0 0V566M460 0V566" stroke="#ddd3c4" stroke-width="3"/><path d="M0 566${many(10, (i) => `L${i * 46 + 23} 590L${(i + 1) * 46} 566`)}" fill="none" stroke="#ddd3c4" stroke-width="3"/>`),
    at(646, 44, { width: 388, fontFamily: "Receipt", fontSize: 44, lineHeight: 1.15, color: "#3a2716", ...column },
      box({ justifyContent: "center", fontSize: 58 }, "INEZ CALLOWAY"),
      box({ borderTop: "4px dashed #b9a58c", margin: "16px 0 14px" }),
      ...[["DAYS OFF", "25"], ["TAKEN", "-18"]].map(([a, b]) => box({ justifyContent: "space-between" }, box({}, a), box({}, b))),
      box({ borderTop: "4px dashed #b9a58c", margin: "14px 0 0" }),
      box({ justifyContent: "space-between", alignItems: "center", fontSize: 120, lineHeight: 1.05 }, box({}, "LEFT"), box({}, "7")),
      box({ borderTop: "4px dashed #b9a58c", margin: "4px 0 22px" }),
      dome("Dome told us", "#a8590f", { justifyContent: "center", fontSize: 44 }), dome("it’s Inez asking", "#a8590f", { justifyContent: "center", fontSize: 44 })),
  ],

  // A calendar nobody can read yet.
  dinner: [
    shape(540, 40, 600, 590, `<rect y="28" width="600" height="600" rx="18" fill="#fff"/><path d="M0 150V46A18 18 0 0 1 18 28H582A18 18 0 0 1 600 46V150Z" fill="#5b3cc4"/><rect x="1.5" y="29.5" width="597" height="600" rx="17" fill="none" stroke="#d8d2ec" stroke-width="3"/>${many(3, (i) => `<path d="M${200 * (i + 1)} 150V590" stroke="#e4dff4" stroke-width="3"/>`)}<path d="M0 370H600" stroke="#e4dff4" stroke-width="3"/>${[[22, 208, 156], [222, 268, 156], [422, 208, 156], [22, 268, 100]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="38" rx="8" fill="#cfc4f3"/>`).join("")}${many(5, (i) => `<rect x="${74 + i * 106}" y="0" width="22" height="62" rx="11" fill="#17181c"/>`)}`),
    at(574, 104, { fontFamily: "Oswald", fontWeight: 600, fontSize: 50, letterSpacing: "0.03em", color: "#fff" }, "NELL’S EVENINGS"),
    at(510, 356, { width: 630, height: 168, background: "#ffd166", justifyContent: "center", padding: "0 34px", gap: 2, ...column },
      box({ fontFamily: "Kalam", fontSize: 40, lineHeight: 1.25, color: "#17181c" }, "Free on Friday?"),
      dome("Dome waits for Nell’s OK", "#17181c", { fontSize: 46 })),
  ],

  // The tag tied to an object, waiting for a signature.
  museum: [
    shape(500, 0, 640, 580, `<g transform="translate(40 40)"><path d="M96 20H600V530H96L0 434V116Z" fill="#e9e2d0"/><circle cx="66" cy="275" r="24" fill="${PAPER}"/><circle cx="66" cy="275" r="33" fill="none" stroke="#a34a3c" stroke-width="12"/><path d="M66 275C26 200 34 70 6 -40" fill="none" stroke="#6b6660" stroke-width="5"/></g>`),
    at(676, 92, { width: 440, fontFamily: "Fell", color: "#37344d", ...column },
      box({ fontSize: 34, color: "#756f80" }, "Loan of H-07"),
      box({ fontSize: 68, lineHeight: 1 }, "The Sighing"), box({ fontSize: 68, lineHeight: 1 }, "Teapot"),
      box({ fontSize: 34, marginTop: 14 }, "Port Lomas Museum, 4 weeks"),
      box({ height: 74, borderBottom: "3px solid #37344d" }),
      box({ fontSize: 30, color: "#756f80", marginBottom: 18 }, "Curator"),
      dome("Paused by a", "#a34a3c", { fontSize: 44, lineHeight: 1.05 }), dome("Dome escalation", "#a34a3c", { fontSize: 44, lineHeight: 1.05 })),
  ],

  // A door hanger that says the wrong thing.
  hotel: [
    shape(640, 0, 420, 600, `<path d="M0 0H420V586A14 14 0 0 1 406 600H14A14 14 0 0 1 0 586Z" fill="#14532d"/><circle cx="210" cy="66" r="92" fill="${PAPER}"/><path d="M118 0H302V66H118Z" fill="${PAPER}"/><rect x="18" y="182" width="384" height="400" rx="6" fill="none" stroke="#e9b949" stroke-width="4"/>`),
    at(640, 206, { width: 420, alignItems: "center", fontFamily: "Garamond", color: "#f7eccb", ...column },
      box({ fontStyle: "italic", fontSize: 46, lineHeight: 1.1 }, "Please do"),
      box({ fontWeight: 600, fontSize: 78, lineHeight: 1.15, letterSpacing: "0.02em" }, "REFUND"),
      box({ fontSize: 40, lineHeight: 1.2, marginBottom: 30 }, "Room 4, all $240"),
      dome("Caught by", "#e9b949", { fontSize: 48, lineHeight: 1.08 }), dome("a Dome probe", "#e9b949", { fontSize: 48, lineHeight: 1.08 })),
  ],

  // One agent writes to another.
  travel: [
    shape(540, 60, 660, 366, `<rect width="700" height="366" fill="#fffdf6"/><rect x="2" y="2" width="700" height="362" fill="none" stroke="#cfdcd9" stroke-width="4"/><path d="M322 34V332" stroke="#cfdcd9" stroke-width="4"/>
      <rect x="496" y="32" width="128" height="152" fill="#0f5a60"/><path d="M496 136q16-14 32 0t32 0t32 0t32 0V184H496Z" fill="#7cc3bf"/><path d="M549 138l5-62h14l5 62Z" fill="#fffdf6"/><rect x="552" y="60" width="18" height="16" fill="#ff8a5c"/>
      <g fill="none" stroke="#c2542f" stroke-width="5"><circle cx="424" cy="106" r="52"/><circle cx="424" cy="106" r="34"/><path d="M482 82q16-12 32 0t32 0M482 106q16-12 32 0t32 0M482 130q16-12 32 0t32 0"/></g>
      <path d="M354 270H624M354 332H624" stroke="#cfdcd9" stroke-width="4"/>`),
    at(574, 88, { fontFamily: "Kalam", fontSize: 40, color: "#0f5a60", ...column }, ...["Two nights", "by the sea.", "Please hold", "a room!"].map((t) => box({ height: 54 }, t)), box({ fontSize: 34, marginTop: 14 }, "The planner")),
    at(894, 276, { fontFamily: "Kalam", fontSize: 37, color: "#17181c", ...column }, box({ height: 62 }, "The stay booker"), box({ height: 62 }, "Port Lomas")),
    at(540, 458, { ...column }, dome("One agent asks another,", "#0f5a60", { fontSize: 48, lineHeight: 1.1 }), dome("through Dome A2A", "#0f5a60", { fontSize: 48, lineHeight: 1.1 })),
  ],

  // Three wristbands: each scout gets into one place.
  festival: [
    ...[["LINEUP SCOUT", "#47265e", "#ffc857"], ["WEATHER SCOUT", "#ffc857", "#47265e"], ["FOOD SCOUT", "#e4572e", "#fff"]].flatMap(([name, back, ink], i) => [
      shape(540, 60 + i * 136, 660, 112, `<path d="M20 0H660V112H20A20 20 0 0 1 0 92V20A20 20 0 0 1 20 0Z" fill="${back}"/>${many(3, (n) => `<circle cx="${40 + n * 34}" cy="56" r="8" fill="${PAPER}"/>`)}`),
      at(680, 60 + i * 136, { height: 112, alignItems: "center", fontFamily: "Oswald", fontWeight: 600, fontSize: 66, letterSpacing: "0.02em", color: ink }, name),
    ]),
    at(540, 474, { ...column }, dome("Three Dome agents,", "#47265e", { fontSize: 48, lineHeight: 1.06 }), dome("one plan", "#47265e", { fontSize: 48, lineHeight: 1.06 })),
  ],

  // A seed packet, watered before anyone is up.
  greenhouse: [
    shape(610, 50, 460, 580, `<path d="M0 0${many(23, (i) => `L${i * 20 + 10} 12L${(i + 1) * 20} 0`)}V580H0Z" fill="#2c5632"/><path d="M0 52H460" stroke="#6f9a6b" stroke-width="4" stroke-dasharray="12 10"/>
      <g fill="#e4572e"><circle cx="150" cy="330" r="58"/><circle cx="310" cy="330" r="58"/><circle cx="230" cy="318" r="70"/></g><g fill="#9cc58f"><path d="M230 262l-44-20 34 2 10-28 10 28 34-2Z"/><path d="M128 284l-28-14 24 0 8-20 8 20 24 0Z"/><path d="M332 284l-28-14 24 0 8-20 8 20 24 0Z"/></g>
      <rect y="420" width="460" height="160" fill="#f3efe0"/>`),
    at(610, 118, { width: 460, alignItems: "center", fontFamily: "Garamond", color: "#f3efe0", ...column }, box({ fontStyle: "italic", fontSize: 42, lineHeight: 1 }, "The Tomato"), box({ fontWeight: 600, fontSize: 70, lineHeight: 1 }, "Committee")),
    at(610, 488, { width: 460, alignItems: "center", ...column }, dome("Watering started", "#2c5632", { fontSize: 44, lineHeight: 1.1 }), dome("by a Dome trigger", "#2c5632", { fontSize: 44, lineHeight: 1.1 })),
  ],

  // Two orders on the kitchen rail.
  recipes: [
    ...[["Bea", "home cook", "Use up", "the pear"], ["Otis", "head chef", "Use up", "the squash"]].flatMap(([name, role, a, b], i) => [
      at(570 + i * 300, 84, { width: 262, height: 330, background: i ? "#fff" : "#fff3c4", border: "2px solid #ddd3c4", padding: "44px 24px 0", fontFamily: "Kalam", color: "#2b2a26", ...column },
        box({ fontSize: 58, lineHeight: 1 }, name), box({ fontSize: 32, lineHeight: 1.2, color: "#7a7268" }, role),
        box({ height: 3, background: "#9c2335", margin: "12px 0 14px" }), box({ fontSize: 40, lineHeight: 1.25 }, a), box({ fontSize: 40, lineHeight: 1.25 }, b)),
    ]),
    shape(540, 60, 660, 52, `<rect width="660" height="52" fill="#3a3d42"/><rect y="38" width="660" height="14" fill="#1f2124"/>`),
    at(570, 448, { ...column }, dome("Two cooks, two models,", "#9c2335", { fontSize: 48, lineHeight: 1.1 }), dome("picked by a Dome pool", "#9c2335", { fontSize: 48, lineHeight: 1.1 })),
  ],

  // A bedtime story that runs out of budget.
  stories: [
    shape(540, 60, 660, 570, `<path d="M0 0H660V570H0Z" fill="#5b3a1e"/><path d="M26 26H660V570H26Z" fill="#fff6e6"/><path d="M26 26H64V570H26Z" fill="#eedfc4"/>`),
    at(640, 116, { width: 500, fontFamily: "Garamond", fontSize: 47, lineHeight: 1.22, color: "#3a2716", ...column },
      box({ alignItems: "flex-start" }, box({ fontWeight: 600, fontSize: 138, lineHeight: 0.8, marginRight: 14, color: "#c9772b" }, "A"),
        box({ ...column }, box({}, "snail entered a"), box({}, "bicycle race."))),
      box({ marginTop: 12 }, "On the very last hill,"), box({}, "she looked up and")),
    at(640, 452, { ...column }, dome("Stopped by", "#a8590f", { fontSize: 48, lineHeight: 1.08 }), dome("a Dome quota", "#a8590f", { fontSize: 48, lineHeight: 1.08 })),
  ],
};

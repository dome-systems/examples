// Draws the picture that shows when someone shares a link: one for each demo, and one
// for this site. Each app's object is in card-art.mjs. Run `npm run cards` after a change.
import { readFileSync, writeFileSync } from "node:fs";
import { ImageResponse } from "next/og.js";
import { createElement } from "react";
import { demos } from "../src/demos.ts";
import { art, box } from "./card-art.mjs";

const here = (path) => new URL(path, import.meta.url);
/** Where each demo's code lives, by its path on the site. */
const FOLDERS = {
  therapy: "therapy-notes", running: "running-coach", library: "library-desk", museum: "museum-loans", dinner: "dinner-planner",
  bakery: "bakery-helper", travel: "trip-planner", festival: "festival-planner", greenhouse: "greenhouse-keeper", recipes: "recipe-studio",
  "box-office": "box-office", stories: "story-studio", "game-lore": "lore-keeper", hotel: "hotel-concierge", chess: "chess",
};
const size = { width: 1200, height: 630 };
const font = (name, file, weight = 400, style = "normal") => ({ name, weight, style, data: readFileSync(here(`../node_modules/@fontsource/${file}/files/${file}-latin-${weight}-${style}.woff`)) });
/** Geist is for the app's name and what we say. The others belong to the objects. */
const fonts = [
  font("Geist", "geist-sans", 500), font("Geist", "geist-sans", 700),
  font("Courier", "courier-prime"), font("Courier", "courier-prime", 700),
  font("Garamond", "eb-garamond"), font("Garamond", "eb-garamond", 600), font("Garamond", "eb-garamond", 400, "italic"),
  font("Oswald", "oswald"), font("Oswald", "oswald", 600),
  font("Kalam", "kalam"), font("Receipt", "vt323"), font("Fell", "im-fell-double-pica"),
];

const picture = (svg, width, style) => createElement("img", { src: `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`, width, height: width, style });
const icon = (path) => readFileSync(here(`../public/${path}.svg`), "utf8");
const logo = readFileSync(here("./dome-logo.svg"), "utf8");
const [, , logoWidth, logoHeight] = logo.match(/viewBox="([^"]*)"/)[1].split(/[ ,]+/).map(Number);

/** The names, broken where they read best. */
const LINES = {
  therapy: ["Kettle", "& Couch"], running: ["Second", "Wind"], library: ["Dog-Ear", "Library"], museum: ["Museum of", "Mildly Haunted", "Objects"], dinner: ["Overlap"],
  bakery: ["Crumb", "& Co."], travel: ["Detour"], festival: ["Mudlark", "Festival"], greenhouse: ["Quill &", "Daughter"], recipes: ["Whisk", "& Tell"],
  "box-office": ["The", "Understudy"], stories: ["Once Upon", "a Budget"], "game-lore": ["Lanternfall"], hotel: ["The", "Gullible", "Grand"], chess: ["Chess", "Coach"],
};

/** The same left side on every card, so a link is clearly from Dome before you read the rest. */
const page = (label, lines, color, ...children) =>
  box({ position: "relative", width: "100%", height: "100%", background: "#fafaf8", color: "#17181c", fontFamily: "Geist", fontWeight: 500, overflow: "hidden" },
    ...children,
    box({ position: "absolute", left: 64, top: 60, flexDirection: "column", gap: 18 },
      createElement("img", { src: `data:image/svg+xml;base64,${Buffer.from(logo).toString("base64")}`, height: 58, width: Math.round((58 * logoWidth) / logoHeight) }),
      box({ fontSize: 30, color: "#5f6066" }, label)),
    box({ position: "absolute", left: 64, bottom: 60, flexDirection: "column", fontWeight: 700, fontSize: Math.max(...lines.map((l) => l.length)) > 11 ? 62 : 80, lineHeight: 1.02, letterSpacing: "-0.055em", color }, ...lines.map((l) => box({ whiteSpace: "nowrap" }, l))));

function card(d) {
  if (LINES[d.path]?.join(" ") !== d.name || !art[d.path]) throw new Error(`${d.name}: update LINES in cards.mjs and its object in card-art.mjs`);
  return page("Example app", LINES[d.path], d.color, ...art[d.path]);
}

const site = () =>
  page("Example apps", ["Govern", "your agents"], "#17181c",
    box({ position: "absolute", left: 560, top: 147, width: 584, flexWrap: "wrap", gap: 21 }, ...demos.map((d) => picture(icon(d.path), 100))));

async function save(app, element, alt) {
  const png = Buffer.from(await new ImageResponse(element, { ...size, fonts }).arrayBuffer());
  writeFileSync(here(`../../demo-${app}/src/app/opengraph-image.png`), png);
  writeFileSync(here(`../../demo-${app}/src/app/opengraph-image.alt.txt`), alt);
  console.log(`demo-${app} ${Math.round(png.length / 1024)} KB`);
}

for (const d of demos) await save(FOLDERS[d.path], card(d), `${d.name}, a Dome example app. ${d.about} ${d.outcome}.`);
await save("gallery", site(), "Dome example apps, with the icon of each one.");

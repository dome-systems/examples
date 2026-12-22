// Draws the picture that shows when someone shares a link: one for each demo, and one
// for this site. Run `npm run cards` after you change src/demos.ts or an icon in public.
import { readFileSync, writeFileSync } from "node:fs";
import { ImageResponse } from "next/og.js";
import { createElement } from "react";
import { demos } from "../src/demos.ts";

const here = (path) => new URL(path, import.meta.url);
/** Where each demo's code lives, by its path on the site. */
const FOLDERS = {
  therapy: "therapy-notes", running: "running-coach", library: "library-desk", museum: "museum-loans", dinner: "dinner-planner",
  bakery: "bakery-helper", travel: "trip-planner", festival: "festival-planner", greenhouse: "greenhouse-keeper", recipes: "recipe-studio",
  "box-office": "box-office", stories: "story-studio", "game-lore": "lore-keeper", hotel: "hotel-concierge", chess: "chess",
};
const TONES = { yes: "#7fe0a3", wait: "#ffd166", no: "#ff9d8a" };
const size = { width: 1200, height: 630 };
const fonts = [500, 700].map((weight) => ({ name: "Inter", weight, data: readFileSync(here(`../node_modules/@fontsource/inter/files/inter-latin-${weight}-normal.woff`)) }));

const box = (style, ...children) => createElement("div", { style: { display: "flex", ...style } }, ...children);
const picture = (svg, width, style) => createElement("img", { src: `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`, width, height: width, style });
const icon = (path) => readFileSync(here(`../public/${path}.svg`), "utf8");
const logo = readFileSync(here("./dome-logo.svg"), "utf8");
const [, , logoWidth, logoHeight] = logo.match(/viewBox="([^"]*)"/)[1].split(/[ ,]+/).map(Number);

/** Every card starts the same way, so a link is clearly from Dome before you read the rest. */
const page = (label, ...children) =>
  box({ position: "relative", width: "100%", height: "100%", background: "#fafaf8", color: "#17181c", fontFamily: "Inter", fontWeight: 500 },
    box({ position: "absolute", left: 72, top: 64, alignItems: "center", gap: 28 },
      createElement("img", { src: `data:image/svg+xml;base64,${Buffer.from(logo).toString("base64")}`, height: 64, width: Math.round((64 * logoWidth) / logoHeight) }),
      box({ width: 2, height: 40, background: "#d9d8d3" }),
      box({ fontSize: 32, color: "#5f6066", letterSpacing: "-0.01em" }, label)),
    ...children);
const words = (title, text, width, badge) =>
  box({ position: "absolute", left: 72, bottom: 72, width, flexDirection: "column", gap: 20 },
    badge ?? null,
    box({ fontSize: title.length > 24 ? 64 : 80, lineHeight: 1.08, fontWeight: 700, letterSpacing: "-0.04em" }, title),
    box({ fontSize: 34, lineHeight: 1.35, textWrap: "balance", color: "#5f6066", letterSpacing: "-0.01em" }, text));

/** What Dome does in this app, as on the front page. */
const badge = (d) =>
  box({ alignSelf: "flex-start", alignItems: "center", gap: 14, marginBottom: 8, padding: "14px 24px 14px 20px", borderRadius: 60, background: "#17181c", color: "#fff", fontSize: 27, fontWeight: 700, letterSpacing: "-0.02em", whiteSpace: "nowrap" },
    box({ width: 16, height: 16, borderRadius: 16, flexShrink: 0, background: TONES[d.tone] }), d.outcome);

const card = (d) => page("Example app", words(d.name, d.about, 720, badge(d)), picture(icon(d.path), 240, { position: "absolute", right: 72, bottom: 72 }));

const site = () =>
  page("Example apps",
    words("Keep an agent in check", "Small apps to try, each with a tutorial.", 560),
    box({ position: "absolute", right: 72, bottom: 72, width: 440, flexWrap: "wrap", gap: 20 }, ...demos.map((d) => picture(icon(d.path), 72))));

async function save(app, element, alt) {
  const png = Buffer.from(await new ImageResponse(element, { ...size, fonts }).arrayBuffer());
  writeFileSync(here(`../../demo-${app}/src/app/opengraph-image.png`), png);
  writeFileSync(here(`../../demo-${app}/src/app/opengraph-image.alt.txt`), alt);
  console.log(`demo-${app} ${Math.round(png.length / 1024)} KB`);
}

for (const d of demos) await save(FOLDERS[d.path], card(d), `${d.name}, a Dome example app. ${d.about} ${d.outcome}.`);
await save("gallery", site(), "Dome example apps, with the icon of each one.");

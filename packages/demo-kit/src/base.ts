import type { Demo } from "./types";

/**
 * The path this app lives under. It is empty on your computer. The build sets it
 * when several demos share one address, such as /hotel.
 */
export const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const tutorialUrl = (demo: Demo) => `https://developer.domesystems.ai/tutorials/${demo.tutorial.includes("/") ? demo.tutorial : `examples/${demo.tutorial}`}`;

import type { Demo } from "./types";

/** Which part of Dome the demo is about, with a link to its docs. */
export function Shows({ shows }: { shows: Demo["shows"] }) {
  return (
    <p className="dk-shows text-body-3">
      Shows <a href={`https://developer.domesystems.ai/docs/${shows.docs}`}>{shows.feature}</a> in Dome: {shows.how}.
    </p>
  );
}

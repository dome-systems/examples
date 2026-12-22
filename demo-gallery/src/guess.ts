import { demos, type Demo } from "./demos";

/** How many letters to change to turn one word into the other. */
function apart(a: string, b: string) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}

const words = (text: string) => text.toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 3);

/** The demo someone probably meant, from a mistyped path, a folder name, or a tutorial name. */
export function guess(path: string): Demo | undefined {
  const asked = words(path);
  const score = (d: Demo) => {
    const known = [...new Set(words(`${d.path} ${d.name} ${d.clientId ?? ""} ${d.slug}`))];
    const near = asked.some((w) => words(d.path).some((p) => apart(w, p) <= (p.length > 5 ? 2 : 1)));
    return (near ? 3 : 0) + asked.filter((w) => known.some((k) => k.startsWith(w) || w.startsWith(k))).length;
  };
  const best = demos.map((demo) => ({ demo, score: score(demo) })).sort((a, b) => b.score - a.score);
  // A tie means it is not a guess worth making.
  return best[0].score > best[1].score ? best[0].demo : undefined;
}

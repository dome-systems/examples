/** A kettle on a couch. */
export function Mark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path className="steam" d="M21 5c-2 2 2 3 0 5M27 4c-2 2 2 4 0 6" stroke="var(--kc-steam)" strokeWidth="2" strokeLinecap="round" />
      <path d="M17 17c1-3 4-4 7-4s6 1 7 4l2 11H15l2-11Z" fill="var(--kc-clay)" />
      <path d="M31 19c4-1 5 0 7-3" stroke="var(--kc-clay)" strokeWidth="3" strokeLinecap="round" />
      <path d="M17 18c-5-1-6 6-1 7" stroke="var(--kc-clay)" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="24" cy="12" r="1.8" fill="var(--kc-clay)" />
      <path d="M5 28a4 4 0 0 1 8 0v3h22v-3a4 4 0 0 1 8 0v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-9Z" fill="var(--kc-cream)" />
      <path d="M10 40v3M38 40v3" stroke="var(--kc-cream)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function Face({ name, sub }: { name: string; sub: string }) {
  return (
    <span className="face" data-who={sub} aria-hidden="true">
      {name.split(" ").map((w) => w[0]).join("")}
    </span>
  );
}

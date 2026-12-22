import { base } from "./base";
import type { Person } from "./types";

/** Initials in a circle, in one of the demo's person colors. */
export function Avatar({ name, index = 0, size = 24 }: { name: string; index?: number; size?: number }) {
  return (
    <span className="dk-avatar" data-color={index % 3} style={{ width: size, height: size, fontSize: size * 0.4 }} aria-hidden="true">
      {name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
    </span>
  );
}

/** Everyone who can sign in, with the current person marked. One click switches. */
export function PeopleSwitch({ people, current, name }: { people: Person[]; current?: string; name?: string }) {
  // Someone added on the sign-in provider is not in the demo's own list.
  const added = current && name && !people.some((p) => p.sub === current) ? [{ sub: current, name, about: "" }] : [];
  return (
    <nav className="dk-people" aria-label="Signed in as">
      {[...people, ...added].map((p, i) => (
        <a key={p.sub} href={`${base}/api/auth/sign-in?person=${p.sub}`} aria-current={p.sub === current ? "true" : undefined} title={p.sub === current ? `Signed in as ${p.name}` : `Switch to ${p.name}`}>
          <Avatar name={p.name} index={i} />
          <span className="text-label-3">{p.name.split(" ")[0]}</span>
        </a>
      ))}
      {current && (
        <a className="dk-leave text-label-3" href={`${base}/api/auth/sign-out`}>
          Sign out
        </a>
      )}
    </nav>
  );
}

import type { ReactNode } from "react";
import { base } from "./base";
import { Scenarios } from "./guide";
import { Avatar } from "./people";
import type { Demo } from "./types";

/** Where a demo with sign-in starts: who to be, and what to try. */
export function FrontDoor({ demo, mark }: { demo: Demo; mark: ReactNode }) {
  return (
    <main className="dk-door">
      <section>
        <span className="dk-mark" data-size="lg">
          {mark}
        </span>
        <h1 className="text-heading-1">{demo.name}</h1>
        <p className="text-body-1">{demo.tagline}</p>
        <h2 className="text-label-2">Sign in as</h2>
        <ul>
          {demo.people?.map((p, i) => (
            <li key={p.sub}>
              <a href={`${base}/api/auth/sign-in?person=${p.sub}`}>
                <Avatar name={p.name} index={i} size={36} />
                <span>
                  <strong className="text-label-2">{p.name}</strong>
                  <small className="text-body-3">{p.about}</small>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <a className="dk-other text-label-3" href={`${base}/api/auth/sign-in`}>
          Sign in as someone else
        </a>
        <small className="text-body-3">Everyone and everything here is invented. There is no password.</small>
      </section>
      <section>
        <h2 className="text-label-2">What to try</h2>
        <Scenarios demo={demo} />
      </section>
    </main>
  );
}

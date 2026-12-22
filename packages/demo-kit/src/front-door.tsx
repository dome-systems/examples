import type { ReactNode } from "react";
import { base, tutorialUrl } from "./base";
import { Foot } from "./foot";
import { Tries } from "./guide";
import { Avatar } from "./people";
import { Shows } from "./shows";
import type { Demo } from "./types";

/** "who runs the shift" follows a name in a sentence. On its own, it is "Runs the shift". */
function sentence(about: string) {
  const line = about.replace(/^who /, "");
  return line[0].toUpperCase() + line.slice(1);
}

/** Where a demo with sign-in starts: who to be, then what to try. */
export function FrontDoor({ demo, mark }: { demo: Demo; mark: ReactNode }) {
  return (
    <main className="dk-door">
      <div>
        <header>
          <span className="dk-mark" data-size="lg">
            {mark}
          </span>
          <h1 className="text-heading-1">{demo.name}</h1>
          <p className="text-body-1">{demo.tagline}</p>
          <Shows shows={demo.shows} />
        </header>
        <section>
          <h2 className="text-label-1">Choose who to be</h2>
          <ul className="dk-cast">
            {demo.people?.map((p, i) => (
              <li key={p.sub}>
                <a href={`${base}/api/auth/sign-in?person=${p.sub}`}>
                  <Avatar name={p.name} index={i} size={40} />
                  <span>
                    <strong className="text-label-2">{p.name}</strong>
                    <small className="text-body-3">{sentence(p.about)}</small>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <div className="dk-row">
            <h2 className="text-label-1">Things to try</h2>
            <a className="text-label-3" href={tutorialUrl(demo)}>
              Follow the tutorial
            </a>
          </div>
          <Tries demo={demo} />
        </section>
      </div>
      <Foot />
    </main>
  );
}

import { base } from "@/lib/base";
import { CAST } from "@/lib/people";
import { TUTORIAL } from "@/lib/scenarios";
import { Face, Mark } from "./brand";
import { Foot } from "./foot";
import { Shows, Tries } from "./guide";

/** Where the demo starts: who to be, then what to try. */
export function FrontDoor() {
  return (
    <main className="door">
      <div>
        <header>
          <Mark size={72} />
          <h1>Kettle &amp; Couch</h1>
          <p>A small therapy practice where everyone shares one assistant.</p>
          <Shows />
        </header>
        <section>
          <h2>Choose who to be</h2>
          <ul className="cast">
            {CAST.map((p) => (
              <li key={p.sub}>
                <a href={`${base}/api/auth/sign-in?person=${p.sub}`}>
                  <Face name={p.name} sub={p.sub} />
                  <span>
                    <strong>{p.name}</strong>
                    {p.title}
                    <small>{p.job}</small>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <div className="titled">
            <h2>Things to try</h2>
            <a href={TUTORIAL}>Follow the tutorial</a>
          </div>
          <Tries />
        </section>
      </div>
      <Foot />
    </main>
  );
}

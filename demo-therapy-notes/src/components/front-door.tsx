import { base } from "@/lib/base";
import { CAST } from "@/lib/people";
import { Face, Mark } from "./brand";
import { Scenarios } from "./guide";

export function FrontDoor() {
  return (
    <main className="door">
      <section>
        <Mark size={72} />
        <h1>Kettle &amp; Couch</h1>
        <p>A small therapy practice where three people share one assistant, and each gets only what their job needs.</p>
        <ul>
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
        <small>Choose who to sign in as. Every person and record here is invented.</small>
      </section>
      <section className="tour">
        <h2>What to try</h2>
        <Scenarios />
      </section>
    </main>
  );
}

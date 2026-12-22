import { DomeLogo } from "@dome-systems/ds-demos/logos";
import { groups, TUTORIALS } from "@/demos";

export default function Page() {
  return (
    <main>
      <header className="hello">
        <h1 className="text-heading-1">Dome example apps</h1>
        <p className="text-body-1">Fifteen small apps, each built around one part of Dome. Play with one, then follow its tutorial to build it.</p>
      </header>
      {groups.map((g) => (
        <section key={g.title}>
          <h2 className="text-heading-3">{g.title}</h2>
          <ul className="cards">
            {g.demos.map((d) => (
              <li key={d.path}>
                {/* Each demo is a separate app, so these are plain links. */}
                <a className="app" href={`/${d.path}`}>
                  <span className="cover" style={{ background: d.color }}>
                    <img src={`/${d.path}.svg`} alt="" width={96} height={96} />
                  </span>
                  <span className="about">
                    <strong className="text-label-1">{d.name}</strong>
                    <span className="text-body-2 quiet">{d.about}</span>
                    <span className="text-body-3 quiet">
                      Shows <b>{d.feature}</b> in Dome
                    </span>
                  </span>
                </a>
                <a className="tutorial text-label-3" href={`${TUTORIALS}/${d.slug}`}>
                  Tutorial: {d.tutorial}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <footer className="text-body-3">
        <p>
          Everyone and everything in these apps is invented. Do not type anything private. <a href="/oidc">How sign-in works</a>
        </p>
        <p className="made">
          Made by Dome Systems
          <DomeLogo size={16} aria-hidden="true" />
          <a href="https://developer.domesystems.ai">Learn to govern your own agents</a>
        </p>
      </footer>
    </main>
  );
}

import { DomeLogo } from "@dome-systems/ds-demos/logos";
import { groups, TUTORIALS } from "@/demos";

export default function Page() {
  return (
    <main className="gallery">
      <header className="hello">
        <p className="made text-label-2">
          <DomeLogo size={20} aria-hidden="true" />
          Dome example apps
        </p>
        <h1>Fifteen apps to play with</h1>
        <p className="text-body-1">Each one is built around one part of Dome. Try asking for something you shouldn&apos;t get, then follow the tutorial to build it yourself.</p>
      </header>
      {groups.map((g) => (
        <section key={g.title}>
          <h2 className="text-heading-3">{g.title}</h2>
          <ul className="cards">
            {g.demos.map((d) => (
              <li key={d.path} style={{ background: d.color }}>
                {/* Each demo is a separate app, so these are plain links. */}
                <a className="app" href={`/${d.path}`}>
                  <span className="name">
                    <img src={`/${d.path}.svg`} alt="" width={56} height={56} />
                    <span>
                      <strong className="text-label-1">{d.name}</strong>
                      <span className="text-body-3">{d.about}</span>
                    </span>
                  </span>
                  <span className="moment">
                    <q className="text-body-2">{d.ask}</q>
                    <span className={`outcome text-label-3 ${d.tone}`}>{d.outcome}</span>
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

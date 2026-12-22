import { demos } from "@/demos";

const TUTORIALS = "https://developer.domesystems.ai/tutorials/examples";

export default function Page() {
  return (
    <main>
      <header>
        <h1 className="text-heading-1">Dome example apps</h1>
        <p className="text-body-1">Small apps that each show one way to keep an agent in check. Try one, then follow its tutorial to build it yourself.</p>
      </header>
      <ul>
        {demos.map((d) => (
          <li key={d.path}>
            {/* Each demo is a separate app, so these are plain links. */}
            <a href={`/${d.path}`}>
              <img src={`/${d.path}.svg`} alt="" width={44} height={44} />
              <h2 className="text-label-1">{d.name}</h2>
              <p className="text-body-2">{d.about}</p>
            </a>
            <a className="tutorial text-label-3" href={`${TUTORIALS}/${d.slug}`}>
              Tutorial: {d.tutorial}
            </a>
          </li>
        ))}
      </ul>
      <footer className="text-body-3">Everyone and everything in these apps is invented. Do not type anything private.</footer>
    </main>
  );
}

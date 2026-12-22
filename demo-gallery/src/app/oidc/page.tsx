import type { Metadata } from "next";
import { demos, TUTORIALS } from "@/demos";

const ISSUER = "https://examples.domesystems.ai/oidc";
const RUN_IT = "https://github.com/dome-systems/examples/tree/main/demo-servers";

export const metadata: Metadata = { title: "Demo sign-in", description: "The mock OpenID Connect provider that the example apps share." };

/** The provider itself lives under this path, such as /oidc/authorize. This page explains it. */
export default function Page() {
  return (
    <main>
      <header>
        <h1 className="text-heading-1">Demo sign-in</h1>
        <p className="text-body-1">
          A mock OpenID Connect (OIDC) provider that the example apps share. You choose who to be from a list of invented people, and there is no password.
        </p>
      </header>

      <section>
        <h2 className="text-heading-3">Try signing in</h2>
        <ul className="rows">
          {demos.filter((d) => d.clientId).map((d) => (
            <li key={d.path}>
              <img src={`/${d.path}.svg`} alt="" width={32} height={32} />
              <span className="text-label-2">{d.name}</span>
              <a className="text-label-3" href={`/${d.path}`} aria-label={`Go to app: ${d.name}`}>
                Go to app
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-heading-3">Connect to it</h2>
        <p className="text-body-2 quiet">Give Dome or your own app the issuer address. It finds the rest from there.</p>
        <dl className="rows text-body-2">
          <div>
            <dt>Issuer</dt>
            <dd><code>{ISSUER}</code></dd>
          </div>
          <div>
            <dt>Settings</dt>
            <dd><a href="/oidc/.well-known/openid-configuration">Discovery document</a></dd>
          </div>
          <div>
            <dt>Signing keys</dt>
            <dd><a href="/oidc/jwks">Key set</a></dd>
          </div>
          <div>
            <dt>Flow</dt>
            <dd>Authorization code with PKCE (S256), and no client secret</dd>
          </div>
          <div>
            <dt>Redirects</dt>
            <dd>These apps, and any port on localhost</dd>
          </div>
        </dl>
      </section>

      <section className="prose text-body-2">
        <h2 className="text-heading-3">Change who can sign in</h2>
        <p className="quiet">
          The admin page is off here, because everyone shares these people. <a href={RUN_IT}>Run your own copy</a>, then open <code>http://localhost:4000</code> and enter your admin key. You can add people, change their groups and roles, and reset them.
        </p>
      </section>

      <section className="prose text-body-2">
        <h2 className="text-heading-3">Before you use it</h2>
        <ul>
          <li>Anyone can sign in as any of these people. Trust it only from a throwaway Dome workspace with invented data.</li>
          <li>
            To use a signed-in person in a Dome rule, follow <a href={`${TUTORIALS}/act-for-each-person`}>Keep data personal with Rules</a>.
          </li>
        </ul>
      </section>

      <footer className="text-body-3">
        <a href="/">All example apps</a>
      </footer>
    </main>
  );
}

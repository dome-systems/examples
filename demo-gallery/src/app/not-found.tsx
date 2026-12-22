import type { Metadata } from "next";
import { demos } from "@/demos";
import { Asked } from "./asked";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main>
      <header>
        <p className="text-label-2">Page not found</p>
        <h1 className="text-heading-1">We asked every agent. None of them has seen this page.</h1>
        <Asked />
      </header>
      <section>
        <h2 className="text-heading-3">Pages that do exist</h2>
        <ul className="marks">
          {demos.map((d) => (
            <li key={d.path}>
              <a href={`/${d.path}`}>
                <img src={`/${d.path}.svg`} alt="" width={32} height={32} />
                <span className="text-label-3">{d.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <footer className="text-body-3">
        <a href="/">All example apps</a>
      </footer>
    </main>
  );
}

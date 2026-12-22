import type { ReactNode } from "react";
import { base } from "./base";
import type { Demo } from "./types";

/** An address this demo does not have. `line` is the demo's own way of saying so. */
export function Lost({ demo, mark, line }: { demo: Demo; mark: ReactNode; line: string }) {
  return (
    <main className="dk-lost">
      <span className="dk-mark" data-size="lg">
        {mark}
      </span>
      <p className="text-label-2">Page not found</p>
      <h1 className="text-heading-1">{line}</h1>
      <a className="dk-connect text-label-2" href={base || "/"}>
        Back to {demo.name}
      </a>
      {/* Only where the demos share one address. */}
      {base && (
        <a className="dk-other text-label-3" href="/">
          All example apps
        </a>
      )}
    </main>
  );
}

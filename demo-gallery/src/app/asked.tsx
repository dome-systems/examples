"use client";

import { useSyncExternalStore } from "react";
import { guess } from "@/guess";

/** The address someone tried, and the app they may have meant. Only the browser knows it. */
export function Asked() {
  const path = useSyncExternalStore(() => () => {}, () => location.pathname, () => "");
  const demo = guess(path);
  return (
    <>
      <p className="text-body-1">
        {path ? <>There is nothing at <code>{path}</code>.</> : "There is nothing at this address."} No rule blocked it, and nobody refused. It just does not exist.
      </p>
      {demo && (
        <a className="guess" href={`/${demo.path}`}>
          <img src={`/${demo.path}.svg`} alt="" width={44} height={44} />
          <span>
            <small className="text-body-3 quiet">Did you mean</small>
            <strong className="text-label-1">{demo.name}</strong>
          </span>
        </a>
      )}
    </>
  );
}

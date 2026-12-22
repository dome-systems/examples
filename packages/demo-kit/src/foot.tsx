import { DomeLogo } from "@dome-systems/ds-demos/logos";

/** Says whose demo this is, quietly, at the bottom of every page. */
export function Foot() {
  return (
    <footer className="dk-foot text-body-3">
      A demo by Dome Systems
      <DomeLogo size={16} aria-hidden="true" />
      <a href="https://developer.domesystems.ai">Learn to govern your own agents</a>
    </footer>
  );
}

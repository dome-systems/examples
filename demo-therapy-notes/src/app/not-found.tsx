import { Mark } from "@/components/brand";
import { base } from "@/lib/base";

export default function NotFound() {
  return (
    <main className="door lost">
      <section>
        <Mark size={72} />
        <strong>Page not found</strong>
        <h1>This page needed some space.</h1>
        <a href={base || "/"}>Back to Kettle &amp; Couch</a>
        {/* Only where the demos share one address. */}
        {base && (
          <a className="other" href="/">
            All example apps
          </a>
        )}
      </section>
    </main>
  );
}

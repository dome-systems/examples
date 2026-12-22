import { base } from "@/lib/base";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-4 px-4 py-10 text-center">
      <p className="text-sm font-medium text-[var(--accent)]">Page not found</p>
      <h1 className="font-[family-name:var(--font-display)] text-4xl leading-tight tracking-tight text-balance md:text-5xl">
        Illegal move. That square is not on the board.
      </h1>
      <a href={base || "/"} className="mt-2 rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white">
        Back to Chess Coach
      </a>
      {/* Only where the demos share one address. A Link would add this app's own path. */}
      {base && (
        // eslint-disable-next-line @next/next/no-html-link-for-pages
        <a href="/" className="text-sm underline underline-offset-4">
          All example apps
        </a>
      )}
    </main>
  );
}

import type { Metadata } from "next";
import "@dome-systems/ds-demos/styles.css";
import "@dome-demos/kit/styles.css";
import "./theme.css";

export const metadata: Metadata = { title: "Second Wind", description: "A running club where the coach only opens your own training log." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

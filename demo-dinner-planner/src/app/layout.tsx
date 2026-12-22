import type { Metadata } from "next";
import "@dome-systems/ds-demos/styles.css";
import "@dome-demos/kit/styles.css";
import "./theme.css";

export const metadata: Metadata = { title: "Overlap", description: "A dinner planner that reads your own calendar, once you connect it." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

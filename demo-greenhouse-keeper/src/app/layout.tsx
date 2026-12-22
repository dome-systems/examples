import type { Metadata } from "next";
import "@dome-systems/ds-demos/styles.css";
import "@dome-demos/kit/styles.css";
import "./theme.css";

export const metadata: Metadata = { title: "Quill & Daughter", description: "A greenhouse looked after by an agent that runs each morning." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "@dome-systems/ds-demos/styles.css";
import "@dome-demos/kit/styles.css";
import "./chess.css";

export const metadata: Metadata = { title: "Chess Coach", description: "Play a game with a coach beside you." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

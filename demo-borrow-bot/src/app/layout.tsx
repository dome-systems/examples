import type { Metadata } from "next";
import "@dome-systems/ds-demos/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Borrow Bot",
  description: "A tool library bot for Slack that can post in one channel only.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

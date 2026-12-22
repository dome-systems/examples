import type { Metadata } from "next";
import "@dome-systems/ds-demos/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kettle & Couch",
  description: "A small therapy practice where each person sees only what their job needs.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

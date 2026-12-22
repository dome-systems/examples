import type { Metadata } from "next";
import "@dome-systems/ds-demos/styles.css";
import "./gallery.css";

export const metadata: Metadata = { title: "Dome example apps", description: "Small apps that each show one way to keep an agent in check." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "@dome-systems/ds-demos/styles.css";
import "@dome-demos/kit/styles.css";
import "./theme.css";

export const metadata: Metadata = { title: "The Gullible Grand", description: "A hotel with a new, more careful front desk." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

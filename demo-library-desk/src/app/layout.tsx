import type { Metadata } from "next";
import "@dome-systems/ds-demos/styles.css";
import "@dome-demos/kit/styles.css";
import "./theme.css";

export const metadata: Metadata = { title: "Dog-Ear Library", description: "A library desk where what the assistant may do depends on who is asking." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

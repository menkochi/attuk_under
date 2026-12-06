import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  // Pages can set their own title, e.g. "For schools" → "For schools | Ask the Therapist"
  title: { default: "Ask the Therapist", template: "%s | Ask the Therapist" },
  description: "Children's speech and language therapy in Greenwich and Bexley, London."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

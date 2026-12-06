import "./globals.css";

export const metadata = {
  title: "Ask the Therapist",
  description: "Children's speech and language therapy in Greenwich and Bexley, London."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

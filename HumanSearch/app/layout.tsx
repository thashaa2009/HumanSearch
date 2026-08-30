import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HumanSearch — Find the right person",
  description: "Discover verified people with the skills, experience and availability you need.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
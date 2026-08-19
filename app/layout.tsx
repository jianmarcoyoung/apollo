import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Apollo · Mission Log",
  description: "A mission log for the Apollo program, built with Next.js.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

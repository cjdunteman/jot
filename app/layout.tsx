import type { Metadata } from "next";
import "../styles/globals.css";
import "../components/TipTap.css";

export const metadata: Metadata = {
  title: "Jot",
  description: "Simple in-browser markdown editor",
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

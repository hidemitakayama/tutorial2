import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NexusUI Dashboard",
  description: "Dashboard built with Next.js App Router",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased">{children}</body>
    </html>
  );
}

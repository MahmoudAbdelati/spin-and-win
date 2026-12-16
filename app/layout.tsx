import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";

// Two Google fonts, downloaded at build time and served from our own domain (no tracking).
const fredoka = Fredoka({ variable: "--font-fredoka", subsets: ["latin"] });
const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bowlful Spin & Win (demo campaign)",
  description:
    "Spin the Bowlful wheel for a chance to win a treat for your pet. A free demo campaign: Bowlful is an invented brand and there are no real prizes.",
};

export const viewport: Viewport = {
  themeColor: "#e8442e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${fredoka.variable} ${nunito.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}

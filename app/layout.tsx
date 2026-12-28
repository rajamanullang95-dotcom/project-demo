import type { Metadata } from "next";
import { Cinzel, Inter } from "next/font/google";
import "./globals.css";
import { BRAND, TAGLINE } from "@/lib/site";

const display = Cinzel({ subsets: ["latin"], variable: "--font-display", weight: ["500", "700", "900"] });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: `${BRAND} | ${TAGLINE}`,
  description:
    "Sekolah Mobile Legends dengan tutorial Minsitthar dan Silvanna untuk mencetak pemain Top Global Papua.",
  icons: { icon: "/assets/crest.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}

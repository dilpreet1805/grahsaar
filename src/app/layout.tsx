import type { Metadata } from "next";
import { Mukta, Noto_Serif } from "next/font/google";
import "./globals.css";

const mukta = Mukta({
  subsets: ["latin","devanagari"],
  weight: ["400","500","700"],
  variable: "--font-mukta",
});

const notoSerif = Noto_Serif({
  subsets: ["latin"],
  weight: ["400","700"],
  variable: "--fonto-nato-serif",
});

export const metadata: Metadata = {
  title: "Grahsaar",
  description: "Vedic astrology readings with clear remedies",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${mukta.variable} ${notoSerif.variable}`}>
      <body className="bg-ivory text-brand-ink font-sans antialiased">{children}</body>
    </html>
  );
}
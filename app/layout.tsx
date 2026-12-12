import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const bricolage = localFont({
  src: "./fonts/bricolage-latin.woff2",
  weight: "400 800",
  style: "normal",
  variable: "--font-bricolage",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "400 800",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/ibm-plex-mono-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sinduadi Circular Intelligence — Pitch Deck",
  description:
    "Platform terpadu pengelolaan sampah dan ekonomi sirkular Kalurahan Sinduadi dari hulu hingga hilir.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      className={`${bricolage.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-forest-deep text-ink antialiased">{children}</body>
    </html>
  );
}

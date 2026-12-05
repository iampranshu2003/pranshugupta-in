import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Caveat,
  Figtree,
  JetBrains_Mono,
  Literata,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});
const sans = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const serif = Literata({ subsets: ["latin"], variable: "--font-literata" });
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});
const hand = Caveat({ subsets: ["latin"], variable: "--font-caveat" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.pranshugupta.in"),
  title: "Pranshu Gupta — Android & System-App Developer",
  description:
    "Android & Multiplatform developer (Kotlin, Jetpack Compose, KMP). SDE 1 at Primebook, Delhi. Projects, video resume, writing, and live lab notebook.",
  openGraph: {
    title: "Pranshu Gupta",
    description:
      "Android & system-app developer at Primebook. Portfolio, writing, and live lab notebook.",
    url: "https://www.pranshugupta.in",
    siteName: "Pranshu Gupta",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pranshu Gupta",
    description:
      "Android & system-app developer at Primebook. Portfolio, writing, and live lab notebook.",
  },
  alternates: {
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${serif.variable} ${mono.variable} ${hand.variable}`}
    >
      <body className="bg-surface font-sans text-ink antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}

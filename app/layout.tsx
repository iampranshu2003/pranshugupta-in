import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Caveat,
  Figtree,
  JetBrains_Mono,
  Literata,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ScrollProgress } from "@/components/scroll-progress";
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

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`;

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
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${serif.variable} ${mono.variable} ${hand.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="bg-surface font-sans text-ink antialiased">
        <ScrollProgress />
        {children}
        <Analytics />
      </body>
    </html>
  );
}

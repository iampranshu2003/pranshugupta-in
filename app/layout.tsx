import type { Metadata } from "next";
import { Figtree, Literata } from "next/font/google";
import "./globals.css";

const sans = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const serif = Literata({ subsets: ["latin"], variable: "--font-literata" });

export const metadata: Metadata = {
  title: "Pranshu Gupta",
  description:
    "Android & Multiplatform developer (Kotlin, Jetpack Compose, KMP). SDE 1 at Primebook, Delhi. Projects, writing, and what I'm working on right now.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="bg-surface font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}

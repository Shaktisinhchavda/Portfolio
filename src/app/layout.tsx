import type { Metadata, Viewport } from "next";
import { Archivo, Doto, JetBrains_Mono, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import CommandPalette from "@/components/CommandPalette";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const jet = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jet", display: "swap" });
const jp = Noto_Sans_JP({ weight: ["900"], subsets: ["latin"], preload: false, variable: "--font-jp", display: "swap" });
const doto = Doto({ subsets: ["latin"], axes: ["ROND"], variable: "--font-doto", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.shaktisinh.engineer"),
  title: "Shaktisinh Chavda | AI Product Engineer",
  description:
    "AI product engineer at SaarthiOS. Voice agents, agentic enterprise software and RL-tuned language models.",
  keywords: [
    "Shaktisinh Chavda",
    "AI Engineer",
    "AI Product Engineer",
    "Voice AI",
    "LLM Agents",
    "GRPO",
    "Reinforcement Learning",
    "LLM Fine-Tuning",
    "AI Evaluation",
  ],
  authors: [{ name: "Shaktisinh Chavda" }],
  openGraph: {
    title: "Shaktisinh Chavda | AI Product Engineer",
    description: "I build AI that listens, acts, and gets measured.",
    type: "website",
    url: "https://www.shaktisinh.engineer",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#08070b",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${jet.variable} ${doto.variable} ${jp.variable}`}>
      <body className="ink overflow-hidden">
        <CommandPalette />
        {children}
      </body>
    </html>
  );
}

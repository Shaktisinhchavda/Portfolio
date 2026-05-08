import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThemeProvider from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Shaktisinh Chavda | AI/ML Engineer & Full Stack AI Developer",
  description:
    "Portfolio of Shaktisinh Chavda — AI/ML Engineer specializing in LLM fine-tuning (SFT, LoRA, GRPO), Reinforcement Learning, RAG, multi-agent systems, and production ML pipelines. Building cutting-edge AI solutions.",
  keywords: [
    "AI Engineer",
    "ML Engineer",
    "Machine Learning",
    "LLM Fine-Tuning",
    "Reinforcement Learning",
    "RAG",
    "Multi-Agent Systems",
    "Full Stack AI Developer",
    "NLP",
    "Deep Learning",
    "Portfolio",
    "Shaktisinh Chavda",
  ],
  authors: [{ name: "Shaktisinh Chavda" }],
  openGraph: {
    title: "Shaktisinh Chavda | AI/ML Engineer & Full Stack AI Developer",
    description:
      "AI/ML Engineer building production-grade LLM systems, RL agents, and multi-agent architectures.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        {/* Prevent flash of wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'light') {
                    document.documentElement.classList.remove('dark');
                  } else {
                    document.documentElement.classList.add('dark');
                  }
                } catch(e) {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased overflow-x-hidden`}
      >
        <ThemeProvider>
          <div className="flex flex-col min-h-screen overflow-hidden">
            <Navbar />
            <main className="flex-grow w-full overflow-hidden">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

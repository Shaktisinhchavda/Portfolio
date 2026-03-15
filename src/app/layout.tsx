import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Shaktisinh Chavda | AI Engineer & ML Researcher",
  description:
    "Portfolio of Shaktisinh Chavda — AI Engineer specializing in NLP, Machine Learning Research, and Agentic AI. Building cutting-edge AI systems and research tools.",
  keywords: [
    "AI Engineer",
    "Machine Learning",
    "NLP",
    "Deep Learning",
    "Agentic AI",
    "Portfolio",
    "Shaktisinh Chavda",
  ],
  authors: [{ name: "Shaktisinh Chavda" }],
  openGraph: {
    title: "Shaktisinh Chavda | AI Engineer & ML Researcher",
    description:
      "AI Engineer building cutting-edge NLP & ML research projects.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased overflow-x-hidden`}
      >
        <div className="flex flex-col min-h-screen overflow-hidden">
          <Navbar />
          <main className="flex-grow w-full overflow-hidden">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

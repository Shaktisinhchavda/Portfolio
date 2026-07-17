"use client";

import { motion } from "framer-motion";
import { HiArrowDown } from "react-icons/hi";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-grid"
    >
      {/* Soft Ambient Glow Orbs */}
      <div className="absolute top-[10%] left-[10%] w-[600px] h-[600px] bg-gradient-to-br from-[var(--color-accent-lavender)]/20 to-transparent rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-gradient-to-tl from-[var(--color-accent-champagne)]/30 to-transparent rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[800px] h-[400px] bg-[var(--color-accent-rose)]/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Floating abstract geometric shapes for elegance */}
      <div className="absolute top-[20%] right-[15%] w-16 h-16 rounded-3xl bg-[var(--color-accent-lavender)]/20 rotate-12 backdrop-blur-md animate-float pointer-events-none" />
      <div className="absolute bottom-[30%] left-[20%] w-24 h-24 rounded-full bg-[var(--color-accent-champagne)]/30 backdrop-blur-md animate-float delay-700 pointer-events-none" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-12 text-center">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 mb-10 rounded-full border border-[var(--color-glass-border)] bg-white/40 shadow-sm backdrop-blur-md text-sm text-[var(--color-text-main)] font-medium"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-glow" />
          Available for new opportunities
        </motion.div>

        {/* Hero Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="font-[family-name:var(--font-heading)] text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[1.1] font-bold tracking-tight mb-6"
        >
          <span className="text-[var(--color-text-main)]">Shaktisinh</span>{" "}
          <span className="gradient-text">Chavda</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-lg sm:text-xl md:text-[1.35rem] text-[var(--color-text-muted)] mb-3 font-medium tracking-wide text-center"
        >
          AI Engineer  •  LLM Fine-Tuning  •  AI Agents &amp; Evaluation
        </motion.p>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="text-base sm:text-lg lg:text-xl text-[var(--color-text-muted)] max-w-2xl mx-auto mb-12 font-light leading-relaxed"
        >
          Building and evaluating intelligent systems that learn, reason, and act.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex flex-wrap items-center justify-center gap-5"
        >
          <motion.a
            href="#projects"
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[var(--color-accent-plum)] to-[var(--color-accent-rose)] text-white font-medium hover:shadow-xl hover:shadow-[var(--color-accent-plum)]/20 transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            View Projects
          </motion.a>
          <motion.a
            href="#contact"
            className="px-8 py-3.5 rounded-full border border-gray-200 text-[var(--color-text-main)] font-medium bg-white/50 backdrop-blur-sm hover:bg-white hover:border-gray-300 hover:shadow-sm transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Me
          </motion.a>
        </motion.div>

        {/* Social icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex items-center justify-center gap-5 mt-14"
        >
          <a
            href="https://github.com/Shaktisinhchavda"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3.5 rounded-full border border-gray-200 bg-white/50 text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] hover:bg-white hover:border-gray-300 hover:shadow-sm transition-all duration-300"
          >
            <FaGithub size={22} />
          </a>
          <a
            href="https://www.linkedin.com/in/connectshaktisinh/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3.5 rounded-full border border-gray-200 bg-white/50 text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] hover:bg-white hover:border-gray-300 hover:shadow-sm transition-all duration-300"
          >
            <FaLinkedin size={22} />
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, ease: "easeInOut", repeat: Infinity }}
      >
        <a href="#about" className="text-[var(--color-text-muted)] hover:text-[var(--color-accent-plum)] transition-colors opacity-70 hover:opacity-100">
          <HiArrowDown size={28} />
        </a>
      </motion.div>
    </section>
  );
}

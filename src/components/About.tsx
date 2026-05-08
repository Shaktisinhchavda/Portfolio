"use client";

import { motion } from "framer-motion";
import { HiSparkles, HiBeaker, HiServer, HiAcademicCap } from "react-icons/hi";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="pt-12 sm:pt-16 pb-24 sm:pb-32 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-[var(--color-accent-lavender)]/15 to-[var(--color-accent-rose)]/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 sm:px-12 lg:px-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-10"
          >
            {/* Header Area */}
            <div className="space-y-4">
              <span className="text-[var(--color-accent-plum)] uppercase tracking-widest text-sm font-bold">
                About
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--color-text-main)] leading-tight">
                Building Intelligent Systems with Purpose
              </h2>
            </div>
            
            {/* Intro Paragraph — matches resume summary */}
            <p className="text-lg sm:text-xl text-[var(--color-text-muted)] font-light leading-relaxed">
              AI/ML Engineer with hands-on experience in <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent-plum)] to-[var(--color-accent-rose)] font-semibold">LLM fine-tuning (SFT, LoRA, QLoRA, GRPO)</span>, Reinforcement Learning, <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent-rose)] to-[var(--color-accent-lavender)] font-semibold">Retrieval-Augmented Generation (RAG)</span>, and multi-agent system design. Skilled in building end-to-end ML pipelines — from model training and optimization to <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent-lavender)] to-[var(--color-accent-plum)] font-semibold">production deployment</span> using FastAPI, Docker, and REST APIs.
            </p>
            
            {/* Highlight Grid */}
            <div className="space-y-5 pt-4">
              {[
                { icon: <HiSparkles />, text: "LLM Fine-Tuning & Reinforcement Learning" },
                { icon: <HiBeaker />, text: "RAG & Multi-Agent System Design" },
                { icon: <HiServer />, text: "Production ML Pipelines & Deployment" },
                { icon: <HiAcademicCap />, text: "B.Tech AI/ML — LDCE, CGPA: 8.3/10" },
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + (idx * 0.1) }}
                  className="flex items-center gap-4 group cursor-default"
                >
                  <div className="w-10 h-10 rounded-lg bg-white border border-[var(--color-glass-border)] flex items-center justify-center text-[var(--color-accent-plum)] shadow-sm group-hover:scale-110 group-hover:border-[var(--color-accent-plum)]/30 group-hover:shadow-md transition-all duration-300">
                    {item.icon}
                  </div>
                  <span className="text-[var(--color-text-muted)] text-lg group-hover:text-[var(--color-text-main)] transition-colors duration-300 font-medium">
                    {item.text}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Key Metrics from resume */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { metric: "100%", label: "BrowserGym Accuracy" },
                { metric: "20%", label: "Latency Reduction" },
                { metric: "15%", label: "Cross-Domain Gain" },
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 + (idx * 0.1) }}
                  className="text-center p-4 rounded-xl bg-white/60 border border-gray-100 hover:border-[var(--color-accent-lavender)]/40 hover:shadow-sm transition-all duration-300"
                >
                  <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent-plum)] to-[var(--color-accent-rose)]">
                    {stat.metric}
                  </div>
                  <div className="text-xs text-[var(--color-text-muted)] font-medium mt-1">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Visual Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative lg:h-[500px] flex items-center justify-center"
          >
            {/* Abstract Decorative Layers */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-accent-lavender)]/20 to-[var(--color-accent-champagne)]/20 rounded-2xl md:rounded-[3rem] transform rotate-3 scale-105 blur-sm" />
            <div className="absolute inset-0 bg-gradient-to-bl from-[var(--color-accent-rose)]/15 to-[var(--color-accent-plum)]/15 rounded-2xl md:rounded-[3rem] transform -rotate-3 scale-105 blur-sm" />
            
            {/* Main Profile Visual Card */}
            <div className="glass-card relative w-full max-w-sm rounded-[2rem] p-8 aspect-[4/5] flex flex-col justify-between overflow-hidden group hover:border-[var(--color-accent-lavender)]/50 transition-colors duration-500 bg-white/60">
              
              {/* Internal abstract shapes */}
              <div className="absolute -top-20 -right-20 w-48 h-48 bg-[var(--color-accent-rose)]/20 rounded-full blur-3xl group-hover:bg-[var(--color-accent-rose)]/30 transition-colors duration-500" />
              <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-[var(--color-accent-lavender)]/20 rounded-full blur-3xl group-hover:bg-[var(--color-accent-lavender)]/30 transition-colors duration-500" />

              {/* Top: Badge + Role */}
              <div className="relative z-10 flex justify-between items-start">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--color-accent-lavender)] to-[var(--color-accent-rose)] flex items-center justify-center text-white font-bold text-xl shadow-md shadow-[var(--color-accent-lavender)]/20">
                  SC
                </div>
                <div className="px-3 py-1 rounded-full bg-white/60 border border-gray-200 text-xs font-semibold text-[var(--color-text-muted)] backdrop-blur-md shadow-sm">
                  AI/ML Engineer
                </div>
              </div>

              {/* Center: Anime Figure */}
              <div className="relative z-10 flex-1 flex items-center justify-center py-2">
                <div className="relative w-48 h-48 sm:w-56 sm:h-56 group-hover:scale-105 transition-transform duration-500">
                  <Image
                    src="/zoro.png"
                    alt="Anime avatar"
                    fill
                    className="object-contain rounded-2xl about-anime-image"
                    priority
                  />
                </div>
              </div>

              {/* Bottom: Info */}
              <div className="relative z-10 space-y-1">
                <h3 className="text-xl font-bold text-[var(--color-text-main)]">Shaktisinh Chavda</h3>
                <p className="text-[var(--color-text-muted)] font-medium text-sm">
                  B.Tech, AI & Machine Learning
                </p>
                <p className="text-[var(--color-text-muted)] text-xs">
                  LD College of Engineering · Ahmedabad
                </p>
                <div className="pt-3 flex gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-accent-lavender)] animate-pulse" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-accent-rose)] animate-pulse delay-75" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-accent-champagne)] animate-pulse delay-150" />
                </div>
              </div>
              
              {/* Overlay Grid Pattern */}
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMCwwLDAsMC4wMikiLz48L3N2Zz4=')] opacity-50 pointer-events-none mix-blend-multiply" />
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}

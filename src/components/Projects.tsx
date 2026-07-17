"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Browser Control Agent with RL",
    subtitle: "Autonomous Web Navigation via Reinforcement Learning",
    description:
      "Fine-tuned Qwen2.5-0.5B for web navigation using SFT followed by GRPO, raising accuracy from a 25% zero-shot baseline to 100% on the project's BrowserGym test suite. Built the Docker training setup and custom reward functions to run on a single 4 GB VRAM GPU.",
    tech: ["PyTorch", "HuggingFace TRL", "LoRA", "GRPO", "BrowserGym", "Docker"],
    github: "https://github.com/Shaktisinhchavda/browser-agent-rl",
    color: "var(--color-accent-plum)",
  },
  {
    title: "WebMorph AI",
    subtitle: "AI-Powered Visual Web Editor",
    description:
      "Built a visual web editor that turns plain-English UI requests into live page updates using Gemini Flash or local models through Ollama. Created a CSS patching system that changes only the requested styles without breaking the page layout or interactive elements.",
    tech: ["Next.js", "FastAPI", "Playwright", "Gemini API", "Ollama", "TypeScript"],
    github: "https://github.com/Shaktisinhchavda/webmorph",
    color: "var(--color-accent-lavender)",
  },
  {
    title: "VizDataAI",
    subtitle: "Natural Language Data Analytics Platform",
    description:
      "Built a multi-agent analytics tool that takes a plain-English question and handles data queries, transformations, and chart generation. Added local model support through Ollama so sensitive data can be analyzed offline.",
    tech: ["FastAPI", "LangChain", "Multi-Agent Systems", "Pandas", "Matplotlib"],
    github: "https://github.com/Shaktisinhchavda/VizDataAI",
    color: "var(--color-accent-rose)",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="pt-12 sm:pt-16 pb-24 sm:pb-32 relative bg-[var(--color-light-surf)]">
      <div className="max-w-6xl mx-auto px-6 sm:px-12 lg:px-16">
        <SectionHeading
          title="Featured Projects"
          subtitle="A selection of AI & ML projects I've built"
        />

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card p-6 sm:p-8 group relative overflow-hidden bg-white/70 hover:bg-white transition-colors duration-500 shadow-sm hover:shadow-md"
            >
              {/* Soft Glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none mix-blend-multiply"
                style={{
                  background: `radial-gradient(circle at 100% 0%, ${project.color}15, transparent 60%)`,
                }}
              />

              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3
                      className="text-xl sm:text-2xl font-bold text-[var(--color-text-main)] mb-1 font-[family-name:var(--font-heading)] group-hover:text-[var(--color-accent-plum)] transition-colors duration-300"
                    >
                      {project.title}
                    </h3>
                    <p className="text-sm font-medium" style={{ color: project.color }}>
                      {project.subtitle}
                    </p>
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-full border border-gray-200 bg-white/50 text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] hover:bg-white hover:border-gray-300 hover:shadow-sm transition-all duration-300"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <FaGithub size={20} />
                  </a>
                </div>

                {/* Description */}
                <p className="text-[var(--color-text-muted)] mb-6 leading-relaxed text-sm sm:text-base">
                  {project.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1.5 text-xs font-semibold rounded-full bg-white border border-gray-100 text-[var(--color-text-muted)] shadow-sm group-hover:border-[var(--color-accent-lavender)]/30 transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 hover:gap-3"
                  style={{ color: project.color }}
                >
                  View on GitHub <FaExternalLinkAlt size={12} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

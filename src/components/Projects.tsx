"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Browser Control Agent with RL",
    subtitle: "Autonomous Web Navigation via Reinforcement Learning",
    description:
      "Fine-tuned Qwen2.5-0.5B for autonomous web navigation using a two-phase pipeline (SFT warm-up → GRPO), achieving 100% task accuracy on BrowserGym benchmarks — 4× improvement over zero-shot baseline. Dockerized end-to-end RL training pipeline with custom reward shaping, optimized for a single 4 GB VRAM GPU.",
    tech: ["PyTorch", "HuggingFace TRL", "LoRA", "GRPO", "BrowserGym", "Docker"],
    github: "https://github.com/Shaktisinhchavda/browser-agent-rl",
    color: "var(--color-accent-plum)",
  },
  {
    title: "WebMorph AI",
    subtitle: "AI-Powered Visual Web Editor",
    description:
      "Production-ready AI web editor that translates natural language instructions into real-time UI modifications using Gemini Flash and local LLMs, processing 50+ concurrent edit sessions. Features a non-destructive JSON style-patching engine with intelligent element bubbling, preserving complex DOM structures.",
    tech: ["Next.js", "FastAPI", "Playwright", "Gemini API", "Ollama", "TypeScript"],
    github: "https://github.com/Shaktisinhchavda/webmorph",
    color: "var(--color-accent-lavender)",
  },
  {
    title: "VizDataAI",
    subtitle: "Natural Language Data Analytics Platform",
    description:
      "AI-powered data analytics platform enabling natural language querying, manipulation, and visualization via a multi-agent LangChain architecture — 40% faster than single-agent baseline. Integrated local LLM inference (Ollama) for fully offline, privacy-preserving enterprise data analysis with automated chart generation.",
    tech: ["FastAPI", "LangChain", "Multi-Agent Systems", "Pandas", "Matplotlib"],
    github: "https://github.com/Shaktisinhchavda/VizDataAI",
    color: "var(--color-accent-rose)",
  },
  {
    title: "Deepfake Detection Research",
    subtitle: "Cross-Domain Manipulated Media Detection",
    description:
      "Deep learning framework for manipulated media detection using domain-adversarial training, improving cross-domain accuracy by 15% on unseen data distributions. Curated 10,000+ sample dataset spanning FaceSwap, Face2Face, and NeuralTextures generation techniques for robust evaluation.",
    tech: ["TensorFlow", "GANs", "Domain-Adversarial Networks", "OpenCV"],
    github: "https://github.com/Shaktisinhchavda/DFD-Research",
    color: "var(--color-accent-champagne)",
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

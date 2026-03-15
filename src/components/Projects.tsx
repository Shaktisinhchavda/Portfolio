"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "VizDataAI",
    subtitle: "AI-powered Data Visualization Assistant",
    description:
      "A smart tool that takes raw data as input and automatically generates visual insights using AI-driven analysis and chart recommendations.",
    tech: ["Python", "Data Science", "NLP", "Chart Libraries"],
    github: "https://github.com/Shaktisinhchavda/VizDataAI",
    color: "var(--color-accent-lavender)",
  },
  {
    title: "Deepfake Detection Research",
    subtitle: "Cross-Domain Manipulated Media Detection",
    description:
      "Research-oriented deep learning setup for manipulated media detection with strong cross-domain behavior. Domain-adversarial training for stronger generalization.",
    tech: ["TensorFlow", "ResNet50", "Domain Adaptation", "Computer Vision"],
    github: "https://github.com/Shaktisinhchavda/DFD-Research",
    color: "var(--color-accent-plum)",
  },
  {
    title: "AI Research Blog Generator",
    subtitle: "Automated Research Article Generation",
    description:
      "Generates tailored research blog articles using AI models on any given topic, complete with citations, sections, and coherent structure.",
    tech: ["NLP", "LLMs", "Prompt Engineering"],
    github: "https://github.com/Shaktisinhchavda/ai-research-blog-generator",
    color: "var(--color-accent-rose)",
  },
  {
    title: "MathGPT",
    subtitle: "AI for Solving & Explaining Math Concepts",
    description:
      "Interactive AI assistant that solves math problems with step-by-step explanations, making complex concepts accessible and intuitive.",
    tech: ["Python", "NLP", "LLM Integration"],
    github: "https://github.com/Shaktisinhchavda/MathGPT",
    color: "var(--color-accent-champagne)",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32 relative bg-[var(--color-light-surf)]">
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

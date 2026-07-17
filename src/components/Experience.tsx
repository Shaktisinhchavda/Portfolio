"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { HiBriefcase } from "react-icons/hi";

const experiences = [
  {
    role: "AI Research Intern",
    company: "Ambiguity Labs",
    location: "Remote",
    period: "June 2026 – Present",
    description: [
      "Create and submit benchmark tasks used to test AI systems, with clear instructions and measurable pass/fail criteria.",
      "Review tasks from other contributors to identify unclear requirements, incorrect results, inconsistent difficulty, and evaluation gaps.",
    ],
    tech: ["AI Evaluation", "Benchmarking", "Task Design", "Quality Review"],
  },
  {
    role: "AI Engineer Intern",
    company: "Unada Pvt. Ltd.",
    location: "Ahmedabad",
    period: "March 2026 – April 2026",
    description: [
      "Improved AI-generated construction progress reports through context engineering and replaced hardcoded report parameters with configurable settings.",
      "Created image and video assets for client work using prompt engineering across multiple generative AI tools.",
    ],
    tech: ["Context Engineering", "Prompt Engineering", "Generative AI", "Configuration Design"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="pt-12 sm:pt-16 pb-24 sm:pb-32 relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-accent-champagne)]/10 to-transparent pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6 sm:px-12 lg:px-16">
        <SectionHeading
          title="Experience"
          subtitle="Professional journey in AI & Machine Learning"
        />

        {/* Timeline */}
        <div className="relative mt-12">
          {/* Timeline line */}
          <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[var(--color-accent-lavender)] via-[var(--color-accent-rose)] to-transparent" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="relative pl-16 sm:pl-20 pb-12 last:pb-0"
            >
              {/* Timeline dot */}
              <div className="absolute left-[20px] sm:left-[28px] top-1.5 w-4 h-4 rounded-full bg-gradient-to-br from-[var(--color-accent-lavender)] to-[var(--color-accent-rose)] border-4 border-white shadow-sm" />

              {/* Card */}
              <div className="glass-card p-6 sm:p-8 group hover:border-[var(--color-accent-lavender)]/40 transition-all duration-300 bg-white/70 shadow-sm hover:shadow-md">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-[var(--color-text-main)] font-[family-name:var(--font-heading)]">
                      {exp.role}
                    </h3>
                    <div className="inline-flex items-center gap-2 text-[var(--color-accent-plum)] text-lg font-semibold mt-1">
                      <HiBriefcase size={18} />
                      {exp.company}
                    </div>
                    <p className="text-sm text-[var(--color-text-muted)] mt-1">
                      {exp.location}
                    </p>
                  </div>
                  <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[var(--color-accent-lavender)]/15 text-[var(--color-accent-plum)] border border-[var(--color-accent-lavender)]/30">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-3 mb-6">
                  {exp.description.map((point, j) => (
                    <li key={j} className="text-[var(--color-text-muted)] text-sm flex items-start gap-3 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent-rose)] mt-2 flex-shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1.5 text-xs font-semibold rounded-full bg-white border border-gray-200 text-[var(--color-text-muted)] shadow-sm group-hover:border-[var(--color-accent-lavender)]/30 transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

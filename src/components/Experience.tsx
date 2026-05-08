"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { HiBriefcase, HiExternalLink } from "react-icons/hi";

const experiences = [
  {
    role: "AI/ML Engineer Intern",
    company: "Unada Pvt. Ltd.",
    companyUrl: "https://unada.io/",
    location: "Ahmedabad",
    period: "March 2026 – April 2026",
    description: [
      "Optimized ML inference pipeline using model quantization and batch processing, reducing API response latency by 20% and improving throughput for 10K+ daily prediction requests.",
      "Deployed real-time model monitoring dashboard (Python, FastAPI) with automated prediction drift detection, reducing production bug identification time by 35%.",
      "Shipped 3 ML-driven features to production within a 4-week sprint cycle, collaborating with cross-functional engineering and product teams using Agile methodology.",
    ],
    tech: ["Python", "FastAPI", "Model Quantization", "ML Pipelines", "Agile"],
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
                    <a
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[var(--color-accent-plum)] hover:text-[var(--color-accent-rose)] transition-colors text-lg font-semibold mt-1"
                    >
                      <HiBriefcase size={18} />
                      {exp.company}
                      <HiExternalLink size={14} />
                    </a>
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

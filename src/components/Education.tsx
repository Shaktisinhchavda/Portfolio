"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { HiAcademicCap } from "react-icons/hi";

export default function Education() {
  return (
    <section id="education" className="pt-12 sm:pt-16 pb-24 sm:pb-32 relative bg-[var(--color-light-surf)]">
      <div className="max-w-4xl mx-auto px-6 sm:px-12 lg:px-16">
        <SectionHeading
          title="Education"
          subtitle="Academic foundation in AI & Machine Learning"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-6 sm:p-8 bg-white/70 shadow-sm hover:shadow-md transition-all duration-300 group hover:border-[var(--color-accent-lavender)]/40"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--color-accent-lavender)] to-[var(--color-accent-rose)] flex items-center justify-center text-white shadow-md shadow-[var(--color-accent-lavender)]/20 flex-shrink-0">
                <HiAcademicCap size={28} />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-text-main)] font-[family-name:var(--font-heading)]">
                  B.Tech, Artificial Intelligence &amp; Machine Learning
                </h3>
                <p className="text-[var(--color-accent-plum)] font-semibold text-lg mt-1">
                  L.D. College of Engineering, Ahmedabad
                </p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[var(--color-accent-lavender)]/15 text-[var(--color-accent-plum)] border border-[var(--color-accent-lavender)]/30">
                July 2023 – July 2027
              </span>
              <span className="px-3 py-1 text-xs font-bold rounded-full bg-gradient-to-r from-[var(--color-accent-plum)] to-[var(--color-accent-rose)] text-white shadow-sm">
                CGPA: 8.3/10
              </span>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-[var(--color-text-muted)] mb-3 uppercase tracking-wider">
              Relevant Coursework
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "Deep Learning",
                "Natural Language Processing (NLP)",
                "Computer Vision",
                "Reinforcement Learning",
                "Data Structures & Algorithms",
                "Database Management Systems",
              ].map((course) => (
                <span
                  key={course}
                  className="px-3 py-1.5 text-xs font-semibold rounded-full bg-white border border-gray-100 text-[var(--color-text-muted)] shadow-sm group-hover:border-[var(--color-accent-lavender)]/30 transition-colors"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

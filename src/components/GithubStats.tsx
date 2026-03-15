"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const GITHUB_USERNAME = "Shaktisinhchavda";

export default function GithubStats() {
  return (
    <section id="github" className="py-24 sm:py-32 relative bg-[var(--color-light-surf)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="GitHub Activity"
          subtitle="My open-source contributions and coding activity"
        />

        <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
          {/* GitHub Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card p-4 flex items-center justify-center group hover:border-[var(--color-accent-lavender)]/30 transition-all duration-300 bg-white/70 shadow-sm hover:shadow-md"
          >
            <img
              src={`https://github-readme-stats.vercel.app/api?username=${GITHUB_USERNAME}&show_icons=true&theme=transparent&hide_border=true&title_color=7d6b8f&icon_color=a89fbf&text_color=5e5e5e&bg_color=00000000`}
              alt="GitHub Stats"
              className="w-full max-w-md"
              loading="lazy"
            />
          </motion.div>

          {/* Top Languages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card p-4 flex items-center justify-center group hover:border-[var(--color-accent-plum)]/30 transition-all duration-300 bg-white/70 shadow-sm hover:shadow-md"
          >
            <img
              src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${GITHUB_USERNAME}&layout=compact&theme=transparent&hide_border=true&title_color=7d6b8f&text_color=5e5e5e&bg_color=00000000`}
              alt="Top Languages"
              className="w-full max-w-md"
              loading="lazy"
            />
          </motion.div>

          {/* Streak Stats - full width */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-card p-4 sm:col-span-2 flex items-center justify-center group hover:border-[var(--color-accent-rose)]/30 transition-all duration-300 bg-white/70 shadow-sm hover:shadow-md"
          >
            <img
              src={`https://github-readme-streak-stats.herokuapp.com/?user=${GITHUB_USERNAME}&theme=transparent&hide_border=true&ring=a89fbf&fire=7d6b8f&currStreakLabel=d6aebb&sideLabels=5e5e5e&dates=2c2c2c&currStreakNum=2c2c2c&sideNums=2c2c2c&background=00000000`}
              alt="GitHub Streak"
              className="w-full max-w-2xl"
              loading="lazy"
            />
          </motion.div>
        </div>

        {/* GitHub profile link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10"
        >
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[var(--color-text-muted)] hover:text-[var(--color-accent-plum)] transition-colors text-sm font-semibold"
          >
            View full GitHub profile →
          </a>
        </motion.div>
      </div>
    </section>
  );
}

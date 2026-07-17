"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { HiStar, HiLightningBolt, HiChip } from "react-icons/hi";

const achievements = [
  {
    icon: <HiLightningBolt size={24} />,
    title: "100% BrowserGym Benchmark",
    description:
      "Improved Qwen2.5-0.5B from a 25% zero-shot baseline to 100% accuracy on the project's BrowserGym test suite.",
    color: "var(--color-accent-plum)",
  },
  {
    icon: <HiStar size={24} />,
    title: "AI Benchmark Contributor",
    description:
      "Creates and reviews measurable benchmark tasks for evaluating AI systems at Ambiguity Labs.",
    color: "var(--color-accent-rose)",
  },
  {
    icon: <HiChip size={24} />,
    title: "Efficient RL Training",
    description:
      "Built a Dockerized SFT and GRPO training setup that runs on a single 4 GB VRAM GPU.",
    color: "var(--color-accent-lavender)",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="pt-12 sm:pt-16 pb-24 sm:pb-32 relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-accent-rose)]/5 to-transparent pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6 sm:px-12 lg:px-16">
        <SectionHeading
          title="Achievements"
          subtitle="Key milestones and accomplishments"
        />

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {achievements.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -5 }}
              className="glass-card p-6 sm:p-8 group relative overflow-hidden bg-white/70 hover:bg-white transition-all duration-500 shadow-sm hover:shadow-md text-center"
            >
              {/* Glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${item.color}15, transparent 70%)`,
                }}
              />

              <div className="relative z-10">
                <div
                  className="w-14 h-14 rounded-2xl mx-auto mb-5 flex items-center justify-center text-white shadow-md transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `linear-gradient(135deg, ${item.color}, var(--color-accent-rose))`,
                  }}
                >
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-[var(--color-text-main)] mb-3 font-[family-name:var(--font-heading)]">
                  {item.title}
                </h3>
                <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

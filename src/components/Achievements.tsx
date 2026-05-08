"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { HiStar, HiLightningBolt, HiCode } from "react-icons/hi";

const achievements = [
  {
    icon: <HiLightningBolt size={24} />,
    title: "100% BrowserGym Benchmark",
    description:
      "Achieved state-of-the-art accuracy with a 0.5B-parameter model on autonomous web navigation tasks.",
    color: "var(--color-accent-plum)",
  },
  {
    icon: <HiStar size={24} />,
    title: "Deepfake Research Breakthrough",
    description:
      "Built domain-adversarial detection framework with 15% cross-domain accuracy gain; 10K+ curated evaluation samples.",
    color: "var(--color-accent-rose)",
  },
  {
    icon: <HiCode size={24} />,
    title: "Open Source Contributor",
    description:
      "Maintained 6+ public AI/ML repositories on GitHub with production-quality documentation.",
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

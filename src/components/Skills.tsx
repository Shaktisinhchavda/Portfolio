"use client";

import { motion } from "framer-motion";
import {
  SiPython,
  SiPytorch,
  SiTensorflow,
  SiScikitlearn,
  SiFastapi,
  SiFlask,
  SiStreamlit,
  SiGit,
  SiDocker,
  SiGithub,
} from "react-icons/si";
import { HiCube, HiSparkles, HiLink, HiShare, HiUserGroup } from "react-icons/hi";

const skillCategories = [
  {
    title: "Programming",
    color: "var(--color-accent-lavender)",
    iconBg: "bg-[var(--color-accent-lavender)]/15",
    iconColor: "text-[var(--color-accent-plum)]",
    skills: [
      { name: "Python", icon: <SiPython size={20} /> },
    ],
  },
  {
    title: "Machine Learning",
    color: "var(--color-accent-rose)",
    iconBg: "bg-[var(--color-accent-rose)]/15",
    iconColor: "text-[var(--color-accent-plum)]",
    skills: [
      { name: "PyTorch", icon: <SiPytorch size={20} /> },
      { name: "TensorFlow", icon: <SiTensorflow size={20} /> },
      { name: "scikit-learn", icon: <SiScikitlearn size={20} /> },
    ],
  },
  {
    title: "Generative AI",
    color: "var(--color-accent-plum)",
    iconBg: "bg-[var(--color-accent-plum)]/15",
    iconColor: "text-[var(--color-accent-plum)]",
    skills: [
      { name: "Transformers", icon: <HiCube size={20} /> },
      { name: "LLMs", icon: <HiSparkles size={20} /> },
      { name: "LangChain", icon: <HiLink size={20} /> },
      { name: "LangGraph", icon: <HiShare size={20} /> },
      { name: "CrewAI", icon: <HiUserGroup size={20} /> },
    ],
  },
  {
    title: "Backend & Deployment",
    color: "var(--color-accent-champagne)",
    iconBg: "bg-[var(--color-accent-champagne)]/40",
    iconColor: "text-[var(--color-accent-plum)]",
    skills: [
      { name: "FastAPI", icon: <SiFastapi size={20} /> },
      { name: "Flask", icon: <SiFlask size={20} /> },
      { name: "Streamlit", icon: <SiStreamlit size={20} /> },
    ],
  },
  {
    title: "DevOps & Tools",
    color: "var(--color-accent-lavender)",
    iconBg: "bg-[var(--color-accent-lavender)]/15",
    iconColor: "text-[var(--color-accent-plum)]",
    skills: [
      { name: "Git", icon: <SiGit size={20} /> },
      { name: "Docker", icon: <SiDocker size={20} /> },
      { name: "GitHub", icon: <SiGithub size={20} /> },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 to-transparent pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6 sm:px-12 lg:px-16">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 space-y-3"
        >
          <h2 className="text-3xl sm:text-4xl font-light text-[var(--color-text-main)] tracking-tight">
            Technical <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent-plum)] to-[var(--color-accent-rose)]">Expertise</span>
          </h2>
          <p className="text-lg text-[var(--color-text-muted)] font-light">
            Core technologies and frameworks I work with
          </p>
        </motion.div>

        {/* Minimal Grid Layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className="flex flex-col"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-8 h-8 rounded-md flex items-center justify-center ${category.iconBg}`}>
                  <div className={`w-2 h-2 rounded-full`} style={{ backgroundColor: category.color }} />
                </div>
                <h3 className="text-[var(--color-text-main)] font-semibold tracking-wide">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-col gap-1">
                {category.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: catIdx * 0.1 + skillIdx * 0.05,
                    }}
                    className="flex items-center gap-4 py-2 px-3 -mx-3 rounded-lg hover:bg-[var(--color-accent-lavender)]/5 hover:shadow-sm transition-all duration-300 group cursor-default"
                  >
                    <span
                      className={`transition-colors duration-300 ${category.iconColor} opacity-70 group-hover:opacity-100 group-hover:scale-110 transform`}
                    >
                      {skill.icon}
                    </span>
                    <span className="text-[var(--color-text-muted)] group-hover:text-[var(--color-text-main)] transition-colors duration-300 text-sm font-medium">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

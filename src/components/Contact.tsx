"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { FaGithub, FaLinkedin, FaEnvelope, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
import { HiPaperAirplane } from "react-icons/hi";

const socials = [
  {
    name: "GitHub",
    icon: <FaGithub size={24} />,
    href: "https://github.com/Shaktisinhchavda",
    color: "var(--color-accent-plum)",
  },
  {
    name: "LinkedIn",
    icon: <FaLinkedin size={24} />,
    href: "https://www.linkedin.com/in/connectshaktisinh",
    color: "var(--color-accent-lavender)",
  },
  {
    name: "Email",
    icon: <FaEnvelope size={24} />,
    href: "mailto:connectshaktisinh@gmail.com",
    color: "var(--color-accent-rose)",
  },
];

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    
    // Extract data
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("https://formsubmit.co/ajax/connectshaktisinh@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus('success');
        (e.target as HTMLFormElement).reset();
        
        // Reset success message after 5 seconds
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (error) {
      console.error(error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className="pt-12 sm:pt-16 pb-24 sm:pb-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-accent-lavender)]/5 to-transparent pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6 sm:px-12 lg:px-16">
        <SectionHeading
          title="Get in Touch"
          subtitle="Have a project in mind or want to collaborate? Let's connect!"
        />

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <p className="text-[var(--color-text-muted)] leading-relaxed text-lg">
              I&apos;m always excited to discuss new opportunities, AI research
              collaborations, or interesting projects. Feel free to reach out
              through any of the channels below.
            </p>

            <div className="space-y-4 pt-4">
              {socials.map((social, i) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-4 p-4 glass-card bg-white/70 hover:bg-white hover:border-[var(--color-accent-lavender)]/50 transition-all duration-300 group shadow-sm"
                >
                  <div
                    className="p-3 rounded-xl bg-white border border-gray-100 shadow-sm transition-all duration-300 group-hover:scale-110"
                    style={{ color: social.color }}
                  >
                    {social.icon}
                  </div>
                  <span className="text-[var(--color-text-muted)] group-hover:text-[var(--color-text-main)] transition-colors font-medium">
                    {social.name}
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <form
              className="glass-card bg-white/70 p-6 sm:p-8 space-y-5 shadow-sm relative overflow-hidden"
              onSubmit={handleSubmit}
            >
              {/* FormSubmit Configuration */}
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_subject" value="New message from portfolio website!" />
              <input type="hidden" name="_template" value="box" />

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-[var(--color-text-main)] mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    disabled={status === 'loading'}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-[var(--color-text-main)] placeholder-gray-400 focus:outline-none focus:border-[var(--color-accent-lavender)]/60 focus:ring-2 focus:ring-[var(--color-accent-lavender)]/20 transition-all duration-300 text-sm shadow-sm disabled:opacity-50"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-[var(--color-text-main)] mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    disabled={status === 'loading'}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-[var(--color-text-main)] placeholder-gray-400 focus:outline-none focus:border-[var(--color-accent-lavender)]/60 focus:ring-2 focus:ring-[var(--color-accent-lavender)]/20 transition-all duration-300 text-sm shadow-sm disabled:opacity-50"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-semibold text-[var(--color-text-main)] mb-2"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="Message Subject"
                  required
                  disabled={status === 'loading'}
                  placeholder="What's this about?"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-[var(--color-text-main)] placeholder-gray-400 focus:outline-none focus:border-[var(--color-accent-lavender)]/60 focus:ring-2 focus:ring-[var(--color-accent-lavender)]/20 transition-all duration-300 text-sm shadow-sm disabled:opacity-50"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-[var(--color-text-main)] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  disabled={status === 'loading'}
                  placeholder="Tell me about your project or idea..."
                  className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-[var(--color-text-main)] placeholder-gray-400 focus:outline-none focus:border-[var(--color-accent-lavender)]/60 focus:ring-2 focus:ring-[var(--color-accent-lavender)]/20 transition-all duration-300 resize-none text-sm shadow-sm disabled:opacity-50"
                />
              </div>
              
              <div className="relative">
                <motion.button
                  type="submit"
                  disabled={status === 'loading' || status === 'success'}
                  className="w-full flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[var(--color-text-main)] text-white font-medium hover:bg-gray-800 hover:shadow-lg transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                  whileHover={status === 'idle' ? { scale: 1.02 } : {}}
                  whileTap={status === 'idle' ? { scale: 0.98 } : {}}
                >
                  {status === 'loading' ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Sending...</span>
                    </div>
                  ) : status === 'success' ? (
                    <div className="flex items-center gap-2 text-emerald-400">
                      <FaCheckCircle size={18} />
                      <span>Message Sent!</span>
                    </div>
                  ) : status === 'error' ? (
                    <div className="flex items-center gap-2 text-rose-400">
                      <FaExclamationCircle size={18} />
                      <span>Failed to send. Try again?</span>
                    </div>
                  ) : (
                    <>
                      <HiPaperAirplane className="rotate-90" size={18} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

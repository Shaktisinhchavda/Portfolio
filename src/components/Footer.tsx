"use client";

import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-glass-border)]">
      <div className="max-w-6xl mx-auto px-6 sm:px-12 lg:px-16 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Left */}
          <div className="text-center sm:text-left">
            <a
              href="#"
              className="font-[family-name:var(--font-heading)] text-lg font-bold gradient-text"
            >
              SC<span className="text-[var(--color-accent-rose)]">.</span>
            </a>
            <p className="text-[var(--color-text-muted)] text-sm mt-1">
              © {currentYear} Shaktisinh Chavda. All rights reserved.
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Shaktisinhchavda"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-text-muted)] hover:text-[var(--color-accent-plum)] transition-colors"
              aria-label="GitHub"
            >
              <FaGithub size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/connectshaktisinh/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-text-muted)] hover:text-[var(--color-accent-plum)] transition-colors"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={18} />
            </a>
            <a
              href="mailto:connectshaktisinh@gmail.com"
              className="text-[var(--color-text-muted)] hover:text-[var(--color-accent-plum)] transition-colors"
              aria-label="Email"
            >
              <FaEnvelope size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

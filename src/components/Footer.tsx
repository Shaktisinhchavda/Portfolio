"use client";

import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-glass-border)] bg-[var(--color-dark-950)]">
      <div className="max-w-6xl mx-auto px-6 sm:px-12 lg:px-16 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Left */}
          <div className="text-center sm:text-left">
            <a
              href="#"
              className="font-[family-name:var(--font-heading)] text-lg font-bold gradient-text"
            >
              SC<span className="text-[var(--color-neon-blue)]">.</span>
            </a>
            <p className="text-gray-500 text-sm mt-1">
              © {currentYear} Shaktisinh Chavda. All rights reserved.
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Shaktisinhchavda"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-[var(--color-neon-blue)] transition-colors"
              aria-label="GitHub"
            >
              <FaGithub size={18} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-[var(--color-neon-blue)] transition-colors"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={18} />
            </a>
            <a
              href="mailto:contact@shaktisinh.dev"
              className="text-gray-500 hover:text-[var(--color-neon-blue)] transition-colors"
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

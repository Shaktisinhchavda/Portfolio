"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Copy,
  GithubLogo,
  LinkedinLogo,
  ChartLineUp,
  Check,
  FilePdf,
} from "@phosphor-icons/react";
import { profile, projects, flagship, spans } from "@/content/site";
import { goSection as scrollToId } from "./field/store";

const EVT = "palette:open";
export const openPalette = () => window.dispatchEvent(new Event(EVT));

const itemCls =
  "flex cursor-pointer items-center gap-3 px-3 py-2.5 text-[14px] text-ink select-none";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(EVT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(EVT, onOpen);
    };
  }, []);

  const go = (id: string) => {
    setOpen(false);
    setTimeout(() => scrollToId(id), 60);
  };
  const ext = (url: string) => {
    setOpen(false);
    window.open(url, "_blank", "noopener,noreferrer");
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-[#08070b]/55 px-4 pt-[14vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <motion.div
            initial={{ y: 8, scale: 0.98, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 4, scale: 0.99, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="ink solid w-full max-w-[560px] overflow-hidden border border-line shadow-[0_30px_80px_-20px_rgba(246,169,200,0.3)]"
          >
            <Command label="Command menu" loop>
              <Command.Input
                autoFocus
                placeholder="Jump to a section, project or link"
                className="w-full border-b border-ink bg-transparent px-4 py-4 text-[15px] text-ink placeholder:text-faint focus:outline-none"
              />
              <Command.List className="max-h-[52vh] overflow-y-auto p-2">
                <Command.Empty className="px-3 py-6 text-center text-[14px] text-faint">
                  Nothing matches that.
                </Command.Empty>
                <Command.Group heading="Go to">
                  {spans.slice(1).map((s, i) => (
                    <Command.Item key={s.id} onSelect={() => go(s.id)} className={itemCls} keywords={[s.op]}>
                      <ArrowRight size={16} />
                      <span className="font-mono text-[11px] text-sig">{String(i + 1).padStart(2, "0")}</span> {s.label}
                    </Command.Item>
                  ))}
                </Command.Group>
                <Command.Group heading="Projects">
                  <Command.Item onSelect={() => ext(flagship.repo)} className={itemCls}>
                    <ChartLineUp size={16} /> {flagship.name}
                  </Command.Item>
                  {projects.map((p) => (
                    <Command.Item key={p.id} onSelect={() => ext(p.repo)} className={itemCls}>
                      <GithubLogo size={16} /> {p.name}
                    </Command.Item>
                  ))}
                </Command.Group>
                <Command.Group heading="Reach me">
                  <Command.Item onSelect={copy} className={itemCls} keywords={["email", "mail"]}>
                    {copied ? <Check size={16} className="text-sig" /> : <Copy size={16} />}
                    {copied ? "Copied" : `Copy ${profile.email}`}
                  </Command.Item>
                  <Command.Item onSelect={() => ext(profile.resume)} className={itemCls} keywords={["cv", "pdf"]}>
                    <FilePdf size={16} /> Resume, PDF
                  </Command.Item>
                  <Command.Item onSelect={() => ext(profile.links.linkedin)} className={itemCls}>
                    <LinkedinLogo size={16} /> LinkedIn
                  </Command.Item>
                  <Command.Item onSelect={() => ext(profile.links.github)} className={itemCls}>
                    <GithubLogo size={16} /> GitHub
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

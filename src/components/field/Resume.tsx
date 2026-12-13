"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "@phosphor-icons/react";
import { education, flagship, more, profile, projects, rightHand, roles, stack } from "@/content/site";
import { setResume, useResume } from "./store";

// The plain version. Everything on one scrolling sheet, no game, always in the
// HTML so it reads fine for crawlers and screen readers.

function H({ children }: { children: React.ReactNode }) {
  return <h2 className="label mt-12 border-b border-ink pb-2 text-[11px] text-ink">{children}</h2>;
}

export default function Resume() {
  const open = useResume();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (open) ref.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !(e.target as Element).closest?.("[cmdk-root]")) setResume(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label="Plain resume"
      inert={!open}
      data-own-scroll
      className={`paper solid fixed inset-0 z-[60] overflow-y-auto overscroll-contain outline-none transition-[transform,visibility] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${open ? "visible translate-y-0" : "invisible translate-y-full"}`}
    >
      <div className="sticky top-0 z-10 border-b border-ink bg-bg">
        <div className="mx-auto flex max-w-[980px] items-center justify-between px-4 py-3 sm:px-8">
          <span className="label text-[10.5px] text-ink">Plain resume. No game.</span>
          <button onClick={() => setResume(false)} className="label flex items-center gap-2 border border-ink px-2.5 py-1.5 text-[10.5px] text-ink hover:bg-ink hover:text-bg">
            <X size={12} /> Close  [Esc]
          </button>
        </div>
      </div>

      <article className="mx-auto max-w-[980px] px-4 pt-10 pb-24 text-ink sm:px-8">
        <header className="grid grid-cols-1 gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <p className="display text-[clamp(3rem,7vw,5.6rem)]">{profile.name}</p>
            <p className="semi mt-2 text-[clamp(1.2rem,2vw,1.6rem)] font-medium">
              {profile.role}. {profile.headline}
            </p>
          </div>
          <ul className="label space-y-1 text-[10.5px] sm:text-right">
            <li>
              <a className="hover:text-sig" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </li>
            <li>{profile.location}</li>
            <li className="flex gap-3 sm:justify-end">
              <a className="hover:text-sig" href={profile.links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a className="hover:text-sig" href={profile.links.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a className="hover:text-sig" href={profile.links.kaggle} target="_blank" rel="noreferrer">
                Kaggle
              </a>
            </li>
            <li>
              <a className="text-sig" href={profile.resume} target="_blank" rel="noreferrer">
                Download PDF
              </a>
            </li>
          </ul>
        </header>
        <p className="mt-6 max-w-[70ch] text-[15.5px] leading-relaxed text-dim">{profile.sub}</p>

        <H>Experience</H>
        {roles.map((r) => (
          <section key={r.id} className="grid grid-cols-1 gap-2 border-b border-line py-6 sm:grid-cols-[170px_1fr] sm:gap-6">
            <p className="label text-[10px] text-dim">
              {r.start} to {r.end}
              <br />
              {r.mode}
            </p>
            <div>
              <h3 className="text-[17px] font-semibold">
                {r.title}, {r.company}
              </h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-dim">{r.blurb}</p>
              <ul className="mt-3 space-y-1.5">
                {r.points.map((x) => (
                  <li key={x} className="relative pl-4 text-[14px] leading-relaxed before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:bg-ink">
                    {x}
                  </li>
                ))}
              </ul>
              <p className="label mt-3 text-[9.5px] text-faint">{r.stack.join("  /  ")}</p>
            </div>
          </section>
        ))}

        <H>Now: {rightHand.name}</H>
        <p className="mt-4 text-[15px] leading-relaxed">{rightHand.line}</p>
        <ul className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
          {rightHand.built.map((b) => (
            <li key={b.k} className="text-[14px] leading-snug text-dim">
              <span className="font-semibold text-ink">{b.k}.</span> {b.v}
            </li>
          ))}
        </ul>

        <H>Research: {flagship.name}</H>
        <p className="mt-4 text-[15px] leading-relaxed">{flagship.pitch}</p>
        <ul className="mt-3 space-y-1.5">
          {flagship.changes.map((x) => (
            <li key={x} className="relative pl-4 text-[14px] leading-relaxed before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:bg-sig">
              {x}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[13.5px] text-dim">
          {flagship.facts.map((f) => `${f.k}: ${f.v}`).join(". ")}. {flagship.caveat}
        </p>
        <a href={flagship.repo} target="_blank" rel="noreferrer" className="label mt-3 inline-flex items-center gap-1 text-[10.5px] text-sig">
          Repository <ArrowUpRight size={11} />
        </a>

        <H>Projects</H>
        {projects.map((p) => (
          <section key={p.id} className="border-b border-line py-5">
            <h3 className="flex flex-wrap items-baseline justify-between gap-3 text-[16px] font-semibold">
              {p.name}
              <span className="label flex gap-3 text-[10px] font-normal">
                <a className="hover:text-sig" href={p.repo} target="_blank" rel="noreferrer">
                  Code
                </a>
                {p.demo && (
                  <a className="hover:text-sig" href={p.demo} target="_blank" rel="noreferrer">
                    Demo
                  </a>
                )}
              </span>
            </h3>
            <p className="mt-1 text-[14.5px] text-dim">{p.line}</p>
            <p className="mt-2 text-[14px] leading-relaxed">{p.decision}</p>
            <p className="label mt-2 text-[9.5px] text-faint">
              {p.stack.join("  /  ")}
              {p.credit ? `  /  ${p.credit}` : ""}
            </p>
          </section>
        ))}
        {more.map((m) => (
          <p key={m.name} className="py-4 text-[14px] text-dim">
            <a href={m.repo} target="_blank" rel="noreferrer" className="font-semibold text-ink hover:text-sig">
              {m.name}
            </a>
            . {m.line}
          </p>
        ))}

        <H>Education</H>
        <p className="mt-4 text-[15px]">
          {education.degree}, {education.school}. {education.years}. CGPA {education.cgpa}.
        </p>

        <H>Tools</H>
        <dl className="mt-4 space-y-2">
          {stack.map((g) => (
            <div key={g.group} className="grid grid-cols-[90px_1fr] gap-4 text-[14px]">
              <dt className="label pt-0.5 text-[10px]">{g.group}</dt>
              <dd className="text-dim">{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </article>
    </div>
  );
}

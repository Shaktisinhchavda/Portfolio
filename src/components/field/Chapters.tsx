"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useTransform } from "framer-motion";
import { ArrowUpRight, Play } from "@phosphor-icons/react";
import { education, flagship, more, profile, projects, rightHand, roles } from "@/content/site";
import Ask from "./Ask";
import Message from "./Message";
import { CHAPTERS, LAST, goChapter, progress, setFocus, setResume } from "./store";

// Every chapter is a scene: a heading cut in like a sword stroke, then the
// details set directly on the night, no boxes. House rule: no dashes in visible copy.

const EASE = [0.16, 1, 0.3, 1] as const;
const CUT = [0.77, 0, 0.18, 1] as const;

/** Whether chapter i is on screen, and a counter that bumps each time it arrives. */
function useArrive(i: number) {
  const [s, setS] = useState({ on: i === 0, run: 0 });
  useMotionValueEvent(progress, "change", (v) => {
    const on = Math.abs(v - i) < 0.4;
    if (on !== s.on) setS({ on, run: on ? s.run + 1 : s.run });
  });
  return s;
}

/** Text that types itself in. The rest is reserved, so nothing reflows. */
function Typed({ text, speed = 16, delay = 0, className = "" }: { text: string; speed?: number; delay?: number; className?: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const fast = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const t0 = performance.now() + delay * 1000;
    const tick = (now: number) => {
      const k = fast ? text.length : Math.max(0, Math.floor((now - t0) / speed));
      setN(Math.min(text.length, k));
      if (k < text.length) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, speed, delay]);
  return (
    <span className={className}>
      {text.slice(0, n)}
      <span aria-hidden className="opacity-0">
        {text.slice(n)}
      </span>
    </span>
  );
}

function Chapter({ i, children }: { i: number; children: React.ReactNode }) {
  const o = useTransform(progress, (v) => Math.max(0, Math.min(1, 1 - Math.abs(v - i) * 2.6)));
  const y = useTransform(progress, (v) => (i - v) * 60);
  const blur = useTransform(o, (v) => `blur(${((1 - v) * 10).toFixed(1)}px)`);
  const vis = useTransform(o, (v) => (v < 0.02 ? "hidden" : "visible"));
  return (
    <motion.section id={CHAPTERS[i].id} aria-label={CHAPTERS[i].label} style={{ opacity: o, y, filter: blur, visibility: vis }} className="pointer-events-none absolute inset-0">
      {children}
    </motion.section>
  );
}

/** The content column on wide screens, a bottom sheet on tall ones. */
function Col({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <div
      data-own-scroll
      className={`pointer-events-auto absolute inset-x-4 bottom-[56px] max-h-[60svh] overflow-y-auto [scrollbar-width:none] sm:inset-x-8 lg:top-[104px] lg:right-auto lg:bottom-[56px] lg:left-[5.5vw] lg:max-h-none ${wide ? "lg:w-[min(46rem,50vw)]" : "lg:w-[min(38rem,42vw)]"}`}
    >
      {children}
    </div>
  );
}

/**
 * A sword cut reveal: the block opens along a diagonal while a crimson line
 * slashes across it, the same cut that runs behind the katana.
 */
function Cut({ on, run, delay = 0, children, className = "" }: { on: boolean; run: number; delay?: number; children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <motion.div
        key={run}
        initial={{ clipPath: "polygon(0% 0%, 0% 0%, -40% 100%, -40% 100%)", x: -16 }}
        animate={on ? { clipPath: "polygon(0% 0%, 140% 0%, 100% 100%, -40% 100%)", x: 0 } : undefined}
        transition={{ duration: 0.95, delay, ease: CUT }}
      >
        {children}
      </motion.div>
      <motion.span
        key={`s${run}`}
        aria-hidden
        initial={{ scaleX: 0, opacity: 0 }}
        animate={on ? { scaleX: [0, 1, 1], opacity: [1, 1, 0] } : undefined}
        transition={{ duration: 1.1, delay, times: [0, 0.5, 1], ease: "easeOut" }}
        style={{ transformOrigin: "0% 50%", rotate: "-6deg" }}
        className="pointer-events-none absolute top-[55%] left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-cut to-white"
      />
    </div>
  );
}

/** Appears a beat after the cut, rising a little. */
function Rise({
  on,
  run,
  d = 0,
  li = false,
  children,
  className = "",
  ...rest
}: {
  on: boolean;
  run: number;
  d?: number;
  li?: boolean;
  children: React.ReactNode;
  className?: string;
  onMouseEnter?: () => void;
}) {
  const M = li ? motion.li : motion.div;
  return (
    <M key={run} initial={{ opacity: 0, y: 14 }} animate={on ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.7, delay: 0.7 + d, ease: EASE }} className={className} {...rest}>
      {children}
    </M>
  );
}

/** A hairline that is drawn in from the left. */
function Rule({ on, run, d = 0, className = "" }: { on: boolean; run: number; d?: number; className?: string }) {
  return (
    <motion.span
      key={run}
      aria-hidden
      initial={{ scaleX: 0 }}
      animate={on ? { scaleX: 1 } : undefined}
      transition={{ duration: 0.9, delay: 0.6 + d, ease: CUT }}
      style={{ transformOrigin: "0% 50%" }}
      className={`block h-px bg-ink/15 ${className}`}
    />
  );
}

/** Chapter heading: kanji, number and name on one line, then the title, cut in. */
function Head({ i, jp, title, on, run }: { i: number; jp: string; title: [string, string?]; on: boolean; run: number }) {
  return (
    <div>
      <p className="label flex items-center gap-3 text-[10.5px] text-dim">
        <span className="jp text-[15px] tracking-[0.18em] text-sig">{jp}</span>
        <span className="h-px w-8 bg-cut" />
        <span className="text-ink">{String(i).padStart(2, "0")}</span>
        {CHAPTERS[i].label}
      </p>
      <Cut on={on} run={run} delay={0.15} className="mt-4">
        <h2 className="display text-[clamp(2.3rem,4.1vw,4.5rem)] text-ink">
          {title[0]}
          {title[1] ? (
            <>
              <br />
              <span className="text-sig">{title[1]}</span>
            </>
          ) : null}
        </h2>
      </Cut>
    </div>
  );
}

/** A huge kanji drawn in outline behind the chapter, like a brush mark on the night. */
function Ghost({ jp }: { jp: string }) {
  return (
    <p aria-hidden className="jp ghost-jp tate pointer-events-none absolute top-[64px] right-[16vw] text-[min(30vh,22vw)] leading-[0.95] max-lg:hidden">
      {jp}
    </p>
  );
}

/** Chapter layout: heading and content on the left, the scene on the right. */
function Scene({ i, jp, title, wide, children }: { i: number; jp: string; title: [string, string?]; wide?: boolean; children: (a: { on: boolean; run: number }) => React.ReactNode }) {
  const a = useArrive(i);
  return (
    <Chapter i={i}>
      <Ghost jp={jp} />
      <Col wide={wide}>
        <Head i={i} jp={jp} title={title} on={a.on} run={a.run} />
        {children(a)}
      </Col>
    </Chapter>
  );
}

const lede = "text-[clamp(1rem,1.25vw,1.2rem)] leading-[1.5] text-dim";
const link = "label inline-flex items-center gap-1.5 border-b border-cut/70 pb-1 text-[10.5px] text-ink transition-colors hover:border-sig hover:text-sig";

/** Fansub style subtitles that run while the chapter is on screen. */
function Subs({ lines, on, className = "" }: { lines: string[]; on: boolean; className?: string }) {
  const [k, setK] = useState(0);
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => setK((x) => (x + 1) % lines.length), 4300);
    return () => clearInterval(id);
  }, [on, lines.length]);
  return (
    <div className={className} aria-live="off">
      <p className="sub semi min-h-[2.6em] text-[clamp(1.05rem,1.45vw,1.45rem)] leading-[1.25] font-medium text-ink">
        <Typed key={k} text={lines[k]} speed={22} delay={k === 0 ? 1.1 : 0} />
      </p>
      <p className="label mt-1.5 flex items-center justify-center gap-1.5 text-[9.5px] text-faint lg:justify-center">
        {lines.map((_, j) => (
          <span key={j} className={`h-[3px] w-3 ${j === k ? "bg-sig" : "bg-ink/25"}`} />
        ))}
      </p>
      <span className="sr-only">{lines.join(" ")}</span>
    </div>
  );
}

/* ---------------------------------------------------------------------------- */

function Opening() {
  const a = useArrive(0);
  return (
    <Chapter i={0}>
      <p aria-hidden className="jp tate outline-jp absolute top-[92px] left-[5.5vw] text-[clamp(3rem,5.4vw,6rem)] leading-[1.05] max-lg:hidden">
        限界突破
      </p>
      <div className="pointer-events-auto absolute inset-x-4 bottom-[64px] sm:inset-x-8 lg:right-auto lg:bottom-[128px] lg:left-[5.5vw] lg:w-[min(44rem,48vw)]">
        <p className="label flex flex-wrap items-center gap-2 text-[10.5px] text-dim">
          <span className="jp text-[13px] tracking-normal text-sig">始まり</span>
          <span className="h-px w-6 bg-ink/40" />
          {profile.role}, Ahmedabad
        </p>
        <h1 className="display mt-3 text-[clamp(2.4rem,4.6vw,4.9rem)] text-ink">
          <motion.span
            key={a.run}
            initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.4, delay: 1.6, ease: EASE }}
            className="block"
          >
            Shaktisinh Chavda
          </motion.span>
          <span className="sr-only">, {profile.role}. </span>
        </h1>
        <motion.p key={`k${a.run}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 2.2 }} className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span aria-hidden className="jp text-[clamp(0.95rem,1.3vw,1.25rem)] tracking-[0.25em] text-sig">
            シャクティシン・チャウダ
          </span>
          <span className="text-[15px] text-dim">
            Listens. Acts. <span className="text-ink">Gets measured.</span>
          </span>
        </motion.p>
        <Subs key={`m${a.run}`} lines={OPENING} on={a.on} className="mt-5 lg:hidden" />
      </div>
      <Subs key={a.run} lines={OPENING} on={a.on} className="pointer-events-none absolute bottom-[34px] left-1/2 hidden w-[min(54rem,56vw)] -translate-x-1/2 text-center lg:block" />
    </Chapter>
  );
}
const OPENING = [
  "Hi. I'm an AI product engineer from Ahmedabad, India.",
  "I build voice agents, agentic enterprise software and RL-tuned models.",
  "Right now I'm building Right Hand at SaarthiOS.",
  "Scroll to see what I've built, and how.",
];

function Identity() {
  return (
    <Scene i={1} jp="正体" title={["Agents, voice,", "and models that act."]}>
      {({ on, run }) => (
        <>
          <Rise on={on} run={run} className={`mt-6 max-w-[34rem] ${lede}`}>
            I build agents that do real work inside companies: <span className="text-ink">voice agents that talk to customers</span>, and{" "}
            <span className="text-ink">small models I train to act on their own</span>. Then I measure all of it, because a demo is not a result.
          </Rise>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4">
            {[
              ["03", "teams shipped with"],
              ["0.5B", "parameters taught to browse"],
              ["4GB", "of GPU, that's all"],
              ["10/10", "on click-test, the easiest task"],
            ].map(([v, c], k) => (
              <Rise key={c} on={on} run={run} d={0.15 + k * 0.08} className="border-l border-ink/15 py-1 pr-3 pl-4 first:border-l-cut max-sm:nth-3:border-l-cut">
                <p className="display text-[clamp(2.2rem,3.3vw,3.5rem)] text-ink">{v}</p>
                <p className="mt-2 text-[12px] leading-snug text-dim">{c}</p>
              </Rise>
            ))}
          </div>
          <Rule on={on} run={run} d={0.5} className="mt-8" />
          <Rise on={on} run={run} d={0.55} className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              ["Based in", "Ahmedabad, India"],
              ["Building", `${rightHand.name} at ${rightHand.org}`],
              ["Works in", "Agents, voice AI, RL fine-tuning, evals"],
            ].map(([k, v]) => (
              <p key={k}>
                <span className="label block text-[9.5px] text-faint">{k}</span>
                <span className="mt-1 block text-[13.5px] leading-snug text-ink">{v}</span>
              </p>
            ))}
          </Rise>
        </>
      )}
    </Scene>
  );
}

function Quest() {
  return (
    <Scene i={2} jp="右腕" title={["A hundred emails in,", "a handful of decisions out."]}>
      {({ on, run }) => (
        <>
          <Rise on={on} run={run} className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="text-[17px] font-semibold text-ink">{rightHand.name}</span>
            <span className="text-[13px] text-dim">at {rightHand.org}, since Sep 2026</span>
            <span className="label flex items-center gap-2 border border-cut/60 px-2 py-1 text-[9.5px] text-ink">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cut" /> Building now
            </span>
          </Rise>
          <Rise on={on} run={run} d={0.08} className={`mt-4 max-w-[36rem] ${lede}`}>
            An AI chief of staff for executives. It reads the company&apos;s mail and attachments, keeps a brief, an obligations tracker and a wiki, and{" "}
            <span className="text-ink">hands back only what needs their call.</span>
          </Rise>
          <ol className="mt-7">
            {rightHand.built.map((b, k) => (
              <Rise li key={b.k} on={on} run={run} d={0.2 + k * 0.08} className="grid grid-cols-[2.6rem_1fr] gap-3 border-t border-ink/12 py-3 last:border-b">
                <span className="label pt-0.5 text-[10px] text-sig">{String(k + 1).padStart(2, "0")}</span>
                <span className="text-[13.5px] leading-snug">
                  <span className="font-semibold text-ink">{b.k}.</span> <span className="text-dim">{b.v}</span>
                </span>
              </Rise>
            ))}
          </ol>
          <Rise on={on} run={run} d={0.7} className="label mt-4 text-[9.5px] text-faint">
            Client work stays private, so this stays at product level.
          </Rise>
        </>
      )}
    </Scene>
  );
}

function Training() {
  return (
    <Scene i={3} jp="修行" title={["Half a billion parameters", "learn a browser."]}>
      {({ on, run }) => (
        <>
          <Rise on={on} run={run} className="mt-6 flex items-end gap-5">
            <p className="display outline-num text-[clamp(4.6rem,8.4vw,8.8rem)] leading-[0.8]">0.5B</p>
            <p className="max-w-[17rem] pb-1 text-[13.5px] leading-snug text-dim">
              <span className="text-ink">Qwen2.5 trained with reinforcement learning</span> to use a live web page. No demonstrations, only rewards, on one 4GB GPU.
            </p>
          </Rise>
          <dl className="mt-7 grid grid-cols-1 sm:grid-cols-2">
            {flagship.facts.map((f, k) => (
              <Rise key={f.k} on={on} run={run} d={0.15 + k * 0.07} className={`border-t border-ink/12 py-2.5 sm:pr-4 ${k === flagship.facts.length - 1 ? "sm:col-span-2" : ""}`}>
                <dt className="label text-[9.5px] text-faint">{f.k}</dt>
                <dd className={`mt-1 text-[13.5px] leading-snug ${k === flagship.facts.length - 1 ? "text-sig" : "text-ink"}`}>{f.v}</dd>
              </Rise>
            ))}
          </dl>
          <Rise on={on} run={run} d={0.6} className="mt-3 border-l-2 border-cut pl-3 text-[12.5px] leading-snug text-dim">
            <span className="label mr-2 text-[9.5px] text-ink">Honest note</span>
            {flagship.caveat}
          </Rise>
          <Rise on={on} run={run} d={0.7} className="mt-6">
            <a href={flagship.repo} target="_blank" rel="noreferrer" className={link}>
              Read the repo <ArrowUpRight size={11} />
            </a>
          </Rise>
        </>
      )}
    </Scene>
  );
}

const TYPE: Record<string, string> = {
  webmorph: "Tool",
  vizdata: "Agent",
  reverse: "Pipeline",
  dfd: "Research",
};

function Arsenal() {
  const [sel, setSel] = useState<string | null>(null);
  const name = (s: string) => s.replace(", domain-adversarial", "");
  return (
    <Scene i={4} jp="武器" title={["Things I built.", "One decision each."]} wide>
      {({ on, run }) => (
        <>
          <Rise on={on} run={run} className={`mt-5 max-w-[34rem] ${lede}`}>
            Every build here has one decision that made it work. Open one to read it.
          </Rise>
          <ul className="mt-6" onMouseLeave={() => setFocus(sel ? projects.findIndex((x) => x.id === sel) : -1)}>
            {projects.map((q, g) => {
              const open = q.id === sel;
              return (
                <Rise li key={q.id} on={on} run={run} d={0.12 + g * 0.08} className="border-t border-ink/12 last:border-b">
                  <button
                    onMouseEnter={() => setFocus(g)}
                    onFocus={() => setFocus(g)}
                    onClick={() => {
                      setSel(open ? null : q.id);
                      setFocus(open ? -1 : g);
                    }}
                    aria-expanded={open}
                    className="group relative grid w-full grid-cols-[2.4rem_1fr_auto] items-baseline gap-3 py-3 text-left"
                  >
                    <span className="label text-[10px] text-faint transition-colors group-hover:text-cut">{String(g + 1).padStart(2, "0")}</span>
                    <span className={`display text-[clamp(1.6rem,2.6vw,2.7rem)] transition-colors ${open ? "text-sig" : "text-ink group-hover:text-sig"}`}>{name(q.name)}</span>
                    <span className="label flex items-center gap-3 text-[9.5px] text-faint">
                      {TYPE[q.id]}
                      <span className={`text-[14px] leading-none text-ink transition-transform duration-300 ${open ? "rotate-45 text-cut" : ""}`}>+</span>
                    </span>
                    <span
                      aria-hidden
                      className={`absolute bottom-[-1px] left-0 h-px w-full origin-left bg-cut transition-transform duration-500 ${open ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        key="d"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-4 pb-5 pl-[3.15rem] sm:grid-cols-[1fr_1.15fr]">
                          <p className="text-[14px] leading-snug text-ink">{q.line}</p>
                          <div>
                            <p className="label text-[9.5px] text-cut">The decision</p>
                            <p className="mt-1.5 text-[13px] leading-relaxed text-dim">{q.decision}</p>
                          </div>
                          <p className="label text-[9px] leading-relaxed text-faint sm:col-span-2">{q.stack.join("  /  ")}</p>
                          <div className="flex gap-5 sm:col-span-2">
                            <a href={q.repo} target="_blank" rel="noreferrer" className={link}>
                              Code <ArrowUpRight size={11} />
                            </a>
                            {q.demo && (
                              <a href={q.demo} target="_blank" rel="noreferrer" className={link}>
                                <Play size={10} weight="fill" /> Demo
                              </a>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Rise>
              );
            })}
          </ul>
          <Rise on={on} run={run} d={0.5} className="label mt-4 flex flex-wrap gap-x-4 text-[9.5px] text-faint">
            Also on GitHub:
            {more.map((m) => (
              <a key={m.name} href={m.repo} target="_blank" rel="noreferrer" className="text-dim hover:text-ink">
                {m.name}
              </a>
            ))}
          </Rise>
        </>
      )}
    </Scene>
  );
}

function Party() {
  return (
    <Scene i={5} jp="仲間" title={["Three teams.", "Each one shipped."]}>
      {({ on, run }) => (
        <>
          <div className="relative mt-8">
            <motion.span
              key={run}
              aria-hidden
              initial={{ scaleY: 0 }}
              animate={on ? { scaleY: 1 } : undefined}
              transition={{ duration: 1.2, delay: 0.7, ease: CUT }}
              style={{ transformOrigin: "50% 0%" }}
              className="absolute top-2 bottom-2 left-[5px] w-px bg-gradient-to-b from-cut via-ink/25 to-ink/5"
            />
            <ol onMouseLeave={() => setFocus(-1)}>
              {roles.map((r, g) => (
                <Rise li key={r.id} on={on} run={run} d={0.15 + g * 0.12} onMouseEnter={() => setFocus(g)} className="group relative pb-6 pl-8 last:pb-0">
                  <span
                    aria-hidden
                    className={`absolute top-[7px] left-0 h-[11px] w-[11px] rotate-45 border ${r.current ? "border-cut bg-cut shadow-[0_0_14px_2px_rgba(255,51,85,0.55)]" : "border-ink/50 bg-bg group-hover:border-sig"}`}
                  />
                  <p className="label flex items-center gap-3 text-[9.5px] text-faint">
                    {r.start} to {r.end}
                    {r.current && <span className="text-cut">Now</span>}
                  </p>
                  <p className="mt-1.5 flex flex-wrap items-baseline gap-x-3">
                    <span className="display text-[clamp(1.6rem,2.4vw,2.5rem)] text-ink transition-colors group-hover:text-sig">{r.company}</span>
                    <span className="text-[13px] text-dim">{r.title}</span>
                  </p>
                  <p className="mt-1.5 max-w-[32rem] text-[13px] leading-snug text-dim">{r.blurb}</p>
                </Rise>
              ))}
            </ol>
          </div>
          <Rule on={on} run={run} d={0.55} className="mt-7" />
          <Rise on={on} run={run} d={0.6} className="mt-4">
            <p className="text-[12.5px] leading-snug text-dim">
              <span className="label mr-2 text-[9.5px] text-faint">Education</span>
              {education.degree}, {education.school}. {education.years.replace(" - ", " to ")}.
            </p>
          </Rise>
        </>
      )}
    </Scene>
  );
}

/* Contact: one line, a message form that lands in the inbox, and a few other ways in. */

function Bond() {
  const a = useArrive(LAST);
  const [copied, setCopied] = useState(false);
  const [ask, setAsk] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  const act = "label flex items-center gap-2 border border-ink/25 px-3 py-2 text-[10px] text-ink transition-colors hover:border-cut hover:bg-cut hover:text-white";
  return (
    <Chapter i={LAST}>
      <Ghost jp="縁" />
      <Col wide>
        <Head i={LAST} jp="縁" title={["Let's build", "something measurable."]} on={a.on} run={a.run} />
        <Rise on={a.on} run={a.run} className={`mt-6 max-w-[32rem] ${lede}`}>
          If you&apos;re building something that has to work in the real world, let&apos;s talk.
        </Rise>
        <Rise on={a.on} run={a.run} d={0.12} className="mt-6">
          <Message />
        </Rise>
        <Rise on={a.on} run={a.run} d={0.25} className="mt-7 flex flex-wrap items-center gap-2">
          <button onClick={copy} className={act} aria-label={`Copy ${profile.email}`}>
            {copied ? "Copied" : profile.email}
          </button>
          <a href={profile.resume} target="_blank" rel="noreferrer" className={act}>
            Resume <ArrowUpRight size={11} />
          </a>
          <button onClick={() => setAsk((x) => !x)} aria-expanded={ask} className={act}>
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cut" /> {ask ? "Close the voice agent" : "Talk to my voice agent"}
          </button>
        </Rise>
        <AnimatePresence>
          {ask && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="mt-4 w-full max-w-[30rem]">
              <Ask />
            </motion.div>
          )}
        </AnimatePresence>
        <Rule on={a.on} run={a.run} d={0.4} className="mt-6" />
        <Rise on={a.on} run={a.run} d={0.45} className="label mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-[10px]">
          {[
            ["LinkedIn", profile.links.linkedin],
            ["GitHub", profile.links.github],
            ["Kaggle", profile.links.kaggle],
          ].map(([l, h]) => (
            <a key={l} href={h} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-dim hover:text-ink">
              {l} <ArrowUpRight size={10} />
            </a>
          ))}
          <span className="text-faint">Ahmedabad, UTC+5:30</span>
        </Rise>
      </Col>
    </Chapter>
  );
}

/* ---------------------------------------------------------------------------- */

function Rail() {
  const [cur, setCur] = useState(0);
  useMotionValueEvent(progress, "change", (v) => {
    const r = Math.round(v);
    if (r !== cur) setCur(r);
  });
  const fill = useTransform(progress, (v) => `${(v / LAST) * 100}%`);
  return (
    <>
      <nav aria-label="Chapters" className="fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col items-end gap-1 sm:right-8 lg:flex">
        {CHAPTERS.map((c, i) => (
          <button key={c.id} onClick={() => goChapter(i)} aria-current={i === cur ? "step" : undefined} className="group label flex items-center gap-3 py-1.5 text-[10px]">
            <span className={`transition-all duration-500 ${i === cur ? "text-ink opacity-100" : "translate-x-2 text-faint opacity-0 group-hover:translate-x-0 group-hover:opacity-100"}`}>
              <span className="jp mr-1.5 text-[11px] tracking-normal text-sig">{i}</span>
              {c.label}
            </span>
            <span className={`block h-px transition-all duration-500 ${i === cur ? "w-10 bg-sig" : "w-4 bg-ink/40 group-hover:w-6 group-hover:bg-ink"}`} />
          </button>
        ))}
      </nav>
      <div className="fixed inset-x-0 bottom-0 z-30 h-[2px] bg-ink/10">
        <motion.div style={{ width: fill }} className="h-full bg-sig" />
      </div>
      <p className="dot pointer-events-none fixed right-4 bottom-3 z-30 text-[13px] text-dim sm:right-8 lg:bottom-6">
        <span className="text-ink">{String(cur).padStart(2, "0")}</span> / {String(LAST).padStart(2, "0")}
      </p>
    </>
  );
}

function Top() {
  return (
    <header className="fixed inset-x-0 top-0 z-30">
      <div className="flex items-center justify-between px-4 py-4 sm:px-8 sm:py-6">
        <button onClick={() => goChapter(0)} className="text-left leading-tight">
          <span className="block text-[13px] font-semibold tracking-[-0.01em] text-ink">Shaktisinh Chavda</span>
          <span className="block text-[12px] text-dim">AI Product Engineer</span>
        </button>
        <div className="flex items-center gap-2">
          <span className="label mr-3 hidden items-center gap-2 text-[10px] text-dim md:flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sig" />
            {profile.status}
          </span>
          <button onClick={() => setResume(true)} className="label border border-ink/40 px-3 py-2 text-[10.5px] text-ink transition-colors hover:border-ink">
            Resume
          </button>
          <button onClick={() => goChapter(LAST)} className="label bg-ink px-3 py-2 text-[10.5px] text-bg transition-colors hover:bg-sig hover:text-sig-ink">
            Contact
          </button>
        </div>
      </div>
    </header>
  );
}

export default function Chapters() {
  return (
    <>
      <Top />
      <main className="fixed inset-0 z-10">
        <Opening />
        <Identity />
        <Quest />
        <Training />
        <Arsenal />
        <Party />
        <Bond />
      </main>
      <Rail />
    </>
  );
}

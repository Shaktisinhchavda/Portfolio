"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

// A small voice pipeline that runs entirely in the browser:
//   mic -> energy VAD with endpointing -> Web Speech STT -> intent router -> speechSynthesis TTS
// The orb reads `level` every frame, React state only changes on stage transitions.

export type Stage = "idle" | "listening" | "speech" | "thinking" | "speaking" | "error";

// A tiny retrieval router: every intent lists keywords, the best-scoring intent answers.
// No model, no server. Ties go to the earlier, more specific intent.
type Intent = { keys: string[]; reply: string; section?: string };

const INTENTS: Intent[] = [
  {
    keys: ["right hand", "saarthi", "right now", "now", "current", "currently", "today", "job", "working on", "building", "chief of staff", "inbox"],
    reply: "Right now he is an AI product engineer at SaarthiOS, building Right Hand, an AI chief of staff that turns a company's mail into a working desk. He built its agentic search with checked citations, and the AI co-workers that form from the desk's own tasks.",
    section: "now",
  },
  {
    keys: ["voice", "call", "calls", "speech", "vad", "tts", "stt", "sales", "salesagents", "hinglish", "hindi", "phone"],
    reply: "At SalesAgents AI he worked on voice agents that make sales calls in English, Hindi and Hinglish. Turn detection, the main conversation prompt, and post call analysis, each as its own model node.",
    section: "experience",
  },
  {
    keys: ["rl", "reinforcement", "grpo", "train", "training", "browser", "fine tune", "finetune", "fine-tune", "qwen", "lora", "gpu", "flagship", "reward"],
    reply: "The flagship is a browser agent. He trained Qwen 2.5, half a billion parameters, with an SFT warmup then GRPO, on one four gigabyte GPU. A reward ladder gives signal before the first win. It solved ten of ten click test episodes, the easiest MiniWoB task, and he says so.",
    section: "flagship",
  },
  {
    keys: ["eval", "evals", "evaluation", "benchmark", "benchmarks", "ambiguity", "research", "frontier"],
    reply: "At Ambiguity Labs he wrote and reviewed benchmark tasks for frontier AI systems, with measurable pass fail criteria. That is where the get measured part comes from.",
    section: "experience",
  },
  {
    keys: ["webmorph", "web editor", "edit", "website", "css", "patch"],
    reply: "WebMorph lets you click anything on a live website and describe the change. The model never rewrites HTML, it returns a small JSON patch, so nothing breaks and it costs a fraction of the tokens.",
    section: "work",
  },
  {
    keys: ["vizdata", "spreadsheet", "data", "analytics", "pandas", "chart", "crewai"],
    reply: "VizData AI is a spreadsheet you talk to, on a seven billion parameter local model. One agent edits, a separate analyst only reads a copy, so questions can never change your data.",
    section: "work",
  },
  {
    keys: ["reverse", "repo", "spec", "github url"],
    reply: "Reverse Repo turns a GitHub URL into the spec you would hand an AI to rebuild it. Deterministic heuristics read the structure first, so the model only sees a compact summary.",
    section: "work",
  },
  {
    keys: ["deepfake", "dfd", "gan", "adversarial", "vision", "detection"],
    reply: "The deepfake research uses a gradient reversal layer, so the detector learns what all fakes share instead of memorising one generator.",
    section: "work",
  },
  {
    keys: ["mcp", "memory", "rag", "agentic rag", "co worker", "coworker", "coworkers", "citation", "citations"],
    reply: "At SaarthiOS he built Ask, agentic search over a company's mail where every citation is checked, and AI co-workers that form from the desk's own tasks. On his own time, a memory MCP server that gives any agent your notes and code as context.",
    section: "work",
  },
  {
    keys: ["project", "projects", "portfolio", "built", "build", "show", "work"],
    reply: "Here is the work. A browser agent trained with reinforcement learning, a visual web editor, a spreadsheet you can talk to, a repo to spec tool, and deepfake research.",
    section: "work",
  },
  {
    keys: ["stack", "skills", "tools", "language", "languages", "python", "typescript", "framework", "tech"],
    reply: "Python and TypeScript. PyTorch and TRL for training, LangGraph and CrewAI for agents, FastAPI and Next.js to ship, Ollama for local models.",
    section: "stack",
  },
  {
    keys: ["college", "education", "study", "degree", "university", "student", "cgpa", "ld"],
    reply: "He is finishing a B Tech in AI and machine learning at L D College of Engineering, Ahmedabad, class of 2027.",
    section: "experience",
  },
  {
    keys: ["experience", "intern", "internship", "history", "career", "companies"],
    reply: "Three teams in one year. Ambiguity Labs, SalesAgents AI, and now SaarthiOS.",
    section: "experience",
  },
  {
    keys: ["resume", "cv"],
    reply: "The resume is one click away, top of the page or in the contact section.",
    section: "contact",
  },
  {
    keys: ["contact", "email", "hire", "reach", "linkedin", "available", "freelance", "talk to him", "connect"],
    reply: "Email is the fastest way in. It is on screen now.",
    section: "contact",
  },
  {
    keys: ["where", "location", "based", "city", "india", "ahmedabad"],
    reply: "He is based in Ahmedabad, India, and works remote.",
  },
  {
    keys: ["how do you work", "how does this work", "are you real", "are you an ai", "are you ai", "are you a bot", "is this ai", "real ai", "llm"],
    reply: "I am not a large model. I am a voice pipeline in your browser. Energy based voice detection, the browser's speech recognition, a keyword router, and speech synthesis. Small on purpose.",
  },
  {
    keys: ["hi", "hello", "hey", "namaste", "who", "yo"],
    reply: "Hi. I am a tiny voice agent running in your browser. Ask about what he is building now, the browser agent, or how to reach him.",
  },
];

const FALLBACK = "I only know a few things. Try asking about his current work, the browser agent, voice agents, or how to contact him.";

export function route(text: string): { reply: string; section?: string } {
  const t = ` ${text.toLowerCase().replace(/[^a-z0-9 ]+/g, " ")} `;
  let best: Intent | null = null;
  let bestScore = 0;
  for (const it of INTENTS) {
    let score = 0;
    for (const k of it.keys) if (t.includes(` ${k} `) || (k.length > 4 && t.includes(k))) score += k.split(" ").length;
    if (score > bestScore) {
      best = it;
      bestScore = score;
    }
  }
  return best ?? { reply: FALLBACK };
}

type SR = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((e: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onend: (() => void) | null;
  onerror: ((e: { error: string }) => void) | null;
};

function getSR(): (new () => SR) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

const HANGOVER_MS = 700;

// The autopilot drives the agent box without a user gesture, so it stays silent then.
let muted = false;
export function setVoiceMuted(v: boolean) {
  muted = v;
}

export function useVoicePipeline() {
  const [stage, setStage] = useState<Stage>("idle");
  const [heard, setHeard] = useState("");
  const [reply, setReply] = useState("");
  const sttAvailable = useSyncExternalStore(
    () => () => {},
    () => !!getSR(),
    () => true
  );
  const [sttBlocked, setSttBlocked] = useState(false);
  const sttSupported = sttAvailable && !sttBlocked;
  const [silenceMs, setSilenceMs] = useState(0);

  const level = useRef(0); // 0..1, read by the orb
  const stageRef = useRef<Stage>("idle");
  const ctxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const srRef = useRef<SR | null>(null);
  const rafRef = useRef(0);
  const wantSR = useRef(false);
  const micOn = useRef(false);

  const set = useCallback((s: Stage) => {
    stageRef.current = s;
    setStage(s);
  }, []);


  const speak = useCallback(
    (text: string) => {
      setReply(text);
      set("speaking");
      try {
        srRef.current?.abort();
      } catch {}
      const synth = window.speechSynthesis;
      const finish = () => {
        level.current = 0;
        if (stageRef.current === "speaking") set(micOn.current ? "listening" : "idle");
        if (wantSR.current) {
          try {
            srRef.current?.start();
          } catch {}
        }
      };
      if (!synth || muted) {
        setTimeout(finish, 1800);
        return;
      }
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 1.04;
      u.pitch = 1;
      const voices = synth.getVoices();
      u.voice =
        voices.find((v) => /en-IN/i.test(v.lang)) ??
        voices.find((v) => /en-(GB|US)/i.test(v.lang) && /Google|Natural|Samantha|Daniel/i.test(v.name)) ??
        null;
      u.onboundary = () => {
        level.current = 0.55 + Math.random() * 0.35;
      };
      u.onend = finish;
      u.onerror = finish;
      synth.speak(u);
    },
    [set]
  );

  const think = useCallback(
    (text: string) => {
      set("thinking");
      const r = text.trim()
        ? route(text)
        : { reply: "I caught that you spoke, but this browser has no speech recognition. Try Chrome, or type your question.", section: undefined };
      setTimeout(() => speak(r.reply), 450);
    },
    [set, speak]
  );

  const stop = useCallback(() => {
    wantSR.current = false;
    micOn.current = false;
    cancelAnimationFrame(rafRef.current);
    try {
      srRef.current?.abort();
    } catch {}
    srRef.current = null;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    ctxRef.current?.close().catch(() => {});
    ctxRef.current = null;
    window.speechSynthesis?.cancel();
    level.current = 0;
    setSilenceMs(0);
    set("idle");
  }, [set]);

  const start = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
      streamRef.current = stream;
      const ctx = new AudioContext();
      ctxRef.current = ctx;
      const src = ctx.createMediaStreamSource(stream);
      const an = ctx.createAnalyser();
      an.fftSize = 1024;
      src.connect(an);
      const buf = new Float32Array(an.fftSize);

      // Energy VAD: adaptive noise floor, onset needs 3 loud frames, endpoint after HANGOVER_MS of quiet.
      let floor = 0.01;
      let loudFrames = 0;
      let lastLoud = 0;
      let lastSilenceReport = 0;
      const tick = (t: number) => {
        an.getFloatTimeDomainData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
        const rms = Math.sqrt(sum / buf.length);
        const s = stageRef.current;

        if (s === "listening" || s === "speech") {
          floor = rms < floor ? floor * 0.9 + rms * 0.1 : floor * 0.999 + rms * 0.001;
          const thr = Math.max(floor * 3.2, 0.012);
          const loud = rms > thr;
          level.current = Math.min(1, level.current * 0.6 + Math.min(1, rms * 9) * 0.4);
          if (loud) {
            loudFrames++;
            lastLoud = t;
            if (s === "listening" && loudFrames >= 3) set("speech");
          } else {
            loudFrames = 0;
          }
          if (stageRef.current === "speech") {
            const quiet = t - lastLoud;
            if (t - lastSilenceReport > 80) {
              setSilenceMs(Math.min(HANGOVER_MS, Math.round(quiet)));
              lastSilenceReport = t;
            }
            // Without STT, our own endpoint ends the turn. With STT, the final transcript does.
            if (quiet > HANGOVER_MS && !srRef.current) {
              setSilenceMs(0);
              think("");
            }
          }
        } else if (s === "thinking") {
          level.current *= 0.92;
        } else if (s === "speaking") {
          level.current = level.current * 0.93 + 0.12 * 0.07;
        }
        rafRef.current = requestAnimationFrame(tick);
      };

      const SRC = getSR();
      if (SRC) {
        const sr = new SRC();
        sr.continuous = true;
        sr.interimResults = true;
        sr.lang = "en-IN";
        sr.onresult = (e) => {
          let interim = "";
          for (let i = e.resultIndex; i < e.results.length; i++) {
            const r = e.results[i];
            const txt = r[0].transcript;
            if (r.isFinal) {
              setHeard(txt.trim());
              setSilenceMs(0);
              think(txt);
              return;
            }
            interim += txt;
          }
          if (interim) setHeard(interim.trim());
        };
        sr.onend = () => {
          // Chrome ends continuous sessions on its own, restart while we are still listening.
          if (wantSR.current && (stageRef.current === "listening" || stageRef.current === "speech")) {
            try {
              sr.start();
            } catch {}
          }
        };
        sr.onerror = (e) => {
          if (e.error === "not-allowed" || e.error === "service-not-allowed") {
            srRef.current = null;
            setSttBlocked(true);
          }
        };
        srRef.current = sr;
        wantSR.current = true;
        sr.start();
      }

      micOn.current = true;
      setHeard("");
      setReply("");
      set("listening");
      rafRef.current = requestAnimationFrame(tick);
    } catch {
      set("error");
    }
  }, [set, think]);

  useEffect(() => stop, [stop]);

  const ask = useCallback(
    (text: string) => {
      if (!text.trim()) return;
      setHeard(text.trim());
      think(text);
    },
    [think]
  );

  return { stage, heard, reply, level, start, stop, ask, sttSupported, silenceMs, hangover: HANGOVER_MS };
}

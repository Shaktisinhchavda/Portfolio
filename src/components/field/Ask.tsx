"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowRight, Microphone, Stop } from "@phosphor-icons/react";
import { useVoicePipeline, type Stage } from "../voice/useVoicePipeline";
import { setEnergy } from "./store";

const STAGES: { id: string; on: Stage[] }[] = [
  { id: "vad", on: ["listening", "speech"] },
  { id: "stt", on: ["speech"] },
  { id: "route", on: ["thinking"] },
  { id: "tts", on: ["speaking"] },
];
const SUGGEST = ["What are you building right now?", "Tell me about the RL agent", "What did you do with voice?"];
const HINT: Record<Stage, string> = {
  idle: "Type a question, or turn the mic on and just talk.",
  listening: "Listening.",
  speech: "Hearing you.",
  thinking: "Turn ended. Routing.",
  speaking: "",
  error: "Mic is blocked here. Typing works.",
};

/** The voice agent. Runs in the browser, no server. Its voice drives the world. */
export default function Ask() {
  const v = useVoicePipeline();
  const [typed, setTyped] = useState("");
  const live = v.stage !== "idle" && v.stage !== "error";
  const { stage, level } = v;
  const energy = useCallback(() => {
    if (stage === "speaking") return 0.55 + Math.sin(performance.now() / 90) * 0.25;
    if (stage === "thinking") return 0.35;
    return Math.min(1, level.current * 2.2);
  }, [stage, level]);
  useEffect(() => {
    setEnergy(energy);
    return () => setEnergy(() => 0);
  }, [energy]);

  return (
    <div className="border border-ink/25 bg-bg/70 backdrop-blur-[2px]">
      <div className="label flex items-center justify-between border-b border-ink/25 px-3 py-2 text-[10px]">
        <span className="text-ink">Ask my voice agent</span>
        <span className="flex gap-2" aria-label="Voice pipeline">
          {STAGES.map((s) => (
            <span key={s.id} className={`transition-colors ${s.on.includes(v.stage) ? "text-sig" : "text-faint"}`}>
              {s.id}
            </span>
          ))}
        </span>
      </div>
      <form
        className="flex items-center gap-2 px-3 py-2.5"
        onSubmit={(e) => {
          e.preventDefault();
          v.ask(typed);
          setTyped("");
        }}
      >
        <span className="font-mono text-[13px] text-sig">&gt;</span>
        <label htmlFor="ask" className="sr-only">
          Ask the agent
        </label>
        <input
          id="ask"
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          placeholder="what are you building right now?"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent font-mono text-[13px] text-ink placeholder:text-faint focus:outline-none focus-visible:outline-none"
        />
        <button
          type="button"
          onClick={live ? v.stop : v.start}
          aria-pressed={live}
          aria-label={live ? "Stop the mic" : "Talk with the mic"}
          className={`grid h-7 w-7 place-items-center border transition-colors ${live ? "border-sig bg-sig text-sig-ink" : "border-ink/30 text-ink hover:bg-ink hover:text-bg"}`}
        >
          {live ? <Stop size={12} weight="fill" /> : <Microphone size={13} />}
        </button>
        <button type="submit" aria-label="Send" disabled={!typed.trim()} className="grid h-7 w-7 place-items-center border border-ink/30 text-ink transition-colors hover:bg-ink hover:text-bg disabled:opacity-30">
          <ArrowRight size={13} />
        </button>
      </form>
      <div className="min-h-[60px] border-t border-ink/25 px-3 py-2.5 font-mono text-[12px] leading-relaxed" aria-live="polite">
        {v.reply ? (
          <p className="text-ink">{v.reply}</p>
        ) : v.heard ? (
          <p className="text-dim">{v.heard}</p>
        ) : (
          <div>
            <p className="text-faint">{HINT[v.stage]}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {SUGGEST.map((s) => (
                <button key={s} type="button" onClick={() => v.ask(s)} className="border border-ink/20 px-2 py-0.5 text-[11px] text-dim transition-colors hover:border-ink hover:text-ink">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

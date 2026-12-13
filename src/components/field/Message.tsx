"use client";

import { useState } from "react";
import { ArrowUpRight, PaperPlaneTilt } from "@phosphor-icons/react";
import { profile } from "@/content/site";

// A message form that lands straight in the inbox, with no backend of our own.
// It posts to Web3Forms (free). The access key only routes mail to the owner's
// address and ships in the client bundle anyway, so it is public by design.
// An env value overrides it; without any key the form falls back to email.
const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "f2250c15-1435-4638-8e41-75e2e4a1504e";

type State = "idle" | "sending" | "sent" | "error";

const field =
  "peer w-full border-0 border-b border-ink/20 bg-transparent px-0 pt-5 pb-2 text-[15px] text-ink placeholder-transparent outline-none transition-colors focus:border-cut";
const tag = "label pointer-events-none absolute top-0 left-0 text-[9.5px] text-faint transition-colors peer-focus:text-cut";

export default function Message() {
  const [state, setState] = useState<State>("idle");

  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (!KEY) {
      const body = `${data.get("message")}\n\n${data.get("name")} (${data.get("email")})`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Hello from your portfolio")}&body=${encodeURIComponent(body)}`;
      return;
    }
    setState("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: KEY,
          subject: `Portfolio message from ${data.get("name")}`,
          from_name: "Portfolio",
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          botcheck: data.get("botcheck") ? true : "",
        }),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || !out.success) throw new Error("send failed");
      setState("sent");
      form.reset();
    } catch {
      setState("error");
    }
  };

  if (state === "sent") {
    return (
      <div className="border-l-2 border-cut py-1 pl-4">
        <p className="text-[clamp(1.1rem,1.5vw,1.4rem)] font-semibold text-ink">Message sent.</p>
        <p className="mt-1 text-[13.5px] text-dim">It is in my inbox now. I usually reply within a day.</p>
        <button onClick={() => setState("idle")} className="label mt-3 text-[10px] text-sig hover:text-ink">
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={send} className="max-w-[36rem]">
      <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
        <label className="relative block">
          <input name="name" required autoComplete="name" placeholder="Name" className={field} />
          <span className={tag}>Your name</span>
        </label>
        <label className="relative block">
          <input name="email" type="email" required autoComplete="email" placeholder="Email" className={field} />
          <span className={tag}>Your email</span>
        </label>
      </div>
      <label className="relative mt-4 block">
        <textarea name="message" required rows={3} placeholder="Message" className={`${field} resize-none leading-relaxed`} />
        <span className={tag}>What are you building?</span>
      </label>
      {/* Spam trap: people never see it, bots fill it in. */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={state === "sending"}
          className="label flex items-center gap-2 bg-cut px-4 py-3 text-[10.5px] text-white transition-colors hover:bg-sig hover:text-sig-ink disabled:opacity-60"
        >
          <PaperPlaneTilt size={13} weight="fill" /> {state === "sending" ? "Sending" : "Send message"}
        </button>
        {state === "error" && (
          <p className="text-[12.5px] text-dim">
            That did not go through.{" "}
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1 text-ink underline decoration-cut underline-offset-4">
              Email me instead <ArrowUpRight size={10} />
            </a>
          </p>
        )}
      </div>
    </form>
  );
}

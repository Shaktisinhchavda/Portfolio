"use client";

import { useSyncExternalStore } from "react";
import { motionValue } from "framer-motion";

export const CHAPTERS = [
  { id: "top", label: "Index", sections: ["top"] },
  { id: "about", label: "About", sections: ["about"] },
  { id: "now", label: "Now", sections: ["now"] },
  { id: "research", label: "Research", sections: ["research", "flagship"] },
  { id: "work", label: "Work", sections: ["work"] },
  { id: "experience", label: "Experience", sections: ["experience", "stack"] },
  { id: "contact", label: "Contact", sections: ["contact"] },
] as const;
export const LAST = CHAPTERS.length - 1;

/** Smoothed position along the film, 0..LAST. Written by the field every frame. */
export const progress = motionValue(0);

/** Frame-read state for the particle field. Not React state. */
export const field = {
  target: 0,
  /** Group in focus inside a formation, or -1. */
  focus: -1,
  energy: () => 0,
};



export const clampCh = (v: number) => Math.max(0, Math.min(LAST, v));
export function goChapter(i: number) {
  field.target = clampCh(Math.round(i));
}
export const setFocus = (g: number) => {
  field.focus = g;
};
export const setEnergy = (f: () => number) => {
  field.energy = f;
};

/** Old section ids (voice agent, command menu) map to their chapter. */
export function goSection(id: string) {
  const i = CHAPTERS.findIndex((c) => (c.sections as readonly string[]).includes(id));
  if (i >= 0) {
    setResume(false);
    goChapter(i);
  }
}

// The plain resume sheet.
let resume = false;
const subs = new Set<() => void>();
export function setResume(v: boolean) {
  resume = v;
  subs.forEach((f) => f());
}
export function useResume() {
  return useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => resume,
    () => false
  );
}
export const isResumeOpen = () => resume;

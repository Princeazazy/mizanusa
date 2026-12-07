import { useEffect, useState } from "react";

/** Device/motion capabilities for the marketing experience (client only). */
export type MotionPrefs = {
  reduced: boolean;
  /** Wide viewport with a fine pointer — pinning, Lenis, cursor physics. */
  desktop: boolean;
  /** Few cores / little memory — skip post-processing. */
  lowPower: boolean;
};

const read = (): MotionPrefs => {
  if (typeof window === "undefined") return { reduced: true, desktop: false, lowPower: true };
  const mq = (q: string) => window.matchMedia(q).matches;
  const nav = navigator as Navigator & { deviceMemory?: number };
  return {
    reduced: mq("(prefers-reduced-motion: reduce)"),
    desktop: mq("(min-width: 1024px) and (pointer: fine)"),
    lowPower: (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4,
  };
};

export const useMotionPrefs = () => {
  const [prefs, setPrefs] = useState<MotionPrefs>(read);
  useEffect(() => {
    const qs = ["(prefers-reduced-motion: reduce)", "(min-width: 1024px) and (pointer: fine)"].map((q) =>
      window.matchMedia(q),
    );
    const on = () => setPrefs(read());
    qs.forEach((m) => m.addEventListener("change", on));
    return () => qs.forEach((m) => m.removeEventListener("change", on));
  }, []);
  return prefs;
};

/** Shared mutable state between the DOM (scroll/cursor) and the WebGL scene. */
export type StoryState = {
  /** 0 → unbalanced, 1 → tied & pushed in. Target value; the scene damps toward it. */
  progress: number;
  /** Cursor in [-1, 1] relative to the hero stage. */
  px: number;
  py: number;
  hovering: boolean;
  /** Drag yaw target in radians (±60°). */
  yaw: number;
};

export const createStory = (progress = 0): StoryState => ({ progress, px: 0, py: 0, hovering: false, yaw: 0 });

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

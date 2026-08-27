"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

// per-visit random accent. writes CSS vars (--color-accent*) globally and
// exposes the triplet via context for R3F scenes. hero click cycles.

type Accent = {
  name: string;
  base: string; // primary
  warm: string; // brighter, for hover / highlight
  soft: string; // very light tint
};

const ACCENTS: ReadonlyArray<Accent> = [
  /* azure - default. bright signal blue. */
  { name: "azure", base: "#0B6BFF", warm: "#3D8CFF", soft: "#BFDBFF" },
  /* ignite - saturated tangerine. */
  { name: "ignite", base: "#FF5A00", warm: "#FF7A2E", soft: "#FFD3B0" },
  /* charge - hot magenta-pink. */
  { name: "charge", base: "#E31C79", warm: "#F2478F", soft: "#FBC7DE" },
  /* volt - electric violet. */
  { name: "volt", base: "#7C3AED", warm: "#9863F5", soft: "#DDD0FB" },
  /* sprout - fresh saturated green. */
  { name: "sprout", base: "#3F9E1F", warm: "#5CC22F", soft: "#C9EDB5" },
  /* forge - deep gold. */
  { name: "forge", base: "#D69200", warm: "#F0AC1B", soft: "#F7DE9B" },
  /* deep - saturated teal. */
  { name: "deep", base: "#0E8A82", warm: "#17ADA2", soft: "#A6E8E1" },
];

type AccentContextValue = Accent;

const AccentContext = createContext<AccentContextValue>(ACCENTS[0]);
const AccentCycleContext = createContext<() => void>(() => {});

export function useAccent(): AccentContextValue {
  return useContext(AccentContext);
}

/** Advance to the next accent in the palette. Used by the hero click toy. */
export function useAccentCycle(): () => void {
  return useContext(AccentCycleContext);
}

export function AccentProvider({ children }: { children: React.ReactNode }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const boot = (window as Window & { __bootAccentIndex?: number })
      .__bootAccentIndex;
    setIndex(
      typeof boot === "number" && boot >= 0 && boot < ACCENTS.length
        ? boot
        : Math.floor(Math.random() * ACCENTS.length),
    );
  }, []);

  const accent = ACCENTS[index];

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--color-accent", accent.base);
    root.style.setProperty("--color-accent-warm", accent.warm);
    root.style.setProperty("--color-accent-soft", accent.soft);
    root.setAttribute("data-accent", accent.name);
  }, [accent]);

  const cycle = useCallback(() => {
    setIndex((i) => (i + 1) % ACCENTS.length);
  }, []);

  return (
    <AccentContext.Provider value={accent}>
      <AccentCycleContext.Provider value={cycle}>
        {children}
      </AccentCycleContext.Provider>
    </AccentContext.Provider>
  );
}

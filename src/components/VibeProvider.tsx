"use client";

import { createContext, useContext, useEffect, useCallback, useSyncExternalStore } from "react";

export type VibeMode = "studio" | "retro";

interface VibeContextValue {
  vibe: VibeMode;
  setVibe: (mode: VibeMode) => void;
  toggleVibe: () => void;
}

const VibeContext = createContext<VibeContextValue>({
  vibe: "studio",
  setVibe: () => {},
  toggleVibe: () => {},
});

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function getSnapshot(): VibeMode {
  try {
    const saved = localStorage.getItem("portfolio-vibe");
    return saved === "retro" ? "retro" : "studio";
  } catch {
    return "studio";
  }
}

function getServerSnapshot(): VibeMode {
  return "studio";
}

export function VibeProvider({ children }: { children: React.ReactNode }) {
  const vibe = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.dataset.vibe = vibe;
  }, [vibe]);

  const setVibe = useCallback((mode: VibeMode) => {
    try {
      localStorage.setItem("portfolio-vibe", mode);
    } catch {
      // ignore storage errors
    }
    document.documentElement.dataset.vibe = mode;
    listeners.forEach((l) => l());
  }, []);

  const toggleVibe = useCallback(() => {
    setVibe(vibe === "studio" ? "retro" : "studio");
  }, [vibe, setVibe]);

  return (
    <VibeContext.Provider value={{ vibe, setVibe, toggleVibe }}>
      {children}
    </VibeContext.Provider>
  );
}

export function useVibe() {
  return useContext(VibeContext);
}

"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";
import { emptyProgress, migrateProgress, type ProgressState } from "@/lib/progress";

const KEY = "eng-major:progress";

// Kho trạng thái dùng chung, đồng bộ với localStorage và giữa các tab.
let state: ProgressState | null = null;
const listeners = new Set<() => void>();
const SERVER_STATE = emptyProgress();

function read(): ProgressState {
  if (state) return state;
  try {
    const raw = window.localStorage.getItem(KEY);
    state = raw ? migrateProgress(JSON.parse(raw)) : emptyProgress();
  } catch {
    state = emptyProgress();
  }
  return state;
}

let saveError = false;
function write(next: ProgressState) {
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
    saveError = false;
  } catch {
    saveError = true;
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      state = null;
      l();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

interface Ctx {
  progress: ProgressState;
  /** false trong lần render đầu trên server / trước khi đọc localStorage */
  ready: boolean;
  update: (fn: (s: ProgressState) => ProgressState) => void;
  replace: (s: ProgressState) => void;
  saveFailed: () => boolean;
}

const ProgressContext = createContext<Ctx | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const progress = useSyncExternalStore(subscribe, read, () => SERVER_STATE);
  const ready = progress !== SERVER_STATE;
  const update = useCallback((fn: (s: ProgressState) => ProgressState) => write(fn(read())), []);
  const replace = useCallback((s: ProgressState) => write(s), []);
  const value = useMemo(() => ({ progress, ready, update, replace, saveFailed: () => saveError }), [progress, ready, update, replace]);
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): Ctx {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used inside ProgressProvider");
  return ctx;
}

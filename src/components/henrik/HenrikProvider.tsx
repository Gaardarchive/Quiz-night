"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  DEFAULT_HENRIK_ID,
  HENRIK_CHARACTERS,
  getHenrikById,
  isHenrikId,
} from "@/content/henriks";
import type { HenrikCharacterConfig, HenrikId } from "@/types/henrik";

const STORAGE_KEY = "quiz-night:henrik-id";
export const UNLOCKED_HENRIK_IDS: ReadonlySet<HenrikId> = new Set<HenrikId>([
  "party",
]);

export function isHenrikUnlocked(id: HenrikId): boolean {
  return UNLOCKED_HENRIK_IDS.has(id);
}

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getClientSnapshot(): HenrikId {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && isHenrikId(saved) && isHenrikUnlocked(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in private browsing modes.
  }
  return DEFAULT_HENRIK_ID;
}

function getServerSnapshot(): HenrikId {
  return DEFAULT_HENRIK_ID;
}

interface HenrikContextValue {
  henrik: HenrikCharacterConfig;
  henrikId: HenrikId;
  allHenriks: HenrikCharacterConfig[];
  selectHenrik: (id: HenrikId) => void;
}

const HenrikContext = createContext<HenrikContextValue | null>(null);

function applyThemeToDocument(config: HenrikCharacterConfig) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.henrik = config.id;
  const t = config.themeTokens;
  root.style.setProperty("--theme-bg", t.bg);
  root.style.setProperty("--theme-panel", t.panel);
  root.style.setProperty("--theme-surface", t.surface);
  root.style.setProperty("--theme-elevated", t.elevated);
  root.style.setProperty("--theme-accent", t.accent);
  root.style.setProperty("--theme-accent-soft", t.accentSoft);
  root.style.setProperty("--theme-accent-2", t.accent2);
  root.style.setProperty("--theme-accent-2-soft", t.accent2Soft);
  root.style.setProperty("--theme-gold", t.gold);
  root.style.setProperty("--theme-gold-soft", t.goldSoft);
  root.style.setProperty("--theme-cream", t.cream);
  root.style.setProperty("--theme-cream-muted", t.creamMuted);
  root.style.setProperty("--theme-spotlight-a", t.spotlightA);
  root.style.setProperty("--theme-spotlight-b", t.spotlightB);
  root.style.setProperty("--theme-spotlight-c", t.spotlightC);
  root.style.setProperty("--theme-gradient-top", t.gradientTop);
  root.style.setProperty("--theme-gradient-bottom", t.gradientBottom);
}

export function HenrikProvider({ children }: { children: ReactNode }) {
  const henrikId = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  const henrik = useMemo(() => getHenrikById(henrikId), [henrikId]);

  // Synchronize external DOM theme variables whenever the selected Henrik changes.
  useEffect(() => {
    applyThemeToDocument(henrik);
  }, [henrik]);

  const selectHenrik = useCallback((id: HenrikId) => {
    if (!isHenrikUnlocked(id)) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // Ignore storage errors.
    }
    applyThemeToDocument(getHenrikById(id));
    listeners.forEach((notify) => notify());
  }, []);

  const value = useMemo<HenrikContextValue>(
    () => ({
      henrik,
      henrikId,
      allHenriks: HENRIK_CHARACTERS,
      selectHenrik,
    }),
    [henrik, henrikId, selectHenrik],
  );

  return (
    <HenrikContext.Provider value={value}>{children}</HenrikContext.Provider>
  );
}

export function useHenrik(): HenrikContextValue {
  const ctx = useContext(HenrikContext);
  if (!ctx) {
    throw new Error("useHenrik must be used inside HenrikProvider");
  }
  return ctx;
}

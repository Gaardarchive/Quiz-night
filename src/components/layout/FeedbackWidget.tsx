"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  Check,
  Copy,
  Eye,
  EyeOff,
  List,
  MapPin,
  MousePointer2,
  Trash2,
  X,
} from "lucide-react";
import { useHenrik } from "@/components/henrik/HenrikProvider";
import type { Locale } from "@/types/quizmaster";

type FeedbackKind = "copy" | "bug" | "idea";

interface PinNote {
  id: string;
  num: number;
  kind: FeedbackKind;
  path: string;
  henrik: string;
  /** X position as percentage of document width (0..100). */
  xPct: number;
  /** Y position in px relative to the document top. */
  yPx: number;
  elementTag: string;
  elementText: string;
  comment: string;
  createdAt: string;
}

interface HoverBox {
  top: number;
  left: number;
  width: number;
  height: number;
  label: string;
}

interface DraftPin {
  xPct: number;
  yPx: number;
  /** Viewport position for placing the popover near the click. */
  viewX: number;
  viewY: number;
  elementTag: string;
  elementText: string;
}

const STORAGE_KEY = "quiz-night:design-pins-v1";
const STORE_EVENT = "quiz-night:design-pins-changed";
const EMPTY_PINS: PinNote[] = [];

function readPins(): PinNote[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as PinNote[]) : [];
  } catch {
    return [];
  }
}

let cachedRaw: string | null = null;
let cachedPins: PinNote[] = [];

function getPinsSnapshot(): PinNote[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedPins;
    cachedRaw = raw;
    if (!raw) {
      cachedPins = [];
    } else {
      const parsed = JSON.parse(raw);
      cachedPins = Array.isArray(parsed) ? (parsed as PinNote[]) : [];
    }
    return cachedPins;
  } catch {
    return [];
  }
}

function getServerPinsSnapshot(): PinNote[] {
  return EMPTY_PINS;
}

function subscribePins(callback: () => void): () => void {
  const handler = () => callback();
  window.addEventListener(STORE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(STORE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

function savePins(pins: PinNote[]) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(pins);
    window.localStorage.setItem(STORAGE_KEY, raw);
    cachedRaw = raw;
    cachedPins = pins;
    window.dispatchEvent(new Event(STORE_EVENT));
  } catch {
    // Ignore storage quota errors.
  }
}

function describeElement(el: HTMLElement): { tag: string; text: string } {
  const tag = el.tagName.toLowerCase();
  const rawText = (el.innerText || el.getAttribute("aria-label") || el.getAttribute("alt") || "")
    .replace(/\s+/g, " ")
    .trim();
  const text = rawText.length > 140 ? `${rawText.slice(0, 140)}…` : rawText;
  return { tag, text };
}

function isInteractiveTarget(target: EventTarget | null): HTMLElement | null {
  if (!(target instanceof HTMLElement)) return null;
  if (target.closest("[data-feedback-ui]")) return null;
  if (target === document.body || target === document.documentElement) return null;
  return target;
}

function formatPinsForExport(pins: PinNote[], locale: Locale): string {
  const ordered = [...pins].sort((a, b) => a.num - b.num);
  const header =
    locale === "da"
      ? `Design-feedback til gaardarchive.dk (${ordered.length} pins)`
      : `Design feedback for gaardarchive.dk (${ordered.length} pins)`;

  const kindLabel = (kind: FeedbackKind) => {
    if (locale === "da") {
      return kind === "copy" ? "Tekst" : kind === "bug" ? "Bug" : "Idé";
    }
    return kind === "copy" ? "Copy" : kind === "bug" ? "Bug" : "Idea";
  };

  const blocks = ordered.map((pin) => {
    const lines = [
      `#${pin.num} [${kindLabel(pin.kind)}] ${pin.path} (${pin.henrik})`,
    ];
    if (pin.elementText) {
      lines.push(`   Element <${pin.elementTag}>: "${pin.elementText}"`);
    } else {
      lines.push(`   Element: <${pin.elementTag}>`);
    }
    lines.push(`   Note: ${pin.comment}`);
    return lines.join("\n");
  });

  return `${header}\n\n${blocks.join("\n\n")}`;
}

interface FeedbackWidgetProps {
  locale: Locale;
}

export function FeedbackWidget({ locale }: FeedbackWidgetProps) {
  const pathname = usePathname() || `/${locale}`;
  const { henrik } = useHenrik();

  const allPins = useSyncExternalStore(
    subscribePins,
    getPinsSnapshot,
    getServerPinsSnapshot,
  );
  const pagePins = allPins.filter((pin) => pin.path === pathname);

  const [commentMode, setCommentMode] = useState(false);
  const [showPins, setShowPins] = useState(true);
  const [listOpen, setListOpen] = useState(false);
  const [hoverBox, setHoverBox] = useState<HoverBox | null>(null);
  const [draft, setDraft] = useState<DraftPin | null>(null);
  const [activePinId, setActivePinId] = useState<string | null>(null);
  const [kind, setKind] = useState<FeedbackKind>("copy");
  const [comment, setComment] = useState("");
  const [copied, setCopied] = useState(false);

  const activePin = activePinId
    ? allPins.find((p) => p.id === activePinId) ?? null
    : null;

  // Toggle crosshair cursor & capture clicks when in Comment mode.
  useEffect(() => {
    if (!commentMode) {
      document.body.style.cursor = "";
      return;
    }

    document.body.style.cursor = "crosshair";

    const onMove = (event: MouseEvent) => {
      const el = isInteractiveTarget(event.target);
      if (!el) {
        setHoverBox(null);
        return;
      }
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const { tag, text } = describeElement(el);
      const short = text.length > 36 ? `${text.slice(0, 36)}…` : text;
      setHoverBox({
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
        label: short ? `<${tag}> ${short}` : `<${tag}>`,
      });
    };

    const onClickCapture = (event: MouseEvent) => {
      const el = isInteractiveTarget(event.target);
      if (!el) return;

      // Prevent links/buttons from firing while placing a design pin.
      event.preventDefault();
      event.stopPropagation();

      const { tag, text } = describeElement(el);
      const docWidth = Math.max(document.documentElement.scrollWidth, 1);

      setActivePinId(null);
      setKind("copy");
      setComment("");
      setDraft({
        xPct: Math.max(1, Math.min(99, (event.pageX / docWidth) * 100)),
        yPx: event.pageY,
        viewX: event.clientX,
        viewY: event.clientY,
        elementTag: tag,
        elementText: text,
      });
      setHoverBox(null);
    };

    document.addEventListener("mousemove", onMove, true);
    document.addEventListener("click", onClickCapture, true);

    return () => {
      document.body.style.cursor = "";
      document.removeEventListener("mousemove", onMove, true);
      document.removeEventListener("click", onClickCapture, true);
    };
  }, [commentMode]);

  // Escape key closes popovers or exits comment mode.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (draft) {
        setDraft(null);
      } else if (activePinId) {
        setActivePinId(null);
      } else if (listOpen) {
        setListOpen(false);
      } else if (commentMode) {
        setCommentMode(false);
        setHoverBox(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [draft, activePinId, listOpen, commentMode]);

  const handleSaveDraft = () => {
    if (!draft) return;
    const trimmed = comment.trim();
    if (!trimmed) return;

    const current = readPins();
    const nextNum =
      current.length > 0 ? Math.max(...current.map((p) => p.num)) + 1 : 1;

    const newPin: PinNote = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      num: nextNum,
      kind,
      path: pathname,
      henrik: henrik.shortName[locale],
      xPct: draft.xPct,
      yPx: draft.yPx,
      elementTag: draft.elementTag,
      elementText: draft.elementText,
      comment: trimmed,
      createdAt: new Date().toISOString(),
    };

    savePins([...current, newPin]);
    setDraft(null);
    setComment("");
    setShowPins(true);
    setCopied(false);
  };

  const handleDeletePin = (id: string) => {
    const next = readPins().filter((p) => p.id !== id);
    savePins(next);
    if (activePinId === id) setActivePinId(null);
  };

  const handleClearAll = () => {
    savePins([]);
    setActivePinId(null);
    setDraft(null);
    setCopied(false);
  };

  const handleCopyAll = async () => {
    if (allPins.length === 0) return;
    const text = formatPinsForExport(allPins, locale);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt(
        locale === "da" ? "Kopiér disse noter:" : "Copy these notes:",
        text,
      );
    }
  };

  const kindOptions: Array<{ id: FeedbackKind; label: string }> = [
    { id: "copy", label: locale === "da" ? "Tekst" : "Copy" },
    { id: "bug", label: "Bug" },
    { id: "idea", label: locale === "da" ? "Idé" : "Idea" },
  ];

  const popoverLeft = draft
    ? Math.max(16, Math.min(draft.viewX + 16, window.innerWidth - 340))
    : 16;
  const popoverTop = draft
    ? Math.max(16, Math.min(draft.viewY + 12, window.innerHeight - 280))
    : 16;

  return (
    <div
      data-feedback-ui="true"
      style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 0, zIndex: 9980 }}
    >
      {/* Hover highlight box while in Comment mode */}
      {commentMode && !draft && hoverBox ? (
        <div
          style={{
            position: "fixed",
            top: hoverBox.top,
            left: hoverBox.left,
            width: hoverBox.width,
            height: hoverBox.height,
            pointerEvents: "none",
            zIndex: 9990,
          }}
          className="rounded-lg border-2 border-brass bg-brass/10 transition-all duration-75"
        >
          <span className="absolute -top-6 left-0 max-w-[260px] truncate rounded-md bg-brass px-2 py-0.5 text-[10px] font-bold text-pub-bg shadow">
            {hoverBox.label}
          </span>
        </div>
      ) : null}

      {/* Placed pins on the current page */}
      {showPins && pagePins.length > 0
        ? pagePins.map((pin) => {
            const selected = activePinId === pin.id;
            return (
              <button
                key={pin.id}
                type="button"
                data-feedback-ui="true"
                onClick={(e) => {
                  e.stopPropagation();
                  setDraft(null);
                  setActivePinId(selected ? null : pin.id);
                }}
                style={{
                  position: "absolute",
                  left: `${pin.xPct}%`,
                  top: `${pin.yPx}px`,
                  transform: "translate(-50%, -50%)",
                  zIndex: selected ? 9995 : 9985,
                }}
                title={pin.comment}
                className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold shadow-[0_6px_20px_rgba(0,0,0,0.5)] ring-2 transition hover:scale-110 ${
                  selected
                    ? "bg-magenta text-cream ring-cream scale-110"
                    : pin.kind === "bug"
                      ? "bg-red-500 text-white ring-white"
                      : "bg-brass text-pub-bg ring-pub-bg"
                }`}
              >
                {pin.num}
              </button>
            );
          })
        : null}

      {/* New pin composer popover */}
      {draft ? (
        <div
          data-feedback-ui="true"
          style={{
            position: "fixed",
            left: popoverLeft,
            top: popoverTop,
            zIndex: 9998,
          }}
          className="w-[320px] rounded-2xl bg-pub-bg/98 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.7)] ring-1 ring-brass/50 backdrop-blur-xl"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-brass-soft">
                &lt;{draft.elementTag}&gt;
              </p>
              {draft.elementText ? (
                <p className="mt-0.5 line-clamp-2 text-[11px] italic text-cream-muted">
                  &ldquo;{draft.elementText}&rdquo;
                </p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => setDraft(null)}
              aria-label={locale === "da" ? "Annuller" : "Cancel"}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream/10 text-cream-muted hover:text-cream"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-3 flex gap-1.5">
            {kindOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setKind(option.id)}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                  kind === option.id
                    ? "bg-brass text-pub-bg"
                    : "bg-cream/8 text-cream-muted hover:text-cream"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          <textarea
            autoFocus
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSaveDraft();
              }
            }}
            placeholder={
              locale === "da"
                ? "Skriv din note (Enter gemmer)..."
                : "Write your note (Enter saves)..."
            }
            className="mt-3 w-full resize-none rounded-xl bg-pub-panel px-3 py-2 text-sm text-cream ring-1 ring-cream/15 placeholder:text-cream-muted/45 focus:outline-none focus:ring-2 focus:ring-brass"
          />

          <div className="mt-3 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setDraft(null)}
              className="rounded-full px-3.5 py-1.5 text-xs font-semibold text-cream-muted hover:text-cream"
            >
              {locale === "da" ? "Annuller" : "Cancel"}
            </button>
            <button
              type="button"
              onClick={handleSaveDraft}
              disabled={!comment.trim()}
              className="rounded-full bg-brass px-4 py-1.5 text-xs font-bold text-pub-bg transition hover:brightness-105 disabled:opacity-35"
            >
              {locale === "da" ? "Sæt pin" : "Pin note"}
            </button>
          </div>
        </div>
      ) : null}

      {/* Selected pin detail card */}
      {activePin ? (
        <div
          data-feedback-ui="true"
          style={{ position: "fixed", bottom: 72, right: 16, zIndex: 9997 }}
          className="w-[min(92vw,340px)] rounded-2xl bg-pub-bg/98 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.65)] ring-1 ring-cream/20 backdrop-blur-xl"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brass text-xs font-extrabold text-pub-bg">
                {activePin.num}
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-cream-muted">
                {activePin.kind} · &lt;{activePin.elementTag}&gt;
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => handleDeletePin(activePin.id)}
                aria-label={locale === "da" ? "Slet pin" : "Delete pin"}
                className="flex h-7 w-7 items-center justify-center rounded-full text-cream-muted hover:bg-cream/10 hover:text-magenta-soft"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setActivePinId(null)}
                aria-label={locale === "da" ? "Luk" : "Close"}
                className="flex h-7 w-7 items-center justify-center rounded-full text-cream-muted hover:bg-cream/10 hover:text-cream"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {activePin.elementText ? (
            <p className="mt-2 rounded-lg bg-pub-panel/70 px-2.5 py-1.5 text-[11px] italic text-brass-soft/90">
              &ldquo;{activePin.elementText}&rdquo;
            </p>
          ) : null}

          <p className="mt-2.5 text-sm text-cream">{activePin.comment}</p>
        </div>
      ) : null}

      {/* Full notes list drawer */}
      {listOpen ? (
        <div
          data-feedback-ui="true"
          style={{ position: "fixed", bottom: 72, right: 16, zIndex: 9996 }}
          className="flex max-h-[65vh] w-[min(92vw,370px)] flex-col overflow-hidden rounded-2xl bg-pub-bg/98 shadow-[0_24px_70px_rgba(0,0,0,0.7)] ring-1 ring-cream/18 backdrop-blur-xl"
        >
          <div className="flex items-center justify-between border-b border-cream/10 px-4 py-3">
            <h2 className="text-sm font-bold text-cream">
              {locale === "da"
                ? `Alle noter (${allPins.length})`
                : `All notes (${allPins.length})`}
            </h2>
            <div className="flex items-center gap-3">
              {allPins.length > 0 ? (
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="text-[11px] text-cream-muted hover:text-magenta-soft"
                >
                  {locale === "da" ? "Ryd" : "Clear"}
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => setListOpen(false)}
                aria-label={locale === "da" ? "Luk" : "Close"}
                className="text-cream-muted hover:text-cream"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-3">
            {allPins.length === 0 ? (
              <p className="px-2 py-6 text-center text-xs text-cream-muted">
                {locale === "da"
                  ? "Slå Kommentar til og klik hvor som helst på siden for at sætte en pin."
                  : "Turn on Comment mode and click anywhere on the page to drop a pin."}
              </p>
            ) : (
              <ul className="space-y-2">
                {[...allPins]
                  .sort((a, b) => a.num - b.num)
                  .map((pin) => (
                    <li
                      key={pin.id}
                      className="rounded-xl bg-pub-panel/75 p-3 text-xs ring-1 ring-cream/8"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-semibold text-brass-soft">
                          #{pin.num} [{pin.kind}] {pin.path}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeletePin(pin.id)}
                          aria-label={locale === "da" ? "Slet" : "Delete"}
                          className="text-cream-muted hover:text-magenta-soft"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      {pin.elementText ? (
                        <p className="mt-1 line-clamp-2 italic text-cream-muted">
                          &ldquo;{pin.elementText}&rdquo;
                        </p>
                      ) : null}
                      <p className="mt-1 text-cream">{pin.comment}</p>
                    </li>
                  ))}
              </ul>
            )}
          </div>
        </div>
      ) : null}

      {/* Floating bottom-right design toolbar */}
      <div
        data-feedback-ui="true"
        style={{ position: "fixed", bottom: 16, right: 16, zIndex: 9999 }}
        className="flex items-center gap-1.5 rounded-full bg-pub-bg/92 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.55)] ring-1 ring-cream/18 backdrop-blur-xl"
      >
        <button
          type="button"
          onClick={() => {
            setCommentMode((prev) => !prev);
            setDraft(null);
            setActivePinId(null);
            setHoverBox(null);
          }}
          className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold transition ${
            commentMode
              ? "bg-brass text-pub-bg shadow"
              : "text-cream-muted hover:bg-cream/10 hover:text-cream"
          }`}
          title={
            commentMode
              ? locale === "da"
                ? "Klik hvor som helst for at sætte en pin (Esc for at afslutte)"
                : "Click anywhere to drop a pin (Esc to exit)"
              : locale === "da"
                ? "Klik rundt og sæt noter på elementer"
                : "Click elements to leave design notes"
          }
        >
          {commentMode ? (
            <>
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{locale === "da" ? "Kommentér" : "Pin mode"}</span>
            </>
          ) : (
            <>
              <MousePointer2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{locale === "da" ? "Kommentér" : "Comment"}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => setShowPins((prev) => !prev)}
          aria-label={showPins ? "Skjul pins" : "Vis pins"}
          title={showPins ? "Skjul pins" : "Vis pins"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-cream-muted transition hover:bg-cream/10 hover:text-cream"
        >
          {showPins ? (
            <Eye className="h-3.5 w-3.5" />
          ) : (
            <EyeOff className="h-3.5 w-3.5" />
          )}
        </button>

        <button
          type="button"
          onClick={() => {
            setActivePinId(null);
            setListOpen((prev) => !prev);
          }}
          className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-cream-muted transition hover:bg-cream/10 hover:text-cream"
        >
          <List className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="tabular-nums">{allPins.length}</span>
        </button>

        {allPins.length > 0 ? (
          <button
            type="button"
            onClick={handleCopyAll}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-gradient-to-r from-brass to-magenta px-3.5 text-xs font-bold text-pub-bg transition hover:brightness-105"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{locale === "da" ? "Kopieret!" : "Copied!"}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{locale === "da" ? "Kopiér" : "Copy"}</span>
              </>
            )}
          </button>
        ) : null}
      </div>
    </div>
  );
}

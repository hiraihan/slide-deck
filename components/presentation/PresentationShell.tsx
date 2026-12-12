"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  Maximize2,
  Minimize2,
} from "lucide-react";

import { useReducedMotion, useStageScale } from "./hooks";
import Slide01Problem from "./slides/Slide01Problem";
import Slide02Strengthen from "./slides/Slide02Strengthen";
import Slide02Solution from "./slides/Slide02Solution";
import Slide04AiRole from "./slides/Slide04AiRole";
import Slide05Next from "./slides/Slide05Next";
import { EASE, SLIDE_META, type SlideProps } from "./slides/shared";

export type { SlideProps };

const SLIDES: React.ComponentType<SlideProps>[] = [
  Slide01Problem,
  Slide02Strengthen,
  Slide02Solution,
  Slide04AiRole,
  Slide05Next,
];

export default function PresentationShell() {
  const systemReduced = useReducedMotion();
  const scale = useStageScale(1920, 1080);

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fallbackMode, setFallbackMode] = useState(false);

  const touchStartX = useRef<number | null>(null);

  const reduced = systemReduced || fallbackMode;

  const go = useCallback((target: number) => {
    setIndex((prev) => {
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, target));
      if (clamped !== prev) {
        setDirection(clamped > prev ? 1 : -1);
      }
      return clamped;
    });
  }, []);

  const next = useCallback(() => {
    setIndex((prev) => {
      if (prev >= SLIDES.length - 1) return prev;
      setDirection(1);
      return prev + 1;
    });
  }, []);

  const prev = useCallback(() => {
    setIndex((prev) => {
      if (prev <= 0) return prev;
      setDirection(-1);
      return prev - 1;
    });
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (typeof document === "undefined") return;
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    } else {
      void document.documentElement.requestFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInteractive =
        target &&
        (target.tagName === "BUTTON" ||
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.tagName === "A");

      if (isInteractive && (e.key === " " || e.key === "Enter")) {
        return;
      }
      if (
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA")
      ) {
        return;
      }

      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
        case "PageDown":
        case " ":
          e.preventDefault();
          next();
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
          e.preventDefault();
          prev();
          break;
        case "Home":
          e.preventDefault();
          go(0);
          break;
        case "End":
          e.preventDefault();
          go(SLIDES.length - 1);
          break;
        case "f":
        case "F":
          e.preventDefault();
          toggleFullscreen();
          break;
        case "b":
        case "B":
          e.preventDefault();
          setFallbackMode((v) => !v);
          break;
        case "1":
        case "2":
        case "3":
        case "4":
        case "5":
          e.preventDefault();
          go(Number(e.key) - 1);
          break;
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, go, toggleFullscreen]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 60) {
      if (delta < 0) next();
      else prev();
    }
  };

  const Current = SLIDES[index];
  const progressPct = ((index + 1) / SLIDES.length) * 100;

  return (
    <MotionConfig reducedMotion={reduced ? "always" : "user"}>
      <main
        className="relative h-full w-full overflow-hidden bg-forest-deep select-none"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        aria-label="Presentasi Sinduadi Circular Intelligence"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            style={{ width: 1920, height: 1080, transform: `scale(${scale})` }}
            className="stage-stone relative shrink-0 overflow-hidden"
          >
            {/* Active Slide Stage */}
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.section
                key={index}
                custom={direction}
                initial={
                  reduced ? { opacity: 1 } : { opacity: 0, x: direction * 20 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  reduced ? { opacity: 0 } : { opacity: 0, x: direction * -16 }
                }
                transition={{ duration: reduced ? 0.05 : 0.24, ease: EASE }}
                className="absolute inset-0"
                aria-roledescription="slide"
                aria-label={`Slide ${index + 1} dari ${SLIDES.length}: ${SLIDE_META[index].title}`}
              >
                <Current
                  index={index}
                  reduced={reduced}
                  active
                  fallbackMode={fallbackMode}
                />
              </motion.section>
            </AnimatePresence>

            {/* Serene Minimal Bottom Navigation Bar */}
            <nav
              aria-label="Navigasi presentasi"
              className="pointer-events-none absolute right-24 bottom-5 left-24 z-40 flex items-center justify-between"
            >
              {/* Left: Brand & Chapter Pills */}
              <div className="pointer-events-auto flex items-center gap-4">
                <span className="font-heading text-[15px] font-bold tracking-[-0.01em] text-forest">
                  Sinduadi Circular Intelligence
                </span>
                <span className="h-4 w-px bg-line-strong" aria-hidden />
                <div className="flex items-center gap-1 rounded-full bg-white/75 p-1 border border-line">
                  {SLIDE_META.map((slide, idx) => {
                    const isCurrent = idx === index;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => go(idx)}
                        aria-current={isCurrent ? "step" : undefined}
                        className={`rounded-full px-3 py-1 font-mono text-[13px] font-semibold tracking-[0.04em] transition-colors cursor-pointer ${
                          isCurrent
                            ? "bg-forest text-white"
                            : "text-ink-muted hover:text-forest"
                        }`}
                      >
                        {slide.number} {slide.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Clean Modern Action Controls */}
              <div className="pointer-events-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFallbackMode((v) => !v)}
                  data-active={fallbackMode}
                  title="Mode Statis / Fallback (B)"
                  className="sw-btn flex h-10 items-center gap-2 px-3.5 font-mono text-[13px] font-semibold tracking-[0.05em] uppercase"
                >
                  <Layers className="h-4 w-4" aria-hidden />
                  <span>{fallbackMode ? "Statis: ON" : "Statis"}</span>
                </button>

                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label="Layar penuh (F)"
                  title="Layar Penuh (F)"
                  className="sw-btn flex h-10 w-10 items-center justify-center"
                >
                  {isFullscreen ? (
                    <Minimize2 className="h-4 w-4" aria-hidden />
                  ) : (
                    <Maximize2 className="h-4 w-4" aria-hidden />
                  )}
                </button>

                <button
                  type="button"
                  onClick={prev}
                  disabled={index === 0}
                  aria-label="Slide sebelumnya"
                  className="sw-btn flex h-10 w-10 items-center justify-center disabled:cursor-default disabled:opacity-25"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={next}
                  disabled={index === SLIDES.length - 1}
                  aria-label="Slide berikutnya"
                  className="sw-btn flex h-10 w-10 items-center justify-center disabled:cursor-default disabled:opacity-25"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </nav>

            {/* Full-Width Subtle Progress Line */}
            <div
              className="pointer-events-none absolute right-0 bottom-0 left-0 z-40 h-[4px] bg-line"
              aria-hidden
            >
              <motion.div
                className="h-full bg-leaf"
                initial={false}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: reduced ? 0 : 0.3, ease: EASE }}
              />
            </div>
          </div>
        </div>
      </main>
    </MotionConfig>
  );
}

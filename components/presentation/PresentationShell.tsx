"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";

import { useReducedMotion, useStageScale } from "./hooks";
import Slide01Ecosystem from "./slides/Slide01Ecosystem";
import Slide02Challenge from "./slides/Slide02Challenge";
import Slide03Solution from "./slides/Slide03Solution";
import Slide04Demo from "./slides/Slide04Demo";
import Slide05Impact from "./slides/Slide05Impact";

export type SlideProps = { index: number; reduced: boolean; active?: boolean };

const SLIDES: React.ComponentType<SlideProps>[] = [
  Slide01Ecosystem,
  Slide02Challenge,
  Slide03Solution,
  Slide04Demo,
  Slide05Impact,
];

export default function PresentationShell() {
  const reduced = useReducedMotion();
  const scale = useStageScale();
  const [index, setIndex] = useState(0);

  const go = useCallback((i: number) => {
    setIndex(Math.max(0, Math.min(SLIDES.length - 1, i)));
  }, []);

  const next = useCallback(
    () => setIndex((i) => Math.min(SLIDES.length - 1, i + 1)),
    [],
  );
  const prev = useCallback(() => setIndex((i) => Math.max(0, i - 1)), []);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void document.documentElement.requestFullscreen();
    }
  }, []);

  // Silent keyboard navigation — zero visual chrome so 100% of the stage belongs to content
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "BUTTON" ||
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "A")
      ) {
        if (e.key === " " || e.key === "Enter") return;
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
          toggleFullscreen();
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, go, toggleFullscreen]);

  const Current = SLIDES[index];

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative h-full w-full overflow-hidden bg-clay">
        {/* Scaled 16:9 content-pure stage */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            style={{ width: 1920, height: 1080, transform: `scale(${scale})` }}
            className="relative shrink-0 overflow-hidden bg-clay"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Current index={index} reduced={reduced} active />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>
    </MotionConfig>
  );
}

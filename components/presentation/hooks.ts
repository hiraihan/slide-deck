"use client";

import { useEffect, useState } from "react";

/** Media-query-backed reduced motion flag, with SSR-default false. */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

/** So the 1920×1080 logical canvas to the viewport, preserving 16:9. */
export function useStageScale(logicalW = 1920, logicalH = 1080) {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const onResize = () => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      setScale(Math.min(w / logicalW, h / logicalH));
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [logicalW, logicalH]);
  return scale;
}

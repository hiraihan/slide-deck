"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./hooks";

export default function AnimatedNumber({
  value,
  duration = 900,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
  reduced: reducedProp = false,
}: {
  value: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  reduced?: boolean;
}) {
  const systemReduced = useReducedMotion();
  const reduced = systemReduced || reducedProp;
  const [display, setDisplay] = useState(reduced ? value : 0);
  const currentRef = useRef(reduced ? value : 0);
  const raf = useRef<number>(0);

  useEffect(() => {
    if (reduced) {
      currentRef.current = value;
      return;
    }
    const from = currentRef.current;
    const delta = value - from;
    if (Math.abs(delta) < 0.0001) return;

    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = from + delta * eased;
      currentRef.current = next;
      setDisplay(next);
      if (t < 1) {
        raf.current = requestAnimationFrame(tick);
      } else {
        currentRef.current = value;
        setDisplay(value);
      }
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [value, duration, reduced]);

  const shown = reduced ? value : display;

  return (
    <span className={className}>
      {prefix}
      {shown.toFixed(decimals)}
      {suffix}
    </span>
  );
}

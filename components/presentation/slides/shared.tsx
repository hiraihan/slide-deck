"use client";

import { motion } from "framer-motion";

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Headline({
  children,
  className = "",
  delay = 0.02,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.h1
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, delay, ease: EASE }}
      className={`font-heading font-semibold leading-[1.02] tracking-[-0.025em] text-ink ${className}`}
    >
      {children}
    </motion.h1>
  );
}

export function Sub({
  children,
  className = "",
  delay = 0.06,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, delay, ease: EASE }}
      className={`text-[26px] font-normal leading-[1.4] text-ink-soft ${className}`}
    >
      {children}
    </motion.p>
  );
}

export function Float({
  children,
  className = "",
  delay = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(delay, 0.18), ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function NeuWell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`neu-inset rounded-[28px] ${className}`}>{children}</div>
  );
}

export function NeuPanel({
  children,
  className = "",
  large = false,
}: {
  children: React.ReactNode;
  className?: string;
  large?: boolean;
}) {
  return (
    <div
      className={`${large ? "neu-raised-lg" : "neu-raised"} rounded-[28px] ${className}`}
    >
      {children}
    </div>
  );
}

export function TakeawayStrip({
  text,
  accent,
  delay = 0.45,
}: {
  text: React.ReactNode;
  accent?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className="neu-inset flex items-center gap-5 rounded-full px-9 py-4"
    >
      <span className="neu-raised-sm flex h-4 w-4 shrink-0 items-center justify-center rounded-full">
        <span
          className={`h-2 w-2 rounded-full ${accent === "olive" ? "bg-olive" : "bg-terracotta"}`}
        />
      </span>
      <p className="text-[21px] font-medium leading-snug text-ink">{text}</p>
    </motion.div>
  );
}

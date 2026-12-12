"use client";

import { motion } from "framer-motion";

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export type SlideMeta = {
  id: string;
  number: string;
  shortLabel: string;
  sectionLabel: string;
  title: string;
};

export const SLIDE_META: SlideMeta[] = [
  {
    id: "challenge",
    number: "01",
    shortLabel: "Tantangan",
    sectionLabel: "01 · THE CHALLENGE · TIMBULAN SAMPAH SINDUADI",
    title: "Timbulan 24–30 Ton/Hari vs Kapasitas 5 Ton/Hari",
  },
  {
    id: "strengthen",
    number: "02",
    shortLabel: "Memperkuat",
    sectionLabel: "02 · POSITIONING · FONDASI DESA + LAPISAN DIGITAL",
    title: "Kami Tidak Menggantikan, Kami Memperkuat",
  },
  {
    id: "solution",
    number: "03",
    shortLabel: "Solusi",
    sectionLabel: "03 · THE SOLUTION · PLATFORM TERPADU HULU–HILIR",
    title: "Satu Platform dari Penerimaan hingga Pasar",
  },
  {
    id: "ai",
    number: "04",
    shortLabel: "Peran AI",
    sectionLabel: "04 · AI IN ACTION · BANTUAN TERVERIFIKASI MANUSIA",
    title: "Tiga Peran AI dengan Kendali Operator",
  },
  {
    id: "impact",
    number: "05",
    shortLabel: "Dampak",
    sectionLabel: "05 · IMPACT & NEXT STEPS · VALIDASI & MASA DEPAN",
    title: "Validasi Sistem & Rencana Uji Coba",
  },
];

export type SlideProps = {
  index?: number;
  reduced?: boolean;
  active?: boolean;
  fallbackMode?: boolean;
};

export function SlideTopBar({
  section,
  slideNumber,
  total = 5,
  rightBadge,
}: {
  section: string;
  slideNumber: string;
  total?: number;
  rightBadge?: React.ReactNode;
}) {
  return (
    <div className="flex shrink-0 items-center justify-between gap-6 border-b border-line pb-3.5">
      <div className="flex items-center gap-3">
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-leaf" aria-hidden />
        <span className="font-mono text-[14px] font-semibold tracking-[0.11em] uppercase text-ink-soft">
          {section}
        </span>
      </div>

      <div className="flex items-center gap-5">
        {rightBadge}
        <span className="font-mono text-[15px] font-semibold tracking-[0.06em] tabular-nums text-ink-muted">
          {slideNumber} / 0{total}
        </span>
      </div>
    </div>
  );
}

export function SquareBadge({
  label,
  tone = "leaf",
  size = "md",
}: {
  label: string;
  tone?: "leaf" | "terra" | "ochre" | "forest";
  size?: "sm" | "md" | "lg";
}) {
  const bg =
    tone === "terra"
      ? "bg-terra text-white"
      : tone === "ochre"
        ? "bg-ochre text-white"
        : tone === "forest"
          ? "bg-forest text-white"
          : "bg-leaf text-white";

  const dims =
    size === "lg"
      ? "h-[84px] w-[84px] rounded-2xl text-[46px]"
      : size === "sm"
        ? "h-[40px] w-[40px] rounded-lg text-[18px]"
        : "h-[60px] w-[60px] rounded-xl text-[30px]";

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center font-heading font-bold tracking-[-0.03em] leading-none tabular-nums ${bg} ${dims}`}
    >
      {label}
    </span>
  );
}

export function Headline({
  children,
  className = "",
  delay = 0.02,
  reduced = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  reduced?: boolean;
}) {
  return (
    <motion.h1
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 0.36, delay: reduced ? 0 : delay, ease: EASE }}
      className={`font-heading font-bold leading-[1.06] tracking-[-0.03em] text-forest ${className}`}
    >
      {children}
    </motion.h1>
  );
}

export function SerifAccent({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`font-heading font-medium tracking-[-0.02em] ${className}`}>
      {children}
    </span>
  );
}

export function Float({
  children,
  className = "",
  delay = 0.06,
  reduced = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  reduced?: boolean;
}) {
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduced ? 0 : 0.34,
        delay: reduced ? 0 : Math.min(delay, 0.18),
        ease: EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function EditorialTag({
  label,
  tone = "forest",
  className = "",
}: {
  label: string;
  tone?: "forest" | "leaf" | "terra" | "ochre";
  className?: string;
}) {
  const styles =
    tone === "terra"
      ? "border-terra/30 bg-terra-tint text-terra"
      : tone === "ochre"
        ? "border-ochre/35 bg-ochre-tint text-ochre"
        : tone === "leaf"
          ? "border-leaf/30 bg-leaf-tint text-leaf"
          : "border-line-strong bg-white/85 text-forest";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-1 font-mono text-[13px] font-semibold tracking-[0.06em] uppercase ${styles} ${className}`}
    >
      {label}
    </span>
  );
}

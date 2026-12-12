"use client";

import { useState } from "react";
import { ArrowRight, Check, Wrench } from "lucide-react";

import Slide02StrengthenIso, {
  type StrengthenHighlight,
} from "../illustrations/Slide02StrengthenIso";
import {
  EditorialTag,
  Float,
  Headline,
  SerifAccent,
  type SlideProps,
  SlideTopBar,
} from "./shared";

const EXISTING_STRENGTHS = [
  {
    title: "TPST Sindu Mandiri (BUMDes)",
    detail: "conveyor, maggot, kompos",
  },
  {
    title: "TPS3R Gumregah",
    detail: "dana Kotaku Rp 1 M",
  },
  {
    title: "Tuwanggana",
    detail: "melibatkan penyandang disabilitas",
  },
  {
    title: "BISSA! (FEB UGM)",
    detail: "edukasi pilah dari rumah",
  },
  {
    title: "Produk sudah dibuat",
    detail: "paving block, batako, maggot, kompos, pupuk cair",
  },
  {
    title: "Anggaran Rp 1,6 M + 86 petugas",
    detail: "SK DLH 2026",
  },
  {
    title: "Relasi pengepul & mitra kampus UGM",
    detail: "jejaring pasar & pendampingan aktif",
  },
] as const;

const DIGITAL_GAPS: Array<{
  gap: string;
  solution: string;
  highlightKey: StrengthenHighlight;
}> = [
  {
    gap: "Pencatatan manual / kertas",
    solution: "Voice-to-Log AI + Quick-Log (< 30 detik)",
    highlightKey: "voice",
  },
  {
    gap: "Tanpa pelacakan batch",
    solution: "Mass-Balance (input → output → susut → residu)",
    highlightKey: "mass",
  },
  {
    gap: "Dijual sebagai bahan mentah",
    solution: "Circular Provenance (jejak asal-usul & dampak)",
    highlightKey: "provenance",
  },
  {
    gap: "Edukasi satu arah (workshop)",
    solution: "Waste Vision — foto → panduan pilah 24/7",
    highlightKey: "vision",
  },
  {
    gap: "Data tersebar, tidak terpusat",
    solution: "Dashboard + Papan Transparansi Publik",
    highlightKey: "dashboard",
  },
  {
    gap: "Belum ada katalog digital",
    solution: "Katalog + Permintaan Pembelian + Anti-Overselling",
    highlightKey: "catalog",
  },
  {
    gap: 'Belum ada bukti "zero sampah"',
    solution: "Diversion Rate + metrik per padukuhan",
    highlightKey: "diversion",
  },
];

export default function Slide02Strengthen({
  reduced = false,
  fallbackMode = false,
}: SlideProps) {
  const [activeHighlight, setActiveHighlight] =
    useState<StrengthenHighlight>("all");

  const isStatic = reduced || fallbackMode;
  const effectiveHighlight: StrengthenHighlight = fallbackMode
    ? "all"
    : activeHighlight;

  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden px-24 pt-12 pb-24">
      {/* Top Editorial Bar */}
      <SlideTopBar
        section="02 · POSITIONING · FONDASI DESA + LAPISAN DIGITAL"
        slideNumber="02"
        rightBadge={
          <EditorialTag label="Memperkuat Ekosistem Desa" tone="leaf" />
        }
      />

      {/* Slide Headline */}
      <div className="mt-4 flex shrink-0 items-baseline justify-between gap-6">
        <Headline reduced={isStatic} className="text-[48px]">
          Kami Tidak Menggantikan,{" "}
          <SerifAccent className="text-leaf">Kami Memperkuat.</SerifAccent>
        </Headline>
        {!fallbackMode && activeHighlight !== "all" && (
          <button
            type="button"
            onClick={() => setActiveHighlight("all")}
            className="sw-btn shrink-0 rounded-xl px-3.5 py-1.5 font-mono text-[13px] font-semibold uppercase tracking-[0.06em]"
          >
            Tampilkan Semua
          </button>
        )}
      </div>

      {/* Main 3-Column Editorial Grid: Existing | Isometric SVG | Gap -> Solution */}
      <div className="mt-5 grid min-h-0 flex-1 grid-cols-[0.86fr_0.74fr_1.4fr] items-stretch gap-7">
        {/* COLUMN 1: Yang Sudah Berjalan di Sinduadi */}
        <Float
          delay={0.06}
          reduced={isStatic}
          className="sw-card flex min-h-0 flex-col px-5 py-4"
        >
          <div className="flex shrink-0 items-center justify-between gap-2 border-b border-line pb-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-leaf text-white">
                <Check className="h-4 w-4 stroke-[3]" aria-hidden />
              </span>
              <h2 className="font-heading text-[20px] font-extrabold tracking-[-0.02em] text-forest">
                Sudah Berjalan di Sinduadi
              </h2>
            </div>
          </div>

          <ul className="mt-2 flex flex-1 flex-col justify-between divide-y divide-line">
            {EXISTING_STRENGTHS.map((item) => (
              <li
                key={item.title}
                className="flex items-start gap-2.5 py-2.5 first:pt-1.5 last:pb-0.5"
              >
                <span
                  className="mt-2 h-2 w-2 shrink-0 rounded-full bg-leaf"
                  aria-hidden
                />
                <div className="min-w-0 leading-snug">
                  <span className="text-[16px] font-bold text-forest">
                    {item.title}
                  </span>
                  <span className="text-[15px] text-ink-soft">
                    {" "}
                    — {item.detail}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </Float>

        {/* COLUMN 2: Isometric 3D Flat SVG Visual */}
        <Float
          delay={0.1}
          reduced={isStatic}
          className="iso-stage flex min-h-0 flex-col p-3.5"
        >
          <div className="min-h-0 flex-1">
            <Slide02StrengthenIso
              highlight={effectiveHighlight}
              onSelectHighlight={
                fallbackMode ? undefined : setActiveHighlight
              }
              reduced={isStatic}
            />
          </div>
          <p className="mt-1.5 shrink-0 border-t border-line pt-2 text-center font-mono text-[12px] font-semibold tracking-[0.04em] text-ink-muted">
            {fallbackMode
              ? "Fondasi fisik desa diperkuat lapisan digital"
              : "Klik baris gap atau balok digital untuk sorot"}
          </p>
        </Float>

        {/* COLUMN 3: Yang Kami Tambahkan (Gap Digital -> Solusi Kami) */}
        <Float
          delay={0.14}
          reduced={isStatic}
          className="sw-card flex min-h-0 flex-col px-5 py-4"
        >
          <div className="flex shrink-0 items-center justify-between gap-4 border-b border-line pb-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-terra text-white">
                <Wrench className="h-4 w-4" aria-hidden />
              </span>
              <h2 className="font-heading text-[20px] font-extrabold tracking-[-0.02em] text-forest">
                Yang Kami Tambahkan (Gap Digital)
              </h2>
            </div>

            <div className="flex items-center gap-3 font-mono text-[12px] font-semibold uppercase tracking-[0.08em]">
              <span className="text-terra">Gap</span>
              <ArrowRight className="h-3.5 w-3.5 text-ink-muted" aria-hidden />
              <span className="text-leaf">Solusi Kami</span>
            </div>
          </div>

          <div className="mt-2 flex flex-1 flex-col justify-between gap-1">
            {DIGITAL_GAPS.map((row, idx) => {
              const isSelected =
                !fallbackMode && activeHighlight === row.highlightKey;
              return (
                <div
                  key={row.gap}
                  className={
                    idx < DIGITAL_GAPS.length - 1
                      ? "border-b border-line/70 pb-1"
                      : ""
                  }
                >
                  <button
                    type="button"
                    disabled={fallbackMode}
                    onClick={() =>
                      setActiveHighlight(
                        activeHighlight === row.highlightKey
                          ? "all"
                          : row.highlightKey,
                      )
                    }
                    className={`grid w-full grid-cols-[0.82fr_22px_1.18fr] items-center gap-2.5 rounded-xl px-3 py-2 text-left transition-colors cursor-pointer disabled:cursor-default ${
                      isSelected
                        ? "bg-forest text-white shadow-sm"
                        : "hover:bg-paper-soft"
                    }`}
                  >
                    <span
                      className={`text-[15.5px] font-medium leading-snug ${
                        isSelected ? "text-leaf-tint" : "text-ink-muted"
                      }`}
                    >
                      {row.gap}
                    </span>

                    <ArrowRight
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? "text-ochre-soft" : "text-terra"
                      }`}
                      aria-hidden
                    />

                    <span
                      className={`text-[16px] font-bold leading-snug ${
                        isSelected ? "text-white" : "text-forest"
                      }`}
                    >
                      {row.solution}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </Float>
      </div>

      {/* Bottom Line — High-Contrast Thesis Strip */}
      <Float delay={0.18} reduced={isStatic} className="mt-4 shrink-0">
        <div className="flex items-center justify-between gap-6 rounded-2xl bg-forest px-7 py-3.5 text-white">
          <span className="shrink-0 rounded-full bg-leaf px-3.5 py-1 font-mono text-[13px] font-semibold uppercase tracking-[0.12em] text-white">
            INTI POSISI
          </span>
          <p className="flex-1 text-[20px] font-semibold leading-snug tracking-[-0.01em] text-white">
            Warga sudah mengolah sampahnya. Kami membuat mereka bisa{" "}
            <SerifAccent className="text-[23px] text-ochre-soft">
              mencatat, melacak, membuktikan, dan menjual
            </SerifAccent>{" "}
            — secara inklusif &amp; transparan.
          </p>
        </div>
      </Float>
    </div>
  );
}

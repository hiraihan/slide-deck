"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Pause, Play } from "lucide-react";

import Slide02SolutionIso from "../illustrations/Slide02SolutionIso";
import {
  EditorialTag,
  Float,
  Headline,
  SerifAccent,
  type SlideProps,
  SlideTopBar,
} from "./shared";

type StageTone = "terra" | "ochre" | "leaf";

interface StageItem {
  id: string;
  step: string;
  title: string;
  shortLine: string;
  tone: StageTone;
  input: string;
  system: string;
  aiCheck: string;
}

const STAGES: readonly StageItem[] = [
  {
    id: "intake",
    step: "01",
    title: "Penerimaan Sampah",
    shortLine:
      "Asal padukuhan & berat → rekap harian → dibantu suara/foto AI.",
    tone: "terra",
    input: "Padukuhan, berat, status pilah",
    system: "Buku harian terpusat per padukuhan",
    aiCheck: "Input suara & foto + cek operator",
  },
  {
    id: "processing",
    step: "02",
    title: "Pengolahan Batch",
    shortLine:
      "Alokasi BSF & pemilahan → lacak batch & residu → rujuk SOP lokal.",
    tone: "terra",
    input: "Nomor batch, jalur BSF, susut & residu",
    system: "Tautan bahan masuk ke batch aktif",
    aiCheck: "Panduan SOP lokal + kendali manual",
  },
  {
    id: "production",
    step: "03",
    title: "Produksi Sirkular",
    shortLine:
      "Panen maggot, kasgot & paving → realisasi per batch → proyeksi hasil.",
    tone: "ochre",
    input: "Maggot BSF, kasgot, paving, bal plastik",
    system: "Realisasi panen terikat ID batch asal",
    aiCheck: "Proyeksi keluaran + konfirmasi operator",
  },
  {
    id: "inventory",
    step: "04",
    title: "Inventori & Lacak Batch",
    shortLine:
      "Masuk/keluar & opname → saldo fisik real-time → tanya stok instan.",
    tone: "leaf",
    input: "Stok masuk, keluar, stock opname",
    system: "Saldo fisik real-time & jejak audit",
    aiCheck: "Tanya stok aktual + hak akses peran",
  },
  {
    id: "market",
    step: "05",
    title: "Pasar & Nilai Ekonomi",
    shortLine:
      "Katalog & minat pembeli → cocokkan stok & dampak → transaksi manual.",
    tone: "leaf",
    input: "Katalog produk, permintaan pembeli lokal",
    system: "Papan nilai ekonomi & dampak kalurahan",
    aiCheck: "Ringkasan kinerja + transaksi manual",
  },
];

const VILLAGE_FIT = [
  "Web tanpa instalasi",
  "Tombol besar & suara",
  "Input manual tersedia",
  "Bahasa & istilah lokal",
  "Kontrol akses & audit",
] as const;

const TONE_BADGE: Record<StageTone, string> = {
  terra: "bg-terra text-white",
  ochre: "bg-ochre text-white",
  leaf: "bg-leaf text-white",
};

const TONE_TINT: Record<StageTone, string> = {
  terra: "border-terra/25 bg-terra-tint text-terra",
  ochre: "border-ochre/30 bg-ochre-tint text-ochre",
  leaf: "border-leaf/25 bg-leaf-tint text-leaf",
};

export default function Slide02Solution({
  reduced = false,
  fallbackMode = false,
}: SlideProps) {
  const [activeStage, setActiveStage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const isStatic = reduced || fallbackMode;

  useEffect(() => {
    if (!isPlaying || isStatic) return;
    const id = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % STAGES.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [isPlaying, isStatic]);

  const handleSelectStage = (idx: number) => {
    setIsPlaying(false);
    setActiveStage(idx);
  };

  const handleNextStage = () => {
    setIsPlaying(false);
    setActiveStage((prev) => (prev + 1) % STAGES.length);
  };

  const handleTogglePlay = () => {
    if (isStatic) return;
    setIsPlaying((prev) => !prev);
  };

  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden px-24 pt-12 pb-24">
      <SlideTopBar
        section="03 · THE SOLUTION · PLATFORM TERPADU HULU–HILIR"
        slideNumber="03"
        rightBadge={
          fallbackMode ? (
            <EditorialTag
              label="5 Tahap Hulu–Hilir · Cek Manusia"
              tone="leaf"
            />
          ) : (
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleTogglePlay}
                disabled={reduced}
                data-active={isPlaying}
                className="sw-btn-leaf inline-flex items-center gap-2 px-3.5 py-1.5 font-mono text-[13.5px] font-semibold tracking-[0.03em] disabled:cursor-not-allowed disabled:opacity-45"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-4 w-4" aria-hidden />
                    <span>Jeda Alur</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" aria-hidden />
                    <span>Putar Alur</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleNextStage}
                className="sw-btn inline-flex items-center gap-2 px-3.5 py-1.5 font-mono text-[13.5px] font-semibold tracking-[0.03em]"
              >
                <span>Tahap Berikutnya</span>
                <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
            </div>
          )
        }
      />

      <div className="mt-7 grid min-h-0 flex-1 grid-cols-[0.92fr_1.08fr] items-stretch gap-12">
        {/* LEFT COLUMN: Solution Story + 5 Clickable Stages + Village Fit */}
        <div className="flex min-h-0 flex-col justify-between">
          <div className="flex min-h-0 flex-1 flex-col">
            <Headline className="text-[52px]" reduced={isStatic}>
              Satu sistem dari{" "}
              <SerifAccent className="text-leaf">sampah masuk</SerifAccent>{" "}
              hingga pasar.
            </Headline>

            {/* 5 Interactive Stage Cards (Soft Rounded Natural Stone & Forest Contrast) */}
            <Float
              delay={0.06}
              reduced={isStatic}
              className="mt-5 flex min-h-0 flex-1 flex-col justify-center"
            >
              <div
                className={`flex flex-col ${
                  fallbackMode ? "gap-1.5" : "gap-2.5"
                }`}
              >
                {STAGES.map((stage, idx) => {
                  const isSelected = !fallbackMode && idx === activeStage;

                  return (
                    <div
                      key={stage.id}
                      className={`rounded-xl transition-all duration-200 ${
                        isSelected
                          ? "bg-forest text-white shadow-[0_14px_30px_-16px_rgba(18,53,36,0.45)]"
                          : "border border-line bg-white/75 text-forest hover:border-line-strong hover:bg-white"
                      }`}
                    >
                      <button
                        type="button"
                        disabled={fallbackMode}
                        onClick={() => handleSelectStage(idx)}
                        aria-pressed={isSelected}
                        className={`flex w-full items-start gap-4 rounded-xl px-4 text-left transition-colors ${
                          fallbackMode
                            ? "cursor-default py-2.5"
                            : isSelected
                              ? "cursor-pointer py-3.5"
                              : "cursor-pointer py-3"
                        }`}
                      >
                        <span
                          className={`mt-0.5 inline-flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-lg font-heading text-[16px] font-bold tabular-nums ${
                            isSelected || fallbackMode
                              ? TONE_BADGE[stage.tone]
                              : `border ${TONE_TINT[stage.tone]}`
                          }`}
                        >
                          {stage.step}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-3">
                            <span
                              className={`font-heading text-[20.5px] font-bold tracking-[-0.02em] ${
                                isSelected ? "text-white" : "text-forest"
                              }`}
                            >
                              {stage.title}
                            </span>
                            {isSelected && (
                              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/12 px-2.5 py-0.5 font-mono text-[11.5px] font-semibold uppercase tracking-[0.06em] text-leaf-soft">
                                <CheckCircle2
                                  className="h-3.5 w-3.5"
                                  aria-hidden
                                />
                                Cek Manusia
                              </span>
                            )}
                          </div>

                          <p
                            className={`mt-0.5 text-[15px] leading-snug ${
                              isSelected ? "text-paper-soft/90" : "text-ink-soft"
                            }`}
                          >
                            {stage.shortLine}
                          </p>

                          {/* Active Detail Line (or Uniform Compact Line in Fallback Mode) */}
                          {(isSelected || fallbackMode) && (
                            <div
                              className={`mt-2.5 grid grid-cols-3 gap-3.5 border-t pt-2.5 text-[13.5px] leading-snug ${
                                isSelected
                                  ? "border-white/15 text-paper-soft/95"
                                  : "border-line text-ink-soft"
                              }`}
                            >
                              <div>
                                <span
                                  className={`block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] ${
                                    isSelected
                                      ? "text-terra-soft"
                                      : "text-terra"
                                  }`}
                                >
                                  Input
                                </span>
                                <span>{stage.input}</span>
                              </div>
                              <div>
                                <span
                                  className={`block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] ${
                                    isSelected
                                      ? "text-ochre-soft"
                                      : "text-ochre"
                                  }`}
                                >
                                  Sistem
                                </span>
                                <span>{stage.system}</span>
                              </div>
                              <div>
                                <span
                                  className={`block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] ${
                                    isSelected ? "text-leaf-soft" : "text-leaf"
                                  }`}
                                >
                                  Bantuan AI (Cek Manusia)
                                </span>
                                <span>{stage.aiCheck}</span>
                              </div>
                            </div>
                          )}
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </Float>
          </div>

          {/* Village-Fit Proof Strip (Intact, Clean Single Footer Zone) */}
          <Float
            delay={0.12}
            reduced={isStatic}
            className="mt-4 shrink-0 rounded-xl border border-line bg-white/65 px-4 py-3"
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[14.5px] leading-snug text-forest">
              <span className="font-mono text-[12.5px] font-semibold uppercase tracking-[0.08em] text-leaf">
                KONDISI DESA:
              </span>
              {VILLAGE_FIT.map((point, idx) => (
                <span key={point} className="inline-flex items-center gap-2.5">
                  {idx > 0 && (
                    <span className="text-ink-muted" aria-hidden>
                      ·
                    </span>
                  )}
                  <span className="font-medium">{point}</span>
                </span>
              ))}
            </div>
            <p className="mt-1 font-mono text-[12.5px] font-medium text-ink-muted">
              Inti terpadu: Satu catatan operasional &amp; basis SOP lokal ·
              Keputusan akhir tetap di tangan operator.
            </p>
          </Float>
        </div>

        {/* RIGHT COLUMN: Interactive Isometric 3D Flat Solution Diagram */}
        <Float delay={0.1} reduced={isStatic} className="min-h-0 h-full">
          <div className="iso-stage flex h-full flex-col justify-between p-5">
            <div className="flex min-h-0 flex-1 items-center justify-center">
              <Slide02SolutionIso
                activeStage={activeStage}
                onSelectStage={handleSelectStage}
                fallbackMode={fallbackMode}
                reduced={isStatic}
              />
            </div>

            <div className="mt-3 flex shrink-0 items-center justify-between gap-4 border-t border-line pt-3 text-[13.5px] text-ink-muted">
              <span>
                Klik stasiun di diagram atau daftar untuk menelusuri alur data
                hulu–hilir
              </span>
              <span className="shrink-0 rounded-full border border-line bg-white/80 px-3 py-1 font-mono text-[12px] font-semibold uppercase tracking-[0.06em] text-forest">
                {fallbackMode
                  ? "5 STASIUN · SEMUA AKTIF"
                  : `TAHAP ${STAGES[activeStage].step} / 05 · ${STAGES[activeStage].title.toUpperCase()}`}
              </span>
            </div>
          </div>
        </Float>
      </div>
    </div>
  );
}

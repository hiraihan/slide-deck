"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ClipboardCheck,
  FlaskConical,
  MapPin,
  Target,
  Terminal,
  Users,
} from "lucide-react";

import AnimatedNumber from "../AnimatedNumber";
import Slide05FutureIso from "../illustrations/Slide05FutureIso";
import {
  EASE,
  EditorialTag,
  Float,
  Headline,
  SerifAccent,
  SlideTopBar,
  type SlideProps,
} from "./shared";

/* -------------------------------------------------------------------------- */
/*                                    DATA                                    */
/* -------------------------------------------------------------------------- */

const TESTED_ITEMS = [
  "Pencatatan, batch produksi, kontrol stok & rekap",
  "RBAC & audit log aktif",
  "Mode manual jalan saat AI mati",
];

const SIMULATED_ITEMS = [
  "Antarmuka 5 modul memakai data simulasi",
  "Belum uji lapangan operator & warga",
  "Timbangan digital, WA otomatis & QRIS masih rencana",
];

type Stage = {
  id: string;
  number: string;
  tabLabel: string;
  title: string;
  statusLabel: string;
  tone: "leaf" | "terra" | "ochre" | "forest";
  fokus: string;
  indikator: string;
  caption: string;
  icon: React.ComponentType<{ className?: string }>;
};

const TIMELINE_STAGES: Stage[] = [
  {
    id: "stage-0",
    number: "0",
    tabLabel: "0 Prototipe",
    title: "Tahap 0 · Prototipe Teruji",
    statusLabel: "Selesai",
    tone: "leaf",
    fokus:
      "Validasi alur data hulu–hilir, RBAC, audit log, evaluasi AI & mode input manual.",
    indikator: "133 pengujian otomatis (pytest) lulus berulang & demo siap ditinjau.",
    caption:
      "Inti backend 133 tes otomatis terverifikasi sebelum terhubung ke operasional lapangan.",
    icon: Terminal,
  },
  {
    id: "stage-1",
    number: "1",
    tabLabel: "1 TPST Kragilan",
    title: "Tahap 1 · Instalasi TPST Kragilan",
    statusLabel: "Langkah Berikutnya",
    tone: "terra",
    fokus:
      "Menghubungkan antarmuka ke backend teruji di lingkungan terbatas TPST Kragilan.",
    indikator:
      "Setoran masuk, rekap harian & stok tercatat konsisten tanpa menghambat pemilahan.",
    caption:
      "Tahap 1: Instalasi terbatas di TPST Kragilan menghubungkan pencatatan harian & stok.",
    icon: MapPin,
  },
  {
    id: "stage-2",
    number: "2",
    tabLabel: "2 Pendampingan Tuwanggana",
    title: "Tahap 2 · Pendampingan Inklusif",
    statusLabel: "Rencana",
    tone: "ochre",
    fokus:
      "Uji langsung tombol besar & input suara bersama operator serta rekan disabilitas Tuwanggana.",
    indikator:
      "Operator mencatat harian secara mandiri, termasuk jalur input manual tanpa AI.",
    caption:
      "Tahap 2: Pendampingan inklusif operator & rekan disabilitas Tuwanggana di stasiun masuk.",
    icon: Users,
  },
  {
    id: "stage-3",
    number: "3",
    tabLabel: "3 Evaluasi Pengelola",
    title: "Tahap 3 · Evaluasi & Perluasan",
    statusLabel: "Gerbang Keputusan",
    tone: "leaf",
    fokus:
      "Meninjau manfaat nyata & kendala operasional bersama pengelola TPST dan kalurahan.",
    indikator:
      "Keputusan bersama untuk perluasan ke 18 padukuhan, revisi fitur, atau penghentian.",
    caption:
      "Tahap 3: Evaluasi bersama pengelola untuk perluasan jaringan sirkular 18 padukuhan.",
    icon: ClipboardCheck,
  },
];

const IMPACT_TARGETS = [
  { label: "Alur Material Terukur", dot: "bg-terra" },
  { label: "Keputusan Berbasis Data", dot: "bg-leaf" },
  { label: "Nilai Ekonomi Sirkular", dot: "bg-ochre" },
];

/* -------------------------------------------------------------------------- */
/*                                 MAIN SLIDE                                 */
/* -------------------------------------------------------------------------- */

export default function Slide05Next({
  reduced = false,
  fallbackMode = false,
}: SlideProps) {
  // Default active = Stage 1 (TPST Kragilan)
  const [activeStageIdx, setActiveStageIdx] = useState(1);
  const currentStage = TIMELINE_STAGES[activeStageIdx];

  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden px-24 pt-12 pb-24">
      {/* Top Bar */}
      <SlideTopBar
        section="05 · IMPACT & NEXT STEPS · VALIDASI & MASA DEPAN"
        slideNumber="05"
        rightBadge={<EditorialTag label="Tahap Prototipe · Belum Siap Deploy" tone="ochre" />}
      />

      {/* Single-Line Editorial Headline */}
      <Headline reduced={reduced} className="mt-3 shrink-0 text-[48px]">
        Validasi Sistem &amp;{" "}
        <SerifAccent className="text-leaf">Rencana Uji Coba</SerifAccent>
      </Headline>

      {/* Spacious 2-Column Editorial Layout */}
      <div className="mt-5 grid min-h-0 flex-1 grid-cols-[1.06fr_0.94fr] items-stretch gap-10">
        {/* LEFT COLUMN: 133 Proof + Tested vs Simulated Matrix + TPST Kragilan Timeline */}
        <Float reduced={reduced} delay={0.06} className="flex min-h-0 flex-col justify-between gap-4">
          {/* Top Block: Hero 133 + Clean 2-Column Matrix */}
          <div className="sw-card px-5 py-4">
            {/* Hero 133 Row */}
            <div className="flex items-center gap-6">
              <AnimatedNumber
                value={133}
                reduced={reduced}
                className="font-heading text-[68px] font-extrabold leading-none tracking-[-0.04em] tabular-nums text-leaf"
              />
              <div className="min-w-0">
                <h2 className="font-heading text-[23px] font-bold leading-tight text-forest">
                  Pengujian Otomatis Backend Lulus (pytest)
                </h2>
                <p className="mt-1 font-mono text-[13.5px] font-medium text-ink-soft">
                  API inti · RBAC &amp; audit log · evaluasi AI · mode manual
                </p>
              </div>
            </div>

            {/* Clean 2-Column Matrix (Crisp hairline divider) */}
            <div className="mt-4 grid grid-cols-2 gap-6 border-t border-line pt-4">
              {/* Sub-Column 1: Sudah Diuji */}
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-leaf" aria-hidden />
                  <h3 className="font-heading text-[18px] font-bold text-forest">
                    Sudah Diuji
                  </h3>
                </div>
                <ul className="mt-2.5 space-y-2">
                  {TESTED_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[15px] font-medium leading-snug text-forest"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sub-Column 2: Masih Simulasi & Rencana */}
              <div className="border-l border-line pl-6">
                <div className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-ochre" aria-hidden />
                  <h3 className="font-heading text-[18px] font-bold text-forest">
                    Masih Simulasi &amp; Rencana
                  </h3>
                </div>
                <ul className="mt-2.5 space-y-2">
                  {SIMULATED_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[15px] leading-snug text-ink-soft"
                    >
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-ochre" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Block: Interactive 4-Stage Timeline TPST Kragilan */}
          <div className="flex min-h-0 flex-1 flex-col justify-end pt-1">
            <div className="mb-2.5 flex items-center justify-between gap-4">
              <span className="flex items-center gap-2 font-mono text-[13px] font-semibold uppercase tracking-[0.09em] text-terra">
                <FlaskConical className="h-4 w-4 shrink-0" aria-hidden />
                Rencana Uji Coba · TPST Kragilan
              </span>
              {!fallbackMode && (
                <span className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-ink-muted">
                  Klik tahap untuk sorot peta
                </span>
              )}
            </div>

            {fallbackMode ? (
              /* Fallback Mode: All 4 Stages Readable Simultaneously */
              <div className="grid grid-cols-2 gap-2.5">
                {TIMELINE_STAGES.map((stage) => (
                  <div
                    key={stage.id}
                    className="sw-card-subtle p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-heading text-[15px] font-bold text-forest">
                        {stage.tabLabel}
                      </span>
                      <span className="font-mono text-[11px] font-semibold uppercase text-leaf">
                        {stage.statusLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-[13.5px] leading-snug text-ink-soft">
                      <strong className="text-forest">Fokus:</strong> {stage.fokus}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              /* Interactive Mode: 4 Horizontal Stage Tabs + Dark Forest Focus Box */
              <div className="flex flex-col gap-3">
                <div
                  role="tablist"
                  aria-label="Tahapan rencana uji coba TPST Kragilan"
                  className="grid grid-cols-4 gap-2"
                >
                  {TIMELINE_STAGES.map((stage, idx) => {
                    const isSelected = activeStageIdx === idx;
                    const Icon = stage.icon;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        data-active={isSelected}
                        onClick={() => setActiveStageIdx(idx)}
                        className="sw-btn flex flex-col items-start justify-between gap-1.5 px-3 py-2.5 text-left"
                      >
                        <div className="flex w-full items-center justify-between">
                          <span
                            className={`font-mono text-[12px] font-semibold ${
                              isSelected ? "text-ochre-soft" : "text-terra"
                            }`}
                          >
                            0{stage.number}
                          </span>
                          <Icon
                            className={`h-3.5 w-3.5 ${
                              isSelected ? "text-leaf-tint" : "text-ink-muted"
                            }`}
                            aria-hidden
                          />
                        </div>
                        <span className="text-[13.5px] font-bold leading-tight">
                          {stage.tabLabel.replace(/^\d+\s*/, "")}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* High-Contrast Dark Forest Focus & Indicator Box */}
                <div className="rounded-2xl bg-forest p-5 text-white shadow-[0_14px_30px_-18px_rgba(18,53,36,0.45)]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentStage.id}
                      initial={reduced ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: reduced ? 0 : 0.2, ease: EASE }}
                      className="grid grid-cols-[1fr_1px_1fr] items-start gap-5"
                    >
                      <div>
                        <p className="flex items-center gap-2 font-mono text-[12px] font-semibold uppercase tracking-[0.09em] text-ochre-soft">
                          <FlaskConical className="h-3.5 w-3.5 shrink-0" aria-hidden />
                          Fokus Kegiatan · {currentStage.title}
                        </p>
                        <p className="mt-1.5 text-[15px] font-medium leading-snug text-white">
                          {currentStage.fokus}
                        </p>
                      </div>

                      <span className="h-full min-h-[54px] w-px bg-white/18" aria-hidden />

                      <div>
                        <p className="flex items-center gap-2 font-mono text-[12px] font-semibold uppercase tracking-[0.09em] text-leaf-soft">
                          <Target className="h-3.5 w-3.5 shrink-0" aria-hidden />
                          Indikator Keberhasilan
                        </p>
                        <p className="mt-1.5 text-[15px] font-medium leading-snug text-white/95">
                          {currentStage.indikator}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            )}
          </div>
        </Float>

        {/* RIGHT COLUMN: Reactive 3D Flat Isometric Future Ecosystem Map */}
        <Float
          reduced={reduced}
          delay={0.12}
          className="iso-stage flex min-h-0 flex-col justify-between p-5"
        >
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-line pb-3">
            <span className="font-mono text-[13px] font-semibold uppercase tracking-[0.09em] text-forest">
              GAMBARAN MASA DEPAN · KALURAHAN SINDUADI
            </span>
            <EditorialTag
              label={fallbackMode ? "4 Tahap Sirkular" : currentStage.statusLabel}
              tone={fallbackMode ? "leaf" : currentStage.tone}
            />
          </div>

          <div className="my-2 flex min-h-0 flex-1 items-center justify-center overflow-hidden">
            <Slide05FutureIso
              activeStage={activeStageIdx}
              fallbackMode={fallbackMode}
              reduced={reduced}
              className="h-full max-h-full w-full"
            />
          </div>

          <div className="flex shrink-0 items-center justify-between gap-3 border-t border-line pt-3 text-[14px] font-medium text-ink-soft">
            <span className="truncate">
              {fallbackMode
                ? "Ekosistem sirkular terhubung: 18 padukuhan → TPST Kragilan & Tuwanggana → kolam, kasgot & paving."
                : currentStage.caption}
            </span>
            <span className="shrink-0 font-mono text-[12px] font-semibold uppercase text-leaf">
              TPST KRAGILAN
            </span>
          </div>
        </Float>
      </div>

      {/* Single Closing Footer Strip */}
      <Float
        reduced={reduced}
        delay={0.16}
        className="mt-4 flex shrink-0 items-center justify-between gap-6 rounded-2xl border border-line bg-white/70 px-5 py-3"
      >
        {/* Left: Impact Targets */}
        <div className="flex shrink-0 items-center gap-4">
          <span className="rounded-full bg-forest px-3 py-1 font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-white">
            TARGET DAMPAK
          </span>
          {IMPACT_TARGETS.map((item) => (
            <span
              key={item.label}
              className="flex items-center gap-2 text-[14.5px] font-semibold text-forest"
            >
              <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${item.dot}`} aria-hidden />
              <span>{item.label}</span>
            </span>
          ))}
        </div>

        {/* Right: Editorial Closing Quote */}
        <p className="font-serif text-[19px] font-medium italic text-forest">
          &ldquo;Pengelolaan sampah tidak berhenti saat sampah selesai diolah — nilainya juga perlu dikelola.&rdquo;
        </p>
      </Float>
    </div>
  );
}

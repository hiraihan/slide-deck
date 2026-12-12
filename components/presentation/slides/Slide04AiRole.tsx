"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileSearch,
  Keyboard,
  Leaf,
  Lock,
  MessagesSquare,
  Mic,
  Package,
  Play,
  Recycle,
  RotateCcw,
  ScanSearch,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  UserCheck,
} from "lucide-react";

import Slide04AiIso from "../illustrations/Slide04AiIso";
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

type ModeId = "voice" | "vision" | "rag";

const MODES: {
  id: ModeId;
  num: string;
  label: string;
  sub: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "voice",
    num: "01",
    label: "Suara",
    sub: "Voice-to-Log",
    icon: Mic,
  },
  {
    id: "vision",
    num: "02",
    label: "Gambar",
    sub: "Waste Vision",
    icon: ScanSearch,
  },
  {
    id: "rag",
    num: "03",
    label: "Asisten SOP",
    sub: "RAG",
    icon: MessagesSquare,
  },
];

type VoiceSample = {
  id: string;
  shortLabel: string;
  transcript: string;
  padukuhan: string;
  berat: string;
  kategori: string;
  catatan: string;
};

const VOICE_SAMPLES: VoiceSample[] = [
  {
    id: "pogung",
    shortLabel: "Pogung Kidul 420 kg",
    transcript:
      "Masuk dari Pogung Kidul, organik dapur empat ratus dua puluh kilo, ada plastik campur sedikit.",
    padukuhan: "Pogung Kidul",
    berat: "420 kg",
    kategori: "Organik Dapur",
    catatan: "Plastik campur ringan",
  },
  {
    id: "gemawang",
    shortLabel: "Gemawang 280 kg",
    transcript:
      "Setoran dari Gemawang, botol PET dan kardus terpilah dua ratus delapan puluh kilo, kondisi kering.",
    padukuhan: "Gemawang",
    berat: "280 kg",
    kategori: "Daur Ulang Kering",
    catatan: "Terpilah kering & bersih",
  },
];

type VisionCategory = "Organik" | "Daur Ulang" | "Residu";

type VisionSample = {
  id: "organik" | "sachet";
  label: string;
  score: number;
  scoreLabel: string;
  recommendedCategory: VisionCategory;
  aboveThreshold: boolean;
  statusBanner: string;
  explanation: string;
};

const VISION_SAMPLES: VisionSample[] = [
  {
    id: "organik",
    label: "Sampel A: Organik (0,92)",
    score: 0.92,
    scoreLabel: "0,92",
    recommendedCategory: "Organik",
    aboveThreshold: true,
    statusBanner: "Di Atas 0,70 · Siap Konfirmasi Operator",
    explanation:
      "Model mengusulkan Organik; operator tetap mengonfirmasi sebelum catatan masuk ke log harian.",
  },
  {
    id: "sachet",
    label: "Sampel B: Sachet Basah (0,58 < 0,70)",
    score: 0.58,
    scoreLabel: "0,58",
    recommendedCategory: "Residu",
    aboveThreshold: false,
    statusBanner: "Di Bawah 0,70 · Wajib Verifikasi Manual",
    explanation:
      "Kemasan multilayer basah bernoda organik. Simpan otomatis dikunci hingga operator memilih kategori.",
  },
];

type RagQuery = {
  id: string;
  question: string;
  shortTag: string;
  tone: "leaf" | "ochre" | "terra";
  answer: string;
  citation: string;
  auditLine: string;
  isGuardrail: boolean;
};

const RAG_QUERIES: RagQuery[] = [
  {
    id: "sop-jelantah",
    question: "SOP minyak jelantah?",
    shortTag: "Rujukan SOP",
    tone: "leaf",
    answer:
      "Saring minyak jelantah memakai saringan 100-mesh ke jeriken HDPE 25 L berlabel, catat padukuhan asal serta bobot bersih, lalu simpan di rak teduh berpenampung.",
    citation: "SOP-TPST-04",
    auditLine: "AUDIT #LOG-0418 · tool: read_sop_doc · rbac: operator · ALLOWED (read-only)",
    isGuardrail: false,
  },
  {
    id: "stok-kasgot",
    question: "Stok kasgot siap kirim?",
    shortTag: "Data Inventori",
    tone: "ochre",
    answer:
      "Data inventori simulasi mencatat 42 karung Kompos Organik Kasgot (25 kg/karung) berstatus Siap Kirim dari Batch #KSG-118. Angka ini bersifat simulasi prototipe.",
    citation: "Stok Simulasi: 42 karung (25 kg)",
    auditLine: "AUDIT #LOG-0419 · tool: read_inventory · rbac: operator · ALLOWED (read-only)",
    isGuardrail: false,
  },
  {
    id: "ubah-harga",
    question: "Ubah harga katalog sekarang",
    shortTag: "Uji Guardrail",
    tone: "terra",
    answer:
      "Permintaan ditolak aman. Asisten hanya memiliki akses baca (Read-Only); perubahan harga katalog wajib dilakukan peran berwenang di backend agar tercatat di audit log.",
    citation: "Penolakan Aman RBAC",
    auditLine: "AUDIT #LOG-0420 · action: mutate_catalog · rbac: read_only_ai · DENIED",
    isGuardrail: true,
  },
];

/* -------------------------------------------------------------------------- */
/*                                 MAIN SLIDE                                 */
/* -------------------------------------------------------------------------- */

export default function Slide04AiRole({
  reduced = false,
  fallbackMode = false,
}: SlideProps) {
  const [activeMode, setActiveMode] = useState<ModeId>("voice");

  /* --- Mode 1: Voice-to-Log --- */
  const [voiceIdx, setVoiceIdx] = useState(0);
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);
  const [hasPlayedVoice, setHasPlayedVoice] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState<"draft" | "verified" | "manual">("draft");
  const [manualCategory, setManualCategory] = useState("Organik Dapur");
  const [manualSaved, setManualSaved] = useState(false);
  const voiceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentVoice = VOICE_SAMPLES[voiceIdx];

  useEffect(() => {
    return () => {
      if (voiceTimerRef.current) clearTimeout(voiceTimerRef.current);
    };
  }, []);

  const clearVoiceTimer = () => {
    if (voiceTimerRef.current) {
      clearTimeout(voiceTimerRef.current);
      voiceTimerRef.current = null;
    }
  };

  const handleSelectVoiceSample = (idx: number) => {
    clearVoiceTimer();
    setVoiceIdx(idx);
    setIsPlayingVoice(false);
    setHasPlayedVoice(false);
    setVoiceStatus("draft");
    setManualCategory(VOICE_SAMPLES[idx].kategori);
    setManualSaved(false);
  };

  const handlePlayVoice = () => {
    clearVoiceTimer();
    setVoiceStatus("draft");
    setManualSaved(false);
    if (reduced) {
      setIsPlayingVoice(false);
      setHasPlayedVoice(true);
      return;
    }
    setIsPlayingVoice(true);
    setHasPlayedVoice(false);
    voiceTimerRef.current = setTimeout(() => {
      setIsPlayingVoice(false);
      setHasPlayedVoice(true);
      voiceTimerRef.current = null;
    }, 1200);
  };

  /* --- Mode 2: Waste Vision --- */
  const [visionIdx, setVisionIdx] = useState(0);
  const [selectedVisionCat, setSelectedVisionCat] = useState<VisionCategory>("Organik");
  const [verifiedVisionMap, setVerifiedVisionMap] = useState<
    Record<string, VisionCategory | null>
  >({
    organik: null,
    sachet: null,
  });

  const currentVision = VISION_SAMPLES[visionIdx];
  const verifiedVisionCat = verifiedVisionMap[currentVision.id];

  const handleSelectVisionSample = (idx: number) => {
    setVisionIdx(idx);
    const nextSample = VISION_SAMPLES[idx];
    const existing = verifiedVisionMap[nextSample.id];
    setSelectedVisionCat(existing ?? nextSample.recommendedCategory);
  };

  const handleVerifyVision = () => {
    setVerifiedVisionMap((prev) => ({
      ...prev,
      [currentVision.id]: selectedVisionCat,
    }));
  };

  /* --- Mode 3: RAG Assistant --- */
  const [ragIdx, setRagIdx] = useState(0);
  const currentRag = RAG_QUERIES[ragIdx];

  /* --- Synced Isometric Illustration State --- */
  const isoVerified = fallbackMode
    ? true
    : activeMode === "voice"
      ? voiceStatus === "verified" || manualSaved
      : activeMode === "vision"
        ? Boolean(verifiedVisionCat)
        : !currentRag.isGuardrail;

  const isoGuardrailDenied = !fallbackMode && activeMode === "rag" && currentRag.isGuardrail;

  const isoCaption =
    activeMode === "voice"
      ? isoVerified
        ? "Catatan suara telah disahkan operator & tercatat di log operasional."
        : "Suara diubah AI menjadi draf 4 kolom; menunggu tombol konfirmasi operator."
      : activeMode === "vision"
        ? currentVision.aboveThreshold
          ? "Skor 0,92 melampaui ambang 0,70 — siap dikonfirmasi atau diubah operator."
          : "Skor 0,58 di bawah ambang 0,70 — simpan otomatis dikunci, wajib verifikasi manual."
        : currentRag.isGuardrail
          ? "Permintaan ubah data terblokir perisai RBAC; percobaan tercatat di audit log."
          : "Alur satu arah (Read-Only) membaca SOP-TPST-04 & stok tanpa hak ubah data.";

  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden px-24 pt-12 pb-24">
      {/* Top Bar */}
      <SlideTopBar
        section="04 · AI IN ACTION · PERAN AI & KENDALI MANUSIA"
        slideNumber="04"
        rightBadge={<EditorialTag label="Keputusan Akhir di Tangan Manusia" tone="leaf" />}
      />

      {/* Single-Line Editorial Headline */}
      <Headline reduced={reduced} className="mt-3 shrink-0 text-[48px]">
        Tiga peran AI yang membantu,{" "}
        <SerifAccent className="text-leaf">tetap diverifikasi operator.</SerifAccent>
      </Headline>

      {/* Spacious 2-Column Editorial Layout */}
      <div className="mt-5 grid min-h-0 flex-1 grid-cols-[1.06fr_0.94fr] items-stretch gap-10">
        {/* LEFT COLUMN: 3-Mode Controls + Complete Interactive Proof */}
        <Float reduced={reduced} delay={0.06} className="flex min-h-0 flex-col gap-3.5">
          {fallbackMode ? (
            /* Fallback Mode: All 3 AI Roles Summarized Directly */
            <div className="sw-card flex min-h-0 flex-1 flex-col justify-between divide-y divide-line p-6">
              {/* Row 1: Voice-to-Log */}
              <div className="pb-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-terra font-mono text-[13.5px] font-semibold text-white">
                      01
                    </span>
                    <h2 className="font-heading text-[22px] font-bold text-forest">
                      Suara (Voice-to-Log)
                    </h2>
                  </div>
                  <EditorialTag label="Fallback Manual Aktif" tone="terra" />
                </div>
                <p className="mt-2.5 rounded-xl border border-line bg-paper-soft/80 border-l-[3px] border-l-terra px-3.5 py-2 text-[15px] italic text-forest">
                  &ldquo;Pogung Kidul, organik dapur 420 kg, plastik campur sedikit&rdquo; → Draf 4 kolom (Padukuhan · Berat · Kategori · Catatan).
                </p>
                <p className="mt-2 text-[14px] font-semibold text-leaf">
                  Wajib Konfirmasi Operator sebelum simpan; mode Input Manual selalu tersedia tanpa AI.
                </p>
              </div>

              {/* Row 2: Waste Vision */}
              <div className="py-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-ochre font-mono text-[13.5px] font-semibold text-white">
                      02
                    </span>
                    <h2 className="font-heading text-[22px] font-bold text-forest">
                      Gambar (Waste Vision · Ambang 0,70)
                    </h2>
                  </div>
                  <EditorialTag label="Organik | Daur Ulang | Residu" tone="ochre" />
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-4 text-[15px]">
                  <div className="rounded-xl border border-leaf/20 bg-leaf-tint/70 border-l-[3px] border-l-leaf px-3.5 py-2">
                    <span className="font-mono text-[13px] font-semibold text-leaf">
                      Sampel A · Organik · 0,92 &gt; 0,70
                    </span>
                    <p className="mt-0.5 font-semibold text-forest">Siap konfirmasi operator.</p>
                  </div>
                  <div className="rounded-xl border border-terra/20 bg-terra-tint/75 border-l-[3px] border-l-terra px-3.5 py-2">
                    <span className="font-mono text-[13px] font-semibold text-terra">
                      Sampel B · Sachet Basah · 0,58 &lt; 0,70
                    </span>
                    <p className="mt-0.5 font-semibold text-terra">Wajib verifikasi manual.</p>
                  </div>
                </div>
              </div>

              {/* Row 3: RAG Assistant */}
              <div className="pt-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-leaf font-mono text-[13.5px] font-semibold text-white">
                      03
                    </span>
                    <h2 className="font-heading text-[22px] font-bold text-forest">
                      Asisten SOP &amp; Stok (RAG Read-Only)
                    </h2>
                  </div>
                  <EditorialTag label="RBAC + Audit Log" tone="leaf" />
                </div>
                <div className="mt-2.5 grid grid-cols-3 gap-3 text-[14px] leading-snug text-ink-soft">
                  <div className="rounded-xl border border-line bg-paper-soft/75 p-2.5">
                    <strong className="block text-leaf">SOP Jelantah</strong>
                    Rujukan <strong>SOP-TPST-04</strong>
                  </div>
                  <div className="rounded-xl border border-line bg-paper-soft/75 p-2.5">
                    <strong className="block text-ochre">Stok Kasgot</strong>
                    Simulasi <strong>42 karung (25 kg)</strong>
                  </div>
                  <div className="rounded-xl border border-terra/30 bg-terra-tint/65 p-2.5">
                    <strong className="block text-terra">Ubah Harga Katalog</strong>
                    <strong>Ditolak Aman RBAC</strong>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* 3-Button Crisp Swiss Mode Switcher */}
              <div
                role="tablist"
                aria-label="Pilih tiga peran AI"
                className="grid shrink-0 grid-cols-3 gap-2.5"
              >
                {MODES.map((mode) => {
                  const Icon = mode.icon;
                  const isSelected = activeMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      data-active={isSelected}
                      onClick={() => setActiveMode(mode.id)}
                      className="sw-btn flex items-center justify-center gap-2 px-3 py-2.5 text-left"
                    >
                      <span
                        className={`font-mono text-[13px] font-bold ${
                          isSelected ? "text-ochre-soft" : "text-leaf"
                        }`}
                      >
                        {mode.num}
                      </span>
                      <Icon className="h-4 w-4 shrink-0" aria-hidden />
                      <span className="truncate text-[15px] font-bold">
                        {mode.label}{" "}
                        <span
                          className={`font-normal ${
                            isSelected ? "text-white/80" : "text-ink-muted"
                          }`}
                        >
                          ({mode.sub})
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Clean Interactive Card Panel */}
              <div className="sw-card flex min-h-0 flex-1 flex-col justify-between p-6">
                <AnimatePresence mode="wait">
                  {/* ================= MODE 01: VOICE-TO-LOG ================= */}
                  {activeMode === "voice" && (
                    <motion.div
                      key="voice"
                      initial={reduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: reduced ? 0 : 0.2, ease: EASE }}
                      className="flex min-h-0 flex-1 flex-col justify-between gap-4"
                    >
                      {/* Top: Sample Switcher + Play Simulation Button */}
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-2">
                            {VOICE_SAMPLES.map((sample, idx) => {
                              const active = voiceIdx === idx;
                              return (
                                <button
                                  key={sample.id}
                                  type="button"
                                  data-active={active}
                                  onClick={() => handleSelectVoiceSample(idx)}
                                  className="sw-btn px-3.5 py-1.5 font-mono text-[13px] font-bold"
                                >
                                  {sample.shortLabel}
                                </button>
                              );
                            })}
                          </div>

                          <button
                            type="button"
                            onClick={handlePlayVoice}
                            data-active={isPlayingVoice}
                            className="sw-btn-terra flex items-center gap-2 px-4 py-1.5 text-[14px] font-bold"
                          >
                            {isPlayingVoice ? (
                              <Mic className="h-4 w-4 animate-pulse" aria-hidden />
                            ) : hasPlayedVoice ? (
                              <RotateCcw className="h-4 w-4" aria-hidden />
                            ) : (
                              <Play className="h-4 w-4 fill-current" aria-hidden />
                            )}
                            <span>
                              {isPlayingVoice
                                ? "Memproses Suara..."
                                : hasPlayedVoice
                                  ? "Putar Ulang Suara"
                                  : "Putar Simulasi Suara"}
                            </span>
                          </button>
                        </div>

                        {/* Progress bar for ~1.2s voice extraction */}
                        <div className="h-2 w-full overflow-hidden rounded-full bg-paper-soft">
                          <motion.div
                            key={`${currentVoice.id}-${isPlayingVoice}-${hasPlayedVoice}`}
                            initial={
                              reduced
                                ? false
                                : { width: isPlayingVoice ? "0%" : hasPlayedVoice ? "100%" : "0%" }
                            }
                            animate={{
                              width: isPlayingVoice || hasPlayedVoice ? "100%" : "0%",
                            }}
                            transition={{
                              duration: reduced ? 0 : isPlayingVoice ? 1.2 : 0.25,
                              ease: "linear",
                            }}
                            className={`h-full rounded-full ${
                              voiceStatus === "verified" ? "bg-leaf" : "bg-terra"
                            }`}
                          />
                        </div>

                        {/* Transcript Quote */}
                        <div className="rounded-xl border border-line bg-paper-soft/80 border-l-[3px] border-l-terra px-4 py-3">
                          <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                            Transkrip Ucapan Operator
                          </span>
                          <p className="mt-1 font-heading text-[18px] font-semibold italic leading-snug text-forest">
                            &ldquo;{currentVoice.transcript}&rdquo;
                          </p>
                        </div>
                      </div>

                      {/* Middle: 2x2 Extraction Grid */}
                      <div className="border-y border-line py-4">
                        <div className="mb-3 flex items-center justify-between">
                          <span className="font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-leaf">
                            Ekstraksi AI · 4 Kolom Terstruktur
                          </span>
                          <span
                            className={`font-mono text-[12px] font-bold uppercase ${
                              voiceStatus === "verified" || manualSaved
                                ? "text-leaf"
                                : voiceStatus === "manual"
                                  ? "text-ochre"
                                  : "text-terra"
                            }`}
                          >
                            {voiceStatus === "verified"
                              ? "TERVERIFIKASI ✓"
                              : manualSaved
                                ? "TERSIMPAN MANUAL ✓"
                                : voiceStatus === "manual"
                                  ? "MODE INPUT MANUAL"
                                  : "DRAF MENUNGGU OPERATOR"}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-x-8 gap-y-3.5">
                          {[
                            { label: "Padukuhan", value: currentVoice.padukuhan, cls: "text-forest" },
                            {
                              label: "Berat",
                              value: currentVoice.berat,
                              cls: "text-terra tabular-nums",
                            },
                            {
                              label: "Kategori",
                              value:
                                voiceStatus === "manual" ? manualCategory : currentVoice.kategori,
                              cls: "text-leaf",
                            },
                            { label: "Catatan", value: currentVoice.catatan, cls: "text-ink-soft" },
                          ].map((f) => (
                            <div key={f.label}>
                              <span className="block font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-ink-muted">
                                {f.label}
                              </span>
                              <span
                                className={`mt-0.5 block font-heading text-[22px] font-extrabold leading-tight ${f.cls}`}
                              >
                                {f.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Manual Fallback Bar OR Operator Note */}
                      <div className="min-h-[44px]">
                        {voiceStatus === "manual" ? (
                          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-ochre/35 bg-ochre-tint px-3.5 py-2">
                            <span className="font-mono text-[12px] font-semibold uppercase text-ochre">
                              Fallback Tanpa AI:
                            </span>
                            <div className="flex items-center gap-1.5">
                              {["Organik Dapur", "Daur Ulang Kering", "Residu"].map((cat) => (
                                <button
                                  key={cat}
                                  type="button"
                                  data-active={manualCategory === cat}
                                  onClick={() => {
                                    setManualCategory(cat);
                                    setManualSaved(false);
                                  }}
                                  className="sw-btn px-2.5 py-1 text-[13px] font-bold"
                                >
                                  {cat}
                                </button>
                              ))}
                              <button
                                type="button"
                                onClick={() => setManualSaved(true)}
                                className="sw-btn-leaf px-3 py-1 text-[13px] font-bold"
                              >
                                Simpan
                              </button>
                            </div>
                          </div>
                        ) : (
                          <p className="text-[15px] leading-snug text-ink-soft">
                            {voiceStatus === "verified"
                              ? `Disahkan operator (${currentVoice.padukuhan} · ${currentVoice.berat}) dan dicatat pada audit log simulasi.`
                              : "Operator cukup bicara saat menimbang — draf AI tidak tersimpan otomatis sebelum dikonfirmasi."}
                          </p>
                        )}
                      </div>

                      {/* Bottom: 2 Real Action Buttons */}
                      <div className="grid grid-cols-[1.25fr_0.95fr] gap-3">
                        <button
                          type="button"
                          data-active={voiceStatus === "verified"}
                          onClick={() => {
                            setVoiceStatus("verified");
                            setManualSaved(false);
                          }}
                          className="sw-btn-leaf flex items-center justify-center gap-2 px-4 py-3 text-[16px] font-bold"
                        >
                          <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden />
                          <span>
                            {voiceStatus === "verified"
                              ? "Terverifikasi ✓"
                              : "Konfirmasi Operator"}
                          </span>
                        </button>

                        <button
                          type="button"
                          data-active={voiceStatus === "manual"}
                          onClick={() => {
                            setVoiceStatus(voiceStatus === "manual" ? "draft" : "manual");
                            setManualSaved(false);
                          }}
                          className="sw-btn flex items-center justify-center gap-2 px-4 py-3 text-[15px] font-bold"
                        >
                          <Keyboard className="h-4 w-4 shrink-0" aria-hidden />
                          <span>
                            {voiceStatus === "manual" ? "Kembali ke Draf AI" : "Input Manual"}
                          </span>
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* ================= MODE 02: WASTE VISION ================= */}
                  {activeMode === "vision" && (
                    <motion.div
                      key="vision"
                      initial={reduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: reduced ? 0 : 0.2, ease: EASE }}
                      className="flex min-h-0 flex-1 flex-col justify-between gap-4"
                    >
                      {/* Sample Switcher */}
                      <div className="grid grid-cols-2 gap-3">
                        {VISION_SAMPLES.map((sample, idx) => {
                          const active = visionIdx === idx;
                          return (
                            <button
                              key={sample.id}
                              type="button"
                              data-active={active}
                              onClick={() => handleSelectVisionSample(idx)}
                              className={`${
                                sample.aboveThreshold ? "sw-btn-leaf" : "sw-btn-terra"
                              } flex items-center justify-center gap-2 px-3 py-2.5 text-[14px] font-bold`}
                            >
                              <span
                                className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                                  active
                                    ? "bg-white"
                                    : sample.aboveThreshold
                                      ? "bg-leaf"
                                      : "bg-terra"
                                }`}
                                aria-hidden
                              />
                              <span>{sample.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Horizontal Confidence Score Meter with Crisp 0,70 Threshold */}
                      <div className="border-y border-line py-4">
                        <div className="flex items-baseline justify-between gap-4">
                          <div>
                            <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                              Skor Keyakinan Model (0,00 – 1,00)
                            </span>
                            <div
                              className={`mt-1 flex items-center gap-2 font-heading text-[20px] font-bold ${
                                currentVision.aboveThreshold ? "text-leaf" : "text-terra"
                              }`}
                            >
                              {currentVision.aboveThreshold ? (
                                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden />
                              ) : (
                                <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden />
                              )}
                              <span>{currentVision.statusBanner}</span>
                            </div>
                          </div>
                          <span
                            className={`font-heading text-[44px] font-extrabold leading-none tabular-nums ${
                              currentVision.aboveThreshold ? "text-leaf" : "text-terra"
                            }`}
                          >
                            {currentVision.scoreLabel}
                          </span>
                        </div>

                        {/* Meter Track */}
                        <div className="relative mt-4 pt-6 pb-1">
                          <div
                            style={{ left: "70%" }}
                            className="absolute top-0 -translate-x-1/2 rounded-full bg-forest px-2.5 py-0.5 font-mono text-[11.5px] font-semibold text-white"
                          >
                            Ambang 0,70
                          </div>

                          <div className="relative h-6 w-full overflow-hidden rounded-full border border-line-strong bg-paper-soft">
                            <motion.div
                              key={currentVision.id}
                              initial={reduced ? false : { width: 0 }}
                              animate={{ width: `${currentVision.score * 100}%` }}
                              transition={{ duration: reduced ? 0 : 0.45, ease: EASE }}
                              className={`h-full rounded-l-full ${
                                currentVision.aboveThreshold ? "bg-leaf" : "bg-terra"
                              }`}
                            />
                          </div>

                          <div
                            aria-hidden
                            style={{ left: "70%" }}
                            className="pointer-events-none absolute top-5 bottom-0 w-[2.5px] -translate-x-1/2 rounded-full bg-forest"
                          />
                        </div>

                        <div className="mt-1 flex items-center justify-between font-mono text-[12px] font-bold tabular-nums text-ink-muted">
                          <span>0,00</span>
                          <span>0,50</span>
                          <span>1,00</span>
                        </div>

                        <p className="mt-3 text-[15px] leading-snug text-ink-soft">
                          {currentVision.explanation}
                        </p>
                      </div>

                      {/* 3 Category Buttons + Operator Verification */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-forest">
                            Pilih Kategori Akhir (Kendali Manusia)
                          </span>
                          <span className="text-[14px] font-semibold text-ink-soft">
                            {verifiedVisionCat ? (
                              <strong className="text-leaf">
                                Terverifikasi: {verifiedVisionCat} ✓
                              </strong>
                            ) : (
                              <span className="text-ochre">
                                Terpilih: {selectedVisionCat} · Belum disahkan
                              </span>
                            )}
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                          {(
                            [
                              { name: "Organik" as const, icon: Leaf },
                              { name: "Daur Ulang" as const, icon: Recycle },
                              { name: "Residu" as const, icon: Trash2 },
                            ]
                          ).map(({ name, icon: CatIcon }) => {
                            const isChosen = selectedVisionCat === name;
                            return (
                              <button
                                key={name}
                                type="button"
                                data-active={isChosen}
                                onClick={() => {
                                  setSelectedVisionCat(name);
                                  setVerifiedVisionMap((prev) => ({
                                    ...prev,
                                    [currentVision.id]: null,
                                  }));
                                }}
                                className="sw-btn flex items-center justify-center gap-2 px-3 py-3 text-[15px] font-bold"
                              >
                                <CatIcon className="h-4 w-4 shrink-0" aria-hidden />
                                <span>{name}</span>
                              </button>
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          data-active={Boolean(verifiedVisionCat)}
                          onClick={handleVerifyVision}
                          className="sw-btn-leaf flex w-full items-center justify-center gap-2.5 px-4 py-3 text-[16px] font-bold"
                        >
                          <UserCheck className="h-5 w-5 shrink-0" aria-hidden />
                          <span>
                            {verifiedVisionCat
                              ? `Terverifikasi Operator: ${verifiedVisionCat} ✓`
                              : "Verifikasi Kategori Operator"}
                          </span>
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* ================= MODE 03: RAG ASSISTANT ================= */}
                  {activeMode === "rag" && (
                    <motion.div
                      key="rag"
                      initial={reduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: reduced ? 0 : 0.2, ease: EASE }}
                      className="flex min-h-0 flex-1 flex-col justify-between gap-4"
                    >
                      {/* 3 Quick Question Buttons */}
                      <div>
                        <span className="font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-ink-muted">
                          Pilih Pertanyaan &amp; Uji Guardrail
                        </span>
                        <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                          {RAG_QUERIES.map((item, idx) => {
                            const isSelected = ragIdx === idx;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                data-active={isSelected}
                                onClick={() => setRagIdx(idx)}
                                className={`${
                                  item.isGuardrail ? "sw-btn-terra" : "sw-btn"
                                } flex flex-col justify-between gap-1.5 p-3 text-left`}
                              >
                                <div className="flex items-center justify-between gap-1">
                                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] opacity-80">
                                    {item.shortTag}
                                  </span>
                                  {item.isGuardrail ? (
                                    <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden />
                                  ) : item.tone === "leaf" ? (
                                    <BookOpen className="h-4 w-4 shrink-0" aria-hidden />
                                  ) : (
                                    <Package className="h-4 w-4 shrink-0" aria-hidden />
                                  )}
                                </div>
                                <span className="text-[14px] font-bold leading-snug">
                                  &ldquo;{item.question}&rdquo;
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Grounded Read-Only Answer Box */}
                      <div className="flex flex-1 flex-col justify-between border-y border-line py-4">
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="flex items-center gap-2 font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-forest">
                              {currentRag.isGuardrail ? (
                                <ShieldAlert className="h-4 w-4 text-terra" aria-hidden />
                              ) : (
                                <FileSearch className="h-4 w-4 text-leaf" aria-hidden />
                              )}
                              <span>
                                {currentRag.isGuardrail
                                  ? "Penolakan Aman RBAC"
                                  : "Jawaban Berbasis Dokumen"}
                              </span>
                            </span>
                            <EditorialTag
                              label="Read-Only"
                              tone={currentRag.isGuardrail ? "terra" : "leaf"}
                            />
                          </div>

                          <p className="mt-3 font-heading text-[20px] font-bold text-forest">
                            &ldquo;{currentRag.question}&rdquo;
                          </p>

                          <div
                            className={`mt-3 rounded-xl border-l-[3px] px-4 py-2.5 ${
                              currentRag.isGuardrail
                                ? "border-l-terra bg-terra-tint/65"
                                : currentRag.tone === "leaf"
                                  ? "border-l-leaf bg-leaf-tint/55"
                                  : "border-l-ochre bg-ochre-tint/65"
                            }`}
                          >
                            <p className="text-[16px] leading-relaxed text-forest">
                              {currentRag.answer}
                            </p>
                          </div>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-3">
                          <span
                            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[12.5px] font-semibold ${
                              currentRag.isGuardrail
                                ? "border-terra/35 bg-terra-tint text-terra"
                                : currentRag.tone === "leaf"
                                  ? "border-leaf/35 bg-leaf-tint text-leaf"
                                  : "border-ochre/35 bg-ochre-tint text-ochre"
                            }`}
                          >
                            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden />
                            <span>Sitasi: {currentRag.citation}</span>
                          </span>
                          <span className="flex items-center gap-1.5 font-mono text-[12px] font-medium text-ink-muted">
                            <Lock className="h-3.5 w-3.5 text-leaf" aria-hidden />
                            RBAC backend aktif
                          </span>
                        </div>
                      </div>

                      {/* Crisp Monospace Audit Log Row */}
                      <div
                        className={`flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 font-mono text-[12.5px] ${
                          currentRag.isGuardrail
                            ? "bg-terra text-white"
                            : "bg-forest text-white"
                        }`}
                      >
                        <span className="truncate font-medium">
                          <strong className="mr-2 uppercase tracking-[0.06em] text-ochre-soft">
                            AUDIT LOG:
                          </strong>
                          {currentRag.auditLine}
                        </span>
                        <span className="shrink-0 rounded-md bg-white/15 px-2.5 py-0.5 font-semibold uppercase">
                          {currentRag.isGuardrail ? "DENIED" : "LOGGED"}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          )}
        </Float>

        {/* RIGHT COLUMN: Reactive 3D Flat Isometric AI Illustration */}
        <Float
          reduced={reduced}
          delay={0.12}
          className="iso-stage flex min-h-0 flex-col justify-between p-5"
        >
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-line pb-3">
            <span className="font-mono text-[13px] font-semibold uppercase tracking-[0.09em] text-forest">
              DIAGRAM ISOMETRIK · ALUR KENDALI AI
            </span>
            <EditorialTag
              label={
                activeMode === "rag" && currentRag.isGuardrail
                  ? "Guardrail RBAC Aktif"
                  : isoVerified
                    ? "Terverifikasi Operator"
                    : "Menunggu Verifikasi"
              }
              tone={
                activeMode === "rag" && currentRag.isGuardrail
                  ? "terra"
                  : isoVerified
                    ? "leaf"
                    : "ochre"
              }
            />
          </div>

          <div className="my-2 flex min-h-0 flex-1 items-center justify-center overflow-hidden">
            <Slide04AiIso
              activeMode={activeMode}
              visionSample={currentVision.id}
              verified={isoVerified}
              guardrailDenied={isoGuardrailDenied}
              reduced={reduced}
              className="h-full max-h-full w-full"
            />
          </div>

          <div className="flex shrink-0 items-center justify-between gap-3 border-t border-line pt-3 text-[14px] font-medium text-ink-soft">
            <span className="truncate">{isoCaption}</span>
            <span className="shrink-0 font-mono text-[12px] font-semibold uppercase text-leaf">
              HUMAN-IN-THE-LOOP
            </span>
          </div>
        </Float>
      </div>

      {/* Bottom Slim Development Proof Ribbon */}
      <Float
        reduced={reduced}
        delay={0.16}
        className="sw-card-subtle mt-4 flex shrink-0 items-center justify-between gap-4 px-5 py-2.5 text-[14px]"
      >
        <span className="shrink-0 rounded-full bg-forest px-3.5 py-1 font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-white">
          AI SAAT PENGEMBANGAN
        </span>

        <div className="flex min-w-0 flex-1 items-center justify-between gap-2.5 text-ink-soft">
          <span className="shrink-0 font-semibold text-forest">01 Prompt</span>
          <ArrowRight className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden />
          <span className="shrink-0 font-semibold text-forest">02 Output</span>
          <ArrowRight className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden />
          <span className="truncate">
            <strong className="text-forest">03 Koreksi Tim</strong>{" "}
            (hapus klaim tanpa sumber, status prototipe, label simulasi)
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden />
          <span className="shrink-0">
            <strong className="text-leaf">04 Verifikasi</strong>{" "}
            (133 tes otomatis lulus · RBAC · fallback manual)
          </span>
        </div>
      </Float>
    </div>
  );
}

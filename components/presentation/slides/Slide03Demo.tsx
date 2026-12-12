"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Trash2,
  Factory,
  PackageSearch,
  MessagesSquare,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  MessageCircle,
  ScanSearch,
  Scale,
  ArrowUpRight,
} from "lucide-react";
import { EASE, Headline, Sub, Float, NeuPanel, NeuWell } from "./shared";

interface SlideProps {
  index?: number;
  reduced?: boolean;
  active?: boolean;
}

const DEMO_URL = process.env.NEXT_PUBLIC_DEMO_URL || "";

interface WorkspaceModule {
  id: string;
  name: string;
  summary: string;
  icon: React.ComponentType<{ className?: string }>;
}

const MODULES: WorkspaceModule[] = [
  {
    id: "dashboard",
    name: "Dasbor Operasional",
    summary: "Ringkasan harian alur sampah, stok, dan pendapatan",
    icon: LayoutDashboard,
  },
  {
    id: "waste",
    name: "Inteligensi Sampah",
    summary: "Penerimaan, klasifikasi, dan log fraksi",
    icon: Trash2,
  },
  {
    id: "processing",
    name: "Pengolahan dan Produksi",
    summary: "Batch konversi maggot BSF, kasgot, dan paving",
    icon: Factory,
  },
  {
    id: "inventory",
    name: "Inventori dan Pasar",
    summary: "Katalog, stok, dan pesanan pembeli",
    icon: PackageSearch,
  },
  {
    id: "assistant",
    name: "Asisten AI dan SOP",
    summary: "Tanya-jawab berbasis data operasional dan SOP",
    icon: MessagesSquare,
  },
];

const DASHBOARD_METRICS = [
  {
    label: "Sampah Masuk Hari Ini",
    value: "4,8 t",
    tag: "Simulasi",
    accent: "text-terracotta",
    detail: "Tercatat dari 9 rute padukuhan",
  },
  {
    label: "Pemulihan Organik",
    value: "64%",
    tag: "Simulasi",
    accent: "text-olive",
    detail: "Dialihkan ke biokonversi BSF dan kompos",
  },
  {
    label: "Permintaan Pembeli Aktif",
    value: "12 pesanan",
    tag: "Simulasi",
    accent: "text-amber",
    detail: "Menunggu pemenuhan dari 4 jenis produk",
  },
];

const MATERIAL_STREAMS = [
  {
    label: "Biokonversi Organik",
    share: "64%",
    mass: "3,07 t",
    width: "64%",
    barClass: "bg-olive",
    note: "Organik dapur dan pasar dialirkan ke biopond BSF",
  },
  {
    label: "Fraksi Daur Ulang (PET / Kertas / Logam)",
    share: "21%",
    mass: "1,01 t",
    width: "21%",
    barClass: "bg-amber",
    note: "Polimer pres, kardus gelombang, dan aluminium bekas",
  },
  {
    label: "Minyak Jelantah",
    share: "6%",
    mass: "0,29 t",
    width: "6%",
    barClass: "bg-terracotta",
    note: "Minyak rumah tangga dan warung, tersaring dalam drum tersegel",
  },
  {
    label: "Fraksi Residu",
    share: "9%",
    mass: "0,43 t",
    width: "9%",
    barClass: "bg-ink-muted",
    note: "Material tak terolah disiapkan untuk pengangkutan akhir",
  },
];

const INCOMING_LOADS = [
  {
    padukuhan: "Padukuhan Pogung Kidul: Organik dan Rumah Tangga",
    weight: "1.640 kg",
    cvTag: "Klasifikasi: organik dapur 74%, plastik film 18%",
    status: "Terverifikasi klasifikasi",
    statusColor: "text-olive",
    dotColor: "bg-olive",
    fractions: ["Organik Basah", "Sachet / Film", "Residu"],
  },
  {
    padukuhan: "Padukuhan Gemawang: Plastik dan Kardus Terpilah",
    weight: "1.280 kg",
    cvTag: "Klasifikasi: PET bening 52%, kardus OCC 41%",
    status: "Pemilahan Selesai",
    statusColor: "text-amber",
    dotColor: "bg-amber",
    fractions: ["PET Bening", "Kardus / OCC", "Logam Kaleng"],
  },
  {
    padukuhan: "Padukuhan Kutu Dukuh: Rumah Tangga dan Jelantah",
    weight: "1.120 kg",
    cvTag: "Klasifikasi: organik campur 58%, jeriken minyak tersegel",
    status: "Ditimbang dan dicatat",
    statusColor: "text-terracotta",
    dotColor: "bg-terracotta",
    fractions: ["Minyak Jelantah", "Organik Dapur", "Plastik Keras"],
  },
];

const CONVERSION_BATCHES = [
  {
    title: "Biokonversi Larva BSF",
    subtitle: "Bahan organik menjadi panen maggot",
    batchCode: "Batch #BSF-204",
    stage: "Tahap Pemberian Pakan",
    input: "1.850 kg organik dapur dan pasar terpilah",
    output: "±310 kg proyeksi larva hidup dan kasgot",
    accent: "text-olive",
    pillBg: "bg-olive",
  },
  {
    title: "Pupuk Organik Kasgot",
    subtitle: "Batch kompos yang diayak dan dimatangkan",
    batchCode: "Batch #KSG-118",
    stage: "Pematangan dan Pengemasan",
    input: "920 kg residu BSF dan pangkasan taman",
    output: "540 kg kasgot berkadar air seimbang",
    accent: "text-amber",
    pillBg: "bg-amber",
  },
  {
    title: "Pemulihan Nilai Anorganik",
    subtitle: "Pencetakan paving block dan pengepresan bal terpilah",
    batchCode: "Batch #INV-089",
    stage: "Pencetakan dan Pengepresan",
    input: "680 kg film LDPE, multilayer, dan PET",
    output: "420 paving block dan 3 bal PET pres",
    accent: "text-terracotta",
    pillBg: "bg-terracotta",
  },
];

const PRODUCTS = [
  {
    name: "Pakan Maggot BSF Segar dan Kering",
    unit: "Per kg; karung anyam 5 kg",
    stock: "185 kg tersedia",
    availability: "Tersedia",
    badgeColor: "text-olive",
    dotColor: "bg-olive",
    audience: "Peternak lele dan koperasi unggas",
  },
  {
    name: "Kompos Organik Kasgot",
    unit: "Per karung matang 25 kg",
    stock: "42 karung siap kirim",
    availability: "Siap Kirim",
    badgeColor: "text-olive",
    dotColor: "bg-olive",
    audience: "Kebun urban dan petani padi Sleman",
  },
  {
    name: "Telur Bebek Asin",
    unit: "Per baki (30 butir)",
    stock: "18 baki tersedia",
    availability: "Tersedia",
    badgeColor: "text-amber",
    dotColor: "bg-amber",
    audience: "Ternak bebek pakan maggot · Ritel lokal",
  },
  {
    name: "Paving Block Daur Ulang",
    unit: "Per buah; 20 buah/m²",
    stock: "640 buah siap",
    availability: "Batch Dipesan",
    badgeColor: "text-terracotta",
    dotColor: "bg-terracotta",
    audience: "Gang kalurahan dan halaman",
  },
];

const QA_EXCHANGES = [
  {
    question:
      "Padukuhan mana yang memiliki porsi fraksi residu tertinggi pada penerimaan TPST minggu ini?",
    answer:
      "Catatan TPST menunjukkan Padukuhan Pogung Kidul memiliki porsi residu tertinggi sebesar 13,4%, didominasi sachet multilayer basah yang tercampur sisa makanan. Gemawang terendah pada 6,1% karena pemilahan awal di rumah tangga.",
    source: "Berdasarkan catatan penerimaan dan pemilahan TPST",
  },
  {
    question:
      "Bagaimana SOP Sinduadi untuk menerima dan menyimpan jelantah rumah tangga sebelum dijemput pengepul?",
    answer:
      "Sesuai SOP-TPST-04: saring jelantah masuk memakai saringan 100-mesh ke jeriken HDPE 25 L berlabel, catat padukuhan asal dan bobot bersih di Intelijen Sampah, lalu simpan di rak teduh berpenampung sebelum penjemputan mitra biodiesel.",
    source: "Berdasarkan Basis Pengetahuan SOP Sinduadi",
  },
];

export default function Slide03Demo({ reduced = false }: SlideProps) {
  const [activeTab, setActiveTab] = useState(0);
  const current = MODULES[activeTab];
  const ActiveIcon = current.icon;

  return (
    <div className="absolute inset-0 overflow-hidden bg-clay px-24 py-16 flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-end justify-between gap-8">
        <div>
          <Headline className="text-[66px]">
            Demo Alur Kerja: <span className="text-olive">Pencatatan hingga Penjualan</span>
          </Headline>
          <Sub className="mt-2">
            Prototipe interaktif dengan data simulasi. Pilih modul untuk
            melihat alur kerja.
          </Sub>
        </div>

        {DEMO_URL && (
          <Float delay={0.2}>
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noreferrer"
              className="neu-interactive rounded-full px-6 py-3 text-[18px] font-semibold text-terracotta flex items-center gap-2 shrink-0"
            >
              <span>Buka aplikasi</span>
              <ExternalLink className="h-5 w-5" />
            </a>
          </Float>
        )}
      </div>

      {/* Main Explorer Grid */}
      <div className="grid grid-cols-[490px_1fr] gap-10 flex-1 mt-8 items-stretch min-h-0">
        {/* Left Module Selector Rail */}
        <Float delay={0.22} className="flex flex-col justify-between gap-3.5 h-full">
          {MODULES.map((mod, i) => {
            const Icon = mod.icon;
            const isSelected = activeTab === i;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setActiveTab(i)}
                data-active={isSelected}
                className="neu-interactive rounded-2xl px-6 py-4 text-left flex items-center gap-4 flex-1"
              >
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    isSelected
                      ? "neu-raised-sm text-terracotta"
                      : "neu-inset-sm text-ink-soft"
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p
                      className={`font-heading text-[21px] font-semibold leading-tight ${
                        isSelected ? "text-ink" : "text-ink-soft"
                      }`}
                    >
                      {mod.name}
                    </p>
                    {isSelected && (
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-terracotta" />
                    )}
                  </div>
                  <p className="mt-1 text-[15px] leading-snug text-ink-muted">
                    {mod.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </Float>

        {/* Right Sculpted Workspace Preview */}
        <Float delay={0.3} className="h-full min-h-0">
          <NeuPanel large className="p-10 flex flex-col justify-between h-full">
            {/* Top Header Bar inside Panel */}
            <div className="flex items-center justify-between gap-6">
              <div className="flex items-center gap-5 min-w-0">
                <div className="neu-inset-sm h-14 w-14 shrink-0 rounded-2xl flex items-center justify-center text-terracotta">
                  <ActiveIcon className="h-7 w-7" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-heading text-[34px] font-semibold leading-tight text-ink">
                    {current.name}
                  </h2>
                  <p className="text-[18px] text-ink-soft">{current.summary}</p>
                </div>
              </div>

              <span className="neu-inset-sm rounded-full px-4 py-1.5 text-[15px] font-medium text-ink-muted shrink-0">
                Prototipe Antarmuka · Data Simulasi
              </span>
            </div>

            {/* Substantive Module Content Body */}
            <div className="mt-7 flex-1 min-h-0 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
                  transition={{ duration: reduced ? 0 : 0.28, ease: EASE }}
                  className="flex-1 flex flex-col justify-between gap-6"
                >
                  {activeTab === 0 && (
                    <>
                      {/* 3 Metric Wells */}
                      <div className="grid grid-cols-3 gap-6">
                        {DASHBOARD_METRICS.map((metric) => (
                          <NeuWell key={metric.label} className="p-6 flex flex-col justify-between">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[15px] font-semibold text-ink-soft">
                                {metric.label}
                              </span>
                              <span className="neu-raised-sm rounded-full px-3 py-0.5 text-[13px] font-medium text-ink-muted">
                                {metric.tag}
                              </span>
                            </div>
                            <p
                              className={`mt-3 font-heading text-[44px] font-semibold leading-none tabular-nums ${metric.accent}`}
                            >
                              {metric.value}
                            </p>
                            <p className="mt-2.5 text-[14px] text-ink-muted">
                              {metric.detail}
                            </p>
                          </NeuWell>
                        ))}
                      </div>

                      {/* Carved Material Stream Breakdown Well */}
                      <NeuWell className="p-7 flex-1 flex flex-col justify-center gap-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-heading text-[22px] font-semibold text-ink">
                              Rincian Aliran Material
                            </h3>
                            <p className="text-[15px] text-ink-soft">
                              Proporsi berat material terpilah per jalur pemulihan
                            </p>
                          </div>
                          <span className="neu-raised-sm rounded-full px-4 py-1.5 text-[14px] font-semibold text-olive">
                            91% potensi pengalihan material
                          </span>
                        </div>

                        <div className="space-y-4">
                          {MATERIAL_STREAMS.map((stream) => (
                            <div key={stream.label} className="space-y-1.5">
                              <div className="flex items-baseline justify-between gap-4">
                                <div className="flex items-baseline gap-3">
                                  <span className="text-[16px] font-semibold text-ink">
                                    {stream.label}
                                  </span>
                                  <span className="text-[14px] text-ink-muted">
                                    {stream.note}
                                  </span>
                                </div>
                                <div className="flex items-baseline gap-3 shrink-0 tabular-nums">
                                  <span className="text-[14px] text-ink-muted">
                                    {stream.mass}
                                  </span>
                                  <span className="font-heading text-[18px] font-semibold text-ink">
                                    {stream.share}
                                  </span>
                                </div>
                              </div>
                              <div className="neu-inset-sm h-3.5 w-full rounded-full p-0.5 overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${stream.barClass}`}
                                  style={{ width: stream.width }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </NeuWell>
                    </>
                  )}

                  {activeTab === 1 && (
                    <>
                      <NeuWell className="p-6 flex-1 flex flex-col justify-between gap-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <ScanSearch className="h-5 w-5 text-terracotta" />
                            <h3 className="font-heading text-[22px] font-semibold text-ink">
                              Muatan Padukuhan dan Klasifikasi Visual
                            </h3>
                          </div>
                          <span className="neu-raised-sm rounded-full px-4 py-1 text-[14px] font-medium text-ink-soft">
                            Sinkronisasi timbangan dan kamera
                          </span>
                        </div>

                        <div className="space-y-4 flex-1 flex flex-col justify-center">
                          {INCOMING_LOADS.map((load) => (
                            <div
                              key={load.padukuhan}
                              className="neu-raised-sm rounded-2xl px-6 py-4 flex items-center justify-between gap-6"
                            >
                              <div className="min-w-0 flex-1">
                                <p className="font-heading text-[20px] font-semibold text-ink">
                                  {load.padukuhan}
                                </p>
                                <p className="mt-1 text-[15px] text-ink-soft">
                                  {load.cvTag}
                                </p>
                                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                                  {load.fractions.map((frac) => (
                                    <span
                                      key={frac}
                                      className="neu-inset-sm rounded-full px-3 py-1 text-[13px] font-medium text-ink-soft"
                                    >
                                      {frac}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <div className="text-right shrink-0 flex flex-col items-end gap-2">
                                <div className="flex items-center gap-2 text-ink">
                                  <Scale className="h-4 w-4 text-ink-muted" />
                                  <span className="font-heading text-[26px] font-semibold tabular-nums">
                                    {load.weight}
                                  </span>
                                </div>
                                <span
                                  className={`neu-inset-sm rounded-full px-3.5 py-1 text-[13px] font-semibold flex items-center gap-2 ${load.statusColor}`}
                                >
                                  <span className={`h-2 w-2 rounded-full ${load.dotColor}`} />
                                  {load.status}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </NeuWell>
                    </>
                  )}

                  {activeTab === 2 && (
                    <div className="grid grid-cols-3 gap-6 flex-1">
                      {CONVERSION_BATCHES.map((batch) => (
                        <NeuWell
                          key={batch.batchCode}
                          className="p-6 flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="neu-raised-sm rounded-full px-3 py-1 text-[13px] font-semibold text-ink-soft">
                                {batch.batchCode}
                              </span>
                              <span
                                className={`h-2.5 w-2.5 rounded-full ${batch.pillBg}`}
                              />
                            </div>
                            <h3 className="mt-4 font-heading text-[24px] font-semibold leading-snug text-ink">
                              {batch.title}
                            </h3>
                            <p className="mt-1.5 text-[15px] leading-snug text-ink-soft">
                              {batch.subtitle}
                            </p>
                          </div>

                          <div className="mt-5 space-y-3">
                            <div className="neu-raised-sm rounded-2xl p-4">
                              <p className="text-[14px] font-semibold text-ink-muted">
                                Bahan Baku Masuk
                              </p>
                              <p className="mt-1 text-[16px] font-medium text-ink">
                                {batch.input}
                              </p>
                            </div>
                            <div className="neu-raised-sm rounded-2xl p-4">
                              <p className="text-[14px] font-semibold text-ink-muted">
                                Estimasi Hasil
                              </p>
                              <p className={`mt-1 text-[16px] font-semibold ${batch.accent}`}>
                                {batch.output}
                              </p>
                            </div>
                          </div>

                          <div className="mt-5 neu-inset-sm rounded-full px-4 py-2 flex items-center justify-between">
                            <span className="text-[13px] text-ink-muted">Tahap</span>
                            <span className={`text-[14px] font-semibold ${batch.accent}`}>
                              {batch.stage}
                            </span>
                          </div>
                        </NeuWell>
                      ))}
                    </div>
                  )}

                  {activeTab === 3 && (
                    <>
                      <div className="grid grid-cols-2 gap-5 flex-1">
                        {PRODUCTS.map((product) => (
                          <NeuWell
                            key={product.name}
                            className="p-6 flex flex-col justify-between"
                          >
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <h3 className="font-heading text-[22px] font-semibold leading-snug text-ink">
                                  {product.name}
                                </h3>
                                <p className="mt-1 text-[15px] text-ink-soft">
                                  {product.unit}
                                </p>
                              </div>
                              <span
                                className={`neu-raised-sm rounded-full px-3.5 py-1 text-[13px] font-semibold shrink-0 flex items-center gap-2 ${product.badgeColor}`}
                              >
                                <span
                                  className={`h-2 w-2 rounded-full ${product.dotColor}`}
                                />
                                {product.availability}
                              </span>
                            </div>

                            <div className="mt-4 flex items-center justify-between gap-4 pt-2">
                              <span className="text-[14px] text-ink-muted">
                                {product.audience}
                              </span>
                              <span className="neu-raised-sm rounded-xl px-3.5 py-1.5 text-[14px] font-semibold text-ink shrink-0 tabular-nums">
                                {product.stock}
                              </span>
                            </div>
                          </NeuWell>
                        ))}
                      </div>

                      <NeuWell className="px-6 py-4 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span className="neu-raised-sm h-10 w-10 rounded-xl flex items-center justify-center text-olive">
                            <MessageCircle className="h-5 w-5" />
                          </span>
                          <div>
                            <p className="text-[16px] font-semibold text-ink">
                              Pemesanan Pembeli melalui WhatsApp
                            </p>
                            <p className="text-[14px] text-ink-soft">
                              Pembeli memesan batch yang tersedia dari katalog dan mengonfirmasi pengambilan melalui WhatsApp TPST.
                            </p>
                          </div>
                        </div>
                        <span className="neu-raised-sm rounded-full px-4 py-1.5 text-[14px] font-semibold text-terracotta flex items-center gap-1.5 shrink-0">
                          <CheckCircle2 className="h-4 w-4" />
                          Katalog Tersinkron
                        </span>
                      </NeuWell>
                    </>
                  )}

                  {activeTab === 4 && (
                    <div className="flex-1 flex flex-col justify-between gap-5">
                      {QA_EXCHANGES.map((item) => (
                        <NeuWell
                          key={item.question}
                          className="p-6 flex-1 flex flex-col justify-between gap-4"
                        >
                          <div className="flex items-start gap-4">
                            <span className="neu-raised-sm rounded-full px-3.5 py-1 text-[13px] font-semibold text-terracotta shrink-0 mt-0.5">
                              Operator
                            </span>
                            <p className="font-heading text-[20px] font-semibold leading-snug text-ink">
                              &ldquo;{item.question}&rdquo;
                            </p>
                          </div>

                          <div className="neu-raised-sm rounded-2xl p-5 flex flex-col gap-3">
                            <div className="flex items-center justify-between gap-4">
                              <span className="flex items-center gap-2 text-[14px] font-semibold text-olive">
                                <Sparkles className="h-4 w-4" />
                                Asisten Sirkular Sinduadi
                              </span>
                              <span className="neu-inset-sm rounded-full px-3.5 py-1 text-[13px] font-medium text-ink-muted flex items-center gap-1.5">
                                <ArrowUpRight className="h-3.5 w-3.5 text-terracotta" />
                                {item.source}
                              </span>
                            </div>
                            <p className="text-[16px] leading-relaxed text-ink-soft">
                              {item.answer}
                            </p>
                          </div>
                        </NeuWell>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </NeuPanel>
        </Float>
      </div>
    </div>
  );
}

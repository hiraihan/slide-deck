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
    name: "Operational Dashboard",
    summary: "Unified daily flow, stock & revenue pulse",
    icon: LayoutDashboard,
  },
  {
    id: "waste",
    name: "Waste Intelligence",
    summary: "Padukuhan intake, CV sorting & fraction logs",
    icon: Trash2,
  },
  {
    id: "processing",
    name: "Processing & Production",
    summary: "BSF maggot, kasgot & paving conversion batches",
    icon: Factory,
  },
  {
    id: "inventory",
    name: "Inventory & Marketplace",
    summary: "Product catalog, stock levels & buyer orders",
    icon: PackageSearch,
  },
  {
    id: "assistant",
    name: "AI Assistant & SOP RAG",
    summary: "Grounded Q&A over live data & village SOPs",
    icon: MessagesSquare,
  },
];

const DASHBOARD_METRICS = [
  {
    label: "Intake Recorded Today",
    value: "4.8 t",
    tag: "Demo",
    accent: "text-terracotta",
    detail: "Logged across 9 incoming padukuhan routes",
  },
  {
    label: "Organic Recovery Yield",
    value: "64%",
    tag: "Demo",
    accent: "text-olive",
    detail: "Diverted into BSF bioconversion & compost",
  },
  {
    label: "Active Buyer Requests",
    value: "12 orders",
    tag: "Demo",
    accent: "text-amber",
    detail: "Pending fulfillment across 4 circular SKUs",
  },
];

const MATERIAL_STREAMS = [
  {
    label: "Organic Bioconversion",
    share: "64%",
    mass: "3.07 t",
    width: "64%",
    barClass: "bg-olive",
    note: "Food & market organics routed to BSF bioponds",
  },
  {
    label: "Recyclable Fractions (PET / Paper / Metal)",
    share: "21%",
    mass: "1.01 t",
    width: "21%",
    barClass: "bg-amber",
    note: "Baled polymers, corrugated cardboard & scrap aluminum",
  },
  {
    label: "Used Cooking Oil (Jelantah)",
    share: "6%",
    mass: "0.29 t",
    width: "6%",
    barClass: "bg-terracotta",
    note: "Filtered household & warung oil in sealed drums",
  },
  {
    label: "Residual Fraction",
    share: "9%",
    mass: "0.43 t",
    width: "9%",
    barClass: "bg-ink-muted",
    note: "Non-recoverable rejects prepared for final transfer",
  },
];

const INCOMING_LOADS = [
  {
    padukuhan: "Padukuhan Pogung Kidul — Organic & Household",
    weight: "1,640 kg",
    cvTag: "CV: Kitchen Organic 74% · Film Plastic 18%",
    status: "CV Vision Verified",
    statusColor: "text-olive",
    dotColor: "bg-olive",
    fractions: ["Organik Basah", "Sachet / Film", "Residu"],
  },
  {
    padukuhan: "Padukuhan Gemawang — Sorted Plastic & Cardboard",
    weight: "1,280 kg",
    cvTag: "CV: Clear PET 52% · Corrugated OCC 41%",
    status: "Sorting Complete",
    statusColor: "text-amber",
    dotColor: "bg-amber",
    fractions: ["PET Bening", "Kardus / OCC", "Logam Kaleng"],
  },
  {
    padukuhan: "Padukuhan Kutu Dukuh — Household & Jelantah",
    weight: "1,120 kg",
    cvTag: "CV: Mixed Organic 58% · Sealed Oil Jerrycans",
    status: "Weighed & Logged",
    statusColor: "text-terracotta",
    dotColor: "bg-terracotta",
    fractions: ["Minyak Jelantah", "Organik Dapur", "Plastik Keras"],
  },
];

const CONVERSION_BATCHES = [
  {
    title: "BSF Larvae Bioconversion",
    subtitle: "Organic feedstock to fresh maggot harvest",
    batchCode: "Batch #BSF-204",
    stage: "Active Feeding Stage",
    input: "1,850 kg sorted kitchen & market organics",
    output: "~310 kg projected live larvae + frass",
    accent: "text-olive",
    pillBg: "bg-olive",
  },
  {
    title: "Kasgot Organic Fertilizer",
    subtitle: "Sieved & cured compost batches",
    batchCode: "Batch #KSG-118",
    stage: "Curing & Bagging",
    input: "920 kg BSF residue & garden trimmings",
    output: "540 kg moisture-balanced kasgot",
    accent: "text-amber",
    pillBg: "bg-amber",
  },
  {
    title: "Inorganic Value Recovery",
    subtitle: "Paving block molding & sorted bales",
    batchCode: "Batch #INV-089",
    stage: "Molding & Baling",
    input: "680 kg LDPE film, multi-layer & PET",
    output: "420 paving blocks + 3 pressed PET bales",
    accent: "text-terracotta",
    pillBg: "bg-terracotta",
  },
];

const PRODUCTS = [
  {
    name: "Fresh & Dried BSF Maggot Feed",
    unit: "Per kg · 5 kg woven pack",
    stock: "185 kg available",
    availability: "In Stock",
    badgeColor: "text-olive",
    dotColor: "bg-olive",
    audience: "Catfish farms & poultry cooperatives",
  },
  {
    name: "Kasgot Organic Compost",
    unit: "Per 25 kg cured sack",
    stock: "42 sacks ready",
    availability: "Ready for Dispatch",
    badgeColor: "text-olive",
    dotColor: "bg-olive",
    audience: "Urban gardens & Sleman rice growers",
  },
  {
    name: "Salted Duck Eggs",
    unit: "Per tray (30 eggs)",
    stock: "18 trays available",
    availability: "In Stock",
    badgeColor: "text-amber",
    dotColor: "bg-amber",
    audience: "Maggot-fed village flock · Local retail",
  },
  {
    name: "Recycled Paving Blocks",
    unit: "Per piece · 20 pcs / m²",
    stock: "640 pcs cured",
    availability: "Batch Reserved",
    badgeColor: "text-terracotta",
    dotColor: "bg-terracotta",
    audience: "Village alleyways & yard walkways",
  },
];

const QA_EXCHANGES = [
  {
    question:
      "Which padukuhan showed the highest residual fraction share in this week's TPST intake?",
    answer:
      "TPST intake logs show Padukuhan Pogung Kidul carried the highest residual share at 13.4% (mostly wet multi-layer sachets mixed with food waste). Gemawang stayed lowest at 6.1% due to pre-sorted household bins.",
    source: "Grounded in TPST Intake & Sorting Records",
  },
  {
    question:
      "What is the Sinduadi SOP for receiving and storing household jelantah before collector pickup?",
    answer:
      "Per SOP-TPST-04: strain incoming jelantah through a 100-mesh sieve into labeled 25 L HDPE jerrycans, log origin padukuhan and net kg in Waste Intelligence, and store in the shaded bunded rack prior to biodiesel partner pickup.",
    source: "Grounded in Sinduadi SOP Knowledge Base",
  },
];

export default function Slide04Demo({ reduced = false }: SlideProps) {
  const [activeTab, setActiveTab] = useState(0);
  const current = MODULES[activeTab];
  const ActiveIcon = current.icon;

  return (
    <div className="absolute inset-0 overflow-hidden bg-clay px-24 py-16 flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-end justify-between gap-8">
        <div>
          <Headline className="text-[66px]">
            The Intelligence <span className="text-olive">in Action</span>
          </Headline>
          <Sub className="mt-2">
            Explore the five real workspaces of Sinduadi Circular Intelligence.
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
              <span>Open Live Application</span>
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

              <span className="neu-inset-sm rounded-full px-4 py-1.5 text-[14px] font-medium text-ink-muted shrink-0">
                Illustrative Application View · Demo Data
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
                              Material Stream Breakdown
                            </h3>
                            <p className="text-[15px] text-ink-soft">
                              Share of daily sorted tonnage across recovery pathways
                            </p>
                          </div>
                          <span className="neu-raised-sm rounded-full px-4 py-1.5 text-[14px] font-semibold text-olive">
                            91% Total Diversion Potential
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
                              Incoming Padukuhan Loads &amp; CV Classification
                            </h3>
                          </div>
                          <span className="neu-raised-sm rounded-full px-4 py-1 text-[14px] font-medium text-ink-soft">
                            Scale + Vision Camera Sync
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
                                Input Feedstock
                              </p>
                              <p className="mt-1 text-[16px] font-medium text-ink">
                                {batch.input}
                              </p>
                            </div>
                            <div className="neu-raised-sm rounded-2xl p-4">
                              <p className="text-[14px] font-semibold text-ink-muted">
                                Expected Output
                              </p>
                              <p className={`mt-1 text-[16px] font-semibold ${batch.accent}`}>
                                {batch.output}
                              </p>
                            </div>
                          </div>

                          <div className="mt-5 neu-inset-sm rounded-full px-4 py-2 flex items-center justify-between">
                            <span className="text-[13px] text-ink-muted">Stage</span>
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
                              Direct WhatsApp Buyer Order Integration
                            </p>
                            <p className="text-[14px] text-ink-soft">
                              Buyers reserve available batches directly from the catalog and confirm pickup via TPST WhatsApp dispatch.
                            </p>
                          </div>
                        </div>
                        <span className="neu-raised-sm rounded-full px-4 py-1.5 text-[14px] font-semibold text-terracotta flex items-center gap-1.5 shrink-0">
                          <CheckCircle2 className="h-4 w-4" />
                          Catalog Synced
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
                                Sinduadi Circular Assistant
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

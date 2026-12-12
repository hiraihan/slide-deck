"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, Recycle, Sparkles, Trash2 } from "lucide-react";
import { EASE, Float, Headline, NeuPanel, Sub, TakeawayStrip } from "./shared";

type WingAccent = "terracotta" | "olive";

interface WingConfig {
  accent: WingAccent;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle: string;
  items: readonly string[];
  footerNote: string;
  delay: number;
}

const ACCENT_STYLES: Record<
  WingAccent,
  {
    text: string;
  }
> = {
  terracotta: {
    text: "text-terracotta",
  },
  olive: {
    text: "text-olive",
  },
};

const LEFT_WING: WingConfig = {
  accent: "terracotta",
  icon: Trash2,
  title: "Intelijen Sampah",
  subtitle: "Operasional Hulu & TPST",
  items: [
    "Pencatatan sampah masuk & padukuhan",
    "Catatan klasifikasi & pemilahan",
    "Manajemen batch pengolahan",
    "Pemantauan volume residu",
    "Analitik kapasitas operasional",
  ],
  footerNote: "Mengalirkan catatan operasional langsung ke inti AI",
  delay: 0.16,
};

const RIGHT_WING: WingConfig = {
  accent: "olive",
  icon: Recycle,
  title: "Ekonomi Sirkular",
  subtitle: "Nilai Hilir & Niaga",
  items: [
    "Produksi maggot BSF & kasgot",
    "Inventori stok daur ulang & ternak",
    "Katalog produk komunitas",
    "Permintaan pembelian mitra",
    "Analitik nilai ekonomi",
  ],
  footerNote: "Mengirim sinyal stok & pendapatan ke inti AI",
  delay: 0.24,
};

function WingPanel({
  config,
  reduced,
}: {
  config: WingConfig;
  reduced: boolean;
}) {
  const { icon: Icon, title, subtitle, items, footerNote, accent, delay } =
    config;
  const styles = ACCENT_STYLES[accent];

  return (
    <Float className="relative z-10" delay={reduced ? 0 : delay}>
      <NeuPanel className="relative z-10 flex h-[540px] flex-col justify-between p-9">
        <div className="flex items-center gap-5">
          <div
            className={`neu-inset flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${styles.text}`}
          >
            <Icon className="h-8 w-8" />
          </div>
          <div>
            <h2 className="font-heading text-[32px] font-semibold leading-tight text-ink">
              {title}
            </h2>
            <p className="text-[16px] text-ink-muted">{subtitle}</p>
          </div>
        </div>

        <ul className="space-y-3">
          {items.map((item, idx) => (
            <motion.li
              key={item}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduced ? 0 : 0.4,
                delay: reduced ? 0 : delay + 0.08 + idx * 0.05,
                ease: EASE,
              }}
              className="neu-inset-sm flex items-center gap-3.5 rounded-xl px-5 py-3 text-[20px] font-medium text-ink"
            >
              <Check className={`h-5 w-5 shrink-0 ${styles.text}`} />
              <span>{item}</span>
            </motion.li>
          ))}
        </ul>

        <div
          className={`flex items-center gap-2 text-[16px] font-medium ${styles.text}`}
        >
          <span>{footerNote}</span>
          <ArrowRight className="h-4 w-4 shrink-0" />
        </div>
      </NeuPanel>
    </Float>
  );
}

function ArchitectureConnectors({ reduced }: { reduced: boolean }) {
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      viewBox="0 0 1728 560"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <marker
          id="flow-arrow-terracotta"
          viewBox="0 0 10 10"
          refX="7"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 9 5 L 0 9 z" fill="#b54d25" />
        </marker>
        <marker
          id="flow-arrow-olive"
          viewBox="0 0 10 10"
          refX="7"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 9 5 L 0 9 z" fill="#3e5e44" />
        </marker>
      </defs>

      {/* Left Wing -> Center AI Core */}
      <motion.path
        d="M 674 210 L 728 210"
        stroke="#b54d25"
        strokeWidth="2.75"
        strokeLinecap="round"
        className="flow-line"
        markerEnd="url(#flow-arrow-terracotta)"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 0.9 }}
        transition={{ duration: reduced ? 0 : 0.6, delay: reduced ? 0 : 0.35 }}
      />
      {/* Center AI Core -> Left Wing */}
      <motion.path
        d="M 728 246 L 674 246"
        stroke="#b54d25"
        strokeWidth="2.75"
        strokeLinecap="round"
        className="flow-line"
        markerEnd="url(#flow-arrow-terracotta)"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 0.65 }}
        transition={{ duration: reduced ? 0 : 0.6, delay: reduced ? 0 : 0.42 }}
      />

      {/* Right Wing -> Center AI Core */}
      <motion.path
        d="M 1054 210 L 1000 210"
        stroke="#3e5e44"
        strokeWidth="2.75"
        strokeLinecap="round"
        className="flow-line"
        markerEnd="url(#flow-arrow-olive)"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 0.9 }}
        transition={{ duration: reduced ? 0 : 0.6, delay: reduced ? 0 : 0.38 }}
      />
      {/* Center AI Core -> Right Wing */}
      <motion.path
        d="M 1000 246 L 1054 246"
        stroke="#3e5e44"
        strokeWidth="2.75"
        strokeLinecap="round"
        className="flow-line"
        markerEnd="url(#flow-arrow-olive)"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 0.65 }}
        transition={{ duration: reduced ? 0 : 0.6, delay: reduced ? 0 : 0.45 }}
      />
    </svg>
  );
}

export default function Slide03Solution({
  reduced = false,
}: {
  index?: number;
  reduced?: boolean;
  active?: boolean;
}) {
  return (
    <div className="absolute inset-0 flex flex-col justify-between overflow-hidden bg-clay px-24 py-16">
      {/* Header */}
      <header>
        <Headline className="text-[66px]" delay={reduced ? 0 : 0.04}>
          Sinduadi Circular{" "}
          <span className="text-terracotta">Intelligence</span>
        </Headline>
        <Sub className="mt-3" delay={reduced ? 0 : 0.12}>
          Satu platform terintegrasi yang menghubungkan pengelolaan sampah,
          produksi sirkular, dan AI berbasis data.
        </Sub>
      </header>

      {/* Tri-Core Architecture Grid */}
      <section className="relative my-auto grid grid-cols-[1fr_340px_1fr] items-center gap-8 py-4">
        <ArchitectureConnectors reduced={reduced} />

        {/* Left Wing: Waste Intelligence */}
        <WingPanel config={LEFT_WING} reduced={reduced} />

        {/* Center Bridge: AI Assistant Core */}
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: reduced ? 0 : 0.6,
            delay: reduced ? 0 : 0.28,
            ease: EASE,
          }}
          className="relative z-10 flex flex-col items-center text-center"
        >
          <div className="neu-raised-lg flex h-[250px] w-[250px] items-center justify-center rounded-full p-6">
            <div className="neu-inset flex h-full w-full flex-col items-center justify-center rounded-full p-4">
              <Sparkles className="h-12 w-12 text-amber" />
              <span className="mt-2 font-heading text-[24px] font-semibold leading-tight text-ink">
                Asisten AI
              </span>
            </div>
          </div>

          <NeuPanel className="mt-6 rounded-2xl px-6 py-4">
            <p className="text-[18px] font-medium leading-snug text-ink">
              Menjawab pertanyaan bahasa alami &amp; menyajikan wawasan
              operasional
            </p>
            <p className="mt-1 text-[15px] text-ink-muted">
              Berbasis data sistem langsung &amp; SOP Sinduadi
            </p>
          </NeuPanel>
        </motion.div>

        {/* Right Wing: Circular Economy */}
        <WingPanel config={RIGHT_WING} reduced={reduced} />
      </section>

      {/* Bottom Footer */}
      <footer className="flex justify-center">
        <TakeawayStrip
          delay={reduced ? 0 : 0.45}
          text="Operasional sampah dan penciptaan nilai ekonomi berjalan pada satu lapisan kecerdasan bersama."
        />
      </footer>
    </div>
  );
}

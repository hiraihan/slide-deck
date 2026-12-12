"use client";

import { motion } from "framer-motion";
import {
  Accessibility,
  ArrowRight,
  BookOpen,
  Check,
  Database,
  Languages,
  LayoutGrid,
  Recycle,
  ShieldCheck,
  Trash2,
  WifiOff,
} from "lucide-react";
import { EASE, Float, Headline, NeuPanel, Sub } from "./shared";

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

const ACCENT_STYLES: Record<WingAccent, { text: string }> = {
  terracotta: { text: "text-terracotta" },
  olive: { text: "text-olive" },
};

const LEFT_WING: WingConfig = {
  accent: "terracotta",
  icon: Trash2,
  title: "Hulu dan TPST",
  subtitle: "Sampah masuk sampai residu",
  items: [
    "Pencatatan sampah masuk per padukuhan",
    "Input suara dan foto berbantuan AI",
    "Pemilahan, batch, dan susut proses",
    "Pencatatan residu, rekap harian, dan analitik",
    "Pencatatan tunggal untuk seluruh operator",
  ],
  footerNote: "Menjadi sumber data operasional",
  delay: 0.16,
};

const RIGHT_WING: WingConfig = {
  accent: "olive",
  icon: Recycle,
  title: "Hilir dan Niaga",
  subtitle: "Produk sampai pembeli",
  items: [
    "Produk maggot, kasgot, dan paving",
    "Stok fisik dan katalog komunitas",
    "Permintaan pembeli dan ketertelusuran produk",
    "Papan dampak publik",
    "Analitik nilai ekonomi kalurahan",
  ],
  footerNote: "Menjadi sumber data niaga",
  delay: 0.24,
};

const CONDITION_CHIPS = [
  { icon: WifiOff, label: "Web tanpa instalasi" },
  { icon: Accessibility, label: "Tombol besar dan input suara" },
  { icon: LayoutGrid, label: "Input manual tersedia" },
  { icon: Languages, label: "Bahasa dan istilah lokal" },
  { icon: ShieldCheck, label: "Kontrol akses dan audit" },
];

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
      <NeuPanel className="relative z-10 flex h-[560px] flex-col justify-between p-9">
        <div className="flex items-center gap-5">
          <div
            className={`neu-inset flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${styles.text}`}
          >
            <Icon className="h-8 w-8" />
          </div>
          <div>
            <h2 className="font-heading text-[34px] font-semibold leading-tight text-ink">
              {title}
            </h2>
            <p className="text-[17px] text-ink-muted">{subtitle}</p>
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
              className="neu-inset-sm flex items-center gap-3.5 rounded-xl px-5 py-3 text-[21px] font-medium text-ink"
            >
              <Check className={`h-5 w-5 shrink-0 ${styles.text}`} />
              <span>{item}</span>
            </motion.li>
          ))}
        </ul>

        <div
          className={`flex items-center gap-2 text-[17px] font-medium ${styles.text}`}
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

export default function Slide02Solution({
  reduced = false,
}: {
  index?: number;
  reduced?: boolean;
  active?: boolean;
}) {
  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden bg-clay px-24 py-16">
      <header>
        <Headline className="text-[64px]" delay={reduced ? 0 : 0.04}>
          Sistem Data Terpadu untuk <span className="text-terracotta">Alur Hulu–Hilir</span>
        </Headline>
        <Sub className="mt-3 max-w-[1500px]" delay={reduced ? 0 : 0.12}>
          Pencatatan sampah masuk, produksi, stok, dan permintaan pembeli berada
          dalam satu alur data yang dapat diakses melalui asisten AI.
        </Sub>
      </header>

      <section className="relative my-auto grid grid-cols-[1fr_340px_1fr] items-center gap-8 py-4">
        <ArchitectureConnectors reduced={reduced} />

        <WingPanel config={LEFT_WING} reduced={reduced} />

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
              <Database className="h-11 w-11 text-amber" />
              <span className="mt-2 font-heading text-[24px] font-semibold leading-tight text-ink">
                Data Terpadu
              </span>
            </div>
          </div>

          <NeuPanel className="mt-6 rounded-2xl px-5 py-4">
            <p className="text-[18px] font-medium leading-snug text-ink">
              Satu catatan operasional, satu basis SOP lokal
            </p>
            <p className="mt-1.5 text-[16px] text-ink-muted">
              Asisten AI menjawab dengan sitasi dan kontrol akses
            </p>
          </NeuPanel>
        </motion.div>

        <WingPanel config={RIGHT_WING} reduced={reduced} />
      </section>

      <Float delay={reduced ? 0 : 0.42}>
        <NeuPanel className="flex items-center gap-7 px-8 py-4">
          <div className="shrink-0">
            <p className="flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[0.15em] text-ink-muted">
              <BookOpen className="h-4 w-4" aria-hidden />
              Kondisi lapangan
            </p>
            <p className="mt-1 text-[18px] font-semibold text-ink">
              Diperhitungkan dalam desain
            </p>
          </div>
          <div className="flex flex-1 flex-wrap items-center justify-end gap-2.5">
            {CONDITION_CHIPS.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="neu-inset-sm flex items-center gap-2 rounded-full px-4 py-2 text-[17px] font-medium text-ink"
              >
                <Icon className="h-4 w-4 text-terracotta" aria-hidden />
                {label}
              </span>
            ))}
          </div>
        </NeuPanel>
      </Float>
    </div>
  );
}

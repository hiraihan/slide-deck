"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bug,
  Factory,
  Filter,
  Package,
  Trash2,
  TrendingUp,
} from "lucide-react";

import AnimatedNumber from "../AnimatedNumber";
import { EASE, Float, Headline, NeuPanel, Sub, TakeawayStrip } from "./shared";

const DIAL_W = 860;
const DIAL_H = 580;
const CX = 430;
const CY = 290;
const R = 186;

type Accent = "terracotta" | "olive";

type StageNode = {
  key: string;
  label: string;
  sub: string;
  accent: Accent;
  icon: React.ComponentType<{ className?: string }>;
};

const NODES: StageNode[] = [
  {
    key: "waste",
    label: "Pengumpulan Sampah",
    sub: "Pasokan sampah rumah tangga & padukuhan",
    accent: "terracotta",
    icon: Trash2,
  },
  {
    key: "sorting",
    label: "Pemilahan",
    sub: "Pemisahan fraksi di sumber & TPST",
    accent: "terracotta",
    icon: Filter,
  },
  {
    key: "processing",
    label: "Pengolahan",
    sub: "Pemulihan material organik & anorganik",
    accent: "terracotta",
    icon: Factory,
  },
  {
    key: "maggot",
    label: "Maggot BSF",
    sub: "Biokonversi & kompos organik kasgot",
    accent: "olive",
    icon: Bug,
  },
  {
    key: "livestock",
    label: "Ternak & Produk",
    sub: "Pakan bebek, telur asin & paving block",
    accent: "olive",
    icon: Package,
  },
  {
    key: "value",
    label: "Nilai Ekonomi",
    sub: "Pendapatan warga yang kembali ke kalurahan",
    accent: "olive",
    icon: TrendingUp,
  },
];

function polarPoint(angleDeg: number, radius: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: CX + radius * Math.cos(rad),
    y: CY + radius * Math.sin(rad),
  };
}

export default function Slide01Ecosystem({
  reduced = false,
}: {
  index?: number;
  reduced?: boolean;
  active?: boolean;
}) {
  const [selected, setSelected] = useState<string>("waste");

  const positions = useMemo(
    () => NODES.map((_, i) => polarPoint(-90 + i * 60, R)),
    [],
  );

  const connectors = useMemo(() => {
    // Trim arc endpoints outside each 84px disc (42px radius + breathing gap)
    // so arrowheads remain clearly visible along the orbital flow.
    const startTrimDeg = 16;
    const endTrimDeg = 17.5;
    const ctrlRadius = R + 28;

    return NODES.map((node, i) => {
      const a0 = -90 + i * 60;
      const a1 = a0 + 60;
      const start = polarPoint(a0 + startTrimDeg, R);
      const end = polarPoint(a1 - endTrimDeg, R);
      const ctrl = polarPoint((a0 + a1) / 2, ctrlRadius);
      const stroke = node.accent === "olive" ? "#3e5e44" : "#b54d25";
      const markerId =
        node.accent === "olive" ? "arrow-olive" : "arrow-terracotta";

      return {
        key: `${node.key}-next`,
        d: `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} Q ${ctrl.x.toFixed(1)} ${ctrl.y.toFixed(1)} ${end.x.toFixed(1)} ${end.y.toFixed(1)}`,
        stroke,
        markerId,
        index: i,
      };
    });
  }, []);

  const activeNode = useMemo(
    () => NODES.find((n) => n.key === selected) ?? NODES[0],
    [selected],
  );
  const ActiveIcon = activeNode.icon;

  return (
    <div className="absolute inset-0 flex flex-col justify-between overflow-hidden bg-clay px-24 py-16">
      {/* Header */}
      <div>
        <Headline className="text-[68px]">
          Ekosistem <span className="text-olive">Sirkular</span> yang Sudah Ada
        </Headline>
        <Sub className="mt-3" delay={0.14}>
          Dari pengumpulan sampah desa di Sinduadi hingga nilai ekonomi nyata bagi warga.
        </Sub>
      </div>

      {/* Main 2-Column Content Grid */}
      <div className="mt-8 grid flex-1 grid-cols-[1.18fr_0.82fr] items-stretch gap-12">
        {/* Left Column: Interactive 6-Stage Circular Economy Dial */}
        <NeuPanel className="relative flex items-center justify-center p-8">
          <div
            className="relative shrink-0"
            style={{ width: DIAL_W, height: DIAL_H }}
          >
            {/* Warm Curved SVG Flow Connectors */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox={`0 0 ${DIAL_W} ${DIAL_H}`}
              aria-hidden="true"
            >
              <defs>
                <marker
                  id="arrow-terracotta"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6.5"
                  markerHeight="6.5"
                  orient="auto"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#b54d25" />
                </marker>
                <marker
                  id="arrow-olive"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6.5"
                  markerHeight="6.5"
                  orient="auto"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#3e5e44" />
                </marker>
              </defs>

              <circle
                cx={CX}
                cy={CY}
                r={R}
                fill="none"
                stroke="#c8beb0"
                strokeWidth="1.5"
                strokeOpacity="0.55"
              />

              {connectors.map((c) => (
                <motion.path
                  key={c.key}
                  d={c.d}
                  fill="none"
                  stroke={c.stroke}
                  strokeWidth="2.75"
                  strokeLinecap="round"
                  className="flow-line"
                  markerEnd={`url(#${c.markerId})`}
                  initial={reduced ? false : { opacity: 0 }}
                  animate={{ opacity: 0.85 }}
                  transition={{
                    duration: reduced ? 0 : 0.75,
                    delay: reduced ? 0 : 0.25 + c.index * 0.08,
                    ease: EASE,
                  }}
                />
              ))}
            </svg>

            {/* Center Carved Well */}
            <div
              className="neu-inset absolute flex h-[210px] w-[210px] flex-col items-center justify-center rounded-full p-5 text-center"
              style={{ left: CX - 105, top: CY - 105 }}
              aria-live="polite"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeNode.key}
                  initial={reduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: reduced ? 0 : 0.2, ease: EASE }}
                  className="flex flex-col items-center"
                >
                  <span
                    className={`neu-raised-sm flex h-11 w-11 items-center justify-center rounded-full ${
                      activeNode.accent === "olive"
                        ? "text-olive"
                        : "text-terracotta"
                    }`}
                  >
                    <ActiveIcon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-3 font-heading text-[20px] font-semibold leading-tight text-ink">
                    {activeNode.label}
                  </h2>
                  <p className="mt-1.5 text-[14px] leading-snug text-ink-soft">
                    {activeNode.sub}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* 6 Interactive Tactile Stage Nodes — labels placed radially outside the orbital ring */}
            {NODES.map((n, i) => {
              const p = positions[i];
              const Icon = n.icon;
              const isSelected = selected === n.key;
              const accentText =
                n.accent === "olive" ? "text-olive" : "text-terracotta";
              const side =
                i === 0
                  ? "top"
                  : i === 3
                    ? "bottom"
                    : i === 1 || i === 2
                      ? "right"
                      : "left";

              return (
                <motion.div
                  key={n.key}
                  initial={reduced ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: reduced ? 0 : 0.36,
                    delay: reduced ? 0 : 0.08 + i * 0.04,
                    ease: EASE,
                  }}
                  className="absolute"
                  style={{
                    left: p.x - 42,
                    top: p.y - 42,
                    width: 84,
                    height: 84,
                  }}
                >
                  <button
                    type="button"
                    data-active={isSelected}
                    aria-pressed={isSelected}
                    aria-label={`${n.label}: ${n.sub}`}
                    onMouseEnter={() => setSelected(n.key)}
                    onFocus={() => setSelected(n.key)}
                    onClick={() => setSelected(n.key)}
                    className="neu-interactive flex h-[84px] w-[84px] cursor-pointer items-center justify-center rounded-full"
                  >
                    <Icon
                      className={`h-8 w-8 transition-colors duration-200 ${
                        isSelected ? accentText : "text-ink-soft"
                      }`}
                    />
                  </button>
                  <button
                    type="button"
                    tabIndex={-1}
                    onMouseEnter={() => setSelected(n.key)}
                    onClick={() => setSelected(n.key)}
                    className={`absolute cursor-pointer text-[16px] font-semibold leading-snug transition-colors duration-200 ${
                      isSelected ? accentText : "text-ink"
                    } ${
                      side === "top"
                        ? "bottom-[96px] left-1/2 w-[180px] -translate-x-1/2 text-center"
                        : side === "bottom"
                          ? "left-1/2 top-[96px] w-[180px] -translate-x-1/2 text-center"
                          : side === "right"
                            ? "left-[98px] top-1/2 w-[165px] -translate-y-1/2 text-left"
                            : "right-[98px] top-1/2 w-[165px] -translate-y-1/2 text-right"
                    }`}
                  >
                    {n.label}
                  </button>
                </motion.div>
              );
            })}
          </div>
        </NeuPanel>

        {/* Right Column: Sourced Ecosystem Metrics & Takeaway */}
        <div className="flex flex-col justify-between gap-5">
          <NeuPanel className="flex flex-1 flex-col justify-between gap-4 p-8">
            <Float delay={reduced ? 0 : 0.25}>
              <div className="neu-inset-sm rounded-2xl p-5">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-heading text-[52px] font-semibold leading-none text-olive">
                    <AnimatedNumber value={5} />
                  </span>
                  <span className="font-heading text-[28px] font-semibold leading-none text-olive">
                    ton/hari
                  </span>
                </div>
                <p className="mt-2.5 text-[18px] font-semibold text-ink">
                  Sampah diolah harian oleh TPST
                </p>
                <p className="mt-1 text-[14px] text-ink-muted">
                  Menurut laporan RRI, Nov 2026
                </p>
              </div>
            </Float>

            <Float delay={reduced ? 0 : 0.34}>
              <div className="neu-inset-sm rounded-2xl p-5">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-heading text-[52px] font-semibold leading-none text-terracotta">
                    <AnimatedNumber value={18} />
                  </span>
                  <span className="font-heading text-[28px] font-semibold leading-none text-terracotta">
                    padukuhan
                  </span>
                </div>
                <p className="mt-2.5 text-[18px] font-semibold text-ink">
                  Padukuhan dalam cakupan layanan sampah
                </p>
                <p className="mt-1 text-[14px] text-ink-muted">
                  Menurut laporan RRI, Nov 2026
                </p>
              </div>
            </Float>

            <Float delay={reduced ? 0 : 0.43}>
              <div className="neu-inset-sm rounded-2xl p-5">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-heading text-[52px] font-semibold leading-none text-amber">
                    24–30
                  </span>
                  <span className="font-heading text-[28px] font-semibold leading-none text-amber">
                    ton/hari
                  </span>
                </div>
                <p className="mt-2.5 text-[18px] font-semibold text-ink">
                  Estimasi total timbulan sampah harian di Sinduadi
                </p>
                <p className="mt-1 text-[14px] text-ink-muted">
                  Estimasi · laporan sama, celah kapasitas untuk ditutup
                </p>
              </div>
            </Float>
          </NeuPanel>

          <TakeawayStrip
            accent="olive"
            delay={reduced ? 0 : 0.5}
            text="Sinduadi sudah menjalankan siklus sirkular ini — kami membuat setiap alurnya terukur dan cerdas."
          />
        </div>
      </div>
    </div>
  );
}

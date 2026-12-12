"use client";

import React from "react";

export type StrengthenHighlight =
  | "all"
  | "voice"
  | "mass"
  | "provenance"
  | "vision"
  | "dashboard"
  | "catalog"
  | "diversion";

interface Slide02StrengthenIsoProps {
  highlight?: StrengthenHighlight;
  onSelectHighlight?: (key: StrengthenHighlight) => void;
  reduced?: boolean;
}

const COS30 = 0.8660254;
const SIN30 = 0.5;

function iso(u: number, v: number, z: number, ox: number, oy: number) {
  return {
    x: ox + (u - v) * COS30,
    y: oy + (u + v) * SIN30 - z,
  };
}

function pts(list: Array<{ x: number; y: number }>) {
  return list.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
}

function IsoBox({
  u,
  v,
  z,
  du,
  dv,
  dz,
  ox,
  oy,
  top,
  left,
  right,
  stroke = "#123524",
  strokeWidth = 1.4,
  opacity = 1,
}: {
  u: number;
  v: number;
  z: number;
  du: number;
  dv: number;
  dz: number;
  ox: number;
  oy: number;
  top: string;
  left: string;
  right: string;
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;
}) {
  const p100 = iso(u + du, v, z, ox, oy);
  const p110 = iso(u + du, v + dv, z, ox, oy);
  const p010 = iso(u, v + dv, z, ox, oy);

  const p001 = iso(u, v, z + dz, ox, oy);
  const p101 = iso(u + du, v, z + dz, ox, oy);
  const p111 = iso(u + du, v + dv, z + dz, ox, oy);
  const p011 = iso(u, v + dv, z + dz, ox, oy);

  return (
    <g
      opacity={opacity}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    >
      <polygon points={pts([p001, p101, p111, p011])} fill={top} />
      <polygon points={pts([p011, p111, p110, p010])} fill={left} />
      <polygon points={pts([p101, p111, p110, p100])} fill={right} />
    </g>
  );
}

const DIGITAL_NODES: Array<{
  key: StrengthenHighlight;
  label: string;
  sub: string;
  u: number;
  v: number;
  tone: "leaf" | "terra" | "ochre" | "forest";
}> = [
  { key: "voice", label: "VOICE", sub: "<30 dtk", u: -82, v: -62, tone: "terra" },
  { key: "mass", label: "BATCH", sub: "Mass-Bal", u: 20, v: -62, tone: "leaf" },
  { key: "vision", label: "VISION", sub: "24/7", u: -82, v: 20, tone: "ochre" },
  { key: "dashboard", label: "DATA", sub: "Publik", u: 20, v: 20, tone: "forest" },
];

const NODE_COLORS = {
  leaf: { top: "#389A63", left: "#237A4B", right: "#175935", badge: "#237A4B" },
  terra: { top: "#E06D47", left: "#C84B24", right: "#983517", badge: "#C84B24" },
  ochre: { top: "#E8A63C", left: "#C87E14", right: "#995E0D", badge: "#C87E14" },
  forest: { top: "#295B42", left: "#17422D", right: "#0E2B1D", badge: "#123524" },
};

export default function Slide02StrengthenIso({
  highlight = "all",
  onSelectHighlight,
  reduced = false,
}: Slide02StrengthenIsoProps) {
  const ox = 215;
  const baseOy = 468;
  const topOy = 224;

  const isNodeFocused = (key: StrengthenHighlight) => {
    if (highlight === "all") return true;
    if (highlight === "provenance" && key === "mass") return true;
    if (highlight === "catalog" && key === "dashboard") return true;
    if (highlight === "diversion" && key === "dashboard") return true;
    return highlight === key;
  };

  return (
    <svg
      viewBox="0 0 430 620"
      className="h-full w-full"
      role="img"
      aria-label="Ilustrasi isometrik dua lapis: fondasi fisik pengelolaan sampah Sinduadi diperkuat lapisan digital di atasnya"
    >
      <defs>
        <clipPath id="s2-base-pill">
          <rect x="0" y="0" width="386" height="42" rx="8" />
        </clipPath>
      </defs>

      {/* Top Architectural Callout */}
      <g>
        <rect x="18" y="16" width="394" height="40" rx="8" fill="#123524" />
        <text
          x="215"
          y="40.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="12"
          fontWeight="600"
          fontFamily="var(--font-plex-mono), monospace"
          letterSpacing="0.8"
        >
          ARSITEKTUR: FONDASI DESA + PENGUAT DIGITAL
        </text>
      </g>

      {/* ================================================================= */}
      {/* LOWER LAYER: FONDASI FISIK YANG SUDAH BERJALAN DI SINDUADI        */}
      {/* ================================================================= */}
      <g>
        {/* Soft Isometric Floor Shadow */}
        <polygon
          points={pts([
            iso(-125, -125, -15, ox + 3, baseOy + 4),
            iso(125, -125, -15, ox + 3, baseOy + 4),
            iso(125, 125, -15, ox + 3, baseOy + 4),
            iso(-125, 125, -15, ox + 3, baseOy + 4),
          ])}
          fill="#123524"
          opacity="0.065"
        />

        {/* Main Physical Ground Slab */}
        <IsoBox
          u={-125}
          v={-125}
          z={0}
          du={250}
          dv={250}
          dz={22}
          ox={ox}
          oy={baseOy}
          top="#F4F7F3"
          left="#C9DBD0"
          right="#A3BEB0"
          stroke="#123524"
          strokeWidth={1.45}
        />

        {/* TPST Sindu Mandiri + TPS3R Gumregah Hangar */}
        <IsoBox
          u={-96}
          v={-92}
          z={22}
          du={92}
          dv={68}
          dz={44}
          ox={ox}
          oy={baseOy}
          top="#237A4B"
          left="#1A5C38"
          right="#123524"
        />
        {/* Roof ridge accent */}
        <IsoBox
          u={-90}
          v={-84}
          z={66}
          du={80}
          dv={52}
          dz={8}
          ox={ox}
          oy={baseOy}
          top="#4CA372"
          left="#237A4B"
          right="#123524"
          strokeWidth={1.2}
        />

        {/* Biopond Maggot & Kompos Beds */}
        <IsoBox
          u={18}
          v={-88}
          z={22}
          du={78}
          dv={32}
          dz={18}
          ox={ox}
          oy={baseOy}
          top="#E5A33C"
          left="#C87E14"
          right="#945B0B"
        />
        <IsoBox
          u={18}
          v={-44}
          z={22}
          du={78}
          dv={32}
          dz={18}
          ox={ox}
          oy={baseOy}
          top="#4CA372"
          left="#237A4B"
          right="#175432"
        />

        {/* Paving Block & Batako Finished Stacks */}
        <IsoBox
          u={-90}
          v={12}
          z={22}
          du={40}
          dv={40}
          dz={24}
          ox={ox}
          oy={baseOy}
          top="#DF9479"
          left="#C84B24"
          right="#943417"
        />
        <IsoBox
          u={-42}
          v={18}
          z={22}
          du={34}
          dv={34}
          dz={18}
          ox={ox}
          oy={baseOy}
          top="#C9D8CF"
          left="#8BA396"
          right="#617B6D"
        />

        {/* Community & Tuwanggana Inclusive Hub Block */}
        <IsoBox
          u={24}
          v={18}
          z={22}
          du={68}
          dv={62}
          dz={28}
          ox={ox}
          oy={baseOy}
          top="#FCF3E1"
          left="#D8C8A9"
          right="#B09F7F"
        />
        {/* Small accent pillar symbolizing 86 petugas + Tuwanggana + UGM */}
        <IsoBox
          u={46}
          v={36}
          z={50}
          du={24}
          dv={24}
          dz={16}
          ox={ox}
          oy={baseOy}
          top="#4CA372"
          left="#237A4B"
          right="#123524"
        />

        {/* Base Layer Label Pill */}
        <g transform="translate(22, 558)">
          <rect
            x="0"
            y="0"
            width="386"
            height="42"
            rx="8"
            fill="rgba(255, 255, 255, 0.92)"
            stroke="rgba(18, 53, 36, 0.18)"
            strokeWidth="1.4"
          />
          <rect
            x="0"
            y="0"
            width="10"
            height="42"
            fill="#237A4B"
            clipPath="url(#s2-base-pill)"
          />
          <text
            x="22"
            y="18"
            fill="#123524"
            fontSize="11.8"
            fontWeight="600"
            fontFamily="var(--font-plex-mono), monospace"
            letterSpacing="0.6"
          >
            LAPISAN 1 · FONDASI FISIK SINDUADI
          </text>
          <text
            x="22"
            y="34"
            fill="#5B7467"
            fontSize="11.5"
            fontWeight="500"
            fontFamily="var(--font-inter), sans-serif"
          >
            TPST · TPS3R · Tuwanggana · BISSA! UGM · 86 Petugas
          </text>
        </g>
      </g>

      {/* ================================================================= */}
      {/* UPWARD AMPLIFIER BEAMS (Lifting Physical -> Digital)              */}
      {/* ================================================================= */}
      <g>
        {[
          { x: 118, y1: 424, y2: 262, color: "#C84B24" },
          { x: 184, y1: 388, y2: 222, color: "#237A4B" },
          { x: 254, y1: 392, y2: 226, color: "#C87E14" },
          { x: 312, y1: 432, y2: 268, color: "#123524" },
        ].map((beam, i) => (
          <g key={i}>
            <line
              x1={beam.x}
              y1={beam.y1}
              x2={beam.x}
              y2={beam.y2}
              stroke={beam.color}
              strokeWidth="2.4"
              strokeDasharray="6 6"
              className={reduced ? "" : "flow-line"}
              opacity="0.85"
            />
            <polygon
              points={`${beam.x - 5},${beam.y2 + 8} ${beam.x},${beam.y2} ${beam.x + 5},${beam.y2 + 8}`}
              fill={beam.color}
            />
          </g>
        ))}

        {/* Middle Bridge Tag */}
        <g transform="translate(115, 314)">
          <rect
            x="0"
            y="0"
            width="200"
            height="30"
            rx="8"
            fill="#123524"
          />
          <text
            x="100"
            y="19"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11.5"
            fontWeight="600"
            fontFamily="var(--font-plex-mono), monospace"
            letterSpacing="0.8"
          >
            + LAPISAN PENGUAT AI
          </text>
        </g>
      </g>

      {/* ================================================================= */}
      {/* UPPER FLOATING LAYER: DIGITAL AMPLIFIER MODULES                   */}
      {/* ================================================================= */}
      <g className={reduced ? "" : "iso-float"}>
        {/* Floating Glassy-Crisp Isometric Frame */}
        <IsoBox
          u={-118}
          v={-118}
          z={0}
          du={236}
          dv={236}
          dz={12}
          ox={ox}
          oy={topOy}
          top="#FFFFFF"
          left="#D7E6DD"
          right="#B7CEBF"
          stroke="#123524"
          strokeWidth={2}
          opacity={0.96}
        />

        {/* Internal Circuit Flow Lines on Top Plane */}
        {(() => {
          const c1 = iso(-46, -26, 13, ox, topOy);
          const c2 = iso(56, -26, 13, ox, topOy);
          const c3 = iso(-46, 56, 13, ox, topOy);
          const c4 = iso(56, 56, 13, ox, topOy);
          return (
            <g stroke="#237A4B" strokeWidth="2.2" fill="none">
              <line
                x1={c1.x}
                y1={c1.y}
                x2={c2.x}
                y2={c2.y}
                className={reduced ? "" : "flow-line-slow"}
              />
              <line
                x1={c1.x}
                y1={c1.y}
                x2={c3.x}
                y2={c3.y}
                className={reduced ? "" : "flow-line-slow"}
              />
              <line
                x1={c2.x}
                y1={c2.y}
                x2={c4.x}
                y2={c4.y}
                className={reduced ? "" : "flow-line-slow"}
              />
              <line
                x1={c3.x}
                y1={c3.y}
                x2={c4.x}
                y2={c4.y}
                className={reduced ? "" : "flow-line-slow"}
              />
            </g>
          );
        })()}

        {/* 4 Interactive Floating Digital Pillars */}
        {DIGITAL_NODES.map((node) => {
          const colors = NODE_COLORS[node.tone];
          const active = isNodeFocused(node.key);
          const lift = active && highlight !== "all" ? 12 : 0;
          const center = iso(node.u + 34, node.v + 34, 48 + lift, ox, topOy);

          return (
            <g
              key={node.key}
              role="button"
              tabIndex={0}
              onClick={() =>
                onSelectHighlight?.(highlight === node.key ? "all" : node.key)
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectHighlight?.(highlight === node.key ? "all" : node.key);
                }
              }}
              className="cursor-pointer"
              opacity={active ? 1 : 0.35}
            >
              <IsoBox
                u={node.u}
                v={node.v}
                z={12 + lift}
                du={68}
                dv={68}
                dz={34}
                ox={ox}
                oy={topOy}
                top={colors.top}
                left={colors.left}
                right={colors.right}
                stroke="#123524"
                strokeWidth={active ? 2 : 1.3}
              />
              <text
                x={center.x}
                y={center.y - 2}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="11.5"
                fontWeight="600"
                fontFamily="var(--font-plex-mono), monospace"
                letterSpacing="0.4"
              >
                {node.label}
              </text>
              <text
                x={center.x}
                y={center.y + 12}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="10"
                fontWeight="600"
                fontFamily="var(--font-inter), sans-serif"
                opacity="0.92"
              >
                {node.sub}
              </text>
            </g>
          );
        })}

        {/* Upper Layer Label Tag */}
        <g transform="translate(22, 72)">
          <rect
            x="0"
            y="0"
            width="386"
            height="34"
            rx="8"
            fill="rgba(255, 255, 255, 0.9)"
            stroke="rgba(35, 122, 75, 0.36)"
            strokeWidth="1.4"
          />
          <text
            x="193"
            y="21.5"
            textAnchor="middle"
            fill="#123524"
            fontSize="11.2"
            fontWeight="600"
            fontFamily="var(--font-plex-mono), monospace"
            letterSpacing="0.5"
          >
            LAPISAN 2 · CATAT · LACAK · BUKTIKAN · JUAL
          </text>
        </g>
      </g>
    </svg>
  );
}

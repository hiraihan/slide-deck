"use client";

import React from "react";

interface Slide02SolutionIsoProps {
  activeStage: number;
  onSelectStage?: (idx: number) => void;
  fallbackMode?: boolean;
  reduced?: boolean;
}

const COS30 = 0.8660254;
const SIN30 = 0.5;

const OX = 410;
const OY = 104;
const U = 25.5;

function proj(gx: number, gy: number, gz = 0): [number, number] {
  const x = OX + (gx - gy) * COS30 * U;
  const y = OY + (gx + gy) * SIN30 * U - gz * U;
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

function pts(points: [number, number][]): string {
  return points.map(([x, y]) => `${x},${y}`).join(" ");
}

interface IsoBoxProps {
  gx: number;
  gy: number;
  gz: number;
  dx: number;
  dy: number;
  dz: number;
  top: string;
  left: string;
  right: string;
  stroke?: string;
  strokeWidth?: number;
}

function IsoBox({
  gx,
  gy,
  gz,
  dx,
  dy,
  dz,
  top,
  left,
  right,
  stroke = "#123524",
  strokeWidth = 1.25,
}: IsoBoxProps) {
  const t0 = proj(gx, gy, gz + dz);
  const t1 = proj(gx + dx, gy, gz + dz);
  const t2 = proj(gx + dx, gy + dy, gz + dz);
  const t3 = proj(gx, gy + dy, gz + dz);

  const l2 = proj(gx + dx, gy + dy, gz);
  const l3 = proj(gx, gy + dy, gz);
  const r3 = proj(gx + dx, gy, gz);

  return (
    <g>
      <polygon
        points={pts([t0, t1, t2, t3])}
        fill={top}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <polygon
        points={pts([t3, t2, l2, l3])}
        fill={left}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <polygon
        points={pts([t1, t2, l2, r3])}
        fill={right}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </g>
  );
}

interface StationMeta {
  idx: number;
  step: string;
  label: string;
  sublabel: string;
  cx: number;
  cy: number;
  accent: string;
  accentSoft: string;
  accentTint: string;
  badgeOffset: [number, number];
}

const STATIONS: readonly StationMeta[] = [
  {
    idx: 0,
    step: "01",
    label: "PENERIMAAN",
    sublabel: "Timbang & pilah",
    cx: 1.7,
    cy: 7.4,
    accent: "#C84B24",
    accentSoft: "#E06D47",
    accentTint: "#FBECE6",
    badgeOffset: [-264, -76],
  },
  {
    idx: 1,
    step: "02",
    label: "PENGOLAHAN",
    sublabel: "Biopond BSF & batch",
    cx: 4.1,
    cy: 1.5,
    accent: "#C84B24",
    accentSoft: "#E06D47",
    accentTint: "#FBECE6",
    badgeOffset: [-150, -119],
  },
  {
    idx: 2,
    step: "03",
    label: "PRODUKSI",
    sublabel: "Kasgot · maggot · paving",
    cx: 10.6,
    cy: 2.3,
    accent: "#C87E14",
    accentSoft: "#E5A33C",
    accentTint: "#FCF3E1",
    badgeOffset: [26, -112],
  },
  {
    idx: 3,
    step: "04",
    label: "INVENTORI",
    sublabel: "Stok fisik & batch",
    cx: 11.4,
    cy: 8.6,
    accent: "#237A4B",
    accentSoft: "#4CA372",
    accentTint: "#E4F3EA",
    badgeOffset: [146, 120],
  },
  {
    idx: 4,
    step: "05",
    label: "PASAR",
    sublabel: "Katalog & nilai ekonomi",
    cx: 6.3,
    cy: 11.4,
    accent: "#237A4B",
    accentSoft: "#4CA372",
    accentTint: "#E4F3EA",
    badgeOffset: [-277, 149],
  },
];

const CORE_CX = 6.4;
const CORE_CY = 6.3;

export default function Slide02SolutionIso({
  activeStage,
  onSelectStage,
  fallbackMode = false,
  reduced = false,
}: Slide02SolutionIsoProps) {
  const handleActivate = (idx: number) => {
    if (fallbackMode || !onSelectStage) return;
    onSelectStage(idx);
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<SVGGElement>,
    idx: number
  ) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleActivate(idx);
    }
  };

  // Helper to draw a station platform pad
  const renderPad = (s: StationMeta, isActive: boolean, isLit: boolean) => {
    const padHalf = 1.65;
    const x0 = s.cx - padHalf;
    const y0 = s.cy - padHalf;
    const w = padHalf * 2;
    const lift = isActive ? 0.22 : 0;

    return (
      <g>
        {/* Crisp highlight ring on ground when active */}
        {isActive && (
          <polygon
            points={pts([
              proj(x0 - 0.22, y0 - 0.22, 0.02),
              proj(x0 + w + 0.22, y0 - 0.22, 0.02),
              proj(x0 + w + 0.22, y0 + w + 0.22, 0.02),
              proj(x0 - 0.22, y0 + w + 0.22, 0.02),
            ])}
            fill={s.accentTint}
            stroke={s.accent}
            strokeWidth={2.4}
          />
        )}
        <IsoBox
          gx={x0}
          gy={y0}
          gz={lift}
          dx={w}
          dy={w}
          dz={0.28}
          top={isActive ? s.accentTint : isLit ? "#F7FAF8" : "#EDF3EF"}
          left={isActive ? s.accentSoft : "#C7D8CD"}
          right={isActive ? s.accent : "#A7BFB0"}
          stroke={isActive ? s.accent : "#123524"}
          strokeWidth={isActive ? 1.8 : 1.2}
        />
      </g>
    );
  };

  // Station 01: Weighing Platform + Cart + Incoming Waste Blocks
  const renderStation01Model = (s: StationMeta, lift: number) => {
    const z0 = 0.28 + lift;
    return (
      <g>
        {/* Scale platform */}
        <IsoBox
          gx={s.cx - 1.15}
          gy={s.cy - 0.95}
          gz={z0}
          dx={1.55}
          dy={1.45}
          dz={0.22}
          top="#DCE7E0"
          left="#B5C8BC"
          right="#8EA898"
        />
        {/* Digital scale display pillar */}
        <IsoBox
          gx={s.cx + 0.55}
          gy={s.cy - 1.05}
          gz={z0}
          dx={0.35}
          dy={0.35}
          dz={1.35}
          top="#237A4B"
          left="#123524"
          right="#0B2418"
        />
        <IsoBox
          gx={s.cx + 0.35}
          gy={s.cy - 1.15}
          gz={z0 + 1.25}
          dx={0.75}
          dy={0.48}
          dz={0.42}
          top="#4CA372"
          left="#123524"
          right="#0B2418"
        />
        {/* Incoming waste load blocks on scale */}
        <IsoBox
          gx={s.cx - 0.9}
          gy={s.cy - 0.65}
          gz={z0 + 0.22}
          dx={0.95}
          dy={0.9}
          dz={0.75}
          top="#E06D47"
          left="#C84B24"
          right="#9A3415"
        />
        <IsoBox
          gx={s.cx - 0.72}
          gy={s.cy - 0.45}
          gz={z0 + 0.97}
          dx={0.62}
          dy={0.6}
          dz={0.5}
          top="#E5A33C"
          left="#C87E14"
          right="#945B0B"
        />
        {/* Handcart/bin at front */}
        <IsoBox
          gx={s.cx - 0.25}
          gy={s.cy + 0.68}
          gz={z0}
          dx={1.15}
          dy={0.62}
          dz={0.52}
          top="#FBECE6"
          left="#C84B24"
          right="#9A3415"
        />
      </g>
    );
  };

  // Station 02: Layered BSF Biopond Racks + Sorting Table
  const renderStation02Model = (s: StationMeta, lift: number) => {
    const z0 = 0.28 + lift;
    return (
      <g>
        {/* Biopond rack lower tray */}
        <IsoBox
          gx={s.cx - 1.15}
          gy={s.cy - 1.0}
          gz={z0}
          dx={1.7}
          dy={1.15}
          dz={0.45}
          top="#5B4128"
          left="#C87E14"
          right="#945B0B"
        />
        {/* Biopond rack vertical corner posts */}
        <IsoBox
          gx={s.cx - 1.15}
          gy={s.cy - 1.0}
          gz={z0 + 0.45}
          dx={0.18}
          dy={0.18}
          dz={0.72}
          top="#2E523F"
          left="#123524"
          right="#0B2418"
        />
        <IsoBox
          gx={s.cx + 0.37}
          gy={s.cy - 1.0}
          gz={z0 + 0.45}
          dx={0.18}
          dy={0.18}
          dz={0.72}
          top="#2E523F"
          left="#123524"
          right="#0B2418"
        />
        <IsoBox
          gx={s.cx - 1.15}
          gy={s.cy - 0.03}
          gz={z0 + 0.45}
          dx={0.18}
          dy={0.18}
          dz={0.72}
          top="#2E523F"
          left="#123524"
          right="#0B2418"
        />
        <IsoBox
          gx={s.cx + 0.37}
          gy={s.cy - 0.03}
          gz={z0 + 0.45}
          dx={0.18}
          dy={0.18}
          dz={0.72}
          top="#2E523F"
          left="#123524"
          right="#0B2418"
        />
        {/* Biopond upper tray with organic substrate */}
        <IsoBox
          gx={s.cx - 1.15}
          gy={s.cy - 1.0}
          gz={z0 + 1.08}
          dx={1.7}
          dy={1.15}
          dz={0.38}
          top="#4CA372"
          left="#237A4B"
          right="#175734"
        />
        {/* Side sorting table */}
        <IsoBox
          gx={s.cx - 0.5}
          gy={s.cy + 0.45}
          gz={z0}
          dx={1.65}
          dy={0.75}
          dz={0.62}
          top="#F6F3EB"
          left="#E06D47"
          right="#C84B24"
        />
      </g>
    );
  };

  // Station 03: Kasgot Sacks + Maggot Tray + Paving Block Stack
  const renderStation03Model = (s: StationMeta, lift: number) => {
    const z0 = 0.28 + lift;
    return (
      <g>
        {/* Kasgot compost sacks (back-left) */}
        <IsoBox
          gx={s.cx - 1.1}
          gy={s.cy - 0.95}
          gz={z0}
          dx={0.85}
          dy={0.72}
          dz={0.95}
          top="#E5A33C"
          left="#C87E14"
          right="#945B0B"
        />
        <IsoBox
          gx={s.cx - 0.12}
          gy={s.cy - 0.95}
          gz={z0}
          dx={0.85}
          dy={0.72}
          dz={1.15}
          top="#E5A33C"
          left="#C87E14"
          right="#945B0B"
        />
        {/* Maggot harvest crate (front-left) */}
        <IsoBox
          gx={s.cx - 1.05}
          gy={s.cy + 0.15}
          gz={z0}
          dx={1.05}
          dy={0.95}
          dz={0.5}
          top="#4CA372"
          left="#237A4B"
          right="#175734"
        />
        {/* Paving block neat 2-layer stack (front-right) */}
        <IsoBox
          gx={s.cx + 0.25}
          gy={s.cy + 0.05}
          gz={z0}
          dx={0.95}
          dy={0.95}
          dz={0.42}
          top="#D5E0D9"
          left="#9CB2A5"
          right="#779182"
        />
        <IsoBox
          gx={s.cx + 0.25}
          gy={s.cy + 0.05}
          gz={z0 + 0.42}
          dx={0.95}
          dy={0.95}
          dz={0.42}
          top="#E5EDE8"
          left="#B2C5BA"
          right="#8AA394"
        />
      </g>
    );
  };

  // Station 04: Warehouse Inventory Rack with Batch-Tagged Crates
  const renderStation04Model = (s: StationMeta, lift: number) => {
    const z0 = 0.28 + lift;
    return (
      <g>
        {/* Warehouse shelving base frame */}
        <IsoBox
          gx={s.cx - 1.15}
          gy={s.cy - 0.95}
          gz={z0}
          dx={2.25}
          dy={1.1}
          dz={0.22}
          top="#2E523F"
          left="#123524"
          right="#0B2418"
        />
        {/* Lower shelf batch boxes */}
        <IsoBox
          gx={s.cx - 1.0}
          gy={s.cy - 0.8}
          gz={z0 + 0.22}
          dx={0.82}
          dy={0.78}
          dz={0.68}
          top="#4CA372"
          left="#237A4B"
          right="#175734"
        />
        <IsoBox
          gx={s.cx + 0.05}
          gy={s.cy - 0.8}
          gz={z0 + 0.22}
          dx={0.82}
          dy={0.78}
          dz={0.68}
          top="#E5A33C"
          left="#C87E14"
          right="#945B0B"
        />
        {/* Mid shelf plank */}
        <IsoBox
          gx={s.cx - 1.15}
          gy={s.cy - 0.95}
          gz={z0 + 0.92}
          dx={2.25}
          dy={1.1}
          dz={0.16}
          top="#2E523F"
          left="#123524"
          right="#0B2418"
        />
        {/* Upper shelf batch boxes */}
        <IsoBox
          gx={s.cx - 0.95}
          gy={s.cy - 0.78}
          gz={z0 + 1.08}
          dx={0.8}
          dy={0.74}
          dz={0.64}
          top="#4CA372"
          left="#237A4B"
          right="#175734"
        />
        <IsoBox
          gx={s.cx + 0.08}
          gy={s.cy - 0.78}
          gz={z0 + 1.08}
          dx={0.8}
          dy={0.74}
          dz={0.64}
          top="#E4F3EA"
          left="#4CA372"
          right="#237A4B"
        />
        {/* Front pallet crate */}
        <IsoBox
          gx={s.cx - 0.35}
          gy={s.cy + 0.45}
          gz={z0}
          dx={0.95}
          dy={0.7}
          dz={0.52}
          top="#E5A33C"
          left="#C87E14"
          right="#945B0B"
        />
      </g>
    );
  };

  // Station 05: Community Market Kiosk + Rising Economic Value Bars
  const renderStation05Model = (s: StationMeta, lift: number) => {
    const z0 = 0.28 + lift;
    return (
      <g>
        {/* Kiosk Counter Base */}
        <IsoBox
          gx={s.cx - 1.1}
          gy={s.cy - 0.85}
          gz={z0}
          dx={1.75}
          dy={1.15}
          dz={0.78}
          top="#FAFAF7"
          left="#E4EFE8"
          right="#C2D4C8"
        />
        {/* Kiosk Awning Pillars */}
        <IsoBox
          gx={s.cx - 1.05}
          gy={s.cy - 0.8}
          gz={z0 + 0.78}
          dx={0.16}
          dy={0.16}
          dz={0.82}
          top="#123524"
          left="#123524"
          right="#0B2418"
        />
        <IsoBox
          gx={s.cx + 0.45}
          gy={s.cy - 0.8}
          gz={z0 + 0.78}
          dx={0.16}
          dy={0.16}
          dz={0.82}
          top="#123524"
          left="#123524"
          right="#0B2418"
        />
        {/* Kiosk Canopy Roof */}
        <IsoBox
          gx={s.cx - 1.2}
          gy={s.cy - 0.95}
          gz={z0 + 1.56}
          dx={1.98}
          dy={1.38}
          dz={0.28}
          top="#237A4B"
          left="#4CA372"
          right="#123524"
        />
        {/* Rising Economic Value 3D Bars in Front */}
        <IsoBox
          gx={s.cx - 0.55}
          gy={s.cy + 0.65}
          gz={z0}
          dx={0.42}
          dy={0.42}
          dz={0.48}
          top="#4CA372"
          left="#237A4B"
          right="#175734"
        />
        <IsoBox
          gx={s.cx + 0.02}
          gy={s.cy + 0.65}
          gz={z0}
          dx={0.42}
          dy={0.42}
          dz={0.82}
          top="#4CA372"
          left="#237A4B"
          right="#175734"
        />
        <IsoBox
          gx={s.cx + 0.58}
          gy={s.cy + 0.65}
          gz={z0}
          dx={0.42}
          dy={0.42}
          dz={1.22}
          top="#E5A33C"
          left="#C87E14"
          right="#945B0B"
        />
      </g>
    );
  };

  const renderStation = (s: StationMeta) => {
    const isActive = !fallbackMode && s.idx === activeStage;
    const isLit = fallbackMode || s.idx <= activeStage;
    const lift = isActive ? 0.22 : 0;

    return (
      <g
        key={s.step}
        role={fallbackMode ? undefined : "button"}
        tabIndex={fallbackMode ? undefined : 0}
        aria-label={`Tahap ${s.step} ${s.label}: ${s.sublabel}`}
        aria-pressed={isActive}
        onClick={() => handleActivate(s.idx)}
        onKeyDown={(e) => handleKeyDown(e, s.idx)}
        style={{
          cursor: fallbackMode ? "default" : "pointer",
          transition: "transform 260ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {renderPad(s, isActive, isLit)}
        {s.idx === 0 && renderStation01Model(s, lift)}
        {s.idx === 1 && renderStation02Model(s, lift)}
        {s.idx === 2 && renderStation03Model(s, lift)}
        {s.idx === 3 && renderStation04Model(s, lift)}
        {s.idx === 4 && renderStation05Model(s, lift)}
      </g>
    );
  };

  // Flow path pairs 01 -> 02 -> 03 -> 04 -> 05
  const flowEdges = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
  ] as const;

  const coreCenter = proj(CORE_CX, CORE_CY, 0.3);

  // Back-to-front painter's order for stations + central core
  const drawOrder: ("core" | number)[] = [1, 0, "core", 2, 4, 3];

  return (
    <svg
      viewBox="0 0 820 620"
      className="h-full w-full select-none"
      role="img"
      aria-label="Diagram isometrik ekosistem solusi Sinduadi Circular Intelligence: 5 stasiun terhubung ke inti data terpadu dan asisten AI"
    >
      <defs>
        <marker
          id="sol-arrow-leaf"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#237A4B" />
        </marker>
        <marker
          id="sol-arrow-terra"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#C84B24" />
        </marker>
        <marker
          id="sol-arrow-muted"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#9CB2A5" />
        </marker>
      </defs>

      {/* Soft Floor Ambient & Contact Shadow under Main Isometric Platform */}
      <ellipse
        cx="410"
        cy="308"
        rx="344"
        ry="178"
        fill="#123524"
        opacity="0.045"
      />
      <polygon
        points={pts([
          proj(-0.75, -0.75, -0.96),
          proj(13.95, -0.75, -0.96),
          proj(13.95, 13.95, -0.96),
          proj(-0.75, 13.95, -0.96),
        ])}
        fill="#123524"
        opacity="0.065"
      />

      {/* Main Isometric Stage Platform (Clean Soft Surface, Zero Grid) */}
      <IsoBox
        gx={-0.6}
        gy={-0.6}
        gz={-0.62}
        dx={14.4}
        dy={14.4}
        dz={0.62}
        top="#F4F8F5"
        left="#D2E0D7"
        right="#B2C7BA"
        stroke="#123524"
        strokeWidth={1.45}
      />

      {/* Outer Material Flow Tracks Connecting 01 -> 02 -> 03 -> 04 -> 05 */}
      <g>
        {flowEdges.map(([fromIdx, toIdx]) => {
          const a = STATIONS[fromIdx];
          const b = STATIONS[toIdx];
          const pA = proj(a.cx, a.cy, 0.14);
          const pB = proj(b.cx, b.cy, 0.14);
          const isLit = fallbackMode || fromIdx < activeStage;
          const stroke = isLit ? b.accent : "#A8BCB0";
          const marker = !isLit
            ? "url(#sol-arrow-muted)"
            : b.accent === "#237A4B"
              ? "url(#sol-arrow-leaf)"
              : "url(#sol-arrow-terra)";

          // Shorten endpoints slightly so arrow sits cleanly between pads
          const dx = pB[0] - pA[0];
          const dy = pB[1] - pA[1];
          const dist = Math.hypot(dx, dy) || 1;
          const startX = pA[0] + (dx / dist) * 44;
          const startY = pA[1] + (dy / dist) * 32;
          const endX = pB[0] - (dx / dist) * 44;
          const endY = pB[1] - (dy / dist) * 32;

          return (
            <g key={`${fromIdx}-${toIdx}`}>
              <line
                x1={startX}
                y1={startY}
                x2={endX}
                y2={endY}
                stroke="#D4E2DA"
                strokeWidth={5.5}
                strokeLinecap="round"
              />
              <line
                x1={startX}
                y1={startY}
                x2={endX}
                y2={endY}
                stroke={stroke}
                strokeWidth={isLit ? 2.6 : 1.7}
                className={isLit && !reduced ? "flow-line" : ""}
                markerEnd={marker}
              />
            </g>
          );
        })}
      </g>

      {/* Radial Data Pipes from Central AI Core to All 5 Stations */}
      <g>
        {STATIONS.map((s) => {
          const pS = proj(s.cx, s.cy, 0.15);
          const isLit = fallbackMode || s.idx === activeStage;
          return (
            <g key={`pipe-${s.step}`}>
              <line
                x1={coreCenter[0]}
                y1={coreCenter[1]}
                x2={pS[0]}
                y2={pS[1]}
                stroke={isLit ? s.accent : "#B8CABF"}
                strokeWidth={isLit ? 2.4 : 1.3}
                strokeDasharray={isLit ? undefined : "4 5"}
                className={isLit && !reduced ? "flow-line-slow" : ""}
              />
            </g>
          );
        })}
      </g>

      {/* Painter-Sorted 3D Stations & Floating Central AI Data Core */}
      {drawOrder.map((item) => {
        if (item === "core") {
          return (
            <g key="central-core">
              {/* Glowing Data Ring Base */}
              <polygon
                points={pts([
                  proj(CORE_CX - 1.55, CORE_CY - 1.55, 0.04),
                  proj(CORE_CX + 1.55, CORE_CY - 1.55, 0.04),
                  proj(CORE_CX + 1.55, CORE_CY + 1.55, 0.04),
                  proj(CORE_CX - 1.55, CORE_CY + 1.55, 0.04),
                ])}
                fill="#E4F3EA"
                stroke="#237A4B"
                strokeWidth={2.2}
              />
              <polygon
                points={pts([
                  proj(CORE_CX - 1.15, CORE_CY - 1.15, 0.08),
                  proj(CORE_CX + 1.15, CORE_CY - 1.15, 0.08),
                  proj(CORE_CX + 1.15, CORE_CY + 1.15, 0.08),
                  proj(CORE_CX - 1.15, CORE_CY + 1.15, 0.08),
                ])}
                fill="#237A4B"
                opacity={0.18}
              />

              {/* Soft Shadow Cast by Floating Core Cube */}
              <polygon
                points={pts([
                  proj(CORE_CX - 0.96, CORE_CY - 0.96, 0.09),
                  proj(CORE_CX + 0.96, CORE_CY - 0.96, 0.09),
                  proj(CORE_CX + 0.96, CORE_CY + 0.96, 0.09),
                  proj(CORE_CX - 0.96, CORE_CY + 0.96, 0.09),
                ])}
                fill="#123524"
                opacity={0.12}
              />

              {/* Floating Server / AI Database Cube */}
              <g className={reduced ? "" : "iso-float"}>
                {/* Lower database tier */}
                <IsoBox
                  gx={CORE_CX - 0.92}
                  gy={CORE_CY - 0.92}
                  gz={0.55}
                  dx={1.84}
                  dy={1.84}
                  dz={0.62}
                  top="#237A4B"
                  left="#184730"
                  right="#0B2418"
                  stroke="#0B2418"
                  strokeWidth={1.4}
                />
                {/* Luminous green data band */}
                <IsoBox
                  gx={CORE_CX - 0.86}
                  gy={CORE_CY - 0.86}
                  gz={1.22}
                  dx={1.72}
                  dy={1.72}
                  dz={0.22}
                  top="#67C38E"
                  left="#4CA372"
                  right="#237A4B"
                  stroke="#123524"
                  strokeWidth={1.1}
                />
                {/* Upper AI core cube */}
                <IsoBox
                  gx={CORE_CX - 0.92}
                  gy={CORE_CY - 0.92}
                  gz={1.5}
                  dx={1.84}
                  dy={1.84}
                  dz={0.68}
                  top="#237A4B"
                  left="#184730"
                  right="#123524"
                  stroke="#0B2418"
                  strokeWidth={1.4}
                />
                {/* Top AI Node Emblem (4-point diamond) */}
                <polygon
                  points={pts([
                    proj(CORE_CX, CORE_CY - 0.55, 2.2),
                    proj(CORE_CX + 0.55, CORE_CY, 2.2),
                    proj(CORE_CX, CORE_CY + 0.55, 2.2),
                    proj(CORE_CX - 0.55, CORE_CY, 2.2),
                  ])}
                  fill="#FAFAF7"
                  stroke="#123524"
                  strokeWidth={1.2}
                />
                <circle
                  cx={proj(CORE_CX, CORE_CY, 2.2)[0]}
                  cy={proj(CORE_CX, CORE_CY, 2.2)[1]}
                  r={4.2}
                  fill="#E5A33C"
                  stroke="#123524"
                  strokeWidth={1.2}
                />
              </g>
            </g>
          );
        }

        return renderStation(STATIONS[item]);
      })}

      {/* Refined Rounded Callout Labels for All 5 Stations (Always On Top & Clickable) */}
      {STATIONS.map((s) => {
        const isActive = !fallbackMode && s.idx === activeStage;
        const anchor = proj(s.cx, s.cy, 1.35);
        const boxW = 192;
        const boxH = 48;
        const bx = Math.max(12, Math.min(820 - boxW - 12, anchor[0] + s.badgeOffset[0]));
        const by = Math.max(16, Math.min(548, anchor[1] + s.badgeOffset[1]));

        const isTopCenter = s.idx === 1;
        const connectX = isTopCenter
          ? bx + boxW * 0.65
          : bx + boxW / 2 < anchor[0]
            ? bx + boxW
            : bx;
        const connectY = isTopCenter ? by + boxH : by + boxH / 2;

        return (
          <g
            key={`label-${s.step}`}
            role={fallbackMode ? undefined : "button"}
            tabIndex={fallbackMode ? undefined : 0}
            aria-label={`Pilih tahap ${s.step} ${s.label}`}
            onClick={() => handleActivate(s.idx)}
            onKeyDown={(e) => handleKeyDown(e, s.idx)}
            style={{ cursor: fallbackMode ? "default" : "pointer" }}
          >
            {/* Leader Line */}
            <line
              x1={anchor[0]}
              y1={anchor[1]}
              x2={connectX}
              y2={connectY}
              stroke={isActive ? s.accent : "#5B7467"}
              strokeWidth={isActive ? 2 : 1.25}
              strokeDasharray={isActive ? undefined : "3 3"}
            />
            <circle
              cx={anchor[0]}
              cy={anchor[1]}
              r={isActive ? 4 : 3}
              fill={isActive ? s.accent : "#FFFFFF"}
              stroke={isActive ? "#123524" : "#5B7467"}
              strokeWidth={1.4}
            />

            {/* Soft Card Shadow */}
            <rect
              x={bx}
              y={by + 3}
              width={boxW}
              height={boxH}
              rx={8}
              ry={8}
              fill="#123524"
              opacity={isActive ? 0.14 : 0.065}
            />

            {/* Label Box */}
            <rect
              x={bx}
              y={by}
              width={boxW}
              height={boxH}
              rx={8}
              ry={8}
              fill={isActive ? "#123524" : "#FFFFFF"}
              stroke={isActive ? s.accent : "rgba(18, 53, 36, 0.2)"}
              strokeWidth={isActive ? 1.8 : 1.2}
            />
            {/* Rounded Inset Number Badge */}
            <rect
              x={bx + 6}
              y={by + 6}
              width={34}
              height={boxH - 12}
              rx={6}
              ry={6}
              fill={s.accent}
            />
            <text
              x={bx + 23}
              y={by + 29.5}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="14.5"
              fontWeight="600"
              fontFamily="var(--font-plex-mono), monospace"
            >
              {s.step}
            </text>
            <text
              x={bx + 49}
              y={by + 21}
              fill={isActive ? "#FFFFFF" : "#123524"}
              fontSize="12"
              fontWeight="600"
              fontFamily="var(--font-plex-mono), monospace"
              letterSpacing="0.5"
            >
              {s.label}
            </text>
            <text
              x={bx + 49}
              y={by + 37.5}
              fill={isActive ? "#C9E3D4" : "#5B7467"}
              fontSize="11"
              fontWeight="500"
              fontFamily="var(--font-inter), sans-serif"
            >
              {s.sublabel}
            </text>
          </g>
        );
      })}

      {/* Central Core Technical Pill at Bottom-Center */}
      <g>
        <rect
          x="232"
          y="563"
          width="356"
          height="44"
          rx="8"
          ry="8"
          fill="#123524"
          opacity="0.1"
        />
        <rect
          x="232"
          y="560"
          width="356"
          height="44"
          rx="8"
          ry="8"
          fill="#123524"
        />
        <rect
          x="244"
          y="569"
          width="5"
          height="26"
          rx="2.5"
          fill="#4CA372"
        />
        <text
          x="260"
          y="579"
          fill="#FFFFFF"
          fontSize="11.5"
          fontWeight="600"
          fontFamily="var(--font-plex-mono), monospace"
          letterSpacing="0.7"
        >
          INTI DATA TERPADU &amp; ASISTEN AI
        </text>
        <text
          x="260"
          y="595"
          fill="#C5DFD0"
          fontSize="10.5"
          fontWeight="500"
          fontFamily="var(--font-inter), sans-serif"
        >
          Satu catatan operasional · SOP lokal · Verifikasi manusia
        </text>
      </g>
    </svg>
  );
}

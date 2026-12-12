"use client";

import React from "react";

export type Slide05FutureIsoProps = {
  activeStage: number;
  fallbackMode?: boolean;
  reduced?: boolean;
  className?: string;
};

/* -------------------------------------------------------------------------- */
/*                     TRUE 30° ISOMETRIC GEOMETRY HELPERS                    */
/* -------------------------------------------------------------------------- */

const COS30 = 0.8660254;
const SIN30 = 0.5;

function iso(u: number, v: number, z: number, ox: number, oy: number): [number, number] {
  return [
    Math.round((ox + (u - v) * COS30) * 10) / 10,
    Math.round((oy + (u + v) * SIN30 - z) * 10) / 10,
  ];
}

function pts(points: [number, number][]): string {
  return points.map(([x, y]) => `${x},${y}`).join(" ");
}

function IsoBox({
  u,
  v,
  z = 0,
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
  z?: number;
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
    <g opacity={opacity} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round">
      <polygon points={pts([p010, p110, p111, p011])} fill={left} />
      <polygon points={pts([p100, p110, p111, p101])} fill={right} />
      <polygon points={pts([p001, p101, p111, p011])} fill={top} />
    </g>
  );
}

/* Crisp isometric village house with terracotta pitched roof */
function IsoHouse({
  u,
  v,
  ox,
  oy,
  scale = 1,
}: {
  u: number;
  v: number;
  ox: number;
  oy: number;
  scale?: number;
}) {
  const du = 28 * scale;
  const dv = 24 * scale;
  const dz = 18 * scale;
  const roofH = 12 * scale;

  const r1 = iso(u, v, dz, ox, oy);
  const r2 = iso(u + du, v, dz, ox, oy);
  const r3 = iso(u + du, v + dv, dz, ox, oy);
  const r4 = iso(u, v + dv, dz, ox, oy);
  const ridgeA = iso(u, v + dv / 2, dz + roofH, ox, oy);
  const ridgeB = iso(u + du, v + dv / 2, dz + roofH, ox, oy);

  return (
    <g>
      <IsoBox
        u={u}
        v={v}
        z={0}
        du={du}
        dv={dv}
        dz={dz}
        ox={ox}
        oy={oy}
        top="#ffffff"
        left="#f2f5f2"
        right="#d7e3dc"
        strokeWidth={1.2}
      />
      {/* Back roof slope */}
      <polygon
        points={pts([r1, r2, ridgeB, ridgeA])}
        fill="#e06d47"
        stroke="#123524"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Front roof slope */}
      <polygon
        points={pts([r4, r3, ridgeB, ridgeA])}
        fill="#c84b24"
        stroke="#123524"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Right gable */}
      <polygon
        points={pts([r2, r3, ridgeB])}
        fill="#943417"
        stroke="#123524"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </g>
  );
}

/* Stylized geometric isometric tree */
function IsoTree({ u, v, ox, oy }: { u: number; v: number; ox: number; oy: number }) {
  const [tx, ty] = iso(u, v, 0, ox, oy);
  return (
    <g>
      <line x1={tx} y1={ty} x2={tx} y2={ty - 12} stroke="#123524" strokeWidth="2.5" />
      <polygon
        points={`${tx},${ty - 28} ${tx - 10},${ty - 10} ${tx + 10},${ty - 10}`}
        fill="#237a4b"
        stroke="#123524"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/*                             MAIN EXPORT COMPONENT                          */
/* -------------------------------------------------------------------------- */

export default function Slide05FutureIso({
  activeStage,
  fallbackMode = false,
  reduced = false,
  className = "h-full w-full",
}: Slide05FutureIsoProps) {
  const ox = 390;
  const oy = 312;

  const showAll = Boolean(fallbackMode) || activeStage === 3;
  const stage0Focus = !fallbackMode && activeStage === 0;
  const stage1Active = showAll || activeStage >= 1;
  const stage2Active = showAll || activeStage >= 2;
  const stage3Active = showAll;

  const flowClass = reduced ? "" : "flow-line";
  const flowSlowClass = reduced ? "" : "flow-line-slow";
  const floatClass = reduced ? "" : "iso-float";

  const stageBanner = fallbackMode
    ? { label: "VISI EKOSISTEM SIRKULAR · 4 TAHAP", color: "#237a4b" }
    : activeStage === 0
      ? { label: "TAHAP 0 · PROTOTIPE 133 TES LULUS", color: "#237a4b" }
      : activeStage === 1
        ? { label: "TAHAP 1 · INSTALASI TPST KRAGILAN", color: "#c84b24" }
        : activeStage === 2
          ? { label: "TAHAP 2 · INKLUSIF TUWANGGANA", color: "#c87e14" }
          : { label: "TAHAP 3 · EVALUASI & 18 PADUKUHAN", color: "#237a4b" };

  // Road connection anchors
  const pClusterA = iso(-140, -110, 2, ox, oy);
  const pClusterB = iso(-18, -135, 2, ox, oy);
  const pClusterC = iso(105, -118, 2, ox, oy);
  const pTpstTop = iso(0, -52, 2, ox, oy);
  const pTuwanggana = iso(-112, 92, 6, ox, oy);
  const pTpstLeft = iso(-44, 24, 2, ox, oy);
  const pTpstRight = iso(72, 20, 2, ox, oy);
  const pPond = iso(148, 36, 2, ox, oy);
  const pPaving = iso(86, 124, 2, ox, oy);
  const pBoard = iso(154, 128, 2, ox, oy);

  return (
    <svg
      viewBox="0 0 780 560"
      className={className}
      role="img"
      aria-label="Ilustrasi isometrik 3D gambaran masa depan ekosistem sirkular Kalurahan Sinduadi berpusat di TPST Kragilan, stasiun inklusif Tuwanggana, 18 padukuhan, kebun kolam, dan jalan paving daur ulang"
    >
      {/* Top-left subtle map badge (transparent SVG blends directly into .iso-stage) */}
      <g transform="translate(22, 18)">
        <rect
          x="0"
          y="0"
          width="226"
          height="26"
          rx="8"
          fill="#ffffff"
          fillOpacity="0.88"
          stroke="#123524"
          strokeOpacity="0.14"
          strokeWidth="1.2"
        />
        <circle cx="14" cy="13" r="4" fill="#123524" />
        <text
          x="26"
          y="16.5"
          fill="#123524"
          fontSize="10"
          fontWeight="600"
          fontFamily="var(--font-plex-mono), monospace"
          letterSpacing="0.07em"
        >
          ISO-05 · PETA SIRKULAR SINDUADI
        </text>
      </g>

      {/* Top-right active stage indicator badge */}
      <g transform="translate(476, 17)">
        <rect x="0" y="3" width="280" height="28" rx="8" fill="#123524" opacity="0.12" />
        <rect x="0" y="0" width="280" height="28" rx="8" fill={stageBanner.color} />
        <text
          x="140"
          y="18"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="10.5"
          fontWeight="600"
          fontFamily="var(--font-plex-mono), monospace"
          letterSpacing="0.06em"
        >
          {stageBanner.label}
        </text>
      </g>

      {/* ================= BASE ISOMETRIC ISLAND (KALURAHAN SINDUADI) ================= */}
      <g>
        {/* Soft floating floor shadow */}
        <polygon
          points={pts([
            iso(-218, -172, -26, ox, oy),
            iso(218, -172, -26, ox, oy),
            iso(218, 172, -26, ox, oy),
            iso(-218, 172, -26, ox, oy),
          ])}
          fill="#123524"
          opacity="0.065"
        />
        {/* Island thickness rim */}
        <polygon
          points={pts([
            iso(-218, 172, 0, ox, oy),
            iso(218, 172, 0, ox, oy),
            iso(218, 172, -12, ox, oy),
            iso(-218, 172, -12, ox, oy),
          ])}
          fill="#d2e0d6"
          stroke="#9eb6a7"
          strokeWidth="1.2"
        />
        <polygon
          points={pts([
            iso(218, -172, 0, ox, oy),
            iso(218, 172, 0, ox, oy),
            iso(218, 172, -12, ox, oy),
            iso(218, -172, -12, ox, oy),
          ])}
          fill="#bccfc3"
          stroke="#9eb6a7"
          strokeWidth="1.2"
        />
        {/* Island top surface */}
        <polygon
          points={pts([
            iso(-218, -172, 0, ox, oy),
            iso(218, -172, 0, ox, oy),
            iso(218, 172, 0, ox, oy),
            iso(-218, 172, 0, ox, oy),
          ])}
          fill="#f8faf7"
          stroke="#b8cbbd"
          strokeWidth="1.5"
        />
      </g>

      {/* ================= CIRCULAR ROADS & ARTERIES ================= */}
      <g>
        {/* 18 Padukuhan -> TPST Kragilan arteries */}
        <g opacity={stage3Active ? 1 : 0.3}>
          <path
            d={`M ${pClusterA[0]} ${pClusterA[1]} L ${pTpstTop[0]} ${pTpstTop[1]}`}
            fill="none"
            stroke="#c84b24"
            strokeWidth="2.6"
            className={stage3Active ? flowClass : ""}
          />
          <path
            d={`M ${pClusterB[0]} ${pClusterB[1]} L ${pTpstTop[0]} ${pTpstTop[1]}`}
            fill="none"
            stroke="#c84b24"
            strokeWidth="2.6"
            className={stage3Active ? flowClass : ""}
          />
          <path
            d={`M ${pClusterC[0]} ${pClusterC[1]} L ${pTpstTop[0]} ${pTpstTop[1]}`}
            fill="none"
            stroke="#c84b24"
            strokeWidth="2.6"
            className={stage3Active ? flowClass : ""}
          />
        </g>

        {/* Stasiun Inklusif Tuwanggana -> TPST Kragilan */}
        <g opacity={stage2Active ? 1 : 0.28}>
          <path
            d={`M ${pTuwanggana[0]} ${pTuwanggana[1]} L ${pTpstLeft[0]} ${pTpstLeft[1]}`}
            fill="none"
            stroke="#fcf3e1"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d={`M ${pTuwanggana[0]} ${pTuwanggana[1]} L ${pTpstLeft[0]} ${pTpstLeft[1]}`}
            fill="none"
            stroke="#c87e14"
            strokeWidth="3"
            className={stage2Active ? flowClass : ""}
          />
        </g>

        {/* TPST Kragilan -> Downstream Circular Economy */}
        <g opacity={stage3Active ? 1 : 0.3}>
          <path
            d={`M ${pTpstRight[0]} ${pTpstRight[1]} L ${pPond[0]} ${pPond[1]}`}
            fill="none"
            stroke="#237a4b"
            strokeWidth="2.8"
            className={stage3Active ? flowSlowClass : ""}
          />
          <path
            d={`M ${pTpstRight[0]} ${pTpstRight[1]} L ${pPaving[0]} ${pPaving[1]}`}
            fill="none"
            stroke="#237a4b"
            strokeWidth="2.8"
            className={stage3Active ? flowSlowClass : ""}
          />
          <path
            d={`M ${pPond[0]} ${pPond[1]} L ${pBoard[0]} ${pBoard[1]}`}
            fill="none"
            stroke="#c87e14"
            strokeWidth="2.2"
            strokeDasharray="5 5"
          />
        </g>
      </g>

      {/* ================= LAYER 1: 18 PADUKUHAN VILLAGE CLUSTERS ================= */}
      <g opacity={stage3Active ? 1 : 0.36}>
        {/* Cluster West */}
        <IsoHouse u={-176} v={-136} ox={ox} oy={oy} scale={0.95} />
        <IsoHouse u={-136} v={-124} ox={ox} oy={oy} scale={0.85} />
        <IsoTree u={-188} v={-100} ox={ox} oy={oy} />

        {/* Cluster North */}
        <IsoHouse u={-42} v={-158} ox={ox} oy={oy} scale={0.95} />
        <IsoHouse u={-4} v={-152} ox={ox} oy={oy} scale={0.88} />
        <IsoTree u={-56} v={-132} ox={ox} oy={oy} />

        {/* Cluster East */}
        <IsoHouse u={88} v={-146} ox={ox} oy={oy} scale={0.92} />
        <IsoHouse u={128} v={-128} ox={ox} oy={oy} scale={0.86} />
        <IsoTree u={156} v={-96} ox={ox} oy={oy} />

        {/* 18 Padukuhan Pill Label */}
        <g transform="translate(86, 114)">
          <rect x="0" y="3" width="172" height="24" rx="7" fill="#123524" opacity="0.08" />
          <rect
            x="0"
            y="0"
            width="172"
            height="24"
            rx="7"
            fill="#ffffff"
            stroke="#123524"
            strokeOpacity="0.18"
            strokeWidth="1.2"
          />
          <circle cx="12" cy="12" r="3.5" fill="#c84b24" />
          <text
            x="22"
            y="15.5"
            fill="#123524"
            fontSize="10"
            fontWeight="600"
            fontFamily="var(--font-plex-mono), monospace"
          >
            18 PADUKUHAN SINDUADI
          </text>
        </g>
      </g>

      {/* ================= LAYER 2: CENTERPIECE — TPST KRAGILAN HUB ================= */}
      <g opacity={stage1Active ? 1 : 0.48}>
        {/* Highlight ring for Stage 1 */}
        {!fallbackMode && activeStage === 1 && (
          <polygon
            points={pts([
              iso(-74, -66, 1, ox, oy),
              iso(136, -66, 1, ox, oy),
              iso(136, 118, 1, ox, oy),
              iso(-74, 118, 1, ox, oy),
            ])}
            fill="#fbece6"
            fillOpacity="0.65"
            stroke="#c84b24"
            strokeWidth="2.5"
            strokeDasharray="8 5"
          />
        )}

        {/* TPST Concrete Pad */}
        <IsoBox
          u={-62}
          v={-56}
          z={0}
          du={128}
          dv={110}
          dz={8}
          ox={ox}
          oy={oy}
          top="#ffffff"
          left="#e6eee9"
          right="#cdd9d1"
        />

        {/* Main TPST Kragilan Hall */}
        <IsoBox
          u={-52}
          v={-44}
          z={8}
          du={104}
          dv={82}
          dz={44}
          ox={ox}
          oy={oy}
          top="#19442e"
          left="#fafaf7"
          right="#dde7e1"
          strokeWidth={1.6}
        />

        {/* Wide Open Sorting Bay Archway on front-left wall */}
        <polygon
          points={pts([
            iso(-34, 38, 8, ox, oy),
            iso(26, 38, 8, ox, oy),
            iso(26, 38, 34, ox, oy),
            iso(-34, 38, 34, ox, oy),
          ])}
          fill="#123524"
        />
        {/* Sorting bins inside bay */}
        <IsoBox u={-24} v={18} z={8} du={16} dv={16} dz={14} ox={ox} oy={oy} top="#4ca372" left="#237a4b" right="#195b37" strokeWidth={1} />
        <IsoBox u={-2} v={18} z={8} du={16} dv={16} dz={14} ox={ox} oy={oy} top="#e5a33c" left="#c87e14" right="#945b0b" strokeWidth={1} />

        {/* Modern Dark Forest Roof Slab + Solar Panel Strips */}
        <IsoBox
          u={-58}
          v={-50}
          z={52}
          du={116}
          dv={94}
          dz={9}
          ox={ox}
          oy={oy}
          top="#123524"
          left="#0b2418"
          right="#071810"
          strokeWidth={1.6}
        />
        {/* Solar Array Panels on Roof */}
        <IsoBox u={-42} v={-36} z={61} du={36} dv={26} dz={3} ox={ox} oy={oy} top="#4ca372" left="#237a4b" right="#195b37" strokeWidth={1} />
        <IsoBox u={4} v={-36} z={61} du={36} dv={26} dz={3} ox={ox} oy={oy} top="#4ca372" left="#237a4b" right="#195b37" strokeWidth={1} />
        <IsoBox u={-42} v={2} z={61} du={36} dv={26} dz={3} ox={ox} oy={oy} top="#4ca372" left="#237a4b" right="#195b37" strokeWidth={1} />
        <IsoBox u={4} v={2} z={61} du={36} dv={26} dz={3} ox={ox} oy={oy} top="#4ca372" left="#237a4b" right="#195b37" strokeWidth={1} />

        {/* Biopond BSF Complex (Right of Hall) */}
        <IsoBox u={72} v={-44} z={0} du={56} dv={76} dz={6} ox={ox} oy={oy} top="#faf7f0" left="#e5ddd0" right="#d2c8b8" />
        <IsoBox u={78} v={-36} z={6} du={44} dv={24} dz={14} ox={ox} oy={oy} top="#e5a33c" left="#c87e14" right="#945b0b" />
        <IsoBox u={78} v={-4} z={6} du={44} dv={26} dz={14} ox={ox} oy={oy} top="#e5a33c" left="#c87e14" right="#945b0b" />

        {/* Gudang Stok Kasgot & Paving (Front of Hall) */}
        <IsoBox u={-48} v={62} z={0} du={84} dv={48} dz={6} ox={ox} oy={oy} top="#ffffff" left="#e6eee9" right="#cdd9d1" />
        {/* Kasgot Green Sacks */}
        <IsoBox u={-40} v={70} z={6} du={18} dv={16} dz={16} ox={ox} oy={oy} top="#4ca372" left="#237a4b" right="#195b37" />
        <IsoBox u={-18} v={70} z={6} du={18} dv={16} dz={16} ox={ox} oy={oy} top="#4ca372" left="#237a4b" right="#195b37" />
        <IsoBox u={-30} v={72} z={22} du={18} dv={14} dz={12} ox={ox} oy={oy} top="#63ba88" left="#237a4b" right="#195b37" />
        {/* Paving Pallets */}
        <IsoBox u={6} v={72} z={6} du={22} dv={26} dz={14} ox={ox} oy={oy} top="#e06d47" left="#c84b24" right="#943417" />

        {/* TPST Kragilan Center Tag */}
        <g transform="translate(306, 294)">
          <rect x="2" y="4" width="152" height="24" rx="7" fill="#123524" opacity="0.12" />
          <rect
            x="0"
            y="0"
            width="152"
            height="24"
            rx="7"
            fill="#ffffff"
            stroke="#123524"
            strokeOpacity="0.22"
            strokeWidth="1.4"
          />
          <text
            x="76"
            y="15.5"
            textAnchor="middle"
            fill="#123524"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="var(--font-plex-mono), monospace"
            letterSpacing="0.06em"
          >
            TPST KRAGILAN · BSF
          </text>
        </g>
      </g>

      {/* ================= LAYER 3: FLOATING DATA CORE (STAGE 0 HERO) ================= */}
      <g className={floatClass}>
        {/* Signal beam down to TPST roof */}
        <line
          x1="390"
          y1="176"
          x2="390"
          y2="246"
          stroke={stage0Focus ? "#237a4b" : "#123524"}
          strokeWidth={stage0Focus ? "3" : "2"}
          strokeDasharray="4 4"
        />

        {/* Halo pulse ring when Stage 0 is focused */}
        {stage0Focus && (
          <rect
            x="288"
            y="84"
            width="204"
            height="96"
            rx="14"
            fill="none"
            stroke="#237a4b"
            strokeWidth="2.4"
            strokeDasharray="7 5"
          />
        )}

        <g transform="translate(296, 92)">
          <rect x="4" y="8" width="188" height="80" rx="10" fill="#123524" opacity="0.16" />
          <rect
            x="0"
            y="0"
            width="188"
            height="80"
            rx="10"
            fill="#123524"
            stroke={stage0Focus ? "#4ca372" : "#ffffff"}
            strokeOpacity={stage0Focus ? "0.95" : "0.25"}
            strokeWidth="1.8"
          />
          <path d="M 0 10 Q 0 0 10 0 H 178 Q 188 0 188 10 V 24 H 0 Z" fill="#237a4b" />
          <text
            x="10"
            y="16"
            fill="#ffffff"
            fontSize="10"
            fontWeight="600"
            fontFamily="var(--font-plex-mono), monospace"
            letterSpacing="0.06em"
          >
            BACKEND CORE · TERUJI
          </text>

          <text
            x="12"
            y="55"
            fill="#ffffff"
            fontSize="23"
            fontWeight="800"
            fontFamily="var(--font-inter), sans-serif"
          >
            133 PASS
          </text>
          <text
            x="12"
            y="71"
            fill="#e2f1e8"
            fontSize="9"
            fontWeight="500"
            fontFamily="var(--font-plex-mono), monospace"
          >
            PYTEST · RBAC · MANUAL
          </text>

          {/* Mini bar telemetry */}
          <rect x="140" y="48" width="8" height="20" rx="2" fill="#4ca372" />
          <rect x="152" y="38" width="8" height="30" rx="2" fill="#e5a33c" />
          <rect x="164" y="32" width="8" height="36" rx="2" fill="#4ca372" />
        </g>
      </g>

      {/* ================= LAYER 4: STASIUN INKLUSIF TUWANGGANA (STAGE 2) ================= */}
      <g opacity={stage2Active ? 1 : 0.38}>
        {!fallbackMode && activeStage === 2 && (
          <polygon
            points={pts([
              iso(-202, 54, 1, ox, oy),
              iso(-86, 54, 1, ox, oy),
              iso(-86, 158, 1, ox, oy),
              iso(-202, 158, 1, ox, oy),
            ])}
            fill="#fcf3e1"
            fillOpacity="0.85"
            stroke="#c87e14"
            strokeWidth="2.5"
            strokeDasharray="8 5"
          />
        )}

        {/* Accessible wide deck + ramp */}
        <IsoBox
          u={-192}
          v={66}
          z={0}
          du={96}
          dv={82}
          dz={10}
          ox={ox}
          oy={oy}
          top="#ffffff"
          left="#e6eee9"
          right="#cdd9d1"
        />
        {/* Ramp stripe */}
        <polygon
          points={pts([
            iso(-96, 86, 10, ox, oy),
            iso(-78, 86, 0, ox, oy),
            iso(-78, 122, 0, ox, oy),
            iso(-96, 122, 10, ox, oy),
          ])}
          fill="#e5a33c"
          stroke="#123524"
          strokeWidth="1.2"
        />

        {/* Inclusive Large-Button + Voice Kiosk */}
        <IsoBox
          u={-166}
          v={82}
          z={10}
          du={42}
          dv={36}
          dz={38}
          ox={ox}
          oy={oy}
          top="#e5a33c"
          left="#c87e14"
          right="#945b0b"
        />
        {/* Tactile display panel */}
        <IsoBox
          u={-158}
          v={88}
          z={48}
          du={26}
          dv={20}
          dz={18}
          ox={ox}
          oy={oy}
          top="#24553c"
          left="#123524"
          right="#0b2418"
        />

        {/* Floating Accessibility + Voice Emblem */}
        {(() => {
          const [kx, ky] = iso(-145, 98, 86, ox, oy);
          return (
            <g>
              <circle cx={kx} cy={ky} r="18" fill="#c87e14" stroke="#123524" strokeWidth="2" />
              {/* Voice wave + human dot */}
              <circle cx={kx - 3} cy={ky - 5} r="3.2" fill="#ffffff" />
              <path
                d={`M ${kx - 9} ${ky + 7} C ${kx - 9} ${ky + 1}, ${kx + 3} ${ky + 1}, ${kx + 3} ${ky + 7}`}
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d={`M ${kx + 6} ${ky - 6} Q ${kx + 12} ${ky} ${kx + 6} ${ky + 6}`}
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </g>
          );
        })()}

        {/* Label Plate */}
        <g transform="translate(46, 444)">
          <rect x="3" y="6" width="214" height="44" rx="9" fill="#123524" opacity="0.10" />
          <rect
            x="0"
            y="0"
            width="214"
            height="44"
            rx="9"
            fill="#faf1df"
            stroke="#c67c14"
            strokeOpacity="0.45"
            strokeWidth="1.4"
          />
          <text
            x="12"
            y="18"
            fill="#c67c14"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="var(--font-plex-mono), monospace"
          >
            STASIUN INKLUSIF · SUARA
          </text>
          <text
            x="12"
            y="35"
            fill="#123524"
            fontSize="12.5"
            fontWeight="700"
            fontFamily="var(--font-inter), sans-serif"
          >
            Operator &amp; Rekan Tuwanggana
          </text>
        </g>
      </g>

      {/* ================= LAYER 5: DOWNSTREAM CIRCULAR ECONOMY (STAGE 3) ================= */}
      <g opacity={stage3Active ? 1 : 0.34}>
        {/* Kebun & Kolam Lele (Maggot & Kasgot Receiver) */}
        <IsoBox
          u={114}
          v={-6}
          z={0}
          du={84}
          dv={78}
          dz={8}
          ox={ox}
          oy={oy}
          top="#e4f3ea"
          left="#c5dfd0"
          right="#a7cbb7"
        />
        {/* Kolam water basin */}
        <polygon
          points={pts([
            iso(124, 4, 9, ox, oy),
            iso(188, 4, 9, ox, oy),
            iso(188, 42, 9, ox, oy),
            iso(124, 42, 9, ox, oy),
          ])}
          fill="#237a4b"
          stroke="#123524"
          strokeWidth="1.4"
        />
        {/* Ripples */}
        <line
          x1={iso(136, 18, 9, ox, oy)[0]}
          y1={iso(136, 18, 9, ox, oy)[1]}
          x2={iso(164, 18, 9, ox, oy)[0]}
          y2={iso(164, 18, 9, ox, oy)[1]}
          stroke="#e4f3ea"
          strokeWidth="1.8"
        />
        <line
          x1={iso(148, 30, 9, ox, oy)[0]}
          y1={iso(148, 30, 9, ox, oy)[1]}
          x2={iso(176, 30, 9, ox, oy)[0]}
          y2={iso(176, 30, 9, ox, oy)[1]}
          stroke="#e4f3ea"
          strokeWidth="1.8"
        />
        {/* Garden bed with kasgot crops */}
        <IsoBox u={124} v={48} z={8} du={64} dv={18} dz={8} ox={ox} oy={oy} top="#4ca372" left="#237a4b" right="#195b37" />

        {/* Jalan Gang Paving Daur Ulang */}
        <IsoBox u={46} v={118} z={0} du={78} dv={42} dz={6} ox={ox} oy={oy} top="#f6f3eb" left="#e0d6c3" right="#c9beaa" />
        {/* Interlocking paving tiles */}
        <IsoBox u={54} v={126} z={6} du={18} dv={14} dz={3} ox={ox} oy={oy} top="#e06d47" left="#c84b24" right="#943417" strokeWidth={1} />
        <IsoBox u={76} v={126} z={6} du={18} dv={14} dz={3} ox={ox} oy={oy} top="#e5a33c" left="#c87e14" right="#945b0b" strokeWidth={1} />
        <IsoBox u={98} v={126} z={6} du={18} dv={14} dz={3} ox={ox} oy={oy} top="#e06d47" left="#c84b24" right="#943417" strokeWidth={1} />
        <IsoBox u={64} v={142} z={6} du={18} dv={14} dz={3} ox={ox} oy={oy} top="#e5a33c" left="#c87e14" right="#945b0b" strokeWidth={1} />
        <IsoBox u={86} v={142} z={6} du={18} dv={14} dz={3} ox={ox} oy={oy} top="#e06d47" left="#c84b24" right="#943417" strokeWidth={1} />

        {/* Papan Dampak Publik */}
        <IsoBox u={148} v={106} z={0} du={10} dv={10} dz={52} ox={ox} oy={oy} top="#24553c" left="#123524" right="#0b2418" />
        <IsoBox u={134} v={106} z={34} du={44} dv={8} dz={34} ox={ox} oy={oy} top="#123524" left="#ffffff" right="#237a4b" />

        {/* Downstream Legend Tag */}
        <g transform="translate(508, 444)">
          <rect x="3" y="6" width="234" height="44" rx="9" fill="#123524" opacity="0.10" />
          <rect
            x="0"
            y="0"
            width="234"
            height="44"
            rx="9"
            fill="#e2f1e8"
            stroke="#237a4b"
            strokeOpacity="0.45"
            strokeWidth="1.4"
          />
          <text
            x="12"
            y="18"
            fill="#237a4b"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="var(--font-plex-mono), monospace"
          >
            HILIR EKONOMI SIRKULAR
          </text>
          <text
            x="12"
            y="35"
            fill="#123524"
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-inter), sans-serif"
          >
            Kolam · Kasgot · Paving · Dampak
          </text>
        </g>
      </g>
    </svg>
  );
}

"use client";

import React from "react";

export type Slide04AiIsoProps = {
  activeMode: "voice" | "vision" | "rag";
  visionSample?: "organik" | "sachet";
  verified?: boolean;
  guardrailDenied?: boolean;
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
  strokeWidth = 1.5,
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
      {/* Left face (facing +v) */}
      <polygon points={pts([p010, p110, p111, p011])} fill={left} />
      {/* Right face (facing +u) */}
      <polygon points={pts([p100, p110, p111, p101])} fill={right} />
      {/* Top face (+z) */}
      <polygon points={pts([p001, p101, p111, p011])} fill={top} />
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/*                         MODE 1: VOICE-TO-LOG SCENE                         */
/* -------------------------------------------------------------------------- */

function VoiceIsoScene({
  verified,
  reduced,
}: {
  verified: boolean;
  reduced: boolean;
}) {
  const ox = 380;
  const oy = 270;

  // Conduit anchor points
  const micOut = iso(-92, 65, 58, ox, oy);
  const prismIn = iso(-24, 24, 54, ox, oy);
  const prismOut = iso(24, -24, 54, ox, oy);
  const gateIn = iso(88, -72, 54, ox, oy);

  const flowClass = reduced ? "" : "flow-line";
  const floatClass = reduced ? "" : "iso-float";

  return (
    <g>
      {/* Soft floating floor shadow */}
      <polygon
        points={pts([
          iso(-210, -165, -18, ox, oy),
          iso(210, -165, -18, ox, oy),
          iso(210, 165, -18, ox, oy),
          iso(-210, 165, -18, ox, oy),
        ])}
        fill="#123524"
        opacity="0.065"
      />
      {/* Ground architectural diamond base */}
      <polygon
        points={pts([
          iso(-210, 165, 0, ox, oy),
          iso(210, 165, 0, ox, oy),
          iso(210, 165, -8, ox, oy),
          iso(-210, 165, -8, ox, oy),
        ])}
        fill="#d5e2d9"
        stroke="#b5c9bc"
        strokeWidth="1"
      />
      <polygon
        points={pts([
          iso(210, -165, 0, ox, oy),
          iso(210, 165, 0, ox, oy),
          iso(210, 165, -8, ox, oy),
          iso(210, -165, -8, ox, oy),
        ])}
        fill="#c1d3c7"
        stroke="#b5c9bc"
        strokeWidth="1"
      />
      <polygon
        points={pts([
          iso(-210, -165, 0, ox, oy),
          iso(210, -165, 0, ox, oy),
          iso(210, 165, 0, ox, oy),
          iso(-210, 165, 0, ox, oy),
        ])}
        fill="#f8faf7"
        stroke="#c4d6ca"
        strokeWidth="1.4"
      />

      {/* 1. BOTTOM-LEFT: WEIGHING STATION + OPERATOR MIC */}
      <g>
        {/* Base platform */}
        <IsoBox
          u={-188}
          v={42}
          z={0}
          du={120}
          dv={102}
          dz={12}
          ox={ox}
          oy={oy}
          top="#ffffff"
          left="#e4ece7"
          right="#cdd9d1"
        />
        {/* Scale platform */}
        <IsoBox
          u={-172}
          v={62}
          z={12}
          du={56}
          dv={56}
          dz={8}
          ox={ox}
          oy={oy}
          top="#24553c"
          left="#123524"
          right="#0b2418"
        />
        {/* Organic bin on scale */}
        <IsoBox
          u={-164}
          v={70}
          z={20}
          du={40}
          dv={40}
          dz={34}
          ox={ox}
          oy={oy}
          top="#4ca372"
          left="#237a4b"
          right="#195b37"
        />
        {/* Organic top mound */}
        <IsoBox
          u={-158}
          v={76}
          z={54}
          du={28}
          dv={28}
          dz={8}
          ox={ox}
          oy={oy}
          top="#e5a33c"
          left="#c87e14"
          right="#945b0b"
        />

        {/* Operator microphone pedestal */}
        <IsoBox
          u={-106}
          v={54}
          z={12}
          du={28}
          dv={28}
          dz={44}
          ox={ox}
          oy={oy}
          top="#e06d47"
          left="#c84b24"
          right="#943417"
        />
        {/* Mic head capsule */}
        {(() => {
          const [mx, my] = iso(-92, 68, 72, ox, oy);
          return (
            <g>
              <line x1={mx} y1={my + 16} x2={mx} y2={my + 4} stroke="#123524" strokeWidth="3" />
              <rect
                x={mx - 8}
                y={my - 14}
                width="16"
                height="22"
                rx="8"
                fill="#123524"
                stroke="#ffffff"
                strokeWidth="1.5"
              />
              <line x1={mx - 4} y1={my - 6} x2={mx + 4} y2={my - 6} stroke="#e06d47" strokeWidth="1.5" />
              <line x1={mx - 4} y1={my - 1} x2={mx + 4} y2={my - 1} stroke="#e06d47" strokeWidth="1.5" />

              {/* Concentric isometric terracotta sound waves */}
              <path
                d={`M ${mx + 14} ${my - 12} Q ${mx + 26} ${my - 4} ${mx + 16} ${my + 8}`}
                fill="none"
                stroke="#c84b24"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d={`M ${mx + 23} ${my - 20} Q ${mx + 40} ${my - 5} ${mx + 26} ${my + 14}`}
                fill="none"
                stroke="#c84b24"
                strokeWidth="2"
                strokeOpacity="0.65"
                strokeLinecap="round"
              />
              <path
                d={`M ${mx + 33} ${my - 26} Q ${mx + 54} ${my - 6} ${mx + 36} ${my + 19}`}
                fill="none"
                stroke="#e06d47"
                strokeWidth="1.6"
                strokeOpacity="0.4"
                strokeLinecap="round"
              />
            </g>
          );
        })()}

        {/* Station label plate */}
        <g transform="translate(88, 430)">
          <rect x="0" y="3" width="184" height="32" rx="8" fill="#123524" opacity="0.12" />
          <rect x="0" y="0" width="184" height="32" rx="8" fill="#123524" />
          <text
            x="92"
            y="20"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="11.5"
            fontWeight="600"
            fontFamily="var(--font-plex-mono), monospace"
            letterSpacing="0.07em"
          >
            01 · TIMBANG + SUARA
          </text>
        </g>
      </g>

      {/* FLOW 1: MIC -> AI PRISM */}
      <g>
        <path
          d={`M ${micOut[0]} ${micOut[1]} L ${prismIn[0]} ${prismIn[1]}`}
          fill="none"
          stroke="#fbece6"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d={`M ${micOut[0]} ${micOut[1]} L ${prismIn[0]} ${prismIn[1]}`}
          fill="none"
          stroke="#c84b24"
          strokeWidth="3"
          className={flowClass}
        />
      </g>

      {/* FLOW 2: AI PRISM -> OPERATOR GATE */}
      <g>
        <path
          d={`M ${prismOut[0]} ${prismOut[1]} L ${gateIn[0]} ${gateIn[1]}`}
          fill="none"
          stroke={verified ? "#e4f3ea" : "#fcf3e1"}
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d={`M ${prismOut[0]} ${prismOut[1]} L ${gateIn[0]} ${gateIn[1]}`}
          fill="none"
          stroke={verified ? "#237a4b" : "#c87e14"}
          strokeWidth="3"
          className={flowClass}
        />
      </g>

      {/* 2. CENTER: AI PROCESSOR PRISM + FLOATING 4-FIELD CARD */}
      <g>
        {/* Base plinth */}
        <IsoBox
          u={-46}
          v={-46}
          z={0}
          du={92}
          dv={92}
          dz={12}
          ox={ox}
          oy={oy}
          top="#faf7f0"
          left="#e6dfd1"
          right="#d3cab8"
        />
        {/* Ochre accent mid-ring */}
        <IsoBox
          u={-34}
          v={-34}
          z={12}
          du={68}
          dv={68}
          dz={14}
          ox={ox}
          oy={oy}
          top="#e5a33c"
          left="#c87e14"
          right="#945b0b"
        />
        {/* Dark Forest AI Prism */}
        <IsoBox
          u={-30}
          v={-30}
          z={26}
          du={60}
          dv={60}
          dz={46}
          ox={ox}
          oy={oy}
          top="#24553c"
          left="#123524"
          right="#0b2418"
        />
        {/* Glowing diamond emblem on prism top */}
        <polygon
          points={pts([
            iso(0, -16, 73, ox, oy),
            iso(16, 0, 73, ox, oy),
            iso(0, 16, 73, ox, oy),
            iso(-16, 0, 73, ox, oy),
          ])}
          fill="#e5a33c"
          stroke="#ffffff"
          strokeWidth="1.5"
        />

        {/* Floating 4-Field Structured Form Card above prism */}
        <g className={floatClass}>
          <g transform="translate(215, 76)">
            {/* Soft elevation shadow */}
            <rect x="4" y="8" width="232" height="114" rx="10" fill="#123524" opacity="0.12" />
            <rect
              x="0"
              y="0"
              width="232"
              height="114"
              rx="10"
              fill="#ffffff"
              stroke="#123524"
              strokeOpacity="0.18"
              strokeWidth="1.5"
            />
            <path d="M 0 10 Q 0 0 10 0 H 222 Q 232 0 232 10 V 26 H 0 Z" fill="#123524" />
            <text
              x="12"
              y="17"
              fill="#ffffff"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="var(--font-plex-mono), monospace"
              letterSpacing="0.07em"
            >
              EKSTRAKSI AI · 4 KOLOM
            </text>
            <circle cx="216" cy="13" r="4.5" fill="#e5a33c" />

            {/* 2x2 data fields */}
            <rect x="10" y="34" width="102" height="32" rx="6" fill="#f5f4ee" stroke="#d5dfd9" strokeWidth="1" />
            <text x="16" y="46" fill="#5b7467" fontSize="8.5" fontWeight="600" fontFamily="var(--font-plex-mono), monospace">
              PADUKUHAN
            </text>
            <text x="16" y="60" fill="#123524" fontSize="12" fontWeight="700" fontFamily="var(--font-inter), sans-serif">
              Pogung Kidul
            </text>

            <rect x="120" y="34" width="102" height="32" rx="6" fill="#f9ebe5" stroke="#c84b24" strokeOpacity="0.35" strokeWidth="1" />
            <text x="126" y="46" fill="#c84b24" fontSize="8.5" fontWeight="600" fontFamily="var(--font-plex-mono), monospace">
              BERAT
            </text>
            <text x="126" y="60" fill="#c84b24" fontSize="12.5" fontWeight="700" fontFamily="var(--font-inter), sans-serif">
              420 kg
            </text>

            <rect x="10" y="72" width="102" height="32" rx="6" fill="#e2f1e8" stroke="#237a4b" strokeOpacity="0.35" strokeWidth="1" />
            <text x="16" y="84" fill="#237a4b" fontSize="8.5" fontWeight="600" fontFamily="var(--font-plex-mono), monospace">
              KATEGORI
            </text>
            <text x="16" y="98" fill="#123524" fontSize="12" fontWeight="700" fontFamily="var(--font-inter), sans-serif">
              Organik
            </text>

            <rect x="120" y="72" width="102" height="32" rx="6" fill="#f5f4ee" stroke="#d5dfd9" strokeWidth="1" />
            <text x="126" y="84" fill="#5b7467" fontSize="8.5" fontWeight="600" fontFamily="var(--font-plex-mono), monospace">
              CATATAN
            </text>
            <text x="126" y="98" fill="#314f40" fontSize="11" fontWeight="600" fontFamily="var(--font-inter), sans-serif">
              Plastik ringan
            </text>
          </g>
          {/* Connector stem to AI prism */}
          <line
            x1="365"
            y1="196"
            x2="380"
            y2="215"
            stroke="#123524"
            strokeOpacity="0.5"
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />
        </g>

        {/* Center label */}
        <g transform="translate(306, 376)">
          <rect x="0" y="3" width="148" height="28" rx="8" fill="#123524" opacity="0.08" />
          <rect x="0" y="0" width="148" height="28" rx="8" fill="#faf1df" stroke="#c67c14" strokeOpacity="0.55" strokeWidth="1.4" />
          <text
            x="74"
            y="18"
            textAnchor="middle"
            fill="#123524"
            fontSize="11"
            fontWeight="600"
            fontFamily="var(--font-plex-mono), monospace"
          >
            02 · PRISMA AI
          </text>
        </g>
      </g>

      {/* 3. TOP-RIGHT: OPERATOR VERIFICATION GATE */}
      <g>
        {/* Gate platform */}
        <IsoBox
          u={78}
          v={-136}
          z={0}
          du={114}
          dv={104}
          dz={12}
          ox={ox}
          oy={oy}
          top="#ffffff"
          left="#e4ece7"
          right="#cdd9d1"
        />
        {/* Gate pillar left */}
        <IsoBox
          u={92}
          v={-118}
          z={12}
          du={22}
          dv={22}
          dz={76}
          ox={ox}
          oy={oy}
          top="#24553c"
          left="#123524"
          right="#0b2418"
        />
        {/* Gate pillar right */}
        <IsoBox
          u={152}
          v={-64}
          z={12}
          du={22}
          dv={22}
          dz={76}
          ox={ox}
          oy={oy}
          top="#24553c"
          left="#123524"
          right="#0b2418"
        />
        {/* Top status console block */}
        <IsoBox
          u={106}
          v={-106}
          z={12}
          du={48}
          dv={48}
          dz={38}
          ox={ox}
          oy={oy}
          top={verified ? "#4ca372" : "#e5a33c"}
          left={verified ? "#237a4b" : "#c87e14"}
          right={verified ? "#195b37" : "#945b0b"}
        />

        {/* Big Floating Verification Badge */}
        {(() => {
          const [gx, gy] = iso(130, -82, 108, ox, oy);
          return (
            <g>
              <circle
                cx={gx}
                cy={gy}
                r="34"
                fill={verified ? "#237a4b" : "#c87e14"}
                stroke="#123524"
                strokeWidth="2.5"
              />
              {verified ? (
                <path
                  d={`M ${gx - 14} ${gy + 1} L ${gx - 4} ${gy + 11} L ${gx + 16} ${gy - 11}`}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : (
                <g stroke="#ffffff" strokeWidth="3.5" fill="none" strokeLinecap="round">
                  <circle cx={gx} cy={gy} r="14" strokeOpacity="0.95" />
                  <path d={`M ${gx} ${gy - 7} L ${gx} ${gy + 1} L ${gx + 6} ${gy + 5}`} />
                </g>
              )}
            </g>
          );
        })()}

        {/* Gate status card */}
        <g transform="translate(490, 294)">
          <rect x="3" y="6" width="222" height="54" rx="10" fill="#123524" opacity="0.11" />
          <rect
            x="0"
            y="0"
            width="222"
            height="54"
            rx="10"
            fill={verified ? "#e2f1e8" : "#faf1df"}
            stroke={verified ? "#237a4b" : "#c67c14"}
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <text
            x="14"
            y="22"
            fill={verified ? "#237a4b" : "#c67c14"}
            fontSize="10.5"
            fontWeight="600"
            fontFamily="var(--font-plex-mono), monospace"
            letterSpacing="0.06em"
          >
            03 · GERBANG OPERATOR
          </text>
          <text
            x="14"
            y="42"
            fill="#123524"
            fontSize="13.5"
            fontWeight="700"
            fontFamily="var(--font-inter), sans-serif"
          >
            {verified ? "TERVERIFIKASI ✓ DISIMPAN" : "MENUNGGU KONFIRMASI"}
          </text>
        </g>
      </g>
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/*                         MODE 2: WASTE VISION SCENE                         */
/* -------------------------------------------------------------------------- */

function VisionIsoScene({
  visionSample,
  verified,
  reduced,
}: {
  visionSample: "organik" | "sachet";
  verified: boolean;
  reduced: boolean;
}) {
  const ox = 355;
  const oy = 315;
  const isOrganik = visionSample === "organik";
  const accent = isOrganik ? "#237a4b" : "#c84b24";
  const accentTint = isOrganik ? "#e4f3ea" : "#fbece6";

  // Overhead gantry lens position
  const lensPos = iso(0, 0, 152, ox, oy);
  const trayTL = iso(-74, -56, 38, ox, oy);
  const trayTR = iso(74, -56, 38, ox, oy);
  const trayBR = iso(74, 56, 38, ox, oy);
  const trayBL = iso(-74, 56, 38, ox, oy);

  return (
    <g>
      {/* Soft floating floor shadow */}
      <polygon
        points={pts([
          iso(-200, -155, -18, ox, oy),
          iso(215, -155, -18, ox, oy),
          iso(215, 155, -18, ox, oy),
          iso(-200, 155, -18, ox, oy),
        ])}
        fill="#123524"
        opacity="0.065"
      />
      {/* Architectural floor diamond */}
      <polygon
        points={pts([
          iso(-200, 155, 0, ox, oy),
          iso(215, 155, 0, ox, oy),
          iso(215, 155, -8, ox, oy),
          iso(-200, 155, -8, ox, oy),
        ])}
        fill="#d5e2d9"
        stroke="#b5c9bc"
        strokeWidth="1"
      />
      <polygon
        points={pts([
          iso(215, -155, 0, ox, oy),
          iso(215, 155, 0, ox, oy),
          iso(215, 155, -8, ox, oy),
          iso(215, -155, -8, ox, oy),
        ])}
        fill="#c1d3c7"
        stroke="#b5c9bc"
        strokeWidth="1"
      />
      <polygon
        points={pts([
          iso(-200, -155, 0, ox, oy),
          iso(215, -155, 0, ox, oy),
          iso(215, 155, 0, ox, oy),
          iso(-200, 155, 0, ox, oy),
        ])}
        fill="#f8faf7"
        stroke="#c4d6ca"
        strokeWidth="1.4"
      />

      {/* Sorting table legs */}
      <IsoBox u={-110} v={-80} z={0} du={16} dv={16} dz={32} ox={ox} oy={oy} top="#24553c" left="#123524" right="#0b2418" />
      <IsoBox u={94} v={-80} z={0} du={16} dv={16} dz={32} ox={ox} oy={oy} top="#24553c" left="#123524" right="#0b2418" />
      <IsoBox u={-110} v={64} z={0} du={16} dv={16} dz={32} ox={ox} oy={oy} top="#24553c" left="#123524" right="#0b2418" />
      <IsoBox u={94} v={64} z={0} du={16} dv={16} dz={32} ox={ox} oy={oy} top="#24553c" left="#123524" right="#0b2418" />

      {/* Main isometric sorting table slab */}
      <IsoBox
        u={-118}
        v={-88}
        z={28}
        du={236}
        dv={176}
        dz={12}
        ox={ox}
        oy={oy}
        top="#ffffff"
        left="#e6eee9"
        right="#cdd9d1"
      />

      {/* Recessed inspection tray */}
      <polygon
        points={pts([trayTL, trayTR, trayBR, trayBL])}
        fill={isOrganik ? "#eff7f2" : "#faf0ec"}
        stroke={accent}
        strokeWidth="2.5"
        strokeDasharray={isOrganik ? undefined : "8 5"}
      />

      {/* TRAY CONTENTS: Organik vs Sachet Basah */}
      {isOrganik ? (
        <g>
          {/* Clean segregated organic kitchen produce blocks/mounds */}
          <IsoBox u={-46} v={-30} z={40} du={38} dv={32} dz={22} ox={ox} oy={oy} top="#4ca372" left="#237a4b" right="#195b37" />
          <IsoBox u={-4} v={-36} z={40} du={36} dv={30} dz={16} ox={ox} oy={oy} top="#e5a33c" left="#c87e14" right="#945b0b" />
          <IsoBox u={-28} v={4} z={40} du={44} dv={32} dz={28} ox={ox} oy={oy} top="#63ba88" left="#237a4b" right="#195b37" />
          <IsoBox u={20} v={-6} z={40} du={34} dv={36} dz={20} ox={ox} oy={oy} top="#4ca372" left="#237a4b" right="#195b37" />
          <IsoBox u={-8} v={-12} z={62} du={26} dv={24} dz={14} ox={ox} oy={oy} top="#e5a33c" left="#c87e14" right="#945b0b" />
        </g>
      ) : (
        <g>
          {/* Wet mixed multilayer sachets + dark organic residue stains */}
          <IsoBox u={-52} v={-24} z={40} du={46} dv={26} dz={12} ox={ox} oy={oy} top="#e06d47" left="#c84b24" right="#943417" />
          <IsoBox u={-16} v={-32} z={40} du={42} dv={34} dz={10} ox={ox} oy={oy} top="#a6b3ac" left="#74847b" right="#526158" />
          <IsoBox u={-24} v={8} z={40} du={48} dv={24} dz={14} ox={ox} oy={oy} top="#c84b24" left="#943417" right="#6b230d" />
          <IsoBox u={16} v={-4} z={40} du={38} dv={30} dz={16} ox={ox} oy={oy} top="#d5dde0" left="#8a9992" right="#56665e" />
          {/* Wet contamination patch */}
          <polygon
            points={pts([
              iso(-18, -10, 54, ox, oy),
              iso(20, -14, 54, ox, oy),
              iso(14, 18, 54, ox, oy),
              iso(-22, 12, 54, ox, oy),
            ])}
            fill="#945b0b"
            fillOpacity="0.82"
            stroke="#123524"
            strokeWidth="1.2"
          />
          <IsoBox u={-8} v={-6} z={54} du={24} dv={16} dz={8} ox={ox} oy={oy} top="#e06d47" left="#c84b24" right="#943417" />
        </g>
      )}

      {/* Overhead Scanner Gantry Frame */}
      <IsoBox u={-114} v={-84} z={40} du={12} dv={12} dz={118} ox={ox} oy={oy} top="#24553c" left="#123524" right="#0b2418" />
      <IsoBox u={102} v={-84} z={40} du={12} dv={12} dz={118} ox={ox} oy={oy} top="#24553c" left="#123524" right="#0b2418" />
      {/* Horizontal gantry crossbar */}
      <IsoBox u={-114} v={-84} z={154} du={228} dv={14} dz={12} ox={ox} oy={oy} top="#24553c" left="#123524" right="#0b2418" />
      {/* Camera arm extending over center */}
      <IsoBox u={-10} v={-84} z={154} du={20} dv={94} dz={10} ox={ox} oy={oy} top="#24553c" left="#123524" right="#0b2418" />
      {/* Camera scanner pod */}
      <IsoBox u={-20} v={-20} z={138} du={40} dv={40} dz={22} ox={ox} oy={oy} top={accent} left="#123524" right="#0b2418" />

      {/* Translucent scan light cone */}
      <polygon
        points={pts([lensPos, trayTL, trayBL, trayBR, trayTR])}
        fill={accent}
        fillOpacity="0.11"
      />

      {/* Animated sweep scan line across tray */}
      {!reduced && (
        <g className="scan-beam">
          <line
            x1={trayTL[0] + 10}
            y1={trayTL[1] - 40}
            x2={trayTR[0] - 10}
            y2={trayTR[1] - 40}
            stroke={accent}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* STOP GATE / LOCK AT OUTPUT CHUTE (for Sachet < 0.70) */}
      {!isOrganik && (
        <g>
          {/* Output chute bar */}
          <IsoBox
            u={118}
            v={-36}
            z={28}
            du={58}
            dv={72}
            dz={10}
            ox={ox}
            oy={oy}
            top={verified ? "#e4f3ea" : "#fbece6"}
            left="#e5d4cd"
            right="#cbb4aa"
          />
          {/* Barrier gate */}
          <IsoBox
            u={126}
            v={-34}
            z={38}
            du={10}
            dv={68}
            dz={verified ? 6 : 36}
            ox={ox}
            oy={oy}
            top={verified ? "#4ca372" : "#e06d47"}
            left={verified ? "#237a4b" : "#c84b24"}
            right={verified ? "#195b37" : "#943417"}
          />
          {/* Padlock badge on barrier */}
          {(() => {
            const [lx, ly] = iso(144, 0, 96, ox, oy);
            return (
              <g>
                <circle
                  cx={lx}
                  cy={ly}
                  r="24"
                  fill={verified ? "#237a4b" : "#c84b24"}
                  stroke="#123524"
                  strokeWidth="2.2"
                />
                {verified ? (
                  <path
                    d={`M ${lx - 9} ${ly + 1} L ${lx - 2} ${ly + 8} L ${lx + 10} ${ly - 7}`}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ) : (
                  <g fill="none" stroke="#ffffff" strokeWidth="2.6">
                    <path d={`M ${lx - 7} ${ly - 2} V ${ly - 8} A 7 7 0 0 1 ${lx + 7} ${ly - 8} V ${ly - 2}`} />
                    <rect x={lx - 10} y={ly - 2} width="20" height="14" rx="2" fill="#ffffff" />
                    <circle cx={lx} cy={ly + 5} r="2.2" fill="#c84b24" stroke="none" />
                  </g>
                )}
              </g>
            );
          })()}
        </g>
      )}

      {/* FLOATING SCOREBOARD HUD (TOP-RIGHT) */}
      <g className={reduced ? "" : "iso-float"}>
        <g transform="translate(466, 56)">
          <rect x="4" y="8" width="254" height="126" rx="10" fill="#123524" opacity="0.12" />
          <rect
            x="0"
            y="0"
            width="254"
            height="126"
            rx="10"
            fill="#ffffff"
            stroke="#123524"
            strokeOpacity="0.18"
            strokeWidth="1.5"
          />
          <path d="M 0 10 Q 0 0 10 0 H 244 Q 254 0 254 10 V 28 H 0 Z" fill={accent} />
          <text
            x="14"
            y="18.5"
            fill="#ffffff"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="var(--font-plex-mono), monospace"
            letterSpacing="0.07em"
          >
            {isOrganik ? "SKOR DI ATAS AMBANG" : "PERINGATAN AMBANG 0,70"}
          </text>

          <text
            x="16"
            y="72"
            fill={accent}
            fontSize="33"
            fontWeight="800"
            fontFamily="var(--font-inter), sans-serif"
          >
            {isOrganik ? "0,92 > 0,70" : "0,58 < 0,70"}
          </text>

          <rect
            x="14"
            y="86"
            width="226"
            height="28"
            rx="7"
            fill={accentTint}
            stroke={accent}
            strokeOpacity="0.4"
            strokeWidth="1.2"
          />
          <text
            x="127"
            y="104"
            textAnchor="middle"
            fill={accent}
            fontSize="11"
            fontWeight="600"
            fontFamily="var(--font-plex-mono), monospace"
            letterSpacing="0.05em"
          >
            {verified
              ? "TERVERIFIKASI OPERATOR ✓"
              : isOrganik
                ? "SIAP KONFIRMASI"
                : "WAJIB VERIFIKASI MANUAL"}
          </text>
        </g>
      </g>

      {/* Bottom Caption Plate */}
      <g transform="translate(48, 466)">
        <rect x="0" y="3" width="276" height="34" rx="8" fill="#123524" opacity="0.12" />
        <rect x="0" y="0" width="276" height="34" rx="8" fill="#123524" />
        <text
          x="138"
          y="21"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-plex-mono), monospace"
          letterSpacing="0.06em"
        >
          {isOrganik
            ? "SAMPEL A · ORGANIK TERPILAH"
            : "SAMPEL B · SACHET MULTILAYER BASAH"}
        </text>
      </g>
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/*                      MODE 3: RAG READ-ONLY & RBAC SCENE                    */
/* -------------------------------------------------------------------------- */

function RagIsoScene({
  guardrailDenied,
  reduced,
}: {
  guardrailDenied: boolean;
  reduced: boolean;
}) {
  const ox = 380;
  const oy = 295;

  const leftNode = iso(-115, 20, 48, ox, oy);
  const shieldCenter = iso(0, 0, 52, ox, oy);
  const rightNode = iso(120, -25, 52, ox, oy);
  const flowClass = reduced ? "" : "flow-line";

  return (
    <g>
      {/* Soft floating floor shadow */}
      <polygon
        points={pts([
          iso(-215, -150, -18, ox, oy),
          iso(215, -150, -18, ox, oy),
          iso(215, 150, -18, ox, oy),
          iso(-215, 150, -18, ox, oy),
        ])}
        fill="#123524"
        opacity="0.065"
      />
      {/* Floor diamond */}
      <polygon
        points={pts([
          iso(-215, 150, 0, ox, oy),
          iso(215, 150, 0, ox, oy),
          iso(215, 150, -8, ox, oy),
          iso(-215, 150, -8, ox, oy),
        ])}
        fill="#d5e2d9"
        stroke="#b5c9bc"
        strokeWidth="1"
      />
      <polygon
        points={pts([
          iso(215, -150, 0, ox, oy),
          iso(215, 150, 0, ox, oy),
          iso(215, 150, -8, ox, oy),
          iso(215, -150, -8, ox, oy),
        ])}
        fill="#c1d3c7"
        stroke="#b5c9bc"
        strokeWidth="1"
      />
      <polygon
        points={pts([
          iso(-215, -150, 0, ox, oy),
          iso(215, -150, 0, ox, oy),
          iso(215, 150, 0, ox, oy),
          iso(-215, 150, 0, ox, oy),
        ])}
        fill="#f8faf7"
        stroke="#c4d6ca"
        strokeWidth="1.4"
      />

      {/* 1. LEFT: SOP-TPST-04 BOOK STACK & INVENTORY LEDGER */}
      <g>
        <IsoBox u={-196} v={-18} z={0} du={116} dv={116} dz={10} ox={ox} oy={oy} top="#ffffff" left="#e4ece7" right="#cdd9d1" />

        {/* Stacked SOP-TPST-04 Binders */}
        <IsoBox u={-182} v={22} z={10} du={58} dv={48} dz={16} ox={ox} oy={oy} top="#24553c" left="#123524" right="#faf7f0" />
        <IsoBox u={-180} v={24} z={26} du={58} dv={48} dz={16} ox={ox} oy={oy} top="#2e6b4c" left="#123524" right="#faf7f0" />
        <IsoBox u={-184} v={20} z={42} du={58} dv={48} dz={16} ox={ox} oy={oy} top="#4ca372" left="#123524" right="#ffffff" />

        {/* Inventory Ledger Stock Blocks (42 Karung) */}
        <IsoBox u={-154} v={-12} z={10} du={44} dv={26} dz={22} ox={ox} oy={oy} top="#e5a33c" left="#c87e14" right="#945b0b" />
        <IsoBox u={-150} v={-10} z={32} du={36} dv={22} dz={18} ox={ox} oy={oy} top="#4ca372" left="#237a4b" right="#195b37" />

        {/* Tag for SOP & Ledger */}
        <g transform="translate(46, 396)">
          <rect x="3" y="6" width="212" height="58" rx="9" fill="#123524" opacity="0.11" />
          <rect
            x="0"
            y="0"
            width="212"
            height="58"
            rx="9"
            fill="#ffffff"
            stroke="#123524"
            strokeOpacity="0.18"
            strokeWidth="1.5"
          />
          <path d="M 0 9 Q 0 0 9 0 H 203 Q 212 0 212 9 V 22 H 0 Z" fill="#123524" />
          <text
            x="12"
            y="15"
            fill="#ffffff"
            fontSize="10"
            fontWeight="600"
            fontFamily="var(--font-plex-mono), monospace"
            letterSpacing="0.06em"
          >
            SUMBER RUJUKAN
          </text>
          <text
            x="12"
            y="41"
            fill="#123524"
            fontSize="12.5"
            fontWeight="700"
            fontFamily="var(--font-inter), sans-serif"
          >
            SOP-TPST-04 · Stok 42 krg
          </text>
        </g>
      </g>

      {/* ONE-WAY READ-ONLY PIPE (Left -> Shield -> Right) */}
      <g>
        <path
          d={`M ${leftNode[0]} ${leftNode[1]} L ${shieldCenter[0] - 24} ${shieldCenter[1]}`}
          fill="none"
          stroke="#e4f3ea"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d={`M ${leftNode[0]} ${leftNode[1]} L ${shieldCenter[0] - 24} ${shieldCenter[1]}`}
          fill="none"
          stroke="#237a4b"
          strokeWidth="3.2"
          className={flowClass}
        />

        <path
          d={`M ${shieldCenter[0] + 24} ${shieldCenter[1]} L ${rightNode[0] - 26} ${rightNode[1]}`}
          fill="none"
          stroke="#e4f3ea"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d={`M ${shieldCenter[0] + 24} ${shieldCenter[1]} L ${rightNode[0] - 26} ${rightNode[1]}`}
          fill="none"
          stroke="#237a4b"
          strokeWidth="3.2"
          className={flowClass}
        />
      </g>

      {/* BLOCKED REVERSE WRITE-BACK ARROW WHEN GUARDRAIL DENIED */}
      {guardrailDenied && (
        <g>
          <path
            d={`M ${rightNode[0] - 18} ${rightNode[1] + 28} L ${shieldCenter[0] + 38} ${shieldCenter[1] + 26}`}
            fill="none"
            stroke="#c84b24"
            strokeWidth="4"
            strokeDasharray="6 5"
          />
          {/* Blocked X wall */}
          <line
            x1={shieldCenter[0] + 34}
            y1={shieldCenter[1] + 6}
            x2={shieldCenter[0] + 34}
            y2={shieldCenter[1] + 46}
            stroke="#c84b24"
            strokeWidth="5"
          />
          <circle cx={shieldCenter[0] + 34} cy={shieldCenter[1] + 26} r="14" fill="#c84b24" stroke="#123524" strokeWidth="2" />
          <path
            d={`M ${shieldCenter[0] + 28} ${shieldCenter[1] + 20} L ${shieldCenter[0] + 40} ${shieldCenter[1] + 32} M ${shieldCenter[0] + 40} ${shieldCenter[1] + 20} L ${shieldCenter[0] + 28} ${shieldCenter[1] + 32}`}
            stroke="#ffffff"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Label on blocked arrow */}
          <rect
            x={shieldCenter[0] + 54}
            y={shieldCenter[1] + 42}
            width="154"
            height="24"
            rx="6"
            fill="#f9ebe5"
            stroke="#c84b24"
            strokeOpacity="0.5"
            strokeWidth="1.4"
          />
          <text
            x={shieldCenter[0] + 131}
            y={shieldCenter[1] + 58}
            textAnchor="middle"
            fill="#c84b24"
            fontSize="10"
            fontWeight="600"
            fontFamily="var(--font-plex-mono), monospace"
          >
            UBAH HARGA → DENIED
          </text>
        </g>
      )}

      {/* 2. CENTER: RBAC SHIELD + AUDIT LOG GATE */}
      <g>
        <IsoBox
          u={-34}
          v={-34}
          z={0}
          du={68}
          dv={68}
          dz={14}
          ox={ox}
          oy={oy}
          top={guardrailDenied ? "#fbece6" : "#e4f3ea"}
          left={guardrailDenied ? "#e8c4b8" : "#c6dfd1"}
          right={guardrailDenied ? "#d1a394" : "#a8ccb8"}
        />

        {/* Shield Emblem */}
        <g transform={`translate(${shieldCenter[0]}, ${shieldCenter[1] - 12})`}>
          <path
            d="M 0 -46 L 38 -30 V 4 C 38 28 19 42 0 50 C -19 42 -38 28 -38 4 V -30 Z"
            fill={guardrailDenied ? "#c84b24" : "#123524"}
            stroke="#123524"
            strokeWidth="3"
          />
          <path
            d="M 0 -36 L 28 -23 V 3 C 28 20 14 31 0 38 C -14 31 -28 20 -28 3 V -23 Z"
            fill={guardrailDenied ? "#e06d47" : "#237a4b"}
          />
          {/* Padlock inside shield */}
          <path
            d="M -9 -3 V -10 A 9 9 0 0 1 9 -10 V -3"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3"
          />
          <rect x="-13" y="-3" width="26" height="20" rx="2" fill="#ffffff" />
          <circle cx="0" cy="7" r="3" fill={guardrailDenied ? "#c84b24" : "#123524"} />
        </g>

        {/* RBAC + Audit Label Plate */}
        <g transform="translate(268, 366)">
          <rect x="0" y="4" width="224" height="42" rx="8" fill="#123524" opacity="0.12" />
          <rect
            x="0"
            y="0"
            width="224"
            height="42"
            rx="8"
            fill={guardrailDenied ? "#c84b24" : "#123524"}
          />
          <text
            x="112"
            y="18"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="var(--font-plex-mono), monospace"
            letterSpacing="0.06em"
          >
            READ-ONLY · RBAC + AUDIT LOG
          </text>
          <text
            x="112"
            y="34"
            textAnchor="middle"
            fill={guardrailDenied ? "#f9ebe5" : "#e2f1e8"}
            fontSize="9.5"
            fontWeight="500"
            fontFamily="var(--font-plex-mono), monospace"
          >
            {guardrailDenied ? "STATUS: MUTASI DITOLAK AMAN" : "STATUS: AKSES BACA TERCATAT"}
          </text>
        </g>
      </g>

      {/* 3. RIGHT: ISOMETRIC ASSISTANT TERMINAL + CITED ANSWER BUBBLE */}
      <g>
        <IsoBox u={84} v={-96} z={0} du={108} dv={96} dz={12} ox={ox} oy={oy} top="#ffffff" left="#e4ece7" right="#cdd9d1" />
        {/* Terminal base */}
        <IsoBox u={110} v={-74} z={12} du={52} dv={48} dz={18} ox={ox} oy={oy} top="#24553c" left="#123524" right="#0b2418" />
        {/* Monitor upright slab */}
        <IsoBox u={128} v={-82} z={30} du={18} dv={68} dz={68} ox={ox} oy={oy} top="#24553c" left="#123524" right="#0b2418" />

        {/* Screen face lines */}
        <polygon
          points={pts([
            iso(126, -76, 90, ox, oy),
            iso(126, -20, 90, ox, oy),
            iso(126, -20, 40, ox, oy),
            iso(126, -76, 40, ox, oy),
          ])}
          fill={guardrailDenied ? "#fbece6" : "#e4f3ea"}
          stroke="#123524"
          strokeWidth="1.5"
        />

        {/* Floating Cited Answer Bubble */}
        <g className={reduced ? "" : "iso-float"}>
          <g transform="translate(468, 56)">
            <rect x="4" y="8" width="246" height="96" rx="10" fill="#123524" opacity="0.12" />
            <rect
              x="0"
              y="0"
              width="246"
              height="96"
              rx="10"
              fill="#ffffff"
              stroke="#123524"
              strokeOpacity="0.18"
              strokeWidth="1.5"
            />
            <path
              d="M 0 10 Q 0 0 10 0 H 236 Q 246 0 246 10 V 26 H 0 Z"
              fill={guardrailDenied ? "#c84b24" : "#237a4b"}
            />
            <text
              x="12"
              y="17"
              fill="#ffffff"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="var(--font-plex-mono), monospace"
              letterSpacing="0.06em"
            >
              {guardrailDenied ? "GUARDRAIL RBAC AKTIF" : "JAWABAN BERSITASI"}
            </text>

            <text x="12" y="48" fill="#123524" fontSize="12.5" fontWeight="700" fontFamily="var(--font-inter), sans-serif">
              {guardrailDenied
                ? "Akses tulis ditolak otomatis."
                : "Merujuk dokumen & stok valid."}
            </text>
            <text x="12" y="66" fill="#5b7467" fontSize="11" fontWeight="500" fontFamily="var(--font-inter), sans-serif">
              {guardrailDenied
                ? "Hanya peran berwenang di backend."
                : "Tanpa mengubah data operasional."}
            </text>

            <rect
              x="12"
              y="74"
              width="168"
              height="16"
              rx="5"
              fill={guardrailDenied ? "#f9ebe5" : "#e2f1e8"}
            />
            <text
              x="18"
              y="85.5"
              fill={guardrailDenied ? "#c84b24" : "#237a4b"}
              fontSize="9.5"
              fontWeight="600"
              fontFamily="var(--font-plex-mono), monospace"
            >
              {guardrailDenied ? "LOG: mutate_catalog DENIED" : "SITASI: SOP-TPST-04 / STOK"}
            </text>
          </g>
        </g>
      </g>
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/*                             MAIN EXPORT COMPONENT                          */
/* -------------------------------------------------------------------------- */

export default function Slide04AiIso({
  activeMode,
  visionSample = "organik",
  verified = false,
  guardrailDenied = false,
  reduced = false,
  className = "h-full w-full",
}: Slide04AiIsoProps) {
  const modeCode =
    activeMode === "voice"
      ? "ISO-04A · VOICE-TO-LOG"
      : activeMode === "vision"
        ? "ISO-04B · WASTE VISION"
        : "ISO-04C · RAG READ-ONLY";

  const ariaLabel =
    activeMode === "voice"
      ? "Ilustrasi isometrik 3D alur pencatatan suara ke draf form AI dan gerbang verifikasi operator"
      : activeMode === "vision"
        ? visionSample === "organik"
          ? "Ilustrasi isometrik 3D pemindaian sampah organik skor 0,92 di atas ambang 0,70 siap konfirmasi"
          : "Ilustrasi isometrik 3D pemindaian sachet multilayer basah skor 0,58 di bawah ambang 0,70 wajib verifikasi manual"
        : "Ilustrasi isometrik 3D asisten SOP dan stok satu arah read-only dengan perisai RBAC dan audit log";

  return (
    <svg
      viewBox="0 0 760 560"
      className={className}
      role="img"
      aria-label={ariaLabel}
    >
      {/* Top-left subtle mode badge (transparent SVG blends into .iso-stage) */}
      <g transform="translate(22, 18)">
        <rect
          x="0"
          y="0"
          width="216"
          height="26"
          rx="8"
          fill="#ffffff"
          fillOpacity="0.88"
          stroke="#123524"
          strokeOpacity="0.14"
          strokeWidth="1.2"
        />
        <circle cx="14" cy="13" r="4" fill="#237a4b" />
        <text
          x="26"
          y="16.5"
          fill="#123524"
          fontSize="10.5"
          fontWeight="600"
          fontFamily="var(--font-plex-mono), monospace"
          letterSpacing="0.07em"
        >
          {modeCode}
        </text>
      </g>

      {/* Active Isometric Scene */}
      {activeMode === "voice" && <VoiceIsoScene verified={verified} reduced={reduced} />}
      {activeMode === "vision" && (
        <VisionIsoScene
          visionSample={visionSample}
          verified={verified}
          reduced={reduced}
        />
      )}
      {activeMode === "rag" && (
        <RagIsoScene guardrailDenied={guardrailDenied} reduced={reduced} />
      )}
    </svg>
  );
}

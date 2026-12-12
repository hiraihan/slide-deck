"use client";

import React from "react";

interface Slide01WasteIsoProps {
  scenario: 24 | 30;
  mode: "gap" | "composition";
  reduced?: boolean;
}

const COS30 = 0.8660254;
const SIN30 = 0.5;

function project(
  gx: number,
  gy: number,
  gz: number,
  originX: number,
  originY: number,
  unit: number
): [number, number] {
  const sx = originX + (gx - gy) * COS30 * unit;
  const sy = originY + (gx + gy) * SIN30 * unit - gz * unit;
  return [Number(sx.toFixed(1)), Number(sy.toFixed(1))];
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
  originX: number;
  originY: number;
  unit: number;
  top: string;
  left: string;
  right: string;
  stroke?: string;
  strokeWidth?: number;
  dashed?: boolean;
  opacity?: number;
  detailLines?: boolean;
}

function IsoBox({
  gx,
  gy,
  gz,
  dx,
  dy,
  dz,
  originX,
  originY,
  unit,
  top,
  left,
  right,
  stroke = "#123524",
  strokeWidth = 1.15,
  dashed = false,
  opacity = 1,
  detailLines = false,
}: IsoBoxProps) {
  const p = (x: number, y: number, z: number) =>
    project(x, y, z, originX, originY, unit);

  // Top face (z + dz)
  const t0 = p(gx, gy, gz + dz);
  const t1 = p(gx + dx, gy, gz + dz);
  const t2 = p(gx + dx, gy + dy, gz + dz);
  const t3 = p(gx, gy + dy, gz + dz);

  // Left-front face (y + dy, facing viewer left-down)
  const l0 = t3;
  const l1 = t2;
  const l2 = p(gx + dx, gy + dy, gz);
  const l3 = p(gx, gy + dy, gz);

  // Right-front face (x + dx, facing viewer right-down)
  const r0 = t1;
  const r1 = t2;
  const r2 = l2;
  const r3 = p(gx + dx, gy, gz);

  const dashAttr = dashed ? "4 3" : undefined;

  return (
    <g opacity={opacity} style={{ transition: "opacity 280ms ease" }}>
      <polygon
        points={pts([t0, t1, t2, t3])}
        fill={top}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        strokeDasharray={dashAttr}
        style={{ transition: "fill 320ms ease" }}
      />
      <polygon
        points={pts([l0, l1, l2, l3])}
        fill={left}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        strokeDasharray={dashAttr}
        style={{ transition: "fill 320ms ease" }}
      />
      <polygon
        points={pts([r0, r1, r2, r3])}
        fill={right}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        strokeDasharray={dashAttr}
        style={{ transition: "fill 320ms ease" }}
      />
      {detailLines && !dashed && (
        <>
          {/* Subtle container rib on top */}
          <line
            x1={p(gx + dx * 0.5, gy + dy * 0.14, gz + dz)[0]}
            y1={p(gx + dx * 0.5, gy + dy * 0.14, gz + dz)[1]}
            x2={p(gx + dx * 0.5, gy + dy * 0.86, gz + dz)[0]}
            y2={p(gx + dx * 0.5, gy + dy * 0.86, gz + dz)[1]}
            stroke="rgba(255,255,255,0.34)"
            strokeWidth={0.9}
          />
        </>
      )}
    </g>
  );
}

interface MiniHouseProps {
  gx: number;
  gy: number;
  originX: number;
  originY: number;
  unit: number;
  roofColor?: string;
}

function MiniHouse({
  gx,
  gy,
  originX,
  originY,
  unit,
  roofColor = "#C84B24",
}: MiniHouseProps) {
  const p = (x: number, y: number, z: number) =>
    project(x, y, z, originX, originY, unit);

  const dx = 1.05;
  const dy = 0.95;
  const wallH = 0.72;
  const ridgeH = 1.18;

  // Roof ridge along X
  const ridge0 = p(gx, gy + dy / 2, ridgeH);
  const ridge1 = p(gx + dx, gy + dy / 2, ridgeH);
  const eaveBack0 = p(gx, gy, wallH);
  const eaveBack1 = p(gx + dx, gy, wallH);
  const eaveFront0 = p(gx, gy + dy, wallH);
  const eaveFront1 = p(gx + dx, gy + dy, wallH);

  return (
    <g>
      <IsoBox
        gx={gx}
        gy={gy}
        gz={0}
        dx={dx}
        dy={dy}
        dz={wallH}
        originX={originX}
        originY={originY}
        unit={unit}
        top="#F6F3EB"
        left="#EDE8DC"
        right="#D8D2C4"
        stroke="#123524"
        strokeWidth={1}
      />
      {/* Back roof slope (visible slightly) */}
      <polygon
        points={pts([eaveBack0, eaveBack1, ridge1, ridge0])}
        fill="#123524"
        stroke="#123524"
        strokeWidth={1}
        strokeLinejoin="round"
      />
      {/* Front roof slope */}
      <polygon
        points={pts([ridge0, ridge1, eaveFront1, eaveFront0])}
        fill={roofColor}
        stroke="#123524"
        strokeWidth={1}
        strokeLinejoin="round"
      />
      {/* Gable triangle on right side (x + dx) */}
      <polygon
        points={pts([eaveBack1, ridge1, eaveFront1])}
        fill="#C9C1B0"
        stroke="#123524"
        strokeWidth={1}
        strokeLinejoin="round"
      />
    </g>
  );
}

export default function Slide01WasteIso({
  scenario,
  mode,
  reduced = false,
}: Slide01WasteIsoProps) {
  // Isometric world origin & unit tuned for 760x660 viewBox
  const OX = 342;
  const OY = 198;
  const U = 25;

  const p = (x: number, y: number, z = 0) => project(x, y, z, OX, OY, U);

  const gapTons = scenario - 5;
  const coveragePct = Math.round((5 / scenario) * 100);
  const organicCount = Math.round(scenario * 0.6); // 18 for 30t, 14 for 24t

  // 30 waste blocks arranged in 3 (X) x 2 (Y) base x 5 (Z) layers
  // Positioned on upper-left pad: gx in [0.4..3.4], gy in [3.2..5.2]
  const wasteBlocks: {
    index: number;
    gx: number;
    gy: number;
    gz: number;
    sortKey: number;
  }[] = [];

  let blockIndex = 0;
  for (let lz = 0; lz < 5; lz++) {
    for (let lx = 0; lx < 3; lx++) {
      for (let ly = 0; ly < 2; ly++) {
        const gx = 0.5 + lx * 1.12;
        const gy = 3.15 + ly * 1.12;
        const gz = lz * 0.88;
        wasteBlocks.push({
          index: blockIndex,
          gx,
          gy,
          gz,
          sortKey: (lx + ly) * 100 + lz,
        });
        blockIndex++;
      }
    }
  }
  // Painter's sort: back-to-front (gx + gy ascending), then bottom-to-top (gz ascending)
  wasteBlocks.sort((a, b) => a.sortKey - b.sortKey);

  // 5 handled green blocks in front of TPST hangar: 3 base + 2 top
  const tpstBlocks = [
    { gx: 8.15, gy: 5.2, gz: 0 },
    { gx: 9.2, gy: 5.2, gz: 0 },
    { gx: 10.25, gy: 5.2, gz: 0 },
    { gx: 8.65, gy: 5.2, gz: 0.86 },
    { gx: 9.7, gy: 5.2, gz: 0.86 },
  ];

  // Ground slab corners: gx in [-1.4..12.6], gy in [-0.6..7.4]
  const gxMin = -1.4;
  const gxMax = 12.6;
  const gyMin = -0.6;
  const gyMax = 7.4;

  // Village road strip from left padukuhan to TPST courtyard
  const roadTop = [
    p(-1.4, 2.05, 0.01),
    p(7.9, 2.05, 0.01),
    p(7.9, 5.1, 0.01),
    p(6.8, 5.1, 0.01),
    p(6.8, 2.95, 0.01),
    p(-1.4, 2.95, 0.01),
  ];

  // Flow path from waste pile towards TPST
  const flowStart = p(3.95, 4.35, 1.3);
  const flowMid = p(6.1, 4.55, 1.0);
  const flowEnd = p(7.95, 4.85, 0.85);
  const flowD = `M ${flowStart[0]} ${flowStart[1]} Q ${flowMid[0]} ${flowMid[1] - 28} ${flowEnd[0]} ${flowEnd[1]}`;

  // TPST hangar coordinates: gx in [8.2..11.8], gy in [1.4..4.5]
  const tx = 8.2;
  const ty = 1.45;
  const tdx = 3.55;
  const tdy = 2.9;
  const twall = 1.85;
  const troofH = 2.65;

  const tpstRidge0 = p(tx - 0.15, ty + tdy / 2, troofH);
  const tpstRidge1 = p(tx + tdx + 0.15, ty + tdy / 2, troofH);
  const tpstEaveBack0 = p(tx - 0.15, ty - 0.15, twall);
  const tpstEaveBack1 = p(tx + tdx + 0.15, ty - 0.15, twall);
  const tpstEaveFront0 = p(tx - 0.15, ty + tdy + 0.15, twall);
  const tpstEaveFront1 = p(tx + tdx + 0.15, ty + tdy + 0.15, twall);

  // Hangar open door on left-front wall (gy = ty + tdy)
  const door0 = p(tx + 0.65, ty + tdy + 0.01, 0);
  const door1 = p(tx + 2.45, ty + tdy + 0.01, 0);
  const door2 = p(tx + 2.45, ty + tdy + 0.01, 1.25);
  const door3 = p(tx + 0.65, ty + tdy + 0.01, 1.25);

  // Callout anchors
  const pileAnchor = p(2.0, 3.6, 4.45);
  const gapAnchor = p(5.9, 4.4, 1.45);
  const tpstAnchor = p(9.7, 5.5, 0.85);

  return (
    <svg
      viewBox="0 0 760 660"
      className="h-full w-full select-none"
      role="img"
      aria-label={`Ilustrasi isometrik perbandingan timbulan sampah ${scenario} ton per hari dari 18 padukuhan melawan kapasitas olahan TPST Gumregah Gayeng Regeng sebesar 5 ton per hari`}
    >
      <defs>
        <marker
          id="waste-arrow-terra"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#C84B24" />
        </marker>
        <marker
          id="waste-arrow-leaf"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#237A4B" />
        </marker>
        <clipPath id="s1-callout-1">
          <rect x="28" y="28" width="248" height="96" rx="8" />
        </clipPath>
        <clipPath id="s1-callout-2">
          <rect x="444" y="28" width="288" height="96" rx="8" />
        </clipPath>
        <clipPath id="s1-callout-3">
          <rect x="398" y="536" width="334" height="96" rx="8" />
        </clipPath>
      </defs>

      {/* Soft Isometric Floor Shadow */}
      <polygon
        points={pts([
          p(gxMin + 0.14, gyMin + 0.14, -0.86),
          p(gxMax + 0.14, gyMin + 0.14, -0.86),
          p(gxMax + 0.14, gyMax + 0.14, -0.86),
          p(gxMin + 0.14, gyMax + 0.14, -0.86),
        ])}
        fill="#123524"
        opacity="0.065"
      />

      {/* Layered Isometric Ground Slab */}
      <IsoBox
        gx={gxMin}
        gy={gyMin}
        gz={-0.62}
        dx={gxMax - gxMin}
        dy={gyMax - gyMin}
        dz={0.62}
        originX={OX}
        originY={OY}
        unit={U}
        top="#F4F7F3"
        left="#D2E0D7"
        right="#B0C4B8"
        stroke="#123524"
        strokeWidth={1.35}
      />

      {/* Village Road Leading from 18 Padukuhan to TPST */}
      <polygon
        points={pts(roadTop)}
        fill="#F6F7F2"
        stroke="#8EA898"
        strokeWidth={1.2}
        strokeLinejoin="round"
      />
      {/* Road center dashes */}
      <polyline
        points={pts([
          p(-1.1, 2.5, 0.02),
          p(7.35, 2.5, 0.02),
          p(7.35, 4.9, 0.02),
        ])}
        fill="none"
        stroke="#9CB4A5"
        strokeWidth={1.3}
        strokeDasharray="6 6"
      />

      {/* Zone Pad Under Waste Pile (Left-Upper) */}
      <polygon
        points={pts([
          p(0.25, 2.95, 0.015),
          p(4.05, 2.95, 0.015),
          p(4.05, 5.55, 0.015),
          p(0.25, 5.55, 0.015),
        ])}
        fill={mode === "composition" ? "#ECF3EE" : "#F8E7E0"}
        stroke={mode === "composition" ? "#237A4B" : "#C84B24"}
        strokeWidth={1.4}
        strokeDasharray="5 4"
      />

      {/* Zone Pad Under TPST (Right-Lower) */}
      <polygon
        points={pts([
          p(7.85, 1.15, 0.015),
          p(12.05, 1.15, 0.015),
          p(12.05, 6.45, 0.015),
          p(7.85, 6.45, 0.015),
        ])}
        fill="#DCEEE3"
        stroke="#237A4B"
        strokeWidth={1.5}
      />

      {/* Mini Village Houses (Symbolizing 18 Padukuhan) */}
      <MiniHouse gx={-0.6} gy={0.25} originX={OX} originY={OY} unit={U} roofColor="#C84B24" />
      <MiniHouse gx={1.0} gy={0.15} originX={OX} originY={OY} unit={U} roofColor="#C87E14" />
      <MiniHouse gx={2.55} gy={0.25} originX={OX} originY={OY} unit={U} roofColor="#237A4B" />
      <MiniHouse gx={4.15} gy={0.3} originX={OX} originY={OY} unit={U} roofColor="#C84B24" />

      {/* Subtle flow arrows from houses into the waste stack */}
      <path
        d={`M ${p(1.5, 1.4, 0.2)[0]} ${p(1.5, 1.4, 0.2)[1]} L ${p(1.85, 2.85, 0.2)[0]} ${p(1.85, 2.85, 0.2)[1]}`}
        stroke="#C84B24"
        strokeWidth={1.6}
        fill="none"
        className={reduced ? "" : "flow-line-slow"}
        markerEnd="url(#waste-arrow-terra)"
      />
      <path
        d={`M ${p(3.2, 1.4, 0.2)[0]} ${p(3.2, 1.4, 0.2)[1]} L ${p(3.0, 2.85, 0.2)[0]} ${p(3.0, 2.85, 0.2)[1]}`}
        stroke="#C84B24"
        strokeWidth={1.6}
        fill="none"
        className={reduced ? "" : "flow-line-slow"}
        markerEnd="url(#waste-arrow-terra)"
      />

      {/* MASSIVE WASTE STACK: 30 Isometric Blocks (3x2x5) */}
      <g>
        {wasteBlocks.map((b) => {
          const isGhost = b.index >= scenario; // Top 6 blocks become dashed ghosts when 24t
          let top = "#E06D47";
          let left = "#C84B24";
          let right = "#9E3616";
          let stroke = "#123524";

          if (isGhost) {
            top = "rgba(200, 75, 36, 0.10)";
            left = "rgba(200, 75, 36, 0.07)";
            right = "rgba(200, 75, 36, 0.05)";
            stroke = "#C84B24";
          } else if (mode === "composition") {
            const isOrganic = b.index < organicCount;
            if (isOrganic) {
              top = "#4CA372";
              left = "#237A4B";
              right = "#175734";
            } else {
              top = "#E5A33C";
              left = "#C87E14";
              right = "#965B0A";
            }
          }

          return (
            <IsoBox
              key={b.index}
              gx={b.gx}
              gy={b.gy}
              gz={b.gz}
              dx={0.96}
              dy={0.96}
              dz={0.78}
              originX={OX}
              originY={OY}
              unit={U}
              top={top}
              left={left}
              right={right}
              stroke={stroke}
              strokeWidth={isGhost ? 1.1 : 1.2}
              dashed={isGhost}
              opacity={isGhost ? 0.55 : 1}
              detailLines
            />
          );
        })}
      </g>

      {/* TPST GUMREGAH GAYENG REGENG — Isometric 3D Flat Building */}
      <g>
        {/* Main Hangar Body */}
        <IsoBox
          gx={tx}
          gy={ty}
          gz={0}
          dx={tdx}
          dy={tdy}
          dz={twall}
          originX={OX}
          originY={OY}
          unit={U}
          top="#F5F7F5"
          left="#F8FAF8"
          right="#D6E2DB"
          stroke="#123524"
          strokeWidth={1.45}
        />

        {/* Open Hangar Doorway */}
        <polygon
          points={pts([door0, door1, door2, door3])}
          fill="#0B2418"
          stroke="#123524"
          strokeWidth={1.3}
        />
        {/* Interior sorting table silhouette inside open hangar */}
        <polygon
          points={pts([
            p(tx + 0.9, ty + tdy - 0.15, 0.05),
            p(tx + 2.15, ty + tdy - 0.15, 0.05),
            p(tx + 2.15, ty + tdy - 0.15, 0.52),
            p(tx + 0.9, ty + tdy - 0.15, 0.52),
          ])}
          fill="#237A4B"
          opacity={0.75}
        />

        {/* Side Ventilation Windows on Right Wall */}
        {[0, 1].map((wi) => {
          const wy = ty + 0.55 + wi * 1.1;
          return (
            <polygon
              key={wi}
              points={pts([
                p(tx + tdx + 0.01, wy, 0.95),
                p(tx + tdx + 0.01, wy + 0.72, 0.95),
                p(tx + tdx + 0.01, wy + 0.72, 1.42),
                p(tx + tdx + 0.01, wy, 1.42),
              ])}
              fill="#237A4B"
              stroke="#123524"
              strokeWidth={1}
            />
          );
        })}

        {/* Pitched Roof — Back Slope */}
        <polygon
          points={pts([tpstEaveBack0, tpstEaveBack1, tpstRidge1, tpstRidge0])}
          fill="#123524"
          stroke="#123524"
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        {/* Pitched Roof — Front Slope */}
        <polygon
          points={pts([tpstRidge0, tpstRidge1, tpstEaveFront1, tpstEaveFront0])}
          fill="#237A4B"
          stroke="#123524"
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        {/* Roof Gable End (Right) */}
        <polygon
          points={pts([tpstEaveBack1, tpstRidge1, tpstEaveFront1])}
          fill="#B6CEC0"
          stroke="#123524"
          strokeWidth={1.3}
          strokeLinejoin="round"
        />
        {/* Roof Accent Band */}
        <line
          x1={tpstRidge0[0]}
          y1={tpstRidge0[1]}
          x2={tpstRidge1[0]}
          y2={tpstRidge1[1]}
          stroke="#4CA372"
          strokeWidth={2.2}
        />

        {/* Small Outdoor Sorting Bin beside TPST */}
        <IsoBox
          gx={tx - 0.1}
          gy={ty + tdy + 0.55}
          gz={0}
          dx={0.65}
          dy={0.55}
          dz={0.45}
          originX={OX}
          originY={OY}
          unit={U}
          top="#E5A33C"
          left="#C87E14"
          right="#965B0A"
          stroke="#123524"
          strokeWidth={1}
        />
      </g>

      {/* ONLY 5 HANDLED GREEN BLOCKS IN FRONT OF TPST */}
      <g>
        {tpstBlocks.map((b, i) => (
          <IsoBox
            key={i}
            gx={b.gx}
            gy={b.gy}
            gz={b.gz}
            dx={0.92}
            dy={0.92}
            dz={0.78}
            originX={OX}
            originY={OY}
            unit={U}
            top="#4CA372"
            left="#237A4B"
            right="#175734"
            stroke="#123524"
            strokeWidth={1.2}
            detailLines
          />
        ))}
      </g>

      {/* Animated Flow Line from Massive Pile to TPST */}
      <path
        d={flowD}
        fill="none"
        stroke="#C84B24"
        strokeWidth={2.6}
        className={reduced ? "" : "flow-line"}
        markerEnd="url(#waste-arrow-terra)"
      />

      {/* ARCHITECTURAL CALLOUT 1: LEFT-TOP (24–30 TON/HARI) */}
      <g>
        <polyline
          points={`${pileAnchor[0]},${pileAnchor[1]} ${pileAnchor[0] - 18},84 276,84`}
          fill="none"
          stroke="rgba(18, 53, 36, 0.55)"
          strokeWidth={1.5}
        />
        <circle cx={pileAnchor[0]} cy={pileAnchor[1]} r={4.2} fill="#C84B24" stroke="#123524" strokeWidth={1.4} />

        <rect
          x="28"
          y="28"
          width="248"
          height="96"
          rx="8"
          fill="rgba(255, 255, 255, 0.94)"
          stroke="rgba(18, 53, 36, 0.18)"
          strokeWidth={1.4}
        />
        <rect
          x="28"
          y="28"
          width="248"
          height="27"
          fill={mode === "composition" ? "#237A4B" : "#C84B24"}
          clipPath="url(#s1-callout-1)"
        />
        <text
          x="40"
          y="45.5"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-plex-mono), monospace"
          letterSpacing="0.8"
        >
          18 PADUKUHAN · TIMBULAN
        </text>
        <text
          x="40"
          y="85"
          fill="#123524"
          fontSize="24"
          fontWeight="600"
          fontFamily="var(--font-plex-mono), monospace"
          letterSpacing="-0.5"
        >
          {scenario} TON/HARI
        </text>
        <text
          x="40"
          y="109"
          fill="#314F40"
          fontSize="11.8"
          fontWeight="500"
          fontFamily="var(--font-inter), sans-serif"
        >
          {mode === "composition"
            ? `~60% organik (${organicCount}t) · ~40% anorganik (${scenario - organicCount}t)`
            : scenario === 24
              ? "Rentang bawah estimasi (+6 blok batas atas)"
              : "Batas atas estimasi harian Sinduadi"}
        </text>
      </g>

      {/* ARCHITECTURAL CALLOUT 2: CENTER-RIGHT GAP CALLOUT */}
      <g>
        <polyline
          points={`${gapAnchor[0]},${gapAnchor[1] - 12} ${gapAnchor[0] + 42},88 444,88`}
          fill="none"
          stroke="#C84B24"
          strokeWidth={1.6}
          strokeDasharray="4 3"
        />
        <circle cx={gapAnchor[0]} cy={gapAnchor[1] - 12} r={4.2} fill="#FFFFFF" stroke="#C84B24" strokeWidth={1.8} />

        <rect
          x="444"
          y="28"
          width="288"
          height="96"
          rx="8"
          fill="#FBF0EB"
          stroke="rgba(200, 75, 36, 0.34)"
          strokeWidth={1.4}
        />
        <rect
          x="444"
          y="28"
          width="7"
          height="96"
          fill="#C84B24"
          clipPath="url(#s1-callout-2)"
        />
        <text
          x="464"
          y="52"
          fill="#C84B24"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-plex-mono), monospace"
          letterSpacing="0.8"
        >
          CELAH KAPASITAS HARIAN
        </text>
        <text
          x="464"
          y="85"
          fill="#123524"
          fontSize="17.5"
          fontWeight="600"
          fontFamily="var(--font-plex-mono), monospace"
          letterSpacing="-0.4"
        >
          KESENJANGAN {gapTons} TON/HARI
        </text>
        <text
          x="464"
          y="109"
          fill="#314F40"
          fontSize="11.8"
          fontWeight="500"
          fontFamily="var(--font-inter), sans-serif"
        >
          Baru ~{coveragePct}% terkelola · rentang 19–25 ton/hari
        </text>
      </g>

      {/* ARCHITECTURAL CALLOUT 3: RIGHT-BOTTOM (≤ 5 TON/HARI TPST) */}
      <g>
        <polyline
          points={`${tpstAnchor[0]},${tpstAnchor[1]} ${tpstAnchor[0] + 24},536`}
          fill="none"
          stroke="rgba(18, 53, 36, 0.55)"
          strokeWidth={1.5}
        />
        <circle cx={tpstAnchor[0]} cy={tpstAnchor[1]} r={4.2} fill="#237A4B" stroke="#123524" strokeWidth={1.4} />

        <rect
          x="398"
          y="536"
          width="334"
          height="96"
          rx="8"
          fill="rgba(255, 255, 255, 0.94)"
          stroke="rgba(18, 53, 36, 0.18)"
          strokeWidth={1.4}
        />
        <rect
          x="398"
          y="536"
          width="334"
          height="27"
          fill="#237A4B"
          clipPath="url(#s1-callout-3)"
        />
        <text
          x="412"
          y="553.5"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-plex-mono), monospace"
          letterSpacing="0.8"
        >
          TPST GUMREGAH GAYENG REGENG
        </text>
        <text
          x="412"
          y="592"
          fill="#237A4B"
          fontSize="24"
          fontWeight="600"
          fontFamily="var(--font-plex-mono), monospace"
          letterSpacing="-0.5"
        >
          ≤ 5 TON/HARI
        </text>
        <text
          x="412"
          y="616"
          fill="#314F40"
          fontSize="11.8"
          fontWeight="500"
          fontFamily="var(--font-inter), sans-serif"
        >
          5 blok hijau di depan hanggar = olahan harian TPST
        </text>

        {/* Legend Strip Bottom-Left */}
        <rect
          x="28"
          y="556"
          width="344"
          height="76"
          rx="8"
          fill="rgba(255, 255, 255, 0.78)"
          stroke="rgba(18, 53, 36, 0.13)"
          strokeWidth={1.2}
        />
        {mode === "gap" ? (
          <>
            <rect x="44" y="572" width="14" height="14" rx="3" fill="#C84B24" stroke="#123524" strokeWidth={0.9} />
            <text x="66" y="583.5" fill="#123524" fontSize="12" fontWeight="600" fontFamily="var(--font-inter), sans-serif">
              Timbulan harian ({scenario} blok)
            </text>
            <rect x="44" y="598" width="14" height="14" rx="3" fill="#237A4B" stroke="#123524" strokeWidth={0.9} />
            <text x="66" y="609.5" fill="#123524" fontSize="12" fontWeight="600" fontFamily="var(--font-inter), sans-serif">
              Diolah TPST (5 blok)
            </text>
            <text x="252" y="598" fill="#5B7467" fontSize="11" fontWeight="600" fontFamily="var(--font-plex-mono), monospace">
              1 BLOK = 1 TON
            </text>
          </>
        ) : (
          <>
            <rect x="44" y="572" width="14" height="14" rx="3" fill="#237A4B" stroke="#123524" strokeWidth={0.9} />
            <text x="66" y="583.5" fill="#123524" fontSize="12" fontWeight="600" fontFamily="var(--font-inter), sans-serif">
              Organik ~60% ({organicCount} blok · BSF &amp; kasgot)
            </text>
            <rect x="44" y="598" width="14" height="14" rx="3" fill="#C87E14" stroke="#123524" strokeWidth={0.9} />
            <text x="66" y="609.5" fill="#123524" fontSize="12" fontWeight="600" fontFamily="var(--font-inter), sans-serif">
              Anorganik ~40% ({scenario - organicCount} blok · daur ulang)
            </text>
          </>
        )}
      </g>
    </svg>
  );
}

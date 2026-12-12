"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

import AnimatedNumber from "../AnimatedNumber";
import Slide01WasteIso from "../illustrations/Slide01WasteIso";
import {
  EditorialTag,
  Float,
  Headline,
  SerifAccent,
  type SlideProps,
  SlideTopBar,
} from "./shared";

const SOURCE_URL =
  "https://rri.co.id/yogyakarta/regional/2906094/olah-lima-ton-sampah-tiap-hari-tpst-sinduadi-sleman-hasilkan-rp28-juta-per-bulan";

type ScenarioTons = 24 | 30;
type VisualMode = "gap" | "composition";

const TPST_CAPACITY = 5;

export default function Slide01Problem({
  reduced = false,
  fallbackMode = false,
}: SlideProps) {
  const [scenario, setScenario] = useState<ScenarioTons>(30);
  const [mode, setMode] = useState<VisualMode>("gap");

  const isStatic = reduced || fallbackMode;
  const activeScenario: ScenarioTons = fallbackMode ? 30 : scenario;
  const activeMode: VisualMode = fallbackMode ? "gap" : mode;

  const gapTons = activeScenario - TPST_CAPACITY;

  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden px-24 pt-12 pb-24">
      <SlideTopBar
        section="01 · THE CHALLENGE · TIMBULAN SAMPAH SINDUADI"
        slideNumber="01"
        rightBadge={
          <EditorialTag label="18 Padukuhan · Sinduadi" tone="forest" />
        }
      />

      <div className="mt-7 grid min-h-0 flex-1 grid-cols-[1.02fr_0.98fr] items-stretch gap-12">
        {/* LEFT COLUMN: Data, Evidence & Light Interactive Controls */}
        <div className="flex min-h-0 flex-col justify-between">
          <div>
            <Headline className="text-[56px]" reduced={isStatic}>
              Timbulan <span className="text-terra">24–30 ton</span>, olahan
              TPST <SerifAccent className="text-leaf">baru 5 ton.</SerifAccent>
            </Headline>

            {/* Hero Numbers Row */}
            <Float
              delay={0.05}
              reduced={isStatic}
              className="sw-card mt-5 grid grid-cols-2 gap-7 px-6 py-4"
            >
              <div>
                <div className="flex items-baseline gap-2.5">
                  <AnimatedNumber
                    value={TPST_CAPACITY}
                    reduced={isStatic}
                    className="font-heading text-[66px] font-extrabold leading-none tabular-nums tracking-[-0.04em] text-leaf"
                  />
                  <span className="font-heading text-[22px] font-bold text-leaf">
                    ton/hari
                  </span>
                </div>
                <p className="mt-2 text-[16.5px] font-medium leading-snug text-ink-soft">
                  Diolah TPST Gumregah Gayeng Regeng (~17–21%)
                </p>
              </div>

              <div className="border-l border-line pl-7">
                <div className="flex items-baseline gap-2.5">
                  <AnimatedNumber
                    value={activeScenario}
                    reduced={isStatic}
                    className="font-heading text-[66px] font-extrabold leading-none tabular-nums tracking-[-0.04em] text-terra"
                  />
                  <span className="font-heading text-[22px] font-bold text-terra">
                    ton/hari
                  </span>
                </div>
                <p className="mt-2 text-[16.5px] font-medium leading-snug text-ink-soft">
                  {fallbackMode
                    ? "Estimasi timbulan (kesenjangan 19–25 ton/hari)"
                    : `Estimasi timbulan (kesenjangan ${gapTons} ton/hari)`}
                </p>
              </div>
            </Float>

            {/* Light Interactive Controls */}
            <Float
              delay={0.08}
              reduced={isStatic}
              className="mt-4 flex flex-wrap items-center gap-2.5"
            >
              {fallbackMode ? (
                <div className="flex items-center gap-3 rounded-xl border border-line bg-white/80 px-4 py-2 text-[15px] font-semibold text-forest">
                  <span>Skenario 30 t/hari (kesenjangan 25 t/hari)</span>
                  <span className="text-ink-muted">·</span>
                  <span className="text-leaf">~60% organik</span>
                  <span className="text-ink-muted">/</span>
                  <span className="text-ochre">~40% anorganik</span>
                </div>
              ) : (
                <>
                  <div
                    role="group"
                    aria-label="Pilih skenario estimasi timbulan sampah"
                    className="inline-flex items-center gap-2"
                  >
                    <button
                      type="button"
                      onClick={() => setScenario(24)}
                      data-active={activeScenario === 24}
                      className="sw-btn-terra rounded-xl px-3.5 py-2 font-mono text-[13.5px] font-semibold tracking-[0.02em]"
                    >
                      Estimasi 24 t/hari
                    </button>
                    <button
                      type="button"
                      onClick={() => setScenario(30)}
                      data-active={activeScenario === 30}
                      className="sw-btn-terra rounded-xl px-3.5 py-2 font-mono text-[13.5px] font-semibold tracking-[0.02em]"
                    >
                      Estimasi 30 t/hari
                    </button>
                  </div>

                  <span
                    className="mx-1 h-6 w-px bg-line-strong"
                    aria-hidden
                  />

                  <div
                    role="group"
                    aria-label="Pilih mode tampilan kesenjangan atau komposisi"
                    className="inline-flex items-center gap-2"
                  >
                    <button
                      type="button"
                      onClick={() => setMode("gap")}
                      data-active={activeMode === "gap"}
                      className="sw-btn rounded-xl px-3.5 py-2 font-mono text-[13.5px] font-semibold tracking-[0.02em]"
                    >
                      Lihat Kesenjangan
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode("composition")}
                      data-active={activeMode === "composition"}
                      className="sw-btn-leaf rounded-xl px-3.5 py-2 font-mono text-[13.5px] font-semibold tracking-[0.02em]"
                    >
                      Komposisi 60/40
                    </button>
                  </div>
                </>
              )}
            </Float>

            {/* Evidence & Field Reality Rows */}
            <Float
              delay={0.11}
              reduced={isStatic}
              className="sw-card mt-5 divide-y divide-line px-6 py-1.5"
            >
              <div className="grid grid-cols-[175px_1fr] gap-5 py-3.5">
                <span className="pt-1 font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-terra">
                  01 · Pemilahan Hulu
                </span>
                <p className="text-[16.5px] leading-[1.48] text-forest">
                  <em className="italic">
                    &ldquo;Sampah-sampah yang belum terpilah menjadi kendala
                    dalam proses pengolahan sampah.&rdquo;
                  </em>{" "}
                  — <strong className="font-bold">Ainul Huri</strong> (Direktur
                  TPST); <strong className="font-bold">Senen Haryanto</strong>{" "}
                  (Lurah Sinduadi) mengajak warga memilah organik &amp;
                  anorganik dari rumah.{" "}
                  <span className="font-medium text-ink-muted">
                    (Komposisi RRI: ~60% organik, ~40% anorganik)
                  </span>
                </p>
              </div>

              <div className="grid grid-cols-[175px_1fr] gap-5 py-3.5">
                <span className="pt-1 font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-ochre">
                  02 · Data Terpisah
                </span>
                <p className="text-[16.5px] leading-[1.48] text-forest">
                  Pencatatan sampah masuk, pengolahan, stok, dan potensi nilai
                  ekonomi masih manual &amp; tersebar di WhatsApp.
                </p>
              </div>

              <div className="grid grid-cols-[175px_1fr] gap-5 py-3.5">
                <span className="pt-1 font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-leaf">
                  03 · Pengguna
                </span>
                <p className="text-[16.5px] leading-[1.48] text-forest">
                  <strong className="font-bold">18 Padukuhan:</strong> Operator
                  TPST &amp; rekan disabilitas Tuwanggana · Warga 18 padukuhan ·
                  Mitra &amp; pembeli produk sirkular.
                </p>
              </div>
            </Float>
          </div>

          {/* Source Footer */}
          <Float
            delay={0.14}
            reduced={isStatic}
            className="mt-4 flex items-center justify-between gap-4 pt-1 text-[14px] text-ink-muted"
          >
            <span>
              Sumber: RRI Yogyakarta, 18 Nov 2026 (estimasi timbulan, bukan
              hasil timbangan)
            </span>
            <a
              href={SOURCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 font-mono text-[14px] font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4 transition-colors hover:text-leaf"
            >
              <span>rri.co.id</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </Float>
        </div>

        {/* RIGHT COLUMN: Architectural Isometric 3D Flat Illustration Stage */}
        <Float delay={0.1} reduced={isStatic} className="min-h-0 h-full">
          <div className="iso-stage flex h-full flex-col justify-between p-5">
            <div className="flex min-h-0 flex-1 items-center justify-center">
              <Slide01WasteIso
                scenario={activeScenario}
                mode={activeMode}
                reduced={isStatic}
              />
            </div>

            <div className="mt-3 flex shrink-0 items-center justify-between gap-4 border-t border-line pt-3 text-[14px] text-ink-muted">
              <span>
                Proyeksi isometrik perbandingan timbulan harian vs kapasitas
                TPST
              </span>
              <span className="rounded-full bg-white/80 px-3 py-1 font-mono text-[12.5px] font-semibold uppercase tracking-[0.06em] text-forest">
                {activeMode === "composition"
                  ? "MODE KOMPOSISI 60 / 40"
                  : `KESENJANGAN ${gapTons} TON/HARI`}
              </span>
            </div>
          </div>
        </Float>
      </div>
    </div>
  );
}

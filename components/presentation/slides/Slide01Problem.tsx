"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Quote, Users } from "lucide-react";

import AnimatedNumber from "../AnimatedNumber";
import { EASE, Float, Headline, NeuPanel, Sub, TakeawayStrip } from "./shared";

const SOURCE_URL =
  "https://rri.co.id/yogyakarta/regional/2906094/olah-lima-ton-sampah-tiap-hari-tpst-sinduadi-sleman-hasilkan-rp28-juta-per-bulan";

type Voice = {
  quote: string;
  name: string;
  role: string;
  tag: string;
  accent: "terracotta" | "amber" | "olive";
};

const VOICES: Voice[] = [
  {
    quote: "Sampah-sampah yang belum terpilah menjadi kendala dalam proses pengolahan sampah.",
    name: "Ainul Huri",
    role: "Direktur TPST Gumregah Gayeng Regeng",
    tag: "Pemilahan di sumber",
    accent: "terracotta",
  },
  {
    quote: "Diperlukan pula peremajaan mesin pemilah dan pengolah sampah.",
    name: "Ainul Huri",
    role: "Direktur TPST Gumregah Gayeng Regeng",
    tag: "Kapasitas mesin",
    accent: "amber",
  },
  {
    quote: "Warga harus memisahkan terlebih dahulu antara sampah organik dan anorganik.",
    name: "Senen Haryanto",
    role: "Lurah Sinduadi",
    tag: "Partisipasi warga",
    accent: "olive",
  },
];

const ACCENT_TEXT: Record<Voice["accent"], string> = {
  terracotta: "text-terracotta",
  amber: "text-amber",
  olive: "text-olive",
};

const PERSONAS = [
  "Operator TPST dan rekan disabilitas Tuwanggana",
  "Warga di 18 padukuhan",
  "Mitra dan pembeli produk sirkular",
];

export default function Slide01Problem({
  reduced = false,
}: {
  index?: number;
  reduced?: boolean;
  active?: boolean;
}) {
  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden bg-clay px-24 py-16">
      <header>
        <Headline className="text-[66px]">
          Kapasitas dan <span className="text-terracotta">Data Operasional</span> TPST Sinduadi
        </Headline>
        <Sub className="mt-3 max-w-[1500px]">
          TPST mengolah hingga 5 ton sampah per hari, sedangkan timbulan Sinduadi
          diperkirakan 24–30 ton per hari dari 18 padukuhan. Pencatatan yang
          terpisah menyulitkan pengelolaan kesenjangan tersebut.
        </Sub>
      </header>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <span className="flex items-center gap-2 text-[16px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
          <Users className="h-4 w-4" aria-hidden />
          Pengguna
        </span>
        {PERSONAS.map((persona) => (
          <span
            key={persona}
            className="neu-raised-sm rounded-full px-4 py-1.5 text-[17px] font-medium text-ink"
          >
            {persona}
          </span>
        ))}
      </div>

      <div className="mt-6 grid min-h-0 flex-1 grid-cols-[1.22fr_0.78fr] gap-10 pb-4">
        <div className="flex min-h-0 flex-col gap-4">
          {VOICES.map((voice, idx) => (
            <Float key={voice.tag} delay={reduced ? 0 : 0.12 + idx * 0.06} className="flex-1">
              <NeuPanel className="flex h-full flex-col justify-between p-6">
                <div>
                  <Quote
                    className={`h-6 w-6 ${ACCENT_TEXT[voice.accent]}`}
                    aria-hidden
                  />
                  <p className="mt-2.5 font-heading text-[25px] font-medium leading-[1.28] text-ink">
                    &ldquo;{voice.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-2 flex items-end justify-between gap-5">
                  <div>
                    <p className="text-[18px] font-semibold text-ink">{voice.name}</p>
                    <p className="text-[16px] text-ink-muted">{voice.role}</p>
                  </div>
                  <span
                    className={`neu-inset-sm shrink-0 rounded-full px-4 py-1.5 text-[16px] font-semibold ${ACCENT_TEXT[voice.accent]}`}
                  >
                    {voice.tag}
                  </span>
                </div>
              </NeuPanel>
            </Float>
          ))}
        </div>

        <Float delay={reduced ? 0 : 0.18}>
          <NeuPanel className="flex h-full flex-col justify-between p-6">
            <div>
              <div className="flex items-baseline gap-3">
                <span className="font-heading text-[58px] font-semibold leading-none text-olive">
                  <AnimatedNumber value={5} />
                </span>
                <span className="font-heading text-[28px] font-semibold leading-none text-olive">
                  ton/hari
                </span>
              </div>
              <p className="mt-2 text-[19px] font-semibold text-ink">
                Diolah TPST saat ini
              </p>
              <div className="neu-inset-sm mt-3 h-4 w-full overflow-hidden rounded-full p-0.5">
                <motion.div
                  initial={reduced ? false : { width: 0 }}
                  animate={{ width: "18%" }}
                  transition={{ duration: reduced ? 0 : 0.8, delay: 0.3, ease: EASE }}
                  className="h-full rounded-full bg-olive"
                />
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-baseline gap-3">
                <span className="font-heading text-[58px] font-semibold leading-none text-terracotta">
                  24–30
                </span>
                <span className="font-heading text-[28px] font-semibold leading-none text-terracotta">
                  ton/hari
                </span>
              </div>
              <p className="mt-2 text-[19px] font-semibold text-ink">
                Estimasi timbulan Sinduadi
              </p>
              <div className="neu-inset-sm mt-3 h-4 w-full overflow-hidden rounded-full p-0.5">
                <motion.div
                  initial={reduced ? false : { width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: reduced ? 0 : 0.9, delay: 0.4, ease: EASE }}
                  className="h-full rounded-full bg-terracotta/80"
                />
              </div>
            </div>

            <div className="neu-inset-sm mt-6 rounded-2xl p-5">
              <p className="text-[17px] font-semibold text-ink">
                Temuan tambahan: data operasional terpisah
              </p>
              <p className="mt-2 text-[18px] leading-snug text-ink-soft">
                Catatan sampah, produksi, stok, dan permintaan pembeli masih
                tersebar, sehingga keputusan harian bergantung pada rekap
                manual dan pesan WhatsApp.
              </p>
            </div>

            <a
              href={SOURCE_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-5 flex items-center gap-2 text-[17px] font-medium text-ink-muted transition-colors hover:text-terracotta"
            >
              Sumber: RRI Yogyakarta, 18 Nov 2026
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </NeuPanel>
        </Float>
      </div>

      <Float delay={reduced ? 0 : 0.32} className="mt-4 flex justify-center">
        <TakeawayStrip
          accent="terracotta"
          delay={0}
          text="Pengelolaan kesenjangan kapasitas memerlukan data operasional yang terpadu dan dapat ditelusuri."
        />
      </Float>
    </div>
  );
}

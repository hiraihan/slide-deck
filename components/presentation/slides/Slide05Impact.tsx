"use client";

import { Leaf, Recycle, TrendingUp, Users, type LucideIcon } from "lucide-react";
import { Float, Headline, NeuPanel, Sub } from "./shared";

type ImpactChamber = {
  key: string;
  icon: LucideIcon;
  title: string;
  description: string;
  outcomeTitle: string;
  outcomeDetail: string;
  tags: string[];
  accentText: string;
};

const CHAMBERS: ImpactChamber[] = [
  {
    key: "environmental",
    icon: Leaf,
    title: "Lingkungan",
    description:
      "Aliran material terukur mulai dari penerimaan padukuhan, pemulihan pemilahan, hingga pengurangan residu terpantau.",
    outcomeTitle: "Buku Besar Material Tertutup",
    outcomeDetail:
      "Setiap muatan masuk ditimbang, diklasifikasi, dan dilacak menuju biokonversi, daur ulang, atau residu.",
    tags: ["Asal Padukuhan", "Hasil Pemilahan", "Visibilitas Residu"],
    accentText: "text-olive",
  },
  {
    key: "economic",
    icon: TrendingUp,
    title: "Ekonomi",
    description:
      "Produksi terstruktur, kesiapan stok langsung, dan akses pasar terbuka bagi produk sirkular kalurahan.",
    outcomeTitle: "Niaga Sirkular Kalurahan",
    outcomeDetail:
      "Fraksi organik dan anorganik terpulihkan menjadi produk tercatat yang siap dibeli mitra lokal.",
    tags: ["Maggot & Kasgot", "Telur Asin & Paving", "Permintaan Pembeli"],
    accentText: "text-terracotta",
  },
  {
    key: "social",
    icon: Users,
    title: "Sosial",
    description:
      "Kejelasan operasional bersama dan keputusan berpanduan SOP bagi pengelola TPST, operator, dan 18 padukuhan.",
    outcomeTitle: "Kecerdasan Kalurahan Bersama",
    outcomeDetail:
      "Operator dan pemangku kepentingan kalurahan merujuk catatan langsung dan basis pengetahuan SOP yang sama.",
    tags: ["18 Padukuhan", "Basis Pengetahuan SOP", "Laporan Transparan"],
    accentText: "text-amber",
  },
];

export type Slide05ImpactProps = {
  index?: number;
  reduced?: boolean;
  active?: boolean;
};

export default function Slide05Impact({ reduced = false }: Slide05ImpactProps) {
  return (
    <div className="absolute inset-0 flex flex-col justify-between overflow-hidden bg-clay px-24 py-16">
      <header>
        <Headline className="text-[66px]">
          Menuju <span className="text-terracotta">Kalurahan Sirkular</span>{" "}
          <span className="text-olive">yang Lebih Cerdas</span>
        </Headline>
        <Sub className="mt-3">
          Aliran lingkungan terukur, niaga warga yang lebih kuat, dan tata
          kelola kalurahan yang transparan.
        </Sub>
      </header>

      <section
        aria-label="Tiga pilar dampak kalurahan sirkular"
        className="mt-8 grid flex-1 grid-cols-3 items-stretch gap-9"
      >
        {CHAMBERS.map((chamber, idx) => {
          const Icon = chamber.icon;
          return (
            <Float
              key={chamber.key}
              delay={reduced ? 0 : 0.2 + idx * 0.08}
              className="h-full"
            >
              <NeuPanel className="flex h-full flex-col justify-between p-9">
                <div>
                  <div
                    className={`neu-inset flex h-16 w-16 items-center justify-center rounded-2xl ${chamber.accentText}`}
                  >
                    <Icon className="h-8 w-8" strokeWidth={2} aria-hidden />
                  </div>
                  <h3 className="mt-5 font-heading text-[32px] font-semibold leading-tight text-ink">
                    {chamber.title}
                  </h3>
                  <p className="mt-2.5 text-[20px] leading-relaxed text-ink-soft">
                    {chamber.description}
                  </p>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="neu-inset rounded-2xl p-5">
                    <p className={`font-heading text-[19px] font-semibold ${chamber.accentText}`}>
                      {chamber.outcomeTitle}
                    </p>
                    <p className="mt-1.5 text-[16px] leading-snug text-ink-soft">
                      {chamber.outcomeDetail}
                    </p>
                  </div>

                  <div className="neu-inset-sm flex flex-wrap gap-2 rounded-2xl p-4">
                    {chamber.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`neu-raised-sm rounded-full px-3.5 py-1.5 text-[15px] font-semibold ${chamber.accentText}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </NeuPanel>
            </Float>
          );
        })}
      </section>

      <Float delay={reduced ? 0 : 0.48}>
        <NeuPanel
          large
          className="mt-9 flex items-center justify-between gap-10 px-12 py-9"
        >
          <div>
            <h2 className="font-heading text-[46px] font-semibold leading-tight tracking-[-0.02em] text-ink">
              Mengubah Praktik Sirkular menjadi{" "}
              <span className="text-terracotta">Kemajuan Berbasis Data.</span>
            </h2>
            <p className="mt-2 text-[20px] font-medium text-ink-soft">
              Sinduadi Circular Intelligence — Memberdayakan Ekonomi Sirkular
              Kalurahan Sinduadi yang Sudah Berjalan
            </p>
          </div>

          <div className="neu-inset flex h-24 w-24 shrink-0 items-center justify-center rounded-full">
            <Recycle className="h-11 w-11 text-olive" strokeWidth={2} aria-hidden />
          </div>
        </NeuPanel>
      </Float>
    </div>
  );
}

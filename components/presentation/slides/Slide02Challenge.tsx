"use client";

import { motion } from "framer-motion";
import { Cog, Database, Disc3, type LucideIcon } from "lucide-react";
import { EASE, Float, Headline, NeuPanel, Sub } from "./shared";

type Bottleneck = {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  pill: string;
  accentClass: string;
};

const BOTTLENECKS: Bottleneck[] = [
  {
    id: "source-sorting",
    icon: Disc3,
    title: "Konsistensi Pemilahan Sumber",
    description:
      "Pemilahan sampah rumah tangga antar padukuhan belum optimal, sehingga menambah beban sortir manual di TPST.",
    pill: "Asal Hulu",
    accentClass: "text-terracotta",
  },
  {
    id: "processing-capacity",
    icon: Cog,
    title: "Kapasitas Fasilitas & Mesin",
    description:
      "Jalur sortir, baki biokonversi, dan mesin pengolahan masih beroperasi dengan kapasitas harian terbatas.",
    pill: "Perencanaan Kapasitas",
    accentClass: "text-amber",
  },
  {
    id: "data-integration",
    icon: Database,
    title: "Data Operasional & Ekonomi Terpadu",
    description:
      "Menghubungkan data sampah masuk, hasil BSF/produk, dan permintaan pembeli mengubah catatan harian menjadi keputusan.",
    pill: "Buku Besar Terpadu",
    accentClass: "text-olive",
  },
];

type ThroughputRow = {
  label: string;
  value: string;
  valueClass: string;
  fillClass: string;
  targetWidth: string;
  delay: number;
};

const THROUGHPUT_ROWS: ThroughputRow[] = [
  {
    label: "Pengolahan TPST Saat Ini",
    value: "5 ton / hari",
    valueClass: "text-olive",
    fillClass: "bg-olive",
    targetWidth: "18%",
    delay: 0.12,
  },
  {
    label: "Estimasi Timbulan Kalurahan",
    value: "24–30 ton / hari",
    valueClass: "text-terracotta",
    fillClass: "bg-terracotta/80",
    targetWidth: "100%",
    delay: 0.2,
  },
];

export default function Slide02Challenge({
  reduced = false,
}: {
  index?: number;
  reduced?: boolean;
  active?: boolean;
}) {
  return (
    <section className="absolute inset-0 flex flex-col justify-between overflow-hidden bg-clay px-24 py-16">
      <div className="grid h-full grid-cols-[0.88fr_1.12fr] items-center gap-14">
        {/* Left Editorial Narrative Column */}
        <div className="flex flex-col justify-center gap-12">
          <div>
            <Headline className="text-[68px]">
              Mengoptimalkan <br />
              <span className="text-terracotta">Ekosistem Berjalan</span>
            </Headline>
            <Sub className="mt-6">
              Praktik sirkular sudah berjalan di lapangan. Tiga hambatan
              operasional masih memisahkan kapasitas saat ini dari kecerdasan
              tingkat kalurahan.
            </Sub>
          </div>

          <Float delay={0.26}>
            <NeuPanel className="p-8">
              <h2 className="font-heading text-[24px] font-semibold text-ink">
                Realitas Kapasitas Harian
              </h2>

              <div className="neu-inset mt-4 rounded-2xl p-6">
                {THROUGHPUT_ROWS.map((row, idx) => (
                  <div key={row.label} className={idx > 0 ? "mt-5" : undefined}>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-[18px] font-medium text-ink">
                        {row.label}
                      </span>
                      <span
                        className={`font-heading text-[20px] font-bold ${row.valueClass}`}
                      >
                        {row.value}
                      </span>
                    </div>
                    <div className="neu-inset-sm mt-2.5 h-4 w-full overflow-hidden rounded-full p-0.5">
                      <motion.div
                        initial={reduced ? false : { width: 0 }}
                        animate={{ width: row.targetWidth }}
                        transition={{
                          duration: reduced ? 0 : 0.85,
                          delay: reduced ? 0 : row.delay,
                          ease: EASE,
                        }}
                        className={`h-full rounded-full ${row.fillClass}`}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">
                Menutup celah ini membutuhkan pemilahan hulu yang lebih baik,
                utilisasi mesin yang optimal, dan data terpadu.
              </p>
            </NeuPanel>
          </Float>
        </div>

        {/* Right Sculpted Relief Stack */}
        <div className="flex flex-col justify-center gap-7">
          {BOTTLENECKS.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={reduced ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.42,
                  delay: reduced ? 0 : 0.06 + i * 0.07,
                  ease: EASE,
                }}
              >
                <NeuPanel className="flex items-center gap-7 p-8">
                  <div
                    className={`neu-inset flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl ${item.accentClass}`}
                  >
                    <Icon className="h-9 w-9" strokeWidth={1.85} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-heading text-[30px] font-semibold leading-tight text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[20px] leading-snug text-ink-soft">
                      {item.description}
                    </p>
                  </div>

                  <span
                    className={`neu-inset-sm shrink-0 rounded-full px-5 py-2.5 text-[15px] font-semibold ${item.accentClass}`}
                  >
                    {item.pill}
                  </span>
                </NeuPanel>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

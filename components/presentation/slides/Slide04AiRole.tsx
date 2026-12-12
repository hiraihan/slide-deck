"use client";

import {
  CheckCircle2,
  MessagesSquare,
  Mic,
  ScanSearch,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { Float, Headline, NeuPanel, Sub, TakeawayStrip } from "./shared";

const AI_IN_PRODUCT = [
  {
    icon: Mic,
    title: "Pencatatan Suara",
    tag: "Voice-to-Log",
    accent: "text-terracotta",
    body:
      "Operator mengucapkan catatan; AI mengubahnya menjadi data terstruktur. Operator memeriksa dan mengoreksi sebelum data disimpan.",
    why: "Mengurangi pengetikan saat operator bekerja fisik",
    guard: "Input manual tetap tersedia",
  },
  {
    icon: ScanSearch,
    title: "Klasifikasi Sampah",
    tag: "Waste Vision",
    accent: "text-amber",
    body:
      "Foto sampah diklasifikasikan ke kategori dan skor keyakinan. Skor di bawah 0,70 wajib diverifikasi manual.",
    why: "Membantu warga memilah sejak dari sumber",
    guard: "Keputusan akhir tetap pada pengguna",
  },
  {
    icon: MessagesSquare,
    title: "Asisten SOP",
    tag: "RAG",
    accent: "text-olive",
    body:
      "Asisten menjawab pertanyaan SOP dan stok melalui alat baca terbatas, dengan sitasi. Kontrol akses ditegakkan di backend.",
    why: "Tanya-jawab tanpa pelatihan khusus",
    guard: "Hanya baca dan tercatat dalam audit log",
  },
];

const BUILD_TRACE = [
  {
    step: "01",
    label: "Prompt",
    body:
      "“Susun lima slide mengikuti alur penilaian; gunakan hanya angka yang memiliki sumber; tandai bagian yang masih simulasi.”",
  },
  {
    step: "02",
    label: "Output",
    body:
      "Draf struktur, komponen, dan teks slide, termasuk slide peran AI dan langkah berikutnya.",
  },
  {
    step: "03",
    label: "Koreksi",
    body:
      "Klaim tanpa sumber dihapus, status “siap deploy” diubah menjadi “prototipe”, dan label data simulasi ditambahkan.",
  },
  {
    step: "04",
    label: "Verifikasi",
    body:
      "133 tes otomatis lulus (pytest), evaluasi AI pra-demo, pengujian RBAC, dan mekanisme input manual.",
  },
];

export default function Slide04AiRole({
  reduced = false,
}: {
  index?: number;
  reduced?: boolean;
  active?: boolean;
}) {
  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden bg-clay px-24 py-16">
      <header>
        <Headline className="text-[64px]">
          Tiga Peran AI dengan <span className="text-terracotta">Konfirmasi Manusia</span>
        </Headline>
        <Sub className="mt-3 max-w-[1540px]">
          AI digunakan pada tiga titik operasional. Bagian kedua menunjukkan
          proses dan koreksi selama pengembangan.
        </Sub>
      </header>

      <div className="my-auto flex flex-col gap-6">
        <div className="grid grid-cols-3 gap-6">
        {AI_IN_PRODUCT.map(({ icon: Icon, title, tag, accent, body, why, guard }, idx) => (
          <Float key={title} delay={reduced ? 0 : 0.12 + idx * 0.06}>
            <NeuPanel className="flex h-[350px] flex-col justify-between p-7">
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`neu-inset flex h-14 w-14 items-center justify-center rounded-2xl ${accent}`}
                  >
                    <Icon className="h-7 w-7" aria-hidden />
                  </span>
                  <span className="text-[13px] font-semibold uppercase tracking-[0.15em] text-ink-muted">
                    {tag}
                  </span>
                </div>
                <h2 className="mt-4 font-heading text-[28px] font-semibold leading-tight text-ink">
                  {title}
                </h2>
                <p className="mt-2.5 text-[18px] leading-snug text-ink-soft">
                  {body}
                </p>
              </div>

              <div className="space-y-2">
                <p className={`text-[15px] font-semibold ${accent}`}>
                  Peran: {why}
                </p>
                <p className="flex items-center gap-2 text-[15px] text-ink-muted">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-olive" aria-hidden />
                  Kendali: {guard}
                </p>
              </div>
            </NeuPanel>
          </Float>
        ))}
      </div>

      <Float delay={reduced ? 0 : 0.3}>
        <NeuPanel large className="px-8 py-6">
          <div className="flex items-center justify-between gap-6">
            <div>
              <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                <Sparkles className="h-4 w-4 text-amber" aria-hidden />
                Penggunaan AI dalam pengembangan
              </p>
              <h2 className="mt-1 font-heading text-[26px] font-semibold text-ink">
                Prompt, output, koreksi, dan verifikasi
              </h2>
            </div>
            <span className="neu-inset-sm flex items-center gap-2 rounded-full px-4 py-2 text-[15px] font-semibold text-olive">
              <CheckCircle2 className="h-4 w-4" aria-hidden />
              Riwayat lengkap tersedia
            </span>
          </div>

          <div className="mt-5 grid grid-cols-4 gap-4">
            {BUILD_TRACE.map(({ step, label, body }) => (
              <div key={step} className="relative flex gap-3">
                <div className="flex flex-col items-center">
                  <span className="neu-raised-sm flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-heading text-[17px] font-semibold text-terracotta">
                    {step}
                  </span>
                </div>
                <div>
                  <p className="text-[17px] font-semibold uppercase tracking-[0.12em] text-terracotta">
                    {label}
                  </p>
                  <p className="mt-1.5 text-[17px] leading-snug text-ink-soft">
                    {body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </NeuPanel>
      </Float>

      <Float delay={reduced ? 0 : 0.4} className="flex justify-center">
        <TakeawayStrip
          accent="olive"
          delay={0}
          text="AI mempercepat pekerjaan; validasi data dan keputusan akhir tetap dilakukan manusia."
        />
      </Float>
      </div>
    </div>
  );
}

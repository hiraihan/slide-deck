"use client";

import {
  ArrowRight,
  CheckCircle2,
  CircleDashed,
  ClipboardCheck,
  FlaskConical,
  MapPin,
  Users,
} from "lucide-react";

import { Float, Headline, NeuPanel, Sub } from "./shared";

const TESTED = [
  {
    title: "API dan alur inti",
    body:
      "133 tes otomatis lulus untuk pencatatan sampah, batch produksi, pengendalian stok, dan rekap.",
  },
  {
    title: "Keamanan dan ketahanan",
    body:
      "Kontrol akses ditegakkan di backend, audit log aktif, dan operasi manual tetap berjalan saat layanan AI tidak tersedia.",
  },
  {
    title: "Kualitas AI",
    body:
      "Evaluasi AI pra-demo, asisten RAG dengan alat baca terbatas, dan ambang keyakinan untuk verifikasi.",
  },
];

const SIMULATED = [
  {
    title: "Antarmuka aplikasi",
    body:
      "Prototipe interaktif lima modul dengan data simulasi; belum terhubung ke API produksi.",
  },
  {
    title: "Uji dengan pengguna",
    body:
      "Belum ada sesi terstruktur bersama operator dan warga di TPST.",
  },
  {
    title: "Integrasi lapangan",
    body:
      "Timbangan digital, WhatsApp otomatis, dan QRIS masih dalam rencana.",
  },
];

const FIRST_TRIAL = [
  {
    icon: MapPin,
    title: "Instalasi di TPST Kragilan",
    body:
      "Menjalankan alur pencatatan cepat, rekap harian, dan pencatatan stok.",
  },
  {
    icon: Users,
    title: "Pendampingan operator",
    body:
      "Termasuk rekan disabilitas Tuwanggana, disertai penyempurnaan istilah dan alur.",
  },
  {
    icon: ClipboardCheck,
    title: "Evaluasi bersama pengelola",
    body:
      "Menetapkan keputusan lanjut, perbaikan, atau penghentian sebelum perluasan.",
  },
];

export default function Slide05Next({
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
          Status Pengujian dan <span className="text-terracotta">Rencana Uji Coba</span>
        </Headline>
        <Sub className="mt-3 max-w-[1560px]">
          Solusi belum dinyatakan siap deploy. Berikut status pengujian dan
          rencana uji coba di TPST Sinduadi.
        </Sub>
      </header>

      <div className="my-auto flex flex-col gap-5">
        <div className="grid grid-cols-2 gap-8">
        <Float delay={reduced ? 0 : 0.12}>
          <NeuPanel className="flex h-[470px] flex-col p-7">
            <div className="flex items-center gap-3">
              <span className="neu-inset flex h-12 w-12 items-center justify-center rounded-2xl text-olive">
                <CheckCircle2 className="h-6 w-6" aria-hidden />
              </span>
              <div>
                <h2 className="font-heading text-[30px] font-semibold leading-tight text-ink">
                  Sudah diuji
                </h2>
                <p className="text-[15px] text-ink-muted">
                  Terverifikasi otomatis dan dapat diulang
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-1 flex-col justify-between gap-3">
              {TESTED.map(({ title, body }) => (
                <div key={title} className="neu-inset-sm rounded-2xl px-5 py-3.5">
                  <p className="text-[20px] font-semibold text-ink">{title}</p>
                  <p className="mt-1 text-[17px] leading-snug text-ink-soft">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </NeuPanel>
        </Float>

        <Float delay={reduced ? 0 : 0.18}>
          <NeuPanel className="flex h-[470px] flex-col p-7">
            <div className="flex items-center gap-3">
              <span className="neu-inset flex h-12 w-12 items-center justify-center rounded-2xl text-amber">
                <CircleDashed className="h-6 w-6" aria-hidden />
              </span>
              <div>
                <h2 className="font-heading text-[30px] font-semibold leading-tight text-ink">
                  Masih simulasi
                </h2>
                <p className="text-[15px] text-ink-muted">
                  Belum teruji di lapangan
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-1 flex-col justify-between gap-3">
              {SIMULATED.map(({ title, body }) => (
                <div key={title} className="neu-inset-sm rounded-2xl px-5 py-3.5">
                  <p className="text-[20px] font-semibold text-ink">{title}</p>
                  <p className="mt-1 text-[17px] leading-snug text-ink-soft">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </NeuPanel>
        </Float>
      </div>

      <Float delay={reduced ? 0 : 0.26}>
        <NeuPanel className="px-8 py-5">
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <span className="neu-inset flex h-12 w-12 items-center justify-center rounded-2xl text-terracotta">
                <FlaskConical className="h-6 w-6" aria-hidden />
              </span>
              <div>
                <p className="text-[15px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Uji coba pertama
                </p>
                <h2 className="font-heading text-[26px] font-semibold text-ink">
                  Uji coba di TPST Kragilan
                </h2>
              </div>
            </div>

            <div className="flex flex-1 items-center justify-end gap-3">
              {FIRST_TRIAL.map(({ icon: Icon, title, body }, idx) => (
                <div key={title} className="flex items-center gap-3">
                  <div className="neu-inset-sm w-[330px] rounded-2xl px-5 py-3.5">
                    <p className="flex items-center gap-2 text-[18px] font-semibold text-ink">
                      <Icon className="h-4 w-4 text-terracotta" aria-hidden />
                      {title}
                    </p>
                    <p className="mt-1 text-[16px] leading-snug text-ink-soft">
                      {body}
                    </p>
                  </div>
                  {idx < FIRST_TRIAL.length - 1 && (
                    <ArrowRight className="h-5 w-5 shrink-0 text-ink-muted" aria-hidden />
                  )}
                </div>
              ))}
            </div>
          </div>
        </NeuPanel>
      </Float>

      <Float delay={reduced ? 0 : 0.34} className="flex justify-center">
        <div className="neu-inset flex items-center gap-6 rounded-full px-9 py-4">
          <span className="flex h-4 w-4 items-center justify-center rounded-full">
            <span className="h-2 w-2 rounded-full bg-terracotta" />
          </span>
          <p className="text-[21px] font-medium leading-snug text-ink">
            Dampak yang ditargetkan: ketertelusuran material, akses pasar produk
            sirkular, dan keputusan berbasis data.
          </p>
          <span className="h-8 w-px bg-ink/10" />
          <p className="text-[17px] font-semibold text-terracotta">
            Sinduadi Circular Intelligence
          </p>
        </div>
      </Float>
      </div>
    </div>
  );
}

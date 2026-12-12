# Sinduadi Circular Intelligence — Ringkasan

Sistem data terpadu untuk pengelolaan sampah sirkular Kalurahan Sinduadi:
pencatatan sampah masuk di TPST, produksi, stok, hingga penjualan produk,
dengan AI yang membantu tanpa mengambil alih keputusan.

## Masalah dan pengguna

TPST Gumregah Gayeng Regeng mengolah **hingga 5 ton sampah per hari**,
sedangkan timbulan Sinduadi diperkirakan **24–30 ton per hari** dari **18
padukuhan** (RRI Yogyakarta, 18 November 2026).

Pengelola menyampaikan tiga kendala:

1. Sampah yang belum terpilah menambah beban pengolahan.
2. Mesin pemilah dan pengolah perlu peremajaan.
3. Warga perlu memilah sejak dari rumah.

**Pengguna:** operator TPST dan rekan disabilitas Tuwanggana, warga di 18
padukuhan, serta mitra dan pembeli produk sirkular.

## Solusi

Satu alur data dari hulu ke hilir:

- **Hulu dan TPST** — pencatatan sampah masuk per padukuhan, input suara dan
  foto berbantuan AI, pemilahan, batch, susut proses, residu, serta rekap
  harian.
- **Basis data terpadu** — satu catatan operasional dan satu basis SOP lokal;
  asisten AI menjawab dengan sitasi dan kontrol akses.
- **Hilir dan niaga** — produk (maggot, kasgot, paving), stok, katalog,
  permintaan pembeli, ketertelusuran produk, dan papan dampak publik.

Dirancang untuk kondisi lapangan: aplikasi web tanpa instalasi, tombol besar
dan input suara, input manual yang tetap tersedia, bahasa Indonesia dan istilah
lokal (kasgot, jelantah, rosok), serta kontrol akses dan audit log.

## Peran AI

| Titik | Peran AI | Kendali |
|---|---|---|
| Pencatatan Suara | Mengubah ucapan operator menjadi data terstruktur | Operator memeriksa; input manual tetap tersedia |
| Klasifikasi Sampah | Mengklasifikasikan foto ke kategori dan skor keyakinan | Skor di bawah 0,70 wajib diverifikasi manual |
| Asisten SOP | Menjawab SOP dan stok melalui alat baca terbatas | Hanya baca, dengan sitasi dan audit log |

Dalam pengembangan, AI digunakan dengan alur **prompt, output, koreksi, dan
verifikasi**. Koreksi yang dilakukan antara lain menghapus klaim tanpa sumber,
mengubah status “siap deploy” menjadi “prototipe”, dan menambahkan label data
simulasi.

## Status: sudah diuji dan masih simulasi

**Sudah diuji**

- API dan alur inti: **133 tes otomatis lulus** untuk pencatatan sampah,
  batch produksi, pengendalian stok, dan rekap.
- Keamanan dan ketahanan: kontrol akses di backend, audit log, dan operasi
  manual saat layanan AI tidak tersedia.
- Kualitas AI: evaluasi AI pra-demo, asisten RAG dengan alat baca terbatas,
  dan ambang keyakinan untuk verifikasi.

**Masih simulasi**

- Antarmuka lima modul adalah prototipe interaktif dengan data simulasi;
  belum terhubung ke API produksi.
- Belum ada sesi pengujian terstruktur bersama operator dan warga.
- Integrasi timbangan digital, WhatsApp otomatis, dan QRIS masih dalam
  rencana.

## Uji coba pertama

1. Instalasi di TPST Kragilan: alur pencatatan cepat, rekap harian, dan
   pencatatan stok.
2. Pendampingan operator, termasuk rekan disabilitas Tuwanggana, disertai
   penyempurnaan istilah dan alur.
3. Evaluasi bersama pengelola untuk menetapkan keputusan lanjut, perbaikan,
   atau penghentian sebelum perluasan.

## Sumber

- RRI Yogyakarta, “Olah Lima Ton Sampah Tiap Hari, TPST Sinduadi Sleman
  Hasilkan Rp28 Juta Per Bulan”, 18 November 2026 —
  <https://rri.co.id/yogyakarta/regional/2906094/olah-lima-ton-sampah-tiap-hari-tpst-sinduadi-sleman-hasilkan-rp28-juta-per-bulan>

Catatan: angka 24–30 ton per hari adalah estimasi, bukan hasil timbangan.
Angka di dalam prototipe adalah **data simulasi**.

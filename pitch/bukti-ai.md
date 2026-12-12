# Bukti Penggunaan AI

Catatan ini merangkum prompt, output, dan koreksi nyata dari sesi
pembangunan deck. Untuk submission, ambil screenshot sesi OpenCode dan simpan
sebagai `pitch/backup/ai-usage.png`.

## Sesi: audit materi & rebuild deck (12 Desember 2026)

Catatan: ini contoh dari sesi deck. Untuk sesi aplikasi, ambil juga
screenshot riwayat OpenCode di repo induk (prompt fitur, output, koreksi).

**Prompt 1 — audit**

> “pakai browsers untuk cek materi pitch dengan kesesuaian deck yang saya
> buat, semuanya ada di link ini https://risangpanggalih.github.io/pitch-your-mvp/#1”

**Output 1**

- Membaca 20 slide materi penyelenggara + aturan submission/showcase.
- Menemukan gap: slide Peran AI, bukti AI, kondisi nyata, langkah berikutnya,
  ringkasan, backup, dan keterbacaan.
- Menyusun ulang peta 5 slide sesuai alur juri.

**Prompt 2 — eksekusi**

> “kerjakan”

**Output 2**

- 5 slide baru: Masalah & pengguna → Solusi → Demo → Peran AI → Langkah
  berikutnya.
- `pitch/narasi.md`, `pitch/ringkasan.md`, `pitch/sumber.md`.
- Backup PDF 5 halaman.

**Koreksi yang dilakukan**

| Temuan | Perbaikan |
|---|---|
| Klaim “lima ruang kerja nyata” padahal prototipe | Diganti “prototipe interaktif — data demo, bukan aplikasi produksi” |
| Angka desa tanpa tautan | Ditautkan ke artikel RRI 18 Nov 2026 dan dicek ulang |
| Kutipan tidak persis | Kutipan disamakan dengan kalimat sumber |
| Klaim “siap deploy” | Diganti “tidak mengklaim siap deploy” + status uji |
| Panel slide 5 saling menimpa | Tinggi panel dan jarak diperbaiki; dicek lewat screenshot |
| Teks terlalu kecil | Teks utama dinaikkan; label sekunder tetap terbaca |

**Verifikasi**

- `npm run build` — sukses.
- `python -m pytest -q` — **133 passed**.
- Screenshot 5 slide dicek pada 1920×1080; tidak ada clipping.
- PDF backup: 5 halaman, 1920×1080 per halaman.

## Yang perlu di-screenshot sendiri

1. Riwayat prompt sesi ini di OpenCode (prompt + output + koreksi).
2. Hasil `pytest` (133 passed).
3. Tiga sampai lima layar prototipe/aplikasi.
4. Simpan di `pitch/backup/ai-usage.png` dan `pitch/backup/app-*.png`.

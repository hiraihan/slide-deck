# Sinduadi Circular Intelligence — Interactive Pitch Deck

An editorial, projector-ready 5-slide web presentation built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, Framer Motion, and Lucide.

Styled in a **Natural Stone & Soft Sage** climate-tech editorial aesthetic—warm natural stone canvas (`#f5f4ee`, zero harsh grid), soft sage illustration stages (`#e9f0ea`), deep forest green (`#123524`), leaf green (`#237a4b`), waste terracotta (`#c84b24`), and compost ochre (`#c67c14`)—paired with custom **Isometric 3D Flat SVG illustrations** across all 5 slides.

All fonts (**Bricolage Grotesque**, **Inter**, and **IBM Plex Mono**) are self-hosted locally in [`app/fonts/`](app/fonts) via `next/font/local`, so development, production builds, and live presentations work **100% offline**.

## Run

```bash
npm install
npm run dev        # local: http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Presentation Controls

Built into [`components/presentation/PresentationShell.tsx`](components/presentation/PresentationShell.tsx) with a full-width 6px bottom progress bar and minimalist square navigation buttons:

- **Arrow → / ↓ / Space / PageDown** — next slide
- **Arrow ← / ↑ / PageUp** — previous slide
- **1–5** — jump directly to Slide 1–5
- **Home / End** — jump to first / last slide
- **F** — toggle fullscreen (`Esc` exits browser fullscreen)
- **B** — toggle **Mode Statis / Fallback** (zero-animation full-summary view for every slide)
- **Touch swipe** — swipe left/right on tablets/touchscreens

## 5-Slide Storytelling & Custom Isometric SVGs

1. **Slide 1 — The Challenge** ([`Slide01Problem.tsx`](components/presentation/slides/Slide01Problem.tsx) + [`Slide01WasteIso.tsx`](components/presentation/illustrations/Slide01WasteIso.tsx))
   - Isometric 3D flat illustration contrasting **24–30 ton/hari** waste generation across 18 padukuhan against **≤ 5 ton/hari** TPST Gumregah Gayeng Regeng capacity (RRI Yogyakarta, 18 Nov 2026).
   - Interactive `24t` / `30t` scenario toggle and `Kesenjangan` / `Komposisi 60/40` mode.
2. **Slide 2 — Kami Tidak Menggantikan, Kami Memperkuat** ([`Slide02Strengthen.tsx`](components/presentation/slides/Slide02Strengthen.tsx) + [`Slide02StrengthenIso.tsx`](components/presentation/illustrations/Slide02StrengthenIso.tsx))
   - Highlights what is already running in Sinduadi (TPST Sindu Mandiri, TPS3R Gumregah, Tuwanggana, BISSA! FEB UGM, circular products, Rp 1,6 M + 86 officers, collector/UGM network) alongside the 7 digital gaps & solutions, visually bridged by a 2-layer isometric SVG showing the digital layer lifting and strengthening the village's physical foundation.
3. **Slide 3 — The Solution** ([`Slide02Solution.tsx`](components/presentation/slides/Slide02Solution.tsx) + [`Slide02SolutionIso.tsx`](components/presentation/illustrations/Slide02SolutionIso.tsx))
   - Interactive 5-station isometric circular ecosystem diagram (`01 Penerimaan → 02 Pengolahan → 03 Produksi → 04 Inventori → 05 Pasar & Nilai Ekonomi`) connected to a floating **Inti Data & Asisten AI** hub.
   - Bidirectional click sync between the list and isometric stations + auto-step playback (`Putar Alur`) and rural-readiness checklist.
4. **Slide 4 — AI in Action** ([`Slide04AiRole.tsx`](components/presentation/slides/Slide04AiRole.tsx) + [`Slide04AiIso.tsx`](components/presentation/illustrations/Slide04AiIso.tsx))
   - Reactive isometric SVG illustrating all 3 AI roles with human verification gates: **Voice-to-Log** (operator confirmation + manual fallback), **Waste Vision** (`0,92` vs `0,58 < 0,70` mandatory manual check), and **RAG SOP Assistant** (`SOP-TPST-04`, read-only RBAC write-rejection guardrail + audit log), plus bottom development trace (`Prompt → Output → Koreksi → Verifikasi`).
5. **Slide 5 — Impact & Next Steps** ([`Slide05Next.tsx`](components/presentation/slides/Slide05Next.tsx) + [`Slide05FutureIso.tsx`](components/presentation/illustrations/Slide05FutureIso.tsx))
   - **Validasi Sistem & Rencana Uji Coba**: **133 passing automated backend tests (`pytest`)**, transparent *Sudah Diuji* vs *Masih Simulasi & Rencana* breakdown, 4-stage interactive **TPST Kragilan** trial timeline (including inclusive mentoring with Tuwanggana disability peers), and a reactive isometric map of Sinduadi's future circular ecosystem.

## Pitch Kit

Supporting materials live in [`pitch/`](pitch):

- `pitch/narasi.md` — 5-minute presentation & demo script
- `pitch/ringkasan.md` — one-page summary
- `pitch/sumber.md` — sourced village data and honesty notes
- `pitch/bukti-ai.md` — AI development audit log
- `pitch/backup/` — static backup screenshots, PDF, and demo recording

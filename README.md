# Sinduadi Circular Intelligence — Pitch Deck

An editorial, fullscreen 5-slide web presentation built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, Framer Motion, and Lucide.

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

## Design System: Warm Clay Tactile Neumorphism

The deck uses a **Warm Clay Tactile Neumorphism** design language defined in [`app/globals.css`](app/globals.css) and [`app/layout.tsx`](app/layout.tsx):

- **Typography**: `Fraunces` (`--font-heading`, variable display serif with `SOFT`, `WONK`, and `opsz` axes) paired with `Plus Jakarta Sans` (`--font-body`) in deep roasted espresso (`--ink: #2e1f16`), warm roasted umber (`--ink-soft: #5c4638`), and warm walnut (`--ink-muted: #755d4d`).
- **Sculpted Clay Surfaces**: Warm matte stoneware grounds (`--clay: #eae2d6`, `--clay-soft: #efe8dd`, `--clay-deep: #e3d9cb`) shaped exclusively with dual-light/dark tactile shadows—no ghost borders or glass overlays:
  - `.neu-raised`, `.neu-raised-lg`, `.neu-raised-sm` — extruded clay slabs and badges
  - `.neu-inset`, `.neu-inset-sm` — carved/debossed wells and slots
  - `.neu-interactive` — tactile interactive controls with pressed `data-active="true"` states
  - `.flow-line` — animated dashed SVG connectors (respects `prefers-reduced-motion`)
- **Organic Accents**: Fired terracotta (`#b54d25`), spiced ochre amber (`#9c611d`), and botanical moss olive (`#3e5e44`).

## Content-Pure 1920×1080 Stage & Silent Controls

All visual navigation chrome, slide counters, progress indicators, overview modals, and presenter/demo timers have been removed so 100% of the scaled `1920×1080` (`16:9`) canvas stays focused on slide substance without scrolling or clipping.

Navigation uses silent keyboard shortcuts in [`components/presentation/PresentationShell.tsx`](components/presentation/PresentationShell.tsx):

- **Arrow → / ↓ / Space / PageDown** — next slide
- **Arrow ← / ↑ / PageUp** — previous slide
- **Home / End** — jump to first / last slide
- **F** — toggle fullscreen (`Esc` exits browser fullscreen)

## Pitch Kit

The competition asks for a max-5-slide deck plus a short summary, evidence of
AI use, and a backup. Those live in [`pitch/`](pitch):

- `pitch/narasi.md` — 5-minute script, demo choreography, Q&A prep, checklist
- `pitch/ringkasan.md` — one-page summary (problem, users, solution, AI, status)
- `pitch/sumber.md` — sourced village data and honesty notes
- `pitch/backup/` — per-slide PNGs, `deck-backup.pdf`, app screenshots, and a
  17-second demo recording (`demo.webm`)

The five slides follow the showcase flow: **problem & users → solution → demo
→ AI role → tested vs simulated / next step**.

## Slide 3 — Interactive 5-Module Workspace Explorer

Slide 3 ([`components/presentation/slides/Slide03Demo.tsx`](components/presentation/slides/Slide03Demo.tsx)) presents an interactive, self-paced 5-module workspace explorer covering:

1. **Dashboard** — waste, production, stock, and transaction summary
2. **Waste Intelligence** — incoming waste intake, weight, material type, and sorting outcomes
3. **Processing & Production** — material transformation and production batch recording
4. **Inventory & Marketplace** — stock levels, product catalog, and purchase requests
5. **AI Assistant & Analytics** — natural-language querying grounded in operational data

Demo figures shown inside the explorer are clearly marked as simulated demo data.

### Optional Live Application Link

To pair the workspace explorer with a live deployment link, configure `NEXT_PUBLIC_DEMO_URL` in `.env.local`:

```bash
NEXT_PUBLIC_DEMO_URL=https://your-app.example
```

When set, Slide 3 renders an **Open application** link (opens in a new tab) alongside the 5-module tactile explorer. When unset, the slide operates seamlessly as a standalone interactive explorer.

## Project Structure

```text
app/
  globals.css             Warm clay palette, @theme inline tokens, tactile neumorphic utilities
  layout.tsx              Fraunces + Plus Jakarta Sans font setup and metadata
  page.tsx                Entry page rendering PresentationShell
components/presentation/
  PresentationShell.tsx   Scaled 1920×1080 content-pure stage and silent keyboard controls
  hooks.ts                useReducedMotion and useStageScale helpers
  AnimatedNumber.tsx      Accessible count-up animation helper
  slides/
    shared.tsx            EASE, Headline, Sub, Float, NeuWell, NeuPanel, TakeawayStrip
    Slide01Problem.tsx    Problem, users, sourced field quotes, capacity gap
    Slide02Solution.tsx   Hulu-hilir platform architecture + real-condition fit
    Slide03Demo.tsx       Interactive 5-module workspace explorer (+ optional live link)
    Slide04AiRole.tsx     Three AI roles in the product + build-time AI evidence
    Slide05Next.tsx       Tested vs simulated, first trial, closing
```

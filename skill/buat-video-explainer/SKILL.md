---
name: buat-video-explainer
description: 'Use when creating, editing, or styling a faceless full motion-graphic explainer video (1080x1920 vertical, 1080x1080 square, or 1920x1080 landscape at 60 fps in Remotion), starting from a raw idea (with guided intake checklist, scriptwriting, optional TTS voice-over, and auto-curated visuals) or a finished voice-over (15 s to 2+ min): 2-color Dark Studio brand theme onboarding with HTML preview and persistent saved theme, Art Direction v2, Motion v3 (continuous camera, carry/morph boundaries, anti-rush holds, shutter blur, widgets), rich design catalogs, and a 147-recipe deterministic SFX stem synthesizer mixed under the untouched VO. Not for on-camera talking-head footage.'
---
# `/buat-video-explainer` — Kinetic Studio Faceless Motion Graphic Explainer (`v1`)

Production workflow for **faceless full motion-graphic explainer videos** in **Remotion 4 (`60 fps`)**, driven either from a **raw idea** (via the Intake & Pre-Production checklist below) or directly from the user's **finished voice-over** (from 15 seconds up to 2+ minutes).

- **Visual & Motion Standard:** **Art Direction v2** (3-layer selective color, solid-fill characters, literal scenes, data-filled UI) + **Motion v3** (one continuous camera track, carry/morph boundaries, anti-rush holds, shutter blur, script-adaptive widgets) are **ACTIVE BY DEFAULT**. (`Motion: v2` can be set in `plan/brief.md` to opt out to per-beat camera mode.)
- **Portable `<skill-dir>`:** In all commands below, resolve `<skill-dir>` to the installed directory containing this `SKILL.md`. Never hardcode a user-specific absolute path.
- **Language:** Instructions are English; Indonesian creative direction, copywriting guidance, catalog entries, and the Don't list are preserved verbatim. All on-screen text follows the language of the user's voice-over (default: Bahasa Indonesia unless the VO is in another language).

---

## Stage -1 — Intake & Pre-Production Checklist (When Starting Without a Finished VO or Missing Details)

Whenever the user starts a **new video** and has not already supplied all production details (especially when starting from zero without a finished voice-over), ask **one concise checklist message** in Indonesian (skip any item the user already provided):

1. **Topik & pesan utama:** video ini membahas apa? (Jika belum punya ide, tawarkan 3 ide singkat siap pilih lengkap dengan *hook* 3 detik pertama.)
2. **Target durasi:** misal 20–30 detik (Reels/TikTok), 45–60 detik, atau 1–2+ menit.
3. **Rasio video:** `9:16` (`1080×1920`, default), `1:1` (`1080×1080`), atau `16:9` (`1920×1080`).
4. **Folder proyek baru:** nama/lokasi folder penyimpanan (contoh: `D:\Video`).
5. **Status Voice-Over (VO):**
   - **Sudah ada file VO** → minta path/file audionya, lalu **kunci sebagai audio final** dan langsung lanjut ke **Stage 0 / Stage 1**.
   - **Belum ada (minta dibuatkan)** → tanyakan pilihan suara (**cewek / cowok**) dan gaya bicara (energik, santai, hangat, atau formal), lalu:
     1. Susun **hook + naskah VO** sesuai target durasi.
     2. Tunggu **ACC naskah** dari pengguna.
     3. Buat file VO (`.wav`) menggunakan TTS (`text_to_speech:generate_speech` atau TTS yang tersedia) → setelah selesai, **kunci sebagai audio final** dan lanjut ke **Stage 0 / Stage 1**.
6. **Aset tambahan (foto / screenshot / logo):**
   - Jika pengguna punya aset sendiri, gunakan aset tersebut.
   - **Jika tidak ada**, carikan / siapkan aset visual terbaik secara otomatis (ilustrasi SVG/motion kustom, ikon/UI data-filled bergaya tema, atau gambar pendukung yang relevan & bersih tanpa watermark).
7. **Tema warna:** pakai tema tersimpan, pilih 1 dari 5 preset, atau 2 warna baru *(terhubung langsung ke Stage 0 di bawah)*.

---

## Brand Color Theme System (Onboarding & On-Demand Re-Theme)

Every creator gets their own distinct Dark Studio color identity instead of a generic fixed palette. The active theme is stored in `<skill-dir>/state/brand-theme.json` and automatically injected into the Remotion token templates. **Never hand-edit color hexes across markdown rule files.**

### Check Theme Status First (Every Run)

```bash
node "<skill-dir>/scripts/apply-theme.mjs" --status
```

### Flow A — First-Time Setup (`configured: false`) OR User Asks to Change Theme ("ganti tema warna" / "ubah warna")

1. Ask the user for their 2-color combination (Warna Dasar Gelap + Warna Aksen Terang) or show the **5 ready-to-pick presets**:
   1. `obsidian-gold` — Hitam Obsidian + Emas Hangat (elegan, premium, edukasi bisnis)
   2. `forest-mint` — Hijau Hutan Gelap + Mint Cerah (segar, produktivitas, self-improvement)
   3. `charcoal-coral` — Abu Arang + Coral Hangat (enerjik, storytelling, opini)
   4. `plum-lavender` — Ungu Gelap + Lavender Elektrik (kreatif, AI, desain)
   5. `midnight-cyan` — Navy Gelap + Cyan Terang (tech, sistem, futuristik)
2. Generate palette breakdown + 1-frame visual preview (`theme-preview.html`).
3. Present the result & wait for user approval (ACC).
4. Apply & persist on user ACC.

### Flow B — Subsequent Runs (`configured: true`)

Silently use the saved theme in `state/brand-theme.json` and proceed straight to video production.

---

## Core Invariants (Every Stage)

1. **Voice-over is final audio (once provided or generated).** Never rewrite, TTS, cut, speed up, slow down, or replace a finished VO. Only run TTS during Stage -1 when the user explicitly confirms they do not have a VO yet; once created and approved, lock it as final. Visuals follow narration. Video duration = exact VO duration. No background music unless explicitly requested and supplied by the user.
2. **Honesty.** Tag every timing as `measured` or `estimated`.
3. **Isolation.** Each video lives in its own self-contained folder `src/faceless-explainer/<slug>/` with its own `theme.ts`.
4. **Remotion frame-driven engineering (strict).**
   - Every animation is a pure function of `useCurrentFrame()` (`interpolate`, `spring`, `Easing`).
   - No CSS `transition`, `@keyframes`, `animation`, `Math.random()` (use `random(seed)` from `remotion`), or `Date.now()`.
   - Run `npx tsc --noEmit` after building scenes and `npx remotion compositions` before rendering stills or MP4.
5. **Faceless only.** Never invent presenter footage or talking-head cutouts.
6. **Audio ready-to-upload in Remotion.** Wire BOTH the untouched VO (`<Audio src={staticFile('faceless-explainer/<slug>/<vo-file>')} />`) AND the rendered SFX stem (`<Audio src={staticFile('faceless-explainer/<slug>/sfx-stem.wav')} />`) inside the root Remotion composition.

---

## Production Stages

| Stage | What to do | Output / Gate |
|---|---|---|
| **-1. Intake & Pre-Production** | Ask missing details in 1 checklist message: topik (tawarkan 3 ide jika belum ada), durasi target, rasio, folder proyek baru (contoh: `D:\Video`), status VO (sudah ada / dibuatkan + cewek/cowok & gaya), aset tambahan (jika tidak ada, carikan/siapkan aset visual terbaik otomatis), dan tema warna. Jika VO belum ada: buat naskah → ACC → generate VO → kunci sebagai final. | Brief lengkap + aset awal + VO final siap pakai |
| **0. Theme Check** | Check or onboard 2-color Dark Studio brand theme (5 presets or custom 2 colors) → ACC → persist. | Tema warna terkunci |
| **1. Analyze** | Measure exact VO duration via `ffprobe`. Split narration into beats at natural phrase pauses (~1.4–3.5 s). | `plan/brief.md`, `plan/script.md`, `plan/beats.json` — **Gate A** |
| **2. Storyboard & SFX Cue Sheet** | Design each beat (Layer 1 environment, Layer 2 solid-fill props, Layer 3 data-filled UI, kinetic text, continuous camera, micro-animations, ms budgets, SFX cues). | `plan/storyboard.md`, `plan/cue-sheet.md`, `plan/cue-sheet.json` — **Gate B** |
| **3. Build & SFX Stem** | Copy VO to `public/faceless-explainer/<slug>/`, generate `sfx-stem.wav`, build `src/faceless-explainer/<slug>/scenes/Scene*.tsx` + `Composition.tsx`, register `FE-<slug>` in `src/Root.tsx`, run `npx tsc --noEmit`. | Remotion module lolos TypeScript |
| **4. Visual QA & Render** | Run `npx remotion compositions`, inspect key stills (`npx remotion still`), fix clipping/overlap, then render `npx remotion render FE-<slug> out/<slug>.mp4 --codec=h264`. | `out/<slug>.mp4` siap unggah |

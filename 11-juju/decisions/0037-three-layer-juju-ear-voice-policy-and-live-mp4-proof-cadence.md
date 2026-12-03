> Settled architectural decision closing the `2026-12-03` `$grill-with-docs` (Rounds 1–4 complete at `11:50 EAT`).

# ADR 0037: One-Mind Sanctuary App, 3-Layer Juju Ear (No Classical Crutch), Voice Slot Policy, and Continuous `<3-Min` `.mp4` Proof Cadence

**Date:** `2026-12-03` (`11:50 EAT`)  
**Status:** Accepted (Closes `$grill-with-docs` Turning Point)

## Context
Final Round 4 (`Q16`–`Q20`) resolved the remaining product, audio, voice, and proof-velocity forks:
1. New features must never feel bolted onto V5; spacing, layout, buttons, and Mermaid charts (`flow/plan-*.mmd`) must form one coherent Hades-II Sanctuary experience with strict `Vessel -> Project` scoping.
2. LOT's sonic identity was never generic background violins and pianos; Juju already owns `Juju Ear` (which sourced Juju's own app SFX) and free atmospheric libraries, plus `Juju Motion` + `Juju Forma` (`text3d`) for versatile typography/captions.
3. Local GPU TTS and Google Gemini Live are unwanted (too heavy / inconsistent); creators want direct human mic upload (with Juju storyboarding and scoring around it), opt-in Inworld, or silent storyboarded captions.
4. Ambi actively monitors progress by keeping Finder open on `juju` searching `.mp4` sorted by `Date Created`; waiting hours for renders breaks trust and velocity.

## Decisions
1. **One-Mind Sanctuary App + Mermaid & Click-Path Guard (Q16):** Keep Hades-II V5 visual unity across `Altar -> Vessel DNA (7-tab Channel DNA) -> Crossroads (Live TubeLab + Algrow Top-100) -> Pact (Pre-Flight Quote) -> Spell Strip (Beat Strip + Co-Pilot) -> Shelf (Strict Vessel Scope + Examples tab)`. Update `flow/plan-*.mmd` and gate UI changes with a Playwright click-through test.
2. **3-Layer `Juju Ear` Audio + Versatile `Juju Motion`/`Forma` Captions (Q17):**
   - Ban generic violins/pianos as the default LOT music bed; use free non-classical atmospheric/textured music libraries calibrated by Design System loudness (`-18..-22 LUFS` intimate essays vs `-14.5 LUFS` cinema).
   - Run `Juju Ear` across **3 seamless layers**: Channel sonic signature + Design-system biased SFX + Per-video bespoke SFX audited by `Juju Ear`.
   - Use updated `Juju Motion` + `Juju Forma` (`text3d`) + `Kora` for intentional caption placement (bottom/middle/side/3D where earned; zero bouncy CapCut karaoke pills).
3. **Strict Voice Slot Policy (Q18):**
   - **ZERO local GPU TTS** and **ZERO Google Gemini Live / live-translate**.
4. **`Juju Forma` Power #16 + `<2–3 Min` Rapid Creative Exploration (Q19):**
   - Name power #16 **`Juju Forma`** (`powers/forma/bin/forma`, isolated CLI from `wrong-nebula/forma`, `GPL-3.0`, 30-day new-power freeze ending `2027-01-02` with reminder).
   - Fan out fast `Flash` workers to explore dozens of creative `Forma + Kora + Juju Motion + Rust Powers` capabilities (interior temple POVs, 3D monuments, 3D captions, ancient city views, live ink/geometry/folio combinations) under `<2–3 min` proof loops using `Kallaway` & `Dalio` 3rd/4th-order thinking.
5. **Continuous `.mp4` Proof Drops in `runs/power-proofs/` (Q20):**
   - Emit freshly created, cleanly named `.mp4` proofs into `runs/power-proofs/` every ~3–5 minutes so they appear immediately at the top of Ambi's Finder `.mp4` search.
   - Follow Phase 0 (Clean Git + Worktree Salvage + Dead `.md`/Skill Purge + `/juju` Hotkey Door) -> Phase 1 (Live Power Showcase `.mp4` drops + Restored Minimalist Covers) -> Phase 2 (Clean V5 App + Live TubeLab/Algrow + Rebuilt Small-to-Big Script Engine + Tonight's Launch).

## Consequences
- Every fresh chat reads `AGENTS.md`, `GLOSSARY.md`, `docs/PLAN-TURNING-POINT-DEC03.md`, and `docs/adr/0034..0037` as canonical post-Turning-Point truth.
- Local GPU TTS dependencies and Gemini Live references are permanently retired.
- Every power capability must prove itself visually as a fresh `.mp4` before entering production pipelines.

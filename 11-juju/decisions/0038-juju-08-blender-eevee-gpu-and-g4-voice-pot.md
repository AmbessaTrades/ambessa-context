> Architectural decision establishing Juju 0.8's GPU 3D pipeline, single unified design system, and non-LOT Gemini 4 Live voice pot governance (amends ADR 0037).

# ADR 0038: Juju 0.8 — Headless Blender 5.2.3 Eevee Next (Colab L4), Canonical `style_tokens.json`, and Non-LOT `g4_voice_pot.py`

**Date:** `2026-12-03`  
**Status:** Accepted (Amends ADR 0037)

## Context
1. CPU NumPy triangle rasterization (`powers/forma/cinema_render.py`) takes 5–16 minutes for short clips and cannot scale to 20–30 minute 1080p episodes on a 16 GB M1 MacBook or 8 GB laptop; meanwhile per-frame CSG booleans in `_compile_seeker_kfs` caused vertex-count mismatch and limb-tearing.
2. Unreal Engine adds heavy toolchain friction and breaks cross-machine reproducibility; **Blender 5.2.3 LTS** (`Eevee Next`) is already installed locally on macOS (`/opt/homebrew/bin/blender`, Metal) and runs identically headless on **Google AI Ultra Colab L4 GPUs** with `h264_nvenc` + shared `20–30 TB` Drive batch queueing.
3. Design-system drift across 30+ `systems/*.json` files (`cinema_identities_357.json` referencing `/System/Library/Fonts/`, contradictory audio beds) threatens consistency across `357+` channels.
4. Ambi holds an expiring **`$100.00 USD` (`$142.41 CAD`)** Google **Gemini 4 Live** credit pot (`2026-11-30` -> `2026-12-30`), sufficient for ~198 clean 30-min videos (`$0.018/min`) for non-LOT channels and multi-character dramas without risking LOT flagship voice continuity.

## Decisions

### 1. Canonical Brand Lock: `Juju` / `Juju 0.8`
- The desktop studio software and architecture remain **`Juju`** (**`Juju 0.8`** for this release).
- **Never** rename Juju to `"One Mind"` or alter existing directory names (`juju-maps/`, `powers/`, `crates/`, `mockups/v5/`).

### 2. Kill Unreal Engine -> `Juju Forma` Rigid `.glb` -> Headless `Blender 5.2.3 Eevee Next`
- **Geometry Compiler:** `Juju Forma` (`powers/forma/bin/forma`, Power #16) exports disjoint rigid-node `.glb` parts (`write_scene_glb_bytes`) driven by glTF node hierarchy / Blender Armature bones — **zero** per-frame CSG booleans, **zero** limb-tearing.
- **1-Frame Local M1 Metal Preview (`<3 s`, `$0.00`):** `/opt/homebrew/bin/blender -b` verifies framing, rig, and look locally before batch queueing; local CPU `post_fx.py` remains strictly for `<3-min` `240p` pre-vis in `runs/power-proofs/`.
- **Primary Production Renderer:** Headless **`Blender 5.2.3 Eevee Next`** on **Google AI Ultra Colab L4** with `ffmpeg -c:v h264_nvenc` and Google Drive batch queue (`pending/<job_id>/` -> `done/<job_id>/`).

### 3. One Canonical `Juju 0.8` Design System (`systems/style_tokens.json`)
- Collapse fragmented visual definitions into **one canonical token registry**: `systems/style_tokens.json` scaling across `357` channel skins (`Channel DNA [Vessel]`).
- Two switchable shader presets read identically by Blender Eevee Next and local pre-vis:
  - **`pbr_obsidian_clay`** (matte sandstone/obsidian/terracotta PBR + warm rim lighting)
  - **`cel_ink_donghua`** (Shader-to-RGB stepped cel bands + Line Art ink edge weight + warm melanated or sculptural framing)
- Enforces `>= 7.45:1` OKLCH contrast, ZERO `#FFE14D`, audited OFL fonts from `design/foundry-{mystic,winners}/` only (ZERO `/System/Library/Fonts`, ZERO banned fonts, ZERO underlines), and 3-layer non-classical `Juju Ear` (ZERO violins/pianos on LOT; ZERO bells/chimes/`108Hz` bowls).

### 4. Amends ADR 0037 Voice Split (`g4_voice_pot.py`)
- **LOT Flagship (`ambi-tehuti` / `lot` / `library-of-tehuti`):** **Hard-locked** to `Upload Human Mic Recording` or `Opt-In Inworld` (`$0.00` G4 access — protects flagship voice continuity past `2026-12-30`).
  1. **Hard Vessel Gate:** Rejects any LOT vessel (`ambi-tehuti`, `lot`, `library-of-tehuti`).
  2. **Hard Expiry Gate:** Rejects after `2026-12-30` UTC and auto-recommends `silent_captions`.
  3. **Hard Budget Reserve Gate (`$95.00` cap):** Reserves worst-case spend under an atomic file lock with a `$5.00` safety buffer under `$100.00 USD`, tracking `spent_usd`, `inflight_usd`, and `remaining_usd`.
  4. **Zero-Repay SHA-256 Line Cache:** Caches `sha256(f"{voice_id}|gemini-4-live|{style}|{line}")` WAVs + `[SPEAKER: JV-G4-XX]` multi-cast parsing; requires explicit `--execute` to hit the live WebSocket.

## Consequences
- `ADR 0037` Q18 is amended: Gemini 4 Live is permitted **exclusively** for non-LOT vessels through `powers/voice/g4_voice_pot.py` until `2026-12-30` UTC, after which all non-LOT lanes auto-revert to `silent_captions` (`$0.00`) or `Inworld`.
- `control-juju-ear`, `control-juju-powers`, `control-juju-harness`, `AGENTS.md`, `GLOSSARY.md`, `.agents/skills/juju/SKILL.md`, and `contracts/*.schema.json` are aligned to `Juju 0.8`.

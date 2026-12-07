<!-- copied from the Juju repo: docs/poteto/live-proof.md, last changed 03:24 EAT, 07 Dec 2026. Private lines removed. Do not edit here. -->
# Poteto++ Live Proof: What Counts as Finished

A build is finished ONLY when the real system runs at `$0.00`, clears **all 4 Poteto++ proof layers** (60s `240p` strip -> Layer 1 Technical Floor Linter -> Layer 2 Blind Turing + Multimodal Watch Jury -> Layer 3 Cold-Start Canary), and leaves verifiable receipts on disk.
A unit test, regex pass, static contact sheet, or self-report is NEVER proof. `scripts/exit-predicate` remains untouched as the protected legacy gate.

## 1. A Screen (`mockups/v5/` Desktop Sanctuary ONLY)

1. Served live by the Rust server (`crates/juju-serve`, `scripts/serve/start`) at **`/v5/<room>.html`** on port `4700` (or no-paid test port `4701`). Static `file://` opens or legacy `r2` rooms prove nothing.
2. Verified strictly at **`1440x900` desktop Sanctuary viewport** (mobile/phone viewports retired per ADR 0033).
3. **`spell-strip.html` Code-as-Truth Invariant (`contracts/power_stage.schema.json`):** ZERO `<select>` camera dropdowns (`Optical Stock`, `Shot Scale`, `85mm Portrait`, `Camera Choreography`) and ZERO `"scrolls"` pill bars (`FLOOR_SPELL_STRIP_DROPDOWN_CLUTTER` must PASS). Plain-English timestamp notes edit the underlying Kora literal-id `anime.js` v5 file via `POST /api/film/:id/note` (`?kora=off` in production).
4. **Floor + Visual Inspection:**
   - `python3 scripts/human_taste_critic.py --audit-ui-live (local page) --active-channel <slug>` (`0` faults: `<= 30w`/card target, `> 45w` fails; `0` hardcoded Tehuti leaks on non-LOT channels; `0` NoFap leaks; `0` console errors; `0` underlines).
   - Inspect live Playwright `1440x900` PNG screenshots of every changed room with your own eyes (`read_file`).

## 2. A Film (Poteto++ 4-Layer Proof)

Iterate and fix faults on a **60-second `240p` (`426x240`) strip FIRST**. Promote to `1920x1080` ONLY after all 4 layers pass.

| Layer | Proof Gate | Pass Bar |
|---|---|---|
| **Layer 0: Contract + 60s `240p` Strip** | Validate `contracts/beat_plan.schema.json` + `data/reav-taxonomy/editorial_grammar.json` (`6` `shot_categories`, `cut_delta_ms`); gather via `powers/gather/` (`max_asset_uses <= 1`); render 60s `240p` `.mp4`; inspect native `.mp4` + `8fps` 40-frame strip via `read_file`; run `/opt/homebrew/bin/python3 scripts/motionqa.py <240p.mp4>` | `max_asset_uses == 1`, `small_to_big_verified == true`, `cost_usd == 0`, `0` unplanned freezes, `0` flat seconds, static `*_sheet.jpg`-only approval BANNED |
| **Layer 1: Technical Floor Linter** | `python3 scripts/human_taste_critic.py --audit-beat-plan <beat_plan.json> --audit-score <score.json> --audit-coherence <receipt.json> --audit-video <240p.mp4> --emit-strip` | `0` floor faults (`FLOOR_ASSET_REPETITION`, `FLOOR_NOFAP_NARROW_NICHE_LEAK`, flat slideshow `<=35%`, `0` disconnected monuments, `0` `Sinistre`/`Basteleur`, `0` PIL boxes, `0` strobes/jitter). **Strictly a floor — NEVER sole taste authority!** |
| **Layer 2: Blind Turing Jury + Multimodal Watch Jury** | Shuffle unmarked 60s Juju clip(s) blindly beside real donor packets from `runs/reav-forensics/packets/manifest.json` (`@PursuitofWonder` `pow_6qU1`/`pow_ohN`/`pow_sK79`, `@Wendigames` `wg_ILMD`) + run fresh multimodal watch review | `ours_called_machine <= published_called_machine + 0.10` (`1` look in `10`) with blinded judges (no filenames/metadata), PLUS exact timestamp visual/audio diff review |
| **Layer 3: Cold-Start Canary** | Verified whenever front door, harness, skills, or pipeline contracts change | Zero-history chat routes through `AGENTS.md` + `contracts/*.schema.json` + 14 core skills at `$0.00` (`CANARY-COLD-START-01` `8/8` PASS) |

## 3. A Sound (`$0.00` Juju Ear)

1. Mixed via `scripts/juju_ear_crucible.py` + `scripts/juju_score_mix.py` (`123` bell-free tracks, `+1` frame organic foley, warm indoor room air `analog_room_air.wav`, `0.55s` J-cut bridges).
3. Verified via `python3 scripts/human_taste_critic.py --audit-audio <master.wav|mp4>` (`-14.5 +- 1.5 LUFS`, true peak `<= -1.0 dBTP`, `0` undeclared `>3s` `-90 dBFS` dropouts, `0` metallic bells/chimes) AND directly listened to / inspected.

## 4. A Thumbnail & Episode Pack (`$0.00` Live Forge)

1. Plate sourced via `powers/gather/` (`juju-gather`, CC0/PD open licence) and rendered live through `packaging/winner_glyph_forge.py` (`shader_fn`) inside `scripts/generate_episode_pack.py` & `crates/juju-serve` — zero paid generative API calls.
2. Pack JSON validates strictly against `contracts/episode_pack.schema.json`:
   - `small_to_big_verified: true` (zero NoFap/narrow-niche/LOT_AUD residue)
   - `squint_168x94_retention_pct >= 85`, `traps_passed >= 10`
   - Verified `design/foundry-mystic/` or `design/foundry-winners/` OFL font (zero `Sinistre`, `Basteleur`, `Trickster`, `Didot`, `Times`, `Arial`, `Lato`, `#FFE14D`, or underlines)
3. Passes `python3 scripts/human_taste_critic.py --audit-pack <pack.json>` AND direct `read_file` visual inspection of both the `1920x1080` plate and its `168x94` mobile browse slot beside real breakout neighbours.

<!-- copied from the Juju repo: docs/poteto/runtime-loop.md, last changed 02:49 EAT, 03 Dec 2026. Private lines removed. Do not edit here. -->
# Poteto++ Runtime Loop Inside Juju

Dec 2026 contract-driven runtime: every stage emits and validates against `contracts/*.schema.json` at **`$0.00` compute** (`cost_usd == 0`), enforcing `max_asset_uses == 1` (`powers/gather/laws.py`), `small_to_big_verified == true` (zero NoFap/narrow-niche residue), and empirical cut rhythm from `data/reav-taxonomy/editorial_grammar.json` (`contracts/reav_grammar.schema.json`).

## The Stage Spine (`contracts/*.schema.json`)

| Stage | Contract | Tool / Crate | Hard Fuse (Stops Run on Breach) |
|---|---|---|---|
| **1. Grammar & Harvest** | `contracts/reav_grammar.schema.json` | `data/reav-taxonomy/editorial_grammar.json` (`344` real beats, `-207ms` median pre-lap, `6` `shot_categories`) | Missing `shot_category` enum or `cut_delta_ms` bounds |
| **2. Director & Gather** | `contracts/beat_plan.schema.json` | `scripts/juju_director_pipeline.py` + `./powers/gather/find` (`powers/gather/laws.py`) | **`max_asset_uses > 1`** (`FLOOR_ASSET_REPETITION`), non-Small-to-Big `topic_lane` or NoFap leak (`FLOOR_NOFAP_NARROW_NICHE_LEAK`), unverified licence |
| **3. Invisible Powers & Kora** | `contracts/power_stage.schema.json` | `powers/p30_compose.py`, `crates/juju-lens`, `powers/motion/`, `powers/kora/` (`anime.js` v5), `powers/fast/` NEON | `cost_usd > 0`, manual `<select>` dropdowns in `Spell Strip`, unparseable `kora_code_path` |
| **4. Audio Soul** | `contracts/power_stage.schema.json` (`juju-ear`) | `scripts/juju_ear_crucible.py`, `scripts/juju_score_mix.py`, `powers/score/` | Loudness outside `-14.5 +- 1.5 LUFS`, `TP > -1.0 dBTP`, `>3s` dead-zero dropout, bell/chime ring |
| **5. Live Packaging** | `contracts/episode_pack.schema.json` | `scripts/generate_episode_pack.py` + live `packaging/winner_glyph_forge.py` `shader_fn` + `crates/juju-serve` | `squint_168x94_retention_pct < 85`, `traps_passed < 10`, `Sinistre`/`Basteleur`, NoFap leak, missing live `shader_fn` |
| **6. Plain-English Spell Strip Loop** | `contracts/power_stage.schema.json` | `mockups/v5/spell-strip.html` + `POST /api/film/:id/note` -> `kora_code_path` diff | Any `<select>` camera dropdown or `"scrolls"` bar (`FLOOR_SPELL_STRIP_DROPDOWN_CLUTTER`) |

## The Loop, Per Part

1. **Small closed step.** Every stage writes deterministic SHA-256-cached JSON matching its `contracts/*.schema.json` schema. Reruns skip identical hashed inputs at `$0.00`.
2. **Layer 1 Technical Floor Linter FIRST.** Code validates schemas, `max_asset_uses == 1`, Small-to-Big purity, `motionqa.py`, `ebur128`, and `scripts/human_taste_critic.py` (`--audit-beat-plan`, `--audit-score`, `--audit-pack`, `--audit-audio`, `--audit-video`, `--audit-coherence`, `--audit-ui-live`). Passing Layer 1 is **necessary, never sufficient**.
3. **Surgical repair, keep or revert.** Only failed beats/frames/stages are repaired (`max_fallbacks == 0` — never mask a missing scene with a repeated asset or filler text card!). After repair, re-measure with the same check; keep ONLY if faults drop without introducing new regressions, otherwise revert immediately.
4. **Layer 2 Blind Turing Jury + Multimodal Watch Jury.** Before `1080p` promotion, unmarked `60s` `240p` clips run shuffled head-to-head against real `@PursuitofWonder` & `@Wendigames` donor clips in `runs/reav-forensics/packets/` (`ours_called_machine <= published_called_machine + 0.10`), paired with timestamp-exact visual/audio inspection (`read_file` on `.mp4` + `8fps` strip).
5. **Hold cleanly on failure.** Any unrecoverable schema breach, repeated asset, missing open licence, or spend over `0` (`runs/meter/cap.json`) holds the stage loudly with the exact failing field and file path — zero silent degradation.

## What Never Happens

- No single artwork or stock image repeats inside a film (`max_asset_uses <= 1`, enforced at gather + beat plan + floor linter).
- No manual UI `<select>` dropdowns return to `Spell Strip` — notes edit live Kora `anime.js` v5 code.
- No automated regex or floor score (`human_taste_critic.py`) authorizes `1080p` ship without Blind Turing Jury + Multimodal Watch proof.

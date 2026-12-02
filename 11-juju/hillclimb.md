<!-- copied from the Juju repo: docs/poteto/hillclimb.md, last changed 02:49 EAT, 03 Dec 2026. Private lines removed. Do not edit here. -->
# Poteto++ Hillclimb: One Change, One Measurement, Never Goodhart the Floor

For improving one measurable engineering or perceptual axis over iterative attempts (render seconds per film second, Blind Turing human-likeness win rate, REAV cut-delta alignment, motion smoothness). A single deterministic bug is a fix, not a hillclimb.

## Critical Anti-Goodhart Law (Poteto++)

> **NEVER hillclimb heuristic linter scores alone.**
> `scripts/human_taste_critic.py` is strictly a **Layer 1 Technical Floor Linter** (binary pass/fail floor for asset repetition, NoFap leaks, UI dropdown clutter, flat slideshows, LUFS, strobes, banned fonts). Tuning an output or prompt solely to maximize regex/floor metrics without a **frozen Blind Turing Jury** (`runs/reav-forensics/packets/`) + **`contracts/*.schema.json`** validation is Goodharting and MUST be reverted.

## Steps

1. **Ground it.** Name the exact live workload reproducing the gap (e.g., 60s `240p` Mystic episode cut from `scripts/juju_director_pipeline.py`, live `1440x900` `/v5/spell-strip.html`, or `scripts/chrono_atlas_render.py --spec`). One command must reproduce the baseline before touching code.
2. **Freeze contracts & benchmark BEFORE changing code.**
   - Lock all 4 `contracts/*.schema.json` invariants (`max_asset_uses == 1`, `small_to_big_verified == true`, `cost_usd == 0`, zero UI dropdowns).
   - Lock the **Blind Turing Panel** against `runs/reav-forensics/packets/manifest.json` (`@PursuitofWonder` + `@Wendigames` unmarked donor segments) and confirm the judge panel cleanly separates known-good donor cuts from known-broken cuts (`0380`-style flat slideshow or 16× repeated-asset loop).
   - Lock the Layer 1 Floor Linter (`scripts/human_taste_critic.py`) read-only during the climb.
3. **Fix the metric and stop rule.** Name one primary metric, direction, target, and minimum attempt floor (e.g., *"Reduce unmarked Blind Turing `called_machine` rate below `@PursuitofWonder` + 10% across 3×60s `240p` cuts at `$0.00`, minimum 5 iterations"*).
4. **Record baseline.** Log baseline row: `scripts/decide <lane> baseline none <n> <n> kept <evidence>`.
5. **Loop at `240p` first.** Before each attempt run `scripts/decide --tail <lane>`:
   - Formulate one falsifiable mechanism hypothesis (e.g., *"Pre-lapping `6_ARCHIVAL_TEXT_DIAGRAM` cuts by median `-207ms` per `editorial_grammar.json` reduces perceived jumpiness vs `0ms` hard cuts"*).
   - Change ONE thing cleanly in owned files only.
   - Verify Layer 1 Floor (`human_taste_critic.py` + `motionqa.py`) STILL holds at `0` faults AND re-measure the frozen Blind Turing / perceptual benchmark on 60s `240p` `.mp4` + `8fps` strip (`read_file`).
   - Keep ONLY if the primary metric improved past noise, Layer 1 holds `0` faults, and `contracts/*.schema.json` + protected gates remain green. Otherwise revert every touched file immediately.
   - Log every kept and reverted attempt in `runs/decision.tsv`.
6. **On a stall (3 reverts in a row):** Change mechanism layer (cut timing grammar vs asset curation vs Kora motion curve vs acoustic J-cut), inspect donor packets in `runs/reav-forensics/packets/` directly via `read_file`, or test the premise directly.
7. **Promote only proven climbs.** Once `240p` wins Blind Turing + Multimodal Watch inspection, render `1080p` once and re-verify.

Report: metric + target, baseline -> final delta, attempts kept/reverted, each kept hypothesis in one line, and best untried idea.

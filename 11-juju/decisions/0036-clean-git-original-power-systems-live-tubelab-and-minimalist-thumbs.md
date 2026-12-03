> Working document. Subject to change through continued conversation. Captures Round 3 decisions settled by Ambi on `2026-12-03` during `$grill-with-docs`.

# ADR 0036: Clean Single-Tree Git Hygiene, Updated Juju Motion + Forma Original Systems, Live TubeLab/Algrow Radar, and Minimalist Cover Law

**Date:** `2026-12-03`  
**Status:** Accepted (Round 3 of `$grill-with-docs`)

## Context
Round 3 surfaced five foundational gaps holding back both speed and originality:
1. `1,472` uncommitted files, `9` unmerged sibling git worktrees (containing finished VideoToolbox speed & `story4.py` script wins), and `50+` stale branches created severe drift across sessions and subagents.
2. `powers/motion/` carried 4 redundant HTML compilers, banned `SinistreVF.ttf`, and an outdated `hyperframes` fork, while agents defaulted lazily to one font (`EB Garamond`) instead of inspecting Juju's full foundry and inventing fresh multi-power visual languages.
3. `wrong-nebula/forma` (`5–17 ms` pure Rust `.glb`) combined with `Kora` + updated `Juju Motion` + Rust `timemap/src/poly.rs` can create completely original, lightweight 20–30 min visual systems rather than mimicking existing channels.
4. `crates/juju-serve` read only one static ideation JSON instead of running all 5 TubeLab diagnostics and an Algrow-style rolling date-window Top-100 breakout channel scanner live at `$0.00`.
5. Thumbnails drifted back toward crowded museum-photo templates instead of stark high-status simplicity (isolated icons, 0-text metaphors, or crisp pure-white/pure-black statement covers with zero goofy placeholder lines).

## Decisions
1. **99.9% Clean Git & Single Canonical Codebase (Q11):** Commit a clean checkpoint, `.gitignore` transient run scratch, cherry-pick verified wins from `juju-speed`, `juju-super`, `juju-core-wt`, and `juju-release`, and prune/archive orphan worktrees so future 100-agent fleets operate on one clean tree.
2. **Update `Juju Motion` Upstream + Invent Original Multi-Power Systems (Q12):** Update `Juju Motion` (`hyperframes`) to its latest upstream release, delete the 3 legacy compilers and `SinistreVF.ttf`, match typography deliberately from audited foundries per system, and test genuinely original combinations (especially `Forma` + `Kora` + `Juju Motion` + `Hand`/`Quill`/`Folio`) in `<2–5 minute` visual proofs.
3. **`Juju Forma` (`powers/forma`) + `Juju Maps Rust` Pipeline (Q13):** Freeze bloat in Python `chrono_atlas_render.py`, run `forma` strictly as an isolated external CLI power (respecting `GPL-3.0`), and render custom camera angles/motion via Rust `timemap/src/poly.rs`, `juju-maps/night2/ardhi`, and `Kora`—retiring `own_bodies.mjs` and Polyfork license restrictions.
4. **Live 5-Tool TubeLab + Algrow Rolling Top-100 Channel Radar (Q14):** Wire `packaging/tubelab_juju/engine.py` + `ytlocal` (`$0.00`) into `crates/juju-serve` and `/juju` to power live channel reverse-engineering, niche winners/flops, risk audit, revenue stack, niche bending, AND rolling date-window Top-100 breakout channel discovery across niches.
5. **Stark Minimalist & Poster Thumbnail Standard + Unified `powers/sigil` (Q15):** Unify `Juju Cut` + `winner_glyph_forge` + `powers/sigil` into `/juju thumb`, demote overfitted `packaging_model.json` (`44.4%` OOD) to advisory-only, ban raw cluttered museum-photo labels and decorative placeholder lines, and add pure-white / pure-black stark minimalist statement covers alongside isolated-object poster covers.

## Consequences
- No large feature fleet starts until Git hygiene and worktree salvage are complete.
- Every Design System selects its own audited foundry pair and power combination—no lazy default font or recycled template.
- TubeLab and rolling Top-100 channel ranking run live on real date windows without paid API keys.

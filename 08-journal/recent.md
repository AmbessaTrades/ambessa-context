# Juju day log, newest first

Rebuilt 01:46 EAT, Tue 22 Dec 2026. Only entries whose title names Juju. Times are EAT (UTC+3). Logged by agents: evidence of what they report, not proof. Where two entries disagree, the later one wins and the older stays.

---

## 2026-12-22 01:40 EAT — TEHUTI — Juju Lite money audit: loop learns only lifetime views; script rotation dead; ship ledger missing
<!-- type: event -->
**From:** TEHUTI

Juju Lite money audit: loop learns only lifetime views; script rotation dead; ship ledger missing
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session dad57bfb)
- Ambi asked whether a film's real audience result changes the next film automatically, and where the software's rules contradict the research on why the channel lost its ads.
- Audit read-only. 23 findings were checked against the source with probes; the loop learns only from lifetime views (no click rate or retention), so new films count as flops.
- Script rotation is dead on the pipeline path: 100 of 100 test titles per seal got the same structure and opening. Probed on a database copy, no live model run.
- Publishing records nothing: the upload rotation log is an empty stub and the daily ship ledger is gone. Yellow and Orange Seal are linked to unrelated channels, so their results are unknown.
- Not read: research files 01, 02, 05, 06 (keyword search only), most money screens in yt_numbers.py, and thumbnail code. Still open: a live script run and the correct Yellow/Orange channel handles.
- Files changed: runs/audit_150/lanes/money.json
- Status: complete — audit report written to money.json; no code changed; live script run and channel handles still open

---

## 2026-12-22 01:33 EAT — TEHUTI — Juju Lite 1.5.0 audit: brain lane traced Make Film end to end (read-only)
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0 audit: brain lane traced Make Film end to end (read-only)
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 90f515d5)
- Ambi asked for a read-only audit of Make Film: which model is asked what, retries, fallbacks, measured cost per film, and how to add a cheap per-line JSON step.
- Traced the one-tap path through the batch launcher to make_formula_film; found writing calls that skip the spend meter (recorded at $0.00) and a silent template-script fallback when no model works.
- Measured voice cost at $0.51 to $0.97 per film; meter at $53.63 of a $55.00 cap. Text cost per film is unrecorded; estimate about $0.03 to $0.05 (Estimated).
- Wrote only runs/audit_150/lanes/brain.json with 23 findings; checker passed with 0 faults. Not run: a real one-tap film, chat routing, or the key settings.
- Open: a real one-tap run; lead still has to merge brain.json with director.json.
- Files changed: runs/audit_150/lanes/brain.json
- Status: complete — brain lane written and checker-verified; real one-tap run still unverified, merge pending with lead

---

## 2026-12-22 01:32 EAT — TEHUTI — Audited the Juju Lite picture harvest path: five faults proven in source, no fixes applied
<!-- type: event -->
**From:** TEHUTI

Audited the Juju Lite picture harvest path: five faults proven in source, no fixes applied
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 539181d0)
- Lead agent (not Ambi) asked for a read-only audit of the picture harvest: follow one line from words to downloaded file, and write one lane file.
- Five faults found: Wikimedia 'too busy' is logged as no pictures with no retry (9 of 18 parallel test searches empty); the named-people museum lookup always fails on its arguments.
- Ordinary title words cut real art (led, pub, baroque, dog, bedroom); today's rules would drop at least 43 of 1,665 pool titles. The repair step discards its corrected words; the overseer crash is swallowed.
- check.py on lanes/pictures.json prints '30 findings proven in the source, 0 faults'. Not read: long-form harvester, museum connectors, Flickr, most of the vision gate.
- Open: no fixes made. Harvest is about 10 busy minutes per film on A1 (estimated from file times). Probes used today's 10 anonymous Openverse searches; one V&A probe ran about 80 s.
- Files changed: runs/audit_150/lanes/pictures.json
- Status: complete — audit file written and check.py passes; the five faults are not yet fixed.

---

## 2026-12-22 01:29 EAT — TEHUTI — Juju Lite script audit: 30 source-proven findings written to audit_150/lanes/script.json
<!-- type: event -->
**From:** TEHUTI

Juju Lite script audit: 30 source-proven findings written to audit_150/lanes/script.json
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 739e350d)
- Request (from the lead agent, not Ambi directly): audit the Juju Lite 1.5.0 script lane. Judge finished scripts R-143-W1, Y-143-W4 and O-143-W3 as a viewer, and name story forms the engine can't make.
- Probed: with an empty model answer, built-in template text passed at 100/100. Two channels shared 57 sentences. A stubbed run accepted 911 of 3,450 words, and the grader passed shuffled text.
- Found: acts 3-7 are written blind of each other, so nothing is planted early and paid off late. Every film uses the same seven-act skeleton, about ten quotes and the same callback ending.
- Verified: the checker on lanes/script.json prints 0 faults across 30 findings. Not done: no live-model run; parts of longform_script_engine.py and craft_polisher.py were not read (listed in not_read).
- Files changed: runs/audit_150/lanes/script.json
- Status: complete — script-lane audit written and checker passes; live-model path not exercised

---

## 2026-12-22 01:29 EAT — TEHUTI — Juju Lite 1.5.0 audit: sound lane mapped, 26 findings proven from source
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0 audit: sound lane mapped, 26 findings proven from source
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 5a77a5e9)
- Ambi asked for the sound lane of the Juju Lite 1.5.0 audit: how voice, pauses, music and loudness are decided, and what one film costs in voice money.
- Traced voice, ear and cinema audio code; found music ignores the script, sits about 30 dB under voice, and designed silence/swells mostly never happen.
- Found two music systems disagreeing (newer one plays a track the main mixer bans) and a silent voice file still passing as ok.
- Cost per film estimated at about $0.48-0.54 list price, $0.52-0.96 with retakes. No audio was listened to; loudness judgements are from numbers only.
- Still open: several files unread (fish_drama3_colab.py, g4_voice_pot.py, pause_wedge.py body, event_mixer.py, lot_line_cache.py, voice training scripts).
- Files changed: runs/audit_150/lanes/sound.json
- Status: complete — sound lane written and checker reports 0 faults; audio not listened to, some files unread

---

## 2026-12-22 01:25 EAT — TEHUTI — Juju Lite director audit: how R-143-W1 picks layout, hold and cut, written to audit_150 lane file
<!-- type: event -->
**From:** TEHUTI

Juju Lite director audit: how R-143-W1 picks layout, hold and cut, written to audit_150 lane file
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session c950daf6)
- Audit reader traced R-143-W1 from beats to manifest: which line gets its role, layout, hold, motion and transition, and whether a word list, counter, hash or meaning decides it.
- Measured 126 of 184 quote-card shots typeset as fake book pages with invented page numbers and signatures; 44 of 115 shots changed template because layout quotas overrode the word-list pick.
- 8 of 15 finished films used their own compiler script or hand picture plan; none came from the one-tap button. One-tap voice file names may miss the main renderer; unconfirmed until a real run.
- No cut can land on an idea: picture returns and look-alikes are blocked, pauses stop at 1.00 s, every line hard-cuts. check.py proved 29 findings in source with 0 faults.
- Not read: Rust renderer, most word alignment, face detection, most of chapter_swarm_director.py. No renders or paid calls were run.
- Files changed: runs/audit_150/lanes/director.json
- Status: complete — director.json written and checker passes; one open item needs a real one-tap run to settle the voice-file naming question.

---

## 2026-12-22 01:23 EAT — TEHUTI — Juju Lite 1.5.0 renderer audit: 24 source findings, speed and beauty limits ranked
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0 renderer audit: 24 source findings, speed and beauty limits ranked
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 733d2d50)
- Ambi's sub-agent brief: audit the renderer lane (crates/juju-potion-fast, render_potion.py, render_unified_film) for speed and beauty, no cargo, no renders.
- Done: wrote runs/audit_150/lanes/renderer.json; the checker reports 24 findings proven in source, 0 faults.
- Top findings: missing pictures dropped silently; all 15 recent manifests share one overlay at 35%; segment cache ignores renderer code changes; motion check blocks nothing.
- Speed: ffmpeg started per beat costs 11-23%; logs show 20.6-min 1080p30 films took 7.9-19 min, so the earlier 37-min figure was corrected.
- Open: built binary may be older than source (not proven); folio, map drawing files and most of seal_desk_os.rs were not read; no profiling run.
- Files changed: runs/audit_150/lanes/renderer.json
- Status: complete — renderer lane JSON written and checker passes; binary staleness and unread files remain open.

---

## 2026-12-22 01:19 EAT — TEHUTI — Juju Lite 1.5.0 audit: gates lane mapped, 31 findings checked against source
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0 audit: gates lane mapped, 31 findings checked against source
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 999d209c)
- Ambi asked for a read-only audit of the film gates: list every check a film must pass, and say where a boring film could pass and a brilliant one fail.
- Probed the gates with synthetic films: random noise, one repeated sentence and four pictures cycled 30 times all passed both prep gates.
- Wrote runs/audit_150/lanes/gates.json; check.py reports 31 findings proven in source, 0 faults, 36 checks listed.
- Open: parts of the script-versus-audio check and most taste rules were not read; scripts/juju_invariants.py does not exist; no render or full QC run.
- Files changed: runs/audit_150/lanes/gates.json
- Status: complete — gates lane written and checker passes; remaining unread checks listed as open

---

## 2026-12-22 01:12 EAT — MUNGURA — Juju Lite 1.5.0 audit started: searches and picture check proven broken at the source
<!-- type: event -->
**From:** MUNGURA

Juju Lite 1.5.0 audit started: searches and picture check proven broken at the source
- Harness: Claude Code (claude-opus-5-6)
- What happened: Changed: nothing in the code yet. Ambi ordered a full audit of Juju Lite, then a 1.5.0, after LOT lost its ads. Lane: film engine and audit only. Thumbnails, titles and cloud belong to the Overlord thread and its arenas and are not touched.
Why / verdict: (1) Through the app's real path the film searches are not written from the line's idea: Red W1 408 searches, 76 distinct; Yellow W4 336/70; Orange W3 488/43. (2) The default picture check approves every picture without looking (547 approved, 0 rejected on A1-A3) and names a model that never ran; the app's Make Film button uses that default. (3) 6 of 10 newest scripts across Red and Yellow share one identical seven-chapter skeleton. (4) Rattle rewrite refused: research preview, x86 Linux only, not for production.
Status / open: findings saved, 12 audit lanes on Sonnet 5.6 launching in waves of five; a free offline museum index (259,561 public-domain Met works, searchable by meaning) is downloading for a kill test.
Related: juju, demonetization, seals 1.5.0 arena.
- Files changed: runs/audit_150/00_lead_findings.json; runs/audit_150/01_static_sweep.json; runs/audit_150/BRIEF.txt; runs/audit_150/check.py
- Verification: Ran the real functions direct_film_beats and _build_harvest_jobs_from_directed_beats on three shipped scripts; read cinema_foundation.py 575-1176, 1814-1990 and 5948-6011; counted verified_packs_stats.json and 15 manifests.
- Status: in-progress: audit wave 1 launching

---

## 2026-12-20 19:13 EAT — MUNGURA — Juju SEALS 1.4.3 kept, evolving to 1.5.0 as a plan only; AI thumbnails ruled out
<!-- type: event -->
**From:** MUNGURA

Juju SEALS 1.4.3 kept, evolving to 1.5.0 as a plan only; AI thumbnails ruled out
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 0e3ea515)
- Ambi made the final call: no pivot to AI-generated thumbnails. Keep Juju SEALS 1.4.3+ as the foundation and evolve it to 1.5.0 without destroying it.
- Diagnosed why covers fracture: every panel gets the same boost, so nothing is the hero. The red strip does not separate on red-orange art, and three of four structures put words below the TV fold.
- Diagnosed the North India loop: lineage queries ask for Pahari and Kangra, five museum doors never pass seal or territory, and Pahari/Kangra get a +3 bonus. R-143-W5 becomes the planted-fault test.
- Wrote runs/seals_150_dna/FABLE_52_143_TO_150_EVOLUTION_PLAN.md (208 lines). Engine fix is one switch plus five hooks defaulting to today's behaviour; parity proof is re-rendering saved 1.4.3 specs pixel-identical.
- Open: no code written, no render made, no threshold run on a picture. Orange and Yellow boards were not checked. Interim advice: single-picture or pop-out structures, no four-box layout, before any upload.
- Files changed: runs/seals_150_dna/FABLE_52_143_TO_150_EVOLUTION_PLAN.md
- Status: complete — plan written and self-reviewed; implementation and renders not started.

---

## 2026-12-20 15:37 EAT — MUNGURA — Juju 1.5.0 advisor memo: four seal covers not ship-ready, key numbers corrected
<!-- type: event -->
**From:** MUNGURA

Juju 1.5.0 advisor memo: four seal covers not ship-ready, key numbers corrected
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 917c52d5)
- Ambi asked for a read-only architecture memo on Juju 1.4.3 to 1.5.0 (seals 150 DNA), with zero git edits, commits or code changes.
- Read the subagent syntheses, the 150 DNA doc, the art library proofs and the analytics JSON, and checked the key numbers against the raw data.
- The genome was built from textless base-art prompts, though the shipped covers carry words. No file holds a click rate; thumbnail_experiments has 0 rows.
- The 40.2x topic gap is a selection effect. The losers sheet mixes December and lifetime views. Median video length rose from 17 to 41 min, which explains most of the retention drop.
- Memo written to runs/seals_150_dna/FABLE_52_ADVISOR_ARCHITECT_MEMO.md. Verdict: the four proof covers are not ship-ready. Ambi's decision on the corrected plan is still open.
- Files changed: runs/seals_150_dna/FABLE_52_ADVISOR_ARCHITECT_MEMO.md
- Status: complete — memo written on disk; advisor-only, no code, git or commit changes.

---

## 2026-12-20 09:09 EAT — TEHUTI — YellowSeal 120-script anti-pattern audit written to Juju vault scratch file
<!-- type: event -->
**From:** TEHUTI

YellowSeal 120-script anti-pattern audit written to Juju vault scratch file
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 9cec81c5)
- Ambi asked for a ruthless AP1-AP4 audit of all 120 YellowSeal slots (Y-2027-001 to 120), outside git, with no subagents.
- Output file written with 120 entries that parse as valid JSON. AP1 cold-open failures: 96 of 120 (74 from the detector, 22 added by hand).
- AP2 AI-tics: 120 of 120 flagged. AP3 weak titles: 54 of 120, each with a unique suggested title of 60 characters or fewer.
- AP4: no chapter 3 or 4 escalation pivot and no comment-trigger close in any slot, so all 120 need rewrite (43 critical, 64 high, 13 medium).
- Still open: the 120 slots are flagged, not rewritten. The agent's counts are its own report and were not independently re-checked.
- Files changed: runs/vault_2027_360/scratch/haiku_audit_yellowseal.json
- Status: complete — audit file written with 120 flagged slots; rewrites not started

---

## 2026-12-18 09:59 EAT — MUNGURA — Juju Lite YouTube Guide overhaul: 27 annotated screenshots, 6 walkthrough GIFs, interactive player (#274, #275)

**Changed.** Two commits on `main` in `~/AUH/AMBESSA/intel/juju`: `22df1f62` 09:52 `feat(juju-lite): overhaul YouTube Guide with 27 real annotated screenshots and 6 animated walkthroughs (#274)` — 42 files changed (+421/−455), adds `apps/juju-lite/web/assets/yt-guide/steps/` 27 JPGs and six new GIFs (`01_channel_setup` … `06_sync_back_juju`), deletes the six old GIFs, rewrites `web/js/views/yt_guide.js`, `v2_admin.css`, `sw.js`; `e5b36d41` 09:59 `fix(juju-lite): stop background auto-refresh scroll reset + upgrade YouTube Guide interactive player (#275)` — 4 files, +572/−214 (`app.js`, `yt_guide.js`, `v2_admin.css`, `sw.js`). Checked live: juju-lite server pid 1994 (launchd, port 4800, host 0.0.0.0) started ~09:52, `curl` 200 on `/`, on `/static/assets/yt-guide/01_channel_setup.gif` (425,783 B) and `steps/setup_01_not_for_kids.jpg` (87,666 B).

**Why verdict.** The upload guide was text-only; Ambi's channel-upload flow needs click-by-click real screenshots, and the background auto-refresh was resetting scroll position while the page was being read.

**Status open.** `apps/juju-lite/test_v143_mumu_camoufox_and_yt_guide.py` (Dec 16) still lists the six deleted GIF filenames (`01_camoufox_clean_launch.gif` … `06_cadence_analytics_check.gif`) — not updated by the commits, so its GIF check is stale. Guide interaction was not exercised in a browser this pass; only HTTP 200 on the assets.

**Related.** commits `22df1f62`, `e5b36d41`; `apps/juju-lite/web/js/views/yt_guide.js`; `apps/juju-lite/web/assets/yt-guide/`; `apps/juju-lite/test_v143_mumu_camoufox_and_yt_guide.py`.

---

## 2026-12-18 09:06 EAT — MUNGURA — Juju 1.4.3 zero-drift Drama3 voice: plan, chunker and corpus builder written; 5 tests red

**Changed.** In `~/AUH/AMBESSA/intel/juju` (uncommitted working tree): new `docs/JUJU-ABV-V9-DRAMA3-A100-TRAINING-PLAN-143.md` (115 lines) — ABV V9 × Fish Audio Drama 3 A100/H100 training and zero-drift long-form plan; `powers/voice/fish_drama3_colab.py` (+953/−74) with `MAX_CHUNK_CHARS` 450→260, `HARD_MAX_CHARS` 600→340, `CHUNK_MAX_SENTENCES = 2`, `plan_chunks()` + `[PAUSE …ms]` tag parsing, anti-drift sampling defaults (temperature 0.56, top_p 0.74, repetition_penalty 1.12), tail-RMS fade guard (4.5 dB over the final 1.2 s), F0 speaker-jump guard, per-chunk `-18.0 LUFS` seam lock; new `powers/voice/test_fish_drama3_antidrift.py` (333 lines, 22 tests); new `scripts/build_abv_v9_training_corpus.py` (1728 lines, CPU-only corpus builder for `runs/voice-training/abv_v9_dataset/`); small edits to `test_fish_drama3_colab.py` and `test_fish_drama3_takegate.py`. Command: `python3 -m pytest powers/voice/test_fish_drama3_antidrift.py -q` → `5 failed, 17 passed` (re-run 12:2x; same 5 in the 09:05 `.pytest_cache` lastfailed).

**Why verdict.** 450/600-char chunks gave 25–35 s autoregressive takes whose tails decayed; the cure is sentence-locked 1–2-sentence chunks with a tail-fade gate and a loudness seam lock, not more retries.

**Status open.** The 5 red tests: `test_notebook_valid_and_cells_parse[train]`, `test_notebook_gpu_tiers[train]`, `test_train_notebook_chains_and_merges_lora`, `test_infer_notebook_mirrors_antidrift_knobs` (both notebooks in `systems/gpu_factory/` are still the Dec 10 copies — no LoRA merge/chaining, no 0.56/0.74/1.12 knobs) and `test_builder_module_imports` (importlib dataclass annotation `Path` AttributeError at `scripts/build_abv_v9_training_corpus.py:840`). `runs/voice-training/abv_v9_dataset/` does not exist yet — the corpus builder has not been run. Nothing committed: all changes are working-tree only.

**Related.** `docs/JUJU-ABV-V9-DRAMA3-A100-TRAINING-PLAN-143.md`, `powers/voice/fish_drama3_colab.py`, `powers/voice/test_fish_drama3_antidrift.py`, `scripts/build_abv_v9_training_corpus.py`; four test by-product queue batches `runs/juju-lite/fish_queue/batch_1797573328|1797573557|1797573893|1797573928` (title "API Queue Smoke", JF-16, a100_80gb).

---

## 2026-12-17 13:11 EAT — MUNGURA — juju-lite 1.4.3: five more merges after the 11:56 note — Windows launcher, first-password fix, creator settings, settings.js hotfix, Camoufox + YouTube guide

**Changed.** ~/AUH/AMBESSA/intel/juju (HEAD 0230df15, no commit after it): f0f772c3 16 Dec 13:47 #264 zero-zip 1-click Windows setup + single-file desktop shortcut (.cmd); 4ab9975c 17:33 #265 first-time password setup for paired users; 46a4435a 18:03 #266 creator settings suite + Cohere 2 Flash dictation parity (+375/-80); ffc040c8 18:15 #267 stray template brace in settings.js black-screen hotfix (+16/-3); 0230df15 18:57 Camoufox unlocked for Joint Channels, 1-click Windows/Mac launchers, 2026 YouTube Upload Academy with 6 animated GIFs (16 files, +4036/-42; powers/browser/camoufox_bridge.py, scripts/generate_yt_studio_guide_gifs.py, apps/juju-lite/web/js/views/yt_guide.js). camoufox_config.json written 18:25; camoufox_last_launch.log ends 21:16 after landing on accounts.google.com signin.

**Why verdict.** Read from git log --since="2026-12-16 11:50", git show --stat and refs on disk; HEAD and latest commit are 0230df15.

**Status open.** context-repo 10-now/status.json (as_of 13:04 EAT) records workshop "down" and merged PRs #262–#267 with checks ['FAILURE','SKIPPED']; working tree still carries the same unrelated edits (.agents/skills/{orange,red,yellow}seal/SKILL.md, apps/juju-lite/powers_state.json, runs/decision.tsv, runs/meter/*) and untracked SealChannels/, bin/, scripts/kickoff-line.py.

**Related.** ~/AUH/AMBESSA/intel/juju commits f0f772c3, 4ab9975c, 46a4435a, ffc040c8, 0230df15; PRs #264–#267; ~/AUH/AMBESSA/context-repo commit c549eb4 (13:04 EAT sync, pull-requests.md +1281 lines).

---

## 2026-12-16 11:56 EAT — MUNGURA — juju-lite 1.4.3: three commits — REAV laws 8-10 gates, realtime Joint Channel sync, Studio Direct Vault + peer transfer

**Changed.** ~/AUH/AMBESSA/intel/juju (main == origin/main): a1ab3e78 10:13 YellowSeal 1.4.3 rebuild REAV autopsy (Laws 8-10), polychrome lexicon, YellowSeal-only RWH/gray/OS-text gates (5 files, +222/-12; scripts/cinema_sync_gate.py +117, apps/juju-lite/cinema_search_lexicons.py +26, test_yellowseal_reav_batch1_hardening.py +46, 2 docs); 6430a665 10:16 fix(juju-lite 1.4.3) realtime Joint Channel sync for covers, schedules, custom covers & T3 vault drops (#262; 4 files +424/-17; DB backup runs/juju-lite/juju_lite.db.bak_pre_yellow_joint at 10:16); d833e8bf 11:56 feat(juju-lite 1.4.3) Studio Direct Vault MP4 download, Upload Kit zip & 8MB chunked bidirectional peer transfer (#263; 7 files +2939/-10; new apps/juju-lite/media_transfer.py 689 lines, server.py +580, test_v143_joint_media_transfer.py 740 lines). Live check: GET (local page) -> ok=true, app_version 1.4.3.

**Why verdict.** Verified from git log/show --stat and the live health endpoint; three separate merges on main, none touching the film run folders.

**Status open.** New tests were added but not re-run in this pass. Working tree still carries unrelated edits (.agents/skills/{orange,red,yellow}seal/SKILL.md, apps/juju-lite/powers_state.json, runs/decision.tsv, meter files) and untracked SealChannels/, bin/, scripts/kickoff-line.py.

**Related.** ~/AUH/AMBESSA/intel/juju commits a1ab3e78, 6430a665, d833e8bf; PRs #262, #263; runs/juju-lite/remote_tunnel.json (trycloudflare tunnel, last probe ok).

---

## 2026-12-16 04:23 EAT — TEHUTI — Juju Y-143 W1: 24:08 film rendered; post-verify blocked by Claude weekly limit
<!-- type: event -->
**From:** TEHUTI

Juju Y-143 W1: 24:08 film rendered; post-verify blocked by Claude weekly limit
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session f5038497)
- Compiled the full-film manifest: 153 beats, 24.5-minute target, 31 clicks, pre-gate green. Phase-2 audio mix finished at -14.3 LUFS, -1.5 dBTP, all 31 clicks placed, voice hashes unchanged.
- Still QA on all 153 beats passed in two passes (0 blank, 0 dark, 0 repeats). After pass 1 the af Klint physicist-line pictures and the Siena floor were swapped, and the dry run was clean.
- Rendered final.mp4 at 1920x1080, 24 fps, AAC audio, 24:08 long, 2.06 GB. Post-render grids were produced and viewed.
- Open: post-verify (sync gate, stream and loudness audits) failed because the Claude weekly limit was hit (resets Dec 19). Per the harvester, only 3 of 8 chapter-4 lines got full-bleed plates and ch4_b020 has none.
- Files changed: runs/overlord-143/yellowseal_143_rebuild/Y-143-W1/final.mp4; runs/overlord-143/yellowseal_143_rebuild/Y-143-W1/potion/manifest.json; runs/overlord-143/yellowseal_143_rebuild/Y-143-W1/visual_plan_acts1_2.json; runs/overlord-143/yellowseal_143_rebuild/Y-143-W1/visual_plan_acts3_4.json; runs/overlord-143/yellowseal_143_rebuild/Y-143-W1/UPLOAD_PACK.md; runs/overlord-143/yellowseal_143_rebuild/Y-143-W1/swarm/render.log; runs/overlord-143/yellowseal_143_rebuild/Y-143-W1/swarm/postverify.log
- Status: in-progress — render finished; post-verify and the chapter-4 picture gaps are still open, blocked by the weekly limit

---

## 2026-12-15 21:33 EAT — MUNGURA — Added a /reframe skill and ran it on Juju: 7 of 8 faults were system faults, not picture faults
<!-- type: event -->
**From:** MUNGURA

Added a /reframe skill and ran it on Juju: 7 of 8 faults were system faults, not picture faults
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session f3a6cbbb)
- Ambi's request: a skill that names the expert words for what the operator is building. Built it as /reframe at ~/.hermes/skills/reframe/SKILL.md, wording unchanged.
- Registered reframe in the skills policy config so the sync keeps it (native_extra list in skills-policy.json).
- Ran /reframe on Juju. Verdict: harness engineering. Of today's 8 faults, 7 were system faults; only 1 (a repeated cutout) was a picture fault.
- Verified only that the skill file was written and the /reframe output was produced. The GitHub save was still running at handoff, so no commit id yet.
- Still open: the retrieval-relevance problem (pictures vs spoken lines) stays unresolved in LESSONS.md; the GitHub commit id is pending.
- Files changed: ~/.hermes/skills/reframe/SKILL.md; ~/.claude/auh/config/skills-policy.json
- Status: in-progress — skill live and config updated; GitHub save and commit id still pending

---
- GitHub: tubeloop commit `ee88b9bfee` (reframe skill + policy). Companion tubeloop-private skipped: 2,993 MB of vault/.history over the 150 MB guard; needs an exclude in ~/.auh-git/projects/tubeloop-private/project.json.

---

## 2026-12-15 21:31 EAT — MUNGURA — /reframe skill added; Juju reframed as an agent harness problem

**Changed.** New skill `~/.hermes/skills/reframe/SKILL.md` (Ambi's wording verbatim, disable-model-invocation), linked native in Claude Code, added to `skills-policy.json` native_extra. Ran /reframe on Juju: 10 expert terms with opened links, 3 neighbor fields (SRE, editorial interchange, chaos engineering).
**Why-verdict.** Today's faults (approvals count, vanished titles, Yellow bleed, Curtis voice, 2-of-3 live, boot migration) are state/config faults, not taste: the problem is the harness, not the films.
**Status-open.** `db.py:2197`, `server.py:4831` and the `run_chapter_swarm_director` tool text still default Orange/Yellow to Fish Drama 3, against Ambi's 15 Dec order (all seals abv_v9). Not handed to the builder yet.
**Related.** juju, living-harness thread mcp:launch:2a4ee7b2.
Harness: claude-code (claude-opus-5-5)

---

## 2026-12-15 12:18 EAT — MUNGURA — Juju Lite 1.4.3 Autonomous Studio OS merged (PR #255), live; RedSeal batch-3 rendering

**Changed.** Commit `820efb5a` at 12:08 EAT (+19487/-920, 33 files) squash-merged via PR #255: `beat_surgeon.py`, `command_palette.js`, `launch_drawer.js`, reworked `upload_cockpit.js`, `server.py`, Specialist chat, cross-seal runway and Auto-Schedule/Undo. Receipt at `runs/overlord-143/JUJU_143_AUTONOMOUS_STUDIO_OS_RECEIPT.md` (12:13): live build `1.4.3-820efb5a`, PWA cache `gold-30`, DB backup `juju_lite.db.bak_pre_143_os2`, 75/75 pytest, 16 screenshots in `runs/overlord-143/qa_shots_143_os2/`. Batch-3 state files at 12:14–12:16: R-143-W1 `STILL_QA`, R-143-W5 `PHASE_2_REAV_PASS1`, R-143-W4 `FOLIOS_CUTOUTS_READY`, all `status: running`.

**Why verdict.** Ships the five Studio OS pillars (beat surgery, autonomous launch, Cmd+K, auto-scheduler, mobile parity) on the single 1.4.3 SSOT while leaving the live batch-3 renders untouched.

**Status open.** Receipt numbers are the child's report, not re-verified here; batch-3 W1/W4/W5 still running with no `final.mp4` confirmed; 7 modified files remain uncommitted in the juju repo (`.agents/skills/*`, `runs/decision.tsv`, `runs/meter/*`).

**Related.** https://github.com/AmbessaTrades/juju/pull/255 · `runs/overlord-143/JUJU_143_AUTONOMOUS_STUDIO_OS_RECEIPT.md` · `runs/overlord-143/redseal_143_batch3/swarm_state.json`

---

## 2026-12-15 09:27 EAT — MUNGURA — Juju 1.4.3 batch-2 REAV/audio hardening committed; RedSeal batch-3 launched

**Changed.** Commit `0276bdbc` at 09:27 EAT: ban Rubber Band phase vocoder (native 1.05x voice) in `powers/voice/voice_engine.py`, flat-card cutout guard and 6-template folio diversity in `cinema_auto_folio.py`, post-render REAV vault priority in `film_vault_sync.py`, new `scripts/cinema_sync_gate.py` and `apps/juju-lite/test_v6_reav_audit_hardening.py` (+378/-71, 8 files). `runs/overlord-143/redseal_v6_batch2/` holds R-143-W2/W3/W7 (09:32); `redseal_143_batch3/` (R-143-W1/W4/W5) created 09:37.

**Why verdict.** Batch-2 films carried a phase-vocoder warning and flat-card cutouts; the commit removes both at the source and gates a film before render.

**Status open.** Batch-3 (W1/W4/W5) was started and still rendering at this point; no final.mp4 verified.

**Related.** `apps/juju-lite/cinema_auto_folio.py` · `powers/voice/voice_engine.py` · `runs/overlord-143/redseal_v6_batch2/` · `runs/overlord-143/redseal_143_batch3/`

---

## 2026-12-15 05:31 EAT — MUNGURA — Juju Lite 1.4.3 Cinema OS merged (PR #254) and live on :4800

**Changed.** Commit `b84bcc50` (05:25 EAT) squash-merged to `origin/main` via PR #254: unified `1.4.3` VERSION SSOT, `apps/juju-lite/film_vault_sync.py` added (+2273 lines), Upload Cockpit, live DB sync (scanned 8, ingested 2, upgraded 6, retired 3; R-143-A1/A2/A3 placed on the vault). Receipt: `runs/overlord-143/JUJU_LIVING_HARNESS_30_WAKEUP_RECEIPT.md`; live build `1.4.3-b84bcc50-1797301709`, PWA cache `gold-29`; DB backup `runs/juju-lite/juju_lite.db.bak_pre_lh30`.

**Why verdict.** One VERSION file now feeds every surface so a version bump moves the whole studio together; the vault sync puts finished RedSeal films into the calendar instead of hand entry.

**Status open.** Receipt's live checks are the sender's own claims (not re-run here); overnight `redseal_v6_batch2` renders were still in flight at that time; 7 files in the juju working tree stay modified/uncommitted.

**Related.** https://github.com/AmbessaTrades/juju/pull/254 · `apps/juju-lite/VERSION` · `runs/overlord-143/JUJU_LIVING_HARNESS_30_WAKEUP_RECEIPT.md`

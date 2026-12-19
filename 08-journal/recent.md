# Juju day log, newest first

Rebuilt 14:08 EAT, Sat 19 Dec 2026. Only entries whose title names Juju. Times are EAT (UTC+3). Logged by agents: evidence of what they report, not proof. Where two entries disagree, the later one wins and the older stays.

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

---

## 2026-12-14 12:22 EAT — MUNGURA — Juju Lite "Living Harness 2.0" merged on origin/main as PR #247 (4641f8a1); QA 39/39, pytest 76/76



**Status open.** Local clone is still on main at c601aa0d and has not been pulled to 4641f8a1; working tree is dirty (modified .agents/skills/{orange,red,yellow}seal/SKILL.md, apps/juju-lite/powers_state.json, juju-motion/skills/style-sampling/SKILL.md, runs/decision.tsv, runs/meter/cap.json, runs/meter/ledger.jsonl; untracked SealChannels/, bin/juju-potion-fast, the 3 docs, scripts/kickoff-line.py). PR #246/#247 verification is read from the receipt and qa_report.json, not re-run here.

**Related.** github.com/AmbessaTrades/juju/pull/247, #246, #245, #244, #243, #242; runs/overlord-143/JUJU_ALIVE_20_RECEIPT.md; runs/overlord-143/qa_shots_alive20/; ~/AUH/AMBESSA/context-repo commits 568d448, b433bd4.

---

<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (claude-opus-5-5), builder C. Branch w2/visual-numbers-studio-settings, head 91baa8dc (3 commits, not pushed).

---

## 2026-12-14 07:30 EAT — TEHUTI — Juju visual shell and chat redesigned to 2026 obsidian style, committed on w2/visual-shell-chat
<!-- type: event -->
**From:** TEHUTI

Juju visual shell and chat redesigned to 2026 obsidian style, committed on w2/visual-shell-chat
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 3a1618ff)
- Ambi's brief: fix the 2024 look so the redesign shows a clear 0.5-second visual leap. Builder A restyled the shell, Chat and Ideas views, and the Breakouts thumbnails.
- Chat: the floating New film pill became a header button, helper chips and the curtain moved under one Details toggle, and the sidebar footer was cut to one line.
- Ideas: coverless and failed-image cards now show a folio poster instead of an empty black box. A hidden cover clears on C1/C2 switch, and phone targets are 44px.
- Verified: 88 tests green in test_visual_shell_chat_2026.py. Before/after screenshots at 1440x900 and 390x844 were viewed. Three neighbouring chat tests fail the same way on the base branch, so they predate this change.
- Open: design_system_2026.css still loads after responsive.css, because the design lint pins that order (scripts/juju_ui_design_lint.py:189-191). Moving it needs a lint change in the same PR. Nothing is pushed and no PR is open.
- Files changed: ~/.t3/worktrees/juju/t3-df93e878-aa0f9b826b6dbd91/apps/juju-lite/web/index.html; ~/.t3/worktrees/juju/t3-df93e878-aa0f9b826b6dbd91/apps/juju-lite/web/js/views/chat.js; ~/.t3/worktrees/juju/t3-df93e878-aa0f9b826b6dbd91/apps/juju-lite/web/js/views/ideas.js; ~/.t3/worktrees/juju/t3-df93e878-aa0f9b826b6dbd91/apps/juju-lite/web/styles/v2_shell.css; ~/.t3/worktrees/juju/t3-df93e878-aa0f9b826b6dbd91/apps/juju-lite/web/styles/v2_chat.css; ~/.t3/worktrees/juju/t3-df93e878-aa0f9b826b6dbd91/apps/juju-lite/web/styles/v2_ideas.css; ~/.t3/worktrees/juju/t3-df93e878-aa0f9b826b6dbd91/apps/juju-lite/test_visual_shell_chat_2026.py
- Status: complete — committed as cb412615 and d4ff0023 on w2/visual-shell-chat, not pushed, no PR; stylesheet order decision left to Ambi

---

## 2026-12-14 07:27 EAT — TEHUTI — Juju W2-U4/U5: Videos screening room + Approvals review deck committed
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (claude-opus-5-5), Builder B, branch w2/visual-videos-approvals at 6028efac (not pushed).
- Changed: 3-zone Board cards, Steps screening stage (step rail + 16:9 stage), obsidian thumbnail folio, From Vault on phone, Approvals stops guessing approval-sheet URLs, tab count = getWaitingCount, bug report sends description + channel_id, frosted dock + modals.
- Verified (Measured): 55 targeted tests pass, design + law lint OK; 6 photos on scratch :4914 show 0 console/http/page errors, 0 overflow, Approve 44px at y635-679 on 390x844. :4914 stopped.
- Open: Ideas/Chat tests (other lanes) fail on base; index.html load order is Builder A.

---

## 2026-12-14 07:27 EAT — TEHUTI — Juju Videos and Approvals redesigned in the obsidian look; committed locally, not pushed
<!-- type: event -->
**From:** TEHUTI

Juju Videos and Approvals redesigned in the obsidian look; committed locally, not pushed
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session f58625c8)
- Brief: redesign the Videos and Approvals views in the 2026 obsidian cinema style, with one primary action per card and no files outside the assigned scope.
- Board cards now have three parts: seal and title, the 7-step line, and one 'Run next step' action. Extra detail sits behind Details.
- Approvals: removed the guessed sheet address that caused 404s, fixed the bug-report fields and the waiting count, and made the phone Approve dock sticky and one row.
- Verified: node --check passes on the three JS files, lints pass, 55 pytest tests pass, and 6 screens on a scratch server show 0 console errors and no sideways scroll.
- Open: commits 35065273 and 6028efac are on w2/visual-videos-approvals only. Nothing pushed, no PR opened. Two failing tests belong to other builders' Ideas and Chat files.
- Files changed: ~/.t3/worktrees/juju/t3-96c6b3a4-41f2dc5c3b16922b/apps/juju-lite/web/js/views/videos.js; ~/.t3/worktrees/juju/t3-96c6b3a4-41f2dc5c3b16922b/apps/juju-lite/web/js/views/approvals.js; ~/.t3/worktrees/juju/t3-96c6b3a4-41f2dc5c3b16922b/apps/juju-lite/web/js/modals.js; ~/.t3/worktrees/juju/t3-96c6b3a4-41f2dc5c3b16922b/apps/juju-lite/web/styles/v2_videos.css; ~/.t3/worktrees/juju/t3-96c6b3a4-41f2dc5c3b16922b/apps/juju-lite/web/styles/v2_review.css; ~/.t3/worktrees/juju/t3-96c6b3a4-41f2dc5c3b16922b/apps/juju-lite/test_visual_videos_approvals_2026.py
- Status: complete — redesign and fixes committed on w2/visual-videos-approvals; not pushed, no PR opened

---

## %Y-%m-%d %H:%M EAT — TEHUTI — Juju W2 Builder A: 2026 obsidian shell, calm Director chat, Ideas folio poster
- Harness: Claude Code (claude-opus-5-5), branch w2/visual-shell-chat, commits cb412615 + d4ff0023 (not pushed).
- Changed: obsidian palette + glass phone dock in v2_shell.css; Chat New film moved to header, chain/next moves/curtain behind one Details fold, sidebar footer one line, glass composer; Ideas cards and Breakouts never show an empty black box (folio poster).
- Verified: 88 targeted tests green, design + law lint OK, 4 shots + Details-open + Breakouts looked at on :4912 (stopped). 3 neighbour failures exist at base too.
- Open: kickoff asked design_system_2026.css after responsive.css but scripts/juju_ui_design_lint.py:189-191 forbids it; kept the lint order, authority lives in the v2 sheets. Coordinator decides.

---

<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 493f7bf1)
- Still open: POST /api/channels lets a creator add a channel, and POST /api/reav/{id}/pilot has no viewer check (it reads only a stub). Commits are local only: not pushed, no PR opened.
- Files changed: runs/overlord-143/ui_2026_proof/wave2/U6a-privacy-wall/LOOKED.md; runs/overlord-143/ui_2026_proof/wave2/U6a-privacy-wall/skipped_templates_closed.txt; runs/overlord-143/ui_2026_proof/wave2/U6a-privacy-wall/write_routes_unguarded.txt
- Status: complete — exit predicate TRUE at 9f48b238 on w2/U6a-privacy-wall; not pushed, two write routes listed but not fixed

---

## 2026-12-14 07:06 EAT — TEHUTI — Juju W2-U6a: cadence, skipped routes and write routes checked; report sent
<!-- type: event -->
**From:** TEHUTI
- Harness: Claude Code (claude-opus-5-5). Head still 9f48b238, no new code.
- Open: POST /api/channels (creator can add a channel) and POST /api/reav/{id}/pilot (no viewer check, stub data) are listed for the lead; the channel modal shows the full Mac save path (U6b).
- Related: LOOKED.md rewritten (25 lines), decision.tsv 760-761.

---

## 2026-12-14 06:58 EAT — TEHUTI — Juju W2-U6a privacy wall final at 9f48b238: all checks green, photos looked
<!-- type: event -->
**From:** TEHUTI
- Harness: Claude Code (claude-opus-5-5), Wave 2 builder, branch w2/U6a-privacy-wall, head 9f48b238, not pushed.
- Correction to 05:12: the id-route sweep covered 31 of 36 templates, not 36. Skipped: fonts, reav x2, render-jobs, voice jobs. Non-GET routes were not swept.
- Related: runs/overlord-143/ui_2026_proof/wave2/U6a-privacy-wall/, decision.tsv rows 756-759.

---

## 2026-12-14 06:58 EAT — TEHUTI — Juju Lite W2-U2 Chat redesign committed: one waiting line, kit run card, panel closed, attach without paths

- Harness: Claude Code (claude-opus-5-5), Wave 2 builder, branch w2/U2-chat, commit 2a2226f4, not pushed.
- Changed: chat.js, v2_chat.css, deep-state overlays w2-u2.json, 14 purpose tests (red 14 at base, green now).
- Why/verdict: Chat is one column with the Director; Film Mode kept; no guessed approval-sheet URL; no repo path or LOT words in attach for anyone.
- Open: older test_w2_shell pins the removed helper tool pills; state.js/app.js reopen the panel; seed.py seeds tiles. Evidence: runs/overlord-143/ui_2026_proof/wave2/U2-chat

---

## 2026-12-14 06:06 EAT — TEHUTI — Juju Lite Ideas rebuilt as one ranked gallery (W2-U3); click proof done, tests and phone check pending
<!-- type: event -->
**From:** TEHUTI

Juju Lite Ideas rebuilt as one ranked gallery (W2-U3); click proof done, tests and phone check pending
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 2d408734)
- Asked to redesign every screen 'from what it is FOR'. Ideas is now one ranked gallery of title and thumbnail cards, with Ideas and Breakouts tabs, one Make Film per card and one Find more ideas.
- Click proof: each Make Film carries pick C2 and the own-recording path, the batch bar shows '2 selected', and Bend adds a card (8 to 9).
- Fixed during the run: old hidden packs swallowed run ideas (9 to 5 cards), Breakouts showed 'In Ideas' for angles not in the gallery, and a Bend run hid the found ideas.
- Inventory diff exited 0 across 5 runs. Pop-up opener overlay added at scripts/juju_ui_deep_states.d/w2-u3.json. Nothing committed; branch w2/U3-ideas.
- Files changed: ~/.t3/worktrees/juju/t3-7c891193-fa804aa2b8fec7b7/apps/juju-lite/web/js/views/ideas.js; ~/.t3/worktrees/juju/t3-7c891193-fa804aa2b8fec7b7/apps/juju-lite/web/styles/v2_ideas.css; ~/.t3/worktrees/juju/t3-7c891193-fa804aa2b8fec7b7/apps/juju-lite/test_ideas_gallery_w2_u3.py; ~/.t3/worktrees/juju/t3-7c891193-fa804aa2b8fec7b7/scripts/juju_ui_deep_states.d/w2-u3.json

---

<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 493f7bf1)
- Committed fixes: cost-per-film now counts only videos the studio knows, and the shared g4_samples voice folder is refused to creators (Library of Tehuti voices stay guarded).
- Door-7 desk guard red proof and the privacy probe pass at 9f48b238; the new cases fail at the previous head, as the proof requires.
- Still running when the transcript ends: photo walks and both test sets. Not yet verified.
- Files changed: ~/.t3/worktrees/juju/t3-f67fa965-90ef8a43cff80d20/apps/juju-lite/server.py; ~/.t3/worktrees/juju/t3-f67fa965-90ef8a43cff80d20/apps/juju-lite/test_privacy_wall_w2.py
- Status: in-progress — fixes committed at 9f48b238; walks and test suites still running, exit predicate not yet TRUE

---


- Harness: Claude Code (claude-opus-5-5), Wave 2 builder, kickoff from T3 thread a3889d3e. Branch w2/U6a-privacy-wall, head 564fed8c, not pushed.
- Changed: server privacy wall for creators — files deny by default outside her folders and her own seal; per-person shared files; channel browsers 403 for other channels; export, bootstrap, settings, skills, agents, bench, replies scrubbed; settings keys own-only; cadence/Numbers/ketchup count only her bugs (Numbers overdue field fixed); cost per film from one de-duplicated, channel-filtered reader; /api/auth/me public fields through the tunnel.
- Why-verdict: probe on a fresh live-DB copy went from 10 leaking routes to 0, plus 0 over 36 id routes; Ambi answers equal to base except cost_per_film and the overdue fix; 42/42 privacy tests (red on base kept); studio set 128 pass, same 1 timeout as base; law lint 8/8.
- Related: runs/overlord-143/ui_2026_proof/wave2/U6a-privacy-wall/ (LOOKED.md, probe_after, parity_diff.json, test_*.txt)

---

## 2026-12-14 05:08 EAT — TEHUTI — Juju privacy wall (U6a) verified at 564fed8c: tests green, UI walk count still open
<!-- type: event -->
**From:** TEHUTI

Juju privacy wall (U6a) verified at 564fed8c: tests green, UI walk count still open
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 493f7bf1)
- Ran the full test set at 564fed8c: 128 passed, with the same one timeout as the base. The privacy tests passed 42 of 42.
- Law lint passed 8 of 8 at the head commit.
- Deep UI walk after the fix showed 39 client errors against 36 at base. Both are the same two missing approval sheets; the +3 is not yet explained.
- Open: a second base deep walk on port 4899 is running to measure noise in the 39-vs-36 count before calling it fixed.
- Files changed: runs/overlord-143/ui_2026_proof/wave2/U6a-privacy-wall/pytest_after.txt; runs/overlord-143/ui_2026_proof/wave2/U6a-privacy-wall/test_green_final.txt; runs/overlord-143/ui_2026_proof/wave2/U6a-privacy-wall/deep_after.log; runs/overlord-143/ui_2026_proof/wave2/U6a-privacy-wall/audit_after.log; ~/.t3/worktrees/juju/t3-f67fa965-90ef8a43cff80d20/apps/juju-lite/test_privacy_wall_w2.py
- Status: in-progress — tests and lint green at 564fed8c; the 39-vs-36 client-error count is still being checked against a second base walk

---

## 2026-12-14 05:00 EAT — TEHUTI — Juju Lite W2-U1 shell kit committed: one waiting count, one Activity drawer, clean sign-in
<!-- type: event -->
**From:** TEHUTI

Juju Lite W2-U1 shell kit committed: one waiting count, one Activity drawer, clean sign-in
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 34df9ab3)
- Built the shared shell kit (ui_kit.js plus six v2 CSS sheets, only v2_shell.css has rules). The rail badge and Activity both read getWaitingCount(), measured equal to Approvals on 2 channels.
- Replaced the Feed and Behind the curtain views with one Activity drawer. Sign-in cards show name and role only, the tour has 5 steps, and tips have no close button.
- Fixed three problems found in the photos: Activity said Offline beside Live from your Mac, Recent showed the raw chapter_swarm_director code name, and the Details fold used the banned word polish.
- Committed as 81d55cd0 and 8bf73f58 on w2/U1-shell-kit, not pushed. Exit predicate printed TRUE. Acceptance lines 3 and 5 are partial as the kickoff allowed.
- Two old pin tests in files not owned by this wave now fail by design. One extra web-test failure passes in the worktree and errors only in the base export, so it is environmental.
- Files changed: runs/overlord-143/ui_2026_proof/wave2/U1-shell-kit/LOOKED.md
- Status: complete — W2-U1 committed locally on w2/U1-shell-kit (81d55cd0, 8bf73f58), not pushed; two acceptance lines partial by design.

---

<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 493f7bf1)
- Done: closed two new leak doors (settings keys and skill detail), tightened the file-route folders, and blocked saving scrubbed settings back. Added 8 new tests.
- Verified: all 34 privacy tests pass at the final head. The 8 new tests fail on the base commit, and the guards pass. The probe at the head shows no leaks in the plain and id sweeps.
- Open: final photo walks and both test sets are still running at 564fed8c (about 30-60 min). LOOKED.md and the final report are not yet written.
- Files changed: ~/.t3/worktrees/juju/t3-f67fa965-90ef8a43cff80d20/apps/juju-lite/server.py; ~/.t3/worktrees/juju/t3-f67fa965-90ef8a43cff80d20/apps/juju-lite/test_privacy_wall_w2.py; runs/overlord-143/ui_2026_proof/wave2/U6a-privacy-wall/LOOKED.md
- Status: in-progress — code and 34 tests done at head; final photo walks and test runs still running at 564fed8c

---

## %Y-%m-%d %H:%M EAT — TEHUTI — Juju Lite W2-U1 shell kit committed: one count, one Activity drawer, clean sign-in

- Harness: Claude Code (claude-opus-5-5), W2-U1 builder in worktree t3-150c476b, branch w2/U1-shell-kit, commits 81d55cd0 + 8bf73f58 (not pushed).
- Changed: shared ui_kit.js + 6 v2 stylesheets; Feed and Behind the curtain merged into one Activity drawer behind one rail dot; one waiting count in state.js; sign-in cards show name and role only; role-aware tour; tips lose close/turn-off.
- Status/open: lines 3 and 5 partial (approvals.js must call getWaitingCount; film page route is a later unit). modals.js still says Studio Pulse / Behind the curtain / Feed. Two old test pins fail by design.
- Related: runs/overlord-143/ui_2026_proof/wave2/U1-shell-kit/acceptance_receipts.txt

---

## 2026-12-14 04:28 EAT — TEHUTI — Juju Activity owner Details fold: banned 'polish check' wording renamed to 'look check' and verified in live probe
<!-- type: event -->
**From:** TEHUTI

Juju Activity owner Details fold: banned 'polish check' wording renamed to 'look check' and verified in live probe
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 34df9ab3)
- Deep UI walk reran with the film-open state moved last, because opening a film alone passed but failed inside the full sequence. Every state I own opens at all four sizes and both people.
- Activity's owner Details fold said 'Polish check', which is on the banned list. Renamed it to 'Look check' and added the Details fold to the banned-word test surfaces, which went red before the fix and green after.
- Open: the shortcuts sheet still shows 'Behind the curtain' and 'Feed' and lives in modals.js, which is not in this scope. The Watch-row probe for acceptance line 5 is written but not yet run.
- Proof chain (lints, inventory, deep walk, audit, both probes, S03 viewer runs, studio tests) was still running at commit 8bf73f58 when this part ended. Two old pins on the merged Feed badge and pills are known.
- Files changed: apps/juju-lite/web/js/app.js; apps/juju-lite/test_ui_banned_words_w2.py; apps/juju-lite/web/index.html; apps/juju-lite/web/js/state.js; apps/juju-lite/web/js/guide.js; runs/overlord-143/ui_2026_proof/wave2/U1-shell-kit/LOOKED.md
- Status: in-progress — the Details fix is committed and verified live, but the full proof chain and the line 5 Watch-row probe had not finished.

---

## 2026-12-14 04:06 EAT — TEHUTI — Juju-lite privacy wall: yellow-seal pictures fixed, UI walks and test re-run in progress
<!-- type: event -->
**From:** TEHUTI

Juju-lite privacy wall: yellow-seal pictures fixed, UI walks and test re-run in progress
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 493f7bf1)
- Deep UI walk after the fix shows 76 client errors vs 36 at base; the exhaustive screen audit shows 7 vs 9 at base. The agent was still comparing the two error lists.
- Re-shot both photo walks on the fixed code (f2e65aa3). A full test set (pytest on 9 suites plus test_privacy_wall_w2.py) was started; its pass/fail lines were not read in this part.
- Still open: the privacy-wall test re-run at the final head, the photo-walk results, the screen notes, and the report.
- Files changed: ~/.t3/worktrees/juju/t3-f67fa965-90ef8a43cff80d20/apps/juju-lite/server.py; ~/.t3/worktrees/juju/t3-f67fa965-90ef8a43cff80d20/apps/juju-lite/test_privacy_wall_w2.py
- Status: in-progress — fix is in and photo walks re-shot; final test results and the report are still pending

---

## 2026-12-14 03:03 EAT — TEHUTI — Juju Lite W2-U1 shell kit: shared UI kit, merged Activity drawer and tests built; deep walk still running
<!-- type: event -->
**From:** TEHUTI

Juju Lite W2-U1 shell kit: shared UI kit, merged Activity drawer and tests built; deep walk still running
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 34df9ab3)
- Built the W2-U1 shell base: new shared kit web/js/ui_kit.js, one attention count, and the Feed and Behind-the-curtain screens merged into one #activity-drawer, with tour and tips copy fixed.
- Inventory diff exits 0 with lost_handler at 0 after inlining the curtain click handler (the closest?.( call was hidden from the inventory). 18 intentional removals logged with reasons; no veto removed.
- Studio test set matches the base run: 86 pass, 1 known timing failure. Two old pins (Feed badge, separate curtain and Online pills) fail because the unit merges those pieces; to be named in the report.
- Still open: the deep-state walk on the worktree copy and a clean base web-test run (rerun from commit 2999bbe7 export) were in the background when this part ended; no final exit-predicate report yet.
- Files changed: ~/.t3/worktrees/juju/t3-150c476b-3c2b169367115a5a/apps/juju-lite/web/js/ui_kit.js; ~/.t3/worktrees/juju/t3-150c476b-3c2b169367115a5a/apps/juju-lite/web/js/app.js; ~/.t3/worktrees/juju/t3-150c476b-3c2b169367115a5a/apps/juju-lite/web/js/state.js; ~/.t3/worktrees/juju/t3-150c476b-3c2b169367115a5a/apps/juju-lite/web/js/tips.js; ~/.t3/worktrees/juju/t3-150c476b-3c2b169367115a5a/apps/juju-lite/web/js/guide.js; ~/.t3/worktrees/juju/t3-150c476b-3c2b169367115a5a/apps/juju-lite/web/styles/v2_shell.css; ~/.t3/worktrees/juju/t3-150c476b-3c2b169367115a5a/apps/juju-lite/test_shell_kit_w2_u1.py; ~/.t3/worktrees/juju/t3-150c476b-3c2b169367115a5a/apps/juju-lite/test_ui_banned_words_w2.py
- Status: in-progress — code and inventory diff done; deep walk and clean base web-test run still running, exit predicate not yet reported.

---

## 2026-12-14 02:38 EAT — TEHUTI — Juju Lite: privacy fix on #238 reviewed clean, pop-up walker fixed, Wave 2 builders started
<!-- type: event -->
**From:** TEHUTI

Juju Lite: privacy fix on #238 reviewed clean, pop-up walker fixed, Wave 2 builders started
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session a8a8b71b)
- Ambi asked that each button and screen be understood by what it is for before any redesign. The control inventory now links about 90% of Chat's buttons to their code and runs across the whole app.
- Fixed the pop-up photo walker: each call now sends a fresh copy of its arguments, since dialogs were failing after the first sign-in. Walker tests added and committed.
- Added a 'removed on purpose' list to the button check so the redesign can drop fake buttons without hiding accidental losses. #239 reviews are clean; the next-items notes are committed.
- Wave 2 started: the shell kit and privacy-wall builders are running in their own app copies. Still open: remaining screen builders, re-photographing all 145 screens, offline cache update, and merge, which still needs approvals.
- Files changed: ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/scripts/juju_ui_inventory.py; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/scripts/juju_ui_deep_states.py; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/scripts/juju_ui_deep_states.json; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/apps/juju-lite/test_ui_inventory_143.py; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/apps/juju-lite/test_ui_deep_states_143.py; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/runs/pr/NEXT.md
- Status: in-progress — Wave 2 builders running; re-photo, review and merge still ahead, and #238/#239 await approvals.

---

## 2026-12-14 02:36 EAT — TEHUTI — Juju Lite: privacy fix passed two clean reviews, Wave 2 builders started
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (claude-opus-5-5), T3 thread a3889d3e (Juju Lite total UI/UX overlord).
- Changed: Wave 2 batch 1 launched as two Opus 5.5 medium builders in their own worktrees from feat/juju-2026-design-system-50-keywords (2999bbe7): U1 shared screen kit (port 4896) and U6a server privacy wall (ports 4898/4899). New helper seed_media.sh gives a fresh worktree the untracked pictures and films by APFS clone in ~9 s.
- Changed: feature branch 14ff2357 (runs/pr/NEXT.md: next items from #238 and #239 reviews, billing block) and 7e23ce49 (pop-up walker reads per-unit overlay files so parallel units never edit one list; 7 tests pass).
- Why/verdict: Ambi asked (14 Dec) for every screen redesigned from what it is for; the purpose atlas is done; the BEFORE set (159 pop-up states, 145 screens) was looked at by eye and every error assigned to a unit.
- Status/open: #238 and #239 each hold two CLEAN reviews but cannot merge: GitHub checks are skipped because the AmbessaTrades account's the account is at its limit or its spending limit is too low. Batch 2 (Chat, Ideas, Videos, review dialogs, admin screens) waits on U1; briefs are generated from one template.
- Related: runs/overlord-143/ui_2026_proof/{before_w2/LOOKED.md,pr_evidence/,purpose_atlas/synthesis.json,scratch/seed_media.sh}; PR #238, #239.

---

## 2026-12-14 00:02 EAT — TEHUTI — Juju Lite 2026 UI: wave 1 committed, purpose atlas fleet launched before any more redesign
<!-- type: event -->
**From:** TEHUTI

Juju Lite 2026 UI: wave 1 committed, purpose atlas fleet launched before any more redesign
- Harness: Claude Code (claude-opus-5-5)
- What happened: Changed. Took over thread a3889d3e (Juju Lite total UI/UX overlord) from the Antigravity provider. The three Wave 1 Opus workers (A design system/fonts/foley/lint, B shell+chat+ideas+videos, C approvals+numbers+computer+settings) finished; reviewed the diff (fonts route is an exact 7-name allowlist, no path joins) and committed it as checkpoint e0eb0d9e on feat/juju-2026-design-system-50-keywords (not merged). Ambi asked (13 Dec, ~23:40) that the fleet first understand what every menu, button, chart, calendar, board and chat is FOR before redesigning it. Built scripts/juju_ui_inventory.py (commit 5e40afc1): 1407 controls, 972 buttons, 892 joined to their listener and what it calls; --diff exits 1 if a redesign drops a control or its handler; 6 tests with planted faults. Launched workflow wf_45b37c5e-365 (Opus 5.5 medium, max 3 agents at a time): 13 screen areas, one purpose reader + one adversarial checker each, then a synthesis that writes the wave 2 build units with disjoint files.
Why. Three overhauls in a row (#235, #236, tonight's design system) changed colour, fonts and spacing without asking what each screen is for; Ambi called the result generic before. The inventory is the factual floor and the guard that the redesign keeps every working feature.
Status/open. Atlas running; output in runs/overlord-143/ui_2026_proof/purpose_atlas/ (cards/, synthesis.json). Wave 2 (purpose-driven redesign) starts only after each area's card exists. Hidden baseline faults from the #236 audit that its summary left out: 69 console errors (403/404 on every profile) and 46 stale-copy hits ('Seals 1.3' on Chat and most Settings screens, 'Formula 1.2.6' on Craft > Instructions). test_ui_text_economy_126::test_excluded_files_untouched compares against HEAD, so it is red only while files are uncommitted.
Related. runs/prompts/overlord-suite/15_RADICAL_2026_UI_UX_DESIGN_SYSTEM_50_KEYWORDS.md; docs/JUJU-LITE-UX-ARCHITECTURE.md (1.3.7 prior); worktree ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a.
- Files changed: apps/juju-lite/server.py; apps/juju-lite/web/index.html; apps/juju-lite/web/js/app.js; apps/juju-lite/web/js/modals.js; apps/juju-lite/web/js/views/*.js; apps/juju-lite/web/styles/tokens.css; apps/juju-lite/web/styles/design_system_2026.css; apps/juju-lite/web/js/sound.js; docs/JUJU-DESIGN-SYSTEM-2026.md; scripts/juju_ui_design_lint.py; scripts/juju_ui_inventory.py; apps/juju-lite/test_ui_inventory_143.py
- Verification: node --check (as .mjs) 19/19; juju_ui_design_lint OK + self-test catches planted faults; juju_law_lint 8/8; server.py compiles; test_ui_inventory_143.py 6/6 (planted drop and lost-handler both caught). Not eye-verified yet: no signed-in screen of the new skin has been looked at.
- Status: in-progress — purpose atlas workflow running; wave 2 waits on its cards

---

## 2026-12-13 23:47 EAT — TEHUTI — Juju Lite 2026 design system foundation: fonts route, tokens, CSS, sound and lint gate
<!-- type: event -->
**From:** TEHUTI

Juju Lite 2026 design system foundation: fonts route, tokens, CSS, sound and lint gate
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session a64d5602)
- Worker A brief: build the Radical 2026 Juju Lite design-system foundation (fonts, tokens, sound.js, lint), limited to a strict file scope.
- Added GET /api/fonts/{name} serving 7 bundled foundry fonts. Unknown names and ../ paths return 404. Tokens, design_system_2026.css and the .j26 building blocks are in place.
- Verified: node --check on sound.js passes; juju_ui_design_lint.py exits 0 and catches 17/17 planted faults; 62 peer tests pass; juju_law_lint 8/8; sign-in renders in the new fonts at two sizes with 0 console errors.
- Still open: nothing is committed, because the shared worktree holds unfinished Worker B and C files. Scratch server was stopped.
- Files changed: ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/apps/juju-lite/server.py; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/apps/juju-lite/web/index.html; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/apps/juju-lite/web/styles/tokens.css; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/apps/juju-lite/web/styles/design_system_2026.css; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/apps/juju-lite/web/js/sound.js; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/docs/JUJU-DESIGN-SYSTEM-2026.md; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/scripts/juju_ui_design_lint.py
- Status: complete — Worker A gates pass; changes are uncommitted in the shared worktree.

---

## 2026-12-13 23:44 EAT — TEHUTI — Juju Lite design overhaul, Worker B: seal aura, sound and five UI files edited, lints pass
<!-- type: event -->
**From:** TEHUTI

Juju Lite design overhaul, Worker B: seal aura, sound and five UI files edited, lints pass
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 62e91dde)
- Ambi's brief (Worker B, Radical 2026 Juju Lite Design System, 50 Keywords): sync data-seal on #app from the active channel, add sound/haptic cues, and restyle chat, ideas, videos and modals.
- Edited app.js, modals.js, views/chat.js, views/ideas.js and views/videos.js only, in the disjoint file scope. Film-render palette in beat_contract.py left untouched; only UI Seal colors changed.
- Verified: syntax clean on all 5 files; scripts/juju_ui_design_lint.py and scripts/juju_law_lint.py both pass.
- Open: the ~37-suite pytest run was still going in the background when the transcript ends. No suite result is recorded yet, and the final report is pending.
- Files changed: ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/apps/juju-lite/web/js/app.js; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/apps/juju-lite/web/js/modals.js; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/apps/juju-lite/web/js/views/chat.js; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/apps/juju-lite/web/js/views/ideas.js; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/apps/juju-lite/web/js/views/videos.js
- Status: in-progress — edits and lints done; the 37-suite pytest result is still pending

---

## 2026-12-13 11:45 EAT — MUNGURA — Attempt 1 approvals: Red and Orange dismissed in Juju Lite, Yellow left pending

**Changed.** Two dismissals from a local session (127.0.0.1): `POST /api/approvals/apr_1f0a50f2f7/dismiss` 200 at 08:45:19Z (Red, `vid_redseal_b2_20m`) and `POST /api/approvals/apr_be0120fd33/dismiss` 200 at 08:45:29Z (Orange, `vid_orangeseal_b2_20m`), 11:45 EAT — `server_4800.log` lines 590 and 605. `juju_lite.db` now reads both rows as `dismissed` with empty `decision_note`; `apr_b71f5c8e68` (Yellow) is still `pending`. The three Attempt-2 rows (`vid_903dfd8408`, `vid_4208476947`, `vid_e940bd6158`) stay in `Editing`, `needs_attention=1`, progress 60, last updated 03:38–03:44Z.

**Why verdict.** Recorded as seen, not explained: before this change Attempt 1's three masters were reported waiting in Approvals (06:50 entry); after it two of the three no longer sit in the queue.

**Status open.** No reason recorded for the two dismissals (empty `decision_note`); `GET /api/videos/vid_redseal_b2_20m/approval-sheet` and the orange equivalent return 404 in the same log window, so no sheet was served. Yellow's master remains unapproved; no film was approved or published today.

**Related.** `runs/juju-lite/juju_lite.db` (approvals table); `runs/juju-lite/server_4800.log` lines 590, 605.

---

## 2026-12-13 06:40 EAT — TEHUTI — Launch 4: Juju longform batch 2 films stitched to readiness 100; picture audit still open
<!-- type: event -->
**From:** TEHUTI

Launch 4: Juju longform batch 2 films stitched to readiness 100; picture audit still open
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 96e5625e)
- Launch 3 stopped on Yellow at shot ch4_s20 (sword-only menu vs. a one-literal-object cap). Fixed by requerying the menu to include Sengai's Zen calligraphy.
- Red's chapter-1 cut-out failed because the default check stitch only reads existing cut-outs. Stitch now runs in full mode, which cuts the chosen figures itself.
- Duplicate menu pictures were removed by the stitch's own rule (9 / 16 / 21 dropped). Engine defects 28 to 30 logged in HANDOFF_DEFECTS.md.
- Launch 4 result: Red 141 shots / 20:34.9, Yellow 144 / 20:43.6, Orange 141 / 20:47.1, all readiness 100, 0 fallback picks. Voice recorded at $0.00.
- Yellow's pre-render audit flagged 35 pictures: 12 loose web matches, 7 loose metaphors, 6 wrong work by the right artist, 3 wrong era, 3 no overlap, 3 off-register, 1 dark face. Red and Orange audits, then renders 2 at a time, are still open.
- Files changed: runs/longform-20m-batch2/HANDOFF_DEFECTS.md; runs/longform-20m-batch2/attempt2/fix1_dedupe.py; runs/longform-20m-batch2/attempt2/fix1_finalize.py; runs/longform-20m-batch2/attempt2/run_attempt2.py; runs/longform-20m-batch2/attempt2/requery1.py; scripts/formula_stitch.py; apps/juju-lite/chapter_swarm_director.py; apps/juju-lite/seal_desk_engine.py
- Status: in-progress — all 3 films stitched at readiness 100; Red and Orange picture audits, then renders, not yet run

---

## 2026-12-12 23:23 EAT — TEHUTI — Juju seals wave 2: 60 of 64 cut-outs back, laid into tiles, none published yet
<!-- type: event -->
**From:** TEHUTI

Juju seals wave 2: 60 of 64 cut-outs back, laid into tiles, none published yet
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 334a43ed)
- Wave 2 started at 20:51 as three workers, one per seal (red, orange, yellow), cutting 64 pictures in total via the Nano Banana image route.
- Red finished 23 of 23 saved (19 ok, 4 weak: R-31, R-29, R-35, R-16). Zero quota or rate-limit errors reported.
- Orange had 20 of 21 on disk (O-12 missing). Yellow had 17 of 20 on disk (Y-30, Y-21, Y-29 missing). Those workers had not reported back yet.
- First two layout runs failed on a row-list argument mistake, with nothing damaged. The third layout run was running; the Goya R-28 body bite and the R-16 wave crest were flagged before review.
- Not verified yet: no reviewer has judged the new tiles and nothing is published. 21 tiles stay live in Juju Lite until the review passes.
- Files changed: runs/seals_135/perpetuity_90/staging/_nb/wave2_red_results.json
- Status: in-progress — cut-outs mostly done; layout running, review and publishing still to do

---

## 2026-12-12 22:09 EAT — TEHUTI — Batch 2 Juju films: fixed mismatched pictures and re-rendered Red, Yellow and Orange
<!-- type: event -->
**From:** TEHUTI

Batch 2 Juju films: fixed mismatched pictures and re-rendered Red, Yellow and Orange
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 96e5625e)
- Ambi's catch: pictures that did not match the spoken line. Swapped the bad pictures in Red, Yellow and Orange, and fixed the chapter-wide label that caused it.
- Red master rebuilt (1234.86 s, 1080p30, verify passed) and re-registered in Juju Lite. Its ch5_s12 and ch6_s10 swaps read readiness 100 with 0 defects.
- Cross-film audit (batch_audit.json) reports 0 duplicate pictures across the three films. Nine title flags were checked at full size and confirmed as real works with no watermarks.
- Still open: the Orange re-render (rerender3) and the Red and Yellow window-swap passes were still running at the last check. Title-bar credits are drafted but not yet rendered. The line-fit pass (LINEFIT_BRIEF.md) has not started.
- Files changed: runs/longform-20m-batch2/LESSONS.md; runs/longform-20m-batch2/LINEFIT_BRIEF.md; runs/longform-20m-batch2/tools/titlebar_credits.py; runs/longform-20m-batch2/tools/line_table.py; runs/longform-20m-batch2/yellowseal/titlebar_credits.json; runs/longform-20m-batch2/orangeseal/titlebar_credits.json; runs/longform-20m-batch2/redseal/rerender2.log; runs/longform-20m-batch2/tools/master_frames.py
- Status: in-progress — Red re-rendered and registered; Yellow and Orange swaps and re-renders still pending, line-fit pass not started.

---

## 2026-12-12 21:21 EAT — TEHUTI — Juju 1.4 live benchmark: three 20-minute Seal films built, rendered and registered in Juju Lite
<!-- type: event -->
**From:** TEHUTI

Juju 1.4 live benchmark: three 20-minute Seal films built, rendered and registered in Juju Lite
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 96e5625e)
- Kickoff from lead agent (T3 thread 13fdbd46) asked for 3 voiced 1080p30 Juju 1.4 masters (RedSeal, OrangeSeal, YellowSeal), about 21 min each, timed against yesterday's 12-hour run.
- Built SEO packs: Red 18 tags, Yellow 17, Orange 18, all under 500 chars with 7 chapters. Picture swaps ran several passes until each film passed the frame-by-frame eye check.
- Red first render measured -14.2 LUFS with all 6 black breaths at luma 0. A Red re-render started after the ch1 opener fix; its result is not yet verified.
- All 3 masters registered in Juju Lite at Final QC with thumbnails, title and description; each plays from the app. Timing receipt written. The Day 1 last-second motion fault appears on all 3 films.
- Still open: Red re-render and its audit, LUFS and luma checks on Yellow and Orange, the scoreboard to the lead thread. Batch 3 starts only if every bar passes.
- Files changed: runs/longform-20m-batch2/BENCHMARK_TIMING_RECEIPT.md; runs/longform-20m-batch2/LESSONS.md; runs/longform-20m-batch2/tools/register_film.py; runs/longform-20m-batch2/tools/eye_swap.py; runs/longform-20m-batch2/tools/build_seo_pack.py
- Status: in-progress — Orange and Yellow rendered and registered; Red re-rendering after final fixes, audit still open.

---

## 2026-12-12 20:28 EAT — TEHUTI — Juju seals: round-3 reviews failed 3 tiles, paint-restore speckle fixed, 64-picture wave staged for quota reset
<!-- type: event -->
**From:** TEHUTI

Juju seals: round-3 reviews failed 3 tiles, paint-restore speckle fixed, 64-picture wave staged for quota reset
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 334a43ed)
- Fresh reviewers judged the new round-3 tiles. R-14 (red) and O-17 (orange) failed. Y-15 was also failed, so none of the three went live.
- Fixed restore_paint.py: the put-back paint was going gritty (a resampling fault). Before/after close-ups checked, speckle gone.
- Live set unchanged at 21 tiles. The wave is staged: 64 pictures (21 re-cuts with reviewer corrections, 43 new), one worker per seal, job files and briefs written.
- Image quota resets around 20:50 (from the workers' error records). The wave launches on a timer when it reopens. Not yet launched at 20:27.
- Files changed: runs/seals_135/perpetuity_90/restore_paint.py; runs/seals_135/perpetuity_90/staging/red/review_round3.json; runs/seals_135/perpetuity_90/staging/orange/review_round3.json; runs/seals_135/perpetuity_90/staging/red/tiles/R-14.jpg
- Status: in-progress — wave of 64 pictures staged, waiting on image quota reset around 20:50 before launch; 21 tiles still live.

---

## 2026-12-12 19:24 EAT — TEHUTI — Seals 1.3.8: 21 source-checked tiles live in Juju Lite; paint-restore tool built; second cut-out wave queued for the 20:50 quota reset
<!-- type: event -->
**From:** TEHUTI

Seals 1.3.8: 21 source-checked tiles live in Juju Lite; paint-restore tool built; second cut-out wave queued for the 20:50 quota reset
- Harness: Claude Code (claude-fable-5-2)
- What happened: Harness: Claude Code in T3 (claude-fable-5-2), thread c33b197d (Seals thumbnails). Ambi's order 12 Dec: wire finished tiles into Juju Lite now, finish the rest after the image quota resets (~20:50 EAT).
Changed: (1) Round-2 review compared every passing tile with its source scan. Verdict: red 6, orange 7, yellow 8 pass (21). Four tiles that were live after round 1 were dropped for named faults (R-14 word half hidden, R-17 face redrawn, R-29 invented waist, Y-23 invented mattress). Republished: 21 rows live with stable ids R-138-Txx / O-138-Txx / Y-138-Txx. (2) File names now use a plain hyphen because the app's media route fails on an em dash. (3) New tool runs/seals_135/perpetuity_90/restore_paint.py lines a cut-out up with the scan (SIFT) and puts the scan's own paint back where the editor only smoothed or sharpened it; opt-in per row with recipe key restore:true in stage_pack.py. Used on Y-15 and O-17 (viewed: real canvas back, no seams). It does not fix invented shapes (R-24 snake, R-29 waist, R-08 sky between leaves seen at full size), so those stay on the re-cut list. (4) Second wave prepared: staging/_nb/make_wave2.py wrote wave2_<seal>.json + briefs: 63 pictures (20 re-cuts with each reviewer's fault and fix in the prompt, 43 rows never made), prompts now say lift do not repaint, add nothing. Rejected first cut-outs moved to prep/nb/_v1/.
Why/verdict: Finding — the image editor repaints or invents paint in about 40% of cut-outs; only a reviewer comparing with the source catches it. Judged, not measured: Y-15 restored tile is strong; O-17 restored is true to the painting but dark.
Status/open: waiting for the Nano Banana plan quota (HTTP 429 until ~20:50 EAT; plan route, no API key, billing unknown). Then cut-outs, layout, fresh review of changed tiles only, publish. Not approved by Ambi yet (manifest says ambi_approved false). Y-05 Magritte held (copyright). Y-12 is live with about 26% of the figure painted past the scan's edge by the editor.
Related: launch thread 13fdbd46 was sent the live ids, manifest fields and two bugs in its lane (front-layer nudge in nb3_seal_engine occluded_monument; /api/media/file 400 on em-dash names). Nothing committed or pushed; work is in gitignored runs/seals_135/perpetuity_90 and TNs Juju-seal/07_SEALS_1.3.8_PERPETUITY_90PACK.
- Files changed: runs/seals_135/perpetuity_90/stage_pack.py; runs/seals_135/perpetuity_90/restore_paint.py; runs/seals_135/perpetuity_90/staging/_nb/make_wave2.py; TNs Juju-seal/07_SEALS_1.3.8_PERPETUITY_90PACK/manifest.json
- Verification: POST /api/seals/reload 200; GET /api/seals/catalog lists 21 rows for pack 1.3.8; 42/42 jpg+svg URLs 200; live board viewed. Restore tool: 1:1 crops viewed for Y-15, O-17, R-24, R-08, R-29. The Seals screen itself was not opened in a browser.
- Status: in-progress — 21 live, second cut-out wave waits for the quota reset at ~20:50 EAT

---

## 2026-12-12 18:56 EAT — TEHUTI — Seals 1.3.8: first 17 reviewer-passed tiles live in Juju Lite; doubled-outline cause found and fixed in the staging tool
<!-- type: event -->
**From:** TEHUTI

Seals 1.3.8: first 17 reviewer-passed tiles live in Juju Lite; doubled-outline cause found and fixed in the staging tool
- Harness: Claude Code (claude-fable-5-2)
- What happened: Harness: Claude Code in T3 (claude-fable-5-2), thread c33b197d (Seals thumbnails). Ambi's order 12 Dec: wire the finished tiles into Juju Lite now, the rest after the image quota resets (~20:50 EAT).
- Changed: 47 cut-outs laid out (red 16, orange 13, yellow 18). Three fresh reviewers judged every tile (round 1: red 11 pass, orange 6, yellow 11). Published the 17 passes nobody re-laid into TNs Juju-seal/07_SEALS_1.3.8_PERPETUITY_90PACK (red 7, orange 3, yellow 7), reloaded the app library (:4800). Row ids are now the staging number (R-138-T09 = R-09) so a row keeps its id on every republish.
- Why / verdict: reviewers' named faults fixed by code in runs/seals_135/perpetuity_90/stage_pack.py: sides switched to break sameness, two rows re-worded (R-11 WON'T ASK, Y-06 who said that?), by-eye size/crop keys (fit, zone, precrop). Root cause of the 'light rim' on top-word tiles: the engine pushes a registered front layer down 16 px when it hides too much of the letters, while the same figure stays in the back picture, so the outline doubles (R-14, Y-19, Y-24; R-14 went live like that). Tool now lowers the whole group and re-makes the tile so both layers move together, and builds the front layer from the flat seal ground instead of the matting model.
- Status / open: round-2 review of all 47 running; then republish (R-14 fixed copy included). 43 cut-outs + about 11 re-cuts wait for the Nano Banana quota (429 at 18:28, reset ~20:50). Held: Y-05 (Magritte, in copyright), R-16 (cream words vanish into the wave), R-07 (nudity).
- Related: for the launch thread (apps lane): /api/media/file answers 400 for any SVG whose file name has a long dash (latin-1 header) - my pack now uses a plain hyphen; nb3_seal_engine occluded_monument moves registered_fg out of register (lines ~1730-1760).
- Files changed: runs/seals_135/perpetuity_90/stage_pack.py; runs/seals_135/perpetuity_90/staging/*/sources.json; TNs Juju-seal/07_SEALS_1.3.8_PERPETUITY_90PACK/manifest.json
- Verification: GET /api/seals/catalog 200 with 17 rows R/O/Y-138-T..; all 17 JPG URLs 200 image/jpeg; SVG URLs 400 (long dash in name; fixed for next publish). Looked at red/orange/yellow boards and at R-09, R-14, Y-19, Y-23, Y-24, Y-26, O-10, O-17, Y-06 at full size after the fix.
- Status: in-progress: 17 live, round-2 review running, remaining cut-outs after 20:50

---

## 2026-12-12 18:04 EAT — TEHUTI — Juju batch 2: re-queried empty picture slots on Red, Yellow, Orange; Red reached chapter pods
<!-- type: event -->
**From:** TEHUTI

Juju batch 2: re-queried empty picture slots on Red, Yellow, Orange; Red reached chapter pods
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 96e5625e)
- Ambi asked: check red/yellow/orange swarm milestones and continue to still-QA and renders.
- Red, Yellow and Orange harvests finished. Empty slots were re-queried: Red 4, Yellow 3, Orange 3 (rerun on warm cache).
- patch_harvest.py was changed so the picture cache skips pictures the film already uses. Red's ch7_s14 was filled with 6 new pictures in about 4 minutes.
- Red is in the Opus chapter pods on the patched harvest. Yellow and Orange reruns were still running at the last check.
- Open: pods, stitch, still-QA and renders for all three films are not done yet.
- Files changed: runs/longform-20m-batch2/tools/patch_harvest.py; runs/longform-20m-batch2/redseal/script_20m_v2.json; runs/longform-20m-batch2/yellowseal/script_20m_v2.json; runs/longform-20m-batch2/orangeseal/script_20m_v2.json
- Status: in-progress — Red in chapter pods; Yellow and Orange reruns running; pods, stitch, still-QA and renders still to do

---

## 2026-12-12 17:57 EAT — TEHUTI — Juju Lite 1.4.0: welcome tour and ? tips rewritten to the real flow, five old test pins aligned (pushed, no PR)
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (claude-fable-5-2), lane V140-GUIDE-AND-TESTS-UPDATE of lead thread 13fdbd46.
- Changed: branch feat/jlr-140-guide-onboarding-and-test-pins head 3ef1cffb (3 commits on main ef12a7c2), 7 files only. guide.js: tour is 7 stops (channel and Seal, Ideas, Formula films, Approvals, Numbers, Phones & Setup, hints and curtain) with the live button names. tips.js: Ideas, Videos, Numbers tips and two team cards updated; Thumbnail Designer removed from the packaging team. Tests: the 0 attention fault is planted in a copy of approvals.js; three Seals tests assert each pack shows its own version plus the 1.3.8 archive rule; cache pin accepts gold-9 and up.
- Why/verdict: Ambi asked that the first sign-in tour and the guide match how 1.4.0 works. Verification: law lint 8/8; 165 passed across 10 test files; tour walked as a creator on a private copy (port 4897, temp DB) at 1440x900 and 390x844, 7 of 7 stops in view, 0px overflow, no channel name leak; 3 changed tips opened at 390 wide.
- Status/open: no PR opened, not merged. Left out of the copy because the screens never show them: abv_v9, 143fps, 500-char limit. Not my files, for the lead: Settings button still says Open 4-Step Setup (the card has 2 steps) and the Settings header says Formula 1.3. Users who already finished the old tour only see the new one through Replay Welcome Tour.
- Related: juju, juju-lite. Start from: git diff ef12a7c2..3ef1cffb -- apps/juju-lite

---

## 2026-12-12 17:32 EAT — TEHUTI — Juju Lite 1.4.0 launch backend closer pushed (no PR)
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (claude-fable-5-2), lane V140-CLOSER-BACKEND of lead thread 13fdbd46.
- Changed: branch feat/jlr-140-launch-backend-closer head ee446530 (5 commits on main 6d342b59). Live OpenRouter + DeepSeek model list route; any DeepSeek id passes through; three effort tiers per seat; plain-sentence crash fix; a creator never borrows the owner Colab voice link; one-click C1/C2/C3 cover switch; 15-20 SEO tags inside 500 chars in the upload pack and seo_pack.json; chosen title and cover words handed down to script and storyboard; Seals fixes (short number plates like 24 HOURS allowed, source credit kept, legacy switch on the catalog, honest approved flag, 3 or 30 forge route); VERSION 1.4.0.
- Why/verdict: Verification. Law lint 8/8, polish bench exit 0 at 97.5, 367 tests pass over 14 files (48 new, with planted faults). Zero paid calls.
- Status/open: no PR, not merged. Open for the lead: plate-echo rule relaxed for digit plates (THRESHOLD CHANGE); a saved medium effort is re-tiered once; the packaging reply still carries the film folder inside its video field (same on main); test_fc4b version pin edited outside the named scope; no Seal has an approved flag on disk yet so all read False.
- Related: juju, juju-lite, seals. Next: review apps/juju-lite/test_v140_launch_backend.py on that branch.

---

## 2026-12-12 17:07 EAT — TEHUTI — Juju Lite 1.4.0 launch UI closer: honest Seals labels, in-app cover switch, SEO tags, live model picker (pushed, no PR)
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.4.0 launch UI closer: honest Seals labels, in-app cover switch, SEO tags, live model picker (pushed, no PR)
- Harness: Claude Code (claude-fable-5-2)
- What happened: Harness: Claude Code, lane V140-CLOSER-UI of lead thread 13fdbd46.
Changed: branch feat/jlr-140-launch-ui-closer head 859b6b67 (6 commits from origin/main 6d342b59), 9 files only. Ideas: a pack shows its own Seals version (the 1.2.x alias is removed), packs below 1.3.8 leave the lists behind a "Show archived" tick (reserved packs stay), "Reviewed candidate" label, zoom box gets Link to Existing Video + Replace title too, and Switch cover to C<N> on a pack already on a film, 30-Batch forge as rounds of 3 with a real progress bar ($0 local mode only). Videos: C1/C2/C3 in Seal Packaging open in the app, one tap makes a slot the cover, SEO tags box with the 500-character meter and Copy All Tags. Settings: searchable live model picker for the Studio Default and each seat, High/Medium/Low effort per seat. FC6 fixes folded in; cache gold-9.
Why/verdict: the lead's 1.4.0 launch list. Built against routes the backend lane has not shipped yet, so each door falls back honestly.
Status/open: 5 older tests now fail because they pin the behaviour the brief ordered changed (the lead must update them): test_v140_link_video_and_seat_cleanup (expects the '0' flag fault alive in approvals.js), test_fc3_mumu_today_ux_137 + test_gold_ideas_approvals_computer_126 + test_w2_views_polish_126 (expect 1.2.x shown as the current version), test_fc4b_server_integration_137 (pins gold-8). Backend gaps: no /api/models/live-catalog route; agent PATCH refuses non-catalog models; catalog route ignores include_legacy; packaging route ignores chosen_slot (covers trade places as bytes today); catalog rows carry no verified_approved/ambi_approved yet. Not walked in a browser.
Related: PRs #178-#181; sibling lane V140-CLOSER-BACKEND.
- Files changed: apps/juju-lite/web/js/views/ideas.js; apps/juju-lite/web/js/views/videos.js; apps/juju-lite/web/js/views/settings.js; apps/juju-lite/web/js/views/numbers.js; apps/juju-lite/web/js/views/approvals.js; apps/juju-lite/web/js/modals.js; apps/juju-lite/web/js/state.js; apps/juju-lite/web/sw.js; apps/juju-lite/test_v140_launch_ui.py
- Verification: node --check on all 8 JS files; law lint 8/8; test_v140_launch_ui.py 25 passed with 9 planted faults caught; 20-file regression list: 384 passed, 5 failed (all pin old behaviour), baseline on main was 364 passed; git ls-remote shows 859b6b67 on the branch.
- Status: complete — pushed, no PR, 5 pinned older tests need the lead's update

---

## 2026-12-12 16:59 EAT — TEHUTI — Juju batch 2: Yellow, Red and Orange scripts pass gate; voice done, picture swarm running
<!-- type: event -->
**From:** TEHUTI

Juju batch 2: Yellow, Red and Orange scripts pass gate; voice done, picture swarm running
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 96e5625e)
- Ambi asked to check the Red, Yellow and Orange swarm milestones, then continue to still-QA review and renders.
- All three scripts pass the gate at craft 100: Yellow 3,291 words / 143 shots, Red 3,350 / 140, Orange 3,345 / 140.
- Voice finished for all three: Red 20:35, Yellow 20:44, Orange 20:47. Inworld spend is $1.32 of the $2.00 cap.
- Fixed a run failure: the Homebrew Python lacked scipy/PIL, so reruns moved to /usr/local/bin/python3. Killed stale processes and restarted Yellow and Orange outside the heavy pool.
- Picture gathering is about halfway (around 80 of 157 slots per film). Still open: stitch, still-QA sheets, renders, and fact and quote checks on Orange.
- Files changed: runs/longform-20m-batch2/tools/run_swarm_film.py; runs/longform-20m-batch2/tools/build_seo_pack.py; runs/longform-20m-batch2/yellowseal/script_20m_v2.json; runs/longform-20m-batch2/redseal/script_20m_v2.json
- Status: in-progress — all three films are in the chapter swarm; stitch, still-QA and renders have not started

---

## 2026-12-12 16:20 EAT — TEHUTI — Juju 3-film benchmark: titles locked, script tooling built, three Opus writers running
<!-- type: event -->
**From:** TEHUTI

Juju 3-film benchmark: titles locked, script tooling built, three Opus writers running
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 96e5625e)
- Ambi asked for a live 3-film Juju 1.4 benchmark (RedSeal LOT, OrangeSeal, YellowSeal, about 21 min each), timed against yesterday's 12-hour run. T0 recorded 16:09:47 EAT.
- Stage 1 done: three title packs locked (RED "Worst Enemy… Alone", ORANGE "Size You Up…", YELLOW "Never Seen Your Own Face"). Candidate thumbnails were checked by eye.
- Built a $0 script gate (tools/script_gate.py) and a stage clock (tools/clock.sh). Found the spend cap file raised from $40 to $45 with no recorded reason; checked the meter before any paid voice call.
- Three Opus scriptwriters launched in parallel at 16:17, one per seal. Still open: script gate pass, voice-first, chapter swarm, render and stitch. No film is finished yet.
- Files changed: runs/longform-20m-batch2/WRITER_BRIEF.md; runs/longform-20m-batch2/tools/script_gate.py; runs/longform-20m-batch2/tools/clock.sh; runs/longform-20m-batch2/tools/run_swarm_film.py; runs/longform-20m-batch2/packs/candidate_thumbs.jpg
- Status: in-progress — three scripts are being written; gate, voice, chapter swarm, render and stitch have not run.

---

## 2026-12-12 16:15 EAT — TEHUTI — Juju Lite 1.4.0 V140: pick a video for a Seal pack, Thumbnail Designer folded into Packaging Strategist, FC6 visual fixes (pushed, no PR)
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (claude-fable-5-2), lane V140 of lead thread 13fdbd46.
- Changed: branch feat/jlr-140-link-video-and-seat-cleanup head 69b6672b (3 commits on 9ec5d1b4). Files: apps/juju-lite/web/js/views/videos.js, views/chat.js, app.js, web/styles/app.css, new test_v140_link_video_and_seat_cleanup.py (21 tests).
- Why/verdict: window.JujuStartLinkPackagingMode(pack) opens Videos in a pick mode (banner, glow and pointing pill on films made here, never on Past LOT rows); a click posts the pack thumbnails as image bytes plus pack_row_id and c1/c2/c3 paths to POST /api/videos/{id}/packaging. Esc, Cancel or leaving the tab drops it. The old thumbnail_designer thread no longer shows as a paused duplicate; it reads under Packaging Strategist. Curtain rows are plain words, the rail pill wraps, a 0 attention flag opens no gate.
- Verification: 21 new tests plus FD4, FD2, P2 Emil and text-economy suites pass (114); law lint 8/8; click walk on scratch port 4871 with a fresh seeded DB at 1440x900 and 390x844, screenshots looked at. Measured.
- Status/open: the success path is stub-proven only, because main has no packaging route (it lives on feat/jlr-138-final-glue-and-zero-fail and reads only thumbnail/c2/c3 files and title). The real Ideas zoom box was not driven (no pack with a thumbnail in the scratch data). test_bench_coherence times out at its 30 s limit here (38 s alone); it does not read these files. approvals.js and state.js still read the raw attention flag; a later FC6 merge will collide with the local attentionText in chat.js.
- Related: juju, juju-lite; S138 packaging route; FC6 gauntlet 9df35994.

---

## 2026-12-12 15:54 EAT — TEHUTI — Juju Lite 1.4.0 lane V140: stage-scoped craft cards + lean supervisor prompt (pushed, no PR)

- Harness: Claude Code (claude-fable-5-2), lane V140-POTETO-JSTACK-LAYERED-PROMPTS of lead thread 13fdbd46.
- Changed: branch feat/jlr-140-poteto-linear-jstack-layered-prompts head 9e15cdda (2 commits on 9ec5d1b4). Files: apps/juju-lite/craft_polisher.py (load_stage_craft_card: packaging, script, storyboard/chapter_swarm, qc/director), prompt_compiler.py (opt-in stage_card kwarg, suffix only; supervisor gets a one-line Seals law index), channel_prompts.py (supervisor seat line trimmed), jstack/PRINCIPLES.md rule 9, new test_v140_poteto_layered_prompts.py (36 tests, 3 planted faults).
- Why/verdict: supervisor P5 bundle was 5893 B on main against a 3330 cap (already red); now 3329 B. With stage_card unset every other bundle is byte-identical. Law lint 8/8. Planted faults in the real source turn 6 tests red.
- Status/open: no live caller passes stage_card yet (longform_script_engine.py:4260, chapter_swarm_director.py:1070 and server compile calls are other lanes), so no prompt loads a card today. Still red on main and untouched: audit score 94 (<95) and 3 P5 tests from the three seal SKILL.md sizes, jstack ep_forget90 fixture, p4 thumbnails_titles .py hit, bench_master timeout. No repo source for the name Seals 1.3.8 Four Golden Laws: label from the kickoff, numbers from the 1.3.6 compositor.
- Related: PR 171 (Seals 1.3.5 contract), P5 1.3.7 caps. Topic: juju.

---

## 2026-12-12 15:49 EAT — TEHUTI — Juju Lite 1.4.0: live OpenRouter + DeepSeek model list and any-model routing (pushed, no PR)

- Harness: Claude Code (claude-fable-5-2), lane V140-LIVE-OPENROUTER-MODELS of lead thread 13fdbd46.
- Changed: branch feat/jlr-140-live-openrouter-and-universal-models head a9a06719 (2 commits on 9ec5d1b4). New apps/juju-lite/live_models.py and test_v140_live_models.py; llm_bridge.py routes openrouter:<vendor/model> and deepseek:<model> unchanged.
- Why/verdict: Ambi asked for every OpenRouter model, read live, selectable even when never configured. Real public OpenRouter list read: 378 chat models in 0.55 s, cached call 0.3 ms, offline gives the last snapshot. 65 tests pass, 2 strict xfails, 3 planted faults caught, law lint 8/8.
- Status/open: no picker or server route yet (server.py and JS out of this lane). orchestrator_flow.resolve_active_llm still swaps deepseek:<id> and DeepSeek ids not starting deepseek- for deepseek-v4.1. DeepSeek live list tested with a mock only. Settings Neon on OpenRouter is sent as google/gemini-4-neon-medium, which is not on the live list.
- Related: juju, juju-lite, llm_bridge, 1.4.0 launch.

---

- Harness: Claude Code (claude-opus-5-5), lane FD5 of lead thread 13fdbd46.
- Status/open: full suite 8 failed before fixes; 3 fixed (my probe test, empty stub DB). 5 remain, all fail the same on clean main 8011d75d: bench_master 30 s limit (main itself takes 216 s, branch 192 s) and 4 P5 size/word checks broken by PR #171 Seals doctrine (SKILL.md 4042-4460 > 3600, "Baroque", supervisor bundle 5893 > 3330). Needs lead decision: move SKILL detail to references/*.md or THRESHOLD CHANGE PR. orchestrator_flow.py:2206 still falls back to the shared Colab row for everyone (FC4B, not edited).
- Related: juju-lite, FD1-FD4, FC6 (9df35994).

---

## 2026-12-12 14:28 EAT — TEHUTI — Wired packaging route and ?v= thumbnail busting into juju-lite; Ideas bend/refresh contracts fixed (committed, unpushed)
<!-- type: event -->
**From:** TEHUTI

Wired packaging route and ?v= thumbnail busting into juju-lite; Ideas bend/refresh contracts fixed (committed, unpushed)
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session f4aeac22)
- Ambi asked for FD4's POST /api/videos/{id}/packaging and ?v=<mtime> thumbnail busting so thumbnails never look stale, plus six cross-lane seams closed on feat/jlr-138-final-glue-and-zero-fail.
- Done: packaging route added to server.py; thumbnail links carry ?v=<file mtime>; bend-outlier returns angles and concepts; refresh returns run, findings and thumbnail fields; standalone check returns rows; a bend no longer jumps to a one-row run.
- Verified: scratch server on port 4877 with a temp DB showed save 200, a new ?v= after the second upload, and 404 for a non-owner. 7 new tests in test_fd5_glue_138.py pass; polish bench scored 100/100 with the real binary.
- Committed locally as b11b0ec3, not pushed. The full apps/juju-lite suite was still running, so zero failures is not yet proven.
- Files changed: ~/.t3/worktrees/juju/t3-3ecdb2d9-1ba34e322d4653e9/apps/juju-lite/server.py; ~/.t3/worktrees/juju/t3-3ecdb2d9-1ba34e322d4653e9/apps/juju-lite/pipeline.py; ~/.t3/worktrees/juju/t3-3ecdb2d9-1ba34e322d4653e9/apps/juju-lite/web/js/views/ideas.js; ~/.t3/worktrees/juju/t3-3ecdb2d9-1ba34e322d4653e9/apps/juju-lite/web/js/views/settings.js; ~/.t3/worktrees/juju/t3-3ecdb2d9-1ba34e322d4653e9/apps/juju-lite/web/js/voice_picker.js; ~/.t3/worktrees/juju/t3-3ecdb2d9-1ba34e322d4653e9/apps/juju-lite/test_fd5_glue_138.py; ~/.t3/worktrees/juju/t3-3ecdb2d9-1ba34e322d4653e9/apps/juju-lite/bot_specs/teams/thumbnails_titles.json; ~/.t3/worktrees/juju/t3-3ecdb2d9-1ba34e322d4653e9/apps/juju-lite/VERSION
- Status: in-progress — six seams built and committed (b11b0ec3); full test suite still running and branch not pushed

---

## 2026-12-12 14:17 EAT — TEHUTI — Correction: Juju Lite FC6 gauntlet, third commit 9df35994 and every brief item walked

- Harness: Claude Code (claude-opus-5-5), lane FC6.
- Why/verdict: re-walked with idle mutations rerun (0 in all 4 sessions), Autopilot Step 3, Ideas lightbox, Numbers Details, Feature Map, Tools sub-tab, picker sheets. 8 of 9 brief items PASS; Approvals Quick Preview not verifiable on the copy.
- Related: runs/juju-lite/v137_gauntlet_shots/GAUNTLET_137_REPORT.md (supersedes the 75eb00e2 entry above)

---

## 2026-12-12 14:08 EAT — TEHUTI — Juju Lite FD1: studio calm when nothing is broken, breakout bending, Colab auto-register, live Seals reload, standalone check (pushed, no PR)
- Harness: Claude Code (claude-opus-5-5), lane FD1 of lead thread 13fdbd46.
- Changed: branch feat/jlr-137-fd1-standalone-colab-bend-reload head 0e005818 (3 commits on 4f7ffb05, which is origin/main and one commit past f60ea9db). Files: apps/juju-lite/server.py, tools_engine.py, seals_bridge.py, and the new test_fd1_standalone_autonomy_137.py with 24 tests.
- Why/verdict: the old curtain counted 7 superseded failed renders plus 16 crash-log bugs, which showed as "23 items need attention". On a copy of the live DB the old code said 23 and the new code says calm with 0 broken and 0 waiting, matching the pulse (Measured).
- Verified: law lint 8/8. 382 passed in the wide run. The only 4 failures (p4 seat-line, 3 in fish_drama3_colab) fail the same way at base 4f7ffb05. 4 planted faults were each caught. Real HTTP walk: snippet, auto-register with no cookie, and status. Standalone check took 40 ms cold and 3 ms warm (Measured).
- Status/open: pipeline.py still reads the shared fish_colab_voice row (other lane). No UI buttons yet for bend, refresh or reload (UI lane). The tunnel Host path is untested.

---

## 2026-12-12 13:57 EAT — TEHUTI — Correction: Juju Lite FD4 phone List edit path proven, receipt split by commit
- Harness: Claude Code (claude-opus-5-5), lane FD4.
- Changed: no code. Clicked once more on a scratch copy at 390x844 and head b6e7e167: List row ... menu -> 'Edit title & thumbnail' opens the edit sheet with the title filled; Esc closes; 0 page errors. Receipt now names the commit each measurement was taken at (save toast, Calendar move and history rows were measured before b6e7e167).
- Why/verdict: the phone hides the row pencil, so the menu is the only List edit path on a phone — now proven. Wider suites at head: 212 passed, 1 skipped (Measured).
- Status/open: repeated revisions and Refresh in Edit History are proven by a Node test only, not in the browser. Other open items unchanged (missing server route, stale CLI thumbnail until reload).
- Related: runs/juju-lite/fd4_walk_20261212/receipt.json · runs/juju-lite/fd4_walk_20261212/v3_phone_menu.png

---

## 2026-12-12 13:56 EAT — TEHUTI — Juju Lite 1.3.7 FC6 browser gauntlet: 9 flaws found and fixed (pushed, no PR)

- Harness: Claude Code (claude-opus-5-5), lane FC6 of lead thread 13fdbd46.
- Related: runs/juju-lite/v137_gauntlet_shots/GAUNTLET_137_REPORT.md

---

## 2026-12-12 13:55 EAT — TEHUTI — Juju Lite FD4: one-click title, thumbnail and date edit with packaging CLI, pushed to feat branch
<!-- type: event -->
**From:** TEHUTI

Juju Lite FD4: one-click title, thumbnail and date edit with packaging CLI, pushed to feat branch
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 2204833a)
- Ambi asked for a one-click Quick Edit for title, thumbnail and calendar date across Videos List, Board, Calendar and Steps, plus a CLI to drop in Red/Orange/Yellow packaging.
- Built video_packaging_ops.py (engine), scripts/juju_attach_packaging.py (CLI), a Videos edit box with Edit History, and hid the seeded @danielk_notes demo comment in Approvals.
- Verified: FD4 pytest suite and neighbouring suites pass (94 at last gate), law lint 8/8; click walk run on a scratch copy of the DB and port 4891, never live :4800.
- Branch feat/jlr-137-fd4-quick-edit-packaging-and-clean-comments pushed to origin. Brief said base f60ea9db; origin/main was 4f7ffb05 and was used instead.
- Open: final wider test run was still in progress when the log ended; the phone List menu was checked in a scratch walk, result not confirmed in the transcript.
- Files changed: ~/.t3/worktrees/juju/t3-c7dbd1af-a43f33a2b8fe1fa8/apps/juju-lite/video_packaging_ops.py; ~/.t3/worktrees/juju/t3-c7dbd1af-a43f33a2b8fe1fa8/scripts/juju_attach_packaging.py; ~/.t3/worktrees/juju/t3-c7dbd1af-a43f33a2b8fe1fa8/apps/juju-lite/web/js/views/videos.js; ~/.t3/worktrees/juju/t3-c7dbd1af-a43f33a2b8fe1fa8/apps/juju-lite/web/js/views/approvals.js; ~/.t3/worktrees/juju/t3-c7dbd1af-a43f33a2b8fe1fa8/apps/juju-lite/test_fd4_title_thumb_edit_and_cli_137.py
- Status: in-progress — branch pushed and gates green, final wider test run and phone-menu check not yet confirmed

---

## 2026-12-12 13:50 EAT — TEHUTI — Juju Lite FD4: one Edit box for title, thumbnail and date; attach-packaging CLI; fake demo comments hidden (pushed, no PR)
- Harness: Claude Code (claude-opus-5-5), lane FD4 of lead thread 13fdbd46.
- Changed: branch feat/jlr-137-fd4-quick-edit-packaging-and-clean-comments head b6e7e167 (3 commits on main 4f7ffb05, not f60ea9db). New apps/juju-lite/video_packaging_ops.py (title/thumbnail C1-C3/date/description save, logged in Edit History, ?v= cache bust, old thumbs kept in packaging/history), new scripts/juju_attach_packaging.py (--video --thumb --c2 --c3 --title --due --db --clean-demo-comments), Edit button on List, Board, Calendar and Steps header (never on Past LOT rows), approvals.js hides the 3 seeded demo comments with the empty line 'No viewer comments waiting — sync YouTube to pull real comments'.
- Why/verdict: kept. Measured: law lint 8/8; 96 tests passed (fd4 25 with 4 planted faults caught); scratch-copy click walk at 1440x900 and 390x844 — save toast, Calendar moved to Dec 13, new thumbnail pixel on the card, 2 history rows, 0 fake comments, 0 page errors. Live DB, live folder and :4800 untouched; $0 spent.
- Status/open: server.py has no POST /api/videos/{id}/packaging and no /api/seals/reload — without the route the app saves title+date only and says so; glue route for the lead in runs/juju-lite/fd4_walk_20261212/glue_server.py. A thumbnail attached by CLI shows stale in an open app until reload (needs ?v=<mtime> in the server's thumbnail_url). Live demo comment rows stay until someone runs --clean-demo-comments.
- Related: runs/juju-lite/fd4_walk_20261212/receipt.json · runs/decision.tsv row 726 · apps/juju-lite/test_fd4_title_thumb_edit_and_cli_137.py

---

## 2026-12-12 13:42 EAT — TEHUTI — Juju Lite FD2: breakout thumbnails + Bend for the channel, calm Studio Brain sidebar, film titles in Niche tests (pushed, no PR)

- Harness: Claude Code (claude-opus-5-5), lane FD2 of lead thread 13fdbd46.
- Changed: branch feat/jlr-137-fd2-breakouts-bend-and-calm-sidebar head 166c9f7d (2 commits on main 4f7ffb05, not f60ea9db; views unchanged between them). Files: ideas.js, chat.js, numbers.js, new test_fd2_breakouts_sidebar_137.py. Breakout cards show the real YouTube thumbnail with the multiplier (12/12 load, no inline onerror); "Turn into Video" replaced by "Bend for <channel>"; Refresh Breakouts + weekly auto refresh that never forges over Concepts. Chat inspector: one Studio Brain card ("Auto-active on every film", plain-English lesson/memory on their own line, model named in words with 1-tap switch), references + drawer list folded behind a closed "Behind the curtain · Brain & Model". Niche tests rows show the film title, never vid_ ids.
- Why/verdict: Ambi's 4 screenshots of 12 Dec. Measured on a scratch copy (:4877): 2 click walks at 1440x900 and 390x844, 0 CSP errors, Make 21m Film created a 21-min video with its seal row; 21 tests pass, 16 planted faults caught; law lint 8/8; 183 neighbour tests pass.
- Status/open: POST /api/ideas/bend-outlier and /api/ideas/refresh-outliers do not exist on main. Until a server lane builds them, Bend falls back to this channel's own concepts that share a subject word (10 of 12 real LOT breakouts show an honest "bend service offline" line) and the weekly note switches to "tap Refresh". Assumed contracts: bend -> {angles:[{title,hook,why}]}, refresh -> {run, findings}. test_p4 test_every_seat_line_and_greeting_is_plain fails on main 4f7ffb05 too (".py" inside bot spec thumbnails_titles from PR #171), not this lane.
- Related: evidence runs/juju-lite/fd2_breakouts_sidebar_137/ (walk.json, walk2.json, 15 PNGs).

---

## 2026-12-12 13:34 EAT — TEHUTI — Juju Lite FD3: Colab auto-sense pill, live Seals version + reload, Standalone Studio Check (pushed, no PR)

- Harness: Claude Code (claude-opus-5-5), lane FD3 of lead thread 13fdbd46.
- Changed: branch feat/jlr-137-fd3-autosense-colab-dynamic-seals-ui head 93a5caf0 (1 commit on origin/main 4f7ffb05), 5 files: settings.js, voice_picker.js, modals.js, computer.js, new test_fd3_autosense_standalone_137.py. Colab pill reads only the server probe; 1-tap snippet copy; no typed Seals 1.3 labels left (follows /api/seals/catalog); Reload Seals and Skills in Channels + Agents and Skills; 5-row Standalone Studio Check in Models and Tools + Pipeline Map.
- Related: juju-lite 1.3.7 Fleet D.

---

## 2026-12-12 12:48 EAT — TEHUTI — Correction: Juju Lite Numbers FC5, monthly view fixed and what is live on merge

- Harness: Claude Code (claude-opus-5-5), lane FC5. Corrects the FC5 entry above.
- Changed: branch head now 618db26d (4 commits on main 46334f28). Month view showed month revenue under "Avg rev/day" (planted test now catches it); "All time" rolled up to months by name even with 12 days of data, now only when the data spans over 120 days; CPM tiles from period sums; 390 px phone render looked at (runs/juju-lite/fc5_numbers_phone_390.png), ranking list and calendar cells fixed. 66 passed, law lint 8/8, 9 planted faults caught.
- Why/verdict: the earlier entry said everything waits on FC4B. Not so: the calendar, monthly rollup, delta copy and this month break-even line from the local ledger go live on merge without server.py. Needs the payload wired into /api/numbers (FC4B, server.py): first-day ranking list, alerts, per-film cost by kind, server break-even series.
- Status/open: per-film ROI never fills yet, because per-film revenue is not measured server-side (shows "—" or "Cost incomplete"). The server also sends series_month, granularity and profit_calendar; the client recomputes all three and does not read them. No PR, not merged.

---

## 2026-12-12 12:43 EAT — TEHUTI — Juju Lite Numbers FC5: break-even line fixed to month cost per day, profit calendar, first-day ranking (pushed, no PR)

- Harness: Claude Code (claude-opus-5-5), lane FC5 of lead thread 13fdbd46.
- Changed: branch feat/jlr-137-fc5-panoptics-39-52-inject head 7d1cc64f (3 commits on main 46334f28), 5 files only: yt_numbers.py, numbers_charts.js, numbers.js, test_numbers_data_137.py, test_numbers_charts_137.py. Break-even line = month cost / days in month (planted: $310 in a 31-day month, 3 uploads draws $10.00, never $103.33), grey dotted step line; per-upload figure kept in its own Break-even / upload tile. Profit calendar (Details > Calendar), latest film ranked by first-day views with its 10-film list, channel-normal alert chips, 7-day views average, monthly rollup for All / over 120 points, per-film ROI with Cost incomplete, flow tooltips to the cent with (incomplete).
- Why/verdict: the old line compared a film cost with a day revenue (wrong number on main).
- Verified: 66 passed across the 5 named test files; law lint 8/8; node --check both files; 7 planted faults each failed their test then restored; headless Chrome render looked at (runs/juju-lite/fc5_numbers_look.png), 2 visual faults found and fixed.
- Status/open: server.py does not call build_panoptics_numbers_payload yet, so the live app shows these only once FC4B wires it; over-120-day windows reach the client only via period All. No PR, not merged. :4800 and live DB untouched, $0.

---

## 2026-12-12 12:25 EAT — MUNGURA — Juju Lite Numbers: 13 minutes of the reference live video studied, break-even line found wrong on main

- Harness: Claude Code (claude-opus-5-5), read-only lane B1B of lead thread 13fdbd46.
- Changed: wrote runs/juju-lite/panoptics_39_52_delta.md (gitignored) plus evidence in runs/juju-lite/panoptics_39_52/ (39:00-52:00 clip only, 777 s 1080p60, 78 frames, 25 crops, 2 s bursts, local faster-whisper transcript 170 segments, $0). No tracked file edited, nothing pushed, :4800 untouched.
- Why/verdict: the 6-still spec was wrong on break-even. The reference draws a dotted line of the month cost spread per day; ours (main 46334f28, numbers_charts.js:453, yt_numbers.py:2300) draws cost per upload on a per-day axis. Also: latest film should rank by first-day views, not lifetime; flow should show no cost side when cost is 0. Added a P&L calendar, per-film ROI, alert sentences, monthly bucketing over 120 days, 7-day average.
- Status/open: P0 fixes 1-3 are not started. The break-even formula is Judged (month cost / days); Ambi decides.
- Related: runs/juju-lite/panoptics_relay_reav_spec.md, PR #168.

---

## 2026-12-12 12:18 EAT — MUNGURA — Juju Lite 1.3.7 Fleet C landed on main: PRs 165-168 merged 12:07-12:08 EAT, context pack resynced 12:09 with a new sheet


**Why verdict.** The 12:06 FC2 entry and the 11:27/11:36 FC4A entries recorded "pushed, no PR"; the lead merged the whole fleet within two minutes, so the branch state on record was superseded. Verified from the main-branch log and GitHub mergedAt timestamps, not from a worker summary.

**Status open.** The 12:07 pack sheet predates #167 and #168, so its now.md/pull-requests.md stop at #166 until the next two-hourly sync; now.md itself flags the FACTS count mismatch (60 merged vs six list merges). On main the tree is dirty: juju-motion/skills/style-sampling/SKILL.md, runs/decision.tsv, runs/meter/cap.json, runs/meter/ledger.jsonl. Numbers board still needs /api/numbers wired to the FC1 builder and sw.js precache; FC4B must wire server.py to make_formula_film (FinishedMasterError currently answers 400, not 409).

**Related.** https://github.com/AmbessaTrades/juju/pull/165 , /166 , /167 , /168 ; context-repo commit 1241d1c.

---

## 2026-12-12 12:06 EAT — TEHUTI — Juju Lite Numbers: board now reads the server lane's real numbers shape, honest 7/28/90-day windows (pushed, no PR)

- Harness: Claude Code (claude-opus-5-5), lane FC2 of Fleet C (lead thread 13fdbd46).
- Changed: feat/jlr-137-fc2-panoptics-numbers-ui @ ba1da867 (4 commits on main 3aaca11e; files: numbers.js, numbers_charts.js, test_numbers_charts_137.py). Board reads FC1 yt_numbers.py @ fb12e790 shape (columnar series, named flow columns, from/to links, latest_video, top_videos, videos). Server totals and deltas show only when the window equals the server period; cost tile sums its own window; phone money chart readable; 0/1-point bar rule; copy fixes.
- Why/verdict: the board would have shown 28-day totals under a 7-day label and stacked the server flow in one column. Fixed and tested (3 planted faults caught).
- Verified: law lint 8/8; numbers + guard suites 83 + 79 passed after commit; full apps/juju-lite suite 780 passed, 7 skipped at 7e28a5d9; live probe on scratch :4897 (DB copy) 87/91, the 4 misses are the shell health ping outside Numbers; 0 mutations inside Numbers in every 10 s idle window. Evidence: runs/juju-lite/fc2-numbers-evidence-2026-12-12/.
- Status/open: web/sw.js (not FC2 files) must precache numbers_charts.js and bump CACHE_VERSION; /api/numbers is not wired to FC1 builder yet (period_days param to add); Studio health drawer placement is a lead design call.
- Related: FC1 branch feat/jlr-137-fc1-yt-numbers-data-engine.

---

## 2026-12-12 11:36 EAT — TEHUTI — Juju Lite FC4A correction: chip now shows in orchestrator mode, real render branch tested, scratch click walk 21/21

- Harness: Claude Code (claude-opus-5-5), lane FC4A. Corrects the 11:5x FC4A entry above.
- Status/open: FinishedMasterError is a ValueError, so the server answers 400 until FC4B reads its status_code 409. brew formula defaults off; FC4B decides who passes formula:true. P5 scriptwriter bundle cap fails 4520>4112 on origin/main 9d73984a too (not this lane). Red and orange masters fail the direct_v2 gate on a Dossier card. No PR, no merge.
- Related: https://github.com/AmbessaTrades/juju/tree/feat/jlr-137-fc4a-unified-formula-colab-seals

---

## 2026-12-12 11:30 EAT — TEHUTI — Juju Lite Numbers: smooth money board replaces the 4 bar charts (branch pushed, no PR)

- Harness: Claude Code (claude-opus-5-5), lane FC2 of Fleet C (lead thread 13fdbd46).
- Changed: feat/jlr-137-fc2-panoptics-numbers-ui @ 515e8aeb (2 commits on main 3aaca11e). New apps/juju-lite/web/js/views/numbers_charts.js (pure SVG: monotone lines, sparklines, money flow + donut in 3 states, money over time with a Not-in-yet band, area lines, share bars, 0/1/2-6/7+ point rule). numbers.js Money tab rebuilt: 9 tiles, flow + latest film, money over time, views/audience/RPM, where viewers come from, 4 director questions, Studio pipeline + Studio health drawers; new Details tab; freshness bar with Sync now and Bring numbers in (CSV/ZIP to /api/numbers/import, honest line while that route is not built). New test_numbers_charts_137.py (8 tests, a planted overshoot fault is caught).
- Why/verdict: Ambi screenshotted 4 bar charts of zeros. Before YouTube numbers arrive the board shows only real spend, exact uploads and public views; revenue, RPM and profit say Not in yet and are never made up.
- Status/open: needs server lanes C1/C2 for payload.youtube, money_flow and /api/numbers/import; the shell Online button repaints every 25 s (app.js health probe, not this lane).
- Related: runs/juju-lite/panoptics_relay_reav_spec.md sections 3, 5, 6.

---


- Harness: Claude Code (claude-opus-5-5), Fleet C lane FC4A for lead thread 13fdbd46.
- Changed: feat/jlr-137-fc4a-unified-formula-colab-seals @ c741c2b4 (4 commits on 9d73984a, 9 files only). pipeline.make_formula_film/finish_formula_film = swarm -> Seal Desk render -> QC -> steps + ONE pending qc_video approval (dry run / JUJU_PIPELINE_OFFLINE = $0). direct_v2 masters load read-only with qa_frames joined by beat_id; scene edits refuse a finished master (409). Seal hint only from red/orange/yellow seal; 21 min stays 21. Saved Colab URL + JF code + channel voice policy + uploaded WAV reach the swarm. Channel rules split by line in script engine, pods, llm_bridge. Seals version auto-discovered (1.4 pack accepted with no code). chat.js: Colab card (Test & Save / Use for this channel) and Make a 21-minute film about this? chip.
- Why/verdict: law lint 8/8; node check OK; new suite 39 passed, 5 planted faults all caught (runs/fc4a/planted_faults.txt); 13 related suites 325 passed, 1 failed = P5 scriptwriter bundle cap 4520>4112, fails the same on untouched origin/main (pre-existing, prompt_compiler not in lane); UI text economy 7/7.
- Status/open: NOT clicked in a live browser (lane forbade :4800; no scratch server run). FC4B must wire server.py to make_formula_film. Red and orange real masters fail the direct_v2 gate on a leftover Dossier vanity card. Per-user fish config write is a server change. No PR, no merge.
- Related: https://github.com/AmbessaTrades/juju/tree/feat/jlr-137-fc4a-unified-formula-colab-seals

---

<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (claude-opus-5-5), lane FC3 of Fleet C (lead thread 13fdbd46).
- Status-open: no PR, no merge. Backend frame_url on timeline shots still missing (W2-1): 75 of 131 RedSeal tiles are named placeholders, 56 get the source picture on the main checkout. Autopilot tick still runs the old step pipeline (W2-0/W2-3). Server swaps a new channel's Inworld pick to Colab. computer.js still says "-36 dBFS Linux" (other lane). Old Claim / date-picker handlers in ideas.js are now dead no-ops.
- Related: runs/juju-lite/mumu_today_audit_spec.md; walk shots in the session scratchpad fc3/shots.

---

## 2026-12-12 10:55 EAT — TEHUTI — Juju Lite P5 branch now merges cleanly with main: Seals 1.3.5 doctrine and P5 polish both kept

- Harness: Claude Code (claude-opus-5-5), neutral merge reconciler for PR #164.
- Changed: merged origin/main 3aaca11e into feat/jlr-137-p5-mds-prompts-skills-autopolish, now at 4cc59347. Seal skills keep main 1.3.5 Vexian body plus P5 scope, RedSeal Kemetic voice line, vanity-card bans, Done when, Proof; descriptions cut to 160 chars or less. channel_prompts takes main seal/staple fields plus P5 scriptwriter seat. Dropped one duplicate precedence sentence so creative_director stays under its no-growth cap (2486 B, cap 2511).
- Why/verdict: law lint 8/8; skill linter 8/8; corpus audit 97 (bar 95); 6 suites 163 passed. No cap raised.
- Status/open: PR #164 not merged (lead only). Worktree t3-85eb5584 still holds the old local branch at 3069f365.
- Related: PR #159, PR #164.

---

## 2026-12-12 10:51 EAT — TEHUTI — Juju Lite PR #163 reconciled with main (Seals 1.3.5 + P4 bot voice kept)

- Harness: Claude Code (claude-opus-5-5), merge reconciler for Fleet B lead thread 13fdbd46.
- Changed: merged origin/main 3aaca11e into feat/jlr-137-p4-bot-voice-chat-and-wording, head 2bc10c3a. 5 packaging seat specs: plain P4 seat lines and greetings kept; 1.3.5 version, Vexian system prompts and the Clean Framing rule came from main.
- Why/verdict: law lint 8/8, chat.js node check OK, 124 targeted tests passed (incl. Seals 1.3.5 alignment), UI text economy 7/7 after commit.
- Status/open: pushed, no PR merge done; lead merges PR #163.
- Related: https://github.com/AmbessaTrades/juju/pull/163

---

## 2026-12-12 10:44 EAT — TEHUTI — Juju Lite P3: tappable stage previews, Upload Pack, approval quick previews, Feature Map (branch pushed, no PR)
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (claude-opus-5-5), lane P3 of the 1.3.7 polish swarm.
- Why: live probe on scratch :4897 (DB copy merged with P1) found and fixed 6 flaws: voice wav absolute path, Feature Map jump to the wrong channel, phone film pane squeezed to 40 px, craft checks shown as bare dots, not-run shown as look again, missing mix-rules label.
- Open: curtain and upload-pack endpoints come from P1 (lazy, once per film, falls back without them); window.JujuPolish absent (local copy fallback).
- Related: juju-lite, P1 branch feat/jlr-137-p1-curtain-api-and-polish-bench

---

## 2026-12-12 10:37 EAT — TEHUTI — Juju Lite P3: stage previews, curtain peek, 1-tap upload and phone layout built on feat/jlr-137-p3 branch
<!-- type: event -->
**From:** TEHUTI

Juju Lite P3: stage previews, curtain peek, 1-tap upload and phone layout built on feat/jlr-137-p3 branch
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 6b436cf7)
- Ambi's lane asked for interactive 7-stage previews, a Behind the Curtain peek and 1-tap upload across the views. Work was done on feat/jlr-137-p3-views-previews-curtain-polish from origin/main.
- Edited videos.js, ideas.js, approvals.js, numbers.js, computer.js, settings.js, voice_picker.js and added test_p3_views_previews_polish_137.py. Fixed the W5 Settings Voice & Mix privacy text and the lightbox.
- Live probe on a scratch copy of the DB (port 4897) reported 142 pass, 0 fail, 0 console errors, 0 HTTP 400+ at an earlier head. The planted-fault checks caught 7 of 7 faults.
- Phone layout fix: the film pane under the 7 stage rows was squeezed to 40px and hid the stage card. It now scrolls with the page. Final Final-1080p and craft-check wording now read in plain words.
- Open: full pytest suite was restarted at head 5e7a40c1 and was still running when the transcript ends. Branch not yet pushed; no PR opened.
- Files changed: ~/.t3/worktrees/juju/t3-ebf93389-5c988de137e285e4/apps/juju-lite/web/js/views/videos.js; ~/.t3/worktrees/juju/t3-ebf93389-5c988de137e285e4/apps/juju-lite/web/js/views/approvals.js; ~/.t3/worktrees/juju/t3-ebf93389-5c988de137e285e4/apps/juju-lite/web/js/views/ideas.js; ~/.t3/worktrees/juju/t3-ebf93389-5c988de137e285e4/apps/juju-lite/web/js/views/computer.js; ~/.t3/worktrees/juju/t3-ebf93389-5c988de137e285e4/apps/juju-lite/web/js/views/numbers.js; ~/.t3/worktrees/juju/t3-ebf93389-5c988de137e285e4/apps/juju-lite/web/js/views/settings.js; ~/.t3/worktrees/juju/t3-ebf93389-5c988de137e285e4/apps/juju-lite/web/js/voice_picker.js; ~/.t3/worktrees/juju/t3-ebf93389-5c988de137e285e4/apps/juju-lite/test_p3_views_previews_polish_137.py
- Status: in-progress — code and targeted tests done at head 5e7a40c1; full suite still running, not pushed

---

<!-- type: event -->
**From:** MUNGURA

- Harness: Claude Code (claude-opus-5-5), Lane B2 read-only audit for Fleet B lead thread 13fdbd46.
- Changed: wrote runs/juju-lite/mumu_today_audit_spec.md (gitignored). No tracked file, live :4800 or live DB touched; DB facts from a scratch copy.
- Why/verdict: the 3 Formula masters (131/133/142 shots, direct_v2) were stitched outside the app, so they have 0 step rows and 0 approvals. Scenes reads manifest_1080p.json while Formula writes manifest.json, which gives EMPTY_BEAT_PLAN. Autopilot and Ideas run the old step pipeline; Chat runs the swarm but stops before rendering. The swarm Fish voice reads only an env var, so the URL saved in Settings is ignored. Chat seal_hint regex matches "a lot" and forces RedSeal plus abv_v9 on any channel (measured). Clear Test Videos dismisses approvals across users.
- Status/open: units W2-0..W2-7 in the spec. W2-0 (one film door plus back-filling the 3 masters) needs Ambi yes because it writes to the DB. Open: live click-walk, title burned into the masters, llm_bridge Seal hits.
- Related: juju-lite, seals, voice. Start file: runs/juju-lite/mumu_today_audit_spec.md section 0.

---

## 2026-12-12 10:24 EAT — MUNGURA — Juju Lite Numbers: dashboard and Relay docs study written (read-only lane B1)

- Harness: Claude Code (claude-opus-5-5), research sub-agent; no tracked files edited; live :4800 and DB untouched.
- Changed: wrote runs/juju-lite/panoptics_relay_reav_spec.md (gitignored): chart spec, data freshness plan, Relay docs lessons, Fleet C file map.
- Why/verdict: X post holds only 3:11 + 0:30 Relay V2 clips, so minutes 39-55 were never watched; the 6 screenshots are the only Panoptics source. Meter ledger $41.44 all time, 3.5% tied to a film, 0% to a channel. YouTube public feed returned 503 three times at 10:50.
- Status/open: needs one real YouTube Studio export from Ambi as importer fixture; spend_ledger vs meter double-count unprobed; live per-channel spend unread.
- Related: juju, juju-lite numbers

---

## 2026-12-12 10:20 EAT — TEHUTI — Juju Lite P2 1.3.7 closed: full suite 681 passed, one stale lane guard open

- Harness: Claude Code (claude-opus-5-5), lane P2 Emil craft shell + Behind the Curtain.
- Changed: feat/jlr-137-p2-emil-design-eng-shell-and-curtain @ 1de4f885 on 48246462, 12 scope files only. Pushed, no PR.
- Why/verdict: full suite on branch 681 passed, 7 skipped, 1 failed (baseline main 642/7/0). The one failure is test_ux_cohesion_126.py::test_mobile_remote_css_untouched_by_this_lane, an older lane's guard that fails any branch diffing mobile_remote.css; the P2 kickoff mandates that file (reduced motion in all 4 stylesheets). It reads empty after merge. Not edited: outside P2 scope.
- Status/open: lead decides on that guard before merge; palette curtain row lives in PALETTE_ACTION_COMMANDS (nav list pinned at 13/14); 140 colour-only hovers in app.css ungated; slash_commands.py still says 0.8.1 (P4 lane); /api/curtain + scorecard come from P1.
- Related: juju-lite, P1 branch feat/jlr-137-p1-curtain-api-and-polish-bench.

---

## 2026-12-12 10:14 EAT — TEHUTI — Juju Lite P5: craft auto-polish engine, sharper script and storyboard prompts, polished skills and docs (pushed, no PR)

- Harness: Claude Code (claude-opus-5-5), lane P5 of the 1.3.7 heavy polish swarm.
- Changed: branch feat/jlr-137-p5-mds-prompts-skills-autopolish @ 3069f365 on 48246462. New apps/juju-lite/craft_polisher.py ($0, stdlib): repo audit, prompt polish that never grows, script craft score, beat-plan auto-polish. Wired into prompt_compiler, chapter_swarm_director, longform_script_engine, storyboard_director, vision_art_director, orchestrator_flow (advisory). Script laws: concrete scene in 8s, named anchor by 20s, anchor every 90-120 words, Act 1 image returns. Earned-subtext ladder for pictures. 8 skills, 6 J-Stack seats, CANON, UNDER-2H and UX docs polished. skill_linter: lenient parser plus craft warnings.
- Why/verdict: Ambi asked to polish every MD, system prompt and skill and auto-polish beyond yesterday. Measured: markdown audit 20 to 100 (Judged: negation guard skips ban lines); 7-pod wire 40,656 to 40,620 B; pod system 756 to 752 B; long-form system Red 9215 to 9174 B; every compiled bundle at or below main. Kemetic voice on RedSeal only.
- Status/open: law lint 8/8; 30 new tests plus 239 passed / 2 skipped on the wire suites; 144 passed on studio suites. Open: pins-check exit 1 and the jstack ep_forget90 fixture failure were already on main; server.py still uses the strict skill parser (lenient one unwired, out of scope); the 4.6 min render claim has no receipt; Curtain drawer and Upload Pack are not on main.
- Related: apps/juju-lite/test_p5_autopolish_prompts_skills_137.py, docs/UNDER-2H-PRODUCTION-PLAYBOOK.md

---

## 2026-12-12 10:08 EAT — TEHUTI — Juju Lite P4 1.3.7: bots speak one studio voice, Studio Director brings it together, curtain peek in chat (pushed, no PR)

- Harness: Claude Code (claude-opus-5-5), lane P4 bot voice + chat wording.
- Changed: feat/jlr-137-p4-bot-voice-chat-and-wording @ 684e7282 on 48246462. 27 seat specs + 9 teams get plain seat lines, a greeting each, and an answer-first voice. The Studio Director briefing covers packaging, script/voice, storyboard, render and approvals in one picture. 0.8.1 is gone from slash commands, Seal labels and tool copy, and spend counts up. db.migrate_polish_bot_voice_137 is the new startup migration. chat.js adds a collapsed Behind the curtain peek, Next Move chips and a CLASSIC pill.
- Why-verdict: Ambi asked for polish on how the bots speak and present. Verified: full juju-lite suite 652 passed (the only failure was a mid-run edit race, and the file passes 11/11 at head); 8 named files 118 passed; law lint 8/8; 5 planted faults caught. On a live-DB copy only label fields changed; user messages, memories and lessons stayed byte-identical. Headless Chrome on scratch :4937 at 1440x900 and 390x844 showed 0 console errors and no sideways scroll.
- Status-open: no PR (lead merges). The CSS/sw.js cache bump is out of scope. The server does not send greeting, so chat.js keeps a copy pinned by the test.
- Related: apps/juju-lite/test_p4_bot_voice_and_chat_137.py

---

## 2026-12-12 10:00 EAT — TEHUTI — Juju Lite P2 polish: Behind the Curtain drawer, press feedback and keyboard shortcuts pushed to branch
<!-- type: event -->
**From:** TEHUTI

Juju Lite P2 polish: Behind the Curtain drawer, press feedback and keyboard shortcuts pushed to branch
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 78408c1d)
- Lane P2 brief: make Juju Lite feel like a joy and add a quiet 'Behind the Curtain' studio drawer. Branch cut from origin/main 48246462.
- CSS: nine sticky hover lifts moved behind a mouse-only query; new ease tokens added; press feedback now beats hover, and reduced motion cancels squeezes and lifts.
- Shell: rail pill and phone More entry open the curtain drawer; command palette gets Behind the Curtain and Keyboard Shortcuts; '.', '?', 'g f' and 'g k' keys added.
- Verified: new test_p2_emil_craft_polish_137.py passes 36/36; 3 of 3 planted faults caught; law lint 8/8; live headless click walk at 1440x900 and 390x844 passed 23 checks.
- Pushed 0e7ef82b and 1de4f885 to feat/jlr-137-p2-emil-design-eng-shell-and-curtain. Open: the full Juju Lite suite on the branch has not run yet; the baseline run was about 77% done.
- Files changed: ~/.t3/worktrees/juju/t3-1664aaf3-a48ea5b512907716/apps/juju-lite/web/styles/app.css; ~/.t3/worktrees/juju/t3-1664aaf3-a48ea5b512907716/apps/juju-lite/web/styles/tokens.css; ~/.t3/worktrees/juju/t3-1664aaf3-a48ea5b512907716/apps/juju-lite/web/styles/responsive.css; ~/.t3/worktrees/juju/t3-1664aaf3-a48ea5b512907716/apps/juju-lite/web/styles/mobile_remote.css; ~/.t3/worktrees/juju/t3-1664aaf3-a48ea5b512907716/apps/juju-lite/web/js/app.js; ~/.t3/worktrees/juju/t3-1664aaf3-a48ea5b512907716/apps/juju-lite/web/js/modals.js; ~/.t3/worktrees/juju/t3-1664aaf3-a48ea5b512907716/apps/juju-lite/web/js/state.js; ~/.t3/worktrees/juju/t3-1664aaf3-a48ea5b512907716/apps/juju-lite/test_p2_emil_craft_polish_137.py
- Status: in-progress — code pushed and live-checked; full branch test suite still pending

---

## 2026-12-12 09:50 EAT — TEHUTI — Juju Lite P4: one studio voice for the 27 bots, 0.8.1 wording cleared, chat curtain and chips added
<!-- type: event -->
**From:** TEHUTI

Juju Lite P4: one studio voice for the 27 bots, 0.8.1 wording cleared, chat curtain and chips added
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 082d27b8)
- Ambi asked: "Polish. The full Suite. Of buttons features. Map wording how the Bots speak... How they bring it all together?" Agent branched from origin/main and rewrote seat lines for all 27 bots and 9 teams.
- Removed legacy 0.8.1 and MonthlyBudget wording across slash_commands, seed, seals_bridge, llm_bridge, tools_engine, enforcers, pipeline and chat.js, keeping file paths unchanged. Added a 1.3.7 migration in db.py.
- Added chat.js curtain peek, next-move chips on the latest Director reply only, seat greetings, a CLASSIC pill, and plain-text thread previews. A new test caught a mid-line markdown leak, which was fixed.
- Verified: juju law lint 8/8; live-DB copy showed only label fields changed, with user messages, memories and lessons byte-identical; screen walk at desktop and phone sizes with no console errors.
- Open: the full pytest suite was still running at the end and no result was reported. The commit command was issued but its output was not shown.
- Files changed: ~/.t3/worktrees/juju/t3-ccef7503-348ca6752e0316fb/apps/juju-lite/agents_roster.py; ~/.t3/worktrees/juju/t3-ccef7503-348ca6752e0316fb/apps/juju-lite/db.py; ~/.t3/worktrees/juju/t3-ccef7503-348ca6752e0316fb/apps/juju-lite/seed.py; ~/.t3/worktrees/juju/t3-ccef7503-348ca6752e0316fb/apps/juju-lite/slash_commands.py; ~/.t3/worktrees/juju/t3-ccef7503-348ca6752e0316fb/apps/juju-lite/seals_bridge.py; ~/.t3/worktrees/juju/t3-ccef7503-348ca6752e0316fb/apps/juju-lite/llm_bridge.py; ~/.t3/worktrees/juju/t3-ccef7503-348ca6752e0316fb/apps/juju-lite/web/js/views/chat.js; ~/.t3/worktrees/juju/t3-ccef7503-348ca6752e0316fb/apps/juju-lite/test_p4_bot_voice_and_chat_137.py
- Status: in-progress — branch work and checks done; full pytest suite result still pending

---


- Harness: Claude Code (claude-opus-5-5), lane W6-FINAL-ZERO-FAIL.
- Changed: feat/jlr-126-w6-final-zero-fail-and-privacy @ 122efe44 on 0b7c2f0c. Vault line counts packs not folder versions; migrate_gold_cleanup_136 cleans stale bot vault lines in every chat, film owner label Seals 0.8.1, R-T10C1 lesson; reply templates stop writing 0.8.1. /api/computer/vault + /api/seals/catalog scoped to a non-admin viewer's own channels/Seals; Settings > Channels draws only her Seal cards (fail closed while loading). sw gold-5. 4 stale test pins fixed. New test_w6_final_privacy_and_cleanup_126.py (9 checks, red on main).
- Related: runs/juju-lite/w5_final_shots/GRILL_REPORT.md

---

## 2026-12-12 05:52 EAT — TEHUTI — Juju Lite W5-GRILL-UX: final live-browser grill clean, 7 screen flaws fixed (branch pushed, no PR)

- Harness: Claude Code (claude-opus-5-5), lane W5-GRILL-UX.
- Related: runs/juju-lite/w5_final_shots/GRILL_REPORT.md

---

## 2026-12-12 05:51 EAT — TEHUTI — Juju Lite grill on scratch :4896: fixed 6 UI flaws, pushed 2 commits to a feature branch, no PR
<!-- type: event -->
**From:** TEHUTI

Juju Lite grill on scratch :4896: fixed 6 UI flaws, pushed 2 commits to a feature branch, no PR
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session a6b79430)
- Verified: browser grill pass 4 reported 300 of 300 checks passing with 0 console, HTTP and page errors. 7 new tests fail on clean main and pass on the branch. JS syntax check passed on 18 of 18 files.
- Pushed commits d0ce34ad and 37b0f0d2. Full pytest run: 672 passed, and 10 failing tests were also red on main. The final full run was still going when the transcript ended, so its result is unverified.
- Still open: wait for the final pytest result; GRILL_REPORT.md is written in w5_final_shots. Seal and TN assets were copied into the worktree because the media door refuses paths outside the repo.
- Files changed: ~/.t3/worktrees/juju/t3-f7c9de54-785de1811bc4a920/apps/juju-lite/web/js/state.js; ~/.t3/worktrees/juju/t3-f7c9de54-785de1811bc4a920/apps/juju-lite/web/js/views/computer.js; ~/.t3/worktrees/juju/t3-f7c9de54-785de1811bc4a920/apps/juju-lite/web/js/views/ideas.js; ~/.t3/worktrees/juju/t3-f7c9de54-785de1811bc4a920/apps/juju-lite/web/js/modals.js; ~/.t3/worktrees/juju/t3-f7c9de54-785de1811bc4a920/apps/juju-lite/web/js/views/settings.js; ~/.t3/worktrees/juju/t3-f7c9de54-785de1811bc4a920/apps/juju-lite/web/styles/responsive.css; ~/.t3/worktrees/juju/t3-f7c9de54-785de1811bc4a920/apps/juju-lite/test_w5_grill_ux_126.py; runs/juju-lite/w5_final_shots/GRILL_REPORT.md
- Status: in-progress — fixes committed and pushed, browser grill green, final full pytest run not yet confirmed

---

## 2026-12-12 04:26 EAT — TEHUTI — Juju Lite W4-VERSION-3CH: one VERSION file 1.3.6, 3:18 AM screen cleanup, morning 3-channel proof (pushed, no PR)

- Harness: Claude Code (claude-opus-5-5).
- Changed: feat/jlr-126-w4-version-136-and-3ch-morning-proof @ 9e07689e. VERSION + scripts/bump_version.py; db.migrate_gold_cleanup_136 (Studio Director + 3 seat lines, thread subtitles, Dec 9 welcome cards, cap metrics to Spent so far); footer and Visual Look read Formula · <Seal>; Studio Director card counts channel lessons and memories; new test_morning_3channel_multiuser_126.py.
- Status-open: backend still reports 1.2.6 (law lint L_VERSION_126 and 3 tests pin it; needs THRESHOLD CHANGE PR); Settings pill text pinned to "Juju Lite · Formula 1.3" by a W2 test, so the version is only in its tooltip; installed app may need sw cache bump.
- Related: gates 61/61, wider suite 199/199, law lint 8/8.

---

## 2026-12-12 04:25 EAT — TEHUTI — Juju Lite 1.3.6: single VERSION file, stale 3:18 AM items cleaned, 3-channel morning test added
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.3.6: single VERSION file, stale 3:18 AM items cleaned, 3-channel morning test added
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 957a41d8)
- Ambi asked for one version source (apps/juju-lite/VERSION = 1.3.6) plus a bump helper, so versions stop being hunted across files. Added scripts/bump_version.py with --print and --bump.
- Added an idempotent migrate_gold_cleanup_136 in db.py, run on startup and also in seed.py as the last step. It fixes stale welcome cards, the Studio Director line and the Carrying card. A second run changes nothing.
- Open: the law lint pins '1.2.6' in index.html and app.js, so the package tag stays 1.2.6 while the visible title shows 1.3.6. The wider studio test run was still going in the background when the work stopped.
- Files changed: ~/.t3/worktrees/juju/t3-0d65fc43-fd68387d1092c3fd/apps/juju-lite/VERSION; ~/.t3/worktrees/juju/t3-0d65fc43-fd68387d1092c3fd/scripts/bump_version.py; ~/.t3/worktrees/juju/t3-0d65fc43-fd68387d1092c3fd/apps/juju-lite/db.py; ~/.t3/worktrees/juju/t3-0d65fc43-fd68387d1092c3fd/apps/juju-lite/seed.py; ~/.t3/worktrees/juju/t3-0d65fc43-fd68387d1092c3fd/apps/juju-lite/web/js/views/chat.js; ~/.t3/worktrees/juju/t3-0d65fc43-fd68387d1092c3fd/apps/juju-lite/web/js/views/settings.js; ~/.t3/worktrees/juju/t3-0d65fc43-fd68387d1092c3fd/apps/juju-lite/web/index.html; ~/.t3/worktrees/juju/t3-0d65fc43-fd68387d1092c3fd/apps/juju-lite/test_morning_3channel_multiuser_126.py
- Status: in-progress — branch feat/jlr-126-w4-version-136-and-3ch-morning-proof pushed; no PR opened; wider studio test run still pending

---


- Harness: Claude Code (claude-opus-5-5), lane W3-GOLD.
- Why-verdict: Measured: browser gauntlet on scratch :4898 (DB copy) 254 checks, 0 fail, 0 console/page errors, 0 4xx/5xx, 140 shots in runs/juju-lite/gold_morning_shots/. pytest apps/juju-lite 563 passed, 2 skipped; text economy 7/7 on HEAD; law lint 8/8; node --check 18/18.
- Related: juju-lite, docs/JUJU-LITE-UX-ARCHITECTURE.md

---

<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session a93735e6)
- Ambi's brief: zero P0s, zero console errors, zero 500s, no overflow, full suite green, every screen checked by eye. Work on branch feat/jlr-126-w3-final-gold-gauntlet, no PR, no merge.
- Root-caused the order-dependent test failure: bench_jlr.measure() left JUJU_LITE_DB pointing at its bench DB. Fixed it to restore env; the failing order now passes 316/316.
- Still open: full apps/juju-lite suite was still running at handoff; the pins-check failure on skill packs (ghost-onions, pr-gauntlet) predates these changes; push and day log not yet done.
- Files changed: ~/.t3/worktrees/juju/t3-fd4a70be-42e117adf0664506/apps/juju-lite/server.py; ~/.t3/worktrees/juju/t3-fd4a70be-42e117adf0664506/apps/juju-lite/bench_jlr.py; ~/.t3/worktrees/juju/t3-fd4a70be-42e117adf0664506/apps/juju-lite/seed.py; ~/.t3/worktrees/juju/t3-fd4a70be-42e117adf0664506/apps/juju-lite/web/js/views/computer.js; ~/.t3/worktrees/juju/t3-fd4a70be-42e117adf0664506/apps/juju-lite/web/js/views/settings.js; ~/.t3/worktrees/juju/t3-fd4a70be-42e117adf0664506/apps/juju-lite/test_w3_gold_gauntlet_126.py; ~/.t3/worktrees/juju/t3-fd4a70be-42e117adf0664506/docs/JUJU-LITE-UX-ARCHITECTURE.md; ~/.t3/worktrees/juju/t3-fd4a70be-42e117adf0664506/apps/juju-lite/test_seals_packaging_bridge_126.py
- Status: in-progress — fixes committed locally; full suite, push and day log still pending

---

## 2026-12-12 02:21 EAT — TEHUTI — Juju Lite W2-2 follow-up: loop guards release on load, head now 241f6ca6 (pushed)

- Harness: Claude Code (claude-opus-5-5), lane W2-2. Supersedes the 92fec32d head in the 02:10 entry.
- Changed: feat/jlr-126-w2-settings-numbers-craft-gold @ 241f6ca6 (pushed, no PR). Auto-load guards now release a key once its data is loaded (so a later cache clear refetches once); first open of Settings with no tab set lands on Craft & Laws and draws; Voice card reads "Not measured · Refresh to check again" instead of a forever "Checking"; unpriced $0 ledger rows read Not measured.
- Why-verdict: Measured on scratch :4897 (scratch DB copy): idle Numbers rebuilds 0/10 s, voice cache clear -> exactly 1 GET /api/voice/status then settles; pair calls 1/1/1. Gates at 241f6ca6: node --check 3/3, law lint 8/8, kickoff suite + new test file 107 passed. test_ux_cohesion_126 line 311 (spendBudgetUsd == 50) still fails, same as on main, waits for W2-1.
- Status-open: Paused lanes block under Helpers is in code (settings.js:3129) and tested, not yet seen on screen. No PR opened (lead's call). Scratch server stopped; :4800 never touched.
- Related: juju, juju-lite, W2-1 backend lane.

---

## 2026-12-12 02:15 EAT — TEHUTI — Juju Lite W2-3: Ideas, Approvals, Computer and Videos polish pushed (no PR)
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (claude-opus-5-5), lane W2-3.
- Changed: branch feat/jlr-126-w2-ideas-approvals-computer-videos-gold @ b320be64 (3 commits on bc735547; 5 files only: ideas.js, approvals.js, computer.js, videos.js, new test_w2_views_polish_126.py). One CSP-safe capture listener replaces every inline onerror; one Make Film + length pill (21m + panel length) per card; money-lever badges on approvals; Clear Test Videos asks first; phone button -> Computer > Remote; one Needs Fix toast; finished master hides Run next step and pilot/storyboard need a second tap; fake [guard]/[ear] log lines gone; Mac memory chip reads /api/health; Formula naming; List/Calendar copy.
- Why/verdict: Measured on a scratch DB copy at :4899 (headless Brave, 1440 and 390): CSP console errors 0 on both (dogfood: 309); broken thumbnails retried 1+3 times (handler now runs); Needs Fix with the real POST = 1 toast while memory_saved was broadcast; first pilot tap sends 0 requests; Clear Test Videos first tap sends 0. Tests: kickoff line 46 passed; law lint 8/8; spend_ledger unchanged.
- Status/open: (1) /api/health has no memory field -> Mac chip hidden until server.py adds system.memory (server lane). (2) Pill is 21m + panel length, not 20m/30m: 21m pinned by test_ux_cohesion/test_guided_steps, and the 21m door cannot carry vault C1/C2/C3. (3) Not done: approvals lever sort, "Approve script -> voice" copy, Computer tab renames. (4) Baseline failure test_scorecard_uses_only_sourced_numbers (numbers.js) unchanged. Lead opens PR/merges; main moved to c2cb2bf1 since branching.
- Related: runs/juju-lite/overnight_dogfood_report.md, runs/juju-lite/ux_gold_blueprint.md

---

## 2026-12-12 02:14 EAT — TEHUTI — Juju Lite W2-4: Studio Pulse, archive search, per-person theme, phone polish (branch pushed)

- Harness: Claude Code (claude-opus-5-5), Wave-2 lane W2-4.
- Changed: branch feat/jlr-126-w2-pulse-search-chat-css-gold @ f186684f (pushed, no PR). 8 files: app.js, modals.js, views/chat.js, guide.js, app.css, responsive.css, sw.js (gold-2), new test_w2_shell_pulse_search_css_126.py (15 tests).
- Status-open: test_gold_design_system_pwa_126.py:140 pins gold-1 and needs a lead countersign to read gold-2; test_scorecard_uses_only_sourced_numbers already fails at the base commit; GET /api/pulse does not exist on the server yet (404, falls back to local); Settings Account theme buttons (settings.js) still write the shared profile.
- Related: runs/juju-lite/overnight_dogfood_report.md, ux_gold_blueprint.md §3.4-3.5.

---

## 2026-12-12 02:10 EAT — TEHUTI — Juju Lite W2-2: Numbers and pairing loops stopped, Settings 15 to 8, Money cards (pushed, no PR)

- Harness: Claude Code (claude-opus-5-5), lane W2-2.
- Changed: branch feat/jlr-126-w2-settings-numbers-craft-gold @ 92fec32d (from origin/main bc735547). Files: web/js/views/settings.js, web/js/views/numbers.js, web/js/state.js, new test_w2_settings_numbers_gold_126.py (19 tests).
- Status/open: no PR, no merge. Velocity and unit-economics cards read W2-1 server fields when they land; until then speed and voice cost show Not measured. The kickoff label OS Window <=25% has no source in the matrix (it says 15-20% per seal); the card shows the real shares.
- Related: runs/juju-lite/overnight_dogfood_report.md P0-2, P0-3, P1-11, P2-14; ux_gold_blueprint.md sections 2, 3.1, 3.2.

---

## 2026-12-12 01:37 EAT — TEHUTI — Juju Lite overnight dogfood audit: read-only report with 35 defects (8 P0, 12 P1, 15 P2)
<!-- type: event -->
**From:** TEHUTI

Juju Lite overnight dogfood audit: read-only report with 35 defects (8 P0, 12 P1, 15 P2)
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 1f8e463b)
- Lane R6 asked for a read-only QA sweep of Juju Lite, with no tracked source edits and no new branch. Checked the wiring, ran a scratch DB copy on :4899, and walked desktop plus 390x844 mobile.
- Report written to runs/juju-lite/overnight_dogfood_report.md with file:line anchors at HEAD f4f6158e. Top findings: Numbers re-renders about 225 times a second while idle, and the pairing request loops (382 failed requests in 5 seconds).
- Confirmed 500s on Computer vault, Computer Files and Video Steps Scenes. Skill discovery returns 400 on one bad skill file. About 90 SVG links in Ideas return 403. Strict mobile overflow check on the 4 main tabs found none.
- Mistake: a sweep click on 60s Pilot overwrote 4 preview files and storyboard/receipt JSON in runs/juju-lite/videos/vid_redseal_20m/pilot_60s. The run was offline with no model call, but the originals were not recovered. Writes were blocked afterwards.
- Scratch server stopped; live :4800 and the tunnels were not touched. Still open: the defects are reported only, nothing fixed.
- Files changed: runs/juju-lite/overnight_dogfood_report.md; runs/juju-lite/videos/vid_redseal_20m/pilot_60s/voice_60s.wav; runs/juju-lite/videos/vid_redseal_20m/pilot_60s/audio_60s.wav; runs/juju-lite/videos/vid_redseal_20m/pilot_60s/storyboard.json; runs/juju-lite/videos/vid_redseal_20m/pilot_60s/pilot_receipt.json
- Status: complete — report written and checked against HEAD f4f6158e; 4 pilot preview files were overwritten and not restored.

---

## 2026-12-12 01:27 EAT — TEHUTI — Juju Lite overnight dogfood report: 8 P0, 13 P1, 12 P2 (Lane R6, read-only)

- Harness: Claude Code (claude-opus-5-5), Lane R6 read-only critic.
- Changed: runs/juju-lite/overnight_dogfood_report.md + runs/juju-lite/dogfood_shots/ (99 PNG). No tracked file edited. Disclosed: sweep run 1 clicked "60s Pilot" on the scratch server and overwrote 4 preview files in runs/juju-lite/videos/vid_redseal_20m/pilot_60s/ (offline, no model call); after that every write was blocked in-browser.
- Status/open: dead-click sweep not trustworthy until the two loops are fixed; response-key audit and parametrised GETs not done. Live :4800, tunnels and meter files unchanged (Measured).
- Related: Juju Lite 1.2.6, Wave 2 polish.

---

## 2026-12-12 01:18 EAT — TEHUTI — Juju Lite R4: gold pass on Ideas, Approvals and Computer Remote

- Harness: Claude Code (claude-opus-5-5), lane R4 worker.
- Changed: ideas.js (Start From Your Own Idea bar -> 21m film on channel Seal, 3-up C1/C2/C3 concept cards with Seals version + measured echo, in-place lightbox + Escape, channel-switch reset, 0.8.1 labels gone), approvals.js (inline Needs Fix + F key + footer hint, spend wording), computer.js (Cross-City state pill, Copy Cross-City Link with Copied, Her Laptop / Ambi's Phone / the Phone cards), new test_gold_ideas_approvals_computer_126.py.
- Why/verdict: Ambi's 100x gold refinement; fixed real bugs: 3-up fields dropped, donor shown as [object Object].
- Status/open: branch feat/jlr-126-gold-ideas-approvals-computer @ 34b83f20 pushed, no PR. Gates 71 passed, law lint 8/8. Open: a second learning toast stacks beside the Needs Fix line (not in R4 files).
- Related: runs/pr/r4-gold-ideas-approvals-computer/RECEIPT.md

---

## 2026-12-12 01:13 EAT — TEHUTI — Juju Lite: past LOT videos on Calendar, Board, List and Steps with a month jumper (R2)

- Harness: Claude Code (claude-opus-5-5), lane R2.
- Changed: branch feat/jlr-126-lot-archive-calendar-and-views @ b554eafd (pushed, no PR). /api/archive/notion?enrich=1 adds calendar_date/year/month/origin/board_col + calendar_index + years; videos.js shows the 462 Notion LOT rows as "Not made here" on Calendar (month jumper, max 3 per day), Board (off by default, 12 per column), List (year pills), Steps (read-only record). LOT only. Also fixed: an open History squeezed the List table to 2px.
- Why/verdict: Ambi asked to see past LOT videos across the Videos views and jump back by month/year.
- Verified: 76 pytest passed (5 files), law lint 8/8, node --check; clicked on a scratch copy (:4812) at 1440x900 and 390x844: May 2024 shows past videos, record opens, Ardhi shows none.
- Status/open: plain endpoint shape kept (an older test pins it), so the new fields need enrich=1. By due date the years are 18/141/114/189; by created date they are 20/141/112/189.
- Related: apps/juju-lite/test_lot_archive_views_126.py

---

## 2026-12-12 01:08 EAT — TEHUTI — Juju Lite R3: budget countdowns removed, count-up spend live on branch (corrects heading of entry above)

- Harness: Claude Code (claude-opus-5-5), lane R3. The entry above has a broken heading (literal %Y); this one replaces it.
- Changed: feat/jlr-126-remove-monthly-budget-and-brain-ux, 2 commits (633375af + df091a61), pushed, no PR.
- Verified: node --check 5/5; law lint 8/8; pytest 29/29 + 50/50 neighbours; edited Settings/Numbers renderers executed in node with no error and count-up figures.
- Open: live screen unseen (sign-in); pipeline.py still pauses at $50 workspace / $25 channel caps with no knob; 2 Formula files missing.
- Related: juju, jlr-126

---

## 2026-12-12 01:06 EAT — TEHUTI — Wired the real Formula 1.2.6 brain into Juju Lite seats, scripts and chapter pods
<!-- type: event -->
**From:** TEHUTI

Wired the real Formula 1.2.6 brain into Juju Lite seats, scripts and chapter pods
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 2299021d)
- Ambi's ask: fix the stale Dec 9 seat instructions (storyboarder, video_editor, qc_checker, packaging) and link the real sorcery docs and JSONs to the seats that own them.
- Done: a Formula migration in db.py, re-seed made stable (zero writes on restart in a fresh-DB test), the 20m longform arc moved to the 7-act blueprint, and the style guide now always loads in the script engine.
- Done: chapter pod prompts get Formula craft lines, and the topic cleaner handles casual lead-ins like "hey let's make a video about...".
- Verified: 16/16 new tests in test_real_brain_wiring_126.py pass, and a planted fault in longform_script_engine.py was caught by 2 tests before restore. Baseline on origin/main was 88 passing.
- Open: the full apps/juju-lite suite was still running at commit dbc85af3 when the transcript ends, and the push to origin is not confirmed. No PR, no merge, per the brief.
- Files changed: ~/.t3/worktrees/juju/t3-bed5ec06-8512ff9fd972c09e/apps/juju-lite/db.py; ~/.t3/worktrees/juju/t3-bed5ec06-8512ff9fd972c09e/apps/juju-lite/seed.py; ~/.t3/worktrees/juju/t3-bed5ec06-8512ff9fd972c09e/apps/juju-lite/longform_script_engine.py; ~/.t3/worktrees/juju/t3-bed5ec06-8512ff9fd972c09e/apps/juju-lite/chapter_swarm_director.py; ~/.t3/worktrees/juju/t3-bed5ec06-8512ff9fd972c09e/apps/juju-lite/orchestrator_flow.py; ~/.t3/worktrees/juju/t3-bed5ec06-8512ff9fd972c09e/apps/juju-lite/pipeline.py; ~/.t3/worktrees/juju/t3-bed5ec06-8512ff9fd972c09e/apps/juju-lite/test_real_brain_wiring_126.py
- Status: in-progress — code committed at dbc85af3; full suite run and push to origin still pending

---

## 2026-12-12 00:21 EAT — TEHUTI — P1 Seals 1.2.6: candidate links now live on the running Juju Lite (:4800)
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (claude-opus-5-5), sub-agent P1. Supersedes the "404 until restart" line in the entry above.
- Changed: del_p1126_{red,orange,yellow} candidates/best_url/strip_url now use /api/media/file?path=runs/juju-lite/videos/<vid>/thumbnails/*.jpg (preview_url kept beside); manifests carry the new #1 title_gate and the measured plate/title word overlap (only yellow C1 shares "you").
- Verified: 15/15 stored links 200 on live :4800; 3 strips and yellow C1 eyed; law lint 8/8; git status = start baseline.
- Status/open: app screen behind Ambi's sign-in not seen; orange/yellow channel links are M2's (confirm); Pinterest licence risk; red quote plates 5/6 mismatched.
- Related: juju, seals. Start file: runs/longform-20m/redseal/packaging/upload_pack.md

---

## 2026-12-12 00:08 EAT — TEHUTI — Juju Lite: 462-row Notion History in List, 3-tab + modal, one Studio Director chat door (P3)
- Harness: Claude Code (claude-opus-5-5), sub-agent P3. Branch feat/jlr-126-notion-archive-and-lean-studio, head 4546260f, pushed; no PR.
- Changed: apps/juju-lite/{server.py, web/js/modals.js, web/js/views/videos.js, web/js/views/chat.js, web/styles/app.css} + new test_notion_archive_and_lean_studio_126.py (32 tests). /api/archive/notion(+thumb), /api/youtube/oembed, /api/videos/from-youtube; PATCH keeps scheduled_publish_at; WAV field gone from +.
- Verified: 116 passed on the 7 named suites + 58 on seals-bridge/6bot/bench; law lint 8/8; live server copy at 1440x900 + 390x844: History shows 462 rows (375 with covers), Calendar + scheduled the OrangeSeal film to 2026-12-16T19:30, + New Channel created one with no YouTube sign-in.
- Open: seal title list empty on the worktree server only (vault check fails there; live :4800 passes). YouTube link not tried against real youtube.com (mocked in tests).

---

## 2026-12-12 00:03 EAT — TEHUTI — Notion 462-row archive folded into Juju Lite List view; 3-tab + modal and Studio Director chat door built
<!-- type: event -->
**From:** TEHUTI

Notion 462-row archive folded into Juju Lite List view; 3-tab + modal and Studio Director chat door built
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session dd5542e5)
- Ambi asked for the 462 Notion LOT rows and 379 local thumbnails to fold into Juju Lite's List view, a crisp Title + 16:9 TN + Status, with no bloat.
- Done: archive, thumbnail, oEmbed and from-YouTube endpoints in server.py; PATCH now accepts scheduled_publish_at; 3-tab + modal rewritten; History grid and Formula column added in videos.js; Studio Director front door with collapsed Specialists in chat.js; CSS appended.
- Verified: new test suite (27 pass, run in pytest and real node exports). Live server on a scratch copy of the Notion export showed 462 rows and screenshots were checked. Fixed a hidden button, empty cover placeholder and 'Supervisor' label.
- Open: the seven-suite run was still going, and the seals-bridge suite, AGENTS.md studio gates and the git push had not run yet. Seal title list is empty only on this worktree server (env issue, per agent).
- Files changed: ~/.t3/worktrees/juju/t3-81b681c5-deca3dd95575d00e/apps/juju-lite/server.py; ~/.t3/worktrees/juju/t3-81b681c5-deca3dd95575d00e/apps/juju-lite/web/js/modals.js; ~/.t3/worktrees/juju/t3-81b681c5-deca3dd95575d00e/apps/juju-lite/web/js/views/videos.js; ~/.t3/worktrees/juju/t3-81b681c5-deca3dd95575d00e/apps/juju-lite/web/js/views/chat.js; ~/.t3/worktrees/juju/t3-81b681c5-deca3dd95575d00e/apps/juju-lite/web/styles/app.css; ~/.t3/worktrees/juju/t3-81b681c5-deca3dd95575d00e/apps/juju-lite/test_notion_archive_and_lean_studio_126.py
- Status: in-progress — code and 27 new tests done; full seven-suite run, seals-bridge suite, AGENTS.md gates and push still pending

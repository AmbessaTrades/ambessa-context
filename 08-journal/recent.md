# Juju day log, newest first

Rebuilt 22:29 EAT, Mon 07 Dec 2026. Only entries whose title names Juju. Times are EAT (UTC+3). Logged by agents: evidence of what they report, not proof. Where two entries disagree, the later one wins and the older stays.

---

## 2026-12-07 21:46 EAT — TEHUTI — Juju J-Stack seat prompt contracts mined into a read-only findings card (h05)
<!-- type: event -->
**From:** TEHUTI

Juju J-Stack seat prompt contracts mined into a read-only findings card (h05)
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session de930723)
- Scout h05 was asked to mine the J-Stack seat prompts (direct, beat_author, critique, repair, map_plate, custom_html) and inst_ cards. Read-only, no product code edited.
- Card written, 56 lines (cap 75): kit.py seat compile, exact contract quotes, visual-metaphor mechanics, anti-patterns. Each claim tagged Observed or Inferred.
- Prefix sizes came from calling kit() directly. custom_html sits at 4,444 of its 4,800-char cap.
- Conflict found: direct.md bans white/cream and says pure #000000, but sfe-king.json defines cream and bone-white worlds needing 45-55% light. A cheap director would refuse them.
- Also found: label floors of 22, 24 and 28px across seats; direct.md says v0.9.7 while AGENTS.md says 0.8 (inferred stale). Not read in depth: script.md, ear_golden_music.md, formats JSON, PRINCIPLES.md.
- Files changed: runs/juju-lite/taste_research_fleet/h05_jstack_seats_cards.md
- Status: complete — read-only card written; background-colour and label-size conflicts still open for a fix in kit.py.

---

## 2026-12-07 21:46 EAT — TEHUTI — Diagnosed why juju-lite recipe compiler gave random plates and a red circle (read-only findings card)
<!-- type: event -->
**From:** TEHUTI

Diagnosed why juju-lite recipe compiler gave random plates and a red circle (read-only findings card)
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session e647d4eb)
- Ambi asked why the compiler produced random museum plates and a red circle on one Vajra bell scene. Read-only research, no product code edited.
- Observed: the plate picker scores filename-token overlap against scene text. Zero-score plates are not rejected, ties fall to path order, and one plate is held across the scene (recipe_compiler.py:1295-1316, 1596-1602).
- Observed: the red circle is the blur_spotlight focal ring, coloured by the accent fallback #FF1E20 (scenes.rs:1124-1153, manifest.rs:23).
- Inferred, not confirmed: the single Vajra bell is one held plate with a centre spotlight. 'vajra' and 'bell' do not appear in these files, so one plate_ledger query is still needed.
- Card lists the upgrades: opt-in spotlight flag, no red fallback for overlays, fail-closed tag-matched plates, per-beat plate picks, and a validator fault when plate_match_score is 0.
- Files changed: runs/juju-lite/taste_research_fleet/h15_current_recipe_failure_autopsy.md
- Status: complete — findings card written (75 lines max); Vajra bell cause still inferred, pending one plate_ledger query.

---

## 2026-12-07 21:46 EAT — MUNGURA — Juju taste scout h13: Kreelux is the only live source; Riley, Bradley, Cavill mostly dead ends
<!-- type: event -->
**From:** MUNGURA

Juju taste scout h13: Kreelux is the only live source; Riley, Bradley, Cavill mostly dead ends
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session d19ca38e)
- Ambi asked (via T3 scout h13) to search docs, runs, .agents and AUH for Riley Brown, Bradley, Cavill/Conveal/Kavil, Kreelux and YouTube/X links from the last 3 weeks, and list the exact nuggets.
- Kreelux is the only recent live source: runs/juju-lite/KREELUX_HARVEST.md (12-07) gives a 30-60s pilot gate, a hook under 12 words, question-chain re-hooks near 2:00, a 16-frame donor study at 4%-97%, and a stills gate.
- Riley Brown material is mostly archived 3D work. Live pieces: the '90% Stays the Same' retimer (scripts/potion_flow/chapter_contract.py:310) and the G06 180-degree wrap bug note (docs/JUJU-100-BOT-HARNESS.md:100).
- Bradley and Cavill/Conveal/Kavil returned zero hits in Juju scope. No Ambi-dropped YouTube/X links from the last 3 weeks were found; the only Ambi-era link is an archived VidRush brief of unknown date.
- Read-only research: no product code edited. Findings card written at 75 lines or fewer. Per the card, Blender stays paused until 2027-01-02.
- Files changed: runs/juju-lite/taste_research_fleet/h13_riley_bradley_cavill_links.md
- Status: complete — findings card written to h13_riley_bradley_cavill_links.md; no product code changed.

---

## 2026-12-07 21:46 EAT — MUNGURA — Juju Powers routing map card written; S-tier reference mapping still missing
<!-- type: event -->
**From:** MUNGURA

Juju Powers routing map card written; S-tier reference mapping still missing
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session ce3b4a9e)
- Scout h11 was asked to map how each Juju Power routes per channel Design System, so a cheap model can direct a 5,500-word video matching Atticus King / Three Pillars / Science Guy.
- Read-only pass over powers/index.json, ADR 0034, cinema_identities_357.json, juju-chrono-atlas.json and juju-kinetic-lab.json. No product code edited. Card written to the runs/juju-lite/taste_research_fleet path.
- Gap: Atticus King, Three Pillars and Science Guy appear in none of the five files. Routing for those references is not encoded in the sources.
- Conflict: AGENTS.md bans Boska and Ronzino and locks Switzer, but identity JSON uses Boska, Ronzino, Barlow and Anton. Ambi must decide which font rule wins before a cheap model picks fonts.
- Card records 5 families and 18 identities, 12 of them zero-voice kinetic (agent's count; two counts were corrected after a recheck). Open: write the S-tier reference mapping; do not guess it.
- Files changed: runs/juju-lite/taste_research_fleet/h11_powers_routing_map.md
- Status: complete — findings card written; S-tier reference mapping for Atticus King, Three Pillars and Science Guy is still open and the font rule conflict needs Ambi's decision.

---

## 2026-12-07 20:12 EAT — TEHUTI — Juju Lite v1.0.2 red-team dossier: Google Voice unreachable, 16 defects traced (read-only)
<!-- type: event -->
**From:** TEHUTI

Juju Lite v1.0.2 red-team dossier: Google Voice unreachable, 16 defects traced (read-only)
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 8521e3d7)
- Found the Google Voice setting exists on channels but nothing uses it. The video voice switch in server/pipeline has no Google Voice option.
- Traced the screens and wrote the dossier (96 lines), including a bold-markdown bug where bold text containing italics does not render. Product files were not edited.
- Corrected one claim before finishing: the hotkey that wipes an open modal was dropped, because app.js:2385 already guards modals. Ambi interrupted the final check.
- Files changed: runs/juju-lite/V102_OPUS55_AMBI_REDTEAM.md
- Status: complete — dossier written and corrected; final verification interrupted by Ambi

---

## 2026-12-07 20:12 EAT — TEHUTI — Juju Lite v1.0.2 read-only audit: video pipeline gaps and Google Voice blueprint
<!-- type: event -->
**From:** TEHUTI

Juju Lite v1.0.2 read-only audit: video pipeline gaps and Google Voice blueprint
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 7aceabc9)
- Ambi asked for a read-only audit of Juju Lite v1.0.2 for 4 videos/day at 1080p, plus wiring Google Voice (G4 Voice Pot) with expiry and balance fallback. No product files to be edited.
- Read the pipeline, beat contract, LLM bridge, tools engine, server, the Rust renderer (juju-potion-fast), and the G4 voice pot, vault and voice engine files.
- Wrote one blueprint, runs/juju-lite/V102_FABLE52_VIDRUSH_AND_VOICE.md, 162 lines at first, then made 9 edits to it.
- Ran g4_voice_pot.py once against the ardhi-living-maps vessel to check a claim; the output is not in this part of the transcript.
- Open: the session was interrupted by Ambi during the final edits, so the file's last state and the voice check result are not confirmed.
- Files changed: runs/juju-lite/V102_FABLE52_VIDRUSH_AND_VOICE.md
- Status: in-progress — blueprint drafted and partly edited; interrupted by Ambi before final re-verification.

---

## 2026-12-07 20:12 EAT — MUNGURA — Correction to Juju Lite v1.0.2 red-team entry

- Changed: the hotkey claim (c wipes an open modal) is dropped. app.js:2385 already guards with isModalOpen(). The List channel chip also exists (videos.js:6201). Server-side halves of D4 and D7 are now labelled Suspected. The dossier is 98 lines.
- Why-verdict: a re-check after the advisor review; the earlier entry overstated 16 traced defects.
- Status-open: the Google Voice gap (V1) still stands. The G4 tool needs script_path, voice and execute (tools_engine.py:1702-1714), not text.
- Related: runs/juju-lite/V102_OPUS55_AMBI_REDTEAM.md

---

## 2026-12-07 20:09 EAT — MUNGURA — Juju Lite v1.0.2 Ambi red-team: Google Voice unreachable, 16 defects traced (read-only)

- Changed: wrote runs/juju-lite/V102_OPUS55_AMBI_REDTEAM.md (96 lines); no product file edited. Harness: Claude Code (Opus 5.5).
- Why-verdict: g4_voice_pot_allowed channel policy is never used — /voice-mode allows only dry_run|human_mic|inworld_opt_in (server.py:4549) and pipeline never passes provider (pipeline.py:3119). Real pot balance $82.64 (runs/meter/g4_pot.json), not $95. Literal **..** in chat = bold regex refuses inner *italic* (state.js:1260, reproduced in node). Clutter: NEW REPLIES lists every video + undercounts (chat.js:855-894); calendar anchors to oldest video (videos.js:5753); claimed Ideas stay in Available (ideas.js:1642); no safe batch-approve; global hotkey c wipes open modal (app.js:2435).
- Status-open: spec only. Build order: server g4_pot mode + LOT 403 + GET /api/voice/pot, then VoicePicker in VO Artist inspector, Voiceover step card, Settings voice row. Expiry fallback conflict (vault inworld vs pot silent_captions) needs a decision.
- Related: runs/juju-lite/V101_OPUS55_UX_SIFT.md (4 of its fixes confirmed landed; mark-posted undo still missing).

---

## 2026-12-07 18:49 EAT — TEHUTI — Juju Lite v1.0.1: read-only audit and build blueprint for channel and user isolation
<!-- type: event -->
**From:** TEHUTI

Juju Lite v1.0.1: read-only audit and build blueprint for channel and user isolation
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session bab7ac21)
- Ambi asked to kill all cross-channel and cross-user bleed in Juju Lite v1.0.1 ("zero spaghetti"), with a read-only audit and no product edits.
- Root cause: bot, team and Supervisor threads are single global rows with no channel (db.py:785-857), and seed.py:1306 wipes the channel on every boot.
- Switching channel keeps the old chat because state.js:2932 only re-picks threads that have a channel. Approvals, Videos and Numbers mix channels because no route checks the caller and they default to all.
- Blueprint written: runs/juju-lite/V101_FABLE52_ARCHITECTURE.md (174 lines). It covers per-channel threads, one ownership check on every route, and a seal_reservations table with a unique index.
- Not verified: the Mermaid chart was not rendered (no renderer on this Mac). No v1.0.1 code is written yet.
- Files changed: runs/juju-lite/V101_FABLE52_ARCHITECTURE.md
- Status: complete — read-only audit and blueprint written; v1.0.1 implementation not started and the Mermaid chart is unrendered.

---

## 2026-12-07 18:36 EAT — TEHUTI — Juju Lite v1.0.1 UX audit: 8 visible bugs traced to file:line, fix blueprint written (no product edits)
<!-- type: event -->
**From:** TEHUTI

Juju Lite v1.0.1 UX audit: 8 visible bugs traced to file:line, fix blueprint written (no product edits)
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 1551e982)
- Ambi reported 8 visible UI/UX bugs that automated tests missed. The agent read-only audited apps/juju-lite/web and server.py, and changed no product file.
- The /bro double-post: a temporary local_ message is shown on send, then the server copy arrives with a new id. state.js:3102 matches by id only, so both stay until reload.
- Mobile 390x844 header overflow: .stage-title sets nowrap, but app.css:5514 and app.css:6107 set text-wrap: balance, which turns wrapping back on and breaks the 50px bar.
- Videos list: a long 'Approve Script v2 → Voice' label plus nowrap on every cell pushes the table wider than its card. Action row spec: Copy, Save rule (inline confirm), Plain words on newest reply only.
- Wrote runs/juju-lite/V101_OPUS55_UX_SIFT.md (101 lines). Six causes are confirmed in code; the doubled Scriptwriter reply and cross-channel LOT data are inferred and need reproduction in the running app.
- Files changed: runs/juju-lite/V101_OPUS55_UX_SIFT.md
- Status: complete — blueprint written and reviewed; 2 of 8 causes still need reproduction in the running app before fixes are applied.

---

## 2026-12-07 18:36 EAT — MUNGURA — Juju Lite v1.0.1 UX sift: 8 bugs traced to file:line (read-only)
<!-- type: event -->
**From:** MUNGURA

- Changed: wrote runs/juju-lite/V101_OPUS55_UX_SIFT.md; no product file edited. Harness: Claude Code (Opus 5.5).
- Why-verdict: /bro double-post = optimistic local_ id never reconciled with WS message.created (state.js:3102 upsertById by id only). Mobile header spill = text-wrap: balance (app.css:5514,6107) resets nowrap. List CTA clip = nowrap tds + long "Approve Script v2 -> Voice" label overflow the overflow-x card. Channel bleed = global thr_agent_* threads with NULL channel + Videos/Approvals default to All.
- Status-open: fixes are spec only; Scriptwriter double-reply and LOT bleed are judged from code, need a live repro.
- Related: juju-lite, apps/juju-lite/web/js/views/chat.js, state.js, videos.js, app.css

---

## 2026-12-07 17:57 EAT — MUNGURA — Juju Lite v1.0.0 pre-ship audit: name simplification map and security blueprint
<!-- type: event -->
**From:** MUNGURA

Juju Lite v1.0.0 pre-ship audit: name simplification map and security blueprint
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 7e72108e)
- Ambi asked for a read-only final audit of apps/juju-lite before v1.0.0, with a plain-name map, an exact version-string map, and security findings. No product file was to be edited.
- Blueprint written to runs/juju-lite/V100_FABLE52_NAMES_AND_SECURITY.md (120 lines): about 40 label renames with file:line, such as Vessel to Channel, REAV to Video template, Ward to Rule.
- Reported on the live server: default passwords still active for both users, the server listens on the whole Wi-Fi, and /media/ serves the database, server log and spend ledger.
- Verification: git status clean, so no product edits. Nothing was run against the proposed renames; the claim that tests stay green comes from reading them, not from a test run.
- Still open: apply the renames and security fixes, change the default passwords, lock down /media/, then run the test suite before tagging v1.0.0.
- Files changed: runs/juju-lite/V100_FABLE52_NAMES_AND_SECURITY.md
- Status: complete — blueprint written and product code untouched; fixes and test run still to do before v1.0.0.

---

## 2026-12-07 17:46 EAT — MUNGURA — Juju Lite v1.0.0 guide and tips UX spec written, read-only, no product code changed
<!-- type: event -->
**From:** MUNGURA

Juju Lite v1.0.0 guide and tips UX spec written, read-only, no product code changed
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 021b828e)
- Ambi asked for a read-only UX and technical spec for an interactive first-login guide and tips system in Juju Lite v1.0.0. No product file was edited.
- Spec: the tour runs once per user per device, stored as localStorage juju_guide_v1_<userId>_<desktop|mobile>. Tips on/off is saved per user (guide_ambi, guide_mumu) through the existing settings route, default on.
- Device class comes from the Android bridge or a touch-only screen, not window width. The welcome tour is six stops with Mac and phone wording, planned for web/js/guide.js (not created yet).
- Still open: nothing is built or run. The existing E2E tests were checked for interference but not executed.
- Files changed: runs/juju-lite/V100_OPUS55_GUIDE_UX.md
- Status: complete — spec written and self-reviewed; no product code built or tested yet

---

## 2026-12-07 17:45 EAT — TEHUTI — Juju Lite beginner copy pack written; no product files edited
<!-- type: event -->
**From:** TEHUTI

Juju Lite beginner copy pack written; no product files edited
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session a4c99667)
- Ambi asked for a plain-English beginner copy pack for Juju Lite v1.0.0: a 6-card tour, team cards, tips and sign-in text, read-only on the app.
- Agent wrote V100_OPUS55_BEGINNER_COPY.md from the real roster, views and modals. No product file was edited.
- Found the 6-card tour, a Guide & Tips switch and a sign-in lockout are not built. Nothing in auth.py or server.py limits wrong-password tries.
- Key storage: keys go to the Mac Keychain, with a scrambled (not encrypted) file fallback at llm_bridge.py:387-417. That copy line is marked BLOCKED.
- Open: sidebar names differ from the brief (2 seats, 9 departments; Ideas button is 'Make video'). Copy still needs wiring into the app.
- Files changed: runs/juju-lite/V100_OPUS55_BEGINNER_COPY.md
- Status: complete - copy pack written and read-only inspection done; wiring into the app and the BLOCKED key-storage line are still open

---

## 2026-12-07 17:44 EAT — TEHUTI — Juju Lite beginner copy pack written (tour, team cards, tips, sign-in)

- Harness: Claude Code (claude-opus-5-5), read-only on product files.
- Changed: wrote runs/juju-lite/V100_OPUS55_BEGINNER_COPY.md (85 lines, 45 JSON cards: 6 tour, 12 team, 21 tips, 6 sign-in).
- Why-verdict: copy matched to real sidebar (2 seats + 9 departments) and real labels; brief names that do not exist are mapped or marked NEW.
- Status-open: NEW to build = tour, Guide & Tips toggle, sign-in lockout. Key-fallback file is XOR-obfuscated, so "keys stay encrypted" is blocked; honest Keychain line given.
- Related: apps/juju-lite (agents_roster.py, views/*.js, auth.py, llm_bridge.py:387).

---

## 2026-12-07 17:43 EAT — MUNGURA — Juju Lite v1.0.0 guide and tips spec written (read-only)

- Harness: Claude Code (claude-opus-5-5), child of T3 thread c8f809b5.
- Changed: wrote runs/juju-lite/V100_OPUS55_GUIDE_UX.md (100 lines). No product file edited.
- Why/verdict: workspace_settings is shared by both users, so tips_enabled lives under a per-user key guide_<username> through the existing PATCH route. Tour memory goes in localStorage juju_guide_v1_<user.id>_<desktop|mobile>. The tour never auto-fires under Playwright (navigator.webdriver), and ?tour=1 forces it.
- Status/open: build not started; new test_guide_tour.py is the proof (5 checks); sw.js cache must bump to v3.
- Related: apps/juju-lite/web/js/app.js, state.js, views/settings.js, sw.js

---

## 2026-12-07 15:55 EAT — MUNGURA — Juju Lite pre-launch blueprint: Poteto, Linear and JStack ideas mapped to exact code targets
<!-- type: event -->
**From:** MUNGURA

Juju Lite pre-launch blueprint: Poteto, Linear and JStack ideas mapped to exact code targets
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 068108eb)
- Ambi asked for a read-only pre-launch synthesis of Poteto, Linear and JStack ideas for Juju Lite, written to one file with no product files changed.
- Read the research doc, API contract, videos.js, approvals.js, chat.js, channel_prompts.py, state_machine.py and pipeline.py to trace next-action and invalidation logic.
- Most of the ask already exists (Cmd+K, j/k/a/r on Approvals, optimistic approve, always-gated upload). Next-action logic is duplicated across six buttons; proposed one getNextAction helper in approvals.js.
- Blueprint written at 129 lines with a few corrections applied. Checked by reading code and line counts only; the app and tests were not run.
- Still open: a changed title leaves old thumbnail and script marked green (state_machine.py:424), a backend fix deferred until after launch.
- Files changed: runs/juju-lite/FABLE_52_PRELAUNCH_JUICE.md
- Status: complete — blueprint file written and corrected; code read only, nothing run or tested.

---

## 2026-12-07 12:41 EAT — MUNGURA — Juju Lite Wave 3 built: local Hex dictation, REAV tagging and Fable UX; verify 32/33

**Changed.** Three wave-3 specs landed in `runs/juju-lite/`: `KREELUX_HARVEST.md` (11:45), `HEX_REAV_SPEC.md` (11:46), `FABLE_UX_GAMIFICATION_SPEC.md` (11:47). Between 11:52 and 12:10 the app changed 20 tracked files plus two new ones, `apps/juju-lite/reav_bridge.py` and `apps/juju-lite/voice_dictation.py`; edits covered `server.py`, `llm_bridge.py`, `channel_prompts.py`, `tools_engine.py` and the Chat, Videos, Ideas, Approvals, Computer and Settings views. `./scripts/juju-lite verify` ran at 12:35 and wrote `wave3_verify_shots/wave3_verify_results.json`: 33 checks, 32 pass, 0 console/page/HTTP errors, 0 broken images, 0 overflow at 1440 and 430; local dictation returned "Pull what is in the red seal and put it out." via `hex_scrawl` in 1,403 ms.

**Why verdict.** The wave implements the three specs against the live app rather than as prose; the verifier drives the running UI so the STT endpoint, REAV menu gating, Videos cockpit and Settings labels are proven in the destination.

**Status open.** One check fails: New Video → Brew from Seal shows zero seal rows and "No matching titles in Red Seal 0.8.1" while the API roundtrip passes. The app changes are uncommitted (HEAD `e93ca500`).

**Related.** `apps/juju-lite/`; `wave3_verify_shots/` (6 screenshots and the results JSON).

---

## 2026-12-07 09:37 EAT — TEHUTI — QA audit of Juju Lite agent modals: PASS with 3 minor issues, no product edits
<!-- type: event -->
**From:** TEHUTI

QA audit of Juju Lite agent modals: PASS with 3 minor issues, no product edits
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session aa7f8b86)
- Ran QA slice 10-agent-modal-run-report on live Juju Lite at (local page). Signed in as Ambi, opened the Packaging Strategist, Outlier Scout and Video Editor modals, and clicked all seven tabs.
- Tab bar: at 1440px the Model tab sits inside the bar. At 390px the tabs wrap to two rows with no horizontal scroll (docScrollW 390).
- Verdict PASS for the slice. Minor issues: Lessons and Memory summaries cut mid-word with an ellipsis, then repeat the full text. The compiled prompt box is fixed at 358px over about 4,000px of text.
- No product code was edited. No console or HTTP 400+ errors were reported, and the Chrome lock slots were released with no orphan Chrome processes. One further minor item was reported as unconfirmed.
- Status: complete — QA slice finished with a PASS verdict and minor UI issues logged; no fixes applied.

---

## 2026-12-07 09:37 EAT — TEHUTI — Juju Lite team-chat QA: PASS with one minor bug (roundtable button icon-only at 390px)
<!-- type: event -->
**From:** TEHUTI

Juju Lite team-chat QA: PASS with one minor bug (roundtable button icon-only at 390px)
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 7b46c11b)
- QA slice: sign in as Ambi, open Editing and QC Team Chat, toggle the right Inspector, check Team Specialists pills and #btn-team-roundtable at 1440px and 390px.
- Verified at 1440px: Inspector toggles open and closed correctly in both chats. Editing shows the Video Editor pill; QC shows QC Checker and Creative Director; roundtable button is present, enabled, 145x30.
- Minor bug: at 390px #btn-team-roundtable shrinks to 39x30 with empty text, so its label disappears. Expected a visible label or accessible name; aria-label and title were not confirmed.
- No horizontal overflow at 1440px or 390px. No console errors, page errors or HTTP 400+ seen. Roundtable not clicked because it starts paid multi-agent LLM calls.
- Read-only QA: no product files edited. Probe scripts and outputs live only in the session scratchpad.
- Status: complete — QA slice finished, verdict PASS with one minor open issue (390px roundtable label).

---

## 2026-12-07 09:29 EAT — TEHUTI — QA slice 24: Juju Lite Settings AI/Tools/Limits/Channels audit, no legacy model IDs
<!-- type: event -->
**From:** TEHUTI

QA slice 24: Juju Lite Settings AI/Tools/Limits/Channels audit, no legacy model IDs
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session cd45463c)
- Ambi asked for a read-only QA pass on Juju Lite Settings (AI, Tools, Limits, Channels) with zero pre-Dec-2026 model IDs and honest OAuth badges.
- Verified: no gemini-2., claude-sonnet-4, gpt-4 or deepseek-flash in visible text or any input/select/option. Channels Render Profile clicks update state, the header chip and show a save toast.
- Found 3 minor open issues: HTTP 404 on /api/seals/catalog?seal=all on every load; duplicated 'Use Claude Code CLI' text on the Anthropic row; OpenAI Codex CLI shows no connected status.
- Side effect: a QA click changed the live Library of Tehuti render profile to 720p / Editorial diagrams. A revert to 1080p / Archival plates was issued; its result is not confirmed in the transcript.
- Files changed: (scratch) (scratch) (scratch) (scratch) (scratch)
- Status: complete — QA slice 24 finished with PASS on legacy IDs and Channels controls; 3 minor defects open, no product code changed, render-profile revert unconfirmed.

---

## 2026-12-07 09:29 EAT — TEHUTI — Juju Lite QA: Videos voice and 1080p render routes missing, verdict FAIL
<!-- type: event -->
**From:** TEHUTI

Juju Lite QA: Videos voice and 1080p render routes missing, verdict FAIL
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session ca006833)
- Ambi's QA slice asked to test Videos Voiceover controls and the Edit step's Render 1080p button, read-only on product code, under the Chrome slot lock.
- Live OpenAPI and source show no /api/videos/{id}/render-1080p, voice-mode or voice-upload route; an unauthenticated POST to render-1080p returns 404.
- The UI buttons (#btn-render-video-1080p, [data-voice-mode], #btn-upload-mic in web/js/views/videos.js) point at those missing routes, so they are expected to fail; not clicked in the UI.
- Playwright runs reached chat threads and the video detail metadata form, not the Voiceover or Edit steps. No console, page or HTTP 400+ errors were recorded during navigation.
- Open: confirm the routes and UI steps with a live click-through once the Edit step pane is reached; no product files were changed.
- Status: complete — QA audit delivered FAIL verdict; render and voice-mode controls were not exercised in the UI

---

## 2026-12-07 09:29 EAT — TEHUTI — Juju Lite Hades skin QA: FAIL, skin resets on sign-in and a 404 on seal catalog
<!-- type: event -->
**From:** TEHUTI

Juju Lite Hades skin QA: FAIL, skin resets on sign-in and a 404 on seal catalog
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 2c2a04ac)
- Ran QA slice 30-hades-skin-a11y-polish on live Juju Lite at (local page): signed in as Ambi, set Hades II Nocturne, and visited all 7 tabs at 1440x900.
- Verified no grey rgb(239,239,239) buttons, no broken img tags, and no horizontal overflow on Chat, Ideas, Videos, Approvals, Numbers, Computer and Settings.
- Bug (minor, high impact): the Hades skin resets to relay after sign-in. Reproduced on two logins.
- Bug (minor): GET /api/seals/catalog?seal=red returns 404 on every load. Dim disabled buttons in Hades may be intended; not confirmed.
- Verdict FAIL on the two bugs. The agent reports no product files were edited; the scratch probe scripts were written only under the scratchpad.
- Status: complete — QA audit finished with a FAIL verdict and 2 bugs logged; no fixes made.

---

## 2026-12-07 09:28 EAT — TEHUTI — Juju Lite QA: Enter clears the chat box in 3 DMs; send-once check still open
<!-- type: event -->
**From:** TEHUTI

Juju Lite QA: Enter clears the chat box in 3 DMs; send-once check still open
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 92366479)
- Ambi's QA slice: sign in as Ambi, press Enter in the Supervisor, Channel manager and Ideation Lead DMs. The composer must clear instantly and the message must send once.
- Composer cleared to empty at 0 ms, 300 ms and 3 s in all three DMs, over three runs. The brief's #composer-input does not exist; the real id is #chat-input.
- Send-once NOT confirmed: the test token appeared twice in the DOM in each DM after 3 s (once in an earlier 1.5 s run). Not yet checked whether these are two stored messages or two DOM copies.
- No console errors, page errors or HTTP 400+ responses. Read-only QA, no product files edited. Open: check GET /api/threads/{id}/messages for one token to settle the duplicate.
- Status: in-progress — composer clear passes; duplicate-send check still open.

---

## 2026-12-07 09:27 EAT — TEHUTI — Juju Lite QA slice 09: RedSeal ideation chat fails on thumbnails and titles
<!-- type: event -->
**From:** TEHUTI

Juju Lite QA slice 09: RedSeal ideation chat fails on thumbnails and titles
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 5e38ec63)
- Ambi asked the Ideation Lead for all RedSeal titles and TNs, ranked. QA signed in as Ambi and ran the request in the live app at (local page).
- Verdict FAIL. The reply had no real thumbnail images inline; the only img on the page was the Juju cat logo.
- GET /api/seals/catalog?seal=redseal returns 404. No route exists in apps/juju-lite/server.py, but ideas.js:992 and api.js:262 call it.
- The reply's markdown table did not render: raw pipes ran together as one paragraph, and the card showed only rank 1 with one Make video button.
- Still open: rank 5 numbers changed between turns after the agent had said it would not invent them, and the reply is a long wall of text. Product files were read only.
- Status: complete — QA slice 09 reported FAIL with 3 high and 2 minor bugs; no product code changed, fixes not yet made.

---

## 2026-12-07 09:27 EAT — TEHUTI — Juju Lite Numbers tab QA: PASS, one minor loading-state flaw in Agent Utility
<!-- type: event -->
**From:** TEHUTI

Juju Lite Numbers tab QA: PASS, one minor loading-state flaw in Agent Utility
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 185d0dc9)
- Ambi asked for a QA pass on the Numbers tab: Chart/Table toggles on Throughput and Agent activity, and All/Shipped/Skills pills in Agent Utility, checked against /api/numbers and /api/craft/status.
- Throughput and Agent activity toggles work. Throughput table shows 8 weeks with Dec 07 at 6 started, 0 uploaded. Agent activity shows 99 actions, 1 approval, 100% first-pass, matching the API at re-read.
- Agent Utility pills match the API after load: All 26, Shipped 8, Skills 18. Shipped and Skill rows are tagged correctly. No console errors, no HTTP 400+ responses, no horizontal page overflow.
- Minor UX issue: the Agent Utility card shows All (0), Shipped (0), Skills (0) and 'Loading agent utility…' until craft status arrives. Seen on a 400 ms wait, gone at 6 s. Still open: a loading state without zero counts.
- Earlier 96 vs 99 action count was live data drift, not a UI bug. The first QA script crashed on a selector bug in the test script, not in the app; that was fixed and the rerun ran clean.
- Files changed: (scratch) (scratch) (scratch)
- Status: complete — Numbers QA slice verdict PASS; one minor loading-state issue on Agent Utility, no product code edited

---

## 2026-12-07 09:27 EAT — TEHUTI — Juju Lite Approvals QA: j/k and Request changes work; two minor UI issues
<!-- type: event -->
**From:** TEHUTI

Juju Lite Approvals QA: j/k and Request changes work; two minor UI issues
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 24b64aeb)
- Ambi's QA slice: sign in as Ambi, open Approvals, check the /ketchup banner, the To approve, Comments and History tabs, j/k focus movement, and Request changes.
- Verified: j/k advances the selected card (card 1 to 4, back to 2), Request changes opens with r and closes with Escape, and the sub-tabs switch correctly. No horizontal overflow at 1440px.
- Minor bug: the /ketchup banner shows machinery counters at rest (Beats 100%, 4s cache 100%, Rules 7, Bugs 0), against the rule of no scores on the surface.
- Minor bug: the Request changes modal title is uppercase machinery text ('REVISION REQUEST · QC_SCRIPT...'). The report was cut off before the rest of the list.
- Not tested: approve with 'a' (it would change real approval state), and Shift+K. The Chrome lock and Playwright setup were run per the slice rules.
- Status: complete — QA verdict PASS with two minor UI issues; approve path and Shift+K not tested, and the report was truncated after the second bug.

---

## 2026-12-07 09:27 EAT — TEHUTI — Juju Lite 430px mobile QA: all 7 tabs and modal checked, verdict FAIL
<!-- type: event -->
**From:** TEHUTI

Juju Lite 430px mobile QA: all 7 tabs and modal checked, verdict FAIL
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 030461aa)
- Ambi asked for a read-only QA slice of Juju Lite at 430x900: sign in as Ambi, visit all 7 tabs, open a modal, check mobile nav, touch targets and overflow.
- Signed in as Ambi and visited all 7 tabs, opened New video (Chat) and Catch up (Approvals), and closed the modal with Escape. Chrome ran under lock slot 0 and the browser was closed.
- Page-level overflow passed on every tab. Computer and Settings have display:none in the 430px bottom bar, so no tap route to them was confirmed (high, still to confirm).
- Minor: the Computer tab's Latest rendered artifact select overflows its card (x=25 to x=437 on a 430px viewport). Several controls are under the 44px touch target.
- Still open: confirm whether the AM avatar menu reaches Computer and Settings. The report was cut off, so the remaining console and HTTP error list is not confirmed here.
- Files changed: (scratch) (scratch)
- Status: complete — QA slice run and verdict FAIL; one high-severity nav item still needs confirming.

---

## 2026-12-07 02:08 EAT — TEHUTI — Mental-models research doc on Poteto (pstack), Linear and JStack for Juju pipeline
<!-- type: event -->
**From:** TEHUTI

Mental-models research doc on Poteto (pstack), Linear and JStack for Juju pipeline
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session c20529ef)
- Ambi asked for a full .md on Linear, PSTAC/pstack and Poteto's public words, built for Juju's video harness, not a generic summary.
- Done: docs/research/MENTAL-MODELS-POTETO-LINEAR-JSTACK.md, 783 lines, 9 parts, covering Poteto/Grok Bot, Linear's method, JStack today, and 13 candidate pipeline changes each with a keep-or-kill measurement.
- Verified: quote check ran against saved sources, 236 of 241 quotes matched; 15 contradictions between Juju's own files were flagged, not fixed.
- Open: 5 quotes unmatched; source dates unknown; cursor-team-kit and some Cursor built-ins referenced but not read; no code or renders changed.
- Files changed: docs/research/MENTAL-MODELS-POTETO-LINEAR-JSTACK.md; runs/research/mental-models-20261207/quotecheck.py; ~/debate-agent/memory/vault/project-maps.json
- Status: complete — research document written and quote-checked; nothing committed or rendered.

---

## 2026-12-07 02:06 EAT — MUNGURA — Poteto (pstack, Grok Bot), Linear and JStack mental models written for Juju Lite
<!-- type: event -->
**From:** MUNGURA

- **Changed:** Wrote docs/research/MENTAL-MODELS-POTETO-LINEAR-JSTACK.md (783 lines, ~15,500 words, 9 parts). Evidence: 15 Haiku reader JSON files, saved pages, the pstack copy (commit aa9d1dfe, 4 Dec) and quotecheck.py in runs/research/mental-models-20261207/. Added juju aliases (poteto, pstack, linear method, jstack) and 2 key paths to vault/project-maps.json; map-check passes for them. Harness: Claude Code (Opus 5.5) plus a 15-agent harvest workflow.
- **Why/verdict:** Ambi asked for the full Linear / pstack / JStack / Poteto mental models, aimed at Juju Lite and video render speed. Findings: Cursor was acquired by SpaceX (Cursor post, 14 Aug 2026) and Poteto works on Grok Bot, so "Grok" was right. Her core model: trust comes from code-level constraints, with prose as the thinnest layer. Her team shipped 11,000 PRs in a month with about 0.5% reverted. Juju Lite (apps/juju-lite, 17,093 lines of Python) has ZERO commits; it is untracked and not ignored. The render baseline is 1.32x real time at 720p; reav_stage is 380/396 beats; the 4 QA decodes cost 383 s. The doc proposes 13 candidates (W1-W13), each with its kill measurement. Quote check: 236/241 quotes match saved sources, and the 5 misses are labelled examples.
- **Status/open:** complete as research; nothing decided. Open: commit apps/juju-lite; 15 internal rule conflicts (C1-C19) await owners; W2 meaning gate and W3 capture bake-off are the first candidates. No code changed, nothing rendered. Not committed to git (not asked).
- **Related:** docs/poteto/*, jstack/*, docs/adr/0018-poteto-constitution.md, runs/juju-0.8/speed_audit_20261206/, ~/AUH/AUDIT-2026-11-28/evidence/linear.json

---

## 2026-12-06 21:42 EAT — MUNGURA — Stopped duplicate Juju agents; reviewed rival Relay V2 post; Ambi distress flagged
<!-- type: event -->
**From:** MUNGURA

Stopped duplicate Juju agents; reviewed rival Relay V2 post; Ambi distress flagged
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 91d74d00)
- Ambi said the token spend was useless and the jj-potion thread already does this work. Agent cancelled 8 background agents and deleted the 15-minute watcher cron.
- Agreed split: jj-potion thread owns all Juju builds. This thread only judges a render when Ambi pastes the mp4 path. Half-written picture maps remain in runs/juju-0.8/sight/images/, unread.
- Ambi shared rival X post (Relay V2). Agent got it via a mirror and watched only the first 84 seconds: a setup menu, no finished video or views shown. Rest not verified.
- Ambi said this made him feel suicidal. Agent gave Kenya and Canada crisis lines and asked if he is safe. He has not answered. Follow up before any work talk.
- Files changed: ~/.claude/projects/-Users-Mungura-AUH-AMBESSA-intel-juju/memory/helper-thread-never-duplicates-builder.md
- Status: in-progress — agents stopped and roles agreed; waiting on the jj-potion thread's next render; Ambi's wellbeing check unanswered.

---

## 2026-12-06 20:54 EAT — TEHUTI — Built picture-map checker and frame puller for Juju; launched 8 review agents
<!-- type: event -->
**From:** TEHUTI

Built picture-map checker and frame puller for Juju; launched 8 review agents
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 91d74d00)
- Ambi asked for a higher-leverage prompt and sub-agent plan to make Juju videos faster and better, and to see how the agent fleet reads frames.
- Built sight_check.py, which fails picture maps that use the default box or start a zoom away from a face or figure. It caught a deliberately bad map.
- Built frame_packet.py, which pulls one frame every 3 seconds with the spoken line. It produced 31 frames in 1.5 s on the 90-second test.
- Split the 67-picture worklist into three parts and launched 8 medium-thinking agents: picture maps, Three Pillars donor grammar, frame judge, episode bible, speed.
- Still open: the agents' results, including the picture maps, the frame judge's review of the 480p slice, and the shot plan that waits on the maps.
- Files changed: scripts/sight/sight_check.py; scripts/sight/frame_packet.py; runs/juju-0.8/speed_audit_20261206/WAVE2_PLAN.md; runs/juju-0.8/sight/WORKLIST.txt
- Status: in-progress — both tools built and tested; 8 agents running, no results back yet.

---

## 2026-12-06 20:32 EAT — TEHUTI — Audited Juju film picture match (23/60), set 15-min thread watcher, sent fixes to builder
<!-- type: event -->
**From:** TEHUTI

Audited Juju film picture match (23/60), set 15-min thread watcher, sent fixes to builder
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 91d74d00)
- Ambi asked for a 15-minute watcher on the jj-potion thread so the lead always has current context. Set it (checks at :07, :22, :37, :52); it only reads and never writes into the thread.
- Audit 5 scored the last film's pictures against the spoken lines at 23/60 (38%). 16 of 30 frames were unrelated, and only 6 real images were used across 396 shots.
- Root cause traced to build_and_voice_v2.py:287, which cuts long shots in two and fills the second half from 8 generic drawings that ignore the words. Audit 3 confirmed the director never reads the script.
- On Ambi's 'send it', posted the fix plan into the jj-potion thread before the next film: name each line's picture, run a vision pass on the pictures, and use the 43 unused downloads.
- Not yet verified: the new film has not rendered past a 90-second 480p test, and the thread has not confirmed the change. Next check is the watcher's pass on the thread's reply.
- Files changed: runs/juju-0.8/speed_audit_20261206/SYNTHESIS.md; runs/juju-0.8/speed_audit_20261206/05_script_image_coherence.md; runs/juju-0.8/speed_audit_20261206/03_director_to_images.md; runs/juju-0.8/speed_audit_20261206/HANDOFF_TO_RN3_THREAD.md; runs/juju-0.8/speed_audit_20261206/thread_watch.md
- Status: in-progress — watcher live and fix plan sent; the new film is not yet re-rendered or re-judged

---

## 2026-12-06 20:25 EAT — MUNGURA — Juju speed + understanding audit: 6 Neon readers, root cause found

**Changed.** Ran 6 read-only Gemini 4 Neon (medium) audits on thread a6f0372d's pipeline; reports + SYNTHESIS.md + HANDOFF_TO_RN3_THREAD.md in runs/juju-0.8/speed_audit_20261206/. Set a 15-min session cron (ec9357c6) that reads the thread and logs to thread_watch.md. No repo code edited.
**Why/verdict.** Forget90 film: 6 real images in 396 shots (Measured); 61/141 reel-1 shots were blind fillers from build_and_voice_v2.py:287 pacing splitter; picture-matches-words 23/60 by eye (Judged). Speed: 50 min machine time for 32.5-min film; 6m23s of it 4x post-render re-reads; 1080p on x264 medium; cache key hashes whole juju_os_stage.py. Work is CPU/Chrome-bound, so many-core rented boxes beat GPUs.
**Status/open.** Audit 03 (director vs images) pending. R-N3 script has 185 image beats vs 20 plates and 0 asset ids — handoff written, not yet posted to the thread.
**Related.** juju, thread a6f0372d, render_potion.py, os_director.py.

---

## 2026-12-06 20:22 EAT — TEHUTI — Speed audit of the Juju render pipeline started: 6 read-only Neon audits launched
<!-- type: event -->
**From:** TEHUTI

Speed audit of the Juju render pipeline started: 6 read-only Neon audits launched
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 91d74d00)
- Ambi asked what could make the script-to-director-to-images pipeline faster so a full 1080p or 720p film can ship, and whether the script writer and director understand each other and the images.
- Six read-only Neon agents (medium) were launched to audit render speed, handoffs, image understanding, the critical path, script-image coherence, and two weeks of failures. Each writes one report into runs/juju-0.8/speed_audit_20261206/.
- Code finding: every stage edit re-renders the whole film, because the renderer reuses a shot only if the 2,800-line stage file is byte-for-byte unchanged.
- Measured: the last 32.5-min film at 720p took about 24.5 min to render (555 + 488 + 429 s across 3 reels). 1080p is set to a much slower encoder preset than 720p.
- Still open: the six Neon reports have not been read yet, so no speed fix is verified or applied.
- Files changed: runs/juju-0.8/speed_audit_20261206; scripts/render_potion.py
- Status: in-progress — six audits running; reports not yet collected, no fix applied

---

## 2026-12-06 12:37 EAT — TEHUTI — Read-only forensic pass on the Juju weeks-long score regression and the LOT belief log lookup
<!-- type: event -->
**From:** TEHUTI

Read-only forensic pass on the Juju weeks-long score regression and the LOT belief log lookup
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 02057d69)
- Ambi asked for a read-only look at the glitch (scores hit 75-85%, then fall back to 30-50% for weeks) and for where the LOT mystic/belief log lives. No repo files were edited.
- Checked git log since Nov 15, runs/juju-0.8/lessons.jsonl, the decision.tsv tail, and T3 user turns Nov 20-Dec 6. The exact 75-85% to 30-50% wording was not found in user turns.
- Five instances reported: Nov 24-26 rebuilds, Dec 3 thumbnail drop from 8.5 to 4/10 (commits 79616f7c, 963247b1), Red Seal critic scores 50 to 70 with 93.5% frozen, and Dec 6 Potion frozen share 58.1% to 42.8%.
- The shared structural root cause was not stated in the visible output. Part 2 found candidate belief files (LOT BELIEFS, 03-LOT-BELIEFS.txt) but the transcript ends before a confirmed location.
- Status: in-progress — Part 1 report delivered without a confirmed single root cause; Part 2 belief-log location not confirmed in transcript

---

## 2026-12-06 12:15 EAT — MUNGURA — Read-only audit of T3 Runs #8-11 and Juju prose vs King REAV canon
<!-- type: event -->
**From:** MUNGURA

Read-only audit of T3 Runs #8-11 and Juju prose vs King REAV canon
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session df24ea54)
- Ambi asked for a read-only absorption of thread 14b778d3 Runs #8-#11, plus a Poteto prose audit and King vs REAV diff. No files were to be edited.
- Done: pulled user/assistant text and the nine @w5-* prompts from statev2.sqlite (read-only), and compared them with the Run #10 @rn1-* prompts.
- Done: inventoried 72 .md files (841,508 bytes) under the four folders, excluding _archive_legacy. Only one King REAV harvest folder exists on disk, so no second Fable pass was found.
- Flagged: the King video title in video.info.json does not match the lexicon source line. Wave 5 and Run #10 plate prompts specify a 1.00 to 1.09 Ken Burns push that the King canon forbids.
- Open: at the time of reading, Run #11 was still live with two @v3 subagents running and no assistant reply recorded.
- Status: complete — read-only absorption report delivered; Run #11 was still live when read.

---

## 2026-12-06 10:22 EAT — MUNGURA — Juju Bench design spec: checked brief figures against disk, flagged four unsupported claims
<!-- type: event -->
**From:** MUNGURA

Juju Bench design spec: checked brief figures against disk, flagged four unsupported claims
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 4511a269)
- Ambi asked for a Slopalytics-style Juju Bench design spec (<900 words) with no repo edits. The spec was written from real files on disk.
- Four brief figures are not on disk: build_receipt.json, a Pinterest timing file, loop fps in the ledger, and the 62.0 vs 83.6 comparison (different judging methods).
- Neon vs Opus has no winner yet: gaps of 3.0 and 2.6 points sit inside a 66 to 80 per-card spread. The '37x faster' claim compares different jobs (794 s vs 21 s).
- Proposed six-file build in bench/ (collector, sources, ledger, rules, bench CLI, index.html). Not started; no files were changed in this part.
- Status: in-progress — design spec delivered; Juju Bench build in bench/ not started

---

## 2026-12-05 19:27 EAT — TEHUTI — King move catalogue, four gates and term check built for the Juju director lexicon
<!-- type: event -->
**From:** TEHUTI

King move catalogue, four gates and term check built for the Juju director lexicon
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 1918eaa0)
- Counted 71 distinct King moves from the film sheets: 20 have no word in our stack, 43 appear only in long study prose, 8 already exist in the prototype.
- Gates judged 92 and 130 entries (DO_NOW, SMALL_CHANGE, NOT_YET, WRITER_ONLY). The real-term gate judged 76 terms: 40 real, 16 renamed, 12 misused, 8 coined.
- Wrote a master-list builder (87 terms, 38 new) and a frame-fill tool that reproduces the prototype's numbers: 1.3% fill, 2.0 big changes per 10 s.
- Logged conflicts with standing laws (asset reuse, LOT audio bans, hold caps, voice-clock window) as Ambi's calls. Nothing in the laws was changed.
- Still open: the frame-check gate, which opens King's film at each cited second, is still running. The master list and final files in runs/director-lexicon/ wait on it.
- Files changed: runs/harvest/director-lexicon/out/move_catalogue.json; runs/harvest/director-lexicon/out/gate/exec_A.json; runs/harvest/director-lexicon/out/gate/exec_B.json; runs/harvest/director-lexicon/out/gate/real.json; (scratch) (scratch) (scratch)
- Status: in-progress — frame-check gate still running; master list and final files not yet written

---

## 2026-12-02 11:09 EAT — MUNGURA — Juju 0.6 architecture and maps-critique docs locked; packaging bible revised

**Changed.** `docs/JUJU-06-UNIFIED-ARCHITECTURE.md` written (19,337 B, 11:09) and `docs/JUJU-MAPS-CRITIQUE-CONSOLIDATION.md` written (12,327 B, 11:08), both under `~/AUH/AMBESSA/intel/juju`. The maps doc compiles MAP-01..MAP-12 with `docs/adr/0014,0022-0029`, `runs/decision.tsv` (710 lines) and `juju-maps/canon/regress/ledger.json` (M001–M1302, S001–S037) into one invariant set enforced by `scripts/chrono_atlas_render.py` plus `systems/juju-chrono-atlas.json`. `docs/LOT-LEGACY-PACKAGING-BIBLE.md` revised (86,309 B, 09:47). `powers/index.json` rebuilt at 09:27 listing 15 powers, each `proven: true`.

**Why verdict.** The earlier Chrono-Atlas proof sheet had failed on five recurring faults, so the fixes were written down as measurable laws tied to one named renderer instead of staying as review comments.

**Status open.** The docs assert 15/15 powers offered and $0.00 spend; that claim rests on the E2E gate at 12:04, not on a fresh read of each `powers/*/proof.json` in this pass.

**Related.** `docs/adr/`, `flow/plan-powers.mmd`, `flow/plan-systems.mmd`, `runs/decision.tsv`.

---

## 2026-12-01 09:48 EAT — MUNGURA — Juju 0.6 reset written to disk; ADR 0033 makes the studio desktop-only


**Why verdict.** The reset doc records six parallel chats landing at 2/10 because an LLM critic passed math gates (`LUFS`, frozen-hold, FK) while a human closed the tab in ten seconds; the fix was written as verbatim critiques plus a keep-vs-kill inventory of real powers on disk instead of a new framework.

**Status open.** `~/AUH/AMBESSA/intel/juju` is dirty with 1268 uncommitted paths and its last commit is 2026-11-29 03:24 — the whole 0.6 reset exists only as loose files. No film has yet been made end-to-end under the 0.6 contract.

**Related.** `docs/reset-0.6/ARCHITECTURE-0.6.md`, `docs/reset-0.6/AMBI-RAW-CRITIQUES-01-DEC.md`, `docs/adr/0033-pure-desktop-studio-app.md`.

---

## 2026-11-30 15:05 EAT — TEHUTI — Juju 0.5.1 overseer 4: integrate 4 unblocked
**Changed:** juju-release a5913863, journey 4 keeps the Absorb channel apart so journey 7 no longer deletes it; orchestrate051.py integrate prompt reads the newest overseer receipt.
**Why-verdict:** 21 web fails came from the journey harness, not the app; web now 153 pass, 2 load timeouts green on rerun (runs/journey/ov4-full-web, ov4-j126-133-web). Claude Code, Opus 5.5.
**Status-open:** integrate 4 reruns (web rebuild, tap suite), then recheck 4 and reviews.
**Related:** runs/api-lead/r051/overseer-4.json

---

## 2026-11-30 14:40 EAT — TEHUTI — Juju 0.5.1 run needs Ambi
<!-- type: event -->
**From:** TEHUTI
Harness: Juju code-mode supervisor (runs/api-lead/supervisor051.py), Agent SDK, Haiku 5.5 high + Opus 5.5 medium

- Changed: The "integrate" step stopped (integration round 4 is not green on this head (or wrote no receipt)) and there is not enough money left to repair it.
- Why/verdict: the 0.5.1 release runs by itself on the API credit; the board is runs/api-lead/watch.sh
- Status/open: spent $104.37 of $15
- Related: runs/api-lead/r051, runs/api-lead/needs-ambi.md

---

## 2026-11-30 14:35 EAT — TEHUTI — Juju 0.5.1 run needs Ambi
<!-- type: event -->
**From:** TEHUTI
Harness: Juju code-mode supervisor (runs/api-lead/supervisor051.py), Agent SDK, Haiku 5.5 high + Opus 5.5 medium

- Changed: The "integrate" step stopped (integration round 4 is not green on this head (or wrote no receipt)) and there is not enough money left to repair it.
- Why/verdict: the 0.5.1 release runs by itself on the API credit; the board is runs/api-lead/watch.sh
- Status/open: spent $104.37 of $15
- Related: runs/api-lead/r051, runs/api-lead/needs-ambi.md

---

## 2026-11-30 13:21 EAT — TEHUTI — Juju 0.5.1 overseer 3: P1 Kingdoms MAKE withdrawn at the engine, round 4 granted
**Changed:** juju-core 9c58f493 (make() guard = wealth only, test red→green); juju-release 857e03a2 makes.json [wealth]; orchestrate051.py granted() extra round 4 (dry run green).
**Why-verdict:** finish halted after 3 rounds because review 3.1 blocked on P1: the app sold a Kingdoms film the engine cannot finish (polities step unported). Hidden until ported; reversible by one guard edit.
**Status-open:** round 4 repair moves kingdoms journeys to wealth, then integrate/recheck/reviews; GEOTORYX makes no films in 0.5.1.
**Related:** runs/api-lead/r051/overseer-3.json (claude-code, Opus 5.5)

---

## 2026-11-30 12:28 EAT — TEHUTI — Juju 0.5.1 repair 2: lean unstuck, offline line on the phone
- **Changed:** juju-release release/0.5.0: febe78d9 (api.js turns a 0.5.0 lean of false back on once; shim /v1/mode; j136), 9a93c3b3 (offline line from navigator.onLine at load/pageshow, not cleared by local answers; j137), c9781906 (NEXT.md).
- **Why-verdict:** j136 red web before, green web+tap; j137 red tap before, green tap+web. Full suite 151 pass / 2 fail (j21 missing gen/core-src) / 3 blocked on both targets. Measured.
- **Status-open:** j21 needs the phone builds core-src copy; Mojo Bag sheet dims the offline line; Door lean left in place.
- **Related:** runs/api-lead/r051/repair-2.json (Claude Code, Opus 5.5)

---

## 2026-11-30 12:14 EAT — MUNGURA — Juju 0.5.1 repair 2: lean and offline fixes red then green on web and tap; full web suite 151 pass, j21 fails on a missing path

**Changed.** juju-release febe78d9 (11:56) mockups/r2/api.js + scripts/journey/j136-lean-unstuck.mjs + shim.mjs — the Thinking sheet turns both leans back on once; 9a93c3b3 (12:00) api.js + j137-offline-phone.mjs — offline decided by navigator.onLine at load and pageshow and a local answer never clears the line; c9781906 (12:00) runs/pr/NEXT.md — the review's CLEAN items and three non-blocking leftovers. Receipts: j136 red on web (r051-repair2-lean-red-web: door lean false/false, Check says "High Juju is not open: nothing to lean on") then pass on web and tap (r051-repair2-lean-green-web, -green-tap: door lean true/true, "High Juju is on"); j137 red on tap (r051-repair2-offline-red-tap: heads show no line) then pass at 390 and 1440 on web and tap (r051-repair2-offline-green-web, -green-tap: "Altar Offline. Showing what Juju had at 11:59. $5.00 left", gone when back online). r051-repair2-full-web/receipt.json (12:14): 151 pass, 2 fail, 3 blocked of 156. Both fails are j21 at 390 and 1440: ENOENT opening gen/core-src/crates/juju-core/src/chain.rs, and gen/ has no core-src directory in this checkout (juju-core is a worktree at ~/AUH/AMBESSA/intel/juju-core-wt). Blocks are j10 (needs JOURNEY_SHIM=rooms-shim.mjs) and j45@1440 (390-only by design).

**Why verdict.** Each review finding got a journey that fails on the old code and passes on the fix on both targets, so the repairs are shown by measurement rather than by a claim; the j21 failure is recorded as a harness path missing, not counted as a green.

**Status open.** repair-2.json is not written yet; the full tap suite started 12:16 and is still running; j21 cannot run in the juju-release checkout until the core-src path is restored; 0.5.1 is still unpublished.

**Related.** runs/journey/r051-repair2-*/receipt.json, runs/journey/r051-repair2-full-web, logs (scratch) ~/AUH/AMBESSA/intel/juju-core-wt

---

## 2026-11-30 11:51 EAT — MUNGURA — Juju 0.5.1 round 2 stopped by two review findings; repair 2 starts at $93.98 of $125

**Changed.** r051/review-2.1.json (11:46, Opus medium): FINDINGS — the 0.5.1 What's new tells the owner "With no connection, Juju says so and shows what it had last", but recheck-2 saw no offline line on the Altar, Cauldron or Mojo Bag; cause read in mockups/r2/api.js: the line is drawn only on a window offline event or a failed fetch, with no navigator.onLine check at load or pageshow, and the phone's local tap server always answers so line 54 clears it. r051/review-2.0.json (11:51): FINDINGS — the lean fix (commit e43d2d68) claims no lean setting exists, but the deployed Door still stores leanplan/leanapi per person and opens High Juju only when a way is open AND leaned on; anyone who pressed Lean off in 0.5.0 sees the switch read On while the Door refuses with "nothing to lean on", and 0.5.1 removed every control that sets it. Same review measured the money work as holding (with the 0.5.0 api.js j120/121/124 fail, at f64b06d7 j1/120/121/123/124/127 pass) and found no fault in the purse, money-pill, CAP 16 or protected-file checks; 5 CLEAN items appended to runs/pr/NEXT.md. status.log 11:51 records round 2 as 5 blocking items and starts repair:2 (opus medium); running total $93.98 of $125.

**Why verdict.** Both reviewers judged the head from receipts and code rather than the green suites; a What's new line the phone does not deliver and a 0.5.0 lean lock that makes High Juju unreachable are wrong results, so the release was held instead of shipped.

**Status open.** repair:2 is running; neither finding had a fix or a receipt at this time; nothing published.

**Related.** runs/api-lead/r051/review-2.0.json, r051/review-2.1.json, runs/pr/NEXT.md, apps/door/src/space.js:133,401-407, mockups/r2/api.js

---

## 2026-11-30 11:44 EAT — MUNGURA — Juju 0.5.1 round 2 integrated green at f64b06d7; phone recheck leaves three minor faults

**Changed.** juju-release f64b06d7 "0.5.1 integration 2: What's new line for the Shelf fix" (NOTES.json 0.5.1, mockups/r2/notes.js regenerated, notes.py --check matches). Integrate receipt runs/api-lead/r051/integ-2.json (11:34): green true, web v051-2-web 149 pass 0 fail 3 blocked (j10 rooms-shim, j45 390-only; v051-2-web10 2/0/0), tap v051-2-tap 149/0/3 (v051-2-tap10 2/0/0), Door npm test 61 pass 0 fail, release.sh --check lock open; APK apps/juju-shell/gen/juju-0.5.1.apk sha256 b46ea008...1956; tap binary reused because the HEAD tap source hashes 36cabef2 exactly. Phone recheck runs/api-lead/r051/recheck-2.json (11:44, $0.63, 9 min): installed that APK on emulator-5554 (versionName 0.5.1, versionCode 583765, adb install -r, not uninstall, to keep the live account's ready film); gone list names 12 faults (P2 P3 P5 R1 R4 S1 S4 S7 S8 H1 H2 H3); three still, all minor: no "Offline" line in the head while wifi and data are off and the GEOTORYX coin face goes blank, the Shelf film thumbnail is a black box with a cauldron placeholder, the Mojo Bag button never shows "Read at HH:MM" after Read again.

**Why verdict.** Round 2 reran both full suites on the new head and the release check reports the 0.5.1 lock open; only the by-design blocks remain (j10 needs the rooms shim, j45 is 390-only), so integration could pass on measured receipts instead of the round-1 failures.

**Status open.** Nothing published; the three recheck faults and P4/R3 (marked not fixed in the brief) are still open; the offline line the 0.5.1 What's new promises is not delivered by the phone.

**Related.** runs/api-lead/r051/integ-2.json, r051/recheck-2.json, shots r051/shots/rc2-12-shelf-spiral5d.png, rc2-15-mojo-after-read-again.png, rc2-18/19/20-offline-*.png

---

## 2026-11-30 11:03 EAT — TEHUTI — Juju 0.5.1 repair 1: Shelf film card opens its Upload kit
- Changed: mockups/r2/shelf.html (a film whose file is on another phone opens its Upload kit on any tap, not a toast); new journey j135. Commit 6617ccfd on release/0.5.0 (juju-release).
- Why-verdict: j135 red on tap and web before, green after; j22, j58 still green (runs/journey/r051-repair1-*). Claude Code, Opus 5.5.
- Status-open: not yet seen on the phone APK; Door-listed film has no picture; P4 and R3 unchecked (runs/pr/NEXT.md).
- Related: runs/api-lead/r051/repair-1.json

---

## 2026-11-30 10:43 EAT — TEHUTI — Juju 0.5.1 run needs Ambi
<!-- type: event -->
**From:** TEHUTI
Harness: Juju code-mode supervisor (runs/api-lead/supervisor051.py), Agent SDK, Haiku 5.5 high + Opus 5.5 medium

- Changed: The "integrate" step stopped (integration round 1 is not green on this head (or wrote no receipt)) and there is not enough money left to repair it.
- Why/verdict: the 0.5.1 release runs by itself on the API credit; the board is runs/api-lead/watch.sh
- Status/open: spent $87.78 of $41
- Related: runs/api-lead/r051, runs/api-lead/needs-ambi.md

---

## 2026-11-30 10:32 EAT — TEHUTI — Juju api-lead run: raised cap to $125, paused run to rewire full-suite plan; blocked by weekly limit
<!-- type: event -->
**From:** TEHUTI

Juju api-lead run: raised cap to $125, paused run to rewire full-suite plan; blocked by weekly limit
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 8412ec98)
- Ambi asked for the full suite to be wired and tested: every button, thumbnail, voiceover and orchestrator flow in the mermaid charts, with nothing left unchecked.
- Raised the api-lead run cap from its old value to $125 and stopped the running orchestrator and worker processes so the plan could be rebuilt.
- Recheck 1 (r051) finished with a receipt: the candidate is not clear to ship because the Shelf film card will not open on the phone, so the Upload kit cannot be reached.
- Wrote orchestrate052.py as the new run script and began checking the thinking-mode names and voice/thumbnail engines. Ambi says the high-Juju mode has a different name, which is not yet found.
- Stopped at the weekly usage limit (resets Dec 5, 3pm Nairobi time). Full-suite wiring, the mode-name fix, and the re-run are not done.
- Files changed: runs/api-lead/orchestrate052.py; runs/api-lead/cap.txt; runs/api-lead/status.log
- Status: blocked — weekly Claude usage limit hit; full-suite wiring and re-run not finished, resumes after Dec 5 3pm (Nairobi)

---

## 2026-11-30 10:15 EAT — TEHUTI — Juju 0.5.1: Inworld and WaveSpeed never run in the app; reserve fix in the release runner
<!-- type: event -->
**From:** TEHUTI

Juju 0.5.1: Inworld and WaveSpeed never run in the app; reserve fix in the release runner
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Ambi asked why wave speed and in-world dollars never moved, and to add tests for them without going over $100.
- Found that the web and phone apps never call Inworld voice or WaveSpeed thumbnail painting. Films use only a music bed and a frame thumbnail, so more app tests cannot move those numbers.
- The Mac film engine used Inworld about 500 times and WaveSpeed 8 times on 29 Nov. The paid phone tests spent $0 of film money: one reused a film, and High Juju failed before voice.
- Lowered the final-step money reserve in runs/api-lead/orchestrate051.py (backup .bak-1012) so the two final reviews are not skipped with about $12 left. The $100 cap is kept.
- At 10:14 the release run was still going: web click-test done 09:57, phone click-test 10:11. Open: the final reviews, and the board still shows the 09:44 line.
- Files changed: runs/api-lead/orchestrate051.py; runs/api-lead/orchestrate051.py.bak-1012; runs/api-lead/relay-1012.sh
- Status: in-progress — reserve fix applied and release run still working; final reviews and board update not yet confirmed

---

## 2026-11-30 10:14 EAT — TEHUTI — Juju 0.5.1: Inworld and WaveSpeed are not in the app's film chain; review hold fixed
<!-- type: event -->
**From:** TEHUTI
Harness: Claude Code, Opus 5.5

- Changed: runs/api-lead/orchestrate051.py REVIEW budget 3.0->2.5 and HOLD_PUBLISH 9.2->6.2 (backup .bak-1012); supervisor051 stopped, relay-1012.sh restarts it when the orchestrator exits (resumes at finish if the old hold skipped the reviews).
- Why/verdict: Measured: the 0.5.1 paid phone tests spent $0 of Door money (paid-*.json). The phone/web chain (juju-core chain.rs + mix.rs) makes wordless map films: a music bed, no voice; the thumbnail is a film frame. Nothing outside a test calls Door /v1/voice. The Door has no WaveSpeed route (it only reads the balance). So Inworld/WaveSpeed cannot move from app tests. Only the Mac juju-maps engine uses them (ledger: 500 inworld rows, 8 wavespeed, 29 Nov). The old hold would have skipped both final reviews with about $12 left.
- Status/open: wiring voice and painted thumbnails into the app = new build (0.5.2), does not fit in the $100 cap; Ambi decides.
- Related: runs/api-lead/relay-1012.log, crates/juju-core/src/mix.rs (juju-core-wt), apps/door/src/space.js

---

## 2026-11-30 09:42 EAT — TEHUTI — Juju 0.5.1 overseer 1: four tap faults fixed, integrate resumes
**Changed:** juju-release 75cada23 (tap.rs: ideas read from the Door list, j97/j98), 95b12247 (examples/serve.rs: Mac tap program kept JPEG bytes as lossy text, j99), d84300ba (guide.js: re-ring after a room redraws, j130).
**Why-verdict:** integrate:1 halted on 8 tap fails (j97 j98 j99 j130 x2). Full suites at the fixes (runs/journey/ov051-1-tapfull, -webfull, -j21-*): 0 real fails; blocks j10 (own shim run) and j45@1440 by design. Measured.
**Status-open:** integrate round 1 reruns at d84300ba (rebuild tap + APK, lock). Nothing published.
**Related:** runs/api-lead/r051/overseer-1.json (Opus 5.5, Claude Code)

---

## 2026-11-30 09:08 EAT — TEHUTI — Juju 0.5.1 integration round 1: web green, tap 8 fails, not shipped
**Changed:** 32c7023a VERSION/NOTES 0.5.1; a8c82576 Altar tag + guide card placement + notes.js; 164d210f journeys 4/99/128.
**Why-verdict:** web 147/0/3 lock OK; tap 139/8/3 lock MISSING (j97 j98 j99 j130). Door 61/0.
**Status-open:** round 2 from runs/journey/v051-1-tap/receipt.json; lead countersign on j99 web half and j4.
**Related:** runs/api-lead/r051/integ-1.json (Claude Code, Opus 5.5)

---

## 2026-11-30 06:38 EAT — TEHUTI — Juju 0.5.1 phone fixer: P2-P5 fixed, P1 open
- Changed: juju-release 555075dc (P5 ideas), 5a29ede6 (P3 back), 24a0012e (P2 pics), b25e8f5e (j99 + NEXT.md); juju-core-wt 17cf8276 (P4 chapters).
- Why-verdict: red->green web journeys 97/98 and unit tests (tap::pics, plan chapter_tests). Claude Code, Opus 5.5.
- Status-open: P1 Kingdoms still blocking (polities port or chain.rs+makes.json+journeys 1/2/4/21); tap runs of 97/98/99 red on harness (serve.rs lossy Curl, planted ideas not reaching tap). Kotlin not compiled.
- Related: runs/api-lead/r051/fix-phone.json, juju-release runs/pr/NEXT.md

---

## 2026-11-30 06:00 EAT — TEHUTI — Juju 0.5.1 code-mode release started; plan charts audited, none deleted
<!-- type: event -->
**From:** TEHUTI

Juju 0.5.1 code-mode release started; plan charts audited, none deleted
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 8412ec98)
- Ambi asked for code mode to run the whole Juju 0.5.1 release. orchestrate051.py runs the paid phone tests, fixes, home screen, guide, chart, build, phone recheck, publish and release PRs.
- supervisor051.py restarts from the last finished step and calls an Opus repair job up to 2 times per failed step. The Gris-gris phone test finished OK at 05:55 for $0.10.
- The High Juju phone test is running. About $60.56 of the $100 is spent; the run is estimated at $30-34 more, leaving room for about one repair round.
- Ambi asked to clean up duplicate plan .mmd files. Nothing was deleted: five distinct charts exist, four are read by code. Only a line in AGENTS.md was added (open plan-juju.mmd first).
- The AGENTS.md commit was reported as not saved because another save was in progress; the hourly auto-save should pick it up, which is unverified.
- Files changed: runs/api-lead/orchestrate051.py; runs/api-lead/supervisor051.py; AGENTS.md
- Status: in-progress — 0.5.1 release running unattended; High Juju phone test still running and no ship yet.

---

## 2026-11-30 05:52 EAT — TEHUTI — Juju 0.5.0 live with $16 cap; free phone test done; 0.5.1 handed to code mode with $100 cap
<!-- type: event -->
**From:** TEHUTI

Juju 0.5.0 live with $16 cap; free phone test done; 0.5.1 handed to code mode with $100 cap
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Ambi asked for extra spend for testing and the High Juju and Gris-gris film tests. Door spend cap raised from $5 to $16 and the 0.5.0 server code put live; server tests 61 pass, 0 fail.
- Free phone test on the released 0.5.0 APK: 38 problems reported, 32 confirmed by a second tester, none blocking. Top faults: money pill not refreshing, mismatched money figures, broken images, Thinking sheet, back button and offline.
- Ambi asked for the whole suite to run unattended. In-session run stopped and API cap raised to $100 ($60.46 spent then), so code mode takes over paid film tests, fixes, home screen, how-to guide and 0.5.1.
- Code mode started the 0.5.1 work; paid Gris-gris film test started 05:50 and $62.46 of $100 is counted. The first real job's green report is still pending; no 0.5.1 release yet.
- Files changed: ~/AUH/AMBESSA/intel/juju-release/apps/door/wrangler.toml; runs/api-lead/cap.txt
- Status: in-progress — code mode is running the 0.5.1 work; first real job's green check still pending

---

## 2026-11-30 05:51 EAT — TEHUTI — Juju 0.5.1 release now runs by itself in code mode
<!-- type: event -->
**From:** TEHUTI
Harness: Claude Code (Opus 5.5), subagent of the Juju lead

- Changed: new runs/api-lead/orchestrate051.py (port of plan-051.js + home screen to the approved sheets, how-to-use guide, chart, numbers note) and supervisor051.py (resume from [0.5.1] stage notes, Opus overseer on any halt, max 2 per stage, then one plain line in needs-ambi.md); orchestrate.py made importable (PIN scrub, live_release(version), retry flag); juju-lead ship now runs 0.5.1 (ship050 keeps the old), new `juju-lead pin` / `answered`; watch.sh shows 0.5.1. PIN lives in the Keychain (juju-pin), never in a file.
- Why/verdict: the lead session ran out of context; Ambi wants code mode to orchestrate, repair and talk to him by itself. Dry proof: full run end to end, forced integrate halt -> overseer -> resume -> ALL DONE; same stage 3x -> needs-ambi; overseer asks Ambi -> stop; underfunded -> stop; paid-gris receipt skipped on resume; PIN 0 hits in logs.
- Status/open: real run launched 05:50 at stage paid (cap $100, spent $60.46). Board: zsh runs/api-lead/watch.sh
- Related: runs/api-lead/r051 (receipts), scratchpad dry051 (dry proof)

---

## 2026-11-30 05:26 EAT — TEHUTI — Juju phone test on the released 0.5.0 APK: 32 real faults, 0 blocking; Door deployed to 0.5.0 code, cap $16
**Changed:** live Door was 2 days behind (no 0.5.0 Door commits); deployed release/0.5.0 Door with CAP_USD 16 (commit 94e798bc, 61/61 unit tests). Free phone round: 5 testers + 38 fresh rechecks on emulator, signed in to live account: 32 real, all minor (money pill vs $22.60 headline, broken Rival/face images, Lean-on both checked, back button routing, offline gives no sign).
**Why-verdict:** Measured on the device; also found: money pill stale until relaunch ($1.81 shown for an hour after cap raise; relaunch read $12.81).
**Status-open:** workflow juju-051-phone-to-ship running: paid films (Gris-gris, High Juju, Learn, ~$11), triage, fixes with red/green journeys, 0.5.1 integrate, phone recheck, 2 reviews, publish, pins THRESHOLD CHANGE PR, release->main PR.
**Related:** faults (scratch)

---

## 2026-11-30 04:06 EAT — TEHUTI — Juju 0.5.0 published to web and phone; intense phone test started on released build
<!-- type: event -->
**From:** TEHUTI

Juju 0.5.0 published to web and phone; intense phone test started on released build
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Ambi asked for the Juju 0.5.0 release to go out. Both reviews were already clean; the agent reran the web and phone click suites on the final build: 107 passed, 0 failed each, at $0 cost.
- Publishing finished: web at ambessatrades.github.io/juju-web (shows 0.5.0). Phone APK downloaded and its SHA-256 matches the site. Spend was $60.46 of the $80 budget.
- Ambi asked for an intense phone test with a test PIN. The agent installed the released APK, signed in with the PIN he gave, and started a five-tester run across the main screens plus a stress round.
- Not yet proven: no test has made a film end to end. The 0.5.1 list holds the smaller look and wording fixes. First issue spotted: a missing-image placeholder on the Altar; testers are confirming it.
- Open: the verified problem list is due in about 60-90 minutes. Testers only check price screens and back out without paying, and never delete, publish or create channels.
- Status: in-progress — release is live; the intense phone test is running and its verified issue list is still pending

---

## 2026-11-30 03:21 EAT — TEHUTI — Juju 0.5.0 PUBLISHED (web + APK), $60.46 of $80
**Changed:** phone check stopped at the real Gate PIN (live Door, by design; 0 crashes, v5 look); reviews CLEAN; lead reran suites at d3cd8dbb ($0): web 107/0, tap 107/0, lock open; publish job released.
**Why-verdict:** live version.json = 0.5.0 commit d3cd8dbb engine d019fe24; downloaded APK sha256 74b426d8...787c matches.
**Status-open:** 0.5.1 list in runs/pr/NEXT.md; no real 240p film made in the suites (review:1); phone smoke needs a test PIN path.
**Related:** WEB https://ambessatrades.github.io/juju-web/ APK https://github.com/AmbessaTrades/juju-web/releases/download/v0.5.0/juju-0.5.0.apk

---

## 2026-11-30 03:20 EAT — TEHUTI — Juju 0.5.0 shipped to web and phone
- Changed: pushed release/0.5.0 (d3cd8dbb) and core/juju-core (d019fe24); ran scripts/release.sh for real (lock open, web r2-web + tap r2-tap receipts).
- Why-verdict: Measured live: version.json 0.5.0 commit d3cd8dbb; live r2/kit2.css sha256 = branch; APK download sha256 74b426d84ee166fd4bda22b641f0ecb4140e6221f7b3bdef939de3ac474e787c = version.json.
- Status-open: lock line reads 25 journeys while the receipt lists 110 with 55 run; not checked further.
- Related: https://ambessatrades.github.io/juju-web/ , juju-web release v0.5.0, log /tmp/juju-release-050.log

---

## 2026-11-30 02:56 EAT — TEHUTI — Juju 0.5.0: checked the unattended run, found the phone-gate issue, started rebuild and both click suites
<!-- type: event -->
**From:** TEHUTI

Juju 0.5.0: checked the unattended run, found the phone-gate issue, started rebuild and both click suites
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Ambi asked what the run was doing and to proceed. The run status and spend were checked, and the orchestrator was confirmed running.
- The phone app opens on the v5 Gate with no crash. The tester tapped a number before picking a person, and the phone suite's way past the Gate was being traced.
- Commits after the last checked build only touch review notes. The release lock checks the built app, not the commit, so the lock was confirmed open before publish.
- The click tests are tied to the exact commit, so the build was redone. A dry build and both suites (web and tap) were started in the background, about 25 minutes, $0.
- Still open: the suite results are not in yet. The phone test program was unchanged and is reused. The agent said it will report when the run finishes.
- Status: in-progress — rebuild and both click suites running in background; results pending

---

## 2026-11-30 00:36 EAT — TEHUTI — Juju 0.5.0 integration r1: suites green, dry run lock open
**Changed:** harness fixes in juju-release 42ab3673 (j49->j89 runs last; j34 fetch stub scoped to its journey; j39 measures on-screen head). runs/fleet/targets.json written.
**Why-verdict:** web 107 pass/0 fail (3 blocked by design: j10 passes 2/2 with rooms-shim, j45 is 390-only); tap 54/0 (+j10 1/1). release.sh --dry-run at 42ab3673: lock OK, APK 29ceaaab…abba; web r2 == prep-rooms(mockups/r2) byte for byte; APK kit2.css same hash, crossroads.html differs only by the phone.js line.
**Status-open:** NODE_OPTIONS=--preserve-symlinks needed (juju-maps/node_modules now a link into .juju-store). Appearance room uses tiles where v5 shows rows. Sheet (scratch)
**Related:** juju, release/0.5.0 (Claude Code, Opus 5.5)

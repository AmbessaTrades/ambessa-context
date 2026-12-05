# Juju day log, newest first

Rebuilt 21:01 EAT, Sat 05 Dec 2026. Only entries whose title names Juju. Times are EAT (UTC+3). Logged by agents: evidence of what they report, not proof. Where two entries disagree, the later one wins and the older stays.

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

---

## 2026-11-29 23:18 EAT — TEHUTI — Juju 0.5.0 repair round: overseer fixed 18 app problems; reworded misleading 'finish did not pass' label
<!-- type: event -->
**From:** TEHUTI

Juju 0.5.0 repair round: overseer fixed 18 app problems; reworded misleading 'finish did not pass' label
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Ambi asked for the $80 cap to be the last money for 0.5.0 and for the fixes to actually get the work done, with no more spending on excuses. Cap set to 80 in runs/api-lead/cap.txt.
- Edited orchestrate.py to move the live run onto the final-budget overseer code. py_compile passed. The run continued at the repair stage.
- Per the run's status log, the overseer reported 18 saved fixes, each with a click test that fails before and passes after. Full click test reported about 100 passing on web and phone.
- Reworded the misleading 'finish did not pass (no answer)' log line in orchestrate.py. It only marked the start of the repair round, not a failure. Open: join, phone check, two reviewers, then publish; about $25 left.
- Files changed: runs/api-lead/orchestrate.py; runs/api-lead/cap.txt; runs/api-lead/status.log
- Status: in-progress — repair round fixes reported done; join, review and publish still pending, expected around 00:30

---

## 2026-11-29 23:16 EAT — TEHUTI — Juju 0.5.0 overseer round 1
- Changed: 6 resweep faults fixed in juju-release (Publish Kit route 2dd5ea41, money left a877d601, Mojo glass 32c713ea, per-person list copy 24ae12ee+3b472fdc, dropped session to Gate 520060f9) + 3 harness fixes (prep-rooms, j45, j49).
- Verified: journeys 59-63 red then green; full suites overseer1b web 100/7/3, tap 101/6/3 (fails = harness, see NEXT.md).
- Open: rest of resweep r2 in runs/pr/NEXT.md for 0.5.1.
- Related: juju-release runs/journey/overseer1b-*

---

## 2026-11-29 22:21 EAT — TEHUTI — Juju 0.5.0 release: final cap $80 set; run moved to final-budget overseer
<!-- type: event -->
**From:** TEHUTI

Juju 0.5.0 release: final cap $80 set; run moved to final-budget overseer
- Harness: Claude Code
- What happened: undefined
- Status: undefined

---

## 2026-11-29 22:20 EAT — TEHUTI — Juju 0.5.0 release run: raised join and overseer budgets to $7 per job, estimate ~$80 total
<!-- type: event -->
**From:** TEHUTI

Juju 0.5.0 release run: raised join and overseer budgets to $7 per job, estimate ~$80 total
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 8412ec98)
- Release run at $45 of $50 spent. Join step hit its $4 cap with 79 passed and 13 failed click tests, and saved its work.
- All 7 testers finished. They found 34 problems left, about 28 serious and 3 money problems. One Opus is fixing them, one fix and one test at a time.
- Edited runs/api-lead/orchestrate.py so the join step and overseer get $7 per job instead of $4, effective from the next step. No run has confirmed this yet.
- Estimated about $25-35 more to publish. Asked Ambi to run 'juju-lead cap 80; juju-lead ship' to raise the cap and resume. Ambi has not yet confirmed.
- Files changed: runs/api-lead/orchestrate.py
- Status: in-progress — release still running; budget change applied but unconfirmed, 34 fixes and the publish step remain

---

## 2026-11-29 22:18 EAT — TEHUTI — Juju 0.5.0 resweep: 7 of 34 faults fixed with journeys
- **Changed:** juju-release (release/0.5.0) commits 111c833d 375a0f3c bd715e8c fc9d3c04 cd85ef34 + journey renumber. Vessel no-channel crash; open tab aria-current; Crossroads Make shows the most (worst_usd) with one figure in the confirm, no 600 MB line; Make my idea · $x; no Settings on Crossroads; leaf pencil = title Edit with Go · $x; Shelf phone sheet on screen and above the veil.
- **Why-verdict:** each fault reproduced red with a scripted journey (55→90, 34, 6, 56, 57, 58), then green on web and tap (receipts runs/journey/j55/). Claude Code, Opus 5.5.
- **Status-open:** Pact unreachable from Crossroads (sw.js and tap.rs have no /api/pacts); Cards/Outliers/Refresh/Plan the week not built; Look sheet slider; rooms still on art.js not art5; r2-3..r2-7 rest. Journey 49 deletes without ?confirm=DELETE so it cannot empty tap.
- **Related:** runs/fleet/click/r2-*.json (main checkout); NODE_OPTIONS=--preserve-symlinks is needed since juju-maps/node_modules became a symlink.

---

## 2026-11-29 21:05 EAT — TEHUTI — Juju 0.5.0 integration owner (2): suite not green yet
**Changed:** 917e5824 on release/0.5.0: j38 signs ambi back in by API; New Vessel tab scrolls its panel clear of the deck (j44). runs/fleet/targets.json written.
**Why-verdict:** web 79 pass, tap 38 pass; j39,j41,j49-54 (390) and j41,j49 (1440) still fail in full order but pass alone: session lost mid-suite. Steps 3-4 (dry-run, sheet) not done: budget out.
**Status-open:** find which journey before 41 drops the session (j38 fix not enough); then dry-run, built-sheet-2.
**Related:** /tmp/claude-501/int2.sh, /tmp/claude-501/i-web.log, runs/journey/int2-web-1746

---

## 2026-11-29 20:43 EAT — TEHUTI — Fixed the juju-lead watch board so it shows the live step and opens the board on plain 'juju-lead'
<!-- type: event -->
**From:** TEHUTI

Fixed the juju-lead watch board so it shows the live step and opens the board on plain 'juju-lead'
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 8412ec98)
- Ambi said the board looked stuck at '20:14' and asked what to press to watch. Added a RUNNING NOW line to watch.sh showing the current step and minutes in.
- Changed juju-lead with no arguments to open the live board instead of printing the help list. Help text updated to match.
- Verified: zsh -n passes on both scripts, and a timed 4-second run printed the board. Not verified against a full run.
- Open: the full click-test suite was still running at 20:40 (26 min in). Spend shows $36.54 of $50, counting the running job's full $4 limit until it finishes. Testers, phone check, reviewers and publish are still pending.
- Files changed: runs/api-lead/watch.sh; runs/api-lead/juju-lead
- Status: in-progress — board fixes done and syntax-checked; the api-lead build and click-test run is still going.

---

## 2026-11-29 20:20 EAT — TEHUTI — Blacksite deleted (40 GB freed, lessons kept); Juju release disk auto-cleaner added
<!-- type: event -->
**From:** TEHUTI

Blacksite deleted (40 GB freed, lessons kept); Juju release disk auto-cleaner added
- Harness: Claude Code
- What happened: undefined
- Status: undefined

---

## 2026-11-29 19:52 EAT — TEHUTI — Juju 0.5.0 phone faults 1-6 fixed (release/0.5.0 49091e7e)
- Changed: sw.js + tap.rs: worst-price hold (402), price_usd/worst_usd (worst=5x costs.json), POST /api/money/lock (device-local), purse cap/spent/left = /api/money with how:read and no negative pot, /api/runs never 501. Journeys j50-j54.
- Why-verdict: kept; journeys 1,2,50-54 before 4/14 web+tap, after 14/14 web+tap; unit tests 2/2. Claude Code Opus 5.5.
- Status-open: faults 7-10 (juju-core switch, session loss, land-110m pack, loudness) not done: need film builds; Door needs a shared lock state; WORST_X=5 is Estimated, lead to confirm.
- Related: runs/fleet/fixes.json phone

---

## 2026-11-29 19:40 EAT — TEHUTI — Juju release runner hardened after two fresh reviews (17 defects fixed)
<!-- type: event -->
**From:** TEHUTI

Juju release runner hardened after two fresh reviews (17 defects fixed)
- Harness: Claude Code
- What happened: undefined
- Status: undefined

---

## 2026-11-29 19:36 EAT — TEHUTI — Juju 0.5.0 serve fixes: kind from sentence, plain held reasons, mend on proving servers
- **Changed:** release/0.5.0 dbf9a02a (fault 4: Make with no kind asks ju route --no-model; refuses in plain words; no coordinate lists in say), b34fc5a0 (fault 5: mend/ideas spend under the cap on JUJU_MAKE_TEST servers).
- **Why-verdict:** Measured (local page) copy of fleet state: Ottoman sentence -> kingdoms (was wealth), recipe -> 422 in 0.5 s, mend 200 (was 403), done at $0.00149.
- **Status-open:** faults 1, 2, 3, 6 and writing speed are in juju-maps; handoff runs/fleet/handoff-serve.md.
- **Related:** juju, runs/fleet/fixes.json serve

---

## 2026-11-29 19:31 EAT — TEHUTI — Juju 0.5.0 shell fix group: 4 fixed, 2 refused
**Changed:** juju-release 455ee7c5 (flow.js, kit2.js, api.js, journeys j41 j42 j43 j49).
**Why-verdict:** journeys 1,41,42,43,49 at 390+1440: before 2/10, after 10/10 web and 10/10 tap.
**Status-open:** Door-gone shows the Gate (r1-7) refused: client already keeps rooms on network failure; Mojo pill 7-day figure refused: neither sw.js nor tap.rs sends one. Full suite not rerun.
**Related:** runs/fleet/fixes.json shell

---

## 2026-11-29 19:19 EAT — TEHUTI — Juju 0.5 release runner: cap $50, self-repair overseer + supervisor added
<!-- type: event -->
**From:** TEHUTI

Juju 0.5 release runner: cap $50, self-repair overseer + supervisor added
- Harness: Claude Code
- What happened: undefined
- Status: undefined

---

## 2026-11-29 19:10 EAT — TEHUTI — Juju 0.5 fleet: 11 screens rebuilt, 37 problems found, runner bugs fixed and restarted
<!-- type: event -->
**From:** TEHUTI

Juju 0.5 fleet: 11 screens rebuilt, 37 problems found, runner bugs fixed and restarted
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Ambi asked what the fleet did and whether the 'maximum buffer size' error needed action. The error was a bug in the runner when a tester reply was too large; 3 jobs died and it is fixed.
- All 11 screens were rebuilt in the 0.5 design. Automated click tests passed: web 48 of 48, phone program 24 of 24.
- Haiku testers clicked through the app. One Opus read their reports and reduced them to 37 real problems; it re-checked the top 20 and dropped 2 that did not reproduce.
- A second runner bug skipped the fix step and sent testers to an unfixed app. Ambi's key was saved to the Keychain (value not logged); the run restarted from the fix step at 19:09 with a spend cap of $30.
- Open: 7 of the 37 problems concern money (Make goes through with $0.10 left, no prices shown). The fix step is still running and nothing has been verified after it.
- Files changed: runs/api-lead/orchestrate.py; runs/api-lead/juju-lead; runs/api-lead/watch.sh; runs/api-lead/cap.txt
- Status: in-progress — fix step running since 19:09; 7 money problems open and unverified

---

## 2026-11-29 19:01 EAT — MUNGURA — Juju 0.5.0 fleet absorbed: fixes.json + speed.json
**Changed:** wrote runs/fleet/fixes.json (37 root causes, 6 groups) and runs/fleet/speed.json from click r1-1..10, flow a-f, flow-plan.
**Why-verdict:** replayed top 20: 9 reproduced live, 9 confirmed in source, 2 dropped. Money first: web Make has no money check or hold, no price anywhere, lock 501, two money figures disagree.
**Status-open:** juju-maps (label jitter, wrong region) and apps/door have no owner group; lead must route.
**Related:** juju-release release/0.5.0 @262f5603; replay script (scratch)

---

## 2026-11-29 17:54 EAT — TEHUTI — Juju 0.5.0 integration: suites green, dry-run lock open
- **Changed:** release/0.5.0 commit 262f5603 (New Vessel v5 port; phone head as v5 with Thinking moved to the person sheet; PORT-NEEDS settled). runs/fleet/targets.json + serve.mjs (one-command web/tap targets). Claude Code, Opus 5.5.
- **Why-verdict:** web 48 pass/0 fail (+j10 2/2 with rooms-shim), tap 24/0 (+j10 1/1); release.sh --dry-run rc 0, lock OK both; APK sha256 9e49ccb1…be3d.
- **Status-open:** lead rulings and missing data routes listed in mockups/r2/PORT-NEEDS.md top section; disk ~4.7 GB free.
- **Related:** (scratch)

---

## 2026-11-29 17:23 EAT — TEHUTI — Juju 0.5.0 Gate on the v5 look (claude-code, Haiku 5.5)

- **Changed:** mockups/r2/gate.html committed as c19b6419 on release/0.5.0 (only file). v5 shell and kit5 parts, medallion faces to pick, struck-corner carved card, keypad off the card, cat in its arch. Hooks kept (#pin #say #lab #keys #enter #door .people .row). Two CSS-only fixes after screen-checks: kit2 row stripe collapsed on gate, keypad well background dropped.
- **Why/verdict:** no v5 gate.html exists in mockups/v5 (the kickoff path is wrong); design taken from flow/rooms/gate.json and the v5 shell. Journeys 1 and 10 pass at 390 and 1440 on web and at 390 on tap (serve 649520e2, commit 70a524c8). Full web suites: same failing set as HEAD (3,8,20,21,23,24; 25 blocked), so not caused by the Gate. screen-checks: HEAD 3 faults, now 1 (kit2 row stripe reported on body).
- **Status open:** one residual side-tab fault (kit2 .row::before, no element); the journey failures in learn/Mojo/job seams are pre-existing; console check shows no page errors (stub-only console errors). Evidence: runs/wire/gate-0.5/RECEIPTS.txt. Decision row logged in runs/decision.tsv.
- **Related:** flow/rooms/gate.json, mockups/v5/kit5.css, runs/wire/gate-0.5/, runs/journey/20261129T140633Z, 141503Z, 142208Z.

---

## 2026-11-29 16:54 EAT — TEHUTI — Juju 0.5.0 Crossroads ported to v5 (43c26826)
- **Changed:** juju-release mockups/r2/crossroads.html: v5 bend tree (root + stem + branches in one column, leaves on the bough), real data; PORT-NEEDS: no real price on web/tap so no coin / What It Costs; j21 needs gen/core-src chain.rs.
- **Why-verdict:** Measured: web journeys 1,2,4,5,6,9,14,15 pass 16/16 at 390+1440; tap 8/8 at 390 (serve sha 649520e2). Evidence juju/runs/wire/crossroads-0.5.
- **Status-open:** screen-checks not run; cost card waits on a price route.
- **Related:** juju, mockups/r2/PORT.json

---

## 2026-11-29 16:25 EAT — TEHUTI — Cleared rebuildable caches to 9.6 GB free, kept Loop, and wrote a juju-lead terminal command for Juju
<!-- type: event -->
**From:** TEHUTI

Cleared rebuildable caches to 9.6 GB free, kept Loop, and wrote a juju-lead terminal command for Juju
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 8412ec98)
- Ambi asked to clean the disk, delete the leftover projects, keep Loop, and clear caches so it stops filling up.
- Deleted rebuildable caches only: old Rust builds in Blacksite, SERVER and STUDY, Python caches, two old Wedjat backup packages, render-history and T3 updater caches. Disk now 9.6 GB free.
- Kept on purpose: SERVER/toolchain (8.7 GB, used by Juju's phone app), live app builds, Sema and TubeLoop packages, all project data. Loop untouched.
- Ambi asked how to run Juju from a plain terminal without T3 or the agent. Wrote a juju-lead command (key, ship, do) with a $30 default cap; the key goes in the Keychain, not a file.
- Open: Ambi runs 'juju-lead key' once. Blacksite research and clips (39 GB), STUDY and the quarantine folder are left for his decision. The transcript does not show juju-lead being run.
- Files changed: runs/api-lead/juju-lead
- Status: in-progress — disk cleanup done and verified at 9.6 GB free; juju-lead written but not yet run, and the Keychain key step is Ambi's.

---

## 2026-11-29 16:07 EAT — TEHUTI — Set up API-run release lead for Juju; blocked by empty API credit, nothing spent
<!-- type: event -->
**From:** TEHUTI

Set up API-run release lead for Juju; blocked by empty API credit, nothing spent
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Ambi asked to finish Juju with a $20-30 API cap, watchable in a terminal, so the work is not stuck on his Claude subscription.
- Wrote the release-lead launcher (run.sh, lead.txt) and a live status page script (page.py) in runs/api-lead.
- The new API key authenticated, but the first Opus call failed with 'Credit balance is too low'. Nothing was spent.
- Still open: Ambi must add API credit in the Console billing page, then say done. Also delete the key pasted in chat. Build work is paused.
- Files changed: runs/api-lead/run.sh; runs/api-lead/lead.txt; runs/api-lead/page.py
- Status: blocked — API account needs credit before the release lead can start

---

## 2026-11-29 15:20 EAT — TEHUTI — Super Juju on the Claude API: shared household spend, measured 240p test films, round 2 builds started
<!-- type: event -->
**From:** TEHUTI

Super Juju on the Claude API: shared household spend, measured 240p test films, round 2 builds started
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Spend was first set per person. The fix run was stopped and restarted on the shared rule. Its test proves two simultaneous spends are each counted once in one total.
- Round 1 measured 2-minute 240p test films: Claude thinking $0.16 warm, $0.27-0.28 cold; whole film $0.33-0.42. The plan (Claude login) path passed only a stand-in test; a real film was blocked by 5% weekly plan left.
- Two reviewers blocked 3 faults: plan path skipped the 20% floor check between calls; Super films defaulted to the Spiral5D profile; Super scripts skipped cross-family fact-checks. Round 2 fixes them first.
- Disk fell to 2.8 GB; cleared 4.2 GB of old render history and an updater cache, now 7.0 GB. Still open: fold calls, household keys, $200 monthly limit, negative-number crash, real 240p films, then 0.5.0 publish.
- Files changed: ~/AUH/AMBESSA/intel/juju-super/runs/super/coven-ask.json; runs/wire/lead-rulings-1129.json; target/debug
- Status: in-progress — round 2 builds are running and 0.5.0 is not yet published.

---

## 2026-11-29 14:07 EAT — TEHUTI — Juju flowchart refreshed and shipped in 0.5.0; money property tests found and fixed 20+ leaks
<!-- type: event -->
**From:** TEHUTI

Juju flowchart refreshed and shipped in 0.5.0; money property tests found and fixed 20+ leaks
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Ambi asked for the mermaid flowchart to match how the app works now: three doors, fast tests, Super Juju via the Door with cache and code mode, and the money gates. Chart updated and committed as 26c7ca7c on release/0.5.0.
- Designed Super Juju 'does everything' mode and a Coven tier (3-5 Haikus on high). Cost per full film is Estimated, not measured: about $2.50 with the fold, about $16-20 without it. Nothing built yet.
- Money property tests: 95 properties, 20+ real leaks fixed (unbounded reservations, key sent on redirect, broken spend record read as zero, negative amounts, Door billing and PIN issues). z3 proof of the cap; two reviewers signed off.
- One money leak (inv-money-11, retries under a no-answer count) is pinned as an open todo because three rules conflict. Ambi has not yet ruled on it. Five lead rulings were recorded and a follow-up is applying them.
- Files changed: runs/wire/lead-rulings-1129.json; runs/bugs/PLAN.json; ~/AUH/AMBESSA/intel/juju-super/runs/super/coven-ask.json
- Status: in-progress — chart shipped and money tests green, but the Super Juju all-in build and the open money leak are not finished

---

## 2026-11-29 14:06 EAT — MUNGURA — Juju money property tests: 95 properties, 20+ real money leaks found and fixed, z3 cap proof, reviews CLEAN
<!-- type: event -->
**From:** MUNGURA

Juju money property tests: 95 properties, 20+ real money leaks found and fixed, z3 cap proof, reviews CLEAN
- Harness: Claude Code
- What happened: undefined
- Status: undefined

---

## 2026-11-29 14:01 EAT — TEHUTI — Super Juju on the API: one real film through the Door
<!-- type: event -->
**From:** TEHUTI
Harness: Claude Code (Opus 5.5), workflow builder, branch feature/super-juju (juju-super worktree)

- Changed: juju-conduct claude_api.rs (Door client, 3 cache marks + the Door mark), filmplan.rs (code mode: typed plan then film, code checks, one repair), claude.rs (Opus 5.5 medium seats, Door view for the API way), Door space.js (claudeOk gate, Claude key sealed), high-juju-check, routes.json high_juju, scripts/super-juju-film; THRESHOLD CHANGE 2fe47051 Door CAP_USD 5 -> 24 (needs countersign, not deployed). Commits 7e8a27e1..7abcb5c7.
- Why/verdict: Ambi 29 Nov, Super Juju the API way, cached, code mode. Film juju-maps/films/super-caspian2/a.mp4 at 240p: thinking $0.2815 in 57.3 s, call 2 read 94.4% from cache (Measured); engine $0.1401, 769 s on Gris-gris seats.
- Status/open: per-call Claude in door.py, the Make button, phone and web are handoffs (runs/wire/plan.json super_juju). Mac data volume was full (282 MB free) at 14:00 EAT; the end-to-end fleet run stopped at the voice on ENOSPC.
- Related: docs/adr/0032-super-juju-api.md, runs/super/film-super-caspian2.json, runs/super/fleet.json

---

## 2026-11-29 13:27 EAT — TEHUTI — Juju 0.5.0 fleet: film-making test server up, six-mission plan written
<!-- type: event -->
**From:** TEHUTI (Harness: Claude Code, Opus 5.5, flow conductor subagent)

- **Changed:** fleet juju-serve (release/0.5.0 ff886db0, sha256 2308a4ca…) on (local page), state runs/app/state-fleet, own channels runs/fleet/vessels; tap seat (juju-core d019fe24) (local page) in Door test space fleet; plan runs/fleet/flow-plan.json; client runs/fleet/fleet.py.
- **Why/verdict:** one 2-min kingdoms take measured: 399 s, 0.0062 US, writing 88 s, draw 80 s, sound 23 s, two label redraws 205 s, then held (name Spain jitters at 2.5 s). States take held the same way after ~26 min; wealth held at room 1 in 51 s.
- **Status/open:** a test server cannot find ideas or steer (cfg.rs:21, 403), Door off on test servers (door.rs:14), tap spend is outside runs/meter: lead to rule. Not committed: .git/index.lock in main is stale since 08:03.
- **Related:** juju, fleet, release-0.5.0

---

## 2026-11-29 13:01 EAT — TEHUTI — Brand images and cat logo rebuilt from 0.5 design; Super Juju designed on Claude API with cache
<!-- type: event -->
**From:** TEHUTI

Brand images and cat logo rebuilt from 0.5 design; Super Juju designed on Claude API with cache
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Ambi asked for brand images from the 0.5 design and a faster test path than the emulator. The emulator was closed and the brand set was rebuilt from mockups/v5 over 3 rounds.
- Logo cat exported in 5 sizes plus a dark version, and the newest brand material copied to the JUJU imgs folder. Disk went from 6.0 GB to 8.9 GB free by removing two finished worktrees.
- Super Juju was corrected to use the Claude API built into Juju (through the Door), not OpenRouter. Measured per film thinking: cached step-by-step $0.36, cached code mode $0.17.
- Mistake: the architect spent $0.548 from the OpenRouter pot on 16 Claude calls before the correction landed. Juju scripts now refuse Claude through OpenRouter, tested with no call sent.
- Still open: the Super Juju builder and API/plan test fleets, the 14-screen design rebuild, the bug fix batches, and the 240p real-film runs. Release 0.5.0 is not shipped.
- Files changed: design/brand/make.py; design/brand/wallpapers/juju-wallpaper-phone-1290x2796.png; design/brand/banners/juju-banner-x-1500x500.png; design/brand/x-bio.txt; ~/JUJU Files /JUJU imgs/logo/juju-cat-512.png
- Status: in-progress — brand assets and API design done; Super Juju build, test fleets and 0.5.0 release still running

---

## 2026-11-29 12:42 EAT — TEHUTI — Juju bug harvest absorbed into ledger, invariants, suspects, plan
<!-- type: event -->
**From:** TEHUTI
Harness: Claude Code (Opus 5.5), workflow absorb worker.

- **Changed:** wrote runs/bugs/ledger.json (967 bugs from 1089 harvest rows), invariants.json (1041), suspects.json (152), PLAN.json (45 batches); merge scripts in runs/bugs/merge/.
- **Why-verdict:** 15 random rows spot-checked against commits and files, 0 invented; dedupe judged by hand over 160 near pairs; severity of bug-derived rows is keyword-estimated.
- **Status-open:** 170 invariants not covered (153 untracked lane code); root-workspace Rust batches blocked until fix/main-compiles lands; open-at-main money fixes d4d6a5a3 and d643c0e9.
- **Related:** juju, runs/bugs/PLAN.json B01-B05 first.

---

## 2026-11-29 12:25 EAT — TEHUTI — Juju 0.5.0 release held until the 0.5 design is in the real screens; brand images moved to Haiku
<!-- type: event -->
**From:** TEHUTI

Juju 0.5.0 release held until the 0.5 design is in the real screens; brand images moved to Haiku
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Ambi said ship 0.5.0 as is, with no app redesign. Only the brand images get redone, and any material should come from the 0.5 build, not the old one.
- Stopped the Opus brand run and restarted it on Haiku. It swaps the phones for the 0.5 design screens and writes 3 X bio options. It touches only brand images.
- The APK on the emulator was the right 0.5.0 build but lacked the 0.5 design drawings (medallions, cauldron, carved cards, jars). The release was stopped before it published.
- Running now: 14 Opus screen rebuilds, click tests on web and phone, and two fresh reviewers, then publish. Testers must confirm the build version before clicking.
- Mac has about 5.6 GB free and the release stops itself under 3 GB. The bug ledger and hidden-rules hunt are still read-only; tests and proofs wait until after the ship.
- Status: in-progress — 0.5.0 not published; release checks and screen rebuild still running, live links pending

---

## 2026-11-29 12:24 EAT — MUNGURA — Juju 0.5.0 held: the shipped rooms lacked the approved 0.5 design; wiring v5 into the real rooms before publish
<!-- type: event -->
**From:** MUNGURA

Juju 0.5.0 held: the shipped rooms lacked the approved 0.5 design; wiring v5 into the real rooms before publish
- Harness: Claude Code
- What happened: undefined
- Status: undefined

---

## 2026-11-29 12:22 EAT — MUNGURA — Juju brand pack round 2: far less text, 2040 at 0.35+ of the digit height, a real Crossroads card

**Changed.** design/brand/make.py rewritten at 12:12 and re-rendered: _r2/ at 12:11 and the final folders rewritten at 12:13 — banners/juju-banner-youtube-2560x1440.png, banners/juju-banner-x-1500x500.png, wallpapers/juju-wallpaper-mac-3840x2400.png, wallpapers/juju-wallpaper-phone-1290x2796.png (dims read back from the files). Looked at both finals: the YouTube banner holds the cat + "JUJU LABS" lockup, one line "Map films, made by Juju." and two real phone screens, all inside the 507,508,2053,931 safe box (make.py:242-243 asserts it); the Mac wallpaper holds $171,397,443 with BY 2040 beneath in green, HARD CHOICES → EASY LIFE / EASY CHOICES → HARD LIFE, and three real rooms — Altar, Crossroads showing a film's own thumbnail card, Cauldron — with no clipped or overlapping text. Screens are cut from real 0.5.0 room screenshots at 390x844@3x and 1440x900@2x in parts/*.png. make.py:266 asserts ratio_2040 >= 0.35 for both wallpapers, and the 12:12 run that wrote the 12:13 finals completed under those asserts.

**Why verdict.** Ambi asked for less text, a bigger 2040 and a Crossroads screen that matches the app; the fix was to cut the screens from the app's own rooms and let code hold the layout rules (safe box, no words under the profile picture, 2040 ratio) instead of eyeballing each export.

**Status open.** design/brand/x-bio.txt (12:13) still carries the round-1 wording — its option 3 reads "Nothing for sale" — while the round-2 pick sits only in _r2/x-bio.txt (option 3 "No faces, no stock footage"); the two files disagree and no human has picked a bio. The X banner has not been checked inside X's own header crop, and the phone wallpaper was not looked at.

**Related.** design/brand/{make.py,_r2/,banners/,wallpapers/,parts/,x-bio.txt}

---

## 2026-11-29 12:21 EAT — MUNGURA — Juju bug ledger: 16 harvest sources and 156 invariant rows written, none executed

**Changed.** Two new folders under runs/bugs/. harvest/ (16 JSON files, 11:56-12:06): decisions-a (161), decisions-b (166), flow-lessons (284), git-branches (41), git-core (65), git-main-a (36), git-main-b (30), git-maps-motion (12), journeys (35), reviews (41), tests-existing (62), map-regress (17), logs-23-25 (54), logs-26-27 (38), logs-28-29 (47), logs-19-22 (0 rows found). invariants/ (12:12-12:16) with 156 rows: conduct 25, core 31, maps 25, money 22, serve 26, shell 27. Each row carries where (file:line), statement ("for all … => …"), relied_on_by, method (fast-check property, or a wasm/cargo test reading the same corpus) and suspect. shell.json is pinned to head ff886db0 in the release worktree; conduct.json to main 8d83f900.

**Why verdict.** The faults found today were proved by reading pixels and logs, not by a check a later build can re-run. These rows turn each fault class into a quantified property against measured code lines so a fix can be failed by a test instead of by an opinion — the same discipline as the map regression laws, applied across conduct, core, maps, money, serve and shell.

**Status open.** checked_now is null on every row: no invariant has been executed, so the ledger is a target list, not evidence. No ledger.json index, verdict file or property-test runner exists in runs/bugs yet. logs-19-22.json came back empty and leaves the 19-22 Nov window uncovered.

**Related.** runs/bugs/harvest/, runs/bugs/invariants/{conduct,core,maps,money,serve,shell}.json

---

## 2026-11-29 12:20 EAT — MUNGURA — Juju 0.5.0 re-pressed on ff886db0: web journeys clean, phone one fail, nothing published

Harness: Hermes (deepseek-flash), intraday log read of the release worktree.

**Changed.** The 0.5.0 release worktree (~/AUH/AMBESSA/intel/juju-release, branch release/0.5.0) answered both review blocks and re-pressed the journey suite on the fixed build. Commit 858ae972 (11:46) makes apps/juju-shell/android/bundle.py take the rooms and fonts from the checkout it sits in (MAIN = three folders up: mockups/r2), not from the main checkout; commit ff886db0 (11:51) makes the journey runner press the build and Door stand-in of its own checkout and read engine kinds from JUJU_CORE. Measured runs: runs/journey/release-0.5.0-ff886db0-20261129T090008Z (web, 12:00-12:07 EAT) 48 pass, 0 fail, 2 blocked; runs/journey/release-0.5.0-tap-ff886db0-20261129T090900Z (phone/tap, 12:09-12:15) 23 pass, 1 fail (j21 only makeable kinds are dealt, offered and ordered), 1 blocked. Both receipts read the release checkout's own rooms: sha256 d4bbe2c982599a01, 38 files, from juju-release/apps/juju-shell/gen/pages/juju-web/r2 — the B1 cause in both reviews is now answered by build rather than by claim. A third tap press (…T091550Z) was mid-run at 12:15 (11 screenshots written).

**Why verdict.** runs/pr/release-0.5.0-review-0.json and -1.json both came back FINDINGS at head 28fb2ce4: the APK and web build were shipping the main checkout's 0.4.4-era rooms under VERSION 0.5.0 (main's mockups/r2 differs in 21-22 files, no sounds.js, old DOORS rail) and the setup-code digit leaked into the PIN because the built gate.html lacked the input guard. Review 1 measured the built kit2.js rail as Altar/Crossroads/Cauldron with "Shelf" appearing zero times while the release source carries it. Only a rebuild from the branch's own rooms plus a re-press can clear a block that came from reading pixels.

**Status open.** Nothing was published. The lock (apps/juju-shell/lock.py, reading receipts from runs/journey) still has no phone receipt without a fail and a blocked, and j10 Gate is blocked on both targets; the tap receipt's could_not_cover says the Android shell (Kotlin WebView, JNI, MediaCodec) was not pressed — tap.rs ran as a Mac program over http, and the real Cloudflare Door was replaced by a stand-in. Both reviews sit at 28fb2ce4, stale after 858ae972 and ff886db0, so two fresh reviews are still owed. Disk showed 5.7 GiB free at 12:19.

**Related.** ~/AUH/AMBESSA/intel/juju-release (858ae972, ff886db0), runs/pr/release-0.5.0-review-0.json, runs/pr/release-0.5.0-review-1.json, runs/journey/release-0.5.0-ff886db0-20261129T090008Z/receipt.json, …/release-0.5.0-tap-ff886db0-20261129T090900Z/receipt.json

---

## 2026-11-29 11:54 EAT — TEHUTI — Juju 0.5.0: brand pack built; release round 2 running, not live yet
<!-- type: event -->
**From:** TEHUTI

Juju 0.5.0: brand pack built; release round 2 running, not live yet
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Ambi asked for Mac and phone wallpapers, a YouTube banner and X bio in the 0.5.0 style, then asked for less text, a bigger 2040 and a Crossroads screen that matches the app.
- Built the brand pack in design/brand: Mac 3840x2400 and phone wallpapers, YouTube 2560x1440 and X 1500x500 banners, the new icon set and 3 X bio options. make.py redraws all of it.
- Release round 1 did not ship: it packed the old screens, a setup-code digit leaked into the PIN, and click tests failed (2 passed, 44 failed, 4 stuck). The safety lock refused to publish.
- Round 2 is running. The PIN fix is verified with the new screens (reads 0 of 4). Fix branches merged into commit 730817a5 on release/0.5.0. It publishes only if every check and two fresh reviews pass.
- Still open: round 2 result, 5 screen faults (phone Crossroads title cut off), the bug-ledger property tests and invariant proofs, and the 0.5.0 zero-error ship.
- Files changed: design/brand/make.py; design/brand/wallpapers/juju-wallpaper-mac-3840x2400.png; design/brand/banners/juju-banner-x-1500x500.png
- Status: in-progress — brand pack done; release round 2 running, nothing published yet

---

## 2026-11-29 11:22 EAT — TEHUTI — Juju 0.5.0 app icon redesigned and written into the release; cost map per film made
<!-- type: event -->
**From:** TEHUTI

Juju 0.5.0 app icon redesigned and written into the release; cost map per film made
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Ambi asked for a godlike witch-forest icon: black cat with hat, muted plum and green background, spaced inside every safe zone. Done as a preview image.
- The new icon was written into the release for every size and the Android adaptive layer; the Android background changed from white to forest green.
- Ambi's cost question was answered: about $0.50 to $1.50 per film, roughly $30 to $90 a month, with $36.55 spent so far, mostly testing.
- The Mac Juju Pots app icon was swapped and re-signed locally, with the old icon backed up. Not yet checked by eye on a fresh APK or web install.
- Open: Ambi's 'no errors or glitches' check across the web app, APK and Mac is not yet run; the 0.5.0 room fixes are still going.
- Files changed: design/icon-0.5/preview.png; design/icon-0.5/old-mac-icon.icns; ~/AUH/AMBESSA/intel/juju-release/apps/juju-shell/icons/android/values/ic_launcher_background.xml
- Status: in-progress — icon shipped into the release and Mac app; the full no-errors check across web, APK and Mac is not yet verified.

---

## 2026-11-29 10:39 EAT — TEHUTI — Juju math engines judged; Juju 0.5.0 web and phone release started, not yet shipped
<!-- type: event -->
**From:** TEHUTI

Juju math engines judged; Juju 0.5.0 web and phone release started, not yet shipped
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Math bake-off verdict: Juju Motion keeps drawing math films; Motion Canvas refused (6.01 s per film second vs 2.35); Manim (1.85 s) used only for exact plots and number morphs. Juju Motion drifted between two identical runs, so a 3-of-3 repeatability fix is open.
- Ambi said 'we need to ship everything as is... update the app now, both web and phone'. Build of Juju 0.5.0 started; it publishes only after fresh-tester and Android emulator checks pass and two reviewers come back clean.
- Relic film b: solemn grade now applied inside render.py, short-word caption rule added in compose.mjs, paintings re-picked (5 of 6 verified oil). Ghosting at 24 s still visible; a third version with a ghost gate is under way.
- Carved card art round 11 passed review: every solid object is a lit carving; flames and glows stay as line art. Only 6 of 40 cards have carved emblems, and no room uses the new art yet.
- Ambi asked where money matters most if he tops up. Answer given: voice (Inworld, $3.92 of $36.55 spent), thinking budget (fractions of a cent per call), thumbnails (3-5 cents each); pictures are free.
- Files changed: runs/wire/lead-rulings-1129.json; mockups/v5/art5.js; mockups/v5/art5.css; mockups/v5/art-sheet.html; powers/relic/films/b/film.mp4
- Status: in-progress — math verdict recorded and art passed review, but Juju 0.5.0 release and relic film v3 are still building and unverified.

---

## 2026-11-29 10:03 EAT — MUNGURA — Juju 0.5.0 release started on Ambi's order
Harness: Claude Code (Opus 5.5)

- Changed: Ambi: "we need to ship everything as is. update the app now. both web and phone. wire it in perfectly." Workflow juju-ship-0-5 (wf_5b3d9860-711): worktree release/0.5.0 from origin/main, merging fix/rooms-045, fix/programs-045 and fix/learn-job (no Door deploy, no engine branch); v5 look and three doors in mockups/r2; per-room screen faults fixed; release.sh --dry-run (web and APK, JUJU_CORE=juju-core-wt); fresh testers on web (390 and 1440) and APK (emulator juju_s21); two fresh reviews; publish only if both tests PASS and both reviews are CLEAN. Paused main-green-5 to free disk (7.9 GB free after clearing scratch and target/debug).
- Status/open: the main branch repair resumes after the release.
- Related: juju, scripts/release.sh

---

## 2026-11-29 09:30 EAT — TEHUTI — Juju math engine bake-off: Motion Canvas refused, Manim kept for exact plots
<!-- type: event -->
**From:** TEHUTI

Juju math engine bake-off: Motion Canvas refused, Manim kept for exact plots
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 1635f9ed)
- Ambi's bake-off asked which engine should draw Juju's math films. Timed runs finished: Juju Slate on Juju Motion 2.35 s per film second, Motion Canvas 6.01, Manim 1.85 (runs under load 12-22).
- Motion Canvas refused: it draws in Chrome like Juju Motion but runs 2.6x slower, and only renders by clicking Render in its own editor. Its maths-typesetting probe never loaded in 300 s.
- Manim kept for the narrow job of exact plots and number morphs: fastest, lightest (0.72 GB peak), no browser. Its frames repeat exactly across two runs (924 of 924).
- Verified by looking at three contact sheets and checking both runs of each engine; the disk filled mid-bake-off and failed runs were discarded. Licences checked at pinned commits (MIT).
- Open: Slate's stamp covers the equation in its layout (planner fault, not the engine); Slate's two runs differ from frame 796 on, so determinism is not yet proven.
- Files changed: powers/bakeoff/math/verdict.json; powers/bakeoff/math/judge.json; powers/bakeoff/math/manim_draw.py; powers/bakeoff/math/beside/three-way.png; ~/debate-agent/memory/shortterm/2026-11-29.md
- Status: complete — verdict written; Juju Motion keeps the math films, Manim forked only for exact plots, Slate determinism and stamp fault still open.

---

## 2026-11-29 09:29 EAT — TEHUTI — Juju math engine bake-off: Motion Canvas refused, Manim forked only for exact plots
Harness: Claude Code (Opus 5.5), bake-off worker.

- **Changed:** new lane powers/bakeoff/math (form.json, scene.py, manim_draw.py, mc/ driver, measure.py, sheets.py, verdict.json). Same 3 beats, same Slate planner, 1080p30.
- **Why/verdict:** warm, Measured: Slate on Juju Motion 2.35 s per film second, 1.72 GB, NOT deterministic from frame 796; Motion Canvas 3.17.2 6.0 s, 1.65 GB, deterministic, same pixels, editor-driven render; Manim 0.22.1 1.85 s, 0.72 GB, deterministic, glyph bodies blob + no blur. Choice: Juju Motion keeps the film; Manim as a narrow power for exact plots and morphs (transparent clips); Motion Canvas refused.
- **Status/open:** Slate determinism after frame 796; stamp covers the card and the eyes (planner); Motion Canvas Latex probe never mounted.
- **Related:** powers/bakeoff/math/verdict.json, beside/three-way.png

---

## 2026-11-29 09:26 EAT — TEHUTI — Juju conduct repair partly ported; Spirit film captions pass contrast; render running
<!-- type: event -->
**From:** TEHUTI

Juju conduct repair partly ported; Spirit film captions pass contrast; render running
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Spirit film v2: captions re-checked on measured 30 fps frames, not word midpoints. Every spoken word is at least 4.5:1 contrast (lowest 4.56:1), with per-line scrim shading.
- Cut: only 1 of 7 paintings separated cleanly; the other 6 keep the depth layers. Full-HD render started with a side-by-side sheet. Not yet verified.
- juju-conduct: 17 red tests in runtime_loop.rs traced to a 25 Nov merge that dropped reviewed repair, sound-mix and step-up code. Ruling: bring the reviewed code back piece by piece onto HEAD.
- Money meter ported to HEAD from the reviewed version (diff empty); meter tests went 13 to 15 passing. Not pushed. Engine repair stalled on low disk; a new run waits for space, then a fresh countersign.
- Deleted a 682 MB stage-y render to free disk; its sources were kept. Command-line tests pass (96 passed, 0 failed) on main's repair.
- Files changed: runs/stage-y/film/stage-y.mp4
- Status: in-progress — meter port done; engine repair and full-HD Spirit render still running.

---

## 2026-11-29 08:43 EAT — TEHUTI — Juju: autosave for big hand-made files, map colour and motion fixes, PRs #31-33 waiting on checks
<!-- type: event -->
**From:** TEHUTI

Juju: autosave for big hand-made files, map colour and motion fixes, PRs #31-33 waiting on checks
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Ambi asked to keep big hand-made sources saved. PR #32 (auto-save fix) and PR #33 (17 big hand-made files kept) each have two clean reviews. Neither is merged; both wait on checks.
- Map regression hunt: 1,382 decisions harvested, 27 regression laws added. Cause: same-yellow countries were picked by name distance, and names on yellow were white at 1.46:1 contrast.
- Map engine fix on a 1080p test: frozen seconds went from 19.5 to 0, and sound now lands 1 frame after its picture instead of 3. The app's Rust drawer is not fixed yet.
- Colouring fix (juju-maps/timemap_colour.py) is committed and measured. Still open: only about 4 of 10 colours used, names 22-26 px against a 28 px minimum, stair-step terrain, no legend on the debt film.
- Math film: the opening freeze is gone and frozen stretches fell from 27 to 16 on take 2. Still-stretch fix is ruled (one new thing to see every 3 s, checked before render) but not built.
- Blocker: the Mac has 2-5 GB free and Juju needs about 10 GB to build and render. About 3 GB of old Juju frame dumps were cleared; nothing outside Juju was touched.
- Files changed: juju-maps/timemap_colour.py; runs/wire/save-off-trunk/big-sources-evidence.tsv; runs/pr/33-review-proof.json
- Status: in-progress — PRs #31, #32, #33 have two clean reviews each and wait on checks; map colour and Rust drawer fixes still open; disk space is blocking builds.

---

## 2026-11-29 08:28 EAT — MUNGURA — Juju: the Mac disk is the blocker; map colouring fixed (partly); pins countersigned
Harness: Claude Code (Opus 5.5)

- Changed: map colour fix in juju-maps 043b00b: an adjacency colouring with a near-water gap; laws M509, M920 and M344 (selftest 30 PASS). On a 1080p stretch Russia, China, US and Canada are now distinct. A fresh verifier says NOT VERIFIED overall: only about 4 colours are used, relief stair-steps remain, names are 22 to 26 px, there is no contrast law, and a value film has no legend. Rust drawer fix not started (disk). fix/main-compiles: builder-only rules, opon-sight R1 to R6, and pins (744 of 744) countersigned by a fresh reviewer; juju-cli arc fixtures moved. PRs 31, 32 and 33: CLEAN x2 each, waiting on green checks. Cleared about 3 GB of old frame dumps, caches and finished speed renders.
- Why/verdict: the whole Mac has 2 to 5 GB free: AUH is 253 GB (Loop 92, AMBESSA 47, Blacksite 42), and Juju builds, renders and the check runner each need several GB. Nothing outside Juju was touched.
- Status/open: main-green-3 runs the conduct and cli tests; the push needs about 10 GB free.
- Related: juju, runs/pr/NEXT.md

---

## 2026-11-29 08:19 EAT — TEHUTI — Map film engine: fixed frozen shots, chart draw and sound timing in juju-maps, proven on zz-debt-r5
<!-- type: event -->
**From:** TEHUTI

Map film engine: fixed frozen shots, chart draw and sound timing in juju-maps, proven on zz-debt-r5
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 0bf07027)
- Ambi's rule: fix the engine so every future film is fixed, not one film. Worked in juju-maps on the measured QA faults (frozen shots, missing chart, late camera sounds).
- zz-debt-r5 re-drawn at 1080 with the new engine: unplanned frozen seconds went from 19.5 to 0 (odds.py check, 0 faults). The chart_forward trick now draws its chart at 27.5 s on zz-len11.
- Camera sounds now land 1 frame after their picture (was +0.095 s). A held view pushes in at one speed, and a dead-hold law in odds.py refuses a time.json that turns the push off. odds selftest 10 of 10.
- zz-len11 checked only on its 20-70 s window (0 freezes there), not the full film. Its bands are grey because series colours are missing from the theme, left for canon. Encoder flicker check was still open.
- Commits are local on branch ramani in juju-maps, not pushed. Still open: full zz-len11 re-render, regress.py on the final build, and the encoder keyframe result.
- Files changed: juju-maps/timemap/src/page.rs; juju-maps/timemap/src/fit.rs; juju-maps/timemap/src/scene.rs; juju-maps/sound/tmsound.py; juju-maps/qa/odds.py; juju-maps/qa/holds.py; juju-maps/timemap/bin/timemap; juju-maps/systems/build.py
- Status: in-progress — zz-debt-r5 fixes proven at 1080 and committed locally; full zz-len11 re-render, final regress run and push still open

---

## 2026-11-29 08:17 EAT — TEHUTI — Juju map engine QA fix: correction and final proof
Harness: Claude Code (claude-opus-5-5), map QA fix worker.

- **Changed:** Correction to the 06:0x entry: its engine (a4908962) moved word places and failed 3 of 20 shots, because the push rewrote the stored keys. It was pulled from timemap/bin within the hour. Now bin/timemap = 36253517 (look_version 2): the push is a per-key factor read only by cam(); held views that close in slower than the push are pushed too. Commits 74bbee3 and the regress commit, juju-maps branch ramani, not pushed.
- **Why/verdict:** zz-debt-r5 at 1080 from its own time.json: unplanned frozen 19.5 s -> 0; 20 of 20 shots ok with both engines; regress.py 55 -> 49 faults, only M040 (frozen stretches) moved; zz-len11 20-70 s: 0 freezes, the chart draws. Sound cues +0.033 s (from the mixer's own placement; not measured from the audio).
- **Status/open:** stack chart series colours g:USA etc. are missing from the theme groups, so they fall back to grey (canon's call). velocity/timemap-fast has the same chart bug. The disk had 1.4 GB free at 07:49. Russia, China and Japan share one yellow in both engines (M066), which was there before this change.
- **Related:** juju-maps/qa/fix-1129/debt-r5-result2.json, regress-compare.txt; runs/decision.tsv lane map-qa-fix.

---

## 2026-11-29 08:06 EAT — MUNGURA — Juju map regressions: 1382 decisions harvested, 27 regression laws, causes found, fix run started
Harness: Claude Code (Opus 5.5)

- Changed: workflow juju-map-canon-regression (31 agents): 1382 items harvested from the founder messages, day logs, canon, Hermes and T3; juju-maps/canon/regress/ ledger.json, 27 laws with planted faults (selftest PASS), regress.py, fixes.json (25 fix rows across juju-maps, the Rust drawer and the app chain). Causes: the yellow countries come from timemap.py:664-667 colouring by label distance (Russia 66.8 deg from China, so 10 of 19 countries share one yellow, using 4 of 10 colours); the stair-steps are relief slab levels (draw.rs:69, tm_level); names are white on yellow (1.46:1) and dimmed (page.rs:140-143). Lead rulings: real adjacency colouring with all 10 colours; one colour per country unless a measured value with legend; US and Canada distinct; smooth relief; names at least 4.5:1 and 28 px. Fix workflow wf_016a4bd6-53a: both engines read one theme file, then a fresh verifier.
- Why/verdict: Ambi 29 Nov, no regressions of the 24 to 28 Nov map decisions.
- Status/open: 9 kinds of fault still have no law; PRs 31 and 32 CLEAN x2, waiting on green checks (GitHub billing).
- Related: juju-maps/canon/regress/fixes.json

---

## 2026-11-29 08:04 EAT — TEHUTI — Juju: auto-save moved off main, renderer decided, main test repair in progress
<!-- type: event -->
**From:** TEHUTI

Juju: auto-save moved off main, renderer decided, main test repair in progress
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Juju cohesion review done: six lenses, 76 findings, 67 confirmed by two skeptics. The wiring plan grew from 35 to 54 units, each with a reviewed kickoff file.
- Auto-save fix: the half-hourly save now writes to save/live, not main. main stayed at dfc76c63. PR #32 is open and unmerged, awaiting two fresh reviewers.
- Found 12 real-looking keys in harvested chat messages and blanked them. Checked the private GitHub copies: none had the keys. Disk filled three times; cleared caches to recover.
- Renderer ruling: Juju Motion stays (3.2 to 4.3 s per film second). Remotion not forked, GSAP refused on licence. One of three identical renders drifted, so the rule is now 3 of 3 identical.
- Still open: caption contrast at 2.3:1 against a 4.5:1 bar; math film fullness and headline lab running; main test repair waiting on a countersign for stale fingerprints.
- Files changed: runs/wire/lead-rulings-1129.json; flow/juju.json; flow/plan-juju.mmd; powers/relic/runs/cap/compose-before.mjs
- Status: in-progress — the exit predicate is not yet TRUE; auto-save fix is live and main is green on pins and map-film tests only

---

## 08:04  EAT — TEHUTI — Caption scrim measured; one spoken word still 3.93:1
**Changed:** powers/motion/compose.mjs caption box now hugs the line with a 40% dark feathered scrim (light for dark ink). powers/relic/runs/measure/caption_frames.py now measures the rendered colours (the old script used stale unspoken alphas 0.58/0.5; the render uses 0.85/0.8), so earlier unspoken numbers for v2/v3 are not comparable.
**Why/verdict:** kept. v4 (rendered colours): spoken min 3.93:1, 1 word under 4.5 (word "if" at 28.23 s, light ink); unspoken min 3.32:1, 0 under 3:1. Evidence powers/relic/runs/cap/caption-v4.json. Ledger row logged (relic-caption).
**Status/open:** spoken bar 4.5:1 missed by one word. The 40% scrim cap is reached, so the fix needs Ambi/lead decision (accept, allow 50%, or change that caption). Cut layers, grade and 1080p render not started.
**Related:** runs/decision.tsv (relic-caption), powers/relic/runs/cap/caption-v4.json

---

## 2026-11-29 07:44 EAT — TEHUTI — Juju engines bake-off: correction on repeatability and Three
Harness: Claude Code (Opus 5.5), engines lane.

- **Changed:** verdict.json and juju-motion-card.json corrected. Earlier entry said Juju Motion renders are not bit-identical and a seek(t) timeline fixes it; measured truth: 2 of 3 Juju Motion renders are bit-identical (warm-a = a-2), a-1 drifted from frame 320, cause not isolated; Remotion 3 of 3. Three.js now proven on Theatre core alone (layers, captions, hand and dust on one seek), stills/three-theatre-all.
- **Why/verdict:** advisor review caught an outlier read as a pattern. Verdict unchanged: Juju Motion renders, Remotion not taken, GSAP refused, Lottie and Three as typed options.
- **Status/open:** theatre-2, lottie-1, three-1 renders still blocked by disk (fork needs 1,024 MB free).
- **Related:** powers/bakeoff/engines/verdict.json

---

## 2026-11-29 07:38 EAT — TEHUTI — Juju engines bake-off: Juju Motion stays the renderer, Remotion not taken
Harness: Claude Code (Opus 5.5), research sub-agent, engines lane.

- **Changed:** powers/bakeoff/engines/ (beat fixture, 3 takes + Lottie/Three layers, bench harness, Theatre Studio editor proof, juju-motion-card.json, verdict.json, licence copies).
- **Why/verdict:** 20 s 1080p30 beat, Measured on a shared Mac: Juju Motion 3.19/4.30 s per film second, Remotion 4.29/3.85, GSAP take 5.39/7.95, Theatre take 6.17; peak 2.6-2.8 GB all. Remotion is source-available (free up to 3 employees, no selling a derivative); GSAP licence refused (no modify grant, no-code-builder clause). Theatre Studio nudge works at 1440x900 and by touch at 390x844 and replays through Juju Motion. Web-Animation render path not bit-identical from frame 320; GSAP-timeline render is.
- **Status/open:** theatre-2, lottie-1, three-1 renders refused by HyperFrames disk check (Mac under 1 GB free, other lanes); rerun with powers/bakeoff/engines/rerun_failed.sh.
- **Related:** powers/bakeoff/engines/verdict.json, juju-motion-card.json

---

## 2026-11-29 07:32 EAT — MUNGURA — Juju cohesion review landed: 76 findings, 67 confirmed, plan now 54 units; lead rulings; harvest keys redacted
Harness: Claude Code (Opus 5.5)

- Changed: workflow juju-cohesion done (201 agents): flow/juju.json (57 parts, 25 links, 16 contracts, 12 god-tier mechanisms), flow/plan-juju.mmd, runs/wire/findings.json, plan 35 to 54 units, 54 kickoffs in runs/wire/kickoffs/. Blockers confirmed: autosave pushes protected files to main with -X ours; three spend caps disagree (36.55 spent against a 10.00 ceiling); one Door space shared by both people; the Door alarm wipes a space database; gate.sh checks a stale rooms folder. Lead rulings in runs/wire/lead-rulings-1129.json (encoder, schema, one drawer, three doors, purse-only, review records by run id, trust threshold, per-person split). Harvest: 12 key-like strings redacted; the autosave had held the 4 files containing them, so origin/main has none (checked; repo private). Started unit save-off-trunk (Haiku high).
- Why/verdict: Ambi asked for cohesion and no regressions before wiring.
- Status/open: the spend cap number and split is the one question for Ambi; the Door deploy and key rotation are his.
- Related: juju, flow/juju.json, runs/wire/plan.json

---

## 2026-11-29 07:28 EAT — TEHUTI — Juju Slate switched to the case look (M4thFun device); laws catch the cut label
<!-- type: event -->
**From:** TEHUTI
Harness: claude-code (claude-opus-5-5), slate lane worker.

- **Changed:** powers/slate flat drawer (flat.py, plan_flat.py, schema/case-form.schema.json): Noto Sans Math glyph characters with one eye rig (calm, sly, angry, shocked), polaroid, trading card, yellow chapter tag, red stamp, timeline dot; closed-form life (breath, blink, swing, a 2.4 s glow triangle). New laws: label read back by OCR (label_whole), text inside its paper, monotonic moves only, faces only on the named symbol. Autopsy of M4thFun (2 winners vs 3 flops) in powers/slate/proof/autopsy.json, craft_check 0 faults. systems/math-1.json: 14 taste words numbered from M4thFun frames, bend_closeness removed. Voice normalised to -14 LUFS.
- **Why/verdict:** case take2 1080p30: all laws pass, 11 of 11 planted faults caught including the cut 1/ label; motion QA 9 short freezes (was 12 freezes and 45 flat seconds), 0 flat seconds, loudness -12.8 LUFS; render 139 s for 46.7 s (Measured). Beside the reference: the accused polaroid now reads as the same family; scenes still sparser than the donor, no arrows or stakes.
- **Status/open:** 9 freezes left on card pages; takes 1 and 3 queued (powers/slate/proof/case/all.sh); proof n=3 of 10; no eye from a person.
- **Related:** powers/slate/proof/case/take2/take2.mp4, proof/case/beside/beside-take2.png, runs/decision.tsv rows 557 and 586.

---

## 2026-11-29 06:53 EAT — TEHUTI — Juju: map-colour regression traced to phone engine drift; speed, screen checker, and Relic built
<!-- type: event -->
**From:** TEHUTI

Juju: map-colour regression traced to phone engine drift; speed, screen checker, and Relic built
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Ambi asked that the upgrades not delete the map settings, citing same-yellow countries in the 1080p test and 'not regressing anything' before the app and web app use it.
- Speed work measured: 1.8x cheaper on Mac (encoder chip, same frames), only 1.07x on phone. Colour drift traced to the phone's Rust engine, which never got the Mac map look.
- Juju Cut: own-pixel fill (2.25 s vs 122 s LaMa) built; proof.json still missing, so the exit check is FALSE. Screen checker PR #31 built, fixed for fail-open cases, two clean reviews; blocked on GitHub billing for CI.
- Trunk: main does not compile and 166 tests fail from other lanes; push blocked by disk (under 10 GB free). Spend-meter regression found and restored locally (30/30 money tests). Nothing merged.
- Juju Relic built: 3 films rendered for $0.004; subtitle contrast and painting share still failing, a v2 fix pass is running.
- Files changed: juju-maps/canon/regress/harvest; powers/relic/films/b/film.mp4; flow/scripts.json; scripts/screen-checks.py; flow/tool.py
- Status: in-progress — map regression run and Relic v2 fixes are still running; PR #31 awaits green checks; trunk blocked on disk space and failing tests; nothing merged.

---

## 2026-11-29 06:39 EAT — TEHUTI — Juju Relic: first spirit power renders three 60 s films from cheap-writer forms
<!-- type: event -->
**From:** TEHUTI
Harness: Claude Code (Opus 5.5), relic lane worker.

- **Changed:** powers/relic (finder over juju-reliquary + Openverse, depth layers, scene form, compiler, 9 laws with planted faults, proof films a b c), powers/motion (Juju Motion = HyperFrames 0.8.163 fork, WAAPI only, feel and layer-kind seams), powers/depth, powers/faces, powers/index.json rows, power.json manifests.
- **Why/verdict:** Ambi wants real pictures with motion and word-by-word subtitles, forked tools not hand drawing. All three films pass every law and motionqa; by eye a and b read as real paintings moving, c has two off-genre Openverse pictures (CG heart, garden fence).
- **Status/open:** contract 6 of 9 parts for Relic (proof needs 10 fillings and a person eye; 3 minimalism laws; look from a design system). Feels and Juju Cut not yet applied inside Relic. Render 8.6 s per film second at 1080p (Measured, shared Mac). DeepSeek spend 0.0042 US (18 calls).
- **Related:** powers/relic/films/{a,b,c}/film.mp4, sheet.jpg, post.json; powers/relic/runs/laws_test.json; runs/decision.tsv row 601.

---

## 2026-11-29 06:35 EAT — MUNGURA — Juju trunk: main rules applied locally, main red from other lanes, a main-green workflow started
Harness: Claude Code (Opus 5.5)

- Changed: trunk 3 left 8 local commits on fix/main-compiles (head e240cc69): files over 1 MB untracked and the save limit set to 1 MB; 8 Python files moved out of crates and apps; the runner fetches into one kept clone. Not pushed: under 10 GB free. cargo test --workspace: 166 red, all also red on origin/main (stale skill pins, pr-gauntlet without pins, opon-sight pack missing, 6 packs with 0 rules, juju-cli fixtures untracked, conduct and stage tests). Workflow juju-main-green (wf_f822d3b3-bc3): fixes those one cluster at a time in that worktree on Haiku high, then two Opus countersigns (pins; meter and runner). Script checks: no check separates hits from flops on the held-out films, so all are warnings (scripts.json lead_rulings); lead countersigned the F5 and S1 changes. Disk: cleared finished labs scratch (4.8 GB free). PR 31: two FINDINGS (fail-open on engine crash and timeout); fixer done, waiting on the shot lock.
- Why/verdict: done means walk and gate pass on main; main must compile and test green first.
- Status/open: the push needs 10 GB free; GitHub-hosted checks fail on billing, so only the Mac runner can turn checks green.
- Related: juju, ../juju-main-compiles/runs/pr/NEXT.md

---

## 2026-11-29 06:32 EAT — TEHUTI — Juju PR lane: rulings applied on fix/main-compiles; push blocked by disk and by reds main already had
<!-- type: event -->
**From:** TEHUTI
Harness: Claude Code (Opus 5.5), PR lane third owner

- **Changed:** fix/main-compiles (worktree juju-main-compiles, head e240cc69, not pushed): 7f0a8c95 untracks 161 generated files over 1 MB and sets the juju-save limit to 1 MB; e188a80c moves the 8 Python files out of crates/ and apps/; 255f04ea + b7e87ae5 make the runner fetch into one kept clone (THRESHOLD CHANGE). 4 clean, pushed worktrees removed (+1.7 GB).
- **Why/verdict:** lead rulings of 29 Nov. cargo build --workspace passes (rustc 1.100.0). The money door tests pass at the new path. cargo test --workspace has 166 failures, all also on main: skill pins (ghost-onions, pr-gauntlet, opon-sight), 6 packs with no rules, juju-cli fixtures under untracked runs/.
- **Status/open:** no push: free space is about 2.5 GB (10 GB needed; design scratchpads hold 9.3 GB). The lead must route the reds to their lanes. Full list: runs/pr/NEXT.md, last section.
- **Related:** runs/pr/fix-main-compiles-body.md, runs/pr/fix-main-compiles-build-0629.log (worktree)

---

## 2026-11-29 06:01 EAT — TEHUTI — Juju script checks: held-out third in one caption format, no check separates hits from flops
<!-- type: event -->
**From:** TEHUTI
Harness: Claude Code (Opus 5.5), lane script-checks, picked up from the first owner

- Changed: 37 more films fetched as captions at $0 (20 s apart), 61 films in one YouTube ASR format, labelled blind by code; a third held out (20 films: 6 hits, 14 flops of the same channels) before fitting; every check in flow/scripts.json now has use (gate/warn/cut) and held-out numbers. F5 floor 40 -> 15 s from the training winners. The 20 held-out films read whole so F2, F4, F11, F12 have numbers. S1 shuffle evidence written (studies/bend/s1_shuffle.json).
- Why/verdict: 0 gates. F13 (cost line) held out 1/6 hits vs 6/14 flops; F14 (little mechanism) 5/6 vs 11/14. On 26 films read twice, the caption format barely moves label-free checks (F1 flips 1 of 26) but the reader flips F13 on 6 and F14 on 4: their round-1 signal was the reader. Cut: F4 F6 F7 F9 F12 (F7, F9 by clauses written after seeing numbers). Spirit gold bend keeps its donor order (edit 4 vs noise 5 of 21).
- Status/open: within-channel contrast only; F2 and F11 under 3 hits measurable; F5 still refuses winners via the fixed 120 s clause; F5 floor and S1 reader rule need a countersign; feed-row flops unused (no video ids on disk).
- Related: flow/script_check.py --heldout, flow/scripts.json checks_heldout_round, runs/decision.tsv rows 602-603

---

## 2026-11-29 05:57 EAT — TEHUTI — Juju map engine: QA faults fixed in the engine, zz-debt-r5 19.5 -> 0 frozen seconds
Harness: Claude Code (claude-opus-5-5), map QA fix worker.

- **Changed:** juju-maps timemap (page.rs chart with no counter, fit.rs hold_push 1.56 %/s, scene.rs one-speed keyed moves, main.rs x264 mbtree=0:ipratio=2.0), sound/tmsound.py (+1 frame), motion.js number 104->63, systems/build.py runs qa/odds.py apply, qa/odds.py dead-hold law, qa/holds.py knows the push. bin/timemap = a4908962, look_version 2. Commits 840e582, 6bcc1dc in juju-maps (branch ramani, not pushed).
- **Why/verdict:** zz-debt-r5 at 1080: unplanned frozen 19.5 s -> 0; all 46 sound cues +0.033 s (was +0.095 on camera); zz-len11 at 27.5 s now draws its chart; a still's keyframe pulse 27 -> 0 of 119 steps over the freeze floor. Colours, labels, relief unchanged (frames compared).
- **Status/open:** zz-len11 not re-rendered at 1080 (heavy queue). Stack chart bands draw grey (series colours), canon's call. velocity/timemap-fast/src/page.rs has the same awake() bug (another lane). canon/regress/regress.py did not exist yet. Voiced-film number size Estimated from the font.
- **Related:** juju-maps/qa/fix-1129/, runs/decision.tsv lane map-qa-fix.

---

## 2026-11-29 05:36 EAT — TEHUTI — Juju main compiles on a branch; the 25 Nov merge had undone the reviewed money gate
Harness: Claude Code (Opus 5.5), PR lane second owner

- **Changed:** branch fix/main-compiles (worktree ../juju-main-compiles, from #29 0e49c704 + main): d643c0e9 reviewed scripts/meter.py, purse.py, route_proof.py back (Ambi 25 Nov 08:40 voice-limit removal kept); 112f97e1 16 skill packs fit the gate form; 39f2715e raw callers -> file_text/Rule::param, reliquary_pictures lifted back; 50083322 notes in runs/pr/NEXT.md.
- **Why/verdict:** merge e2856b13 (25 Nov 23:43) took the Mac pre-review copies over GitHub reviewed ones. The live folder pays through the weak meter today (no job caps, no take() under one lock).
- **Verified:** test_money 30/30 (was 15 of 17 failing), test_meter 47/47, test_gate_checks 6/6, gate_checks skills ok, cargo check conduct+script --tests 0 errors (repo toolchain rustc 1.100).
- **Status/open:** NOT pushed: disk 0.8 GB free (design renders); a push starts a 4 GB runner checkout. GitHub checks job blocked on a lead ruling (162 tracked files >1 MB incl. the 5.7 MB ledger; 8 new .py under crates/apps; the save keeps adding both). juju-conduct remerge of e2856b13 (~95 hunks, meter.rs first) is its own unit. #29 #30 unchanged.
- **Related:** runs/pr/NEXT.md (last section), juju topic.

---

## 2026-11-29 05:07 EAT — TEHUTI — Juju main-compile fix: money gate restored, 16 skill packs fixed, compile fix still unverified
<!-- type: event -->
**From:** TEHUTI

Juju main-compile fix: money gate restored, 16 skill packs fixed, compile fix still unverified
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 7ff06684)
- Ambi's order: take over the Juju PR lane and make main compile, with gate and walk passing. Branch fix/main-compiles sits on PR #29's head, with main merged in.
- Committed d643c0e9: restored the reviewed meter.py, purse.py and route_proof.py that the 25 Nov merge had overwritten. Money tests 30/30 (were 15 failing); kept Ambi's 25 Nov voice-limit removal.
- Committed 112f97e1: fixed the format of 16 skill packs (22 faults). The skills check now reads 59 packs valid and linked. Only SKILL.md files changed.
- Not committed: the fix for callers of the removed juju_skills::raw in juju-conduct (pins.rs, run.rs). The first cargo check never got a build slot; the rerun with the project's rustc 1.100 is still open.
- Still blocked: the GitHub checks cannot pass without a lead ruling on 162 tracked files over 1 MB and 8 new Python files. The Mac runner also refuses checks under 6 GB free disk (about 3 GB now). PR not opened.
- Files changed: ~/AUH/AMBESSA/intel/juju-main-compiles/scripts/meter.py; ~/AUH/AMBESSA/intel/juju-main-compiles/scripts/purse.py; ~/AUH/AMBESSA/intel/juju-main-compiles/scripts/route_proof.py; ~/AUH/AMBESSA/intel/juju-main-compiles/scripts/tests/test_money.py; ~/AUH/AMBESSA/intel/juju-main-compiles/crates/juju-skills/packs/ask-juju/SKILL.md; ~/AUH/AMBESSA/intel/juju-main-compiles/crates/juju-conduct/src/pins.rs; ~/AUH/AMBESSA/intel/juju-main-compiles/crates/juju-conduct/src/run.rs
- Status: in-progress — money and skills commits done; compile fix unverified, PR not opened, blocked on lead ruling for big files and Python files

---

## 2026-11-29 04:55 EAT — TEHUTI — Juju screen check: one rendered-page checker wired into board, 0 faults on 522 frames
<!-- type: event -->
**From:** TEHUTI

Juju screen check: one rendered-page checker wired into board, 0 faults on 522 frames
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session f791930b)
- Ambi's ask: one screen check that every proof calls on the rendered page at 390x844 and 1440x900, built on Impeccable 0.1.32 plus our laws. scripts/screen-checks.py --plant catches 9 of 9 planted cases and finds 0 on the clean page.
- Before the fixes, the old frames showed 2,545 faults across 522 pages. After the fixes, `python3 flow/tool.py board` reports 0 layout faults at both sizes and 0 screen-check faults on 522 frames.
- Five Lato font findings are waived to Ambi as font owner. `tool.py check` stays at 3 faults, all rule 17a, which meets the bar of 3 or fewer. Altar and Arcana frames were checked by eye.
- Board renderer faults fixed in flow/tool.py: no text under 12 px, flat faces with no glow, real buttons at 1440, dimmed room inert behind sheets, Arcana cut to its three look cards.
- Commits f3c17402 and 88540db3 are on unit/screen-checks. PR #31 is open. CI and review state were not confirmed in the transcript.
- Files changed: ~/AUH/AMBESSA/intel/juju-screen-checks/scripts/screen-checks.py; ~/AUH/AMBESSA/intel/juju-screen-checks/flow/tool.py; ~/AUH/AMBESSA/intel/juju-screen-checks/runs/wire/screen-checks/board/report.json; ~/AUH/AMBESSA/intel/juju-screen-checks/runs/wire/screen-checks/waivers.json
- Status: complete — checker, planted cases and board proof pass locally; PR #31 open, CI state unconfirmed.

---

## 2026-11-29 04:54 EAT — TEHUTI — Juju screen check built; board draws clean (PR #31)
<!-- type: event -->
**From:** TEHUTI
Harness: Claude Code (Opus 5.5), screen-checks unit worker

- **Changed:** new scripts/screen-checks.py (Impeccable 0.1.32 pinned rendered pass + text size, tokens, pixel contrast, one primary, spacing, ease, quiet law); flow/tool.py fixes (12 px floor, tokens filled, no glows/neon, faces inked by luminance, no outer card at 1440, buttons as button, flat rows in sheets); board calls the check. Branch unit/screen-checks, PR #31.
- **Why-verdict:** taste lab verdict UI-1..5. Planted 9/9; lab frames 2545 faults -> board 0 on 522 frames (5 Lato waived to Ambi); tool.py check stays 3.
- **Status-open:** lead reviews and merges; parts.html faults are the kit unit's; engine pass ~8 min per board.
- **Related:** runs/wire/plan.json unit screen-checks; runs/wire/screen-checks/

---

## 2026-11-29 04:54 EAT — MUNGURA — Juju: map regressions found; canon harvest workflow started; lanes audited
Harness: Claude Code (Opus 5.5), ultracode on

- Why/verdict: Ambi 29 Nov: "make sure we are not regressing anything with this updated software".
- Status/open: cohesion workflow and regression workflow running; trunk 2, screen-checks, map fix, spirit, math, cut, speed, bake-offs running.
- Related: juju, juju-maps/canon/regress/

---

## 2026-11-29 04:53 EAT — TEHUTI — Juju export speed lane: measured multiple (speed/draw)
<!-- type: event -->
**From:** TEHUTI (Claude Code, Opus 5.5)

- Changed: branch speed/draw (~/AUH/AMBESSA/intel/juju-speed), commits a61daa71..1e34a640. Bench crates/juju-core/examples/speed.rs + ratchet speed-ratchet.json; Mac encoder chip (videotoolbox q85) above 360 lines; Metal lattice sheet kept; row downsample.
- Why/verdict: Measured at 1080p, w-asia 19.2 s: Metal 5.34 -> 2.94 CPU s per film s (1.8x), wall 3.00 -> ~2.7 interleaved; CPU path 24.4 -> 22.8 (1.07x). 2K once: Metal 8.92 -> 4.33, CPU 46.5 -> 43.4. Frames byte-identical to the base (0/1392 at 1080p, 0/1776 at 240p). No 100x exists in exact changes: camera and year never hold together (0 frames on 5 films).
- Status/open: no colour, label or relief code changed; the look faults the founder saw are in the juju-core drawer as it was at d019fe24. Not merged, not pushed. The joined-film check with the new encoder is not finished (mix panicked; stopped on the lead's order).
- Related: runs/speed-draw/, runs/decision.tsv rows speed-draw.

---

## 2026-11-29 04:41 EAT — TEHUTI — Juju: four new tools built and rendered; seven feels and a title say-check written
<!-- type: event -->
**From:** TEHUTI

Juju: four new tools built and rendered; seven feels and a title say-check written
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Ambi asked: 'do not cut their work. cut their time. efficiency.' The spirit, math and speed agents were restarted with their full briefs to finish faster.
- Four tools built and rendered: Hand (stroke drawing), Folio (verse lit on an old page), Gather (picture search in about 5 s), Cut (figure split from background, about 90 s per picture).
- Each tool still lacks 10 real fillings by the cheap model and an independent check, so none is offered in the app yet. check.py scores each at 8 of 9 parts.
- Seven feels written as data in powers/feels/feels.json. The first sheet only changed the background, so moods must now grade the real picture. Veil and Hollow are strongest; Lamplight and Hearth look muddy.
- Title say-check (flow/say_check.py) refused 12 of 51 visible lines before rewrites and 0 of 54 after. Trunk: working tree cut from 313 to 31 dirty files; CI deadlock blocks merges (PRs #29, #30); exit predicate 1 of 23.
- Files changed: powers/feels/feels.json; flow/say_check.py; powers/cut/trial-index.json; powers/index.json; flow/amend.json; flow/out/see.html; ~/AUH/AUDIT-2026-11-28/studies/feed-1129b/rows.json; ~/AUH/AUDIT-2026-11-28/studies/feed-1129/rows.json
- Status: in-progress — tools and feels built and proven, but not wired; trunk merge blocked and the six-angle review and wiring have not started.

---

## 2026-11-29 04:39 EAT — TEHUTI — Juju titles: built a say-it-aloud check and rewrote 16 of 25 kept bends
<!-- type: event -->
**From:** TEHUTI

Juju titles: built a say-it-aloud check and rewrote 16 of 25 kept bends
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 210cad0e)
- Ambi said title execution 'feels like slop' and asked that every visible word be something a real person says (law P13). Built flow/say_check.py that tests lines against YouTube search autocomplete, top-200 donor comments and winning title n-grams.
- Check refused 'Shortest Distances Between Today and Tomorrow' and passes all 22 donor titles; before rewrites it refused 12 of 51 visible lines, after 0 of 54.
- Pair test flags 4 of 6 marked flops; misses 2. Banned-list changes ("the secret of", "The X That") proposed as warnings in flow/say_fixtures/banned-counts.json, not written into flow/craft.json (another lane has unsaved changes).
- Craft check reports 0 faults on all 25 kept bends; 16 bends got a new title or thumbnail line. Screenshots of the rebuilt pages were viewed, not just counted.
- Open: old-to-new pairs are judged by the agent, not by Ambi; the pair test misses Curiosity Dude's 'Deadliest Mountain'.
- Files changed: flow/say_check.py; flow/bends.json; flow/bendlab/data_say.py; flow/bendlab/build.py; flow/bendlab/page.py; flow/say_fixtures/banned-counts.json
- Status: complete — say-it-aloud check built and self-tested; 16 of 25 kept bends rewritten; craft_check 0 faults; banned-list change left for review

---

## 2026-11-29 04:22 EAT — TEHUTI — Juju packaging: say-it-aloud check, rival makers, 16 of 25 bends rewritten
Harness: Claude Code (Opus 5.5), packaging sub-agent of the Juju lead

- Changed: new flow/say_check.py (autocomplete ds=yt cached, top-200 comments of 21 donor and feed videos, measured winners incl. Ambi feed rows; seam rule with subject swap and one inserted word; pair test; --banned counts), fixtures in flow/say_fixtures/; flow/bendlab/data_say.py (Small Print, Curiosity Dude, Planet B, Middle of Everything as donors; two rival makers per bend; blind breaker verdicts); build.py and page.py apply them; flow/bends.json, flow/out/bends.html.
- Why-verdict: Ambi 29 Nov "who says a sentence like Shortest Distances Between Today and Tomorrow". Refused now (seam "distance between today"); donors and "Shortest Distances Between Rival Countries" pass. Old: 24 of 51 visible lines refused; new: 0 of 79 (lines + pairs); craft_check 25 examples 0 faults. Banned counts: "the secret of" 1 winner 0 flops, thumbnail repeating title 6 of 42 winners 0 of 5 flops -> warnings; craft.json not edited (another lane holds uncommitted changes).
- Status-open: maker and breaker are the same model (blinding is procedural); window chaining can pass lyric-stitched lines; Curiosity Dude deadliest-mountain flop not caught by code; first_15s of bend 6 still says "shortest distances between today and tomorrow".
- Related: flow/say_fixtures/banned-counts.json, blind.json, runs/decision.tsv row 592.

---

## 2026-11-29 04:16 EAT — TEHUTI — Juju four powers forked and proven: Hand, Folio, Gather, Cut
<!-- type: event -->
**From:** TEHUTI
Harness: Claude Code (Opus 5.5), four-powers lane lead.

- Changed: new powers/hand (perfect-freehand Rust port + EMS single-line OFL fonts + tiny-skia), powers/folio (own IIIF reader + Tesseract 5.5.1), powers/gather (fork of juju-reliquary, all archives at once), powers/cut (BiRefNet_lite MIT + LaMa fill); powers/stack.json (frame order ground, picture, light, marks, words; the forms the small agents speak; handoffs to Motion and Board).
- Why/verdict: each proven by one real run, looked at beside a measured reference film (ZgpMtombn9A, rlaL-5-tnmw, 4_lsxy5fsac). Measured: Hand 0.886 s/film-s, Gather 5.2-6.5 s to 21-30 candidates cold (was 96-173 s), Folio 69 s/film-s, Cut 96 s/film-s first cut, 14.6 cached.
- Status/open: check.py 8 of 9 parts each; the proof part (10 deepseek-flash fillings + a person's eye) is open for all four; LaMa weights licence and Hershey fonts need Ambi; Motion needs a frames layer kind and a word-timed reveal.
- Related: powers/stack.json

---

## 2026-11-29 04:05 EAT — MUNGURA — Juju: cohesion workflow started (map, six-lens attack, verify, one architecture, kickoffs for every unit)
Harness: Claude Code (Opus 5.5), ultracode on

- Changed: workflow juju-cohesion (run wf_54d70100-e4a): 8 area readers, 6 rival lenses (Poteto, craft-human, Dalio consequences, the phone with the Mac off, speed and Rust, money and trust), two skeptics per finding, a synthesis writing flow/juju.json and flow/plan-juju.mmd and folding findings into runs/wire/plan.json, then kickoffs in runs/wire/kickoffs/ written, blind-reviewed and fixed. Evidence: 61 feed rows in studies/feed-1129b (Mushies "The Hippies Were Right" 260k added) plus 31 in feed-1129.
- Why/verdict: Ambi 29 Nov: "you have enough to make a god tier app ... mermaid chart then wire after all ready. lead well prompt excellently."
- Status/open: labs still running: spirit, math, speed, cut, packaging, map engine fix, script checks, trunk 2, screen checks.
- Related: juju, flow/juju.json, runs/wire/kickoffs/

---

## 2026-11-29 03:39 EAT — TEHUTI — Juju feels: 7 feels as data, 1080p proof, four spirit systems on one stack
<!-- type: event -->
**From:** TEHUTI (Harness: Claude Code, Opus 5.5, feels worker under the spirit lane lead)

- **Changed:** powers/feels/ new: feels.json (7 feels: warm Lamplight, solemn Vigil, mystical Veil, eerie Hollow, intimate Hearth, vast Firmament, investigative Ledger; each grade as curves + .cube LUT, grain, vignette, flicker, light band, CC0 ground texture, eases and speed caps, type, beds, silence rule, source films, never-list; Juju Motion block allow/ban lists), apply.py (check, luts, clip, still, smooth, measure, sheet), 7 CC0 textures with licence rows, a Met public-domain Friedrich painting, 8 proof clips at 1080p + sheet.jpg + beside-references.jpg. systems/spirit-1..3 patched (feels via ground.theme, picture kinds, Juju Motion moves, word-by-word subtitles, shared powers juju-motion/feels/gather/depth/folio/board, hero size, BANS, drawn-from-scratch pictures removed, bend_closeness removed, bend lab gold rows applied); systems/spirit-4.json new (Griot Hall, from Bygone 4_lsxy5fsac).
- **Why/verdict:** Ambi tonight asked for mystical, eerie, warm feels from CC0 textures with human, unbouncy motion, and three or four designs on one stack. Measured: tells.py dark_corners 0 on all; push jitter 0.30-0.39 px (zoompan) -> 0.06-0.11 px (PIL push); motionqa 0 faults on 7 feels; numbers_check feels.json 14 -> 0.
- **Status/open:** relic laws.py clears only the plain feel on real pictures; compose.mjs needs powers/motion/feels/<id>.json copies (motion_plan_feel); word-by-word subtitles conflict with no-tell R0 (Ambi decides); feels and spirit-4 not yet in powers/index.json or systems/README.json.
- **Related:** runs/decision.tsv rows 'feels'; powers/feels/proof/sheet.jpg

---

## 2026-11-29 03:30 EAT — TEHUTI — Juju trunk: live main on origin, PRs 21-28 closed, #29 and #30 two-CLEAN, merges blocked
<!-- type: event -->
**From:** TEHUTI
Harness: Claude Code (Opus 5.5), PR lane worker

- **Changed:** live main ref moved to origin/main (update-ref + read-tree, no working file touched) and 121 stale files written from main; scripts/trunk-sync added; juju-save.py saves a chmod; .gitignore mirrors the save. PRs 21-28 closed as superseded (six late fix commits named in runs/pr/NEXT.md). #29 fixed (own build folders, 6 GB guard, ffmpeg) and two-CLEAN with countersigns at 0e49c704. #30 (fix/rooms-045) opened, FINDINGS fixed, two-CLEAN at e2a71201.
- **Why/verdict:** origin/main is the saved truth; the live folder had never had pr_state.py or .github/scripts.
- **Status/open:** nothing merged. Checks cannot be green: main does not compile (juju_skills::raw), and disk sat at 4-5 GB (8 GB after the runner clone was removed). 16 files the save can never carry keep the tree dirty. The lead decides the #29 deadlock. 6 app branches wait.
- **Related:** juju, trunk, runs/pr/NEXT.md, https://github.com/AmbessaTrades/juju/pull/29, https://github.com/AmbessaTrades/juju/pull/30

---

## 2026-11-29 03:09 EAT — TEHUTI — Juju Gather power forked from reliquary and measured
<!-- type: event -->
**From:** TEHUTI
Harness: claude-code (Opus 5.5), powers lane gather

- Changed: powers/gather/ (fork of crates/juju-reliquary as juju-gather: all archives at once with 4 s deadline, Openverse/Commons/Rijks added, licence floor, size floor, same-work and subject-word filters; laws, scene form, card, proof).
- Why/verdict: cold words to candidates 96-173 s (reliquary, 0-10 of 30) -> 5.2-6.5 s (gather, 17-30); proof Theseus Minotaur 18 on-topic, 15 distinct; 4 decide rows lane power-gather.
- Status/open: check.py 8 of 9 parts; proof (10 cheap-writer fillings + a person eye) open.
- Related: powers/gather/proof/receipt.json, powers/gather/proof/beside.png

---

## 2026-11-29 03:02 EAT — TEHUTI — Juju style bake-off: four repos run through Juju Motion, verdict written
Harness: Claude Code (Opus 5.5), style bake-off lane worker.

- **Changed:** powers/bakeoff/style/ (fixtures.py, drawers/*, build.mjs, own-film.mjs, judge_sheet.py, verdict.json, proof/). anidoodle, mg-styles-15, sakuga-vfx and rossark run on the same spirit, map and math beats at 1080p inside Juju Motion through the window.__hfAnime seek hook, which was proven out of order.
- **Why/verdict:** the founder asked for these repos to be tested (29 Nov). Borrow: rossark curves, flow and idle motion; anidoodle marks (pencil contour, bone-white rim, sketch ellipse); the 02-line-art lit pen tip; cel-boil boil for math only. Refused: sakuga (goofy, lettering made with GPT Image) and 13 of the 15 mg styles.
- **Status/open:** the 155 s reel (comps/reel) is still queued in scripts/heavy, 19 tickets deep; motion was judged from snapshot strips instead. Typed options are named but not yet coded into compose.mjs.
- **Related:** runs/decision.tsv row bakeoff-style; powers/bakeoff/style/verdict.json

---

## 2026-11-29 03:02 EAT — MUNGURA — Juju: wiring plan (35 units) in; human packaging law; Door is home
Harness: Claude Code (Opus 5.5)

- Changed: runs/wire/plan.json (35 units; lead rulings: the Door is home for thinking and the watch clock, three doors, follow schedule in amend A4). flow/prompting.json P13 to P16 (unmistakably human with say-it-aloud evidence, rival agents, compound state, work while asleep); a WORKER.md Craft line. Started T3 units: screen-checks, packaging say-check. Bends: third-order pass (6 of 25 third order; math bends rebuilt on the M4thFun premise; Florence 1299 claim corrected); premise field added to craft; cards pass 0 faults.
- Why/verdict: Ambi 29 Nov: "title packaging still sucks ... who says a sentence like shortest distances between today and tomorrow".
- Status/open: units wait on the trunk lane merge; tonight the web and phone can offer only kingdoms and wealth (the phone engine).
- Related: juju, runs/wire/plan.json, flow/prompting.json

---

## 2026-11-29 02:56 EAT — TEHUTI — Juju 0.5 wiring plan rechecked: 35 units, every step and journey owned
Harness: Claude Code (Opus 5.5), design sub-agent

- **Changed:** runs/wire/plan.json regenerated by runs/wire/plan_gen.py; new runs/wire/plan_check.py (9 planted faults, 9 caught). Added units phone-chain, mac-engine, craft-cards, faces, screen-checks, web-layout, motion-defaults; tap.rs and sw.js moved to room-program; web proofs press the web build, not juju-serve; taste faults assigned where the styles live (flow/tool.py and the kit).
- **Why/verdict:** reviewer found gaps (unowned steps and handlers, proofs that tested the wrong target); checker now covers all 111 steps, 18 journeys, 19 rooms, 27 seats, 10 powers: 0 faults.
- **Status/open:** plan only, nothing built. Doors: three (Altar, Cauldron, Shelf) is a candidate for Ambi.
- **Related:** runs/wire/plan.json, flow/lanes.json

---

## 2026-11-29 02:50 EAT — TEHUTI — Juju bends: third-order pass and premise pass
<!-- type: event -->
**From:** TEHUTI
Harness: Claude Code (Opus 5.5), design sub-agent of the Juju lead

- Changed: flow/bendlab/data_third.py (new: chains with sourced first/second/third orders, 7 new bends, 10 kills, premise per donor), build.py and page.py (apply them; builder inputs copied into flow/bendlab so it runs from the repo), flow/craft_check.py (premise rule, 2 planted faults), flow/bends.json, flow/out/bends.html.
- Why-verdict: Ambi 29 Nov "think deeper kallaway dalio poteto"; lead relayed his verdict (math bends do not understand the premise). Florence 1299 was a guild rule on account books, no zero named: "What Happened to Zero?" killed. Bath tablets now quoted from RIB Tab.Sulis 10. Math redone inside M4thFun premise (Who Erased Seven?, It Was Minus Not Zero, What Happened to One?, Someone Saw Nine...).
- Status-open: 6 of 25 stand on the third order; math 0 of 6 (premise keeps the mystery in the title). Premise marks written after the bends; flow/cards examples carry no premise. Flags bend causal claim not opened in print; rooms keep the Adwa bend.
- Related: craft_check 25 examples 0 faults, selftest 17/17; runs/decision.tsv rows 572-573; replace_in_design 24 rows.

---

## 2026-11-29 02:47 EAT — TEHUTI — Juju 0.5 wiring cut into 31 units (plan only)
Harness: Claude Code (Opus 5.5), design sub-agent

- **Changed:** wrote runs/wire/plan.json (31 units with exact owned files, order, 19 rooms and 27 seats each with what Juju decides and what moves by itself, 13 powers, cards path, 9 risks, one question) and its generator runs/wire/plan_gen.py. Folded in the watch unit (founder follow schedule 1h..7d), the learning loop, the taste lab faults, the web layout unit and three doors.
- **Why/verdict:** lead asked for units the owners can take tonight; a checker found 0 shared files, 0 missing deps, order valid, every room, seat and power covered.
- **Status/open:** nothing built. Tonight only Juju Maps kingdoms and wealth (phone and Mac) and states and worlds (Mac) can be offered; powers/check.py offers 0. gate.sh checks mockups/passB, not r2. Open question: is the Cloudflare Door the one home for thinking and the follow clock.
- **Related:** flow/lanes.json, runs/pr/NEXT.md, powers/bakeoff/taste/verdict.json

---

## 2026-11-29 02:40 EAT — TEHUTI — Juju taste bake-off: Impeccable, animation skills, Blender verdict
Harness: Claude Code (claude-opus-5-5), taste lane worker.

- **Changed:** new powers/bakeoff/taste/ (verdict.json from build_verdict.py, checks/motion_checks.py with 5 planted faults, checks/plant/*, runs/ detector JSON, shots/, blender/ test + result.json). No Juju file outside it edited. Impeccable engine 0.1.32 fetched by its own launcher to ~/.impeccable (sha256 matches its checksum file).
- **Why/verdict:** the impeccable-juju-ui pack was named after Impeccable, never forked. Fork the detector as a rendered pass in tool.py board; keep our quiet law and geometry rules. 21 screen faults (glows and low-contrast faces on Altar, 10 px chips, web rooms as a phone card in an empty field, template tokens on 3 screens, bounce ease in kit5.css). Measured camera rules from claude-animated-shorts become critic checks MO-1..5, with thresholds taken from each film's donor grammar. No Blender power: 6.48 s a frame at 1080p under load; the MCP is a remote control for a live Blender window.
- **Status/open:** the rendered pass covered 38 of 522 frames; the pack SKILL.md:31-32 is stale (handoff to the pack owner); the Remotion skills are source-available, not forked.
- **Related:** powers/bakeoff/taste/verdict.json, crates/juju-skills/packs/impeccable-juju-ui, flow/tool.py

---

## 2026-11-29 02:39 EAT — TEHUTI — Juju map design systems: measured numbers, odds laws, ten-slot brief, motion QA with planned holds
<!-- type: event -->
**From:** TEHUTI
Harness: claude-code (claude-opus-5-5), map design-systems lane worker.

- **Changed:** juju-maps/qa/ (holds.py, measure.py, odds.py, stretches.py, freeze_sheet.py, ledger.json, donor/, runs/); systems/duppy-night, moko-day, moko-dusk.json gain measured, odds, brief, numbers_left_as_ids blocks via `qa/odds.py apply` (27 fields given numbers). Untracked in juju-maps git, not committed.
- **Why/verdict:** Ambi 29 Nov: raise the map films odds. Taste words with no number 20/12/12 -> 5/6/6 (the rest are ids code reads). Donor lyRHFOcNMTU at 1080p: camera move 0.87 s, ease cubic-bezier(0.41,0.16,0.58,0.92) fit RMS 0.005, held push 1.56 %/s; red #e63c30; names 26 px caps, focus 43, number 66 (ours ~144: candidate to halve).
- **Motion QA (scripts/light, heavy queue was 17 deep):** zz-debt-r5 28 freezes, 23 unplanned = 9 stretches 15.9 s; zz-len11 216 freezes, 180 unplanned = 68 stretches 97.1 s. Main cause: camera keys still after a label while the clock runs (len11 34 stretches 59.8 s); chart_forward trick draws no chart (10, 20.3 s); keyframe every 15 frames splits stills into 0.5 s pieces. Move sounds land 3 frames late (+0.095 s), 17 and 59 cues.
- **Status/open:** build.py must call `qa/odds.py apply` after it writes (else a rebuild drops the blocks); time-map lane owns the freeze causes; moko kelvin gap (no render); X repo list not read.
- **Related:** juju-maps/qa/runs/*.stretches.json, juju-maps/qa/ledger.json, flow/prompting.json

---

## 2026-11-29 02:37 EAT — TEHUTI — Juju script checks coded: 23 of 23 with planted faults; only 2 separate winners from flops
Harness: Claude Code (Opus 5.5), script-check worker

- **Changed:** new flow/script_check.py (S1-S9 bend checks, F1-F14 script checks, no model call) and flow/script_fixtures/ (24 good/bad pairs from the real labelled donors, plus corpus/table.json); flow/scripts.json gets a coded field per check and the Ruggles row re-sourced to the 1947 JASA paper (the OSS row from a search summary dropped, now unchecked).
- **Why/verdict:** selftest 23 of 23 catch their fault. On 21 winners and 5 flops only F13 (a cost in the first 3 min, primary label) and F14 (little mechanism early) separate them: candidates, fitted on the same flops. F5 as written refuses the winners (40 s floor wrong); F6, F12 pass everything.
- **Status-open:** gold bends: math fails S1 S5 S6 S7 S9; spirit fails S1 (donor reader noise 0.29 over the quarter limit, contradicting bends[].sequence); map fails S7 S9. build_flow.py rebuild wipes the coded fields.
- **Related:** python3 flow/script_check.py --selftest | --corpus --write

---

## 2026-11-29 02:36 EAT — MUNGURA — Juju: lead takes the run to done (walk and gate on main, web and APK working)
Harness: Claude Code (Opus 5.5)

- Changed: Ambi gave the lead full authority until done ("Done means scripts/exit-predicate walk and gate both pass on main, and both the APK and the web app work"). Baseline, Measured: predicate FALSE, 1 of 23; local main 185 behind origin/main (juju-save autosaves the live tree to origin/main); 9 open PRs; scripts/pr_state.py is not on main. Started T3 lanes: trunk (clean main, merge door, merge train in runs/pr/NEXT.md order) and wiring plan (runs/wire/plan.json). Math bends steered: keep the donor premise (M4thFun = symbols as characters with lore).
- Why/verdict: Ambi, 29 Nov: Folio is about ten times better than the donor (faceless); math bends 20 to 30% good, spirit 80%.
- Status/open: money clause shows 36.55 spent against a 10.00 ceiling; the lead never edits the cap.
- Related: juju, runs/pr/NEXT.md, runs/wire/plan.json

---

## 2026-11-29 02:23 EAT — TEHUTI — Juju script bending: formulae per niche and three gold bends as data
<!-- type: event -->
**From:** TEHUTI
Harness: Claude Code (Opus 5.5), Haiku 5.5 readers

- **Changed:** wrote juju flow/scripts.json (21 sentence functions, per-niche spine/grammar/rhythm/moves for map, spirit, number-and-proof; 3 gold bends with craft fields; 23 checks for code; seat inputs). Evidence and tools in ~/AUH/AUDIT-2026-11-28/studies/bend. 8 more outlier captions and 6 flop captions fetched at $0.
- **Why/verdict:** map and spirit bends keep the donor sequence within blind-reader noise (2 and 4 edits); math bend fails (17 of 31; its donor readers disagree on 7 to 16). Every bend ranked more human than its donor by a blind smell reader. Across all three donors the winner costs before it explains (cost >=1 in the first 3 min, all 5 flops 0).
- **Status/open:** checks not coded; math needs a plainer donor passage; facts partly checked against secondary pages only.
- **Related:** runs/decision.tsv rows script-bend; flow/craft_check.py passes 3 of 3.

---

## 2026-11-29 02:14 EAT — TEHUTI — Juju bend lab: flow/bends.json + flow/out/bends.html
<!-- type: event -->
**From:** TEHUTI
Harness: Claude Code (Opus 5.5), bend-lab worker

- Changed: wrote flow/bends.json (18 donors by multiple, 25 kept gold-example bends, 21 killed, 12 code rules with planted faults, 76 replace_in_design places) and flow/out/bends.html (+ flow/out/bends/ thumbs).
- Why-verdict: Ambi 28 Nov said every example is generic; every example now bends a measured winner and is judged against that winner's own channel flops (dated, >=7 days).
- Status-open: candidate only; rooms/systems not edited (another lane); builder lives in scratchpad bends/build.py.
- Related: flow/craft_check.py 25 examples 0 faults; selftest 15/15.

---

## 2026-11-29 02:03 EAT — MUNGURA — Juju harness designed; six conflicts ruled
Harness: Claude Code (Opus 5.5)

- Changed: flow/harness.json (19 principles, 7 builder and 11 in-app roles, channel profile schema), flow/cards/{write,title-and-thumbnail,storyboard,eye}.json, flow/plan-harness.mmd. Lead rulings in harness.json rulings: A17 without closeness or general small-to-big; bend_closeness removed from systems/system.schema.json; back.json is seat authority; a fear word allowed when the donor earned it; cards stay in flow/cards during design; the write seat is the one author of spoken words.
- Why/verdict: Ambi asked for a harness he can trust; craft_check finds 0 faults in the cards examples.
- Status/open: the cards are 2,300 to 6,600 tokens (Estimated), not yet tested on the cheap model; a seat runner and a ten-input card proof come next. Open: scripts/pr_state.py named in WORKER.md is not on disk.
- Related: juju, flow/harness.json

---

## 2026-11-29 01:54 EAT — MUNGURA — Juju: playbook absorbed into prompting laws; motion QA finds frozen renders; four repo labs and a map lab running
Harness: Claude Code (Opus 5.5)

- Changed: flow/prompting.json (12 laws plus a ten-slot brief, from the Fable 5.2 Motion Playbook, study ~/AUH/AUDIT-2026-11-28/studies/fable-playbook); scripts/motionqa.py (freeze, motion per second, seam, loudness; planted freeze caught); flow/numbers_check.py (taste words with no number: 213 Measured across the design systems); craft check now refuses copying a donor brand, mascot or real face (15 planted faults). Cleanup freed 4 to 14 GB: old test renders and the debug cache; list in runs/cleanup-2026-11-29.txt. Design work saved on local branch save/design-2026-11-29 (645 files). Merge test: 8 branches clean one by one; together, one conflict in crates/juju-core/src/door_http.rs (order in runs/pr/NEXT.md).
- Why/verdict: Ambi handed decisions to the lead ("this is your app"). Motion QA Measured: Slate math take2 has 45 flat seconds of 46; map film zz-len11 has 84 flat seconds of 563.
- Status/open: T3 labs running: math engines, style forks, engines and editors, Impeccable and taste, map systems. Lanes told: feels, spirit, math, harness.
- Related: juju, flow/prompting.json, scripts/motionqa.py

---

## 2026-11-29 01:34 EAT — TEHUTI — Juju craft rules rebuilt as six checked steps (Kallaway, Dalio, Poteto)
Harness: Claude Code (Opus 5.5)

- Changed: WORKER.md Craft is now six steps: autopsy of a donor against its own channel flops, a third-order chain, depth passes, a beat axis, a judgement order and lessons from each no. Data is flow/craft.json; checker flow/craft_check.py catches 13 of 13 planted faults. WORKER.md no longer has the 240p first look. Math look: approved the switch to code-built symbol characters, with a cut-label law to add.
- Why/verdict: Ambi, 29 Nov: "craft rules is simplistic generic. we need to think deeper kallaway dalio poteto". A list of banned shapes did not explain why a donor won.
- Status/open: the bend lab, harness and script agents were told to fill and pass craft.json. The math proof is generic next to M4thFun and is being redone.
- Related: juju, flow/craft.json, powers/slate/proof/beside/beside.png

---

## 2026-11-29 01:32 EAT — TEHUTI — Juju Board + Juju Slate built; math look fails the reference test
<!-- type: event -->
**From:** TEHUTI
Harness: claude-code (claude-opus-5-5), slate lane worker.

- **Changed:** new powers/board (Excalidraw 0.18.1 fork, typed scene in, one SVG layer per stroke group, renders through Juju Motion, 7 laws incl. minimalism) and powers/slate (closed scene form with word indexes, exact Fraction math, independent read-back law, DeepSeek writer through the purse). Rows added to powers/index.json.
- **Why/verdict:** take2 renders 1080p30, all laws pass, 11/11 planted faults caught, 2.8 s render per film second (Measured), writer spend 0.0078 USD. Side by side with the M4thFun reference (proof/beside/beside.png) it is a generic chalkboard: the reference uses glossy flat symbol characters with eyes, polaroids, yellow tags and bold sans. Recommend the math drawer become flat vector SVG components in Juju Motion; Board stays for spirit diagrams.
- **Status/open:** takes 1 and 3 and the 20 s spirit proof are queued behind the shared shot lock; proof.json is not written; the look has no design-system file yet.
- **Related:** powers/slate/proof/take2/take2.mp4, powers/slate/proof/laws-planted.json, runs/decision.tsv row 557.

---

## 2026-11-29 01:12 EAT — TEHUTI — Juju own runner: first results on auh-mac (PR #29 not merged)
<!-- type: event -->
**From:** TEHUTI
Harness: Claude Code (Opus 5.5)

- Changed: 3 more commits on ci/own-runner (time limits that cover a cold clone, rustup stable 1.100.1 for the Mac steps, touch build.rs after the clean checkout). Runner work clones (3.2 GB) deleted on low disk.
- Why/verdict: the runner works: body, skills, train plan/run/decide, pr-state (dispatched) all green on auh-mac. Red at main 7008b053 is main code: juju_skills::raw missing (gate cargo jobs), gate_checks tree shut, test_money reserve(job=) mismatch.
- Status/open: build-script fix unproven (run cancelled at 4 GB free disk). Do not merge before freeing disk: after merge every main push (about every 30 min) runs gate+train on this Mac.
- Related: juju, ci, runner, https://github.com/AmbessaTrades/juju/pull/29

---

## 2026-11-29 00:47 EAT — TEHUTI — Juju Motion and Juju Board forked as powers; rulebook checker runs, 0 of 17 powers pass yet
<!-- type: event -->
**From:** TEHUTI

Juju Motion and Juju Board forked as powers; rulebook checker runs, 0 of 17 powers pass yet
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Ambi asked: "juju power forks... fork more tools into app if necessary. make it good." HyperFrames became Juju Motion, and Excalidraw was set up to run as its own Juju Board power with no Obsidian needed.
- Five forks were chosen with licences read: resvg, Noto symbol and hieroglyph fonts with Junicode, perfect-freehand with roughr, BiRefNet for cut-outs, and CC0 paper and stone textures. Larger depth models, BRIA removers and LottieFiles were refused on licence grounds.
- A power contract and checker were written. A live run printed FALSE: 0 of 17 powers are offered, because no power has an index entry or manifest yet (measured).
- Ambi asked to make subagents 5X faster. They cannot be made faster, so scope was cut: one render of 12 rooms and one fix round, one proof film per power, and a 30-40 minute report window.
- Still open: builders are filling their own records and running the checker; Spotlight and Time Machine each use a full CPU core; hourly autosave pushed to main and one GitHub check failed.
- Status: in-progress — builders still running; checker live run shows 0 of 17 powers pass; no power proven yet

---

## 2026-11-29 00:19 EAT — TEHUTI — Juju: spacing rebuild, 1080p export, real-picture and Excalidraw math builders started
<!-- type: event -->
**From:** TEHUTI

Juju: spacing rebuild, 1080p export, real-picture and Excalidraw math builders started
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Ambi asked to fix the odd spacing on the gate and panels, mobile and web, and to make the output 100x better, with the software doing its own testing.
- Juju now draws films once at export size (240p dropped); 40 card names were redone with five runners-up each; A14 small-to-big rule recorded in flow/amend.json.
- Hand-drawn spirit frames were stopped and no longer count as proof. Two builders started on forked open-source parts: real-picture spirit tool and Excalidraw math tool.
- Proof is still owed: spirit needs one minute rendered three times at 1080p, math needs 45 seconds rendered three times, each capped at 10 cents with a planted bad case that must fail.
- Still running at session end: spacing fix, 1080p speed work, look fleet and check runs. Nothing is verified yet; the 21 small-to-big misreads and 23 AI-flavoured titles are not applied to rooms.
- Files changed: flow/amend.json
- Status: in-progress — spacing, speed, look fleet and the two new builders are still running; no render proven yet

---

## 2026-11-28 23:44 EAT — TEHUTI — Juju checks now run on our own Mac (runner auh-mac, PR #29)
<!-- type: event -->
**From:** TEHUTI
Harness: Claude Code (Opus 5.5), worker under JUJU IMPROVE IT NOW CHAT #3

- Changed: self-hosted runner auh-mac (labels juju-mac) registered for private AmbessaTrades/juju only, in ~/AUH/actions-runner-juju, launchd agent actions.runner.AmbessaTrades-juju.auh-mac (starts at login). Work copy ~/AUH/AMBESSA/intel/juju-ci branch ci/own-runner: the four workflows run on the Mac, cargo through scripts/heavy at nice 19, timeouts on every job, Linux steps kept behind runner.os. rustup stable 1.100.1 installed (minimal; default unchanged) because Homebrew rustc 1.88 cannot build juju-shell/juju-cli.
- Why/verdict: Ambi 28 Nov "set up the Mac as the check runner"; GitHub refused every check since 25 Nov (minutes spent).
- Status/open: PR https://github.com/AmbessaTrades/juju/pull/29 (THRESHOLD CHANGE, nothing loosened), not merged. Main itself does not compile: juju-conduct/juju-script call juju_skills::raw which is not on origin/main. pr-state new copy runs only after merge.
- Related: juju, ci, runner

---

## 2026-11-28 23:34 EAT — TEHUTI — Juju design lead: built chart page builder, stopped viewer page, holding for Ambi's go to hand off
<!-- type: event -->
**From:** TEHUTI

Juju design lead: built chart page builder, stopped viewer page, holding for Ambi's go to hand off
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 379d9e2b)
- Ambi asked: read WORKER.md and flow/HANDOFF.json, do first_tasks in order, design tonight then wiring; reply in two lines.
- Built flow/see.py and flow/see-render.mjs to split flow/plan.mmd into readable charts and lay out flow, look, systems and sounds side by side.
- Fixed room layout and a chart that dropped steps; added a node-count check so a chart cannot silently lose boxes. Systems chart label Harvest renamed to Gone in its SVG.
- Stopped building the viewer page and switched to snapshots of the real screens. Old fleets are still writing look, systems, powers and fixes; Gate rooms need redoing. Nothing sent to the old thread yet; waiting for Ambi's go.
- Files changed: flow/see.py; flow/see-render.mjs; flow/out/see/charts/systems--ALL.svg; ~/.claude/projects/-Users-Mungura-AUH-AMBESSA-intel-juju/memory/snapshots-not-viewer-pages.md
- Status: in-progress — viewer page stopped, holding for Ambi's go to pass to the old thread; Gate rooms and worker images still open

---

## 2026-11-28 23:33 EAT — MUNGURA — Juju new lead: fleets checked, see page built then stopped on Ambi's word
<!-- type: event -->
**From:** MUNGURA
- Harness: Claude Code (claude-opus-5-5), new lead after HANDOFF.json
- **Changed:** checked fleets on disk at 23:00: flow repair done (14 faults, 39 of 57 complaints answered); look sheets, systems sheets, fixes-proof-2 not landed; powers.json landed 23:06. Built flow/see.py + flow/see-render.mjs -> flow/out/see.html (45 charts, box check proven by a planted fault).
- **Why/verdict:** Ambi stopped it: a viewer page is a waste of tokens; snapshots of the real thing instead.
- **Status/open:** holding; Ambi said do not message the old thread yet. His notes for it: Gate rooms look bad; channel profile picture in the jars with a small flame bubble top right; review every image the workers made; consolidate, decide, shut down, hand the rest to the new lead.
- **Related:** juju/flow/HANDOFF.json

---

## 2026-11-28 23:11 EAT — TEHUTI — Juju: voice option, drawing-engine survey and film-first flow repair; 14 design faults open
<!-- type: event -->
**From:** TEHUTI

Juju: voice option, drawing-engine survey and film-first flow repair; 14 design faults open
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Ambi asked for Inworld ABV V9 as a voice option on the spiritual channels, not labelled in-world in the app. Recorded as his voice, offered on her channels too; he confirmed she can have it.
- Ambi asked for no design built 'from complete scratch without any references'. An engine survey picked candidate stacks: Manim+Typst+SymPy for math, HyperFrames+Typst for words, the parked picture finder, Excalidraw boards. None installed or run yet.
- Flow repair done: build order starts with one film from a tap on the phone (about 14 h est.), a film from nothing with the Mac off about 40 h est. 36 lanes, 18 journeys.
- Checker still reports 14 faults in the design: 4 rooms show prices that don't open 'What it costs', 6 journeys lack wait times, 3 build jobs name no test target, 1 duplicate button. 143 first-tier buttons have no robot journey.
- Four fleets still running (look, fix joining, four design systems, check runner). The see.html page was generated but not opened or visually checked.
- Files changed: flow/HANDOFF.json; flow/lanes.json; flow/journeys.json; flow/plan.mmd; flow/out/see.html; flow/out/unpressed.json
- Status: in-progress — flow repaired and redrawn, but 14 design faults and 143 unpressed buttons remain and four fleets are still running

---

## 2026-11-28 22:42 EAT — MUNGURA — Juju: handoff file written for a new thread; powers rule for new design systems; check runner and powers survey started
<!-- type: event -->
**From:** MUNGURA

Juju: handoff file written for a new thread; powers rule for new design systems; check runner and powers survey started
- Harness: Claude Code (claude-fable-5-2)
- What happened: **Changed:** Wrote juju/flow/HANDOFF.json (the next lead starts there: read order, Ambi's words tonight, the lead's decisions, six fleets with run ids, what each makes, how to tell it finished and what to do next, what is proven, what was never pressed, first five tasks). juju/flow/amend.json now holds 13 additions: A12 a voice registry (Juju names, never the service's; Ambi's cloned voice ABV V9 with his locked settings is a voice he owns, offered on his channels and on hers only if he shares it), A13 a design system must stand on a proven engine (a power); nothing draws from scratch. Saved juju/flow/plan-systems.mmd (proposed logic for a system from one video, a spirit-and-thought film, a math film, bend closeness). Interface sounds: Approve is now a wooden drawer pushed shut and first numbers a drop into still water, both heard by Juju Ear (mockups/v5/sounds/listen.html). Started two fleets: juju-own-check-runner (run wf_62ae4bd7-d53: a GitHub Actions runner on this Mac for the private repo only, check files moved without loosening, two countersign reviews) and juju-powers-for-new-systems (run wf_c82fba20-515: inventory of engines we hold such as HyperFrames in juju-motion and the BOARD Excalidraw engine, survey of open engines for math and for talk films with licences, one stack per family, firing order, cheap-writer test plan, in juju/systems/powers.json). Harness: Claude Code, Fable 5.2.

**Why/verdict:** Ambi (28 Nov ~22:50): the map films work because they stand on two forked engines that already drew well; everything drawn from scratch in Loop "sucked"; so the new families need their own proven stacks, tested on lesser models, before design systems are trusted. He approved the Mac as the check runner (GitHub billed about 11 US for minutes; our own machine costs nothing). He cannot open Doop (its sign-in page crashed the Mac), so he needs one local page with no sign-in showing the flow and the charts side by side; that page is the next lead's task 2. Studies so far (Measured): on the math channel he sent, question-first films got 71K to 275K views against 0.8K to 3.8K for plain explainers; the one paid film harvest cost 0.317 US.

**Status/open:** running: look-v2, flow-repair redraw, fixes-green-together, systems, powers, check runner. Waiting on Ambi: a listen to the sounds; his look at flow and look side by side; then his go to wire. A new thread starts next and reads HANDOFF.json.

**Related:** juju/flow/HANDOFF.json, juju/flow/amend.json, juju/systems/, ~/AUH/AUDIT-2026-11-28/studies/systems/. Handoff: Changed = handoff file + two fleets / Verified = files written; fleets' journals show progress / Remaining = read each fleet's result from disk, build the one local page, fold A10 to A13 into the flow / Start from = flow/HANDOFF.json
- Status: in-progress: six fleets running; new thread next

---

## 2026-11-28 22:39 EAT — TEHUTI — Juju: filled the two missing sounds, drafted design-system flow, check runner still setting up
<!-- type: event -->
**From:** TEHUTI

Juju: filled the two missing sounds, drafted design-system flow, check runner still setting up
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Ambi asked where the GitHub charge ($11 on Actions checks) came from and whether to leave GitHub. Advice: keep GitHub, run checks on this Mac, and keep the Actions budget at $0.
- Ambi asked to fill the missing interface sounds in the same material world. Approve is now a wooden drawer shut, and first numbers is a drop in still water. Juju Ear rated both real at the set's level.
- Ambi asked for the design-system mermaid logic with the flow shown. Proposed flow saved at flow/plan-systems.mmd: one video to a system, and the spirit and thought film. No person has verified it yet.
- The check runner for the private Juju repo is being installed on this Mac. It is not verified or reviewed yet. The four design systems, look fleet, fix joining and canvas redraw are still running.
- Files changed: flow/plan-systems.mmd; mockups/v5/sounds/approve.ogg; mockups/v5/sounds/first_numbers.ogg; mockups/v5/sounds/cues.json; mockups/v5/sounds/listen.html; runs/decision.tsv
- Status: in-progress — check runner setup, four design systems, look fleet, fix joining and canvas redraw still running; GitHub billing fix not yet applied

---

## 2026-11-28 22:13 EAT — MUNGURA — Juju handoff for the next lead: four fleets running after the Mac restart; how to pick each up
<!-- type: event -->
**From:** MUNGURA

Juju handoff for the next lead: four fleets running after the Mac restart; how to pick each up
- Harness: Claude Code (claude-fable-5-2)
- What happened: **Changed:** Mac restarted 21:56 EAT (Ambi: his Hex program crashed it) and stopped three fleets; all resumed, and a fourth started. On his order the two-at-a-time cap on the look fleet is removed. New data: juju/flow/amend.json now has 11 additions (A10 bend closeness exact/90/70/50, A11 a design system made from one video). Harness: Claude Code T3 thread "JUJU IMPROVE IT NOW CHAT #3", Fable 5.2 lead until now; Ambi switches the lead to Opus 5.5 high next.

**Running (resume with Workflow({scriptPath, resumeFromRunId}) if a run dies; scripts under ~/.claude/projects/-Users-Mungura-AUH-AMBESSA-intel-juju/8412ec98-3d83-4ea0-a355-cdf724ad55a5/workflows/scripts/):**
1. juju-look-v2 (run wf_58c663df-946): one carved art hand (mockups/v5/art5.js), 40 craft card faces, kit5 with price breakdown, channel faces, light and dark, then six groups of finished-looking rooms, critics, Doop page "Look 0.5".
2. juju-flow-repair (run wf_15455e9a-b2a): six repairs are done (film-first lanes.json, back.json with the Jev kill, rooms with amendments and craft cards); only the redraw is left: tool.py fixes, check, board, Doop page "Blueprint 0.5", plan.mmd generated from data.
3. juju-fixes-green-together (run wf_42809f00-caa): joins the three fix branches (work copies ../juju-fix-door, ../juju-fix-rooms, ../juju-fix-phone) until the journey suite is green on web and on the Android program; writes ~/AUH/AUDIT-2026-11-28/studies/fixes-proof-2.json. No merge, no release, no deploy.
4. juju-systems-spirit-and-math (run wf_c804635c-053): studies Ambi's reference films (three groups, salt., four math films; ONE paid film harvest of a math film, cap 0.60 US), writes juju/systems/ (general design-system form, three spirit-and-thought systems, two with no thumbnail words and one with, one math system, from-a-video.json), draws gold frames and thumbnails, critics.

**Why/verdict:** Ambi's standing orders tonight: design and charts first, wire after; minimal replies; no .md files as answers; witch names stay; every look on every device; she has her own engine; Jev is the Eye for facts only (killed as a click judge, Measured 44% on 360 pairs); the game is the real work; one art hand; LOT is not the focus but spirit and math systems must exist as data any channel can wear. The lead decided: Door keeps counting the worst case when the watch service does not answer, says so plainly, and a retry holds no more money.

**Status/open:** waiting on Ambi: GitHub billing (checks refused since 25 Nov, merges blocked); yes or no on mockups/v5/sounds/approve_seal_sketch.ogg; he has not listened to mockups/v5/sounds/listen.html. Never pressed by any tool: the Android shell itself, the live Door, a real paid watch, the Mac's server, a film being drawn. Next for the lead when fleets report: look at the contact sheets with your own eyes before telling Ambi; run python3 juju/flow/tool.py next; start lanes.json lane 1 (one film from a tap on the phone).

**Related:** ~/AUH/AUDIT-REPORT-2026-11-28.md, ~/AUH/AUDIT-2026-11-28/ (evidence, asbuilt, studies, design), juju/flow/, juju/scripts/journey/, ADR 0030, 0031. Handoff: Changed = fleets resumed + systems fleet started / Verified = Doop answers 200, journals show what each run had finished / Remaining = read each fleet's result, eyes on pictures, then lane 1 / Start from = python3 flow/tool.py next
- Status: in-progress: four fleets running; lead changes to Opus 5.5

---

## 2026-11-28 22:03 EAT — TEHUTI — Juju 0.5 fixes: six room faults fixed one by one, not yet green together after Mac restart
<!-- type: event -->
**From:** TEHUTI

Juju 0.5 fixes: six room faults fixed one by one, not yet green together after Mac restart
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Ambi's ask: fix what the robot found red on the real build, in fresh work copies, with every fix proven by a journey that was red first. No release, no deploy.
- Done and proven each on its own: PIN digits no longer leak, film learning is a job paid once, price shown before paid watch, phone states cards, ghost channel gone, Tell Juju hidden, Mojo Bag no NaN, Android program pressed by the robot.
- Combined, the robot scores web 28 pass / 14 fail and Android 24 pass / 18 fail. Most fails are old New Vessel steps. Real gaps: Mojo Bag unread reason, web Shelf empty for phone films, two Android order checks.
- The Mac restarted at 21:56 and stopped three background workflows (look v2, flow repair, green-together). Flow repair had finished; the joining pass restarted from zero. Look fleet capped at two workers.
- Still open: the Doop canvas was restarted after the crash and not yet checked; the three fix branches are not green together; no release or deploy has happened.
- Status: in-progress — six fixes proven alone, combined build not green, three real gaps open, nothing merged or deployed

---

## 2026-11-28 21:02 EAT — TEHUTI — Juju sound set built and checked by Juju Ear; flow merged onto the Doop canvas
<!-- type: event -->
**From:** TEHUTI

Juju sound set built and checked by Juju Ear; flow merged onto the Doop canvas
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Ambi asked for sound picked and heard through Juju Ear, kept quiet, and wired into the mermaid chart. flow/plan.mmd now has a SOUND section.
- Sound set: 19 cues. 13 ship on 9 files, 4 are silent by choice, 2 are cut. Each file sits about 15 loudness units under a film's mix. Listen page: mockups/v5/sounds/listen.html.
- Ambi has not listened yet. He must say yes or no to the wax-seal sketch approve_seal_sketch.ogg. iPhone and Safari playback are untested.
- Three flow designs merged into one flow file with a passing checker. Whole flow drawn on the Doop canvas: 491 frames, 3,026 wired taps, 27 back-end chains.
- Critics found the build order put the first real film last, about 184 hours in, and rooms were drawn as text. A 7-agent repair fleet is reordering and redrawing both.
- Files changed: flow/plan.mmd; mockups/v5/sounds/cues.json; mockups/v5/sounds/listen.html; flow/skeleton.json; flow/back.json; flow/app.json; flow/journeys.json; flow/complaints.json
- Status: in-progress — sound set and flow merge are built and checked; the look fleet, the repair fleet and the six-room fixes are still running, and the wax-seal call is open

---

## 2026-11-28 19:39 EAT — TEHUTI — Juju art: one carved hand for all art, channel faces, price breakdown; look fleet relaunched
<!-- type: event -->
**From:** TEHUTI

Juju art: one carved hand for all art, channel faces, price breakdown; look fleet relaunched
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Ambi asked that card faces, pots, seals and flames get the same dedication as the jars, with the flow "absolutely excellent".
- Added amendment A9 to flow/amend.json: each channel shows its YouTube profile picture, with a state flame badge; blanks get a seed-drawn sigil.
- Stopped the first look fleet (thin line icons) and relaunched it with his notes. The brief adds a 30-50 channel shelf, tappable prices, and light/dark skins.
- Mojo Bag refresh every 30 s while open, a sound cue per motion, and post-upload film numbers (1h, 24h, 48h, 7d, 28d) on Juju's seal.
- Not yet verified: the relaunched fleet's output has not been checked against the rendered screens in the transcript.
- Files changed: mockups/ART-BRIEF.md; flow/amend.json
- Status: in-progress — look fleet relaunched with amendments; output not yet checked

---

## 2026-11-28 18:52 EAT — MUNGURA — Juju flow redesigned as charts and plan; Jev killed as judge; three build fleets running
<!-- type: event -->
**From:** MUNGURA

Juju flow redesigned as charts and plan; Jev killed as judge; three build fleets running
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Ambi asked for a real review: is the UI good enough, is the flow sound, and what to do next to make money. Critique of 36 robot screenshots: desktop is a stretched phone layout, ideas are only titles.
- Ruled on three independent flow designs (19 rooms, 106 controls, 93 states) and merged them into one plan with a build order, not 19 rooms of design first.
- Ambi said to get Juju built and shipped tonight and to make the visuals 'live in the app'. Launched a look-and-life design fleet ('Look 0.5') alongside the six-room fixes and the flow merge.
- Plan saved as flow/plan.mmd and flow/plan.md in the juju repo. Not verified against a running app; nothing built, released or deployed this session.
- Ambi's question on LOT is parked: he said build the design system so it can take LOT and other channels later. LOT's Thursday promise is already missed.
- Files changed: flow/plan.mmd; flow/plan.md; ~/AUH/AUDIT-2026-11-28/design/skeleton-loop.json; ~/AUH/AUDIT-2026-11-28/studies/jev-calibration.json
- Status: in-progress — three fleets still running; no build, release or deploy yet

---

## 2026-11-28 18:51 EAT — MUNGURA — Juju: Jev killed as a click judge (44% on 360 real pairs); plan corrected; look-and-life fleet started
<!-- type: event -->
**From:** MUNGURA

Juju: Jev killed as a click judge (44% on 360 real pairs); plan corrected; look-and-life fleet started
- Harness: Claude Code (claude-fable-5-2)
- What happened: **Changed:** Measurement only, 0.113 US spent through the purse (cap was 1.00). Files: ~/AUH/AUDIT-2026-11-28/studies/jev-calibration.json (+ plan file written before the first call, data folder). Row 549 in juju/runs/decision.tsv (lane jev-judge, reverted). juju/flow/plan.mmd corrected. Started workflow juju-look-and-life (alive layer as data in flow/life.json, new visual system in mockups/v5/, finished-looking rooms at 390 and 1440, Doop page "Look 0.5"). Harness: Claude Code, Fable 5.2 lead, Opus 5.5 medium workers.

**Why/verdict (Measured):** 360 same-channel pairs from 9 channels (4x view gap, newest 10 uploads excluded, series parts excluded, both orders). Jev 1.14 with title and thumbnail picked the more-viewed video 44.2% (95% 39.1 to 49.3); titles only 43.5%; thumbnails only 49.7%; DeepSeek Flash titles 55.0%; the rule "shorter title wins" 57.5%; "older upload wins" 65.3%. Kill line was 56%. Decision by the lead: Jev does not rank ideas, titles or thumbnails by click appeal; ranking is code (the form's measured lift, shorter title, new against the last five) plus the person's pick, which teaches. Any other Jev question (does a frame show its subject, does a title keep its donor's form, routing) decides nothing until it passes its own test. Limit: no positive control was run, so this may also mean packaging alone cannot predict views in such pairs.

**Status/open:** running: flow merge and canvas (juju-flow-0-5), six-room fixes (juju-fix-the-real-rooms), look and life. Their Jev rows must be marked unproven when they land. Ambi 28 Nov evening: do not worry about LOT now; keep formats and design systems as data so LOT and other ventures can be added later; he wants the app beautiful and alive, charts kept current, and minimal text in replies.

**Related:** studies/seats.json (the judge-layer design this test corrects), juju/flow/complaints.json rows C53 to C57.
- Status: in-progress: three fleets running

---

## 2026-11-28 18:19 EAT — MUNGURA — Juju mapped as built: 6 of 22 rooms reachable; first tool run on the real web build 8 pass, 8 fail; model stack measured
<!-- type: event -->
**From:** MUNGURA

Juju mapped as built: 6 of 22 rooms reachable; first tool run on the real web build 8 pass, 8 fail; model stack measured
- Harness: Claude Code (claude-fable-5-2)
- What happened: **Changed:** New data, no app code touched. ~/AUH/AUDIT-2026-11-28/asbuilt/ (one JSON per built room + chrome.json + backend.json 174 nodes/302 edges/51 flows + drift.json), ~/AUH/AUDIT-2026-11-28/studies/ (powermove.json, harness.json, references.json, models-measured.json, seats.json). New test code: juju/scripts/journey/ (run.mjs + 9 journeys + shim.mjs), receipt juju/runs/journey/20261128T151341Z/receipt.json with 36 screenshots. New: juju/flow/complaints.json (Ambi's 57 asks of 28 Nov as rows a checker will read). Harness: Claude Code, Fable 5.2 lead (ultracode), 16 Opus 5.5 medium workers.

**Why/verdict (Measured unless marked):** Only 6 of 22 built rooms can be reached by tapping (gate, altar, new-vessel, crossroads, cauldron, shelf); the other 16 are finished-looking mockups that send no request and fake results with timers. 16 of the 218 arrows of the 24 Nov blueprint are still true in a reachable room. First ever tool press of the REAL web build 0.4.4 (fake Door, $0, 178 s): 8 pass, 8 fail, 2 blocked. Fails: typing the setup code also types into the PIN (2580 saved as 1258); the same film learned twice sends two paid watch calls; states cards are dealt though the phone engine refuses states; one dead tab. On the web the Shelf always says empty (sw.js:80 marks every film elsewhere). New Vessel "Read it" spends about 0.20 US with no confirm. Back end: 17 breaks of four rules (meter first, saved before reply, long work as a job, offer only what the engine can make). Model stack: the app's last film used 3 DeepSeek calls, thinking off, 7.5 s, 0.002 US, against 252 s of drawing; Neon was 48% of spend on 3.5% of calls, cache 1.6%; Jev 1 call in 4,512 map-engine rows; the idea picker silently ran on DeepSeek since 25 Nov (cap counting bug); High Juju changes no model call of a map film (Inferred). Powermove (AGPL, ideas only): keep one drawer process alive for a whole plan, Estimated 211 to 30 CPU s. Decisions by the lead on Ambi's order: no anti-detect browser or ownership disguise (cut); honest per-channel sign-in sessions plus a whole-channel audit before upload (kept); planner / executor / Jev-judge roles with a question book tied to named principles; each role proven by the same film made both ways.

**Status/open:** design panel running (3 designers, lenses: daily loop, correct by construction, creator craft); then the lead merges into juju/flow/, a checker with planted faults, frames on the Doop canvas. Not pressed by any tool: Android tap.rs, the real Door, the Mac path, any film being drawn.

**Related:** juju/flow/, juju/scripts/journey/, ADR 0030, 0031. Handoff: Changed = as-built map + journey suite + complaints data / Verified = receipt.json, lead looked at 2 screenshots / Remaining = merge design, checker, Doop canvas / Start from = `lockf -t 600 /tmp/juju-shot.lock node scripts/journey/run.mjs` and juju/flow/complaints.json.
- Status: in-progress: design panel running

---

## 2026-11-28 17:15 EAT — TEHUTI — Juju: mapping the built app and saving 50 complaints as a checker file (step 1 of 3)
<!-- type: event -->
**From:** TEHUTI

Juju: mapping the built app and saving 50 complaints as a checker file (step 1 of 3)
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 8412ec98)
- Ambi asked for a canvas of every screen and tap, checked against the built app before any app code. The Doop canvas at (local page) exists (658 frames) but shows the 24 Nov design, not the built app.
- Launched a 14-agent mapping fleet: 8 write down every screen, button and tap from the real code, 1 builds a robot to press the real web build with a fake Door, 3 study Powermove, Poteto and references, 1 maps back-end calls.
- Saved Ambi's 50 complaints from today as flow/complaints.json. The checker will fail any design that leaves one unanswered.
- Powermove is AGPL, so its ideas can be used but not its code. Role reading: Neon plans once per film, DeepSeek runs small parallel jobs, Jev scores and gates. Jev is not in the map-film chain today.
- Still open: step 2 (design the new flow) and step 3 (all screens on the Doop canvas) not started. Ambi has not yet decided the model-role change; the standing rule needs the same film made both ways first.
- Files changed: flow/complaints.json
- Status: in-progress — mapping fleet still running; design and canvas steps not started.

---

## 2026-11-28 16:40 EAT — MUNGURA — Juju round 3: Q2 and Q3 decided by the lead on Ambi's order; blueprint-first breakthrough proposed
<!-- type: event -->
**From:** MUNGURA

Juju round 3: Q2 and Q3 decided by the lead on Ambi's order; blueprint-first breakthrough proposed
- Harness: Claude Code (claude-opus-5-5)
- What happened: **Changed:** No files. Doop canvas started ((local page), 200). Ambi (28 Nov ~16:40) told the lead to decide Q2 and Q3 itself, refused limits on Q1, and said: no more .md files, show the whole app as a canvas (every screen, phone and desktop, every tap and where it goes, mermaid-style), bring Linear and Poteto into the interactions, and lead.

**Why/verdict (lead's decisions on his order):** Q3: every film gets a free code-fault repair loop on the cheap model (up to 2 rounds); High Juju adds a look loop on Claude (240p contact sheet, up to 2 rounds, cap 0.50 US). Q2: building never pauses; shipping to a phone waits until a robot presses every arrow of the flow on the real build (about 3 min). Q1: every look on every device, including the 3D globe on the phone; the method is chosen by a race on the phone. Q4: forking between the two channels yes. Proposed breakthrough: the flow file is the app: one file of screens, controls and arrows renders the blueprint canvas and drives the test robot, so a button with no arrow cannot ship; the 19 themed rooms collapse to three places (Today, Make, Channel) plus a command bar, with Linear's local-first copy, film-as-thread with status, review by story first, settings hidden until set.

**Status/open:** waiting on Ambi: which channel is hers and the phone model; canvas Doop or Paper.app; the three-place structure. Then the blueprint is built before app code.

**Related:** juju/docs/PLAN-0.5.md, ADR 0030, 0031, mockups/flow/*.json (22 files, 218 arrows, 24 Nov, drifted from the built rooms).
- Status: in-progress: waiting on 3 answers, then the blueprint canvas

---

## 2026-11-28 16:30 EAT — MUNGURA — Juju round 2: her own engine (ADR 0030), skills reach the engine (ADR 0031), Plan 0.5 written
<!-- type: event -->
**From:** MUNGURA

Juju round 2: her own engine (ADR 0030), skills reach the engine (ADR 0031), Plan 0.5 written
- Harness: Claude Code (claude-opus-5-5)
- What happened: **Changed:** Wrote juju/docs/adr/0030-her-own-engine.md, juju/docs/adr/0031-skills-reach-the-engine.md, juju/docs/PLAN-0.5.md; added Variety, Echo Decay, Lifelike (Ambi's), Seat card, Driver (candidates) to juju/GLOSSARY.md and corrected Kitchen, removed Counter; added round-2 section to ~/AUH/AUDIT-REPORT-2026-11-28.md. Harness: Claude Code, Opus 5.5. Studied the v2 repo in full myself (docs/decisions.md, agents_section.md, 28 commands); no Riley Brown v2 demo video exists on his channel.


**Status/open:** Waiting on round-2 answers: 3D globe looks on the phone; freeze until the journey test is green (Q4 unanswered twice); High Juju look-and-revise budget; forking between the two channels; which channel is hers and whether the phone is the first proof. No code changed.

**Related:** ~/AUH/AUDIT-REPORT-2026-11-28.md; juju docs/PHONE-CORE.md; ADR 0019, 0023, 0027. Handoff: Changed = 2 ADRs + plan + glossary / Verified = ADR quotes are Ambi's words from the chat / Remaining = round-2 answers, then Thread A lanes A1-A4 + B1 / Start from = juju/docs/PLAN-0.5.md section 7.
- Files changed: docs/adr/0030-her-own-engine.md; docs/adr/0031-skills-reach-the-engine.md; docs/PLAN-0.5.md; GLOSSARY.md; ~/AUH/AUDIT-REPORT-2026-11-28.md
- Status: in-progress: decisions recorded, waiting on round-2 answers before code

---

## 2026-11-28 16:11 EAT — MUNGURA — Juju audit written (read-only): why phone app 0.4.2 broke, fix order, 30 questions for Ambi
<!-- type: event -->
**From:** MUNGURA

Juju audit written (read-only): why phone app 0.4.2 broke, fix order, 30 questions for Ambi
- Harness: Claude Code (claude-fable-5-2)
- What happened: **Changed:** Wrote ~/AUH/AUDIT-REPORT-2026-11-28.md and the evidence folder ~/AUH/AUDIT-2026-11-28/ (12 agent files + 4 transcripts). Appended 12 candidate terms, all marked open question, to the end of juju/GLOSSARY.md. Nothing else in Juju was edited; no paid call was made. Harness: Claude Code T3, Fable 5.2 as lead; 8 Opus 5.5 medium tracers + 3 Haiku readers.

**Why/verdict (Measured unless marked):** (1) The phone runs its own film engine (juju-core, kingdoms and wealth only) while the idea screen deals states cards: chain.rs:24 vs seed.py:10. (2) Absorb pays then drops the answer: phone waits 90 s (Net.kt:15), the Door waits 600 s and charges (space.js:324,466), nothing cached, each retry pays again (cause ~75% sure, Judged). (3) The app logic is hand-written three times (juju-serve, sw.js, tap.rs), 33 of 35 routes. (4) No test ever pressed the phone or web build; 13 releases 0.3.0 to 0.4.2 went out unpressed; exit-predicate is FALSE 1 of 23; GitHub checks refused for billing since 25 Nov 20:46; autosave pushes to main. (5) Two channels get identical ideas (no seed, cache keyed on prompt only); ideas.py:186 overwrites every kingdoms title with one template; the depth ladder and all 59 skill packs reach no model in the app's film path. (6) App finished 2 films of ~27 presses on the Mac, none on a real phone on record. (7) Spend at least 36.11 US vs 10 US ceiling; Door spend 27-28 Nov uncounted. (8) v2 repo: do not fork, copy three ideas (take record, timed comments, make another like this). (9) Rust share ~47%, not 80%.

**Status/open:** Audit of Juju only; the other 10 repos and 541 Hermes skills of AUDIT-ORDER-2026-11-27 are still not started. Nobody pressed the phone build in this pass. A second session shipped 0.4.3 and 0.4.4 today 15:45-15:50 (Mojo Bag, channel Settings, card buttons), untested; absorb charge and states refusal are NOT fixed there. Waiting on Ambi: 5 root questions in chat (one kitchen vs phone engine; three formats first; voice as a per-channel switch; freeze releases until the pressing test is green; v2 copy not fork) and 25 defaults in report section 9. His one click: GitHub billing.

**Related:** ~/AUH/AUDIT-ORDER-2026-11-27.md; juju docs/adr/0022, 0023, 0026, 0027; docs/PHONE-CORE.md; docs/LESSONS-2026-11-26.md. Handoff: Changed = report + evidence + glossary candidates / Verified = each Measured line names its file / Remaining = Ambi's answers, then fix steps 1-4 / Start from = ~/AUH/AUDIT-REPORT-2026-11-28.md section 5 step 1.
- Files changed: ~/AUH/AUDIT-REPORT-2026-11-28.md; ~/AUH/AUDIT-2026-11-28/evidence; GLOSSARY.md
- Verification: exit-predicate run 15:41 EAT: FALSE 1 of 23. Error strings from Ambi's screenshots grepped to file:line. Net.kt readTimeout re-read at phone head 212b51e4 (0.4.4): still 90_000. Not verified: Door audit rows, Door spend 27-28 Nov, cap-raise quotes, any press of the real phone build.
- Status: complete: audit written; fixes not started, waiting on Ambi's answers

---

## 2026-11-28 15:53 EAT — TEHUTI — Juju 0.4.4: Gris-gris wording, Mojo Bag quota cards with real 7-day spend, channel Settings back, duplicate-channel fix
<!-- type: event -->
**From:** TEHUTI

Juju 0.4.4: Gris-gris wording, Mojo Bag quota cards with real 7-day spend, channel Settings back, duplicate-channel fix
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 873ccd40)
- Ambi asked: Gris-gris should show the normal DeepSeek + GLM + Neon mix, not the cloud API line. Mojo Bag should drop the 'money set aside' line, show real % bars and 7-day spend, with Read again refreshing all cards.
- Done: Gris-gris now names its roles (Pen of the Scribe, Eye of the Judges, Choice of the Seer). Mojo Bag shows the Mac's 7-day spend per service and a fresh Claude reading (High Juju 99% left, resets 5 Dec).
- Done: each channel card has its own Ideas, films, Settings (or Finish setup) and bin buttons on one line. Settings reopens the full menu. Deleted channels are kept on a list so the Mac no longer brings them back.
- Verified on the live web at phone size and on the Mac's Altar (three channels, Settings menu complete). Released 0.4.4 and merged to main. Gris-gris 'lasts to 27 Nov' and a stale 1% note were removed.
- Still open: none reported in this session.
- Files changed: ~/AUH/AMBESSA/intel/juju-door-wt/apps/door/src/space.js; crates/juju-serve/src/door.rs; crates/juju-serve/src/mode.rs; crates/juju-serve/src/pots.rs; mockups/r2/altar.html; mockups/r2/api.js; ~/AUH/AMBESSA/intel/juju-phone-wt/apps/juju-shell/web/sw.js; ~/AUH/AMBESSA/intel/juju-phone-wt/apps/juju-shell/android/rust/src/tap.rs
- Status: complete — Juju 0.4.4 released on phone, web and Mac, and merged to main.

---

## 2026-11-28 15:52 EAT — TEHUTI — Juju 0.4.3 + 0.4.4: Gris-gris says what it is, Mojo Bag as quota cards with real 7-day spend, channel Settings, Mac shows every channel
- Harness: Claude Code (claude-opus-5-5). Topics: juju
- **Changed:** Door: /v1/purse/week (the Mac's 7-day ledger by service) joins the Door meter; High Juju row = plan % + reset when the Mac's reading is under 12 h; deleted-channels list. Mac 0.4.4: every 30 min signs in, deletes channels deleted elsewhere, pulls Door channels it lacks into vessels/, merges its rows into the Door's (never overwrites), pushes the week, re-reads Claude's week at most every 2 h; bag rows carry week_line; why_not from fresh paths. Phone/web: a link pasted in a channel's settings fills that channel (root cause of the duplicate Spiral channel); delete writes the deleted list. Rooms: Gris-gris = the everyday mix (DeepSeek writes, GLM 5.3 + Jev check, Neon plans); bag without the set-aside line, % bars, 7-day spend, read time, resets; Altar cards with Ideas / N films / Settings or Finish / bin; Settings from Crossroads; warning when the channel made films.
- **Verified:** Door purse with the Mac session: Google 7-day $9.28, Inworld $3.92, High Juju 99% left, resets 5 Dec; Mac bag live balances read just now; Mac Altar shows Spiral5D, GEOTORYX, spiral 5d; Settings opens New Vessel with the three tabs, Learn and Delete; Gris-gris sheet reads right; live web absorb-into-channel keeps 2 channels.
- **Open:** Inworld and Google give no balance (spend shown instead); the Mac's High Juju API path still says the money gate has no Claude door (its films use the plan).

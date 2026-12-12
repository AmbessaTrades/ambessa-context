# Juju now

As of 14:09 EAT, Sat 12 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 14:09 EAT, Sat 12 Dec 2026. Last sheet: 12:07 EAT, same day.

- **Main has 10 more merges.** PRs 165 to 172 are merged (the lead's merge at 12:07 to 12:08 for 165 to 168; 169 to 172 after that, per the PR list). The PR list shows 172 merged at 11:09 UTC. The day log does not match these times. Not reconciled.
- **Count not reconciled.** FACTS still read 60 merged, 0 open. The PR list shows more. The mismatch is not explained.
- **Branches pushed, no PR, not merged (per day log):** FD1 (14:08, head 0e005818), FD2 (13:42), FD3 (13:34), FD4 (13:50, corrected 13:57). FC6 gauntlet (13:56) reports 9 flaws fixed. Whether any of these reached main is not on record beyond PR 172.
- **Numbers board (FC2, FC5):** merged in PR 168 and 170. The 12:48 correction says per-film ROI never fills. Server does not yet call the payload builder (FC4B wired it per PR 169; not re-tested).
- **Break-even line:** the old line was wrong on main. FC5 (MUNGURA read, TEHUTI fix) changed it to month cost per day. Judged by MUNGURA; Ambi decides the formula.
- **Mac load** 3, 4, 4 at 14:09. It was 14, 8, 5 at 12:07.
- **Unchanged:** finish check (1 of 23), spend, film run counts, Pizza masters.

## What worked and what failed

**Worked** (judge named):
- FC5 (TEHUTI, 12:43, corrected 12:48): 66 passed across 5 test files; law lint 8 of 8; 9 planted faults caught.
- FC2 (TEHUTI, 12:06): 780 passed, 7 skipped; live probe on scratch copy 87 of 91 (4 misses are the shell health ping outside Numbers).
- FD4 (TEHUTI, 13:57): phone List edit path clicked on a scratch copy at 390x844; 0 page errors. Wider suites 212 passed, 1 skipped. Measured.
- FD2 (TEHUTI, 13:42): scratch walks at 1440x900 and 390x844, 0 CSP errors; 21 tests pass.
- FD1 (TEHUTI, 14:08): on a copy of live DB, the old code showed 23 items needing attention; new code shows 0 broken. Standalone check 40 ms cold, 3 ms warm. 382 passed in wide run.
- FD3 (TEHUTI, 13:34): branch only; no test result on record in the entry.

**Failed or not met:**
- Formula masters 131, 133 and 142 (MUNGURA, 10:24): 0 step rows, 0 approvals. Scenes and Formula writer use different manifest names.
- Chat seal hint: a regex matches "a lot" and forces RedSeal and abv_v9 on any channel (MUNGURA, measured, 10:24).
- Clear Test Videos dismisses approvals across all users (MUNGURA).
- Red and orange Formula masters fail the direct_v2 gate on a leftover Dossier card (TEHUTI, 11:36).
- P5 scriptwriter bundle is 4520 against a 4112 cap. Same on main (TEHUTI).
- Pre-existing failures on main: 4 tests (p4 seat-line, 3 in fish_drama3_colab), per FD1 at 4f7ffb05. The p4 test also fails at 4f7ffb05 because of a ".py" in bot spec thumbnails_titles from PR 171 (TEHUTI, 13:42).
- 75 of 131 RedSeal timeline tiles are named placeholders (TEHUTI, FC3).
- YouTube public feed returned 503 three times (MUNGURA, 10:50).
- Not re-tested from earlier: Computer Files, Video Steps Scenes and Vault 500s; skill discovery 400 (FD1 later changes skip a malformed SKILL.md, not re-tested); about 90 Ideas SVG links 403.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line: "What kind of slop is that?" Dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. DONE: strip-japan, 60 s, 0.008751 US.
- FC4A (TEHUTI, 11:36, merged in PR 167 per PR list): one entry point runs swarm, Seal Desk render, QC, then steps and one pending video approval. A dry run costs $0. FinishedMasterError answers 400, not 409, until FC4B reads the status code (MUNGURA 12:18; FC4B wired per PR 169, not re-tested).
- Pizza masters (lead, 00:21, 12 Dec): RedSeal, OrangeSeal, YellowSeal. 1080p30, H.264, AAC 48 kHz, −14.2 LUFS, real abv_v9 voice, timed to words. Motion check: RedSeal pass; OrangeSeal and YellowSeal one flag each, called boundary effects by the lead.
- Pizza packs (lead, 00:21): 9 thumbnails, 3 strips, 3 upload packs. All 15 stored picture links return 200 (Measured). Air gap passes all 9 thumbnails (Measured). The lead said RedSeal was ready for the Library of Tehuti "tonight". No upload on record.
- Known flaws (lead): blackout tails not pure black; slight overlaps in three shots; chapter headers drift off the top edge; YellowSeal parade shows William James twice.
- No outside viewer has watched a full master.
- Pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker, 01:08).
- Formula id migration not done (worker, 23:01 on 11 Dec).

## Web app and rooms

- On main (PR list): 158 to 172. PR 172 (merged 11:09 UTC) adds calm curtain fix, outlier bending, weekly refresh, zero-paste Colab auto-register and live Seals reload.
- Numbers board: 7, 28 and 90-day windows; break-even line is month cost per day (FC5); profit calendar, monthly rollup, first-day ranking list. Per-film ROI never fills: per-film revenue is not measured server-side (TEHUTI, 12:48).
- Numbers still needs: sw.js precache and version bump (TEHUTI, 12:06). Server builder wiring per PR 169; not re-tested.
- Edit box (FD4): title, thumbnail and date from List, Board, Calendar and Steps. Saves title and date only if the server route is missing; it says so. Route `POST /api/videos/{id}/packaging` and `/api/seals/reload` are not on main as of 13:50 (TEHUTI). Glue for the lead in runs/juju-lite/fd4_walk_20261212/glue_server.py. A CLI-attached thumbnail shows stale in an open app until reload.
- Breakouts (FD2): real thumbnails; "Bend for <channel>" falls back to own concepts while `/api/ideas/bend-outlier` and `/api/ideas/refresh-outliers` do not exist on main. Assumed response shapes, not confirmed.
- Colab pill and standalone check (FD3, FD1): pushed; no buttons for bend, refresh or reload yet (FD1, 14:08).
- Live server answers 200 (lead, 01:26, earlier). Whether it runs the newest merged code is not on record.
- Still open from earlier: Ideas Seal title list empty on a worktree copy only; YouTube link not tried on the real site (mocked); Still-QA toggle not wired; Settings Account theme wrote the shared profile (02:14).
- Autopilot tick: FC3 said it still ran the old step pipeline; FC4B reports real Autopilot wired (PR 169), not re-tested.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Android emulator (lead, 24 Nov): 19 checks passed, 3 failed, then paused.
- Cross-city link: three devices paired live (11 Dec 19:22). A quick link changes on restart. A named link keeps its address once set. None is set on record.
- No Mac app build shipped. PR 39's claim is not verified.
- Version: the VERSION file says 1.3.6. PR titles and FD1 say 1.3.7 (PR 169 includes a 1.3.7 bump). Backend and law lint reported 1.2.6 (worker, 04:26). No later version check on record.
- Main tree is dirty per MUNGURA (12:18): juju-motion/skills/style-sampling/SKILL.md, runs/decision.tsv, runs/meter/cap.json, runs/meter/ledger.jsonl.

## Agents running now

- The live agent page did not answer at 14:09. Running agents are unknown. This is not proof that nothing runs.
- Transcripts written in the last 10 minutes: 0.
- Mac load at 14:09: 3, 4, 4.
- Last messages on record: TEHUTI 14:08 (FD1), 13:57 (FD4), 13:56 (FC6), MUNGURA 12:25. 

## Money spent on services

Total $41.4358 over 14,250 calls. Unchanged since 10:05 and FACTS at 14:09.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap: $41.44 of $45.
- Meter (MUNGURA, 10:24): $41.44 all time; 3.5% tied to a film, 0% to a channel. Ledger and meter may double count. Not probed.

## Broken, blocked or open

- Four pilot preview files overwritten at 01:09 by a test click. Not recovered.
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Missing server routes: `POST /api/videos/{id}/packaging`, `/api/seals/reload`, `/api/ideas/bend-outlier`, `/api/ideas/refresh-outliers`. Not on main as of the day log.
- Numbers: `/api/numbers` wiring and sw.js precache not confirmed. Per-film ROI never fills. Server sends series fields the client does not read.
- Break-even formula: judged by MUNGURA; Ambi decides.
- Demo comments: live rows stay until someone runs `--clean-demo-comments`.
- P2 guard: test_mobile_remote_css_untouched_by_this_lane fails any branch that edits the mobile remote stylesheet. PR 161 merged. Lead's decision not on record.
- Pytest: no full-main result on record. FD1 and FD4 wide runs are branch figures.
- Version mismatch: backend and law lint 1.2.6; some screens 1.3.6.
- RedSeal quotes: 5 of 6 do not match the named book edition (lead, 00:21). Not fixed.
- Blackout tails: encoder rounds the last second up. Fixing it means re-encoding.
- Pinterest picture rights proven only for the Gérôme painting.
- Title generator ignores the idea it is given. Craft check module missing from this checkout (lead, 00:21).
- Autopilot and Formula migration: status not re-tested after PR 169.
- Chat seal regex forces RedSeal on any channel (MUNGURA, measured, 10:24). Not on record as fixed.
- Numbers: needs one real YouTube Studio export as importer fixture; spend ledger vs meter not checked.

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go. The lead notes its scripts were hand-written by an agent, not made by Juju.
2. Look at the 3 title options in the app. Sign-in needed; the lead did not see them.
3. Confirm the OrangeSeal and YellowSeal channel links.
4. Decide Pinterest picture rights for the Pizza thumbnails.
5. Yellow parade: keep or replace the second William James figure.
6. Blackout tail: approve a re-encode job, or accept the grey tail.
7. Watch one Pizza master in full. No outside viewer has.
8. Google balance: no top-up or spend decision on record. Voice cap $41.44 of $45.
9. Formula migration: go-ahead to move run folders and change database ids.
10. Restart the live server, if the newest code is needed.
11. Break-even formula (month cost per day): Ambi decides, per MUNGURA.
12. Ambi's 09:50 polish ask: P1 to P5 built and merged. No reply on record.
13. One real YouTube Studio export for the Numbers importer.
14. Whether FD1 to FD4 branches go to main: PR decisions not on record.

## Counted by code

- Pull requests: 0 open, 60 merged, 0 closed
- Paid calls in the test ledger: 14250, $41.4358 in all {deepseek: 11.1549, openrouter: 12.368, google: 11.7224, inworld: 5.7659, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7340 ok, 23 refused or failed, last ok 11 Dec 23:50 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 1056 ok, 2 refused or failed, last ok 11 Dec 19:46 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 45,945 lines in 10 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 595 kept, 77 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [3, 4, 4]
- The live agent page did not answer, so running agents are unknown

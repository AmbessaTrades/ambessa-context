# Juju now

As of 16:10 EAT, Sat 12 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 16:10 EAT, Sat 12 Dec 2026. Last sheet: 14:09 EAT, same day.

- **Main has 3 more merges since the last sheet: PRs 176, and the 14:09 merges 172 to 175 were already on the last sheet.** PR 176 (feat seals-1.3.6, smart placement and BiRefNet layer separation) merged at 11:16 UTC (14:16 EAT). Its checks show FAILURE. The PR list and FACTS say 60 merged, 0 open, so the count is not reconciled with the PR list.
- **New branch, not on main:** feat/jlr-140-live-openrouter-and-universal-models, head a9a06719, pushed (TEHUTI, 15:49). Adds live OpenRouter and DeepSeek model list. No picker or server route yet.
- **New branch, not on main:** feat/jlr-140-poteto-linear-jstack-layered-prompts, head 9e15cdda, pushed (TEHUTI, 15:54). Stage-scoped craft cards. No live caller passes them yet.
- **Mac load** 10, 7, 8 at 16:10. It was 3, 4, 4 at 14:09.
- **Agent transcripts written in the last 10 minutes:** 3 at 16:10. The live agent page did not answer.
- **Unchanged:** finish check (1 of 23), spend totals, film run counts.

## What worked and what failed

**Worked** (judge named):
- Live model list (TEHUTI, 15:49, claude-fable-5-2 lane): real OpenRouter list read, 378 chat models in 0.55 s. 65 tests pass, 3 planted faults caught, law lint 8 of 8. Not on main.
- Layered prompts (TEHUTI, 15:54): supervisor bundle now 3329 B against a 3330 cap, down from 5893. 36 tests pass, 3 planted faults caught. Not on main.
- Packaging route and thumbnail cache busting (TEHUTI, 14:28, committed locally as b11b0ec3, pushed later per FACTS? not on record): a scratch server showed save 200 and new thumbnail link after re-upload. Full suite zero-failure not proven.

**Failed or not met:**
- Five tests fail on clean main 8011d75d (TEHUTI, 14:28): bench_master 30 s limit, and four P5 size and word checks after PR 171.
- Supervisor prompt on main was 5893 B against a 3330 cap (TEHUTI, 15:54). Fixed on branch only.
- Audit score 94, below bar 95 (TEHUTI, 15:54). Still red on main.
- Chat seal regex forces RedSeal on any channel (MUNGURA, 10:24). Not on record as fixed.
- Formula masters 131, 133, 142: 0 step rows, 0 approvals (MUNGURA, 10:24). Not on record as fixed.
- Red and orange Formula masters fail the direct_v2 gate on a leftover Dossier card (TEHUTI, 11:36). Not on record as fixed.
- YouTube public feed returned 503 three times (MUNGURA, 10:50).
- Lead (15:38 to 15:55): the 1.3.5 thumbnail batch was rejected. The new batch of three tiles (STOP IT, WEIGHED, SELF-TRAP) was rejected by the lead. Lead says the cause was a local cutter with automatic word placement. Lead reports the fix is Nano Banana cutting with hand-picked layout. Nano Banana test running, no result yet (lead, 15:47). This is a lead report, not checked here.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line: "What kind of slop is that?" Dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. DONE: strip-japan, 60 s, 0.008751 US.
- Lead (15:38 to 15:55): three launch films are attached with thumbnails and titles in Juju Lite. Red film: "Why Talking Too Much Quietly Ruins Your Life", pick STAY QUIET. Orange and yellow films have thumbnails too. Lead reports these are on the film in Juju Lite. Not checked here.
- Pizza masters (lead, 00:21, 12 Dec): RedSeal, OrangeSeal, YellowSeal. Motion check: RedSeal pass; OrangeSeal and YellowSeal one flag each. No outside viewer has watched a full master.
- Known flaws (lead): blackout tails not pure black; slight overlaps; chapter headers drift; YellowSeal parade shows William James twice.
- Pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker, 01:08).
- Formula id migration not done (worker, 23:01 on 11 Dec).

## Web app and rooms

- On main: PRs 158 to 176. PR 172 to 175 merged at 11:09 UTC (14:09 EAT). PR 176 merged 11:16 UTC (14:16 EAT).
- Numbers board: 7, 28 and 90-day windows; break-even line is month cost per day (FC5, merged). Per-film ROI never fills: per-film revenue is not measured server-side (TEHUTI, 12:48). Server builder wiring per PR 169; not re-tested.
- Edit box (FD4, merged PR 175): title, thumbnail and date from List, Board, Calendar and Steps. Packaging route and seals reload: route on main per PR 175 description; not re-tested here.
- Breakouts (FD2, merged PR 173): bend and refresh routes built on branch (TEHUTI, 14:28). Not re-tested on main.
- Colab pill and standalone check (FD3, FD1, merged PRs 174 and 172): reported built; not re-tested here.
- Still open: Ideas Seal title list empty on a worktree copy only; YouTube link not tried on the real site (mocked); Settings Account theme wrote the shared profile (02:14).
- Live server: whether it runs the newest merged code is not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Android emulator (lead, 24 Nov): 19 checks passed, 3 failed, then paused.
- Cross-city link: three devices paired live (11 Dec 19:22). A quick link changes on restart. None is named on record.
- No Mac app build shipped. PR 39's claim is not verified.
- Version: VERSION file said 1.3.6. PR 175 and FD lanes say 1.3.7 or 1.3.8. New branch lanes say 1.4.0. Not reconciled.
- Main tree dirty per MUNGURA (12:18): juju-motion/skills/style-sampling/SKILL.md, runs/decision.tsv, runs/meter/cap.json, runs/meter/ledger.jsonl.

## Agents running now

- The live agent page did not answer at 16:10. Running agents are unknown. This is not proof that nothing runs.
- Transcripts written in the last 10 minutes: 3.
- Mac load at 16:10: 10, 7, 8.
- Last messages on record: lead 15:55; TEHUTI 15:54 (V140 layered prompts), 15:49 (V140 live models); TEHUTI 14:28 (FD5 glue, committed, unpushed).

## Money spent on services

Total $41.4358 over 14,250 calls. Unchanged since 14:09 and FACTS at 16:10.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap: $41.44 of $45.
- Nano Banana test (lead, 15:47): plan route, no API key, billing unknown. Not in the ledger.

## Broken, blocked or open

- Four pilot preview files overwritten at 01:09 by a test click. Not recovered.
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Five tests fail on main 8011d75d: bench_master timeout; four P5 size and word checks. Lead decision needed on SKILL detail (TEHUTI, 14:28).
- Numbers: `/api/numbers` wiring and sw.js precache not confirmed. Per-film ROI never fills. Server sends series fields the client does not read.
- Break-even formula: judged by MUNGURA; Ambi decides.
- Demo comments: live rows stay until someone runs `--clean-demo-comments`.
- Live server routes: not re-checked against main at 16:10.
- Version mismatch across backend, screens and new branches.
- RedSeal quotes: 5 of 6 do not match the named book edition (lead, 00:21). Not fixed.
- Blackout tails: encoder rounds the last second up. Fixing means re-encoding.
- Pinterest picture rights proven only for the Gérôme painting.
- Title generator ignores the idea it is given. Craft check module missing from this checkout (lead, 00:21).
- Lead: thumbnail batch rejected at 15:50. Nano Banana cut test pending. Fix path not proven.
- Craft cards and live model picker not yet called by any live path (TEHUTI, 15:49, 15:54).
- PR 176 checks show FAILURE on the PR list. Cause not on record.

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go. The lead notes its scripts were hand-written by an agent, not made by Juju.
2. Post the Red Seal film with title "Why Talking Too Much Quietly Ruins Your Life" and thumbnail STAY QUIET. Lead asked for this at 15:51 and 15:55.
3. Confirm the OrangeSeal and YellowSeal channel links.
4. Decide Pinterest picture rights for the Pizza thumbnails.
5. Yellow parade: keep or replace the second William James figure.
6. Blackout tail: approve a re-encode job, or accept the grey tail.
7. Watch one Pizza master in full. No outside viewer has.
8. Google balance: no top-up or spend decision on record. Voice cap $41.44 of $45.
9. Formula migration: go-ahead to move run folders and change database ids.
10. Restart the live server, if the newest code is needed.
11. Break-even formula (month cost per day): Ambi decides, per MUNGURA.
12. Branches V140 live models and layered prompts: whether they go to main. No decision on record.
13. Branch FD5 glue (b11b0ec3): push and PR decision not on record.
14. Five failing main tests: move SKILL detail to references, or raise the threshold. Lead decision on record as needed.

## Counted by code

- Pull requests: 0 open, 60 merged, 0 closed
- Paid calls in the test ledger: 14250, $41.4358 in all {deepseek: 11.1549, openrouter: 12.368, google: 11.7224, inworld: 5.7659, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7340 ok, 23 refused or failed, last ok 11 Dec 23:50 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 1056 ok, 2 refused or failed, last ok 11 Dec 19:46 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 45,945 lines in 10 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 3
- Logged attempts: 595 kept, 77 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [10, 7, 8]
- The live agent page did not answer, so running agents are unknown

# Juju now

As of 08:03 EAT, Sat 12 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 08:03 EAT, Sat 12 Dec 2026. Last sheet: 06:01 EAT, same day.

- **PR 158 merged** at 06:34 EAT (worker TEHUTI, W6 final: privacy and cleanup). It is the newest on main. Its entry gives no test result.
- **PR 157 merged** at 05:53 EAT: the W5 grill branch, 7 screen flaws fixed. The last sheet said it was not merged. Corrected.
- **PR count** still reads 60 merged, 0 open, 0 closed. The list now ends at PR 158. Every PR still shows FAILURE and SKIPPED checks.
- **Pizza masters, corrected times** (lead, 00:21): RedSeal 22:23, OrangeSeal 22:48, YellowSeal 22:35. The last sheet had OrangeSeal 22:49 and YellowSeal 22:36.
- **Pizza packs** (lead, 00:21): 9 thumbnails, 3 strips, 3 upload packs, 5 titles each, 3 thumbnails each. All 15 stored picture links return 200 on the live app (Measured). Air gap passes for all 9 thumbnails against 5,250 pictures (Measured). The lead eyed each one at full and phone size (Judged). The lead said RedSeal was ready for the Library of Tehuti "tonight". No upload is on record.
- **Overnight audit** (lead, 01:36; worker, 01:37): 8 P0, 12 P1 and 15 P2 defects reported. Read-only. Nothing in the audit itself was fixed.
- **Late worker pushes** (02:10 to 02:21): Numbers and pairing loops stopped on a scratch copy. These follow-ups have no PR on record.

## What worked and what failed

**Worked** (judge named):
- Grill: 300 of 300 browser checks, scratch copy (worker, 05:51).
- Gold gauntlet, PR 152: 254 of 254 browser checks and 563 of 563 pytest, 2 skipped (worker, scratch copy).
- Numbers idle: 0 redraws in 10 seconds. Voice cache clear: one request. Pairing: one request per call (worker, scratch copy, 02:21).
- Ideas CSP errors: 0, down from 309 (worker, scratch copy, 02:15).
- Mobile overflow: 0 on the 4 main tabs (lead, 01:34, at older HEAD).
- Pizza masters: 0 compile errors, readiness 100 of 100 (lead, 22:16 on 11 Dec).

**Failed or not met:**
- Render speed target of 5 times: measured 1.4 to 1.6 times (worker, 20:44 on 11 Dec). Newer PR titles claim more (PR 154 claims 74% less render time). These are the authors' claims, not re-measured here.
- Computer Files, Video Steps Scenes and Vault return 500. Skill discovery returns 400. About 90 Ideas SVG links return 403. All re-proven by the lead at an older HEAD (01:34). PR 144 says it fixed them. No later test on record.
- Search "Memory" filter silently searches everything (lead, 01:00).
- Feed shows only settings changes, not renders, approvals or failures (lead, 01:00). PR 147 claims a Studio Pulse feed. Not re-checked.
- `test_scorecard_uses_only_sourced_numbers` failed at base (worker, 02:15). Not shown fixed.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line: "What kind of slop is that?" Dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD is ottoman12f, 25 Nov 11:25, stopped at Pictures and form. DONE: strip-japan (60 s, 0.008751 US).
- Pizza masters (lead, 11 Dec): 1080p30, H.264, AAC 48 kHz, −14.2 LUFS, real abv_v9 voice, timed to words. Motion check: RedSeal pass. OrangeSeal and YellowSeal one flag each, which the lead calls boundary effects.
- Known flaws (lead): blackout tails are not pure black. Slight overlaps in three shots. Chapter headers drift off the top edge. YellowSeal's parade shows William James twice.
- No outside viewer has watched a full master.
- The pipeline still pauses at the $50 workspace and $25 channel caps. No setting changes them (worker, 01:08).
- Formula id migration not done (worker, 23:01 on 11 Dec). The 01:06 "Formula migration" changed seat text and chapter pods, not run folders or ids.

## Web app and rooms

- Merged on main: the 462-row LOT archive in List, Calendar, Board and Steps (read-only); three-hub studio; one 7-stage Formula bar; guided 21-minute film picker; cross-city remote page; Settings at 8 items.
- W6 (PR 158): Vault counts packs, not folder versions. Seals catalog and Vault show only a non-admin viewer's own channels and Seals. Settings Channels fails closed while loading. Service worker at gold-5. No test result reported.
- Pushed, no PR on record: W2-2 (02:21), W2-3 (02:15), W2-4 (02:14), and lanes R2, R3, R4 and P3. The Mac memory chip stays hidden until the health check reports memory.
- Still open:
  - Ideas Seal title list is empty on a worktree copy only. Live passes (worker, 00:08).
  - The YouTube link has not been tried on the real YouTube site (mocked).
  - Still-QA toggle not wired. Turning it off would mark films render-ready with no QA.
  - Settings Account theme buttons wrote the shared profile (worker, 02:14). PR 152's title says "per-user theme". Not re-checked.
  - The Settings pill reads "Formula 1.3". The version shows only in its tooltip.
- The live server answers 200 (lead, 01:26) and serves the new picture route (lead, 00:20). Whether it runs the newest merged code is not on record.

## Mac app and APK

- One APK file built. Nothing has run on a real phone. An Android emulator run (lead, 24 Nov) passed 19 checks and failed 3, then paused.
- Cross-city link: three devices paired live (11 Dec 19:22). A quick link changes on restart. A named link keeps its address once set. None is set on record.
- No Mac app build shipped. PR 39's claim is not verified.
- Release lock stays closed. No single build with both suites green is on record.
- Version: a single VERSION file says 1.3.6. The backend and law lint still report 1.2.6 (worker, 04:26).

## Agents running now

- The live agent page did not answer at 08:03. Running agents are unknown. This is not proof that nothing runs.
- Transcripts written in the last 10 minutes: 0. Mac load (1, 5, 15 min): 2, 2, 1.
- Last messages: lead, 01:36 (overnight report). Worker TEHUTI, W6 entry, merged as PR 158 at 06:34 EAT.
- Gemini is not signed in on this Mac. Chapter pods fall back to Claude Code.

## Money spent on services

Total $41.4358 over 14,250 calls. Unchanged since the last sheet.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46. Pizza voice $1.43.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap: $41.44 of $45.

## Broken, blocked or open

- Four pilot preview files overwritten at 01:09 by a test click. Not recovered (worker and lead, 01:36).
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Eight P0 defects from the 01:37 audit: Numbers loops and pairing fixed on scratch (02:21). Ideas CSP errors fixed on scratch (02:15). The 500s, 400 and 403 are claimed fixed in PR 144 and not re-tested.
- Version mismatch: backend and law lint say 1.2.6. Some screens say 1.3.6.
- RedSeal quotes: 5 of 6 do not match the book edition named (lead, 00:21). Not fixed.
- Third RedSeal hardlink not located. Nothing deleted.
- Blackout tails: the encoder rounds the last second up. Fixing it means re-encoding, which the brief ruled out.
- Pinterest picture rights: licence proven only for the Gérôme painting.
- Title generator ignores the idea it is given. The file `craft_check.py` required by the worker rules is missing from this checkout (lead, 00:21).
- Still-QA toggle not wired. Formula id migration not done.
- Full pytest result not confirmed. Last reported: 672 passed (05:51), with 10 tests also red on main.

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
- Logged attempts: 594 kept, 77 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [2, 2, 1]
- The live agent page did not answer, so running agents are unknown

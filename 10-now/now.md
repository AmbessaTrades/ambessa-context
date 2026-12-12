# Juju now

As of 06:01 EAT, Sat 12 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 06:01 EAT, Sat 12 Dec 2026. Last sheet: 04:01 EAT, same day.

- **PRs 151 to 157 merged** since the last sheet. Newest is PR 157, merged 05:53 EAT. The PR list shows 0 open, 60 merged, 0 closed. Every PR still shows FAILURE and SKIPPED checks. PR titles claim speed gains (for example "-61.5%" on the bootstrap and "68-74% faster" renders). These are the authors' claims. Nothing here re-measured them.
- **Juju Lite version:** one VERSION file now says 1.3.6 (worker, 04:26). The backend still reports 1.2.6.
- **Final live-browser grill (lane W5):** the worker reports 300 of 300 browser checks passing, with 0 console, HTTP or page errors, on a scratch copy. The 05:52 entry says **7 screen flaws fixed**. It is newer than the 05:51 entry, which said 6, so 7 is the count. Branch pushed. No PR.
- **Full pytest:** the 05:51 entry reports 672 passed. It also says 10 failing tests were red on main too. The final full run was still going, so this is unverified.
- Unchanged: finish check 1 of 23. Money $41.4358 over 14,250 calls. Rooms drawn 0. Decisions 0. APK files 1. Logged attempts 594 kept, 77 reverted, 52 inconclusive. Film runs: 4 DONE, 4 FAILED, 24 HOLD.
- Rust code: 45,945 lines in 10 crates (was 41,348).

## What worked and what failed

**Worked** (judge named):
- Grill: 300 of 300 browser checks (worker, scratch copy, 05:51).
- Gold gauntlet, merged as PR 152: 254 of 254 browser checks and 563 of 563 pytest, 2 skipped (worker, scratch copy).
- Numbers redraws: 0 in 10 seconds idle. A voice cache clear gives one request. Pairing gives one request per call (worker, scratch copy, 02:21).
- Ideas CSP errors: 0 on desktop and phone, down from 309 (worker, 02:15).
- Packaging links: 15 of 15 return OK on the live app (worker, 00:21 12 Dec).
- Pizza masters: 0 compile errors, readiness 100 of 100 (lead, 22:16 11 Dec).

**Failed or not met:**
- Render speed target of 5 times: measured 1.4 to 1.6 times (TEHUTI, 20:44 11 Dec). The newer PR titles claim more. Not re-measured here.
- Computer Files, Video Steps Scenes and Vault returned 500 (worker, 01:34, before later fixes). The gauntlet reports no 4xx or 5xx, but it does not name these routes. Each is unconfirmed.
- Skill discovery returned 400 on one bad skill file (01:34). About 90 SVG links in Ideas returned 403 (01:10). Fixes not confirmed.
- `test_scorecard_uses_only_sourced_numbers` failed at base (02:15). Not shown fixed. The gauntlet worker reports `test_ui_text_economy_126` at 7 of 7 on HEAD.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". "What kind of slop is that?" The dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs: newest HOLD is ottoman12f, 25 Nov 11:25. DONE: strip-japan (60 s, 0.008751 US).
- Pizza masters (lead, 11 Dec): RedSeal 22:23, OrangeSeal 22:49, YellowSeal 22:36. 1080p30, H.264, AAC 48 kHz, −14.2 LUFS, real abv_v9 voice, timed to words. Motion check: RedSeal pass. OrangeSeal and YellowSeal each one flag, which the lead calls boundary effects.
- Known flaws (lead): blackout tails are not pure black. Slight overlaps in three shots. Chapter headers drift off the top edge. YellowSeal's parade shows William James twice.
- No outside viewer has watched a full master.
- Packaging (worker, 00:21 12 Dec): an upload pack exists for each film, each with 3 title and thumbnail options. Upload is Ambi's call.
- The pipeline still pauses at the $50 workspace and $25 channel caps. No setting changes them (TEHUTI, 01:08).
- Formula id migration not done (TEHUTI, 23:01 11 Dec).

## Web app and rooms

- Juju Lite has: the 462 LOT archive in List, Calendar, Board and Steps (read-only); a three-hub studio; one 7-stage Formula bar; a guided 21-minute film picker; the cross-city remote page; Settings at 8 items.
- New: the W5 grill fixed 7 screen flaws on its branch. It is not merged. The 05:51 entry names Ideas, Computer, Settings, modals and responsive styling.
- Still open:
  - Ideas Seal title list is empty on the worktree copy only. Live passes.
  - The YouTube link has not been tried on real youtube.com (mocked).
  - Still-QA toggle not wired. Turning it off would mark films render-ready with no QA.
  - Some routes need a live server restart. No restart on record.
  - Settings Account theme buttons still write the shared profile (worker, 02:14).
  - The Settings pill reads "Formula 1.3". The version shows only in its tooltip.
- The grill ran on a scratch copy only. The live app is not re-tested on record.

## Mac app and APK

- One APK file built. Nothing has run on a real phone. An Android emulator run (lead, 24 Nov) passed 19 checks and failed 3, then paused.
- Cross-city link: three devices paired live (11 Dec 19:22). A quick link changes on every restart. A named link keeps its address once set. None is set on record.
- No Mac app build named or shipped. PR 39's claim is not verified.
- Release lock stays closed. No single build with both suites green is on record.

## Agents running now

- The live agent page did not answer at 06:01. Running agents are unknown. This is not proof that nothing runs.
- Transcripts written in the last 10 minutes: 0. Mac load: 2, 2, 2.
- Last messages: worker TEHUTI, 05:52 12 Dec (grill, branch pushed). Lead, 22:16 11 Dec (Pizza masters).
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

- Four pilot preview files overwritten at 01:09. Not recovered (worker, 01:36).
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Eight P0 defects from the audit (01:37). Fixes for the Numbers loops, pairing and Settings are reported in main. Not all eight re-checked on record.
- Version mismatch: the backend and law lint say 1.2.6. The screen says 1.3.6 in places.
- Live server restart needed.
- RedSeal quote wording does not match its book edition in 5 of 6 quotes (worker).
- Third RedSeal hardlink not located. Nothing deleted.
- Blackout tails: the encoder rounds the last second up. Fixing it means re-encoding, which the brief ruled out.
- Pinterest picture rights: licence proven only for the Gérôme painting.
- Still-QA toggle not wired. Formula id migration not done.
- Grill branch pushed with no PR. Final full pytest result not confirmed.

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go. The worker reports the scripts were hand-written by an agent, not made by Juju.
2. Confirm the OrangeSeal and YellowSeal channel links.
3. Decide Pinterest picture rights for the Pizza thumbnails.
4. Yellow parade: keep or replace the second William James figure.
5. Blackout tail: approve a re-encode job, or accept the grey tail.
6. Restart the live server.
7. Google balance: no top-up or spend decision on record. Voice cap at $41.44 of $45.
8. Formula migration: go-ahead to move run folders and change database ids.
9. Watch one Pizza master in full. No outside viewer has.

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
- Mac load (1, 5, 15 min): [2, 2, 2]
- The live agent page did not answer, so running agents are unknown

# Juju now

As of 04:01 EAT, Sat 12 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 04:01 EAT, Sat 12 Dec 2026. Last sheet: 01:59 EAT, Sat 12 Dec.

- **Juju Lite merges, now PRs 135 to 150.** PRs 144 to 150 are new since the last sheet and all merged. Newest is PR 150, merged 03:42 EAT (no-vanity intros). Also new: PR 148 (Formula museum harvester and BiRefNet cropper, Seals 1.3.5) and PR 149 (divider-free blueprints, Seals 1.3.5). PRs 144 to 147 are the Wave 2 backend, Numbers and Settings, Ideas/Approvals/Computer, and Pulse/Search lanes. Every PR still shows FAILURE and SKIPPED checks.
- **Pull requests:** 0 open, 60 merged, 0 closed. The merged count did not change from the FACTS list, so the 10 new PRs listed in messages are not reflected in the count. The commit list and PR list are the newer source.
- **Wave 2 fixes in main** (lead log, 02:10 to 02:31): Numbers and pairing loops stopped (commit 241f6ca6 and PR 145). Settings cut from 15 to 8 items. Studio Pulse feed and archive search added. Ideas CSP errors removed (PR 146). These are reported by the worker; not re-measured here.
- **Still open from the last sheet:** the four pilot preview files overwritten at 01:09 are not recovered.
- **Unchanged:** finish check 1 of 23. Money $41.4358 over 14,250 calls. Rooms drawn 0. Decisions 0. APK files 1.

## What worked and what failed

**Worked** (judge named):
- Numbers redraws: 0 in 10 seconds idle; voice cache clear gives one request (worker, scratch :4897, 02:21).
- Pairing: 1 request per pair call, not 382 (worker, 02:21).
- Ideas CSP errors: 0 on desktop and phone, down from 309 (worker, scratch :4899, 02:15).
- Strict mobile overflow on the four main tabs: 0 (worker, 01:34).
- Law lint 8 of 8 on the latest commits (lead and worker logs).
- Pulse feed, Search fix, Computer memory line: reported done by the worker (02:14, 02:15). The Computer Pi chip is hidden until the server adds a memory field (worker, 02:15).

**Failed:**
- Computer Files 500; Video Steps Scenes 500; Vault 500 (worker, 01:34, before the 02:31 fix; not re-tested on record).
- Skill discovery 400 on one bad skill file (worker, 01:34; fix not confirmed).
- About 90 SVG links in Ideas refused 403 (worker, 01:10; fix not confirmed).
- Test `test_ui_text_economy_126` and `test_scorecard_uses_only_sourced_numbers` were failing at base (worker, 02:10 and 02:15). Not shown fixed.
- Rendering speed on the renderer: byte-identical 1.4 to 1.6 times faster. Target 5 times not met (TEHUTI, 20:44 11 Dec).

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage"; "What kind of slop is that?"; the dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak"; a screen "a mess"; agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25. DONE: strip-japan (60 s, 0.008751 US).
- Pizza masters (lead, 11 Dec): RedSeal 22:23, OrangeSeal 22:49, YellowSeal 22:36. 1080p30, H.264, AAC 48 kHz, −14.2 LUFS, voiced with abv_v9, timed to words.
- Known flaws (lead): blackout tails not pure black; slight overlaps in RedSeal ch6_s03, OrangeSeal ch4_s08 and YellowSeal ch4_s22; chapter headers drift off the top edge; YellowSeal's parade shows William James twice.
- No outside viewer has watched a full master. Several web-scanned stand-ins have no proven licence.
- Pipeline still pauses at the $50 workspace and $25 channel caps, with no setting to change them (TEHUTI, 01:08).
- Formula id migration not done. The coordinator must move the run folder and database ids after V2 (TEHUTI, 23:01 11 Dec).

## Web app and rooms

- Juju Lite now has: the 462 LOT archive in List, Calendar, Board and Steps (read-only, with a month and year jumper); a three-hub studio with a Studio Director front door; one 7-stage Formula bar in Steps; a guided 21-minute film picker; the cross-city remote page with per-device pairing; Settings at 8 items.
- Still open: Ideas Seal title list empty on a worktree server only (vault check fails there; live server passes). The YouTube link has not been tried on real youtube.com (mocked).
- Still-QA toggle not wired. Turning it off would mark films render-ready with no QA.
- Live server restart needed for some routes. No restart on record.
- The Settings Account theme buttons still write the shared profile (worker, 02:14).

## Mac app and APK

- One APK file built. Nothing has run on a real phone.
- Cross-city link: three devices paired live (11 Dec 19:22). A quick link changes address on every restart. A named link keeps it only when set. Not set on record.
- No Mac app build named or shipped. PR 39's claim is not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Transcripts written in the last 10 minutes: 0.
- Last messages: worker 02:21 12 Dec (Numbers follow-up); lead 03:42 12 Dec (PR 150 merged).
- Gemini is not signed in on this Mac, so chapter pods fall back to Claude Code.

## Money spent on services

Total $41.4358 over 14,250 calls. Unchanged since the last sheet.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46. Pizza voice $1.43.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.

## Broken, blocked or open

- Eight P0 defects from the audit (01:37). Wave 2 fixes reported in main for the loops and Settings; not all eight confirmed.
- Four pilot preview files overwritten 01:09; not recovered.
- RedSeal quote wording mismatched in 5 of 6.
- Pinterest picture rights: licence proven only for the Gérôme painting.
- Live server restart needed.
- Blackout tails: encoder rounds the last second up. Fixing it means re-encoding, which the brief ruled out.
- Formula migration not done.
- Still-QA toggle not wired.
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Third RedSeal hardlink not located. Nothing deleted.
- Lane branches with no PR: W3 final gauntlet (fixes committed, push and full suite pending, worker 04:xx).

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go. The worker reports the scripts were hand-written by an agent, not made by Juju.
2. Confirm the OrangeSeal and YellowSeal channel links.
3. Decide on Pinterest picture rights for the Pizza thumbnails.
4. Yellow parade: keep or replace the second William James figure.
5. Blackout tail: approve a re-encode job, or accept the grey tail.
6. Restart the live server.
7. Google balance: no top-up or spend decision on record. Voice cap: $41.44 of $45.
8. Formula migration: go-ahead to move run folders and change database ids.
9. Watch one Pizza master in full. No outside viewer has.

## Counted by code

- Pull requests: 0 open, 60 merged, 0 closed
- Paid calls in the test ledger: 14250, $41.4358 in all {deepseek: 11.1549, openrouter: 12.368, google: 11.7224, inworld: 5.7659, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7340 ok, 23 refused or failed, last ok 11 Dec 23:50 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 1056 ok, 2 refused or failed, last ok 11 Dec 19:46 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 41,348 lines in 10 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 594 kept, 77 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [4, 8, 8]
- The live agent page did not answer, so running agents are unknown

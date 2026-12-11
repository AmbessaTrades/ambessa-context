# Juju now

As of 01:59 EAT, Sat 12 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 01:59 EAT, Sat 12 Dec 2026. Last sheet: 23:57 EAT, Fri 11 Dec.

- **Juju Lite merges:** PRs 134 to 143 are merged. Newest is PR 143, merged 01:54 EAT. Included: the 462-row Notion archive in List (PR 135), the real Formula 1.2.6 brain (PR 138), past LOT videos on Calendar and Board (PR 139), monthly budget removed (PR 140), and the gold pass on Ideas, Approvals and Computer Remote (PRs 141, 142). Day-log entries from 00:08 to 01:18 said "pushed, no PR". The PR list supersedes them.
- **Pizza packaging** (worker, 00:21): three upload packs, nine thumbnails, three title strips. All 15 stored picture links return OK on the running app. The worker says RedSeal is ready for the Library of Tehuti tonight. Whether to upload is Ambi's call.
- **Dogfood audit** (worker, 01:37, read-only): 35 defects, 8 P0, 12 P1, 15 P2. Measured on a scratch copy at an earlier commit. Main has moved since, so line numbers need a re-check.
- **Mistake:** a sweep click on the 60-second pilot overwrote four preview files in the RedSeal pilot folder at 01:09. The originals are not recovered. Disclosed by the worker.
- **UX blueprint** written (worker, 01:00). No unit from it is built on record.
- **Unchanged:** finish check 1 of 23. Money $41.4358 over 14,250 calls. Rooms drawn 0. Decisions 0. APK files 1. Every listed PR still shows FAILURE and SKIPPED checks. Cause not on record.

## What worked and what failed

**Worked** (judge named):
- None of the nine Pizza thumbnails matches any of 5,250 pictures used or gathered (worker, checked by file and near-identical match). The two closest were looked at by the worker and are clearly different.
- Notion archive: 462 rows in List on a scratch copy, at 1440 and 390 widths. 116 tests pass on seven suites, 58 on others (TEHUTI, 00:08). Not tested against real youtube.com; mocked.
- Past LOT videos: May 2024 shows past videos on a scratch copy. 76 tests pass (TEHUTI, 01:13).
- Gold pass: 71 gates pass, law lint 8 of 8 (TEHUTI, 01:18). Escape closes the Ideas lightbox. The earlier audit had found it did not.
- Strict mobile overflow on the four main tabs: 0 (worker, 01:34).

**Failed:**
- Numbers redraws about 225 times a second while idle. Pairing requests loop: 382 failed in 5 seconds (worker, scratch copy).
- Computer Files 500. Video Steps Scenes 500. Vault 500. Skill discovery 400, because one bad skill file breaks the list. About 90 SVG links in Ideas refused (403). Ideas image retries cause 309 console errors per open.
- RedSeal: 5 of 6 on-screen quotes do not match the wording of the book edition named (worker).
- Feed shows only settings changes. Search's "Memory" filter silently searches everything.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage"; "What kind of slop is that?"; the dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak"; a screen "a mess"; agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25. DONE: strip-japan (60 s, 0.008751 US).
- Pizza masters (lead, 11 Dec): 1080p30, H.264, AAC 48 kHz. RedSeal 22:23, OrangeSeal 22:49, YellowSeal 22:36. Loudness −14.2 LUFS. Voiced with abv_v9, timed to words.
- Known flaws (lead): blackout tails not pure black; slight overlaps in RedSeal ch6_s03, OrangeSeal ch4_s08 and YellowSeal ch4_s22; chapter headers drift off the top edge; YellowSeal's parade shows William James twice.
- No outside viewer has watched a full master. Several web-scanned stand-ins have no proven licence.
- Pipeline still pauses at the $50 workspace and $25 channel caps, with no setting to change them (TEHUTI, 01:08).
- Renderer: 1.4 to 1.6 times faster, byte-identical output. Target 5 times not met. Harvest not faster (TEHUTI, 20:44 11 Dec).
- Formula id migration not done. The coordinator must move the run folder and database ids after V2.

## Web app and rooms

- Juju Lite now has: the 462 LOT archive in List, Calendar, Board and Steps (read-only); a three-hub studio with a Studio Director front door; one 7-stage Formula bar in Steps; a guided 21-minute film picker; the cross-city remote page with per-device pairing.
- Still wrong: the Numbers loop; Computer Files and Steps Scenes 500s; monthly-budget wording still live (audit, earlier commit); a hard-coded "16GB guard" line on Computer with no real reading; phone tap targets under 36 px; "Run next step" offered on a finished film with no step rows.
- Blueprint proposes cutting Settings from 15 items to 8. Not built.
- Still-QA toggle not wired. Turning it off would mark films render-ready with no QA.
- Live server restart needed for the timeline route and remote link. No restart on record.
- Worker could not see the three packaging options in the app; sign-in needed.

## Mac app and APK

- One APK file built. Nothing has run on a real phone.
- Cross-city link: three devices paired live (SW4, 11 Dec 19:22). A quick link changes address on every restart. A named link keeps it only when set. Not set on record.
- No Mac app build named or shipped. PR 39's claim is not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Transcripts written in the last 10 minutes: 0.
- Last messages: lead 22:16 11 Dec. Worker 01:36 12 Dec.
- Auto-logs for the 00:03 and 01:06 lanes said work was still pending. No later entry closes them.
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

- Eight P0 defects from the audit: nothing fixed. Numbers and pairing loops first, per the worker's order.
- Four pilot preview files overwritten; not recovered.
- RedSeal quote wording mismatched in 5 of 6.
- Pinterest picture rights: licence proven only for the Gérôme painting.
- Live server restart needed.
- Blackout tails: encoder rounds the last second up. Fixing it means re-encoding, which the brief ruled out.
- Formula migration not done.
- Still-QA toggle not wired.
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Third RedSeal hardlink not located. Nothing deleted.

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti tonight: go or no-go. The worker reports the scripts were hand-written by an agent, not made by Juju.
2. Confirm the OrangeSeal and YellowSeal channel links.
3. Decide on Pinterest picture rights for the Pizza thumbnails.
4. Yellow parade: keep or replace the second William James figure.
5. Blackout tail: approve a re-encode job, or accept the grey tail.
6. Restart the live server.
7. Google balance: no top-up or spend decision on record. Voice cap: $41.44 of $45.
8. Formula migration: go-ahead to move run folders and change database ids.
9. Wave 2 go-ahead on the dogfood fixes.
10. Watch one Pizza master in full. No outside viewer has.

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
- Mac load (1, 5, 15 min): [6, 4, 4]
- The live agent page did not answer, so running agents are unknown

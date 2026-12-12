# Juju now

As of 00:18 EAT, Sun 13 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 00:18 EAT, Sun 13 Dec 2026. Last sheet: 22:17 EAT, Sat 12 Dec.

- **Main unchanged:** 60 merged PRs, 0 open, 0 closed. Head d0651801. Not tested here. All merged PRs still show checks FAILURE and SKIPPED. Cause not on record.
- **Spend unchanged:** 14,659 calls, $42.7546.
- **Mac load** now 25, 40, 31 (was 4, 8, 16). Agent transcripts written in the last 10 minutes: 17 (was 3). Logged attempts: 596 kept, 77 reverted, 52 inconclusive.
- **Corrected: live Seal count.** The last sheet said 21 live. The lead reports 31 (23:59) and then 30 (00:03), against 78 wanted. Two rows were pulled: "look again." and "ALREADY CHOSEN". The lead then pulled "STILL AWAKE", which Ambi sent.
- **Corrected: first 21 Seal tiles.** The lead reports (00:04) that most fail a second look, because the image editor redrew faces. The round-2 pass from 19:24 no longer stands.
- **Lead (00:03):** the lead counts old European paintings in the pack: Yellow 26 of 29, Orange 25 of 30, Red mixed. The lead says the ideas were lazy and not tested.
- **Lead (00:07 to 00:09):** a cold read started. Fresh readers see only phone-size tiles, no titles, and say what video they expect. A mix cap and the cold-read rule were added to the publish tool. Being tested. Results not on record.
- **Lead (00:18):** ten workers are hunting new pictures outside European painting for 36 weak rows.
- **Seals wave 2 (TEHUTI, 23:23):** 60 of 64 cut-outs back and laid into tiles. Red 23 of 23 saved (4 weak). Orange and Yellow had 3 and 3 missing at that time. Nothing published. Not reviewed.
- **Batch 2 Orange (workers, 00:09 and 00:10):** two fixes remain. The Memling portrait at ch2_s13 is cut at the chest; a head-and-shoulders crop is to be made. A fourth Hall of Mirrors picture at ch3_s01 is to move. Both wait for the current re-stitch.

## What worked and what failed

**Worked:**
- Scan-pixel fix: real paint comes through on three test tiles (lead, 00:06). Judged by the lead only. Not run on the full set.
- Batch 2 films: Red, Yellow and Orange registered at Final QC with thumbnails, title and description (TEHUTI, 21:21). Red re-rendered and re-registered (TEHUTI, 22:09).
- Cross-film audit: 0 duplicate pictures (TEHUTI, 22:09).

**Failed or open:**
- Most of the first 21 Seal tiles fail a second look (lead, 00:04). Cause: the editor redrew faces.
- Y-15, R-14 and O-17 failed fresh review at 20:28 (TEHUTI). Not reported fixed.
- Image tool repaints or invents paint in about 4 of 10 cut-outs (worker, 19:26; TEHUTI, 19:24).
- Five tests fail on clean main 8011d75d (TEHUTI, 14:28). Audit score 94, below 95 (TEHUTI, 15:54).
- Chat seal regex forces RedSeal on any channel (MUNGURA, 10:24). Not on record as fixed.
- Formula masters 131, 133, 142: 0 step rows, 0 approvals (MUNGURA, 10:24). Not on record as fixed.
- Red and Orange Formula masters fail the direct_v2 gate on a leftover Dossier card (TEHUTI, 11:36). Not on record as fixed.
- Packaging reply carries the film folder inside its video field (TEHUTI, 17:32). Not on record as fixed.
- YouTube public feed returned 503 three times (MUNGURA, 10:50).

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line: "What kind of slop is that?" Dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI (22:09): pictures did not match the spoken line in Red, Yellow and Orange.
- 12 Dec, via lead (00:03): two rows pulled after Ambi's catch. The exact message is not on record. The lead says the white-museum lean is right.
- Undated, via lead: "Understood: no more image generation". Wave 2 ran on Nano Banana from 20:51. No record that Ambi allowed it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25. DONE: strip-japan, 60 s, 0.008751 US.
- Batch 2 (Red, Yellow, Orange): registered at Final QC. Orange still has two fixes open (00:09). Line-fit pass started 22:11 (lead). Not measured. Title-bar credits not rendered. Rule: plain ASCII, 2 to 3 words, no "of" (lead, 22:01).
- Batch 2 titles locked (TEHUTI, 16:20): RED "Worst Enemy… Alone", ORANGE "Size You Up…", YELLOW "Never Seen Your Own Face".
- Pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker, 01:08).
- Formula id migration not done (worker, 23:01 on 11 Dec).

## Web app and rooms

- On main: PRs 158 to 186. Merged, not re-tested here.
- Juju Lite 1.4.0 lanes are pushed, not merged: V140 live models, craft cards, packaging fold-in, UI closer, backend closer, guide and test pins (TEHUTI, 15:49 to 17:57).
- Known gaps: no live catalog route; packaging ignores chosen_slot; Settings says "Open 4-Step Setup" and the header says "Formula 1.3" (TEHUTI, 17:57).
- Seals in the app: the lead reports 30 live (00:03). Most of the first 21 fail a second look (00:04).
- Whether the live server runs the newest merged code is not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Android emulator (lead, 24 Nov): 19 checks passed, 3 failed, then paused.
- Cross-city link: three devices paired live (11 Dec 19:22).
- No Mac app build shipped.
- Version: main VERSION 1.4.0 (commit 9122d00a). Some screens still show 1.3.x (TEHUTI, 17:57).
- Main tree dirty per MUNGURA (12:18).

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- 17 transcripts written in the last 10 minutes. This does not name the agents.
- Last messages: lead 00:18 (ten picture workers); workers 00:10 (Orange fixes); TEHUTI 23:23 (wave 2 layout running).

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged since 20:14.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $7.0847, 1,461 ok, 6 failed. Last ok 12 Dec 16:39.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap: $41.44 of $45. Cap raised from $40 to $45 with no recorded reason (TEHUTI, 16:20).
- Nano Banana: plan route, no API key, billing unknown. Not in the ledger. Wave 2 ran on it from 20:51, so its spend is outside the $42.7546 total.

## Broken, blocked or open

- Four pilot preview files overwritten at 01:09 by a test click. Not recovered.
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Five main tests fail; audit score 94.
- No approved flag on any Seal. Manifest still says ambi_approved false (TEHUTI, 19:24).
- Seals: most of the first 21 fail a second look (lead, 00:04). Wave 2 is cut but not reviewed or published. Y-12 is live with about a quarter of its figure painted past the scan's edge (lead, 19:26). Held: Y-05 Magritte (copyright), R-16, R-07 (nudity), R-24 (invented snake), R-29, R-08.
- Seal file names: long dash broke the media route (400). Now a plain hyphen (TEHUTI, 19:24).
- Batch 2: Orange fixes, stitch, still checks and line-fit pass still open. Title-bar credits not rendered.
- Conflict: "no more image generation" against the Nano Banana cut-outs (above).
- RedSeal quotes: 5 of 6 do not match the named book edition (lead, per last sheet).
- Blackout tails: encoder rounds the last second up. Fixing means re-encoding.
- Title generator ignores the idea it is given. Craft check module missing from this checkout (lead, per last sheet).

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go.
2. Post the Red film, title "Why Talking Too Much Quietly Ruins Your Life", thumbnail STAY QUIET.
3. Confirm the OrangeSeal and YellowSeal channel links.
4. Decide whether wave 2 (Nano Banana, run from 20:51) may be used, given "no more image generation".
5. Decide whether the Magritte "Lovers" tile goes into the published pack.
6. Decide Pinterest picture rights for the pizza thumbnails.
7. Blackout tail: approve a re-encode, or accept the grey tail.
8. Watch one batch 2 film in full. No outside viewer has.
9. Google balance and voice cap ($41.44 of $45): no decision on record.
10. Formula migration: go-ahead to move run folders and change database ids.
11. Restart the live server, if the newest code is needed.
12. Five failing main tests: move SKILL detail to references, or raise the threshold (lead decision).
13. Y-12: pull from the live pack, or keep (lead asks, 19:26).

## Counted by code

- Pull requests: 0 open, 60 merged, 0 closed
- Paid calls in the test ledger: 14659, $42.7546 in all {deepseek: 11.1549, openrouter: 12.368, google: 11.7224, inworld: 7.0847, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7340 ok, 23 refused or failed, last ok 11 Dec 23:50 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 1461 ok, 6 refused or failed, last ok 12 Dec 16:39 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 45,945 lines in 10 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 17
- Logged attempts: 596 kept, 77 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [25, 40, 31]
- The live agent page did not answer, so running agents are unknown

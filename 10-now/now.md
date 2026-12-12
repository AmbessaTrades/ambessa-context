# Juju now

As of 22:17 EAT, Sat 12 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 22:17 EAT, Sat 12 Dec 2026. Last sheet: 20:14 EAT, same day.

- **Main has 60 merged PRs, 0 open, 0 closed.** Unchanged. Newest merges: PR 185 (15:21 UTC) and PR 186 (16:29 UTC). All merged PRs show checks FAILURE and SKIPPED. Cause not on record. PR 177 still has no title.
- **Main head is d0651801** (merge of PR 186). Not tested here.
- **Mac load** 4, 8, 16 at 22:17. It was 38, 30, 23 at 20:14.
- **Agent transcripts written in the last 10 minutes:** 3 at 22:17. The live agent page did not answer, so running agents are unknown.
- **Paid spend:** 14,659 calls, $42.7546. Unchanged since 20:14.
- **Batch 2 films (TEHUTI, 21:21 and 22:09; lead 22:11):** Red, Yellow and Orange were built and registered in Juju Lite at Final QC. The 22:09 entry says Red was re-rendered and re-registered. Orange and Yellow window swaps and re-renders were still pending at 22:09. The lead says all window swaps are in and every film is at readiness 100 (22:11). Line-fit agents were started at 22:11 for the three films. Corrected: the 20:14 sheet said batch 3 was waiting on the bars; no batch 3 entry is on record.
- **Seals 1.3.8 wave (worker, 20:52):** three workers started at 20:51 to cut 64 pictures (Red 23, Orange 21, Yellow 20). No worker has reported back on record. The 20:14 sheet said 21 tiles live; the last record is still 21 live (TEHUTI, 19:24; worker 20:52).

## What worked and what failed

**Worked** (judge named):
- Batch 2 films built with 1080p renders and registered at Final QC with thumbnails, title and description (TEHUTI, 21:21). Each plays from the app. Judged by TEHUTI.
- Red master rebuilt (1234.86 s, 1080p30, verify passed) and re-registered (TEHUTI, 22:09). Red's ch5_s12 and ch6_s10 read readiness 100, 0 defects.
- Cross-film audit (batch_audit.json): 0 duplicate pictures across the three films (TEHUTI, 22:09).
- Nine title flags checked at full size; confirmed as real works with no watermarks (TEHUTI, 22:09).
- Red first measure: -14.2 LUFS, all 6 black breaths at luma 0 (TEHUTI, 21:21). This was the first render; the Red re-render result is not on record.
- Paint-restore on Y-15 and O-17 (worker, 19:21). Speckle fixed (worker, 19:31; TEHUTI, 20:28).
- Seals 1.3.8 round-2 review (TEHUTI, 19:24): 21 tiles pass against their source scan.
- Juju Lite 1.4.0 closer backend (TEHUTI, 17:32): 367 tests pass over 14 files; law lint 8/8; zero paid calls. Not merged.

**Failed or open:**
- Lead: first swaps used a chapter-wide label, which caused Ambi's catch. Corrected at 22:06 by the lead: the cause was the chapter-wide label, not only the picture. Corrected at 22:22? No: credits must be plain ASCII, 2–3 words, no "of" (lead, 22:01).
- Y-15 "STRANGER", R-14 "SPAT OUT" and O-17 "then wait." failed fresh review at 20:28 (TEHUTI). The 19:31 worker report said O-17 is dropped. Not reported fixed.
- Red and orange Formula masters fail the direct_v2 gate on a leftover Dossier card (TEHUTI, 11:36). Not on record as fixed.
- Five tests fail on clean main 8011d75d (TEHUTI, 14:28). Not reported fixed. The audit score 94 is below 95 (TEHUTI, 15:54).
- Image tool repaints or invents paint in about 4 of 10 cut-outs (worker, 19:26; TEHUTI, 19:24).
- Chat seal regex forces RedSeal on any channel (MUNGURA, 10:24). Not on record as fixed.
- Formula masters 131, 133, 142: 0 step rows, 0 approvals (MUNGURA, 10:24). Not on record as fixed.
- Packaging reply carries the film folder inside its video field (TEHUTI, 17:32). Not on record as fixed.
- YouTube public feed returned 503 three times (MUNGURA, 10:50).

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line: "What kind of slop is that?" Dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI (22:09): Ambi caught pictures that did not match the spoken line in Red, Yellow and Orange. The lead named the chapter-wide label as the cause (22:06).
- Undated, via lead: "Understood: no more image generation". The worker's cut-outs use Nano Banana. No record that Ambi allowed it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. Unchanged.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Unchanged. Newest HOLD: ottoman12f, 25 Nov 11:25. DONE: strip-japan, 60 s, 0.008751 US.
- Batch 2 films (TEHUTI 21:21 and 22:09; lead 22:11): Red, Yellow and Orange registered at Final QC with thumbnails, title and description. Red re-rendered and re-registered. Yellow and Orange window swaps finished per the lead (22:11): every film at readiness 100. Line-fit pass for each film started at 22:11 (lead). Not measured yet.
- Title-bar credits: drafted, not rendered (TEHUTI, 22:09). Lead rule: plain ASCII, 2–3 words, no "of" (22:01).
- Batch 2 titles locked (TEHUTI 16:20): RED "Worst Enemy… Alone", ORANGE "Size You Up…", YELLOW "Never Seen Your Own Face". Scripts 3,291 to 3,350 words, 140 to 143 shots. Voice done 20:35 to 20:47.
- Pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker, 01:08).
- Formula id migration not done (worker, 23:01 on 11 Dec).

## Web app and rooms

- On main: PRs 158 to 186. Merged, not re-tested here.
- Juju Lite 1.4.0 lanes on branches, not merged: V140 live models (a9a06719, TEHUTI 15:49), craft cards (9e15cdda, 15:54), video pick and Thumbnail Designer folded into Packaging (69b6672b, 16:15), UI closer (859b6b67, 17:07), backend closer (ee446530, 17:32), guide and test pins (3ef1cffb, 17:57). All "pushed, no PR" (TEHUTI).
- Known gaps in those lanes: no live catalog route; packaging route ignores chosen_slot (covers trade places as bytes); resolve_active_llm still swaps DeepSeek ids (TEHUTI 15:49); Settings button still says "Open 4-Step Setup" and header says "Formula 1.3" (TEHUTI 17:57). Not stated fixed.
- Packaging route, not reconciled: PR 175 says it is on main; TEHUTI (14:28) says it lives on an unpushed branch. Route status after PR 185 not on record.
- Demo comments hidden in Approvals. Live rows stay until someone runs `--clean-demo-comments`.
- Whether the live server runs the newest merged code is not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Android emulator (lead, 24 Nov): 19 checks passed, 3 failed, then paused.
- Cross-city link: three devices paired live (11 Dec 19:22).
- No Mac app build shipped.
- Version: main VERSION 1.4.0 per commit 9122d00a and PR 183. Some screens still show 1.3.x (TEHUTI, 17:57).
- Main tree dirty per MUNGURA (12:18).

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Transcripts in the last 10 minutes: 3 at 22:17. This does not name the agents.
- Last messages: lead 22:11 (line-fit agents starting for Red, Yellow, Orange). Worker 20:52 (three cut-out workers started at 20:51; no report back). TEHUTI 22:09 (window swaps and Orange re-render still running at last check).

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged since 20:14.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $7.0847, 1,461 ok, 6 failed. Last ok 12 Dec 16:39. Batch 2 voice used $1.32 of the $2.00 batch cap (TEHUTI 16:59).
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap: $41.44 of $45. The cap file was raised from $40 to $45 with no recorded reason (TEHUTI 16:20).
- Nano Banana: plan route, no API key, billing unknown. Not in the ledger. Quota 429 until about 20:50 (TEHUTI 18:56, 19:24). Whether the quota reopened is not on record.

## Broken, blocked or open

- Four pilot preview files overwritten at 01:09 by a test click. Not recovered.
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Five main tests fail on clean main 8011d75d. Audit score 94 below 95.
- No approved flag on any Seal on disk; manifest still says ambi_approved false (TEHUTI, 19:24).
- Seals 1.3.8: 21 live. Y-12 live with about a quarter of its figure painted past the scan's edge (lead 19:26). Y-05 Magritte held (copyright). Other held rows: R-16, R-07 (nudity), R-24 (invented snake), R-29, R-08.
- Seals file names: long dash broke the media route (400). Now plain hyphen (TEHUTI 19:24).
- Batch 2: Yellow and Orange window swaps, re-renders, stitch, still checks and line-fit pass still to finish (lead 22:11; TEHUTI 22:09). Title-bar credits not rendered.
- Worker: "no more image generation" conflicts with the Nano Banana cut-outs (above).
- Worker: Magritte "Lovers" is held out of the published pack. Yellow tiles also use works still in copyright.
- RedSeal quotes: 5 of 6 do not match the named book edition (lead, 00:21).
- Blackout tails: encoder rounds the last second up. Fixing means re-encoding.
- Title generator ignores the idea it is given. Craft check module missing from this checkout (lead, 00:21).

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go.
2. Post the Red Seal film, title "Why Talking Too Much Quietly Ruins Your Life", thumbnail STAY QUIET (lead asked at 15:51 and 15:55).
3. Confirm the OrangeSeal and YellowSeal channel links.
4. Decide whether the 64-picture second cut-out wave continues, given your "no more image generation". The wave was launched at 20:51 (worker 20:52).
5. Decide whether the Magritte "Lovers" tile goes into the published pack.
6. Decide Pinterest picture rights for the pizza thumbnails.
7. Blackout tail: approve a re-encode, or accept the grey tail.
8. Watch one batch 2 film in full. No outside viewer has.
9. Google balance: no top-up or spend decision on record. Voice cap $41.44 of $45.
10. Formula migration: go-ahead to move run folders and change database ids.
11. Restart the live server, if the newest code is needed.
12. Five failing main tests: move SKILL detail to references, or raise the threshold (lead decision).
13. Y-12 pull from the live pack, or keep (lead asks, 19:26).

## Counted by code

- Pull requests: 0 open, 60 merged, 0 closed
- Paid calls in the test ledger: 14659, $42.7546 in all {deepseek: 11.1549, openrouter: 12.368, google: 11.7224, inworld: 7.0847, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7340 ok, 23 refused or failed, last ok 11 Dec 23:50 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 1461 ok, 6 refused or failed, last ok 12 Dec 16:39 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 45,945 lines in 10 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 3
- Logged attempts: 595 kept, 77 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [4, 8, 16]
- The live agent page did not answer, so running agents are unknown

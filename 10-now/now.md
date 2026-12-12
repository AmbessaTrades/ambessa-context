# Juju now

As of 18:11 EAT, Sat 12 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 18:11 EAT, Sat 12 Dec 2026. Last sheet: 16:10 EAT, same day.

- **Main has 60 merged PRs, 0 open, 0 closed.** The count now matches the PR list. PRs 177 to 184 merged since 16:10. Every merged PR shows checks FAILURE and SKIPPED. Cause not on record. PR 177 has no title in the list.
- **V140 branches are now on main** as PRs 179 to 184: live model list, layered prompts, pick-a-video packaging, launch UI, launch backend, tour and tips. Commit 9122d00a says VERSION 1.4.0 on main.
- **Not on main:** commit b11b0ec3 (FD5 glue: packaging route, thumbnail cache busting, bend and refresh). It is local and not pushed.
- **New: batch 2 film benchmark.** Three films (RedSeal, OrangeSeal, YellowSeal) are in Juju's chapter swarm. Scripts passed the gate. Voice is done. At 18:04 the lead reports Red in the chapter pods, with Yellow and Orange still rerunning harvests. Nothing is stitched or rendered.
- **New: thumbnail rebuild by worker.** 12 test cut-outs done. 78 more running across nine workers at 18:07. 11 of 90 cut at 18:02.
- **Mac load** 9, 8, 7 at 18:11. It was 10, 7, 8 at 16:10.
- **Agent transcripts written in the last 10 minutes:** 0 at 18:11. It was 3 at 16:10.
- **Unchanged:** finish check (1 of 23), film run counts.

## What worked and what failed

**Worked** (judge named):
- Live OpenRouter and DeepSeek model list (TEHUTI, 15:49): 378 chat models read in 0.55 s. 65 tests, 3 planted faults caught. Merged as PR 179. The DeepSeek list was tested with a mock only.
- Layered prompts (TEHUTI, 15:54): supervisor bundle 3329 B against a 3330 cap, down from 5893. Merged as PR 180.
- Launch backend (TEHUTI, 17:32): 367 tests pass over 14 files. Polish bench 97.5. Zero paid calls. Merged as PR 183.
- Welcome tour (TEHUTI, 17:57): 7 of 7 stops in view at 1440 and 390 wide on a private copy, 0 px overflow. Merged as PR 184.
- Five old test pins: commit a82a33e5 (17:42) says they now match the new behaviour.

**Failed or open:**
- Five tests fail on clean main 8011d75d (TEHUTI, 14:28): bench_master 30 s limit, and four P5 size and word checks. Not reported fixed.
- Audit score 94, below the bar of 95 (TEHUTI, 15:54). Still red on main as last reported.
- Lead's thumbnail batch of three was rejected at 15:50. The worker is now rebuilding the whole set.
- Worker (18:07): test tiles held after code placement. Worker's own judgement: 7 of 10 at Ambi's approved level. "you lost." and THERE'S MORE need a new cut. The Creation of Adam tile shows nudity. All go to a fix round.
- Batch 2 harvests: the picture cache kept returning pictures other slots already used. Patch tool fixed one slot (lead, 18:04).
- Chat seal regex forces RedSeal on any channel (MUNGURA, 10:24). Not on record as fixed.
- Formula masters 131, 133, 142: 0 step rows, 0 approvals (MUNGURA, 10:24). Not on record as fixed.
- Red and orange Formula masters fail the direct_v2 gate on a leftover Dossier card (TEHUTI, 11:36). Not on record as fixed.
- YouTube public feed returned 503 three times (MUNGURA, 10:50).

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line: "What kind of slop is that?" Dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation". The worker's 90 cut-outs use Nano Banana. No record that Ambi allowed it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. DONE: strip-japan, 60 s, 0.008751 US.
- Batch 2 (lead 16:19; TEHUTI 16:59 and 18:04): title packs locked as RED "Worst Enemy… Alone", ORANGE "Size You Up…", YELLOW "Never Seen Your Own Face". Scripts 3,291 to 3,350 words, 140 to 143 shots, gate craft 100. Voice done: Red 20:35, Yellow 20:44, Orange 20:47. Cold harvest took 62 to 72 minutes per film. Red is in pods. No stitch, render, or still check yet.
- Earlier pizza masters (lead, 00:21, 12 Dec): RedSeal, OrangeSeal, YellowSeal. Motion check: RedSeal pass; OrangeSeal and YellowSeal one flag each. No outside viewer has watched a full master.
- Known flaws (lead): blackout tails not pure black; slight overlaps; chapter headers drift; YellowSeal parade shows one figure twice.
- Pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker, 01:08).
- Formula id migration not done (worker, 23:01 on 11 Dec).

## Web app and rooms

- On main: PRs 158 to 184. Numbers board, Edit box, breakouts, Colab pill, and the 1-tap cover switch are merged. Not re-tested here.
- **Packaging route, not reconciled:** PR 175 says it is on main. TEHUTI (14:28) says it was added in unpushed b11b0ec3. TEHUTI (17:07) says the route ignores chosen_slot, so covers trade places as bytes.
- Bend and refresh contracts: fixed on b11b0ec3, not on main.
- Model routes: TEHUTI (17:07) said agent PATCH refuses non-catalog models and the catalog ignores include_legacy. Not stated fixed. Live model route built per 17:32. resolve_active_llm still swaps DeepSeek ids (15:49). Neon setting sends an id not on the live list.
- Tour: 7 stops. Settings button still says "Open 4-Step Setup" (the card has 2 steps). Settings header says "Formula 1.3" (TEHUTI, 17:57). Users who finished the old tour see the new one only through Replay Welcome Tour.
- Demo comments hidden in Approvals. Live rows stay until someone runs `--clean-demo-comments`.
- Still open: Ideas Seal title list empty on a worktree copy only; YouTube link mocked; Settings Account theme wrote the shared profile (02:14).
- Whether the live server runs the newest merged code is not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Android emulator (lead, 24 Nov): 19 checks passed, 3 failed, then paused.
- Phone List edit path proven in a scratch walk at 390 wide (TEHUTI, 13:57): the row menu's "Edit title & thumbnail" opens the sheet.
- Cross-city link: three devices paired live (11 Dec 19:22). A quick link changes on restart.
- No Mac app build shipped.
- Version: main VERSION 1.4.0 per commit 9122d00a and PR 183. Some screens still show 1.3.x (TEHUTI, 17:57).
- Main tree dirty per MUNGURA (12:18): style-sampling SKILL.md, runs/decision.tsv, runs/meter/cap.json, runs/meter/ledger.jsonl.

## Agents running now

- The live agent page did not answer at 18:11. Running agents are unknown.
- Last messages: lead 18:04 (Red re-locking voice before pods; Yellow 148 of 159; Orange 121 of 157). Worker 18:07 (78 cut-outs running). TEHUTI 18:04 (Red in pods).
- Transcripts in the last 10 minutes: 0. This does not prove nothing runs.

## Money spent on services

Total $42.7546 over 14,659 calls. It was $41.4358 over 14,250 at 16:10.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $7.0847, 1,461 ok, 6 failed. Last ok 12 Dec 16:39. Up $1.32 from batch 2 voice (lead: $2.00 batch limit).
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap: $41.44 of $45 on the last sheet. The cap file was raised from $40 to $45 with no recorded reason (lead, 16:12).
- Nano Banana: plan route, no API key, billing unknown. Not in the ledger, so its spend is not counted.

## Broken, blocked or open

- Four pilot preview files overwritten at 01:09 by a test click. Not recovered.
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Five main tests fail (above). Audit score 94 below 95.
- Packaging route conflict (above). Packaging reply carries the film folder inside its video field (TEHUTI, 17:32).
- No approved flag on any Seal on disk, so all read False (TEHUTI, 17:32).
- Plate-echo rule relaxed for digit plates: a threshold change for the lead to decide (17:32). A saved medium effort is re-tiered once.
- Craft cards: no live caller passes them yet (15:54). Live model picker built against routes not yet walked in a browser (17:07).
- FD5 glue b11b0ec3: unpushed; zero failures not proven.
- Batch 2: Yellow and Orange harvests still rerunning. Pods, stitch, still checks, renders, and Orange fact checks not done.
- Worker: "no more image generation" conflicts with the Nano Banana cut-outs (above).
- Worker: Magritte "Lovers" is held out of the published pack. Yellow tiles also use works still in copyright.
- RedSeal quotes: 5 of 6 do not match the named book edition (lead, 00:21).
- Blackout tails: encoder rounds the last second up. Fixing means re-encoding.
- Pinterest picture rights proven only for one painting.
- Title generator ignores the idea it is given. Craft check module missing from this checkout (lead, 00:21).

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go. The lead notes its scripts were hand-written by an agent.
2. Post the Red Seal film, title "Why Talking Too Much Quietly Ruins Your Life", thumbnail STAY QUIET (lead asked at 15:51 and 15:55).
3. Confirm the OrangeSeal and YellowSeal channel links.
4. Decide whether the 90 cut-outs continue, given your "no more image generation".
5. Decide whether the Magritte "Lovers" tile goes into the published pack.
6. Decide Pinterest picture rights for the pizza thumbnails.
7. Yellow parade: keep or replace the repeated figure.
8. Blackout tail: approve a re-encode, or accept the grey tail.
9. Watch one pizza master in full. No outside viewer has.
10. Google balance: no top-up or spend decision on record. Voice cap $41.44 of $45.
11. Formula migration: go-ahead to move run folders and change database ids.
12. Restart the live server, if the newest code is needed.
13. Break-even formula (month cost per day): Ambi decides, per MUNGURA.
14. FD5 glue b11b0ec3: push and PR decision not on record.
15. Five failing main tests: move SKILL detail to references, or raise the threshold (lead decision).

## Counted by code

- Pull requests: 0 open, 60 merged, 0 closed
- Paid calls in the test ledger: 14659, $42.7546 in all {deepseek: 11.1549, openrouter: 12.368, google: 11.7224, inworld: 7.0847, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7340 ok, 23 refused or failed, last ok 11 Dec 23:50 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 1461 ok, 6 refused or failed, last ok 12 Dec 16:39 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 45,945 lines in 10 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 595 kept, 77 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [9, 8, 7]
- The live agent page did not answer, so running agents are unknown

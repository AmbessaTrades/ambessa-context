# Juju now

As of 04:21 EAT, Sun 13 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 04:21 EAT, Sun 13 Dec 2026. Last sheet: 02:19 EAT, same day.

- **Main:** PRs 192 to 196 merged between 02:52 and 04:14 EAT. Total merged 60, open 0, closed 0. Head f661b3b6, was e02b8fb6. Not tested here. All merged PRs still show checks FAILURE and SKIPPED. Cause not on record.
- **PR 196:** the commit message says it closed four critic blockers (cross-seal privacy, stale disk brief, C2 slot fidelity, fail-loud validation). Claimed by the commit; not tested here.
- **Rust:** 46,131 lines in 10 crates (was 46,031).
- **Mac load:** 3, 3, 2 (was 3, 4, 7). Agent transcripts in the last 10 minutes: 0.
- **Unchanged:** spend ($42.7546, 14,659 calls), finish check (1 of 23), whole-film runs on disk (none), logged attempts (596 kept, 77 reverted, 52 inconclusive), live agent page (did not answer).
- **No newer lead message** than 01:56, and no newer worker message than 00:51.

## What worked and what failed

**Worked** (judged by whoever is named):
- Batch 2 films: three 20½-minute films at -14.2 LUFS, no picture reused across films (501 checked). Judged by the worker's own checks. No outside viewer has watched one.
- Round 7: the refused-ring tile passed both reviewers and the phone-size read (lead, 01:46). Not published.
- Cold read: 7 of 9 recut non-European tiles read at phone size (lead, 00:55).
- Coffin tile Y-26 "STILL AWAKE" passes both checks with its words whole (lead, 00:55). Held for Ambi.
- Wave 2: 60 of 64 cut-outs back (TEHUTI, 23:23). Not reviewed.

**Failed or open:**
- Five tiles failed the two-reviewer check on cut-out faults. The cut-out tool ate thin parts. Lead says fixed in the tool.
- The half-man, half-woman figure failed a third try. Both readers see a goddess.
- Y-20 "WHO'S IN THERE?": a reviewer found an explicit fault at full size. Only Ambi can clear it (lead, 01:56).
- Y-11: the rights page for its 1938 photo was never read.
- At 01:41 the lead swapped pictures on 19 rows. That moved one red tile (R-06) and six orange cut-outs aside. Not moved back.
- The image tool repaints or invents paint in about 4 in 10 cut-outs (TEHUTI, 19:24). Judged, not measured.
- Round 3 (TEHUTI, 20:28): R-14, O-17 and Y-15 failed. None went live.
- Batch 3 did not run. Label, caption and background faults sit in main code (worker, 00:51).
- Four pilot preview files were overwritten at 01:09 by a test click. Not recovered.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?" Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow, Orange. Fixed 22:09.
- 12 Dec: local-cutter batch rejected (per lead). Lead also reports a 00:56 message as "whatever tools"; text not on record.
- Midnight: Y-25 and Y-31 rejected (per lead).
- Undated, via lead: "no more image generation". Wave 2 ran on Nano Banana from 20:51. No record that Ambi allowed it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Batch 2 is registered in Juju Lite, waiting for Ambi's approval. Title-bar credits not rendered (last on record 22:09). Line-fit pass not on record.
- Red and Yellow each end with one frozen second inside the planned fade to black. Fixing means re-encoding.
- Timing: about 8 h 36 min from start to clean films (worker).
- Locked titles (TEHUTI, 16:20): RED "Worst Enemy… Alone"; ORANGE "Size You Up…"; YELLOW "Never Seen Your Own Face".
- Pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker).
- Formula id migration not done.
- PR 194 (03:25 EAT) adds a 3-film batch runner and a cut-flash scanner. Claimed by commit; not tested.

## Web app and rooms

- On main: PRs 158 to 196 merged. Not re-tested here.
- Juju Lite shelf: 15 live tiles (lead, 01:56). Harvester enforces a 50% European cap (PR 187).
- PR 196 wires thumbnail concept briefs into Ideas, Make Film, Link Video and Scriptwriter. Claimed by commit; not tested.
- Known gaps (TEHUTI, 17:57): no live catalog route; packaging ignores chosen_slot; Settings says "Open 4-Step Setup"; header says "Formula 1.3".
- Packaging reply puts the film folder inside its video field (TEHUTI, 17:32).
- Chat seal regex forces RedSeal on any channel (MUNGURA, 10:24).
- YouTube feed returned 503 three times (MUNGURA, 10:50).
- Whether the live server runs the newest code is not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Emulator run (lead, 24 Nov): 19 checks passed, 3 failed. Paused.
- No Mac app build shipped.
- Version: main VERSION is 1.4.0 (earlier report). PRs 193 to 195 commit messages say "Overlord 1.4.1". Which one ships is not on record. Some screens still show 1.3.x (TEHUTI, 17:57).
- Main tree dirty (MUNGURA, 12:18).

## Agents running now

- Live agent page did not answer. Running agents: unknown.
- Transcripts in the last 10 minutes: 0. Mac load 3, 3, 2.
- Lead: stopped all thumbnail work at 01:56. Fleet status not on record. Three image-agent processes with a local cutter were running at 01:49.
- Wave 2 (TEHUTI, 23:23): Red 23 of 23, Orange 20 of 21, Yellow 17 of 20. Not reviewed. Nothing published.
- Batch 2 workers: last message 00:51. Finished.

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged.
- DeepSeek $11.1549 (7,340 ok, 23 failed; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $7.0847 (1,461 ok, 6 failed; last ok 12 Dec 16:39 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Voice cap $41.44 of $45. Raised from $40 with no recorded reason (TEHUTI, 16:20).
- Nano Banana: plan route, no API key, billing unknown, outside the ledger. Wave 2 ran on it.

## Broken, blocked or open

- **Blocked:** the lead's T3 connection lost its sign-in (01:43). No newer report. The 19-picture cut-out order is built and not sent.
- **Yellow holds lost** in the fleet's newest yellow file: Y-20, Y-11, Y-25, Y-31 (lead, 01:56). Y-26 still pending.
- **Moved aside, not restored:** R-06 and six orange cut-outs.
- **Seals:** none approved (manifest ambi_approved false, TEHUTI, 19:24). Held: Y-05 Magritte (copyright), R-16, R-07 (nudity), R-24 (invented snake), R-29, R-08. Y-12 was live at 19:26 with a quarter of its figure painted past the scan's edge; status not on record.
- **Five main tests fail** on clean main (TEHUTI, 14:28). Audit score 94, below 95 (TEHUTI, 15:54).
- **Formula:** masters 131, 133, 142 have no step rows or approvals (MUNGURA, 10:24). Red and Orange fail the direct_v2 gate on a leftover Dossier card (TEHUTI, 11:36). Not on record as fixed.
- **RedSeal quotes:** 5 of 6 do not match the named edition (lead, earlier report).
- **Conflicts:** "no more image generation" against Nano Banana cut-outs; the 12 Dec local-cutter rejection against "whatever tools".

## Waiting on Ambi

1. Yes or no on Y-26 "STILL AWAKE" (lead, 00:55).
2. A word on Y-20 "WHO'S IN THERE?" (only Ambi can clear it).
3. Confirm the Y-25 and Y-31 rejections; the fleet's older review still says pass.
4. Y-11: open the rights page for the 1938 photo.
5. Reconnect T3: type /mcp in the lead's chat, pick t3-code.
6. Give the swarm coordinator the handoff line the lead posted at 01:56.
7. Choose the cutting method. Look at one tile beside an approved one before any batch goes live.
8. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
9. Approve or reject Red, Yellow and Orange in Juju Lite. Watch one in full.
10. Google balance and voice cap ($41.44 of $45): no decision on record.
11. Blackout tail: approve a re-encode, or accept the grey tail.
12. Magritte "Lovers" (Y-05): copyright decision for the pack.
13. Formula migration go-ahead, live server restart, and the five failing tests (lead decision).

## Counted by code

- Pull requests: 0 open, 60 merged, 0 closed
- Paid calls in the test ledger: 14659, $42.7546 in all {deepseek: 11.1549, openrouter: 12.368, google: 11.7224, inworld: 7.0847, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7340 ok, 23 refused or failed, last ok 11 Dec 23:50 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 1461 ok, 6 refused or failed, last ok 12 Dec 16:39 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 46,131 lines in 10 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: none
- Newest film runs: 
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 596 kept, 77 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [3, 3, 2]
- The live agent page did not answer, so running agents are unknown

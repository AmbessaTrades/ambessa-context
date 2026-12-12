# Juju now

As of 02:19 EAT, Sun 13 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 02:19 EAT, Sun 13 Dec 2026. Last sheet: 00:18 EAT, same day.

- **Main:** 60 merged, 0 open, 0 closed. The count did not change, but the PR list now names #187 to #191 as merged (00:39 to 01:57 EAT). Head is e02b8fb6, was d0651801. Not tested here. All merged PRs still show checks FAILURE and SKIPPED. Cause not on record.
- **Spend:** unchanged. 14,659 calls, $42.7546.
- **Mac load** now 3, 4, 7 (was 25, 40, 31). Agent transcripts in the last 10 minutes: 0 (was 17). Logged attempts unchanged: 596 kept, 77 reverted, 52 inconclusive.
- **Rust:** 46,031 lines in 10 crates (was 45,945).
- **Whole-film runs on disk:** none now (was 4 DONE, 4 FAILED, 24 HOLD). Cause not on record.
- **Corrected: live Seal count.** The lead reports 13 live at 00:55, then 15 at 01:00. At 01:56 the lead reports 15, last written 00:59. The 30 and 21 counts no longer stand.
- **Corrected: Orange fixes.** The last sheet had two open. The worker reports both done: the Hall of Mirrors picture replaced, and the Memling portrait head-cropped. Re-stitched and rendered (00:45 to 00:51).
- **Batch 2 films:** Red, Yellow and Orange re-rendered and registered at 00:45. Waiting for Ambi's approval.
- **Lead (01:43):** the T3 connection lost its sign-in. The image-worker launch was refused, and the retry was refused too.
- **Lead (01:56):** stopped all thumbnail work. Two agents had written into one folder for about 45 minutes, because the lead did not see Ambi's 00:56 message handing the thread to the Gemini fleet (lead's words).

## What worked and what failed

**Worked** (judged by whoever is named):
- Batch 2 films: each 20½ minutes, -14.2 LUFS, no picture used in more than one film (501 checked). Judged by the worker's own checks. No outside viewer has watched one. Voice cost $1.32 for all three.
- Round 7: the refused-ring tile passed both reviewers and the phone-size read (lead, 01:46). Not published.
- Cold read: 7 of 9 recut non-European tiles read at phone size (lead, 00:55). The cat tile: both readers said "this is about me".
- The coffin tile Y-26 "STILL AWAKE" passes both checks with its words whole (lead, 00:55). Held for Ambi.
- Publish tool now has a mix cap and a cold-read rule (lead, 00:09). Result not on record.

**Failed or open:**
- Five tiles failed the two-reviewer check on cut-out faults (lead, 00:55). Cause: the cut-out tool ate thin parts. Lead says fixed in the tool.
- The half-man, half-woman figure failed a third try (both readers see a goddess). The demon in the monk's robe is murky at phone size.
- Y-20 "WHO'S IN THERE?": a reviewer found an explicit fault at full size. Held. Only Ambi can clear it (lead, 01:56).
- Y-25 and Y-31: Ambi rejected both at midnight. The older review still says pass, so nothing stops them (lead).
- Y-11 "almost him.": the rights page for its 1938 photo was never read (lead).
- At 01:41 the lead swapped pictures on 19 rows. That moved one finished red tile (R-06) and six orange cut-outs aside. Not moved back.
- The image tool repaints or invents paint in about 4 in 10 cut-outs (TEHUTI, 19:24). Judged, not measured.
- Batch 3 did not run. The label, caption and background faults sit in main code (worker, 00:51).

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line: "What kind of slop is that?" Dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow, Orange. Fixed 22:09.
- 12 Dec: local-cutter batch rejected (per lead). The lead also reports Ambi's 00:56 message as "whatever tools". The text is not on record.
- Undated, via lead: "no more image generation". Wave 2 ran on Nano Banana from 20:51. No record that Ambi allowed it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Batch 2 is registered. Still open: title-bar credits not rendered (last on record 22:09). Line-fit pass not on record.
- Red and Yellow each end with one frozen second inside the planned fade to black. Same as Day 1. Fixing means re-encoding.
- Timing: 8 h 36 min from start to clean films, about Day 1's 8 hours (worker). The first finish at 4 h 07 min still had errors.
- Batch 2 titles locked (TEHUTI, 16:20): RED "Worst Enemy… Alone", ORANGE "Size You Up…", YELLOW "Never Seen Your Own Face".
- Pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker).
- Formula id migration not done.

## Web app and rooms

- On main: PRs 158 to 191 merged. Not re-tested here.
- Juju Lite shelf: 15 live tiles (lead, 01:56). Harvester enforces a 50% European cap (PR 187).
- Known gaps (TEHUTI, 17:57): no live catalog route; packaging ignores chosen_slot; Settings says "Open 4-Step Setup"; header says "Formula 1.3".
- The long-dash file-name fault is fixed on main (PR 186). Pack files now use plain hyphens.
- Whether the live server runs the newest code is not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Emulator run (lead, 24 Nov): 19 checks passed, 3 failed. Paused.
- Cross-city link: three devices paired live (11 Dec 19:22).
- No Mac app build shipped.
- Version: main VERSION 1.4.0. Some screens still show 1.3.x (TEHUTI, 17:57).
- Main tree dirty per MUNGURA (12:18).

## Agents running now

- The live agent page did not answer. Running agents: unknown.
- Transcripts in the last 10 minutes: 0. Mac load 3, 4, 7.
- Lead: stopped all thumbnail work at 01:56. Fleet status not on record. Three image-agent processes with a local cutter were running at 01:49.
- Wave 2 (TEHUTI, 23:23): 60 of 64 cut-outs back. Red 23 of 23, Orange 20 of 21, Yellow 17 of 20 at that time. Not reviewed. Nothing published.
- Batch 2 workers: last message 00:51. Finished.

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged.
- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov 18:45.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35. Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld: $7.0847, 1,461 ok, 6 failed. Last ok 12 Dec 16:39.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov 11:24.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap $41.44 of $45. Raised from $40 with no recorded reason (TEHUTI, 16:20).
- Nano Banana: plan route, no API key, billing unknown. Outside the ledger. Wave 2 ran on it from 20:51.

## Broken, blocked or open

- **Blocked:** the lead's T3 connection lost sign-in (01:43). The 19-picture cut-out order is built and not sent.
- **Yellow holds lost** in the fleet's newest yellow file: Y-20, Y-11, Y-25, Y-31 (lead, 01:56). Y-26 still pending.
- **Restored work:** R-06 and six orange cut-outs moved aside at 01:41. Not restored.
- **Seals:** no Seal has an approved flag. Manifest says ambi_approved false (TEHUTI, 19:24). Held: Y-05 Magritte (copyright), R-16, R-07 (nudity), R-24 (invented snake), R-29, R-08. Y-12 was live at 19:26 with about a quarter of its figure painted past the scan's edge. Status after the reset not on record.
- **Five main tests fail** on clean main 8011d75d (TEHUTI, 14:28). Audit score 94, below 95 (TEHUTI, 15:54).
- **Formula:** masters 131, 133, 142 have 0 step rows and 0 approvals (MUNGURA, 10:24). Red and Orange masters fail the direct_v2 gate on a leftover Dossier card (TEHUTI, 11:36). Neither is on record as fixed.
- **Other faults on record, none on record as fixed:** chat seal regex forces RedSeal on any channel (MUNGURA, 10:24); packaging reply carries the film folder inside its video field (TEHUTI, 17:32); RedSeal quotes: 5 of 6 do not match the named edition (lead, per last sheet); YouTube feed returned 503 three times (MUNGURA, 10:50).
- **Lost files:** four pilot preview files overwritten at 01:09 by a test click; bench video overwritten 15:08 on 11 Dec. Neither recovered.
- **Conflicts:** "no more image generation" against the Nano Banana cut-outs; "Why Talking Too Much Quietly Ruins Your Life" (last sheet) against the locked Red title "Worst Enemy… Alone" (TEHUTI, 16:20); a 12 Dec local-cutter rejection against "whatever tools" (00:56, via lead).

## Waiting on Ambi

1. Yes or no on Y-26 "STILL AWAKE" (lead, 00:55).
2. A word on Y-20 "WHO'S IN THERE?" (only Ambi can clear it).
3. Reconnect the T3 connection: type /mcp in the lead's chat, pick t3-code.
4. Give the swarm coordinator the handoff line the lead named (01:56).
5. Choose the cutting method: the fleet uses a local cutter. Look at one tile beside an approved one before any batch goes live.
6. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
7. Approve or reject Red, Yellow and Orange in Juju Lite. Watch one in full. No outside viewer has.
8. Google balance and voice cap ($41.44 of $45): no decision on record.
9. Blackout tail: approve a re-encode, or accept the grey tail.
10. Magritte "Lovers" (Y-05): copyright decision for the published pack.
11. Formula migration go-ahead; restart the live server if the newest code is needed; five failing tests (lead decision).

## Counted by code

- Pull requests: 0 open, 60 merged, 0 closed
- Paid calls in the test ledger: 14659, $42.7546 in all {deepseek: 11.1549, openrouter: 12.368, google: 11.7224, inworld: 7.0847, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7340 ok, 23 refused or failed, last ok 11 Dec 23:50 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 1461 ok, 6 refused or failed, last ok 12 Dec 16:39 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 46,031 lines in 10 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: none
- Newest film runs: 
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 596 kept, 77 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [3, 4, 7]
- The live agent page did not answer, so running agents are unknown

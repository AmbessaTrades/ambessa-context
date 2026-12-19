# Juju now

As of 18:10 EAT, Sat 19 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 18:10 EAT, Sat 19 Dec 2026. Last sheet: 16:08 EAT, Sat 19 Dec. No new messages, worker reports or day-log entries since then.

- **Main head** is still 37d5523f (19 Dec 15:48). No new commits.
- **Pull requests:** 0 open, 58 merged, 2 closed (238 and 239). The merge count now matches the PR list: 60 PRs from 217 to 276, minus the 2 closed. The mismatch in the last sheet is resolved.
- **Checks:** every PR in the list still shows FAILURE and SKIPPED. No merged PR has a passing check on record.
- **Mac load (1, 5, 15 min):** 2, 2, 2 (was 7, 6, 5). Agent transcripts written in the last 10 minutes: 0.
- **Unchanged:** Rust 53,993 lines in 11 crates; finish check 1 of 23; whole-film runs on disk: none; rooms drawn: 0; APK built: 1; skills 60; decisions recorded: 0; logged attempts 628 kept, 77 reverted, 55 inconclusive; paid ledger $50.9953 over 15,413 calls.
- **Yellow film:** no render on disk. The 24:08 render the worker reported at 03:59 is not confirmed. The build name (W4 by the lead, W5 by the worker) and the beat count (133 by the lead, 153 by the worker) are still not reconciled.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked (reported)**
- Yellow film, worker: both automatic checks pass before and after the render. 0 black flashes, 0 frozen moments. The first 35 s show 8 bright Japanese prints. Every window and book-page switch is a hard cut.
- Cutouts, worker, by eye on all 48 grid frames: each is a real portrait of a pre-1929 person the narration names.
- Overseer, judged by the lead: 54 new crops, 46 kept, 8 rejected. The Zhuangzi waterfall painting is out, because its rights cannot be proven. The Carus Laozi plate stays at 58 s. The Acts 3 to 4 re-crop is done.
- Juju Lite 1.4.3 PRs carry fix titles. Judged by titles only; not tested here.

**Failed or open**
- Yellow is not ready to upload (worker, 02:50). The worker flags C1 for nudity. C1 to C3 show art that does not appear in the film. 15 French national library (BnF) pictures are licensed for non-commercial use only, on a channel that earns ads. Not fixed on record.
- French page: the highlight starts about 6 s before the quote is spoken. Fixing it needs a compiler change (worker).
- The narration still sounds synthetic to the listening check, Earshot (worker).
- Voice was sped up 4% for chapters 1 to 6 before the Yellow render, so it is not untouched (worker).
- About 165 tile rejections (lead, earlier): mostly modern photographs shown as old art, plus watermarks and text banners. No re-sourcing on record.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. Whole-film runs on disk: none.
- The Acts 1 to 2 swapper was still running at 04:12, the last lead report on record. Nothing later.
- Two New York postcards from 1941 and 1944 (Newberry Library) cover the Goddard lines in chapter 7. The worker says each item's rights allow commercial use. There is no portrait of Goddard.
- Rulings made by the worker and lead, not Ambi: no Goddard portrait; the Fludd scene is his own engraved picture, with no cutout; a sunburst plate replaces the spectrum plate.
- Design-system libraries on disk: brand, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, and several work-* folders.

## Web app and rooms

- Rooms drawn: 0.
- Ambi's decision (13 Dec, via TEHUTI): the fleet learns what each screen is for before any redesign.
- Juju Lite 1.4.3 changes, judged by titles only, not tested in a browser here:
  - a studio node that works while the Mac is closed (PR 273, 17 Dec);
  - a permanent private tunnel (PR 272) and a relay that keeps the studio address fixed (PRs 269, 270);
  - a fix for a file leak that took the studio offline (PR 271);
  - a YouTube Guide with 27 screenshots and 6 walkthrough GIFs (PR 274, 18 Dec);
  - a scroll-reset fix (PR 275);
  - verified 8 MB chunked MP4 downloads with a byte-count guard (PR 276, 19 Dec).

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- Mac: Juju Lite as an always-on LaunchAgent (PR 261, 15 Dec). One-click Windows and Mac launchers (commit 0230df15, 16 Dec). Zero-zip Windows setup (PR 264, 16 Dec). Studio Direct Vault MP4 download and Upload Kit (PR 263, 16 Dec). All by title only.
- No Mac app build on record.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Agent transcripts written in the last 10 minutes: 0. Mac load is 2, 2, 2.
- Worker: reported the Yellow render done at 03:59. Sample grids and the post-render gate were next. Neither is on disk.
- Lead: waiting on the Acts 1 to 2 swapper (04:12). Then one overseer pass, a final build and a render. None is on disk. No later report.

## Money spent on services

Total $50.9953 over 15,413 calls. Unchanged.

- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok; last ok 9 Dec 10:35 EAT; balance −CA$4.67, read 9 Dec).
- Inworld $14.7437 (2,191 ok; last ok 15 Dec 20:32 EAT).
- WaveSpeed $0.288 (6 ok; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- No pause status on record.

## Broken, blocked or open

- Every PR shows checks FAILURE and SKIPPED. Cause not confirmed.
- Yellow: not ready to upload (C1 nudity flag, C1 to C3 thumbnails, 15 BnF pictures). Render not confirmed on disk. Build named W4 by the lead and W5 by the worker.
- Beat count: 133 (lead) against 153 (worker, 16 Dec). Not reconciled.
- Voice: the code still defaults Orange and Yellow to Fish Drama 3 in three places. Ambi's 15 Dec order (all seals on abv_v9) is not carried out in the code.
- Not tested: main head 37d5523f and the PRs after 261. No check on record passes.
- Running agents: unknown, because the live agent page did not answer.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker says it cannot upload until the thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: the worker flags C1 for nudity, and C1 to C3 show art not in the film. Remake or retire.
3. The 15 BnF pictures: clear the licence, or swap them out.
4. Ambi's 15 Dec order (all seals on abv_v9): not carried out in the code.

## Counted by code

- Pull requests: 0 open, 58 merged, 2 closed
- Paid calls in the test ledger: 15413, $50.9953 in all {deepseek: 11.1549, openrouter: 12.368, google: 11.7224, inworld: 14.7437, unsettled: 0.7183, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7340 ok, 23 refused or failed, last ok 11 Dec 23:50 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 2191 ok, 15 refused or failed, last ok 15 Dec 20:32 EAT; unsettled 0 ok, 24 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 53,993 lines in 11 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: none
- Newest film runs: 
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 628 kept, 77 reverted, 55 inconclusive
- Mac load (1, 5, 15 min): [2, 2, 2]
- The live agent page did not answer, so running agents are unknown

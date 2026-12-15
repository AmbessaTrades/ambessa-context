# Juju now

As of 02:37 EAT, Wed 16 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 02:37 EAT, Wed 16 Dec 2026. Last sheet: 00:35 EAT, same day.

- **Yellow rebuild, render:** the worker reported a render started at 02:07 and about 7 of 135 beats done at 02:09. **Corrected at 02:26: the film is not rendered yet.** The chapter 3 and 4 planner was still filling 19 empty beats.
- **Picture pool:** 254 pictures (worker, 02:25). The Wikimedia block reported at 23:49 is **corrected**: Commons images are reachable again (worker, 01:32).
- **Beat count:** the worker reports 153 beats cast (01:31). The lead reports 133 beats (01:32). Not reconciled.
- **Pre-render gate:** green, all faults 0 (worker, 02:05). Final audio mix at -14.4 LUFS and -1.9 dBTP (worker, 02:07). Reported only.
- **Load (1, 5, 15 min):** 46, 32, 29. Last sheet: 22, 17, 20.
- **Agent transcripts written in last 10 min:** 3. Last sheet: 13.
- **Logged attempts:** 627 kept (last sheet 626), 77 reverted, 55 inconclusive.
- **Unchanged:** 0 PRs open, 58 merged, 2 closed. Spend $50.9953 over 15,413 calls. Main head 9391f42f (15 Dec 22:06). Finish check 1 of 23. Whole-film runs on disk: none. Rooms drawn: 0. APK built: 1. Rust: 53,530 lines in 10 crates. Skills: 60. Decisions recorded: 0. The worker reports `/reframe` as commit ee88b9bfee in the tubeloop repo. Not checked; main is still 9391f42f.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked**
- Yellow rebuild Phase 1: 153 beats with 0 faults, 12 quote pages, paid voice unchanged (correlation 0.9994), voice files hash-locked. Reported (worker, 23:49).
- Hermes quote typeset with an "after Mead" credit. Reported (worker, 23:55).
- Harvest: 117 full-screen and 101 window plates pass the image check (worker, 00:19). Reported only.
- Pre-render gate green (worker, 02:05). Reported only.
- `/reframe` writes its file and produces output. Not tested here. The lead reports 7 of 8 faults were system faults, not picture faults. Reported only.

**Not tested**
- 59217872, 9391f42f, ee88b9bfee: no check on record.
- PRs #248 to #261 and their commits: no passing check on record.
- 0276bdbc (reported): bans the Rubber Band phase vocoder. Not tested.

**Failed or open**
- Private backup blocked by the size guard. Not fixed.
- Code still defaults Orange and Yellow to Fish Drama 3 in three places. Ambi's 15 Dec order: all seals on abv_v9. Not fixed; not handed to the builder.
- About 165 tile rejections (lead): mostly modern photographs shown as old art, plus watermarks and text banners. No re-sourcing on record.
- Five tiles failed two reviewers on cut-out faults. Reported fixed; not verified.
- Thumbnails C1 to C3 are from an earlier batch and show art no longer in the film. The worker flagged C1's top-left figure as nude. Not edited.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none.
- Yellow rebuild, per the worker:
  - Eight cutouts of named people, each identified by the archive's title (00:06).
  - Goddard's 7 beats get pre-1929 New York pictures, no portrait. Captions say the picture does not show him (00:09).
  - Harvest complete (00:37). Pool was 228 approved, then 254 (02:25).
  - Chapter 3 and 4 planner fills 19 empty beats and fixes six cross-chapter rows (02:26).
  - Fludd: no landscape picture free of cooldown, so his scene is his own engraved memory theatre, full-screen, no cutout.
  - The spectrum plate in the opening has black bands the build rejects; a sunburst plate replaces it.
  - Opening pictures: 2 of 8 shots at 00:06. No later count on record.
  - Audio: 27 window clicks, voice sync checked, voice file untouched (02:07).
  - Left after the render: test build and checks, picture check by eye, 48 sample frames, upload pack. The worker estimates the render at 1 to 2 hours.
- Rulings made by the worker, not Ambi: no Goddard portrait; no lecture scene with another lecturer on a Tyndall line; resting-woman paintings kept off sleep lines and out of the opening; one Safavid painting dropped; Fludd and sunburst as above. All are in the rebuild's ruling file.
- 724 pictures held back from the unfinished films. No decision on record.
- Engine: batch crash; defects 19 to 30 logged. Attempt 2 stop unresolved.
- Batch-2 films carried a phase-vocoder warning. Rubber Band ban not tested.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, via TEHUTI): the fleet learns what each screen is for before any redesign. All 145 screens and 159 pop-up states looked at by eye.
- Still local, not pushed: U1 shell kit, U2 Chat, U3 Ideas (not committed), U4 and U5 Videos and Approvals, U6a privacy wall, Builders A and C.
- Stylesheet order: the design sheet loads after responsive on main. The design lint pins the old order. Not decided.
- Shortcuts still show "Behind the curtain" and "Feed".

## Mac app and APK

- One APK built. Nothing has run on a real phone.
- No Mac app build shipped. Which version ships is not on record.
- Always-on macOS LaunchAgent (#261, merged; reported by title). Not tested here.
- Rust: 53,530 lines in 10 crates. Design-system libraries on disk: 17 entries, unchanged.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- Worker: Phase 1 is done. Phase 2a lanes reported done by 00:37. The chapter 3 and 4 planner was running at 02:26. Not confirmed on disk.
- Mac load 46, 32, 29. Three transcripts in the last 10 minutes, all Claude work on this Mac. Cause of the load rise is not on record.

## Money spent on services

Total $50.9953 over 15,413 calls. Unchanged.

- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok; last ok 9 Dec 10:35 EAT; balance −CA$4.67, read 9 Dec).
- Inworld $14.7437 (2,191 ok; last ok 15 Dec 20:32 EAT).
- WaveSpeed $0.288 (6 ok; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- The worker says the pipeline pauses at $50 workspace and $25 channel. The ledger is over $50. Pause status not on record.

## Broken, blocked or open

- PR checks show FAILURE and SKIPPED on every PR. The GitHub account is at its limit, which skips checks. Cause not confirmed.
- Main tests: five failing, last run 13 Dec 14:28, not re-run. Audit 94, below 95.
- Private backup blocked by the size guard. The worker's fix is one exclude line in the private repo's project config. Not applied.
- Voice defaults conflict with the 15 Dec order.
- Live server restart and the 1.4.3 live build: reported only.
- Seven working-tree files modified, uncommitted (reported 12:18).
- T3 sign-in blocked. The 19-picture cut-out order is built, not sent.
- Yellow lost Y-20, Y-11, Y-25, Y-31; Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier). About 165 tiles rejected.
- Rebuild: render not started; 19 beats open in chapters 3 and 4; the Wikimedia block is gone.
- Conflicts: "no more image generation" against the Nano Banana cut-outs; no whole-film runs on disk against films said to be in Approvals; ledger over the $50 pause; Red or Yellow naming, and W4 (lead) against Y-143 (worker); 133 against 153 beats.

## Waiting on Ambi

1. "Send it": the lead asks to hand the voice fix to the builder before Orange launches. Confirm the 15 Dec order (all seals abv_v9).
2. "Fix backup": the worker asks to add one exclude line so private saves run. Not confirmed.
3. The Yellow rebuild's rulings (Goddard, Safavid, Tyndall line, resting women, Fludd, sunburst plate) have no Ambi check on record.
4. Thumbnail C1: flagged for nudity by the worker; C1 to C3 show art no longer in the film. Decide.
5. #238 and #239 closed unmerged: confirm or reopen. Which version ships: no decision on record.
6. Yellow's film in Approvals (none on disk): approve or reject. Say whether the Red and Orange dismissals stand.
7. Y-26 "STILL AWAKE": yes or no. Y-20 "WHO'S IN THERE?": flagged for nudity by a worker (13 Dec). Only Ambi can clear it.
8. Confirm the Y-25 and Y-31 rejections; the fleet's older review still says pass.
9. Y-11 rights page for the 1938 photo; Y-05 "Lovers" copyright decision.
10. Reconnect the T3 sign-in and choose the cutting method. Nano Banana wave 2: allowed, given "no more image generation"?
11. Google balance, voice cap, the $25 channel pause, ledger over $50: no decision on record.
12. Blackout tail: approve a re-encode, or accept the grey tail.
13. Formula migration, live server restart, five failing tests: lead decision.
14. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line. The 724 held-back pictures: no decision.
15. PRs #247 to #261 merged with failing or missing checks: no decision.
16. GitHub account limit that skips checks; pushing the local Wave 2 branches: no decision.
17. Stylesheet order: confirm; change the lint in the same PR if needed. Privacy wall: decide on the open items (details withheld).

## Counted by code

- Pull requests: 0 open, 58 merged, 2 closed
- Paid calls in the test ledger: 15413, $50.9953 in all {deepseek: 11.1549, openrouter: 12.368, google: 11.7224, inworld: 14.7437, unsettled: 0.7183, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7340 ok, 23 refused or failed, last ok 11 Dec 23:50 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 2191 ok, 15 refused or failed, last ok 15 Dec 20:32 EAT; unsettled 0 ok, 24 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 53,530 lines in 10 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: none
- Newest film runs: 
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 3
- Logged attempts: 627 kept, 77 reverted, 55 inconclusive
- Mac load (1, 5, 15 min): [46, 32, 29]
- The live agent page did not answer, so running agents are unknown

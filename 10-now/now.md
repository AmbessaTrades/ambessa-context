# Juju now

As of 00:35 EAT, Wed 16 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 00:35 EAT, Wed 16 Dec 2026. Last sheet: 22:34 EAT, Tue 15 Dec.

- **Main head:** still 9391f42f (22:06). No new commit on main. The worker reports `/reframe` as commit ee88b9bfee in the tubeloop repo. Not checked.
- **PRs:** unchanged. 0 open, 58 merged, 2 closed.
- **Spend:** unchanged at $50.9953 over 15,413 calls. Still over the $50 workspace pause. Whether the pause fired is not on record.
- **Correction:** the last sheet named the lead as the one who saved `/reframe`. The worker reports saving it (21:26 and 21:32), with the wording unchanged.
- **Load (1, 5, 15 min):** 22, 17, 20. Last sheet: 4, 4, 4.
- **Agent transcripts written in last 10 min:** 13. Last sheet: 14.
- **Rebuild:** the last sheet called it Batch-3 W4 and W5 on RedSeal. The worker's messages from 22:28 to 00:23 describe a Yellow Seal rebuild (Y-143). Phase 1 is reported done and Phase 2a is running. The two descriptions are not reconciled.
- **Unchanged:** finish check 1 of 23; no whole-film run on disk; 0 rooms drawn; 1 APK; 53,530 lines of Rust in 10 crates; 60 skills; 626 kept, 77 reverted, 55 inconclusive attempts.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked**
- `/reframe` produces output. The worker checked only that the file was written and the output made. Not tested here.
- The lead reports that 7 of 8 of 15 Dec faults were system faults, not picture faults. Reported only.
- The worker reports Phase 1 done (23:49): 153 beats with 0 faults, 12 quote pages, audio at -14.3 LUFS, paid voice unchanged (correlation 0.9994), voice files hash-locked. Reported only.
- The worker reports 117 full-screen and 101 window plates pass its image check (00:19). Reported only.

**Not tested**
- 59217872, 9391f42f, ee88b9bfee: no check on record.
- PRs #248 to #261 and their commits: no passing check on record.
- 0276bdbc (reported): bans the Rubber Band phase vocoder. Not tested.

**Failed or open**
- Private backup blocked by the size guard. Not fixed.
- Wikimedia blocked image downloads for everyone on this connection (worker, 23:49). Picture pool at about 75% of target.
- Code still sets Orange and Yellow to Fish Drama 3 in three places. Ambi's 15 Dec order: all seals on abv_v9. Not fixed; not handed to the builder.
- About 165 tile rejections (lead): mostly modern photographs shown as old art, plus watermarks and text banners. No re-sourcing on record.
- Five tiles failed two reviewers on cut-out faults. Reported fixed; not verified.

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
- Yellow Seal rebuild, per the worker:
  - Hermes quote typeset with an "after Mead" credit (23:55).
  - 8 cutouts of named people, each identified by the archive's title (00:06).
  - Goddard's 7 beats get pre-1929 New York pictures, no portrait. Captions say the picture does not show him (00:09).
  - 12 new plates for chapters 4 and 5 (00:19).
  - Still pending at 00:23: Flammarion and spectrum plates (a4); acoustic window stacks (a9, at stack 12).
  - The opening has pictures for 2 of 8 shots (00:06).
  - Not started: panel directors, compile, sync gate, still check, render.
- Rulings made by the worker, not Ambi: no Goddard portrait; no lecture scene with another lecturer on a Tyndall line; resting-woman paintings kept off sleep lines and out of the opening; one Safavid painting dropped.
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
- Always-on macOS LaunchAgent (#261, reported by title). Not tested here.
- Rust: 53,530 lines in 10 crates. Design-system libraries on disk: 17 entries, unchanged.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- Worker reports 12 Phase-1 agents at high effort. Its 22:33 message said medium; its 22:34 message said high, so high is taken as newer. Phase 1 is done.
- Phase 2a: six lanes. At 00:23 the worker reports two still running: a4 (Flammarion and spectrum) and a9 (acoustic window stacks). Not confirmed on disk.
- Mac load 22, 17, 20. Transcripts in the last 10 minutes: 13, all Claude work on this Mac. The cause of the load rise is not on record.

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
- Rebuild: opening short of pictures; picture pool about 75% of target; Wikimedia blocked.
- Conflicts: "no more image generation" against the Nano Banana cut-outs; no whole-film runs on disk against films said to be in Approvals; ledger over the $50 pause; Red or Yellow naming for the rebuild.

## Waiting on Ambi

1. "Send it": the lead asks to hand the voice fix to the builder before Orange launches. Confirm the 15 Dec order (all seals abv_v9).
2. "Fix backup": the worker asks to add one exclude line so private saves run. Not confirmed.
3. The Yellow rebuild's rulings (Goddard, Safavid, Tyndall line, resting women) have no Ambi check on record.
4. #238 and #239 closed unmerged: confirm or reopen. Which version ships: no decision on record.
5. Yellow's film in Approvals (none on disk): approve or reject. Say whether the Red and Orange dismissals stand.
6. Y-26 "STILL AWAKE": yes or no. Y-20 "WHO'S IN THERE?": flagged for nudity by a worker (13 Dec). Only Ambi can clear it.
7. Confirm the Y-25 and Y-31 rejections; the fleet's older review still says pass.
8. Y-11 rights page for the 1938 photo; Y-05 "Lovers" copyright decision.
9. Reconnect the T3 sign-in and choose the cutting method. Nano Banana wave 2: allowed, given "no more image generation"?
10. Google balance, voice cap, the $25 channel pause, ledger over $50: no decision on record.
11. Blackout tail: approve a re-encode, or accept the grey tail.
12. Formula migration, live server restart, five failing tests: lead decision.
13. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
14. PRs #247 to #261 and commits through 9391f42f merged with failing or missing checks: no decision.
15. GitHub account limit that skips checks; pushing the local Wave 2 branches: no decision.
16. Stylesheet order: confirm; change the lint in the same PR if needed.
17. Privacy wall: decide on the open items (details withheld).

## Counted by code

- Pull requests: 0 open, 58 merged, 2 closed
- Paid calls in the test ledger: 15413, $50.9953 in all {deepseek: 11.1549, openrouter: 12.368, google: 11.7224, inworld: 14.7437, unsettled: 0.7183, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7340 ok, 23 refused or failed, last ok 11 Dec 23:50 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 2191 ok, 15 refused or failed, last ok 15 Dec 20:32 EAT; unsettled 0 ok, 24 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 53,530 lines in 10 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: none
- Newest film runs: 
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 13
- Logged attempts: 626 kept, 77 reverted, 55 inconclusive
- Mac load (1, 5, 15 min): [22, 17, 20]
- The live agent page did not answer, so running agents are unknown

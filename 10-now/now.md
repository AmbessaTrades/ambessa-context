# Juju now

As of 14:51 EAT, Mon 14 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 14:51 EAT, Mon 14 Dec 2026. Last sheet: 12:50 EAT, same day.

- Main head is now 9ac1bcf6 (13:35), per the commit list. The last sheet had c601aa0d.
- PR #248 (shared cross-seal Image Cooldown Ledger) and PR #249 (Dual-Lane Pinterest/Wellcome, 80% Turbo Cinema Conveyor) show merged on the PR list at 10:35 and 10:44. The last sheet did not name them. #249 is missing from the commit list. Not reconciled.
- PR #247 merge time now has three values: 08:44 (PR list), 11:44 (commit list), 12:22 (MUNGURA). Not reconciled.
- PR count unchanged: 0 open, 58 merged, 2 closed.
- Mac load at 14:51: 2, 4, 4 (was 3, 9, 12).
- Unchanged: spend, logged attempts, finish check, film count.
- No new message or worker report. Newest day-log entry: MUNGURA, 12:22.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked (reported)**
- PR #247: QA 39 of 39, pytest 76 of 76 (MUNGURA, 12:22). Read from a receipt, not re-run.
- PRs #248 and #249: titles only. Checks FAILURE and SKIPPED. Not tested.
- Privacy wall at 9f48b238: 42 of 42 privacy tests (TEHUTI, 07:06). Not in the main commit list.
- Videos and Approvals: 55 targeted tests pass; 0 console errors on 6 screens (TEHUTI, 07:27).

**Failed or open**
- Privacy wall: 39 client errors against 36 at base. Unexplained. TEHUTI still calls it complete. Its id-route sweep covered 31 of 36 templates (correction, 06:58).
- Two write routes unfixed. One security item open. Details withheld.
- Attempt 2 stopped before render with 0 masters (lead, 06:50, 13 Dec).
- Lead's tile rejections (about 165): mostly modern photographs shown as old art, plus watermarks and text banners.
- Five tiles failed two reviewers on cut-out faults. Said fixed; not verified.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- 12 Dec, via lead: local-cutter batch rejected; Y-25 and Y-31 rejected at midnight.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. The lead reported three 20½-minute films in Approvals (06:50, 13 Dec). None are on disk.
- Red and Orange dismissed (MUNGURA, 11:45, 13 Dec), no reason on record. Yellow pending.
- Attempt 1 took 8 h 36 min for three films. Attempt 2 ran 2 h 03 min and made 0 masters.
- Batch 2: title-bar credits not rendered; Red and Yellow end on one frozen second. Fixing means re-encoding.
- 724 pictures held back from the unfinished films. No decision on record.
- Main claims the Seals 1.4.3 engine, the calm Cold Open with 100% vision gate (PR #246) and the Turbo Conveyor (PR #249). Claimed by titles; not tested on a film.
- Logged attempts: 626 kept, 77 reverted, 55 inconclusive. Rust: 52,346 lines in 10 crates. Skills: 60. Decisions: 0.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign. All 145 screens and 159 pop-up states were looked at by eye; errors went to units (02:36).
- Wave 2: U6b reached main through #241 (07:51). Main commits from 07:36 to 07:48 touch Channels, Ideas and stylesheet order. Claimed by titles.
- Still local, not pushed: U1 shell kit, U2 Chat, U3 Ideas (not committed), U4/U5 Videos and Approvals, U6a privacy wall, Builders A and C. Whether any is on main: not on record.
- Stylesheet order: daf130d9 loads the design sheet after responsive. The design lint pins the old order (TEHUTI, 07:30). Not decided.
- Shortcuts still show "Behind the curtain" and "Feed". Juju Lite shelf: 15 tiles live; the harvester enforces a 50% European cap (PR 187).
- Watch-row probe: written, not run. Whether the live server runs the newest code: not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone.
- PR 217 (one-scan pairing) merged 13 Dec. Claimed by title; not tested.
- No Mac app build shipped. PR 233 claims one version source reading 1.4.3. PR 239 was closed unmerged. Which version ships is not on record.

## Agents running now

- The agent page did not answer at 14:51. Running agents are unknown. Agent transcripts written in the last 10 minutes: 0.
- MUNGURA: last entry 12:22, 14 Dec. TEHUTI: last report 07:31, 14 Dec (Builder C).
- Lead: newest message 06:18, 14 Dec.
- Worker: stopped thumbnail work 01:56, 13 Dec. T3 sign-in lost 01:43. Blocked.
- Gemini fleet took the thumbnail thread 00:56, 13 Dec. Status not on record.

## Money spent on services

Total $44.5136 over 15,079 calls. Unchanged since 12:50.
- DeepSeek $11.1549 (7,340 ok; last 11 Dec 23:50 EAT). OpenRouter $12.368 (5,574 ok; last 28 Nov 18:45 EAT). Google $11.7224 (170 ok; last 09 Dec 10:35 EAT; balance −CA$4.67, read 09 Dec). Inworld $8.8437 (1,881 ok; last 14 Dec 01:08 EAT).
- WaveSpeed $0.288 (6 ok). Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- Caps: the worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled with the ledger.

## Broken, blocked or open

- Every PR shows checks FAILURE and SKIPPED, #247 to #249 included. The GitHub account is at its limit, which skips checks. Cause not confirmed.
- #249 is merged on the PR list but absent from the main commit list.
- MUNGURA's local clone: c601aa0d with a dirty working tree (12:22). Not on record since.
- Blocked: the T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow lost Y-20, Y-11, Y-25, Y-31; Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- Engine: batch crash; defects 19 to 30 logged. Attempt 2 stop unresolved.
- Privacy wall: unexplained 39 against 36 errors; two write routes unfixed.
- Main tests: five failed on clean main (13 Dec, 14:28), not re-run. Audit 94, below 95.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- About 165 tiles rejected; no re-sourcing on record.
- Conflicts: "no more image generation" against the Nano Banana cut-outs; the local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. #238 and #239 closed unmerged: confirm or reopen.
2. Yellow's film in Approvals (none on disk): approve or reject. Say whether the Red and Orange dismissals stand.
3. Y-26 "STILL AWAKE": yes or no.
4. Y-20 "WHO'S IN THERE?": a worker flagged it for nudity (01:56, 13 Dec). Only Ambi can clear it.
5. Confirm the Y-25 and Y-31 rejections; the fleet's older review still says pass.
6. Y-11 rights page for the 1938 photo; Y-05 "Lovers" copyright decision.
7. Reconnect the T3 sign-in. Choose the cutting method; none approved.
8. Nano Banana wave 2: allowed, given "no more image generation"?
9. Google balance and voice cap: no decision on record.
10. Blackout tail: approve a re-encode, or accept the grey tail.
11. Formula migration, live server restart, five failing tests (lead decision).
12. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
13. Merging with failing checks on #247, #248, #249 and other recent PRs: no decision on record.
14. GitHub account limit that skips checks: no decision.
15. Pushing the local Wave 2 branches: no decision.
16. Stylesheet order (daf130d9 is on main): confirm; change the lint in the same PR if needed.
17. Privacy wall: fix or accept the two write routes and the open security item.
18. Which merge time for #247 is right: 08:44, 11:44 or 12:22.

## Counted by code

- Pull requests: 0 open, 58 merged, 2 closed
- Paid calls in the test ledger: 15079, $44.5136 in all {deepseek: 11.1549, openrouter: 12.368, google: 11.7224, inworld: 8.8437, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7340 ok, 23 refused or failed, last ok 11 Dec 23:50 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 1881 ok, 6 refused or failed, last ok 14 Dec 01:08 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 52,346 lines in 10 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: none
- Newest film runs: 
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 626 kept, 77 reverted, 55 inconclusive
- Mac load (1, 5, 15 min): [2, 4, 4]
- The live agent page did not answer, so running agents are unknown

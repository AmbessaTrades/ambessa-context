# Juju now

As of 08:46 EAT, Mon 14 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 08:46 EAT, Mon 14 Dec 2026. Last sheet: 06:39 EAT, same day.

- Pull requests: GitHub did not answer, so the count is unknown. The last sheet said 2 open, 58 merged. Main commits since then: #241 merged at 07:51 (design system, 50 keywords), and commits up to d37a10c9. The head at 06:39 was 1a391fc0, which is not in this list.
- Spend is unchanged: $44.5136 over 15,079 calls.
- Logged attempts: 626 kept, 77 reverted, 55 inconclusive (was 625 kept, 54 inconclusive).
- Mac load 24, 43, 35 (was 70, 50, 39).
- Finish check: 1 of 23 clauses true, so not done (was not read).
- Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer, so running agents are unknown.
- Privacy wall (U6a): final at 9f48b238, exit predicate TRUE (07:06). Two write routes still open: POST /api/channels and POST /api/reav/{id}/pilot. Not pushed.
- W2-U1 shell kit: committed locally on w2/U1-shell-kit (81d55cd0, 8bf73f58). Not pushed.
- W2-U2 Chat: committed locally on w2/U2-chat (2a2226f4). Not pushed. Reported 06:58.
- W2-U3 Ideas: reported as a gallery at 06:06. Later, a commit series on main (ea9d47c9 to d37a10c9, 07:22 to 07:51) carries Juju Lite work. Which of these is the Ideas gallery is not on record.
- Videos and Approvals redesign (W2-U4/U5): committed locally on w2/visual-videos-approvals (35065273, 6028efac). Not pushed. Reported 07:27.
- Visual shell and chat (Builder A): committed on w2/visual-shell-chat (cb412615, d4ff0023). Not pushed. Reported 07:30. Stylesheet load order left to Ambi.
- Numbers, Studio and Settings (Builder C): head 91baa8dc on w2/visual-numbers-studio-settings, not pushed. Reported 07:30.
- Correction, 06:58 (U6a): the id-route sweep covered 31 of 36 templates, not 36.

## What worked and what failed

Judged by whoever is named.

**Worked**
- Privacy wall at 9f48b238: TEHUTI reports 42 of 42 privacy tests pass, 8 new tests fail on base and pass after. Law lint 8 of 8. Not judged by Ambi.
- Shell kit: TEHUTI reports the rail badge and Activity read one waiting count, equal to Approvals on 2 channels. Exit predicate TRUE (05:00).
- Videos and Approvals: TEHUTI reports 55 targeted tests pass, and 6 screens on a scratch server show 0 console errors (07:27).
- Visual shell: TEHUTI reports 88 tests green and before/after screenshots viewed (07:30). Viewed by the builder, not Ambi.
- Older, still standing: Attempt 1 films stitched at readiness 100 (lead's own checks). Voice: 405 lines reused, $0.00 (lead). Control inventory: 1,407 controls (TEHUTI).

**Failed or open**
- Privacy wall UI walk: 39 client errors against 36 at base. The +3 is not explained (05:08). No later result on record.
- Two write routes unguarded: POST /api/channels (a creator can add a channel) and POST /api/reav/{id}/pilot (no viewer check). Listed, not fixed (07:06).
- Attempt 2 stopped before render with 0 masters (lead, 06:50, 13 Dec). Unresolved.
- Lead's tile rejections (06:06 to 06:18, undated, read as 14 Dec): about 165 tiles, most as modern photographs shown as historical art, plus watermarks and text banners. Lead's judgement, not Ambi's.
- Yellow's 35 picture flags (lead): loose matches, wrong work or era, one dark face.
- Five tiles failed two reviewers on cut-out faults. Said fixed; not verified.
- Two failing tests belong to other builders' Ideas and Chat files (TEHUTI, 07:27). Three neighbour chat tests fail at base too (TEHUTI, 07:27 and 07:30).

**Ambi's refusals** (his sense, not softened)
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed at 22:09. Not re-judged.
- 12 Dec, via lead: local-cutter batch rejected. Y-25 and Y-31 rejected at midnight.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. The lead reported three 20½-minute films in Approvals (06:50, 13 Dec). None are on disk. Red and Orange were dismissed (MUNGURA, 11:45, 13 Dec), no reason on record. Yellow is pending.
- Attempt 1 took 8 h 36 min for three films. Attempt 2 ran 2 h 03 min and made 0 masters. No frozen-frame, flash, loudness or black-frame result exists for it.
- Batch 2: title-bar credits not rendered. Red and Yellow end with one frozen second. Fixing means re-encoding.
- The three unfinished films hold 724 pictures back from future films. No decision on record.
- Main claims the Seals 1.4.3 engine (PR 237), the full-colour foundation and newer-pack priority (PR 240). Not tested on a film.
- Rust: 52,346 lines in 10 crates. Skills: 60. Decisions: 0.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign. The purpose atlas followed it. All 145 screens and 159 pop-up states were looked at by eye, and every error was given to a unit (02:36).
- Wave 2 status: U1 shell kit, U2 Chat, U3 Ideas, U4/U5 Videos and Approvals, U6a privacy wall, and Builder A and C visual passes are all committed locally, none pushed. U6b Numbers and Settings reached main through #241 at 07:51.
- Main head d37a10c9 (07:51). Batch 2 (review dialogs, admin screens) has no start on record.
- Shortcuts sheet still shows "Behind the curtain" and "Feed". That file is outside U1's scope.
- "Polish check" is banned. Renamed to "look check" and checked live (04:28).
- Watch-row probe (acceptance line 5): written, not run.
- Stylesheet order: design_system_2026.css still loads after responsive.css. The design lint pins that order (scripts/juju_ui_design_lint.py). Ambi to decide.
- Whether the live server runs the newest code is not on record.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- PR 217 (one-scan pairing) merged 13 Dec. Claimed by title; not tested.
- PR 229 merged with checks failing.
- No Mac app build shipped.
- Version unclear. PR 233 claims one source reading 1.4.3. Open PR 239 claims one version number again. Which ships is not on record.

## Agents running now

- The live agent page did not answer at 08:46. Running agents are unknown.
- TEHUTI: last reports 07:30 (Builder A and C). No later report. Status of U3 Ideas gallery not on record after 06:06.
- Privacy-wall walks: final photo walks reported done (06:58). No deep-walk result on record.
- Lead: newest message 06:18 (tile rejections). Attempt 2 stop reported 06:50 on 13 Dec.
- Worker: stopped thumbnail work 01:56 on 13 Dec. T3 sign-in lost 01:43. Blocked.
- Gemini fleet: took the thumbnail thread 00:56 on 13 Dec. Status not on record.
- MUNGURA: last entry 11:45 on 13 Dec, on approvals.

## Money spent on services

Total $44.5136 over 15,079 calls. Unchanged since 06:39.
- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $8.8437 (1,881 ok; last ok 14 Dec 01:08 EAT).
- WaveSpeed $0.288 (6 ok; last ok 25 Nov 11:24 EAT). Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.
- Caps: the worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled with the ledger.

## Broken, blocked or open

- Blocked: #238 and #239 cannot merge. Both have two clean reviews. GitHub checks are skipped because the account is at its limit. Cause not confirmed. GitHub did not answer at 08:46, so current PR state is unknown.
- Every PR listed shows checks FAILURE and SKIPPED (last sheet).
- Blocked: the worker's T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow holds lost: Y-20, Y-11, Y-25, Y-31. Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- Engine: batch crash and defects 19 to 30 logged. Attempt 2 stop unresolved.
- Privacy wall: 39 client errors against 36 at base. The +3 is unexplained. Two write routes unguarded (see above).
- Main tests: five failed on clean main (13 Dec, 14:28). Not re-run. Audit 94, below 95.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Picture pool: about 165 tiles rejected in the 06:06 to 06:18 window. No re-sourcing on record.
- Wave 2 commits are local and not pushed. No decision on record.
- Open conflicts: "no more image generation" against the Nano Banana cut-outs; the local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. #238 (privacy fix) and #239 (version): merge or refuse. Checks cannot run.
2. Yellow's film in Approvals: approve or reject. Say whether the Red and Orange dismissals stand.
3. Y-26 "STILL AWAKE": yes or no.
4. Y-20 "WHO'S IN THERE?": a worker flagged it for nudity (01:56, 13 Dec). Only Ambi can clear it.
5. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
6. Y-11: open the rights page for the 1938 photo. Y-05 "Lovers": copyright decision for the pack.
7. Reconnect the T3 sign-in, then pick t3-code.
8. Choose the cutting method. None approved.
9. Nano Banana wave 2: allowed, given "no more image generation"?
10. Google balance and voice cap: no decision on record.
11. Blackout tail: approve a re-encode, or accept the grey tail.
12. Formula migration, live server restart and the five failing tests (lead decision).
13. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
14. Merging with failing checks on every recent PR: no decision on record.
15. GitHub account limit that skips checks: no decision on record.
16. Pushing the local Wave 2 branches (U1, U2, U4/U5, U6a, Builder A and C): no decision on record.
17. Stylesheet load order (design_system_2026.css after responsive.css): the lint pins the old order. Decide, and change the lint in the same PR if needed.
18. Two unguarded write routes (POST /api/channels, POST /api/reav/{id}/pilot): fix or accept.

## Counted by code

- Pull requests: GitHub did not answer
- Paid calls in the test ledger: 15079, $44.5136 in all {deepseek: 11.1549, openrouter: 12.368, google: 11.7224, inworld: 8.8437, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7340 ok, 23 refused or failed, last ok 11 Dec 23:50 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 1881 ok, 6 refused or failed, last ok 14 Dec 01:08 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 52,346 lines in 10 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: none
- Newest film runs: 
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 626 kept, 77 reverted, 55 inconclusive
- Mac load (1, 5, 15 min): [24, 43, 35]
- The live agent page did not answer, so running agents are unknown

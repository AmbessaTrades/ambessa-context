# Every sheet, newest first

The last 84 two-hour sheets. Older ones are in the git history of this file.

---

# Sheet of 08:46 EAT, Mon 14 Dec 2026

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

# Sheet of 06:39 EAT, Mon 14 Dec 2026

## Changed since the last sheet

As of 06:39 EAT, Mon 14 Dec 2026. Last sheet: 04:37 EAT, same day.

- Main is unchanged: head 1a391fc0. Pull requests: 2 open, 58 merged, 0 closed.
- Spend is unchanged: $44.5136 over 15,079 calls.
- Logged attempts: 625 kept, 77 reverted, 54 inconclusive (was 618 kept, 52 inconclusive).
- Mac load 70, 50, 39 (was 12, 8, 8). Cause not on record.
- Finish check: not read (was 1 of 23).
- Lead, 06:06 to 06:18 EAT, 32 messages: picture tiles rejected as modern photographs, watermarks or text banners. About 165 tiles in all, by count. The messages carry no date; read as 14 Dec.
- Privacy wall: the 76 client errors at 04:06 are corrected. At 05:08 the deep walk showed 39 against 36 at base. Privacy tests are 42 of 42 (was 34).
- Undated note after 05:08: privacy wall at head 9f48b238. Door-7 desk guard red proof passes there. Photo walks and test sets were still running.
- W2-U1 shell kit committed locally (branch w2/U1-shell-kit, not pushed). Exit predicate printed TRUE (05:00).
- W2-U3 Ideas rebuilt as one ranked gallery (06:06). Click proof done. Tests and phone check pending. Nothing committed.

## What worked and what failed

Judged by whoever is named.

**Worked**
- Privacy wall: TEHUTI reports 42 of 42 privacy tests pass. The 8 new tests fail on base and pass after. Full studio set: 128 pass, same one timeout as base. Law lint 8 of 8 (05:08). Not judged by Ambi.
- Shell kit: TEHUTI reports the rail badge and Activity read one waiting count, equal to Approvals on 2 channels. Inventory diff exit 0, no lost handlers.
- Ideas gallery: TEHUTI reports each Make Film carries pick C2 and the own-recording path. Batch bar shows "2 selected" (06:06).
- Older, still standing: Attempt 1 films stitched at readiness 100 (lead's own checks). Voice: 405 lines reused, $0.00 (lead). Control inventory: 1,407 controls (TEHUTI).

**Failed or open**
- Deep UI walk: 39 client errors against 36 at base. The +3 is not explained. A second base walk was running to measure noise. No result on record.
- Attempt 2 stopped before render with 0 masters (lead, 06:50, 13 Dec). Unresolved.
- Yellow's 35 picture flags (lead): loose matches, wrong work or era, one dark face.
- Five tiles failed two reviewers on cut-out faults. Said fixed; not verified.
- Lead's tile rejections (06:06 to 06:18): most are modern photographs shown as historical art. Lead's judgement, not Ambi's.

**Ambi's refusals** (his sense, not softened)
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed at 22:09. Not re-judged.
- 12 Dec, via lead: local-cutter batch rejected. Y-25 and Y-31 rejected at midnight.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: not read. Not done.
- Whole-film runs on disk: none. The lead reported three 20½-minute films in Approvals (06:50, 13 Dec). None are on disk. Red and Orange were dismissed (MUNGURA, 11:45, 13 Dec), no reason on record. Yellow is pending.
- Attempt 1 took 8 h 36 min for three films. Attempt 2 ran 2 h 03 min and made 0 masters. No frozen-frame, flash, loudness or black-frame result exists for it.
- Batch 2: title-bar credits not rendered. Red and Yellow end with one frozen second. Fixing means re-encoding.
- The three unfinished films hold 724 pictures back from future films. No decision on record.
- Main claims the Seals 1.4.3 engine (PR 237), the full-colour foundation and newer-pack priority (PR 240). Not tested on a film.
- Rust: 52,346 lines in 10 crates. Skills: 60. Decisions: 0.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign. The purpose atlas followed it. All 145 screens and 159 pop-up states were looked at by eye, and every error was given to a unit (02:36).
- Wave 1 (e0eb0d9e) is committed on a feature branch, not merged.
- Wave 2: U1 shell kit committed locally, not pushed. U6a privacy wall at 9f48b238 (undated note). U3 Ideas: click proof done, not committed.
- Batch 2 (Chat, Videos, review dialogs, admin screens): no start on record.
- Shortcuts sheet still shows "Behind the curtain" and "Feed". That file is outside U1's scope.
- "Polish check" is banned. Renamed to "look check" and checked live (04:28).
- Watch-row probe (acceptance line 5): written, not run.
- Whether the live server runs the newest code is not on record.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- PR 217 (one-scan pairing) merged 13 Dec. Claimed by title; not tested.
- PR 229 merged with checks failing.
- No Mac app build shipped.
- Version unclear. PR 233 claims one source reading 1.4.3. Open PR 239 claims one version number again. Which ships is not on record.

## Agents running now

- The live agent page did not answer at 06:39. Running agents are unknown beyond the entries below.
- TEHUTI: W2-U3 Ideas builder. Last report 06:06 on 14 Dec, in progress. Tests and phone check pending.
- Privacy-wall walks and test sets: running at the undated note's head. No result on record.
- Lead: newest message 06:18 (tile rejections). Attempt 2 stop reported 06:50 on 13 Dec.
- Worker: stopped thumbnail work 01:56 on 13 Dec. T3 sign-in lost 01:43. Blocked.
- Gemini fleet: took the thumbnail thread 00:56 on 13 Dec. Status not on record.
- MUNGURA: last entry 11:45 on 13 Dec, on approvals.

## Money spent on services

Total $44.5136 over 15,079 calls. Unchanged since 04:37.
- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $8.8437 (1,881 ok; last ok 14 Dec 01:08 EAT).
- WaveSpeed $0.288 (last ok 25 Nov). Unsettled $0.1365 (9 failed). Lead-test $0.00.
- Nano Banana: no billing record, outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.
- Caps: the worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled with the ledger.

## Broken, blocked or open

- Blocked: #238 and #239 cannot merge. Both have two clean reviews. GitHub checks are skipped because the account is at its limit. Cause not confirmed.
- Every PR listed shows checks FAILURE and SKIPPED.
- Blocked: the worker's T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow holds lost: Y-20, Y-11, Y-25, Y-31. Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- Engine: batch crash and defects 19 to 30 logged. Attempt 2 stop unresolved.
- Privacy wall: 39 client errors against 36 at base. The +3 is unexplained.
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
16. Pushing the local Wave 2 branches: no decision on record.


# Sheet of 04:37 EAT, Mon 14 Dec 2026

## Changed since the last sheet

As of 04:37 EAT, Mon 14 Dec 2026. Last sheet: 02:35 EAT, same day.

- Main is unchanged: head 1a391fc0. Pull requests: 2 open, 58 merged, 0 closed.
- Spend is unchanged: $44.5136 over 15,079 calls.
- Logged attempts: 618 kept, 77 reverted, 52 inconclusive (was 601 kept).
- Mac load 12, 8, 8 (was 16, 11, 7). Transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Purpose atlas is done. TEHUTI says all 145 screens and 159 pop-up states were looked at by eye, and every error was given to a unit (02:36).
- Wave 2 started (02:36). Two builders run in their own app copies, not on main: the shared screen kit (U1) and the server privacy wall (U6a).
- U1 (03:03): one shared UI kit file, Feed and Behind-the-curtain merged into one Activity drawer, 18 removals logged with reasons. The deep walk was still running.
- U6a (04:06 and 04:28): TEHUTI reports two new leak paths closed, saving scrubbed settings blocked, and 8 new tests. It says all 34 privacy tests pass at head 564fed8c. Final photo walks and two test sets were still running at 04:28.
- Activity wording: "polish check" is banned. Renamed to "look check" and checked in a live probe (04:28).
- #238 (privacy fix) and #239 (one version number) each have two clean reviews. Neither can merge. GitHub checks show skipped because the AmbessaTrades account is at its limit or its spending limit is too low (TEHUTI, 02:36).
- No new lead or worker message. Lead's newest: 06:50 on 13 Dec. Worker's newest: 01:56 on 13 Dec.

## What worked and what failed

Judged by whoever is named.

**Worked**
- Privacy wall: TEHUTI reports 34 of 34 privacy tests pass. The 8 new tests fail on the base and pass after. Not judged by Ambi.
- Activity drawer: inventory diff exits 0, no lost handlers. Studio tests 86 pass, 1 known timing failure. Two old pins on the merged Feed badge and pills fail, as expected (TEHUTI).
- Older, still standing: Attempt 1 films stitched at readiness 100 (lead's own checks). Voice: 405 lines reused, $0.00 (lead). Control inventory: 1,407 controls (TEHUTI).

**Failed or open**
- Deep UI walk at 04:06: 76 client errors against 36 at base. The screen audit: 7 against 9. The error lists were still being compared. No final count on record.
- Attempt 2 stopped before render with 0 masters (lead, 06:50, 13 Dec). Unresolved.
- Yellow's 35 picture flags (lead): loose matches, wrong work or era, one dark face.
- Five tiles failed two reviewers on cut-out faults. Said fixed; not verified.
- Web UI audit (TEHUTI, 00:02): 69 console errors, 46 stale-copy hits. Not fixed on record.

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
- Main claims the Seals 1.4.3 engine, the full-colour foundation (PR 237) and newer-pack priority (PR 240). Not tested on a film.
- Rust: 52,346 lines in 10 crates. Skills: 60.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign. The atlas followed it.
- Design wave 1 (e0eb0d9e) is committed on a feature branch, not merged. Wave 2 builds from 2999bbe7.
- Batch 2 (Chat, Ideas, Videos, review dialogs, admin screens) waits on U1. No start on record.
- Shortcuts sheet still shows "Behind the curtain" and "Feed". That file is outside U1's scope.
- Watch-row probe (acceptance line 5): written, not run.
- Whether the live server runs the newest code is not on record. A restart waits on the lead.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- PR 217 (one-scan pairing) merged 13 Dec. Claimed by title; not tested.
- PR 229 merged with checks failing.
- No Mac app build shipped.
- Version unclear. PR 233 claims one source reading 1.4.3. PR 239 (open, two clean reviews) claims one version number again. Which ships is not on record.

## Agents running now

- The live agent page did not answer. Running agents: unknown beyond the entries below.
- TEHUTI: final photo walks and two test sets for the privacy wall, at 564fed8c, still running at 04:28. LOOKED.md and report not written. U1's deep walk and clean base test run: no final report.
- Lead: last report 06:50 on 13 Dec. Attempt 2 stopped. No later report.
- Worker: stopped thumbnail work 01:56 on 13 Dec. T3 sign-in lost 01:43. Blocked.
- Gemini fleet: took the thumbnail thread 00:56 on 13 Dec. Status not on record.
- MUNGURA: last entry 11:45 on 13 Dec, on approvals.

## Money spent on services

Total $44.5136 over 15,079 calls. No change since 02:35.
- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $8.8437 (1,881 ok; last ok 14 Dec 01:08 EAT).
- WaveSpeed $0.288. Unsettled $0.1365 (9 failed). Lead-test $0.00.
- Nano Banana: no billing record, outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.
- Caps: the worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled with the ledger.

## Broken, blocked or open

- Blocked: #238 and #239 cannot merge (GitHub checks skipped, account at limit). Cause not confirmed.
- Blocked: the worker's T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow holds lost in the newest yellow file: Y-20, Y-11, Y-25, Y-31. Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- Engine: batch crash and defects 19 to 30 logged. Attempt 2 stop unresolved.
- Privacy wall: 76 client errors at 04:06 against 36 at base. Not reconciled.
- Main tests: five failed on clean main (TEHUTI, 13 Dec, 14:28). Not re-run. Audit 94, below 95.
- Every PR listed shows checks FAILURE and SKIPPED.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Open conflicts: "no more image generation" against the Nano Banana cut-outs; the local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. #238 (privacy fix) and #239 (version): merge or refuse. Both have two clean reviews. Checks cannot run.
2. Yellow's film in Approvals: approve or reject. Say whether the Red and Orange dismissals stand.
3. Y-26 "STILL AWAKE": yes or no.
4. Y-20 "WHO'S IN THERE?": a worker flagged it as showing genitals (01:56, 13 Dec). Only Ambi can clear it.
5. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
6. Y-11: open the rights page for the 1938 photo. Y-05 "Lovers": copyright decision for the pack.
7. Reconnect the T3 sign-in, then pick t3-code.
8. Choose the cutting method. None approved.
9. Nano Banana wave 2: allowed, or not, given "no more image generation"?
10. Google balance and voice cap: no decision on record.
11. Blackout tail: approve a re-encode, or accept the grey tail.
12. Formula migration, live server restart and the five failing tests (lead decision).
13. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
14. Merging with failing checks on every recent PR: no decision on record.
15. GitHub account limit that skips checks: no decision on record.



# Sheet of 02:35 EAT, Mon 14 Dec 2026

## Changed since the last sheet

As of 02:35 EAT, Mon 14 Dec 2026. Last sheet: 00:34 EAT, Mon 14 Dec.

- Main head is now 1a391fc0 (00:39, merge of PR 237). The last sheet had eb9a42ac. PR 237 (unified 1.4.3+ foundation, full-colour revival, layered pacing) is claimed by title. Not tested.
- PR 240 merged (newer 1.4.3 packs take priority; a 7-day RedSeal multi-pack test). Claimed by title. Not tested.
- Still open: PR 238 (no title) and PR 239 (claims the app flips to 1.3.6). Checks FAILURE on both.
- Pull requests: 2 open, 58 merged, 0 closed. The last sheet said 60 merged. No reason on record.
- Spend: $44.5136 over 15,079 calls. The last sheet had $43.4605 over 14,779. Change +$1.0531, +300 calls, all Inworld.
- Rust: 52,346 lines in 10 crates (was 51,939).
- Mac load 16, 11, 7 (was 5, 8, 7). Transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- TEHUTI (00:02): wave 1 of the Juju Lite design committed as e0eb0d9e on a feature branch, not merged. Purpose atlas launched. No card in the material yet.
- Unchanged: finish check 1 of 23; rooms drawn 0; APK files 1; whole-film runs on disk none; decisions 0; skills 60; attempts 601 kept, 77 reverted, 52 inconclusive.
- No new lead or worker message. Lead's newest: 06:50 on 13 Dec. Worker's newest: 01:56 on 13 Dec.

## What worked and what failed

Judged by whoever is named.

**Worked**
- Attempt 1 films stitched at readiness 100, no picture reused across films (lead's own checks). No outside viewer has watched one.
- Fix round 1 (lead): all 8 empty picture slots hold pictures the lead checked against their lines. Not judged by Ambi.
- Voice: 405 lines reused from saved recordings, $0.00 (lead).
- Control inventory (TEHUTI): 1,407 controls, 972 buttons, 892 tied to handlers. Its checker caught planted faults.
- Fonts and tokens (TEHUTI): lints pass; sign-in renders in the new fonts, 0 console errors.

**Failed or open**
- Attempt 2 stopped before render with 0 masters (lead, 06:50). The picture check flagged 43 Red, 35 Yellow, 18 Orange. The lead says 86 of 96 bad pictures sit in slots it never touched.
- Yellow's 35 flags (lead): loose matches and metaphors, wrong work or era, off-register, one dark face.
- Engine defects 19 to 30 logged. Fixes in PRs 197 to 201 are not verified by any render.
- Five tiles failed two reviewers on cut-out faults. Said to be fixed; not verified.
- Web UI audit (TEHUTI): 69 console errors, 46 stale-copy hits. Not fixed.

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
- Whole-film runs on disk: none. The lead reported three 20½-minute films in Approvals (06:50, 13 Dec). None are on disk. Red and Orange were dismissed (MUNGURA, 11:45, 13 Dec); no reason on record. Yellow is pending.
- Attempt 1 took 8 h 36 min for three films. Attempt 2 ran 2 h 03 min and made 0 masters. No frozen-frame, flash, loudness or black-frame result exists for it.
- Batch 2: title-bar credits not rendered. Red and Yellow end with one frozen second in the fade. Fixing means re-encoding.
- The three unfinished films block 724 pictures from future films. No decision on record.
- Main claims the Seals 1.4.3 engine, Platinum grade, chroma-key cut-outs, unskippable titles, the full-colour foundation (PR 237) and newer-pack priority (PR 240). Not tested on a film.

## Web app and rooms

- Rooms drawn: 0. Whether the live server runs the newest code is not on record. A restart waits on the lead.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).
- Merged PRs 221 to 240: claimed by title and commit, not tested.
- Design wave 1 is committed, not merged. No signed-in screen of the new skin has been looked at by eye.
- Purpose atlas (TEHUTI): 13 screen areas, each with a reader and a checker, then a synthesis. Launched 00:02. Wave 2 redesign waits on it.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign.
- Test test_ui_text_economy_126 was red while files were uncommitted (TEHUTI). Not re-run since the commit.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- PR 217 (one-scan pairing, setup fix) merged 13 Dec. Claimed by title; not tested.
- PR 229 (per-login assets, mobile and desktop UI) merged with checks failing.
- No Mac app build shipped.
- Version still unclear. PR 233 claims one source reading 1.4.3. PR 239 (open) says the app flips to 1.3.6. Which one ships is not on record.

## Agents running now

- The live agent page did not answer. Running agents: unknown.
- TEHUTI: atlas launched 00:02. No result recorded. Its 37-suite pytest run (23:44, 13 Dec) has no result on record.
- Lead: last report 06:50 on 13 Dec, Attempt 2 stopped. No later report.
- Worker: stopped all thumbnail work at 01:56 on 13 Dec. T3 sign-in lost at 01:43. Blocked.
- Gemini fleet: took the thumbnail thread at 00:56 on 13 Dec. Status not on record.
- MUNGURA: last entry 11:45 on 13 Dec, on approvals.

## Money spent on services

Total $44.5136 over 15,079 calls. Up $1.0531 since the last sheet, all Inworld.
- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $8.8437 (1,881 ok; last ok 14 Dec 01:08 EAT).
- WaveSpeed $0.288. Unsettled $0.1365 (9 failed). Lead-test $0.00.
- Nano Banana: no billing record, outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.
- Caps: the lead's last read was $42.7546 of $45.00. The ledger now reads $44.5136. The worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled.

## Broken, blocked or open

- Blocked: the worker's T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow holds lost in the newest yellow file: Y-20, Y-11, Y-25, Y-31. Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- Engine: batch crash and defects 19 to 30 logged. The Attempt 2 stop is unresolved.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Main tests: five failed on clean main (TEHUTI, 14:28, 13 Dec). Main has moved; not re-run. Audit score 94, below 95 (TEHUTI, 15:54, 13 Dec).
- Every PR in the list shows checks FAILURE and SKIPPED, including 237 and 240.
- Open conflicts: "no more image generation" against the Nano Banana cut-outs; the local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. Yellow's film in Approvals: approve or reject. Say whether the Red and Orange dismissals stand.
2. Y-26 "STILL AWAKE": yes or no.
3. Y-20 "WHO'S IN THERE?": a worker flagged it as showing genitals (01:56, 13 Dec). Only Ambi can clear it.
4. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
5. Y-11: open the rights page for the 1938 photo; never read. Y-05 "Lovers": copyright decision for the pack.
6. Reconnect the T3 sign-in, then pick t3-code.
7. Choose the cutting method. Look at one tile beside an approved one. None approved.
8. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
9. Google balance and voice cap: no decision on record.
10. Blackout tail: approve a re-encode, or accept the grey tail.
11. Formula migration, live server restart, and the five failing tests (lead decision).
12. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
13. Merging with failing checks on every recent PR (229 to 240): no decision on record.




# Sheet of 00:34 EAT, Mon 14 Dec 2026

## Changed since the last sheet

As of 00:34 EAT, Mon 14 Dec 2026. Last sheet: 22:32 EAT, Sun 13 Dec.

- Main head is now eb9a42ac (23:25 EAT, PR 236). The last sheet had 4b81d381.
- Merged since the last sheet: PR 234 (chat unblocker, Film Mode default off), PR 235 (taste overhaul, mobile Videos), PR 236 (100x visual overhaul). Claimed by title. Not tested. Every PR still shows checks FAILURE and SKIPPED.
- Pull requests: 0 open, 60 merged, 0 closed. The list now runs PR 177 to 236.
- Spend: $43.4605 over 14,779 calls. The last sheet had $43.3520 over 14,743. Change +$0.1085, +36 calls, all Inworld.
- Mac load 5, 8, 7 (was 3, 3, 4). Transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Unchanged: finish check 1 of 23; rooms drawn 0; APK files 1; whole-film runs on disk none; decisions 0; Rust 51,939 lines in 10 crates; 60 skills.
- New from TEHUTI's log: Juju Lite design wave 1 committed on a feature branch, not merged. Ambi asked (13 Dec, about 23:40) that the fleet learn what each screen is for before any redesign.
- No new lead or worker message. Lead's newest is 06:50 on 13 Dec. Worker's newest is 01:56 on 13 Dec.

## What worked and what failed

Judged by whoever is named.

**Worked**
- Attempt 1 films stitched at readiness 100, no picture reused across films. Judged by the lead's own checks. No outside viewer has watched one.
- Fix round 1 (lead): all 8 empty picture slots hold pictures the lead checked against their lines. Not judged by Ambi.
- Voice: 405 lines reused from saved recordings, $0.00 (lead).
- Control inventory (TEHUTI): 1,407 controls, 972 buttons, 892 tied to their handlers. Its checker caught planted faults.

**Failed or open**
- Attempt 2 stopped before render with 0 masters (lead, 06:50). The picture check flagged 43 Red, 35 Yellow, 18 Orange. The lead says 86 of 96 bad pictures sit in slots it never touched. The three films share 31.
- Yellow's 35 flags (lead, 06:40): loose matches and metaphors, wrong work or era, off-register, one dark face.
- Engine defects 19 to 30 logged. Fixes in PRs 197 to 201 are not verified by any render.
- Five tiles failed two reviewers on cut-out faults. The tool is said to be fixed; not verified. A half-man, half-woman figure failed a third try; both readers see a goddess.
- Four pilot preview files were overwritten at 01:09 on 13 Dec. Not recovered.
- Web UI audit (TEHUTI, 00:02): 69 console errors and 46 stale-copy hits. Not fixed.

**Ambi's refusals** (his sense, not softened)
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed at 22:09. Not re-judged.
- 12 Dec, via lead: local-cutter batch rejected. Midnight: Y-25 and Y-31 rejected.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. The lead reported three 20½-minute films in Approvals (06:50 on 13 Dec). None are on disk. Red and Orange were dismissed (MUNGURA, 11:45 on 13 Dec). Yellow is pending.
- Attempt 1 took 8 h 36 min for three films. Attempt 2 ran 2 h 03 min and made 0 masters. Not a speedup. It never passed the picture check. No frozen-frame, flash, loudness or black-frame result exists for it.
- Batch 2: title-bar credits not rendered. Red and Yellow end with one frozen second in the fade. Fixing means re-encoding.
- The three unfinished films block 724 pictures from future films. No decision on record. Formula id migration not done.
- Main commits claim the Seals 1.4.3 engine, Platinum grade, chroma-key cut-outs and unskippable titles. Not tested on a film.

## Web app and rooms

- Rooms drawn: 0. Whether the live server runs the newest code is not on record. A restart waits on the lead.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).
- Merged PRs 221 to 236: claimed by title and commit, not tested.
- Design wave 1 (TEHUTI, claimed): fonts route, tokens, sound, lint gate. On a feature branch, not merged. No signed-in screen of the new skin has been looked at.
- Purpose atlas (TEHUTI): 13 screen areas, each with a reader and a checker, then a synthesis. Launched 00:02. No cards reported. The wave 2 redesign waits on them.
- Test test_ui_text_economy_126 is red while files are uncommitted (TEHUTI).

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- PR 217 (one-scan pairing, setup fix) merged 13 Dec. Claimed by title; not tested.
- PR 229 (per-login assets, mobile and desktop UI) merged with checks failing.
- No Mac app build shipped.
- Version still unclear. PR 233 claims one source reading 1.4.3. Earlier PRs said 1.4.0 to 1.4.2. Which one ships is not on record.

## Agents running now

- The live agent page did not answer. Running agents: unknown. TEHUTI's atlas run is logged as started, but no transcript in the last 10 minutes confirms it.
- TEHUTI: wave 1 committed at 00:02. Its 37-suite pytest run was still going at its 23:44 entry; no result recorded.
- Lead: last report 06:50 on 13 Dec, Attempt 2 stopped. No later report.
- Worker: stopped all thumbnail work at 01:56 on 13 Dec. Its T3 sign-in was lost at 01:43. Blocked.
- Gemini fleet: took the thumbnail thread at 00:56 on 13 Dec. Status not on record.
- MUNGURA: 11:45 entry on approvals. No later action on record.

## Money spent on services

Total $43.4605 over 14,779 calls. Up $0.1085 since the last sheet, all Inworld.
- DeepSeek $11.1549 (7,340 ok, 23 failed; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $7.7906 (1,581 ok, 6 failed; last ok 13 Dec 23:42 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov). Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.
- Caps: the lead's last read was $42.7546 of $45.00. The ledger now reads $43.4605. The worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled.

## Broken, blocked or open

- Blocked: the worker's T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow holds lost in the newest yellow file: Y-20, Y-11, Y-25, Y-31. Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Approvals: Red and Orange dismissed. No reason recorded; who dismissed them is not on record. Yellow pending. Nothing approved or published since.
- Engine: batch crash and defects 19 to 30 logged. The Attempt 2 stop is unresolved.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Main tests: five failed on clean main (TEHUTI, 14:28 on 13 Dec). Main has moved; not re-run. Audit score 94, below 95 (TEHUTI, 15:54).
- Open conflicts: "no more image generation" against the Nano Banana cut-outs; the 12 Dec local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. Yellow's film in Approvals: approve or reject. Say whether the Red and Orange dismissals stand.
2. Y-26 "STILL AWAKE": yes or no.
3. Y-20 "WHO'S IN THERE?": a worker flagged an image as showing genitals (01:56 on 13 Dec). Only Ambi can clear it.
4. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
5. Y-11: open the rights page for the 1938 photo; never read. Y-05 "Lovers": copyright decision for the pack.
6. Reconnect the T3 sign-in, then pick t3-code.
7. Choose the cutting method. Look at one tile beside an approved one. None approved.
8. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
9. Google balance and voice cap: no decision on record.
10. Blackout tail: approve a re-encode, or accept the grey tail.
11. Formula migration, live server restart, and the five failing tests (lead decision).
12. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
13. Merging with failing checks on every PR: no decision on record.





# Sheet of 22:32 EAT, Sun 13 Dec 2026

## Changed since the last sheet

As of 22:32 EAT, Sun 13 Dec 2026. Last sheet: 20:31 EAT, same day.

- Main head is now 4b81d381 (22:31 EAT, merge of PR 233). The last sheet had 2e2a1d7c.
- PR 229 (Studio Assets Vault, per-login assets, mobile and desktop UI) is merged. The last sheet had it open with checks failing.
- Merged since the last sheet: PRs 230 (continuity zooms, vision jury, 0:00 to 2:00 gate), 231 (cohesion audit fix), 232 (Seals 1.4.3 packaging engine, T1 to T4 templates), 233 (one dynamic version source, 1.4.3).
- Commit titles claim that critic blockers N1, N2, B1 to B8 and R6 are fixed. Claimed by title. Not tested.
- Pull requests: 0 open, 60 merged, 0 closed. The count now matches the list (PRs 174 to 233). The last sheet's count did not.
- Every PR still shows checks FAILURE and SKIPPED.
- Spend: $43.3520 over 14,743 calls. The last sheet had $42.7546 over 14,659. The change is +$0.5974 and +84 calls, all Inworld.
- Attempt log: 601 kept, up from 600. 77 reverted and 52 inconclusive, unchanged.
- Mac load 3, 3, 4 (was 2, 2, 3). Transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Unchanged: finish check 1 of 23; rooms drawn 0; APK files 1; whole-film runs on disk: none; newest film runs: none listed; decisions 0; Rust 51,939 lines in 10 crates; 60 skills.
- No new lead, worker or day-log message in this material. Lead's newest is 06:50. Worker's newest is 01:56. Newest day-log entry is MUNGURA, 11:45 EAT.

## What worked and what failed

Judged by whoever is named.

**Worked**
- Attempt 1 films stitched at readiness 100, with no picture reused across films. Judged by the lead's own checks. No outside viewer has watched one.
- Fix round 1 (lead, 06:06): all 8 empty picture slots hold pictures the lead checked against their lines. Not judged by Ambi.
- Stitch in full mode (lead, 06:33 to 06:39): readiness 100, 0 fallback picks. Readiness is the engine's own score, not a judgment of the films.
- Voice: all 405 lines reused from saved recordings, $0.00 (lead).
- Merged PRs 229 to 233: claimed by title and commit. Not tested.

**Failed or open**
- Attempt 2 stopped before render with 0 masters (lead, 06:50). The picture check flagged 43 in Red, 35 in Yellow, 18 in Orange. The lead reports 86 of 96 bad pictures sit in slots it never touched. The three films share 31 pictures.
- Yellow's 35 flags (lead, 06:40): 12 loose web matches, 7 loose metaphors, 6 wrong work by the right artist, 3 wrong era, 3 no overlap, 3 off-register, 1 dark face.
- Engine defects 19 to 30 logged. Fixes in PRs 197 to 201 are not verified by any render.
- Five tiles failed two reviewers on cut-out faults. Worker says the tool is fixed. Not verified.
- A half-man, half-woman figure failed a third try. Both readers see a goddess.
- Four pilot preview files were overwritten at 01:09. Not recovered.

**Ambi's refusals** (his sense, not softened)
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. TEHUTI marked it fixed at 22:09. Not re-judged.
- 12 Dec, via lead: local-cutter batch rejected.
- Midnight 12 Dec, via lead: Y-25 and Y-31 rejected.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. The lead reported three 20½-minute films in Approvals (06:50). None are on disk. Red and Orange were dismissed in Juju Lite (MUNGURA, 11:45 EAT). Yellow is pending.
- Attempt 1 took 8 h 36 min for three films. Attempt 2 ran 2 h 03 min and made 0 masters. That is not a speedup.
- Attempt 2 never passed the picture check. No frozen-frame, flash, loudness or black-frame result exists for it.
- Voice cost $0.00 because every recording was reused. The real Inworld balance was not checked.
- Batch 2 films: title-bar credits not rendered. Red and Yellow each end with one frozen second inside the fade to black. Fixing means re-encoding.
- Formula id migration not done.
- The three unfinished films block 724 pictures from future films. No decision on record.
- Main commits claim the Seals 1.4.3 collage engine, Platinum grade, chroma-key cut-outs and unskippable titles. None is tested on a film.

## Web app and rooms

- Merged, claimed by title and commit, not tested: PRs 221 to 233. Every one shows checks FAILURE and SKIPPED.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).
- Thumbnail concept briefs wired (PR 196). Claimed; not tested.
- Rooms drawn: 0. Whether the live server runs the newest code is not on record. A server restart waits on the lead's decision.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- PR 217 (one-scan phone pairing, setup fix) merged 13 Dec. Claimed by title; not tested.
- PR 229 (per-login assets, mobile and desktop UI) merged with checks failing. Not tested.
- No Mac app build shipped.
- Version is still unclear. PR 233 claims one dynamic source reading 1.4.3. Earlier PRs said 1.4.0, 1.4.1, 1.4.2 and 1.4.3+. Which one ships is not on record.

## Agents running now

- The live agent page did not answer. Running agents: unknown.
- Mac load 3, 3, 4. Transcripts in the last 10 minutes: 0.
- Lead: last report 06:50, Attempt 2 stopped. No later report.
- Worker: stopped all thumbnail work at 01:56. No report since. Its T3 connection lost its sign-in at 01:43. Blocked.
- Gemini fleet: took the thumbnail thread at 00:56. Status not on record.
- TEHUTI: last log entry 06:40 said Attempt 2 was in progress. The lead's 06:50 stop supersedes it.
- MUNGURA: 11:45 EAT entry on approvals. No later action on record.

## Money spent on services

Total $43.3520 over 14,743 calls. Up $0.5974 from the last sheet, all Inworld.
- DeepSeek $11.1549 (7,340 ok, 23 failed; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $7.6821 (1,545 ok, 6 failed; last ok 13 Dec 22:25 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record on file, outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.
- Caps: the lead's last read was $42.7546 of $45.00. The ledger now says $43.3520. The worker says the pipeline pauses at $50 workspace and $25 channel caps. Not reconciled. No setting changes them.

## Broken, blocked or open

- Blocked: the worker's T3 sign-in is lost. The 19-picture cut-out order is built and not sent.
- Yellow holds lost in the fleet's newest yellow file: Y-20, Y-11, Y-25, Y-31. Y-26 pending.
- Moved aside, not restored: R-06 and six orange cut-outs.
- Engine: batch crash and defects 19 to 30 logged. The Attempt 2 stop is unresolved.
- Approvals: Red and Orange dismissed (MUNGURA, 11:45 EAT). No reason recorded, and who dismissed them is not on record. Yellow still pending. No approval or publish today.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Main tests: five fail on clean main (TEHUTI, 14:28). Main has moved since; not re-run. Audit score 94, below 95 (TEHUTI, 15:54).
- Conflicts open: "no more image generation" against the Nano Banana cut-outs; the 12 Dec local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. Yellow's film in Approvals (about 20 minutes, per the lead; not on disk). Approve or reject. Say whether the Red and Orange dismissals stand.
2. Yes or no on Y-26 "STILL AWAKE".
3. A word on Y-20 "WHO'S IN THERE?". A reviewer flagged an image in it as showing genitals (worker, 01:56). Only Ambi can clear it.
4. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
5. Y-11: open the rights page for the 1938 photo. It was never read.
6. Y-05 "Lovers": copyright decision for the pack.
7. Reconnect the T3 connection, then pick t3-code.
8. Give the swarm coordinator the handoff line the worker posted at 01:56.
9. Choose the cutting method. Look at one tile beside an approved one before any batch goes live. None is approved.
10. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
11. Google balance and voice cap: no decision on record.
12. Blackout tail: approve a re-encode, or accept the grey tail.
13. Formula migration go-ahead, live server restart, and the five failing tests (lead decision).
14. The 31 shared pictures and 96 bad pictures: restart the picture audit, or stop the batch line.
15. PR 229 and the rest merged with checks failing on every PR. No decision on record for merging with failing checks.






# Sheet of 20:31 EAT, Sun 13 Dec 2026

## Changed since the last sheet

As of 20:31 EAT, Sun 13 Dec 2026. Last sheet: 18:30 EAT, same day.

- Main head is now 2e2a1d7c (19:22 EAT, merge of PR 228). The last sheet had a9262caa (17:59 EAT).
- PR 227 (Ch1 to Ch2 continuity handoff) merged at 18:38 EAT. The last sheet had it open.
- PR 228 (universal Settings vision bridge, high effort defaults, K2 cache-poison defense) merged at 19:22 EAT.
- Commits 0036374a, 13d00f93, 6b2b63ce and 06914ee7 landed on main from 18:31 to 19:17 EAT. They claim to resolve Critic blockers B1 to B6 and Round-2. Claimed by commit title. Not tested.
- Open: PR 229 (Studio Assets Vault 1.4.3+: per-login loose assets, bot tools, verbal wiring, mobile and desktop UI), opened 19:48 EAT, +5,457 and −34 lines. Checks FAILURE and SKIPPED.
- Pull requests: the count says 1 open, 59 merged, 0 closed. That is the same as the last sheet. The PR list shows 227 and 228 merged since then, so the count does not match the list. Not explained. Every PR still shows checks FAILURE and SKIPPED.
- Mac load 2, 2, 3 (was 4, 4, 4). Transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Unchanged: spend $42.7546 over 14,659 calls; finish check 1 of 23; rooms drawn 0; APK files 1; whole-film runs on disk: none; newest film runs: none listed; decisions 0; Rust 51,939 lines in 10 crates; logged attempts 600 kept, 77 reverted, 52 inconclusive.
- No new lead, worker or day-log message. Lead's newest is 06:50. Worker's newest is 01:56. Newest day-log entry is MUNGURA, 11:45 EAT.
- Not on record: any render, or any approval or publish by Ambi.

## What worked and what failed

Judged by whoever is named.

**Worked**
- Attempt 1 films stitched at readiness 100, with no picture reused across films (501 checked). Judged by the lead's own checks. No outside viewer has watched one.
- Fix round 1 (lead, 06:06): all 8 empty picture slots hold pictures the lead checked against their lines. Not judged by Ambi.
- Stitch in full mode (lead, 06:33 to 06:39): readiness 100, 0 fallback picks. Readiness is the engine's own score, not a judgment of the films.
- Voice: all 405 lines reused from saved recordings, $0.00 (lead).
- Refused-ring tile passed both reviewers and the phone-size read (lead, 01:46). Not published.
- Juju Lite shelf: 15 tiles live (worker, 01:56).
- PRs 227 and 228 merged. Claimed by title and commit. Not tested.

**Failed or open**
- Attempt 2 (Launch 4) stopped before render with 0 masters (lead, 06:50). Picture check flagged 43 in Red, 35 in Yellow, 18 in Orange. The lead reports 86 of 96 bad pictures sit in slots it never touched. The three films share 31 pictures.
- Yellow's 35 flags (lead, 06:40): 12 loose web matches, 7 loose metaphors, 6 wrong work by the right artist, 3 wrong era, 3 no overlap, 3 off-register, 1 dark face.
- Engine defects 19 to 30 logged. Fixes in PRs 197 to 201 are not verified by any render.
- Five tiles failed two reviewers on cut-out faults. Worker says the tool is fixed. Not verified.
- Half-man, half-woman figure failed a third try. Both readers see a goddess.
- Y-20 "WHO'S IN THERE?": a reviewer found line-drawn genitals at full size (worker, 01:56).
- Y-11: the rights page for the 1938 photo was never read.
- At 01:41 a swap moved red tile R-06 and six orange cut-outs aside. Not restored.
- Four pilot preview files were overwritten at 01:09. Not recovered.
- Main tests: five fail on clean main (TEHUTI, 14:28). Main has moved since; not re-run. Audit score 94, below 95 (TEHUTI, 15:54).

**Ambi's refusals** (his sense, not softened)
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. TEHUTI marked it fixed at 22:09. Not re-judged.
- 12 Dec, via lead: local-cutter batch rejected.
- Midnight 12 Dec, via lead: Y-25 and Y-31 rejected.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. The lead reported three 20½-minute films in Approvals (06:50). None are on disk. Red and Orange were dismissed in Juju Lite (MUNGURA, 11:45 EAT). Yellow is pending.
- Attempt 1 took 8 h 36 min for three films. Attempt 2 ran 2 h 03 min and made 0 masters (lead). That is not a speedup.
- Attempt 2 never got past the picture check. No frozen-frame, flash, loudness or black-frame result exists for it.
- Voice cost $0.00 because every recording was reused. The real Inworld balance was not checked.
- Batch 2 films: title-bar credits not rendered. Red and Yellow each end with one frozen second inside the fade to black. Fixing means re-encoding.
- Formula id migration not done.
- The three unfinished films block 724 pictures from future films. Sent by the lead; no decision on record.
- Main commits claim a new spoken-line prompt, a 2-font lock and a continuity handoff. None is tested on a film.

## Web app and rooms

- Merged, claimed by title and commit, not tested: PR 221 mobile screens; PR 222 melanated depiction policy and DNA sync; PR 223 Seals continuity and 2-font lock; PR 224 update icon and live model picker; PR 225 interior lock, word highlight and texture; PR 226 prompt upgrade; PR 227 continuity handoff; PR 228 vision bridge and effort defaults.
- Earlier merges, PRs 213 to 220, are still claimed by title only. Not re-tested.
- Open: PR 229 (per-login assets, mobile and desktop UI). Checks FAILURE and SKIPPED.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).
- Thumbnail concept briefs wired (PR 196). Claimed; not tested.
- Rooms drawn: 0. Whether the live server runs the newest code is not on record. A server restart waits on the lead's decision.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- PR 217 (one-scan phone pairing, setup fix) merged 13 Dec. Claimed by title; not tested.
- PR 229 claims mobile and desktop UI. Checks failing. Not tested.
- No Mac app build shipped.
- Version is still unclear. main VERSION read 1.4.0 (earlier report). PRs 193 to 212 say 1.4.1. PR 217 says APK v1.4.2. PRs 223 to 225 say 1.4.3. PR 229 says 1.4.3+. Which one ships is not on record.

## Agents running now

- The live agent page did not answer. Running agents: unknown.
- Mac load 2, 2, 3. Transcripts in the last 10 minutes: 0.
- Lead: last report 06:50, Attempt 2 stopped. No later report.
- Worker: stopped all thumbnail work at 01:56. No report since.
- Worker's T3 connection lost its sign-in at 01:43. Blocked.
- Gemini fleet: took the thumbnail thread at 00:56. Status not on record.
- TEHUTI: last day-log entry 06:40 said Attempt 2 was in progress. The lead's 06:50 stop supersedes it.
- MUNGURA: 11:45 EAT entry on approvals. No later action on record.

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged.
- DeepSeek $11.1549 (7,340 ok, 23 failed; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $7.0847 (1,461 ok, 6 failed; last ok 12 Dec 16:39 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record on file; outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.
- Caps: the lead reads the meter as $42.7546 of $45.00. The worker says the pipeline pauses at $50 workspace and $25 channel caps. Not reconciled. No setting changes them.

## Broken, blocked or open

- Blocked: the worker's T3 connection lost its sign-in (01:43). The 19-picture cut-out order is built and not sent.
- Yellow holds lost in the fleet's newest yellow file: Y-20, Y-11, Y-25, Y-31 (worker, 01:56). Y-26 pending.
- Moved aside, not restored: R-06 and six orange cut-outs.
- Engine: batch crash and defects 19 to 30 logged. The Attempt 2 stop is unresolved.
- Critic blockers B1 to B6 on main are claimed closed by commits. Not tested.
- Approvals: Red and Orange dismissed in Juju Lite (MUNGURA, 11:45 EAT). No reason recorded. Who dismissed them is not on record. Their Attempt 2 rows stay in Editing, flagged. Yellow still pending. No approval or publish today.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Conflicts open: "no more image generation" against the Nano Banana cut-outs; the 12 Dec local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. Yellow's film in Approvals (about 20 minutes, per the lead; not on disk). Approve or reject. Red and Orange were dismissed, not approved. Say whether that stands.
2. Yes or no on Y-26 "STILL AWAKE" (lead, worker, 00:55).
3. A word on Y-20 "WHO'S IN THERE?" (only Ambi can clear it).
4. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
5. Y-11: open the rights page for the 1938 photo.
6. Y-05 "Lovers": copyright decision for the pack.
7. Reconnect the T3 connection, then pick t3-code.
8. Give the swarm coordinator the handoff line the worker posted at 01:56.
9. Choose the cutting method. Look at one tile beside an approved one before any batch goes live. None is approved.
10. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
11. Google balance and voice cap: no decision on record.
12. Blackout tail: approve a re-encode, or accept the grey tail.
13. Formula migration go-ahead, live server restart, and the five failing tests (lead decision).
14. The 31 shared pictures and 96 bad pictures: restart the picture audit, or stop the batch line.
15. PR 229: no decision on record. Checks failing.







# Sheet of 18:30 EAT, Sun 13 Dec 2026

## Changed since the last sheet

As of 18:30 EAT, Sun 13 Dec 2026. Last sheet: 16:29 EAT, same day.

- Main head is now a9262caa (13 Dec 17:59 EAT, merge of PR 226). The last sheet had 9361369e (16:27 EAT).
- Merged to main since 16:29 EAT: PRs 221 to 226. They cover mobile Calendar and Ideas, a melanated depiction policy, Seals continuity, a Juju Lite 1.4.3 update icon and model picker, a 2-font lock, and a prompt upgrade. Claimed by title and commit. Not tested. Two commits claim the Critic blockers are closed. Not tested.
- Open: PR 227 (Ch1 to Ch2 continuity handoff), opened 18:20 EAT. Checks FAILURE and SKIPPED.
- Pull requests: 1 open, 59 merged, 0 closed. The last sheet said 0 open and 60 merged. The merged count fell by one. Not explained. Every PR still shows checks FAILURE and SKIPPED.
- Rust: 51,939 lines in 10 crates (was 49,651).
- Logged attempts: 600 kept (was 598), 77 reverted, 52 inconclusive.
- Mac load 4, 4, 4 (was 2, 4, 10). Transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Unchanged: spend $42.7546 over 14,659 calls; finish check 1 of 23; rooms drawn 0; APK files 1; whole-film runs on disk: none; newest film runs: none listed; decisions: 0.
- No new lead, worker or day-log message. Lead's newest is 06:50. Worker's newest is 01:56. Newest day-log entry is MUNGURA, 11:45 EAT.
- Not on record since then: any render, or any approval or publish by Ambi.

## What worked and what failed

Judged by whoever is named.

**Worked**
- Attempt 1 films stitched at readiness 100, with no picture reused across films (501 checked). Judged by the lead's own checks. No outside viewer has watched one. Two of the three were dismissed (see below).
- Fix round 1 (lead, 06:06): all 8 empty picture slots hold pictures the lead checked against their lines. Not judged by Ambi.
- Stitch in full mode (lead, 06:33 to 06:39): readiness 100, 0 fallback picks. Readiness is the engine's own score, not a judgment of the films.
- Voice: all 405 lines reused from saved recordings, $0.00 (lead).
- Refused-ring tile passed both reviewers and the phone-size read (lead, 01:46). Not published.
- Juju Lite shelf: 15 tiles live (worker, 01:56).

**Failed or open**
- Attempt 2 (Launch 4) stopped before render with 0 masters (lead, 06:50). Picture check flagged 43 in Red, 35 in Yellow, 18 in Orange. The lead reports 86 of 96 bad pictures sit in slots it never touched. The three films share 31 pictures.
- Yellow's 35 flags (lead, 06:40): 12 loose web matches, 7 loose metaphors, 6 wrong work by the right artist, 3 wrong era, 3 no overlap, 3 off-register, 1 dark face.
- Engine defects 19 to 30 logged. Fixes in PRs 197 to 201 are not verified by any render.
- Five tiles failed two reviewers on cut-out faults. Worker says the tool is fixed. Not verified.
- Half-man, half-woman figure failed a third try. Both readers see a goddess.
- Y-20 "WHO'S IN THERE?": a reviewer found line-drawn genitals at full size (worker, 01:56).
- Y-11: the rights page for the 1938 photo was never read.
- At 01:41 a swap moved red tile R-06 and six orange cut-outs aside. Not restored.
- Four pilot preview files were overwritten at 01:09. Not recovered.
- Main tests: five fail on clean main (TEHUTI, 14:28). Main has moved since; not re-run. Audit score 94, below 95 (TEHUTI, 15:54).

**Ambi's refusals** (his sense, not softened)
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. TEHUTI marked it fixed at 22:09. Not re-judged.
- 12 Dec, via lead: local-cutter batch rejected.
- Midnight 12 Dec, via lead: Y-25 and Y-31 rejected.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. The lead reported three 20½-minute films in Approvals (06:50). Not on disk. Two were dismissed in Juju Lite (MUNGURA, 11:45 EAT). Yellow is pending.
- Attempt 1 took 8 h 36 min for three films. Attempt 2 ran 2 h 03 min and made 0 masters (lead). That is not a speedup.
- Attempt 2 never got past the picture check. No frozen-frame, flash, loudness or black-frame result exists for it.
- Voice cost $0.00 because every recording was reused. The real Inworld balance was not checked.
- Batch 2 films: title-bar credits not rendered. Red and Yellow each end with one frozen second inside the fade to black. Fixing means re-encoding.
- Formula id migration not done.
- The three unfinished films block 724 pictures from future films. Sent by the lead; no decision on record.
- Main commits claim a new spoken-line prompt and a 2-font lock. Neither is tested on a film.

## Web app and rooms

- Merged since 16:29 EAT, claimed by title and commit, not tested: PR 221 mobile screens; PR 222 melanated depiction policy and DNA sync; PR 223 Seals continuity and 2-font lock; PR 224 update icon and live model picker; PR 225 interior lock, word highlight and texture; PR 226 prompt upgrade.
- Open: PR 227 (continuity handoff). Checks FAILURE and SKIPPED.
- Earlier merges, PRs 213 to 220, are still claimed by title only. Not re-tested.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).
- Thumbnail concept briefs wired (PR 196). Claimed; not tested.
- Rooms drawn: 0. Whether the live server runs the newest code is not on record. A server restart waits on the lead's decision.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- PR 217 (one-scan phone pairing, setup fix) merged 13 Dec. Claimed by title; not tested.
- No Mac app build shipped.
- Version is still unclear. main VERSION read 1.4.0 (earlier report). PRs 193 to 212 say 1.4.1. PR 217 says APK v1.4.2. PRs 223 to 225 say 1.4.3. Which one ships is not on record.

## Agents running now

- The live agent page did not answer. Running agents: unknown.
- Mac load 4, 4, 4. Transcripts in the last 10 minutes: 0.
- Lead: last report 06:50, Attempt 2 stopped. No later report.
- Worker: stopped all thumbnail work at 01:56. No report since.
- Worker's T3 connection lost its sign-in at 01:43. Blocked.
- Gemini fleet: took the thumbnail thread at 00:56. Status not on record.
- TEHUTI: last day-log entry 06:40 said Attempt 2 was in progress. The lead's 06:50 stop supersedes it.
- MUNGURA: 11:45 EAT entry on approvals. No later action on record.

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged.
- DeepSeek $11.1549 (7,340 ok, 23 failed; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $7.0847 (1,461 ok, 6 failed; last ok 12 Dec 16:39 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record on file; outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.
- Caps: the lead reads the meter as $42.7546 of $45.00. The worker says the pipeline pauses at $50 workspace and $25 channel caps. Not reconciled. No setting changes them.

## Broken, blocked or open

- Blocked: the worker's T3 connection lost its sign-in (01:43). The 19-picture cut-out order is built and not sent.
- Yellow holds lost in the fleet's newest yellow file: Y-20, Y-11, Y-25, Y-31 (worker, 01:56). Y-26 pending.
- Moved aside, not restored: R-06 and six orange cut-outs.
- Engine: batch crash and defects 19 to 30 logged. The Attempt 2 stop is unresolved.
- Approvals: Red and Orange dismissed in Juju Lite (MUNGURA, 11:45 EAT). No reason recorded. Who dismissed them is not on record. Their Attempt 2 rows stay in Editing, flagged. Yellow still pending. No approval or publish today.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Conflicts open: "no more image generation" against the Nano Banana cut-outs; the 12 Dec local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. Yellow's film in Approvals (about 20 minutes, per the lead; not on disk). Approve or reject. Red and Orange were dismissed, not approved. Say whether that stands.
2. Yes or no on Y-26 "STILL AWAKE" (lead, worker, 00:55).
3. A word on Y-20 "WHO'S IN THERE?" (only Ambi can clear it).
4. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
5. Y-11: open the rights page for the 1938 photo.
6. Y-05 "Lovers": copyright decision for the pack.
7. Reconnect the T3 connection, then pick t3-code.
8. Give the swarm coordinator the handoff line the worker posted at 01:56.
9. Choose the cutting method. Look at one tile beside an approved one before any batch goes live. None is approved.
10. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
11. Google balance and voice cap: no decision on record.
12. Blackout tail: approve a re-encode, or accept the grey tail.
13. Formula migration go-ahead, live server restart, and the five failing tests (lead decision).
14. The 31 shared pictures and 96 bad pictures: restart the picture audit, or stop the batch line.








# Sheet of 16:29 EAT, Sun 13 Dec 2026

## Changed since the last sheet

As of 16:29 EAT, Sun 13 Dec 2026. Last sheet: 14:28 EAT, same day.

- Main head is now 9361369e (13 Dec 16:27 EAT, PR #220). The last sheet had 6810b5eb (PR #211).
- Pull requests: 0 open, 60 merged (was 3 open, 57 merged). PRs 213, 214 and 215 now show as merged. Every merged PR still shows checks FAILURE and SKIPPED.
- Mac load 2, 4, 10 (was 11, 10, 11). Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Logged attempts: 598 kept (was 597), 77 reverted, 52 inconclusive.
- Unchanged: spend $42.7546 over 14,659 calls; finish check 1 of 23; Rust 49,651 lines in 10 crates; rooms drawn 0; APK files 1; whole-film runs on disk: none; newest film runs: none listed; decisions: 0.
- No new lead or worker message. The lead's newest is 06:50. The worker's newest is 01:56.
- Newest day-log entry: MUNGURA, 11:45 EAT. Two Attempt 1 films (Red, Orange) were dismissed in Juju Lite at 08:45Z. No reason recorded. Yellow still pending.
- Not on record since 06:50 (lead) or 11:45 (MUNGURA): any render, or any approval or publish by Ambi.

## What worked and what failed

Judged by whoever is named.

**Worked**
- Attempt 1 films stitched at readiness 100, with no picture reused across films (501 checked). Judged by the lead's own checks. No outside viewer has watched one.
- Fix round 1 (lead, 06:06): all 8 empty picture slots hold pictures the lead checked against their lines. Not judged by Ambi.
- Stitch in full mode (lead, 06:33 to 06:39): readiness 100, 0 fallback picks. Readiness is the engine's own score, not a judgment of the films.
- Voice: all 405 lines reused from saved recordings, $0.00 (lead).
- Refused-ring tile passed both reviewers and the phone-size read (lead, 01:46). Not published.
- Juju Lite shelf: 15 tiles live (worker, 01:56).

**Failed or open**
- Attempt 2 (Launch 4) stopped before render with 0 masters (lead, 06:50). Picture check flagged 43 in Red, 35 in Yellow, 18 in Orange. The lead reports 86 of 96 bad pictures sit in slots it never touched. The three films share 31 pictures. The rule is zero.
- Yellow's 35 flags (lead, 06:40): 12 loose web matches, 7 loose metaphors, 6 wrong work by the right artist, 3 wrong era, 3 no overlap, 3 off-register, 1 dark face.
- Engine defects 19 to 30 logged. Fixes in PRs 197 to 201 are not verified by any render.
- Five tiles failed two reviewers on cut-out faults. Worker says the tool is fixed. Not verified.
- Half-man, half-woman figure failed a third try. Both readers see a goddess.
- Y-20 "WHO'S IN THERE?": a reviewer found line-drawn genitals at full size (worker, 01:56).
- Y-11: the rights page for the 1938 photo was never read.
- At 01:41 a swap moved red tile R-06 and six orange cut-outs aside. Not restored.
- Four pilot preview files were overwritten at 01:09. Not recovered.
- Main tests: five fail on clean main (TEHUTI, 14:28). Main has moved since; not re-run. Audit score 94, below 95 (TEHUTI, 15:54).

**Ambi's refusals** (his sense, not softened)
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. TEHUTI marked it fixed at 22:09. Not re-judged.
- 12 Dec, via lead: local-cutter batch rejected.
- Midnight 12 Dec, via lead: Y-25 and Y-31 rejected.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none. The lead reported three 20½-minute films in Approvals (06:50). Not reconciled with disk. Two were dismissed in Juju Lite (MUNGURA, 11:45 EAT). Yellow is pending.
- Attempt 1 took 8 h 36 min for three films. Attempt 2 ran 2 h 03 min and made 0 masters (lead). That is not a speedup.
- Attempt 2 never got past the picture check. No frozen-frame, flash, loudness or black-frame result exists for it.
- Voice cost $0.00 because every recording was reused. The real Inworld balance was not checked.
- Batch 2 films: title-bar credits not rendered. Red and Yellow each end with one frozen second inside the fade to black. Fixing means re-encoding.
- The pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker).
- Formula id migration not done.
- The three unfinished films block 724 pictures from future films. Sent by the lead; no decision on record.

## Web app and rooms

- Since the last sheet, PRs 213 to 220 merged. They cover Channel DNA wiring, the Compound Brain backend, Channel DNA in the script engine, Visual Cinema, the phone APK, a studio cleanup, a 150-film Monte Carlo proof suite, and an Engine C forge. Claimed by title and commit. Not re-tested here. All show checks FAILURE and SKIPPED.
- Commit 9361369e claims PR 2 Critic blockers are closed. Claimed by commit; not tested.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).
- PR 196 wires thumbnail concept briefs into Ideas, Make Film, Link Video and Scriptwriter. Claimed by commit; not tested.
- Rooms drawn: 0. Whether the live server runs the newest code is not on record. A server restart waits on the lead's decision.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- PR 217 (one-scan phone pairing, setup fix) merged 13 Dec. Claimed by title; not tested.
- No Mac app build shipped.
- Version: main VERSION reads 1.4.0 (earlier report). PRs 193 to 212 say "Overlord 1.4.1". PR 217's title says "APK v1.4.2". Which one ships is not on record.

## Agents running now

- The live agent page did not answer. Running agents: unknown.
- Mac load 2, 4, 10. Transcripts in the last 10 minutes: 0.
- Lead: last report 06:50, Attempt 2 stopped. No later report.
- Worker: stopped all thumbnail work at 01:56. No report since.
- Worker's T3 connection lost its sign-in at 01:43. Blocked.
- Gemini fleet: took the thumbnail thread at 00:56. Status not on record.
- TEHUTI: last day-log entry 06:40, which says Attempt 2 is in progress. The lead's 06:50 stop supersedes it.
- MUNGURA: 11:45 EAT entry on approvals. No later action on record.

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged.
- DeepSeek $11.1549 (7,340 ok, 23 failed; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $7.0847 (1,461 ok, 6 failed; last ok 12 Dec 16:39 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Cap: the lead reads the meter as $42.7546 of $45.00.
- Nano Banana: no billing record on file; outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.

## Broken, blocked or open

- Blocked: the worker's T3 connection lost its sign-in (01:43). The 19-picture cut-out order is built and not sent.
- Yellow holds lost in the fleet's newest yellow file: Y-20, Y-11, Y-25, Y-31 (worker, 01:56). Y-26 pending.
- Moved aside, not restored: R-06 and six orange cut-outs.
- Engine: batch crash and defects 19 to 30 logged. The Attempt 2 stop is unresolved.
- Approvals: Red and Orange dismissed without a recorded reason (MUNGURA, 11:45 EAT). Who dismissed them is not on record. Their Attempt 2 rows stay in Editing, flagged for attention. No approval or publish today.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Conflicts open: "no more image generation" against the Nano Banana cut-outs; the 12 Dec local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. Watch Yellow's film in Approvals (about 20 minutes, per the lead; not on disk). Then approve or reject. Red and Orange were dismissed, not approved. Say whether that stands.
2. Yes or no on Y-26 "STILL AWAKE" (lead, worker, 00:55).
3. A word on Y-20 "WHO'S IN THERE?" (only Ambi can clear it).
4. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
5. Y-11: open the rights page for the 1938 photo.
6. Magritte "Lovers" (Y-05): copyright decision for the pack.
7. Reconnect the T3 connection in the lead's chat, then pick t3-code.
8. Give the swarm coordinator the handoff line the worker posted at 01:56.
9. Choose the cutting method. Look at one tile beside an approved one before any batch goes live. None is approved.
10. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
11. Google balance and voice cap: no decision on record.
12. Blackout tail: approve a re-encode, or accept the grey tail.
13. Formula migration go-ahead, live server restart, and the five failing tests (lead decision).
14. The 31 shared pictures and the 96 bad pictures: whether to restart the picture audit or stop the batch line.









# Sheet of 14:28 EAT, Sun 13 Dec 2026

## Changed since the last sheet

As of 14:28 EAT, Sun 13 Dec 2026. Last sheet: 12:27 EAT, same day.

- Newest message is the lead's at 06:50: Attempt 2 (Launch 4) stopped before render with 0 masters. Picture check flagged 43 in Red, 35 in Yellow, 18 in Orange. Lead reports 86 of 96 bad pictures sit in slots it never touched. Lead reports three 20½-minute films for Attempt 1 waiting in Approvals. Not reconciled with disk: no whole-film runs on disk.
- Day log MUNGURA, 11:45 EAT (newest log entry): Red and Orange Attempt 1 films were dismissed in Juju Lite from a local session at 08:45Z. No reason recorded. Yellow still pending. No approval or publish today. Recorded as seen, not explained.
- Main head is 6810b5eb (13 Dec 14:18, PR #211). Merged PRs now 57 by the 14:28 facts; the open PRs are 213, 214, 215, all with checks FAILURE and SKIPPED. Every merged PR still shows checks FAILURE and SKIPPED.
- Mac load: 11, 10, 11 (was 3, 3, 4). Agent transcripts written in the last 10 minutes: 0. Live agent page did not answer.
- Unchanged: spend $42.7546; finish check 1 of 23; logged attempts 597 kept, 77 reverted, 52 inconclusive; Rust 49,651 lines in 10 crates; rooms drawn 0; APK files 1; whole-film runs on disk: none.
- Not on record since 06:50 (lead) or 11:45 (MUNGURA): any render, any approval by Ambi.

## What worked and what failed

Judged by whoever is named.

**Worked**
- Attempt 1 films were stitched at readiness 100 with no picture reused across films (501 checked). Judged by the lead's own checks. No outside viewer has watched one.
- Fix round 1 (lead, 06:06): all 8 empty picture slots hold pictures the lead checked against their lines. Not judged by Ambi.
- Stitch in full mode (lead, 06:33 to 06:39): readiness 100, 0 fallback picks. Readiness is the engine's own score, not a judgment of the films.
- Voice: all 405 lines reused from saved recordings, $0.00 (lead).
- Refused-ring tile passed both reviewers and the phone-size read (lead, 01:46). Not published.
- Juju Lite shelf: 15 tiles live (worker, 01:56).

**Failed or open**
- Attempt 2 (Launch 4) stopped before render (lead, 06:50). Picture check flagged 43 in Red, 35 in Yellow, 18 in Orange. The three films share 31 pictures; the rule is zero.
- Yellow's 35 flags (lead, 06:40): 12 loose web matches, 7 loose metaphors, 6 wrong work by the right artist, 3 wrong era, 3 no overlap, 3 off-register, 1 dark face.
- Engine defects 19 to 30 logged. Fixes in PRs 197 to 201 are not verified by any render.
- Five tiles failed two reviewers on cut-out faults. Worker says the tool is fixed. Not verified.
- Half-man, half-woman figure failed a third try. Both readers see a goddess.
- Y-20 "WHO'S IN THERE?": a reviewer found line-drawn genitals at full size (worker, 01:56).
- Y-11: the rights page for the 1938 photo was never read.
- At 01:41 a swap moved red tile R-06 and six orange cut-outs aside. Not restored.
- The image tool paints or invents paint in about 4 in 10 cut-outs (TEHUTI, 19:24). Judged, not measured.
- Round 3 (TEHUTI, 20:28): R-14, O-17 and Y-15 failed. None went live.
- Four pilot preview files were overwritten at 01:09. Not recovered.
- Attempt 1 films: two dismissed in Juju Lite at 08:45Z (MUNGURA, 11:45 EAT). No reason recorded. Not explained.

**Ambi's refusals** (his sense, not softened)
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. TEHUTI marked it fixed at 22:09. Not re-judged.
- 12 Dec, via lead: local-cutter batch rejected.
- Midnight 12 Dec, via lead: Y-25 and Y-31 rejected.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none. Lead reports three 20½-minute films in Approvals. Not reconciled. Two of the three were dismissed in Juju Lite (MUNGURA, 11:45 EAT); Yellow is pending.
- Attempt 1 took 8 h 36 min for three films. Attempt 2 ran 2 h 03 min and made 0 masters (lead). That is not a speedup.
- Attempt 2 never got past the picture check. No frozen-frame, flash, loudness or black-frame result exists for it.
- Voice cost $0.00 because every recording was reused. The real Inworld balance was not checked.
- Batch 2 films: title-bar credits not rendered. Red and Yellow each end with one frozen second inside the fade to black. Fixing means re-encoding.
- The pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker).
- Formula id migration not done.

## Web app and rooms

- On main: PRs 158 to 196 merged, plus 197 to 212 merged since. Not re-tested here.
- PRs 213, 214, 215 open: Channel DNA wiring, Compound Brain backend, Channel DNA in script engine. Checks FAILURE and SKIPPED.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).
- PR 196 wires thumbnail concept briefs into Ideas, Make Film, Link Video and Scriptwriter. Claimed by commit; not tested.
- Known gaps (TEHUTI, 17:57): no live catalog route; packaging ignores chosen_slot; Settings says "Open 4-Step Setup"; header says "Formula 1.3".
- Packaging reply puts the film folder inside its video field (TEHUTI, 17:32).
- Rooms drawn: 0. Whether the live server runs the newest code: not on record. A server restart waits on the lead's decision.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- No Mac app build shipped.
- Version: main VERSION reads 1.4.0 (earlier report). PRs 193 to 212 say "Overlord 1.4.1". Which one ships is not on record. Some screens show 1.3.x (TEHUTI, 17:57).

## Agents running now

- The live agent page did not answer. Running agents: unknown.
- Mac load 11, 10, 11. Transcripts in the last 10 minutes: 0.
- Lead: last report 06:50, Attempt 2 stopped. No later report.
- Worker: stopped all thumbnail work at 01:56. No report since.
- Worker's T3 connection lost its sign-in at 01:43. Blocked.
- Gemini fleet: took the thumbnail thread at 00:56. Status not on record.
- TEHUTI: last day-log entry 06:40, which says Attempt 2 is in progress. The lead's 06:50 stop supersedes it.
- MUNGURA: 11:45 EAT entry on approvals. No later action on record.

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged.
- DeepSeek $11.1549 (7,340 ok, 23 failed; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $7.0847 (1,461 ok, 6 failed; last ok 12 Dec 16:39 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Cap: the lead reads the meter as $42.7546 of $45.00.
- Nano Banana: no API key on record; billing unknown; outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.

## Broken, blocked or open

- Blocked: the worker's T3 connection lost its sign-in (01:43). The 19-picture cut-out order is built and not sent.
- Yellow holds lost in the fleet's newest yellow file: Y-20, Y-11, Y-25, Y-31 (worker, 01:56). Y-26 pending.
- Moved aside, not restored: R-06 and six orange cut-outs.
- Seals: none approved (manifest ambi_approved false, TEHUTI, 19:24). Held: Y-05 Magritte (copyright), R-16, R-07 (nudity), R-24 (invented snake), R-29, R-08. Y-12 was live at 19:26 with a quarter of its figure past the scan edge. Status not on record.
- Engine: batch crash and defects 19 to 30 logged. The Attempt 2 stop is unresolved.
- Open with the Overlord: the three unfinished films block 724 pictures from future films. Sent by the lead; no decision on record.
- Approvals: Red and Orange dismissed without a recorded reason (MUNGURA, 11:45 EAT). Who dismissed them is not on record.
- Main tests: five fail on clean main (TEHUTI, 14:28). Audit score 94, below 95 (TEHUTI, 15:54).
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Conflicts open: "no more image generation" against the Nano Banana cut-outs; the 12 Dec local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. Watch Yellow's film in Approvals, about 20 minutes. Then approve or reject. Red and Orange were dismissed, not approved; say whether that stands.
2. Yes or no on Y-26 "STILL AWAKE" (lead, worker, 00:55).
3. A word on Y-20 "WHO'S IN THERE?" (only Ambi can clear it).
4. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
5. Y-11: open the rights page for the 1938 photo.
6. Reconnect the T3 connection in the lead's chat, then pick t3-code.
7. Give the swarm coordinator the handoff line the worker posted at 01:56.
8. Choose the cutting method. Look at one tile beside an approved one before any batch goes live. None is approved yet.
9. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
10. Google balance and voice cap: no decision on record.
11. Blackout tail: approve a re-encode, or accept the grey tail.
12. Magritte "Lovers" (Y-05): copyright decision for the pack.
13. Formula migration go-ahead, live server restart, and the five failing tests (lead decision).
14. The 31 shared pictures and the 96 bad pictures: whether to restart the picture audit or stop the batch line.










# Sheet of 12:27 EAT, Sun 13 Dec 2026

## Changed since the last sheet

As of 12:27 EAT, Sun 13 Dec 2026. Last sheet: 10:26 EAT, same day.

- The newest message is the lead's, at 06:50. It stopped Launch 4 before render with 0 masters. The TEHUTI day-log entry (06:40) said the render was open. The lead's 06:50 stop supersedes it.
- Main head is a7ee8efd (13 Dec 07:46, PR #201). Merged PRs run 142 to 201, which is 60. Every merged PR still shows checks FAILURE and SKIPPED.
- Mac load: 3, 3, 4 (was 12, 12, 11). Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Unchanged: spend $42.7546; finish check 1 of 23; logged attempts 596 kept, 77 reverted, 52 inconclusive; Rust 46,131 lines in 10 crates; rooms drawn 0; APK files 1; whole-film runs on disk: none.
- Not on record since 06:50: any new message, any render, any approval.

## What worked and what failed

Judged by whoever is named.

**Worked**
- Fix round 1 (lead, 06:06): all 8 empty picture slots hold pictures the lead checked against their lines. Not judged by Ambi.
- Stitch in full mode (lead, 06:33 to 06:39): readiness 100, 0 fallback picks. Readiness is the engine's own score, not a judgment of the films.
- Voice: all 405 lines reused from saved recordings, $0.00 (lead).
- Attempt 1's three films, about 20½ minutes each, with no picture reused across films (501 checked). Judged by the lead's and worker's own checks. No outside viewer has watched one. Waiting in Approvals, per the lead. Not reconciled with the disk count (see below).
- Refused-ring tile passed both reviewers and the phone-size read (lead, 01:46). Not published.
- Juju Lite shelf: 15 tiles live (worker, 01:56).

**Failed or open**
- Launch 4 stopped before render (lead, 06:50). The picture check flagged 43 pictures in Red, 35 in Yellow and 18 in Orange as not matching their lines. The three films share 31 pictures; the rule is zero. The lead says 86 of the 96 bad pictures sit in slots it never touched.
- Yellow's 35 flags (lead, 06:40): 12 loose web matches, 7 loose metaphors, 6 wrong work by the right artist, 3 wrong era, 3 no overlap, 3 off-register, 1 dark face. Red and Orange: counts only.
- Engine defects 19 to 30 logged. Fixes in PRs 197 to 201 are not verified by any render.
- Five tiles failed two reviewers on cut-out faults. The worker says the tool is fixed. Not verified.
- Half-man, half-woman figure failed a third try. Both readers see a goddess.
- Y-20 "WHO'S IN THERE?": a reviewer found line-drawn genitals at full size (worker, 01:56).
- Y-11: the rights page for the 1938 photo was never read.
- At 01:41 a swap moved red tile R-06 and six orange cut-outs aside. Not restored.
- The image tool paints or invents paint in about 4 in 10 cut-outs (TEHUTI, 19:24). Judged, not measured.
- Round 3 (TEHUTI, 20:28): R-14, O-17 and Y-15 failed. None went live.
- Four pilot preview files were overwritten at 01:09. Not recovered.

**Ambi's refusals** (his sense, not softened)
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. TEHUTI marked it fixed at 22:09. Not re-judged.
- 12 Dec, via lead: local-cutter batch rejected.
- Midnight 12 Dec, via lead: Y-25 and Y-31 rejected.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none (FACTS). The lead reports three 20½-minute films waiting in Approvals. Not reconciled.
- Attempt 1 took 8 h 36 min for three films. Launch 4 ran 2 h 03 min and made 0 masters (lead). That is not a speedup.
- Launch 4 never got past the picture check. No frozen-frame, flash, loudness or black-frame result exists for it.
- Voice cost $0.00 because every recording was reused. The real Inworld balance was not checked.
- Batch 2 films: title-bar credits not rendered. Red and Yellow each end with one frozen second inside the fade to black. Fixing means re-encoding.
- The pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker).
- Formula id migration not done.

## Web app and rooms

- On main: PRs 158 to 196 merged. Not re-tested here. PRs 197 to 201 touch the film engine and batch code, not the rooms.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).
- PR 196 wires thumbnail concept briefs into Ideas, Make Film, Link Video and Scriptwriter. Claimed by commit; not tested.
- Known gaps (TEHUTI, 17:57): no live catalog route; packaging ignores chosen_slot; Settings says "Open 4-Step Setup"; header says "Formula 1.3".
- Packaging reply puts the film folder inside its video field (TEHUTI, 17:32).
- Rooms drawn: 0. Whether the live server runs the newest code: not on record. A server restart waits on the lead's decision.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- No Mac app build shipped.
- Version: main VERSION reads 1.4.0 (earlier report). PRs 193 to 201 say "Overlord 1.4.1". Which one ships is not on record. Some screens show 1.3.x (TEHUTI, 17:57).

## Agents running now

- The live agent page did not answer. Running agents: unknown.
- Mac load 3, 3, 4. Transcripts in the last 10 minutes: 0.
- Lead: last report 06:50, launch 4 stopped. Its stated next step is to watch Red's film in Approvals. No later report.
- Worker: stopped all thumbnail work at 01:56. No report since.
- Worker's T3 connection lost its sign-in at 01:43. Blocked.
- Gemini fleet: took the thumbnail thread at 00:56. Status not on record. Three image-agent processes with a local cutter were running at 01:49.
- TEHUTI: last day-log entry 06:40, which says launch 4 is in progress. The lead's 06:50 stop supersedes it.

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged.
- DeepSeek $11.1549 (7,340 ok, 23 failed; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $7.0847 (1,461 ok, 6 failed; last ok 12 Dec 16:39 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Cap: the lead reads the meter as $42.7546 of $45.00.
- Nano Banana: no API key on record; billing unknown; outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.

## Broken, blocked or open

- Blocked: the worker's T3 connection lost its sign-in (01:43). The 19-picture cut-out order is built and not sent.
- Yellow holds lost in the fleet's newest yellow file: Y-20, Y-11, Y-25, Y-31 (worker, 01:56). Y-26 pending.
- Moved aside, not restored: R-06 and six orange cut-outs.
- Seals: none approved (manifest ambi_approved false, TEHUTI, 19:24). Held: Y-05 Magritte (copyright), R-16, R-07 (nudity), R-24 (invented snake), R-29, R-08. Y-12 was live at 19:26 with a quarter of its figure past the scan edge. Status not on record.
- Engine: batch crash and defects 19 to 30 logged. The launch 4 stop is unresolved.
- Open with the Overlord: the three unfinished films block 724 pictures from future films. Sent by the lead; no decision on record.
- Main tests: five fail on clean main (TEHUTI, 14:28). Audit score 94, below 95 (TEHUTI, 15:54).
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Conflicts open: "no more image generation" against the Nano Banana cut-outs; the 12 Dec local-cutter rejection against "whatever tools"; no whole-film runs on disk against three films said to be in Approvals.

## Waiting on Ambi

1. Watch Red's film in Approvals, about 20 minutes (lead, 06:50). Then approve or reject Attempt 1's Red, Yellow and Orange.
2. Yes or no on Y-26 "STILL AWAKE" (lead, worker, 00:55).
3. A word on Y-20 "WHO'S IN THERE?" (only Ambi can clear it).
4. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
5. Y-11: open the rights page for the 1938 photo.
6. Reconnect the T3 connection in the lead's chat, then pick t3-code.
7. Give the swarm coordinator the handoff line the worker posted at 01:56.
8. Choose the cutting method. Look at one tile beside an approved one before any batch goes live. None is approved yet.
9. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
10. Google balance and voice cap: no decision on record.
11. Blackout tail: approve a re-encode, or accept the grey tail.
12. Magritte "Lovers" (Y-05): copyright decision for the pack.
13. Formula migration go-ahead, live server restart, and the five failing tests (lead decision).











# Sheet of 10:26 EAT, Sun 13 Dec 2026

## Changed since the last sheet

As of 10:26 EAT, Sun 13 Dec 2026. Last sheet: 08:25 EAT, same day.

- Nothing new is on record since 08:25. The newest message is the lead's, at 06:50. The newest day-log entry is TEHUTI's, at 06:40. It still says the render was open. The lead's 06:50 stop replaces that.
- Main head is still a7ee8efd. The list of merged PRs runs from 142 to 201, which is 60. That matches the FACTS count, so the earlier count conflict is settled. Every merged PR still shows checks FAILURE and SKIPPED.
- Mac load: 12, 12, 11 (was 15, 14, 14). Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Launch 4 is still stopped at 06:50 with 0 masters (lead).
- Unchanged: spend $42.7546; finish check 1 of 23; logged attempts 596 kept, 77 reverted, 52 inconclusive; Rust 46,131 lines in 10 crates; rooms drawn 0; APK files 1; whole-film runs on disk: none.

## What worked and what failed

Judged by whoever is named.

**Worked**
- Fix round 1 (lead, 06:06): all 8 empty picture slots hold pictures the lead checked against their lines. Not judged by Ambi.
- Stitch in full mode (lead, 06:33 to 06:39): readiness 100, 0 fallback picks. Readiness is the engine's own score, not a judgment of the films.
- Voice: all 405 lines reused from saved recordings, $0.00 (lead).
- Attempt 1's three films, about 20½ minutes each, with no picture reused across films (501 checked). Judged by the lead's and worker's own checks. No outside viewer has watched one. Waiting in Approvals.
- Refused-ring tile passed both reviewers and the phone-size read (lead, 01:46). Not published.
- Juju Lite shelf: 15 tiles live (worker, 01:56).

**Failed or open**
- Launch 4 stopped before render (lead, 06:50). The picture check flagged 43 pictures in Red, 35 in Yellow and 18 in Orange as not matching their lines. The three films share 31 pictures; the rule is zero. The lead says 86 of the 96 bad pictures sit in slots it never touched.
- Yellow's 35 flags (lead, 06:40): 12 loose web matches, 7 loose metaphors, 6 wrong work by the right artist, 3 wrong era, 3 no overlap, 3 off-register, 1 dark face. Red and Orange: counts only.
- Engine defects 19 to 30 logged. Fixes in PRs 197 to 201 are not verified by any render.
- Five tiles failed two reviewers on cut-out faults. The worker says the tool is fixed. Not verified.
- Half-man, half-woman figure failed a third try. Both readers see a goddess.
- Y-20 "WHO'S IN THERE?": a reviewer found line-drawn genitals at full size (worker, 01:56).
- Y-11: the rights page for the 1938 photo was never read.
- At 01:41 a swap moved red tile R-06 and six orange cut-outs aside. Not restored.
- The image tool paints or invents paint in about 4 in 10 cut-outs (TEHUTI, 19:24). Judged, not measured.
- Round 3 (TEHUTI, 20:28): R-14, O-17 and Y-15 failed. None went live.
- Four pilot preview files were overwritten at 01:09. Not recovered.

**Ambi's refusals** (his sense, not softened)
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. TEHUTI marked it fixed at 22:09. Not re-judged.
- 12 Dec, via lead: local-cutter batch rejected.
- Midnight 12 Dec, via lead: Y-25 and Y-31 rejected.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none (FACTS). The lead reports three 20½-minute films waiting in Approvals. Not reconciled.
- Attempt 1 took 8 h 36 min for three films. Launch 4 ran 2 h 03 min and made 0 masters (lead). That is not a speedup.
- Launch 4 never got past the picture check. No frozen-frame, flash, loudness or black-frame result exists for it.
- Voice cost $0.00 because every recording was reused. The real Inworld balance was not checked.
- Batch 2 films: title-bar credits not rendered. Red and Yellow each end with one frozen second inside the fade to black. Fixing means re-encoding.
- The pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker).
- Formula id migration not done.

## Web app and rooms

- On main: PRs 158 to 196 merged. Not re-tested here. PRs 197 to 201 touch the film engine and batch code, not the rooms.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).
- PR 196 wires thumbnail concept briefs into Ideas, Make Film, Link Video and Scriptwriter. Claimed by commit; not tested.
- Known gaps (TEHUTI, 17:57): no live catalog route; packaging ignores chosen_slot; Settings says "Open 4-Step Setup"; header says "Formula 1.3".
- Packaging reply puts the film folder inside its video field (TEHUTI, 17:32).
- Rooms drawn: 0. Whether the live server runs the newest code: not on record. A server restart waits on the lead's decision.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- No Mac app build shipped.
- Version: main VERSION reads 1.4.0 (earlier report). PRs 193 to 201 say "Overlord 1.4.1". Which one ships is not on record. Some screens show 1.3.x (TEHUTI, 17:57).

## Agents running now

- The live agent page did not answer. Running agents: unknown.
- Mac load 12, 12, 11. Transcripts in the last 10 minutes: 0.
- Lead: last report 06:50, launch 4 stopped. Its stated next step is to watch Red's film in Approvals. No later report.
- Worker: stopped all thumbnail work at 01:56. No report since.
- Worker's T3 connection lost its sign-in at 01:43. Blocked.
- Gemini fleet: took the thumbnail thread at 00:56. Status not on record. Three image-agent processes with a local cutter were running at 01:49.
- TEHUTI: last day-log entry 06:40, which says launch 4 is in progress. The lead's 06:50 stop supersedes it.

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged.
- DeepSeek $11.1549 (7,340 ok, 23 failed; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $7.0847 (1,461 ok, 6 failed; last ok 12 Dec 16:39 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Cap: the lead reads the meter as $42.7546 of $45.00.
- Nano Banana: no API key on record; billing unknown; outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.

## Broken, blocked or open

- Blocked: the worker's T3 connection lost its sign-in (01:43). The 19-picture cut-out order is built and not sent.
- Yellow holds lost in the fleet's newest yellow file: Y-20, Y-11, Y-25, Y-31 (worker, 01:56). Y-26 pending.
- Moved aside, not restored: R-06 and six orange cut-outs.
- Seals: none approved (manifest ambi_approved false, TEHUTI, 19:24). Held: Y-05 Magritte (copyright), R-16, R-07 (nudity), R-24 (invented snake), R-29, R-08. Y-12 was live at 19:26 with a quarter of its figure past the scan edge. Status not on record.
- Engine: batch crash and defects 19 to 30 logged. The launch 4 stop is unresolved.
- Open with the Overlord: the three unfinished films block 724 pictures from future films. Sent by the lead; no decision on record.
- Main tests: five fail on clean main (TEHUTI, 14:28). Audit score 94, below 95 (TEHUTI, 15:54).
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Conflicts open: "no more image generation" against the Nano Banana cut-outs; the 12 Dec local-cutter rejection against "whatever tools"; no whole-film runs on disk against three films said to be in Approvals.

## Waiting on Ambi

1. Watch Red's film in Approvals, about 20 minutes (lead, 06:50). Then approve or reject Attempt 1's Red, Yellow and Orange.
2. Yes or no on Y-26 "STILL AWAKE" (lead, worker, 00:55).
3. A word on Y-20 "WHO'S IN THERE?" (only Ambi can clear it).
4. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
5. Y-11: open the rights page for the 1938 photo.
6. Reconnect the T3 connection in the lead's chat, then pick t3-code.
7. Give the swarm coordinator the handoff line the worker posted at 01:56.
8. Choose the cutting method. Look at one tile beside an approved one before any batch goes live. None is approved yet.
9. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
10. Google balance and voice cap: no decision on record.
11. Blackout tail: approve a re-encode, or accept the grey tail.
12. Magritte "Lovers" (Y-05): copyright decision for the pack.
13. Formula migration go-ahead, live server restart, and the five failing tests (lead decision).












# Sheet of 08:25 EAT, Sun 13 Dec 2026

## Changed since the last sheet

As of 08:25 EAT, Sun 13 Dec 2026. Last sheet: 06:22 EAT, same day.

- **Main:** head a7ee8efd (was 7b282fcf). Commits show PR 201 merged at 07:46 EAT. Its message claims a pick and audit fit, a cross-film claim ledger, dHash 24, and a failed-film index release (defects 24 to 33). A follow-up commit at 07:34 claims six blockers closed. Not tested here. All merged PRs still show checks FAILURE and SKIPPED.
- **PR count:** FACTS still reads 60 merged, 0 open. The PR list includes #201 as merged. Not reconciled.
- **Launch 4 stopped (lead, 06:50).** This replaces "running since 06:18." Nothing rendered. The lead made 0 masters. The engine's picture check flagged 43 pictures in Red, 35 in Yellow and 18 in Orange as not matching their lines. The three films share 31 pictures; the rule is zero. The lead says 86 of the 96 bad pictures sit in slots it never touched. Run time 2 h 03 min. Voice $0.00.
- **Blocked film pictures:** the lead reports the three unfinished films block 724 pictures from future films. It sent this to the Overlord and changed nothing.
- **Mac load:** 15, 14, 14 (was 9, 7, 5). Agent transcripts in the last 10 minutes: 0. The live agent page did not answer.
- **Unchanged:** spend total, finish check (1 of 23), logged attempts (596 kept, 77 reverted, 52 inconclusive), Rust (46,131 lines in 10 crates), rooms drawn (0), APK files (1).
- **Newest messages:** lead 06:50. Worker 01:56. No new message from Ambi on record.

## What worked and what failed

Judged by whoever is named.

**Worked:**
- Fix round 1 (lead, 06:06): all 8 empty picture slots hold pictures the lead checked against their lines. Not judged by Ambi.
- Stitch in full mode (lead, 06:33 to 06:39): Red 141 shots, Yellow 144, Orange 141, readiness 100, 0 fallback picks. Readiness is the engine's own score.
- Voice cache: all 405 lines reused, $0.00 (lead).
- Attempt 1's three 20½-minute films at -14.2 LUFS, no picture reused across films (501 checked). Judged by the worker's and lead's own checks. No outside viewer has watched one. Waiting in Approvals.
- Refused-ring tile passed both reviewers and the phone-size read (lead, 01:46). Not published.
- Shelf: 15 tiles live (worker, 01:56).

**Failed or open:**
- Launch 4 stopped before render (lead, 06:50). See Changed.
- Yellow picture audit (lead, 06:40): 35 flags. 12 loose web matches, 7 loose metaphors, 6 wrong work by the right artist, 3 wrong era, 3 no overlap, 3 off-register, 1 dark face.
- Red and Orange audit results: not on record beyond the counts above.
- Engine defects 19 to 30 logged. Fixes in PRs 197 to 201 are not verified by a render.
- Five tiles failed the two-reviewer check on cut-out faults. The worker says the tool is fixed. Not verified.
- Half-man, half-woman figure failed a third try. Both readers see a goddess.
- Y-20 "WHO'S IN THERE?": a reviewer found line-drawn genitals at full size (worker, 01:56). Only Ambi can clear it.
- Y-11: rights page for the 1938 photo never read.
- At 01:41 the worker swapped pictures on 19 rows. That moved one red tile (R-06) and six orange cut-outs aside. Not restored.
- Image tool repaints or invents paint in about 4 in 10 cut-outs (TEHUTI, 19:24). Judged, not measured.
- Round 3 (TEHUTI, 20:28): R-14, O-17 and Y-15 failed. None went live.
- Four pilot preview files overwritten at 01:09. Not recovered.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?" Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow, Orange. Fixed 22:09.
- 12 Dec, via lead: local-cutter batch rejected.
- Midnight 12 Dec, via lead: Y-25 and Y-31 rejected.
- Undated, via lead: "no more image generation". Wave 2 ran on Nano Banana from 20:51. No record that Ambi allowed it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none (FACTS). This conflicts with the lead and worker, who report three 20½-minute films waiting in Approvals. Not reconciled.
- Launch 4 gates were never run past the picture audit. No frozen-frame, flash, loudness or black-frame result exists.
- Locked titles (TEHUTI, 16:20): RED "Worst Enemy… Alone"; ORANGE "Size You Up…"; YELLOW "Never Seen Your Own Face".
- Batch 2 films: title-bar credits not rendered. Red and Yellow each end with one frozen second inside the fade to black. Fixing means re-encoding.
- Attempt 2 elapsed 2 h 03 min with no output. Attempt 1 took 8 h 36 min for three films (lead, 06:50).
- Pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker).
- Formula id migration not done.

## Web app and rooms

- On main: PRs 158 to 196 merged. Not re-tested here. PRs 197 to 201 touch the film engine and batch code, not the rooms.
- Juju Lite shelf: 15 tiles live. Harvester enforces a 50% European cap (PR 187).
- PR 196 wires thumbnail concept briefs into Ideas, Make Film, Link Video and Scriptwriter. Claimed by commit; not tested.
- Known gaps (TEHUTI, 17:57): no live catalog route; packaging ignores chosen_slot; Settings says "Open 4-Step Setup"; header says "Formula 1.3".
- Packaging reply puts the film folder inside its video field (TEHUTI, 17:32).
- Whether the live server runs the newest code: not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Emulator run (lead, 24 Nov): 19 checks passed, 3 failed. Paused.
- No Mac app build shipped.
- Version: main VERSION is 1.4.0 (earlier report). PRs 193 to 201 say "Overlord 1.4.1". Which ships is not on record. Some screens show 1.3.x (TEHUTI, 17:57).

## Agents running now

- Live agent page did not answer. Running agents: unknown.
- Mac load 15, 14, 14. Transcripts in the last 10 minutes: 0.
- Lead: launch 4 stopped at 06:50. Its stated next step is to watch Red's film in Approvals. No later report.
- Worker: stopped all thumbnail work at 01:56. No report since.
- Gemini fleet: took the thumbnail thread at 00:56 (worker). Status not on record. Three image-agent processes with a local cutter were running at 01:49.

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged.
- DeepSeek $11.1549 (7,340 ok, 23 failed; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $7.0847 (1,461 ok, 6 failed; last ok 12 Dec 16:39 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Cap: the lead reads the meter as $42.7546 of $45.00. Earlier note: voice cap $41.44 of $45, raised from $40 with no recorded reason (TEHUTI, 16:20).
- Nano Banana: no API key on record; billing unknown; outside the ledger. Wave 2 ran on it.

## Broken, blocked or open

- **Blocked:** the worker's T3 connection lost its sign-in (01:43). The 19-picture cut-out order is built and not sent.
- **Yellow holds lost** in the fleet's newest yellow file: Y-20, Y-11, Y-25, Y-31 (worker, 01:56). Y-26 still pending.
- **Moved aside, not restored:** R-06 and six orange cut-outs.
- **Seals:** none approved (manifest ambi_approved false, TEHUTI, 19:24). Held: Y-05 Magritte (copyright), R-16, R-07 (nudity), R-24 (invented snake), R-29, R-08. Y-12 was live at 19:26 with a quarter of its figure past the scan edge. Status not on record.
- **Engine:** batch crash and defects 19 to 30 logged. The lead's 06:50 stop is unresolved; the Overlord has the 724-picture block question.
- **Main tests:** five fail on clean main (TEHUTI, 14:28). Audit score 94, below 95 (TEHUTI, 15:54).
- **RedSeal quotes:** 5 of 6 do not match the named edition (lead, earlier report).
- **Conflicts:** "no more image generation" against Nano Banana cut-outs; the 12 Dec local-cutter rejection against "whatever tools"; no whole-film runs on disk against three films said to be in Approvals; PR count 60 against PR 201 merged.

## Waiting on Ambi

1. Yes or no on Y-26 "STILL AWAKE" (lead, worker, 00:55).
2. A word on Y-20 "WHO'S IN THERE?" (only Ambi can clear it).
3. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
4. Y-11: open the rights page for the 1938 photo.
5. Reconnect the T3 connection in the lead's chat, then pick t3-code.
6. Give the swarm coordinator the handoff line the worker posted at 01:56.
7. Choose the cutting method. Look at one tile beside an approved one before any batch goes live.
8. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
9. Approve or reject Attempt 1's Red, Yellow and Orange in Approvals. Watch one in full.
10. Google balance and voice cap: no decision on record.
11. Blackout tail: approve a re-encode, or accept the grey tail.
12. Magritte "Lovers" (Y-05): copyright decision for the pack.
13. Formula migration go-ahead, live server restart, and the five failing tests (lead decision).













# Sheet of 06:22 EAT, Sun 13 Dec 2026

## Changed since the last sheet

As of 06:22 EAT, Sun 13 Dec 2026. Last sheet: 04:21 EAT, same day.

- **Main:** head 7b282fcf (was f661b3b6). The commit list shows PRs 197 to 200 merged between 04:30 and 05:45 EAT. Their messages claim: a cut-flash scanner hang fixed (197), cut-flash fade ramps calibrated (198), batch code takes the fingerprint ledger and the pinned renderer (199), and a harvest load race closed with wider re-search for empty slots (200). Not tested here. All merged PRs still show checks FAILURE and SKIPPED.
- **PR count:** FACTS still reads 60 merged, 0 open. That does not match the commit list. Not reconciled.
- **Rust:** unchanged, 46,131 lines in 10 crates.
- **Mac load:** 9, 7, 5 (was 3, 3, 2). Agent transcripts in the last 10 minutes: 0. The live agent page did not answer.
- **Batch 2 re-run (lead):** three new films (Red, Yellow, Orange). Launched four times, 04:54 to 06:18 EAT. Launches 1 and 3 stopped. Launch 2 stopped at 05:33 with 8 empty picture slots. Launch 4 started 06:18 and is running. Nothing rendered yet. The lead planned not to overwrite the three films awaiting approval.
- **Voice:** $0.00 spent. All 405 voice lines came from the saved cache (lead, 04:58).
- **Unchanged:** spend total, finish check (1 of 23), whole-film runs on disk (none), logged attempts (596 kept, 77 reverted, 52 inconclusive).
- **Newest messages:** lead 06:18, worker 01:56. No new message from Ambi on record.

## What worked and what failed

**Worked** (judged by whoever is named):
- Voice cache: 135 of 135, 136 of 136 and 134 of 134 lines hit (lead, 04:58).
- All 8 empty picture slots refilled with pictures the lead checked against their lines (lead, 06:06). Not judged by Ambi.
- Dry check: a failed film did not hang the others, and the clock file was written (lead, 04:53). The film step was stubbed.
- Red's cut-out fault traced: the stitch default "check" mode had no folder to read. Full mode is the fix (lead, 06:18). Not yet proven by a render.
- Batch 2 films from before: three 20½-minute films at -14.2 LUFS, no picture reused across films (501 checked). Judged by the worker's own checks. No outside viewer has watched one.
- Refused-ring tile passed both reviewers and the phone-size read (lead, 01:46). Not published.
- Coffin tile Y-26 "STILL AWAKE" passes both checks with its words whole (worker, 00:55). Held for Ambi.
- Wave 2: 60 of 64 cut-outs back (TEHUTI, 23:23). Not reviewed.

**Failed or open:**
- Batch route crash: it passes a setting the film step does not accept (lead, 04:43). Engine defects 19 to 30 are logged in the defects file.
- Re-search pass 1b filled slots with pictures that did not fit their lines (interior photos under a playing-card line). Logged as defects 24 to 27 (lead, 05:58).
- Launch 3 stopped at Yellow: shot ch4_s20 had no usable picture left (lead, 06:08).
- Five tiles failed the two-reviewer check on cut-out faults. The cut-out tool ate thin parts. Worker says fixed in the tool.
- Half-man, half-woman figure failed a third try. Both readers see a goddess.
- Y-20 "WHO'S IN THERE?": a reviewer found line-drawn genitals at full size (worker, 01:56). Only Ambi can clear it.
- Y-11: rights page for the 1938 photo never read.
- At 01:41 the worker swapped pictures on 19 rows. That moved one red tile (R-06) and six orange cut-outs aside. Not restored.
- Image tool repaints or invents paint in about 4 in 10 cut-outs (TEHUTI, 19:24). Judged, not measured.
- Round 3 (TEHUTI, 20:28): R-14, O-17 and Y-15 failed. None went live.
- Batch 3 did not run (worker, 00:51).
- Four pilot preview files were overwritten at 01:09 by a test click. Not recovered.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?" Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow, Orange. Fixed 22:09.
- 12 Dec, via lead: local-cutter batch rejected.
- Midnight 12 Dec, via lead: Y-25 and Y-31 rejected.
- Undated, via lead: "no more image generation". Wave 2 ran on Nano Banana from 20:51. No record that Ambi allowed it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none (FACTS, 06:22).
- Batch 2 re-run gates, as the lead set them: picture audit and cross-film duplicate check before render; after render, frozen-frame, flash, loudness, black-frame brightness and a still per shot checked by eye. No gate result reported yet.
- Usable pictures before launch 3: Orange 867, Red 874, Yellow 904 (lead, 06:07).
- Batch 2 films: title-bar credits not rendered (22:09). Line-fit pass not on record. Red and Yellow each end with one frozen second inside the planned fade to black. Fixing means re-encoding.
- Locked titles (TEHUTI, 16:20): RED "Worst Enemy… Alone"; ORANGE "Size You Up…"; YELLOW "Never Seen Your Own Face".
- Timing: about 8 h 36 min from start to clean films (worker). Lead's re-run: 1 h 36 min elapsed at 06:18, nothing rendered.
- Pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker).
- Formula id migration not done.

## Web app and rooms

- On main: PRs 158 to 196 merged (last sheet). Not re-tested here. PRs 197 to 200 touch the film engine and batch code, not the rooms.
- Juju Lite shelf: 15 tiles live (lead, 01:56). Harvester enforces a 50% European cap (PR 187).
- PR 196 wires thumbnail concept briefs into Ideas, Make Film, Link Video and Scriptwriter. Claimed by commit; not tested.
- Known gaps (TEHUTI, 17:57): no live catalog route; packaging ignores chosen_slot; Settings says "Open 4-Step Setup"; header says "Formula 1.3".
- Packaging reply puts the film folder inside its video field (TEHUTI, 17:32).
- Whether the live server runs the newest code: not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Emulator run (lead, 24 Nov): 19 checks passed, 3 failed. Paused.
- No Mac app build shipped.
- Version: main VERSION is 1.4.0 (earlier report). PRs 193 to 195 say "Overlord 1.4.1". Which one ships is not on record. Some screens still show 1.3.x (TEHUTI, 17:57).

## Agents running now

- Live agent page did not answer. Running agents: unknown.
- Mac load 9, 7, 5. Transcripts in the last 10 minutes: 0.
- Lead: launch 4 running since 06:18. No report after that.
- Worker: stopped all thumbnail work at 01:56.
- Gemini fleet: took the thumbnail thread at 00:56 (worker). Status not on record. Three image-agent processes with a local cutter were running at 01:49.
- Batch 2 workers: finished (00:51).

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged.
- DeepSeek $11.1549 (7,340 ok, 23 failed; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $7.0847 (1,461 ok, 6 failed; last ok 12 Dec 16:39 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Cap: the lead reads the meter as $42.7546 of $45.00. Earlier note: voice cap $41.44 of $45, raised from $40 with no recorded reason (TEHUTI, 16:20).
- Nano Banana: plan route, no API key, billing unknown, outside the ledger. Wave 2 ran on it.

## Broken, blocked or open

- **Blocked:** the worker's T3 connection lost its sign-in (01:43). The 19-picture cut-out order is built and not sent.
- **Yellow holds lost** in the fleet's newest yellow file: Y-20, Y-11, Y-25, Y-31 (worker, 01:56). Y-26 still pending.
- **Moved aside, not restored:** R-06 and six orange cut-outs.
- **Seals:** none approved (manifest ambi_approved false, TEHUTI, 19:24). Held: Y-05 Magritte (copyright), R-16, R-07 (nudity), R-24 (invented snake), R-29, R-08. Y-12 was live at 19:26 with a quarter of its figure past the scan edge. Status not on record.
- **Main tests:** five fail on clean main (TEHUTI, 14:28). Audit score 94, below 95 (TEHUTI, 15:54).
- **RedSeal quotes:** 5 of 6 do not match the named edition (lead, earlier report).
- **Conflicts:** "no more image generation" against Nano Banana cut-outs; the 12 Dec local-cutter rejection against "whatever tools".
- **Engine:** the batch route crash and defects 19 to 30 are logged. Fixes in PRs 199 and 200 are not verified by a render.

## Waiting on Ambi

1. Yes or no on Y-26 "STILL AWAKE" (lead, worker, 00:55).
2. A word on Y-20 "WHO'S IN THERE?" (only Ambi can clear it).
3. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
4. Y-11: open the rights page for the 1938 photo.
5. Reconnect T3: type /mcp in the lead's chat, then pick t3-code.
6. Give the swarm coordinator the handoff line the worker posted at 01:56.
7. Choose the cutting method. Look at one tile beside an approved one before any batch goes live.
8. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
9. Approve or reject Red, Yellow and Orange in Juju Lite. Watch one in full.
10. Google balance and voice cap: no decision on record.
11. Blackout tail: approve a re-encode, or accept the grey tail.
12. Magritte "Lovers" (Y-05): copyright decision for the pack.
13. Formula migration go-ahead, live server restart, and the five failing tests (lead decision).














# Sheet of 04:21 EAT, Sun 13 Dec 2026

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















# Sheet of 02:19 EAT, Sun 13 Dec 2026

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
















# Sheet of 00:18 EAT, Sun 13 Dec 2026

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

















# Sheet of 22:17 EAT, Sat 12 Dec 2026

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


















# Sheet of 20:14 EAT, Sat 12 Dec 2026

## Changed since the last sheet

As of 20:14 EAT, Sat 12 Dec 2026. Last sheet: 18:11 EAT, same day.

- **Main has 60 merged PRs, 0 open, 0 closed.** Unchanged. The newest merges are PRs 185 (15:21 UTC) and 186 (16:29 UTC). Every merged PR shows checks FAILURE and SKIPPED. Cause not on record. PR 177 still has no title in the list.
- **Main head is d0651801** (merge of PR 186, 19:29 EAT). Commit c8f9f9b3 says seals 1.3.8 em-dash SVG headers and a registered_fg fix. Commit 3f01bebf says juju-lite 1.4.0 distinct upload-pack slots and Formula 1.4 pill. Not tested here.
- **Mac load** 38, 30, 23 at 20:14. It was 9, 8, 7 at 18:11.
- **Agent transcripts written in the last 10 minutes:** 0 at 20:14.
- **Paid spend:** 14,659 calls, $42.7546. Unchanged since 18:11. No new paid ledger rows on record.
- **Batch 2 films (lead, worker, 19:57):** Red is rendered, measured and registered at Final QC. Orange and Yellow are in 1080p render. The worker says batch 3 starts only if every bar passes and the meter keeps at least $1.60 headroom.
- **Seals 1.3.8 tiles (lead, TEHUTI, 19:26):** 21 tiles live in Juju Lite (red 6, orange 7, yellow 8). Second cut-out wave of 64 waits for the Nano Banana quota, which the lead expects to reopen around 20:45 to 20:50.
- **Corrected at 19:31 (lead):** three tiles fixed without the image tool were all failed by fresh reviewers. None went live. The lead says the live count is still 21.

## What worked and what failed

**Worked** (judge named):
- Red batch 2 film rendered and measured (worker, 19:57): loudness -14.2 LUFS, all 6 black breaths at luma 0. One flat second at the end, left as is. Registered at Final QC.
- Orange passed the frame check after its last fixes (worker, 19:55). One junk cut-out, a coffee-cup logo, was replaced by La Tour's own picture.
- Yellow passed the frame check (worker, 19:56), including the Parmigianino hand crop.
- Paint-restore on two failed rows, Y-15 and O-17 (lead, 19:21). Real canvas back, no seams. Later the lead fixed gritty put-back paint (19:31).
- Seals 1.3.8 round-2 review (TEHUTI, 19:24): 21 tiles pass against their source scan. Four dropped for named faults.
- Live Seals list (TEHUTI, 19:24): 21 rows and 42 of 42 picture links return 200. The Seals screen itself was not opened in a browser.

**Failed or open:**
- Batch 2 harvests: the picture cache returned pictures other slots already used. Patched by TEHUTI at 18:04 for one film. Not stated as fixed for all.
- Five tests fail on clean main 8011d75d (TEHUTI, 14:28): bench_master 30 s limit, and four P5 size and word checks. Not reported fixed.
- Audit score 94, below the bar of 95 (TEHUTI, 15:54). Still red as last reported.
- Image tool repaints or invents paint in about 4 of 10 cut-outs (lead, 19:26; TEHUTI, 19:24: about 40%). New prompts forbid it. Not measured beyond reviewers.
- Y-15 "STRANGER" and R-14 "SPAT OUT" and O-17 "then wait." failed fresh review at 19:31. O-17 is dropped; Y-15 and R-14 are on the next re-cut or review list.
- Worker: Red's last second is flat, inside the planned closing black.
- Chat seal regex forces RedSeal on any channel (MUNGURA, 10:24). Not on record as fixed.
- Formula masters 131, 133, 142: 0 step rows, 0 approvals (MUNGURA, 10:24). Not on record as fixed.
- Red and orange Formula masters fail the direct_v2 gate on a leftover Dossier card (TEHUTI, 11:36). Not on record as fixed.
- YouTube public feed returned 503 three times (MUNGURA, 10:50).
- Blackout tails and closing black: see Broken section.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line: "What kind of slop is that?" Dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation". The worker's cut-outs use Nano Banana. No record that Ambi allowed it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. Unchanged.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Unchanged. Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. DONE: strip-japan, 60 s, 0.008751 US.
- Batch 2 (worker 19:57; lead 19:18): Red is rendered, measured and registered at Final QC with 3 thumbnails, title and description. Orange and Yellow in 1080p render, two renders at once (the limit). No stitch of Orange or Yellow yet. Not measured yet.
- Batch 2 titles locked (TEHUTI 16:20): RED "Worst Enemy… Alone", ORANGE "Size You Up…", YELLOW "Never Seen Your Own Face". Scripts 3,291 to 3,350 words, 140 to 143 shots, gate craft 100. Voice done 20:35 to 20:47 (Inworld, per TEHUTI 16:59).
- Earlier pizza masters (lead, 00:21, 12 Dec): motion check, RedSeal pass; OrangeSeal and YellowSeal one flag each. No outside viewer has watched a full master.
- Pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker, 01:08).
- Formula id migration not done (worker, 23:01 on 11 Dec).

## Web app and rooms

- On main: PRs 158 to 186. Merged, not re-tested here.
- PR 185 (main 3f01bebf): distinct C1/C2/C3 upload-pack slots, clean markdown SEO tags, Formula 1.4 pill. PR 186 (c8f9f9b3): em-dash SVG headers, registered_fg fix. Not tested here.
- **Packaging route, not reconciled:** PR 175 says it is on main. TEHUTI (14:28) says it was added in unpushed b11b0ec3. TEHUTI (17:07) says the route ignores chosen_slot, so covers trade places as bytes. The status of this after PR 185 is not on record.
- Bend and refresh contracts: fixed on b11b0ec3, not on main.
- Model routes: live model route built per 17:32. resolve_active_llm still swaps DeepSeek ids (15:49). Neon setting sends an id not on the live list. Not stated fixed.
- Tour: 7 stops. Settings button still says "Open 4-Step Setup" (the card has 2 steps). Settings header says "Formula 1.3" (TEHUTI, 17:57). Not stated fixed.
- Demo comments hidden in Approvals. Live rows stay until someone runs `--clean-demo-comments`.
- Still open: Ideas Seal title list empty on a worktree copy only; YouTube link mocked; Settings Account theme wrote the shared profile (02:14).
- Whether the live server runs the newest merged code is not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Android emulator (lead, 24 Nov): 19 checks passed, 3 failed, then paused.
- Phone List edit path proven in a scratch walk at 390 wide (TEHUTI, 13:57).
- Cross-city link: three devices paired live (11 Dec 19:22). A quick link changes on restart.
- No Mac app build shipped.
- Version: main VERSION 1.4.0 per commit 9122d00a and PR 183. Some screens still show 1.3.x (TEHUTI, 17:57).
- Main tree dirty per MUNGURA (12:18): style-sampling SKILL.md, runs/decision.tsv, runs/meter/cap.json, runs/meter/ledger.jsonl.

## Agents running now

- The live agent page did not answer at 20:14. Running agents are unknown.
- Last messages: worker 19:57 (Orange and Yellow renders running). Lead 19:31 (wave of 64 waiting for quota, starts around 20:45). TEHUTI 19:24 (second cut-out wave prepared, waits for quota reset).
- Transcripts in the last 10 minutes: 0. This does not prove nothing runs.

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged since 18:11.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $7.0847, 1,461 ok, 6 failed. Last ok 12 Dec 16:39. Batch 2 voice used $1.32 of the $2.00 batch cap (TEHUTI 16:59).
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap: $41.44 of $45. The cap file was raised from $40 to $45 with no recorded reason (TEHUTI 16:20).
- Nano Banana: plan route, no API key, billing unknown. Not in the ledger, so its spend is not counted. Quota 429 until about 20:50 (TEHUTI 18:56, 19:24).
- Worker's batch 3 rule: starts only if the meter leaves at least $1.60 headroom (worker 19:57).

## Broken, blocked or open

- Four pilot preview files overwritten at 01:09 by a test click. Not recovered.
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Five main tests fail (above). Audit score 94 below 95.
- Packaging route conflict (above). Packaging reply carries the film folder inside its video field (TEHUTI, 17:32).
- No approved flag on any Seal on disk, so all read False (TEHUTI, 17:32). Manifest still says ambi_approved false (TEHUTI, 19:24).
- Seals 1.3.8: 21 live. Y-12 live with about a quarter of its figure painted past the scan's edge (lead 19:26). Y-05 Magritte held (copyright). Other held rows: R-16, R-07 (nudity), R-24 (invented snake), R-29, R-08.
- Seals file names: long dash broke the media route (400). Now plain hyphen (TEHUTI 19:24). Route fix for old names not on record.
- Batch 2: Red's last second flat. Yellow and Orange renders running. Stitch, still checks, renders and Orange fact checks not done.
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
4. Decide whether the 64-picture second cut-out wave continues, given your "no more image generation" (lead 19:26 asks for the go-ahead; quota reopens about 20:50).
5. Decide whether the Magritte "Lovers" tile goes into the published pack.
6. Decide Pinterest picture rights for the pizza thumbnails.
7. Yellow parade: keep or replace the repeated figure.
8. Blackout tail: approve a re-encode, or accept the grey tail.
9. Watch one pizza master in full. No outside viewer has.
10. Google balance: no top-up or spend decision on record. Voice cap $41.44 of $45.
11. Formula migration: go-ahead to move run folders and change database ids.
12. Restart the live server, if the newest code is needed.
13. Break-even formula (month cost per day): Ambi decides, per MUNGURA.
14. Five failing main tests: move SKILL detail to references, or raise the threshold (lead decision).
15. Y-12 pull from the live pack, or keep (lead asks, 19:26).



















# Sheet of 18:11 EAT, Sat 12 Dec 2026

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




















# Sheet of 16:10 EAT, Sat 12 Dec 2026

## Changed since the last sheet

As of 16:10 EAT, Sat 12 Dec 2026. Last sheet: 14:09 EAT, same day.

- **Main has 3 more merges since the last sheet: PRs 176, and the 14:09 merges 172 to 175 were already on the last sheet.** PR 176 (feat seals-1.3.6, smart placement and BiRefNet layer separation) merged at 11:16 UTC (14:16 EAT). Its checks show FAILURE. The PR list and FACTS say 60 merged, 0 open, so the count is not reconciled with the PR list.
- **New branch, not on main:** feat/jlr-140-live-openrouter-and-universal-models, head a9a06719, pushed (TEHUTI, 15:49). Adds live OpenRouter and DeepSeek model list. No picker or server route yet.
- **New branch, not on main:** feat/jlr-140-poteto-linear-jstack-layered-prompts, head 9e15cdda, pushed (TEHUTI, 15:54). Stage-scoped craft cards. No live caller passes them yet.
- **Mac load** 10, 7, 8 at 16:10. It was 3, 4, 4 at 14:09.
- **Agent transcripts written in the last 10 minutes:** 3 at 16:10. The live agent page did not answer.
- **Unchanged:** finish check (1 of 23), spend totals, film run counts.

## What worked and what failed

**Worked** (judge named):
- Live model list (TEHUTI, 15:49, claude-fable-5-2 lane): real OpenRouter list read, 378 chat models in 0.55 s. 65 tests pass, 3 planted faults caught, law lint 8 of 8. Not on main.
- Layered prompts (TEHUTI, 15:54): supervisor bundle now 3329 B against a 3330 cap, down from 5893. 36 tests pass, 3 planted faults caught. Not on main.
- Packaging route and thumbnail cache busting (TEHUTI, 14:28, committed locally as b11b0ec3, pushed later per FACTS? not on record): a scratch server showed save 200 and new thumbnail link after re-upload. Full suite zero-failure not proven.

**Failed or not met:**
- Five tests fail on clean main 8011d75d (TEHUTI, 14:28): bench_master 30 s limit, and four P5 size and word checks after PR 171.
- Supervisor prompt on main was 5893 B against a 3330 cap (TEHUTI, 15:54). Fixed on branch only.
- Audit score 94, below bar 95 (TEHUTI, 15:54). Still red on main.
- Chat seal regex forces RedSeal on any channel (MUNGURA, 10:24). Not on record as fixed.
- Formula masters 131, 133, 142: 0 step rows, 0 approvals (MUNGURA, 10:24). Not on record as fixed.
- Red and orange Formula masters fail the direct_v2 gate on a leftover Dossier card (TEHUTI, 11:36). Not on record as fixed.
- YouTube public feed returned 503 three times (MUNGURA, 10:50).
- Lead (15:38 to 15:55): the 1.3.5 thumbnail batch was rejected. The new batch of three tiles (STOP IT, WEIGHED, SELF-TRAP) was rejected by the lead. Lead says the cause was a local cutter with automatic word placement. Lead reports the fix is Nano Banana cutting with hand-picked layout. Nano Banana test running, no result yet (lead, 15:47). This is a lead report, not checked here.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line: "What kind of slop is that?" Dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. DONE: strip-japan, 60 s, 0.008751 US.
- Lead (15:38 to 15:55): three launch films are attached with thumbnails and titles in Juju Lite. Red film: "Why Talking Too Much Quietly Ruins Your Life", pick STAY QUIET. Orange and yellow films have thumbnails too. Lead reports these are on the film in Juju Lite. Not checked here.
- Pizza masters (lead, 00:21, 12 Dec): RedSeal, OrangeSeal, YellowSeal. Motion check: RedSeal pass; OrangeSeal and YellowSeal one flag each. No outside viewer has watched a full master.
- Known flaws (lead): blackout tails not pure black; slight overlaps; chapter headers drift; YellowSeal parade shows William James twice.
- Pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker, 01:08).
- Formula id migration not done (worker, 23:01 on 11 Dec).

## Web app and rooms

- On main: PRs 158 to 176. PR 172 to 175 merged at 11:09 UTC (14:09 EAT). PR 176 merged 11:16 UTC (14:16 EAT).
- Numbers board: 7, 28 and 90-day windows; break-even line is month cost per day (FC5, merged). Per-film ROI never fills: per-film revenue is not measured server-side (TEHUTI, 12:48). Server builder wiring per PR 169; not re-tested.
- Edit box (FD4, merged PR 175): title, thumbnail and date from List, Board, Calendar and Steps. Packaging route and seals reload: route on main per PR 175 description; not re-tested here.
- Breakouts (FD2, merged PR 173): bend and refresh routes built on branch (TEHUTI, 14:28). Not re-tested on main.
- Colab pill and standalone check (FD3, FD1, merged PRs 174 and 172): reported built; not re-tested here.
- Still open: Ideas Seal title list empty on a worktree copy only; YouTube link not tried on the real site (mocked); Settings Account theme wrote the shared profile (02:14).
- Live server: whether it runs the newest merged code is not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Android emulator (lead, 24 Nov): 19 checks passed, 3 failed, then paused.
- Cross-city link: three devices paired live (11 Dec 19:22). A quick link changes on restart. None is named on record.
- No Mac app build shipped. PR 39's claim is not verified.
- Version: VERSION file said 1.3.6. PR 175 and FD lanes say 1.3.7 or 1.3.8. New branch lanes say 1.4.0. Not reconciled.
- Main tree dirty per MUNGURA (12:18): juju-motion/skills/style-sampling/SKILL.md, runs/decision.tsv, runs/meter/cap.json, runs/meter/ledger.jsonl.

## Agents running now

- The live agent page did not answer at 16:10. Running agents are unknown. This is not proof that nothing runs.
- Transcripts written in the last 10 minutes: 3.
- Mac load at 16:10: 10, 7, 8.
- Last messages on record: lead 15:55; TEHUTI 15:54 (V140 layered prompts), 15:49 (V140 live models); TEHUTI 14:28 (FD5 glue, committed, unpushed).

## Money spent on services

Total $41.4358 over 14,250 calls. Unchanged since 14:09 and FACTS at 16:10.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap: $41.44 of $45.
- Nano Banana test (lead, 15:47): plan route, no API key, billing unknown. Not in the ledger.

## Broken, blocked or open

- Four pilot preview files overwritten at 01:09 by a test click. Not recovered.
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Five tests fail on main 8011d75d: bench_master timeout; four P5 size and word checks. Lead decision needed on SKILL detail (TEHUTI, 14:28).
- Numbers: `/api/numbers` wiring and sw.js precache not confirmed. Per-film ROI never fills. Server sends series fields the client does not read.
- Break-even formula: judged by MUNGURA; Ambi decides.
- Demo comments: live rows stay until someone runs `--clean-demo-comments`.
- Live server routes: not re-checked against main at 16:10.
- Version mismatch across backend, screens and new branches.
- RedSeal quotes: 5 of 6 do not match the named book edition (lead, 00:21). Not fixed.
- Blackout tails: encoder rounds the last second up. Fixing means re-encoding.
- Pinterest picture rights proven only for the Gérôme painting.
- Title generator ignores the idea it is given. Craft check module missing from this checkout (lead, 00:21).
- Lead: thumbnail batch rejected at 15:50. Nano Banana cut test pending. Fix path not proven.
- Craft cards and live model picker not yet called by any live path (TEHUTI, 15:49, 15:54).
- PR 176 checks show FAILURE on the PR list. Cause not on record.

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go. The lead notes its scripts were hand-written by an agent, not made by Juju.
2. Post the Red Seal film with title "Why Talking Too Much Quietly Ruins Your Life" and thumbnail STAY QUIET. Lead asked for this at 15:51 and 15:55.
3. Confirm the OrangeSeal and YellowSeal channel links.
4. Decide Pinterest picture rights for the Pizza thumbnails.
5. Yellow parade: keep or replace the second William James figure.
6. Blackout tail: approve a re-encode job, or accept the grey tail.
7. Watch one Pizza master in full. No outside viewer has.
8. Google balance: no top-up or spend decision on record. Voice cap $41.44 of $45.
9. Formula migration: go-ahead to move run folders and change database ids.
10. Restart the live server, if the newest code is needed.
11. Break-even formula (month cost per day): Ambi decides, per MUNGURA.
12. Branches V140 live models and layered prompts: whether they go to main. No decision on record.
13. Branch FD5 glue (b11b0ec3): push and PR decision not on record.
14. Five failing main tests: move SKILL detail to references, or raise the threshold. Lead decision on record as needed.





















# Sheet of 14:09 EAT, Sat 12 Dec 2026

## Changed since the last sheet

As of 14:09 EAT, Sat 12 Dec 2026. Last sheet: 12:07 EAT, same day.

- **Main has 10 more merges.** PRs 165 to 172 are merged (the lead's merge at 12:07 to 12:08 for 165 to 168; 169 to 172 after that, per the PR list). The PR list shows 172 merged at 11:09 UTC. The day log does not match these times. Not reconciled.
- **Count not reconciled.** FACTS still read 60 merged, 0 open. The PR list shows more. The mismatch is not explained.
- **Branches pushed, no PR, not merged (per day log):** FD1 (14:08, head 0e005818), FD2 (13:42), FD3 (13:34), FD4 (13:50, corrected 13:57). FC6 gauntlet (13:56) reports 9 flaws fixed. Whether any of these reached main is not on record beyond PR 172.
- **Numbers board (FC2, FC5):** merged in PR 168 and 170. The 12:48 correction says per-film ROI never fills. Server does not yet call the payload builder (FC4B wired it per PR 169; not re-tested).
- **Break-even line:** the old line was wrong on main. FC5 (MUNGURA read, TEHUTI fix) changed it to month cost per day. Judged by MUNGURA; Ambi decides the formula.
- **Mac load** 3, 4, 4 at 14:09. It was 14, 8, 5 at 12:07.
- **Unchanged:** finish check (1 of 23), spend, film run counts, Pizza masters.

## What worked and what failed

**Worked** (judge named):
- FC5 (TEHUTI, 12:43, corrected 12:48): 66 passed across 5 test files; law lint 8 of 8; 9 planted faults caught.
- FC2 (TEHUTI, 12:06): 780 passed, 7 skipped; live probe on scratch copy 87 of 91 (4 misses are the shell health ping outside Numbers).
- FD4 (TEHUTI, 13:57): phone List edit path clicked on a scratch copy at 390x844; 0 page errors. Wider suites 212 passed, 1 skipped. Measured.
- FD2 (TEHUTI, 13:42): scratch walks at 1440x900 and 390x844, 0 CSP errors; 21 tests pass.
- FD1 (TEHUTI, 14:08): on a copy of live DB, the old code showed 23 items needing attention; new code shows 0 broken. Standalone check 40 ms cold, 3 ms warm. 382 passed in wide run.
- FD3 (TEHUTI, 13:34): branch only; no test result on record in the entry.

**Failed or not met:**
- Formula masters 131, 133 and 142 (MUNGURA, 10:24): 0 step rows, 0 approvals. Scenes and Formula writer use different manifest names.
- Chat seal hint: a regex matches "a lot" and forces RedSeal and abv_v9 on any channel (MUNGURA, measured, 10:24).
- Clear Test Videos dismisses approvals across all users (MUNGURA).
- Red and orange Formula masters fail the direct_v2 gate on a leftover Dossier card (TEHUTI, 11:36).
- P5 scriptwriter bundle is 4520 against a 4112 cap. Same on main (TEHUTI).
- Pre-existing failures on main: 4 tests (p4 seat-line, 3 in fish_drama3_colab), per FD1 at 4f7ffb05. The p4 test also fails at 4f7ffb05 because of a ".py" in bot spec thumbnails_titles from PR 171 (TEHUTI, 13:42).
- 75 of 131 RedSeal timeline tiles are named placeholders (TEHUTI, FC3).
- YouTube public feed returned 503 three times (MUNGURA, 10:50).
- Not re-tested from earlier: Computer Files, Video Steps Scenes and Vault 500s; skill discovery 400 (FD1 later changes skip a malformed SKILL.md, not re-tested); about 90 Ideas SVG links 403.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line: "What kind of slop is that?" Dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. DONE: strip-japan, 60 s, 0.008751 US.
- FC4A (TEHUTI, 11:36, merged in PR 167 per PR list): one entry point runs swarm, Seal Desk render, QC, then steps and one pending video approval. A dry run costs $0. FinishedMasterError answers 400, not 409, until FC4B reads the status code (MUNGURA 12:18; FC4B wired per PR 169, not re-tested).
- Pizza masters (lead, 00:21, 12 Dec): RedSeal, OrangeSeal, YellowSeal. 1080p30, H.264, AAC 48 kHz, −14.2 LUFS, real abv_v9 voice, timed to words. Motion check: RedSeal pass; OrangeSeal and YellowSeal one flag each, called boundary effects by the lead.
- Pizza packs (lead, 00:21): 9 thumbnails, 3 strips, 3 upload packs. All 15 stored picture links return 200 (Measured). Air gap passes all 9 thumbnails (Measured). The lead said RedSeal was ready for the Library of Tehuti "tonight". No upload on record.
- Known flaws (lead): blackout tails not pure black; slight overlaps in three shots; chapter headers drift off the top edge; YellowSeal parade shows William James twice.
- No outside viewer has watched a full master.
- Pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker, 01:08).
- Formula id migration not done (worker, 23:01 on 11 Dec).

## Web app and rooms

- On main (PR list): 158 to 172. PR 172 (merged 11:09 UTC) adds calm curtain fix, outlier bending, weekly refresh, zero-paste Colab auto-register and live Seals reload.
- Numbers board: 7, 28 and 90-day windows; break-even line is month cost per day (FC5); profit calendar, monthly rollup, first-day ranking list. Per-film ROI never fills: per-film revenue is not measured server-side (TEHUTI, 12:48).
- Numbers still needs: sw.js precache and version bump (TEHUTI, 12:06). Server builder wiring per PR 169; not re-tested.
- Edit box (FD4): title, thumbnail and date from List, Board, Calendar and Steps. Saves title and date only if the server route is missing; it says so. Route `POST /api/videos/{id}/packaging` and `/api/seals/reload` are not on main as of 13:50 (TEHUTI). Glue for the lead in runs/juju-lite/fd4_walk_20261212/glue_server.py. A CLI-attached thumbnail shows stale in an open app until reload.
- Breakouts (FD2): real thumbnails; "Bend for <channel>" falls back to own concepts while `/api/ideas/bend-outlier` and `/api/ideas/refresh-outliers` do not exist on main. Assumed response shapes, not confirmed.
- Colab pill and standalone check (FD3, FD1): pushed; no buttons for bend, refresh or reload yet (FD1, 14:08).
- Live server answers 200 (lead, 01:26, earlier). Whether it runs the newest merged code is not on record.
- Still open from earlier: Ideas Seal title list empty on a worktree copy only; YouTube link not tried on the real site (mocked); Still-QA toggle not wired; Settings Account theme wrote the shared profile (02:14).
- Autopilot tick: FC3 said it still ran the old step pipeline; FC4B reports real Autopilot wired (PR 169), not re-tested.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Android emulator (lead, 24 Nov): 19 checks passed, 3 failed, then paused.
- Cross-city link: three devices paired live (11 Dec 19:22). A quick link changes on restart. A named link keeps its address once set. None is set on record.
- No Mac app build shipped. PR 39's claim is not verified.
- Version: the VERSION file says 1.3.6. PR titles and FD1 say 1.3.7 (PR 169 includes a 1.3.7 bump). Backend and law lint reported 1.2.6 (worker, 04:26). No later version check on record.
- Main tree is dirty per MUNGURA (12:18): juju-motion/skills/style-sampling/SKILL.md, runs/decision.tsv, runs/meter/cap.json, runs/meter/ledger.jsonl.

## Agents running now

- The live agent page did not answer at 14:09. Running agents are unknown. This is not proof that nothing runs.
- Transcripts written in the last 10 minutes: 0.
- Mac load at 14:09: 3, 4, 4.
- Last messages on record: TEHUTI 14:08 (FD1), 13:57 (FD4), 13:56 (FC6), MUNGURA 12:25. 

## Money spent on services

Total $41.4358 over 14,250 calls. Unchanged since 10:05 and FACTS at 14:09.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap: $41.44 of $45.
- Meter (MUNGURA, 10:24): $41.44 all time; 3.5% tied to a film, 0% to a channel. Ledger and meter may double count. Not probed.

## Broken, blocked or open

- Four pilot preview files overwritten at 01:09 by a test click. Not recovered.
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Missing server routes: `POST /api/videos/{id}/packaging`, `/api/seals/reload`, `/api/ideas/bend-outlier`, `/api/ideas/refresh-outliers`. Not on main as of the day log.
- Numbers: `/api/numbers` wiring and sw.js precache not confirmed. Per-film ROI never fills. Server sends series fields the client does not read.
- Break-even formula: judged by MUNGURA; Ambi decides.
- Demo comments: live rows stay until someone runs `--clean-demo-comments`.
- P2 guard: test_mobile_remote_css_untouched_by_this_lane fails any branch that edits the mobile remote stylesheet. PR 161 merged. Lead's decision not on record.
- Pytest: no full-main result on record. FD1 and FD4 wide runs are branch figures.
- Version mismatch: backend and law lint 1.2.6; some screens 1.3.6.
- RedSeal quotes: 5 of 6 do not match the named book edition (lead, 00:21). Not fixed.
- Blackout tails: encoder rounds the last second up. Fixing it means re-encoding.
- Pinterest picture rights proven only for the Gérôme painting.
- Title generator ignores the idea it is given. Craft check module missing from this checkout (lead, 00:21).
- Autopilot and Formula migration: status not re-tested after PR 169.
- Chat seal regex forces RedSeal on any channel (MUNGURA, measured, 10:24). Not on record as fixed.
- Numbers: needs one real YouTube Studio export as importer fixture; spend ledger vs meter not checked.

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go. The lead notes its scripts were hand-written by an agent, not made by Juju.
2. Look at the 3 title options in the app. Sign-in needed; the lead did not see them.
3. Confirm the OrangeSeal and YellowSeal channel links.
4. Decide Pinterest picture rights for the Pizza thumbnails.
5. Yellow parade: keep or replace the second William James figure.
6. Blackout tail: approve a re-encode job, or accept the grey tail.
7. Watch one Pizza master in full. No outside viewer has.
8. Google balance: no top-up or spend decision on record. Voice cap $41.44 of $45.
9. Formula migration: go-ahead to move run folders and change database ids.
10. Restart the live server, if the newest code is needed.
11. Break-even formula (month cost per day): Ambi decides, per MUNGURA.
12. Ambi's 09:50 polish ask: P1 to P5 built and merged. No reply on record.
13. One real YouTube Studio export for the Numbers importer.
14. Whether FD1 to FD4 branches go to main: PR decisions not on record.






















# Sheet of 12:07 EAT, Sat 12 Dec 2026

## Changed since the last sheet

As of 12:07 EAT, Sat 12 Dec 2026. Last sheet: 10:05 EAT, same day.

- **PRs 159 to 164 merged to main** at 10:43 to 10:57 EAT (PR list). They are the Seals 1.3.5 doctrine and the P1 to P5 polish lanes. Day-log entries still say "no PR, lead merges" for P2 to P5. The PR list is the newer record.
- **Count not reconciled.** FACTS still read 60 merged, 0 open. The PR list adds six merges. The mismatch is not explained.
- **Numbers money board (FC2):** on branch, not merged. 12:06 entry: full suite 780 passed, 7 skipped. Live probe 87 of 91; the 4 misses are the shell health ping outside Numbers. 0 changes in 10-second idle windows.
- **Formula film lane (FC4A):** on branch, not merged. Corrected at 11:36 (see Web app).
- **Formula masters audit (MUNGURA, 10:24):** three masters were stitched outside the app.
- **Mac load** 14, 8, 5 at 12:07. It was 10, 10, 9 at 10:05. Cause not on record.
- **Ambi's 09:50 polish ask:** P2 to P5 answer it on branches and main. No reply from Ambi on record.
- **Corrections:** the P3 entry at 10:37 said not pushed; the 10:44 entry says pushed. The FC4A entry said not clicked; the 11:36 correction says clicked on a scratch copy, 21 of 21.
- **Unchanged:** finish check (1 of 23), spend, film run counts, Pizza masters.

## What worked and what failed

**Worked** (judge named):
- P2 (worker, 10:20): new test file 36 of 36 at 10:00. Full branch suite 681 passed, 7 skipped, 1 failed.
- P4 (worker, 10:08): full suite 652 passed. One failure was a mid-run edit race; that file passes 11 of 11.
- P5 (worker, 10:55): law lint 8 of 8, skill linter 8 of 8, 163 passed across 6 suites. Markdown audit 20 to 100 (worker's own count).
- FC4A correction (worker, 11:36): scratch click walk 21 of 21.
- FC2 (worker, 12:06): money board shows "Not in yet" for revenue, RPM and profit. Nothing is made up.
- Gold gauntlet, PR 152 (worker, scratch copy): 254 of 254 browser checks, 563 of 563 pytest.

**Failed or not met:**
- Formula masters 131, 133 and 142 (MUNGURA, 10:24): 0 step rows, 0 approvals. The scenes reader and the Formula writer use different manifest names, so scenes read an empty beat plan.
- Chat seal hint: a regex matches "a lot" and forces RedSeal and abv_v9 on any channel (MUNGURA, measured).
- Clear Test Videos dismisses approvals across all users (MUNGURA).
- Red and orange Formula masters fail the direct_v2 gate on a leftover Dossier card (worker, 11:36).
- P5 scriptwriter bundle is 4520 against a 4112 cap. Same on main (worker).
- Pins check exit 1 and a jstack fixture failure were already on main before P5 (worker).
- 75 of 131 RedSeal timeline tiles are named placeholders; backend frame image missing (worker, FC3, time not on record).
- YouTube public feed returned 503 three times (MUNGURA).
- From last sheet, not re-tested: Computer Files, Video Steps Scenes and Vault return 500; skill discovery 400; about 90 Ideas SVG links 403. PR 144 says fixed. Search "Memory" filter searches everything. Feed shows only settings changes. Scorecard test failed at base (02:15).

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line: "What kind of slop is that?" Dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov, stopped at Pictures and form. DONE: strip-japan, 60 s, 0.008751 US.
- FC4A (worker, 11:36, branch, not merged): one entry point runs swarm, Seal Desk render, QC, then steps and one pending video approval. A dry run costs $0. Finished masters open read-only; edits are refused. The server answers 400 until FC4B reads the 409 status. FC4B must wire the server. Brew formula default is off.
- Pizza masters (lead, 00:21, 12 Dec): RedSeal 22:23, OrangeSeal 22:48, YellowSeal 22:35 (corrected times). 1080p30, H.264, AAC 48 kHz, −14.2 LUFS, real abv_v9 voice, timed to words. Motion check: RedSeal pass; OrangeSeal and YellowSeal one flag each, called boundary effects by the lead.
- Pizza packs (lead, 00:21): 9 thumbnails, 3 strips, 3 upload packs. All 15 stored picture links return 200 (Measured). Air gap passes all 9 thumbnails (Measured). The lead looked at each at full and phone size. He said RedSeal was ready for the Library of Tehuti "tonight". No upload on record.
- Known flaws (lead): blackout tails not pure black; slight overlaps in three shots; chapter headers drift off the top edge; YellowSeal parade shows William James twice.
- No outside viewer has watched a full master.
- Pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker, 01:08).
- Formula id migration not done (worker, 23:01 on 11 Dec).

## Web app and rooms

- Merged on main earlier: 462-row LOT archive; three-hub studio; one 7-stage Formula bar; guided 21-minute film picker; cross-city remote page; Settings at 8 items. PR 158: Vault counts packs; seals catalog limited to the viewer's own channels; Settings fails closed while loading. No test result reported.
- Merged 10:43 to 10:57 (PR 159 to 164): curtain telemetry API and polish bench (P1); Emil motion, Behind the Curtain drawer, shortcuts (P2); tappable 7-stage previews, 1-tap upload pack, 3-up lightbox (P3); one studio voice for 27 bots and 9 teams, curtain peek, next-move chips (P4); craft polisher for prompts and skills (P5).
- Not merged: FC2 Numbers money board. It reads the server's numbers shape and shows 7, 28 and 90-day windows. Server totals show only when the window matches. Still needed: precache and version bump in the service worker; the numbers endpoint is not yet wired to the Panoptics builder.
- Not merged: FC4A. Shows the "Make a 21-minute film about this?" chip, a Colab card, and the orchestrator path (see App engine).
- Still open from last sheet: Ideas Seal title list empty on a worktree copy only (live passes, worker 00:08). YouTube link not tried on the real site (mocked). Still-QA toggle not wired. Settings Account theme wrote the shared profile (worker, 02:14). Settings pill reads "Formula 1.3".
- Autopilot tick still runs the old step pipeline. The server swaps a new channel's Inworld pick to Colab (worker FC3, time not on record).
- Live server answers 200 (lead, 01:26). Whether it runs the newest merged code is not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Android emulator (lead, 24 Nov): 19 checks passed, 3 failed, then paused.
- Cross-city link: three devices paired live (11 Dec 19:22). A quick link changes on restart. A named link keeps its address once set. None is set on record.
- No Mac app build shipped. PR 39's claim is not verified. Release lock closed. No single build with both suites green is on record.
- Version: the VERSION file says 1.3.6. P1 to P5 PR titles say 1.3.7. Backend and law lint still report 1.2.6 (worker, 04:26). No version change for the 1.3.7 migration is on record.

## Agents running now

- The live agent page did not answer at 12:07. Running agents are unknown. This is not proof that nothing runs.
- Transcripts written in the last 10 minutes: 0.
- Mac load at 12:07: 14, 8, 5.
- Last messages on record: TEHUTI 12:06 (FC2), TEHUTI 11:36 (FC4A), MUNGURA 10:24. Lead's last report 01:36 (overnight).
- Gemini is not signed in on this Mac. Chapter pods fall back to Claude Code (last sheet, 08:03).

## Money spent on services

Total $41.4358 over 14,250 calls. Unchanged since 10:05.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46. Pizza voice $1.43.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap: $41.44 of $45.
- Meter (MUNGURA, 10:24): $41.44 all time; 3.5% tied to a film, 0% to a channel. Ledger and meter may double count. Not probed.

## Broken, blocked or open

- Four pilot preview files overwritten at 01:09 by a test click. Not recovered.
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Eight P0 defects from the 01:37 audit: Numbers loops and pairing fixed on branch; Ideas CSP fixed on branch. The 500s, 400 and 403 are claimed fixed in PR 144, not re-tested.
- P2 guard: test_mobile_remote_css_untouched_by_this_lane fails any branch that edits the mobile remote stylesheet. PR 161 merged. The lead's decision on the guard is not on record.
- Pytest: no full-main result on record. Branch figures above only.
- Version mismatch: backend and law lint say 1.2.6; some screens say 1.3.6.
- RedSeal quotes: 5 of 6 do not match the named book edition (lead, 00:21). Not fixed. Third RedSeal hardlink not located. Nothing deleted.
- Blackout tails: the encoder rounds the last second up. Fixing it means re-encoding.
- Pinterest picture rights proven only for the Gérôme painting.
- Title generator ignores the idea it is given. The craft check module required by the worker rules is missing from this checkout (lead, 00:21).
- Formula migration not done. Still-QA toggle not wired.
- Autopilot runs the old pipeline. Scenes reader and Formula writer disagree on manifest name. Chat seal regex forces RedSeal on any channel.
- Numbers: needs one real YouTube Studio export as importer fixture; needs server lanes C1 and C2 for payload and import; spend ledger vs meter not checked.

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go. The lead notes its scripts were hand-written by an agent, not made by Juju.
2. Look at the 3 title options in the app. Sign-in needed; the lead did not see them.
3. Confirm the OrangeSeal and YellowSeal channel links.
4. Decide Pinterest picture rights for the Pizza thumbnails.
5. Yellow parade: keep or replace the second William James figure.
6. Blackout tail: approve a re-encode job, or accept the grey tail.
7. Watch one Pizza master in full. No outside viewer has.
8. Google balance: no top-up or spend decision on record. Voice cap $41.44 of $45.
9. Formula migration: go-ahead to move run folders and change database ids.
10. Restart the live server, if the newest code is needed.
11. Ambi's 09:50 polish ask: P2 to P5 built and merged. No reply on record.
13. One real YouTube Studio export for the Numbers importer.























# Sheet of 10:05 EAT, Sat 12 Dec 2026

## Changed since the last sheet

As of 10:05 EAT, Sat 12 Dec 2026. Last sheet: 08:03 EAT, same day.

- **No PR change.** 60 merged, 0 open, 0 closed. Newest on main is still PR 158 (merged 06:34).
- **Branch P4, no PR** (worker TEHUTI, 09:50): one studio voice for the 27 bots, 0.8.1 wording cleared, chat curtain and next-move chips added. It adds a 1.3.7 database migration. Worker's checks: law lint 8 of 8; a copy of the live database changed only label fields; desktop and phone screen walk, no console errors. The full pytest suite was still running at the end. The commit command was issued, but its output was not shown. Whether it was pushed is not on record.
- **Branch P2, no PR** (worker TEHUTI, 10:00): Behind the Curtain drawer, press feedback and keyboard shortcuts. Two commits pushed to feat/jlr-137-p2-emil-design-eng-shell-and-curtain. Worker's checks: its new test file 36 of 36; 3 of 3 planted faults caught; law lint 8 of 8; live click walk at desktop and phone size, 23 checks passed. Full branch suite not run.
- **Ambi's ask, quoted by the worker (09:50):** "Polish. The full Suite. Of buttons features. Map wording how the Bots speak... How they bring it all together?" No reply on record.
- **Mac load** at 10:05: 10, 10, 9. Was 2, 2, 1 at 08:03. Cause not on record.
- **Unchanged:** paid calls and spend, film runs, finish check, PR list.
- **Corrections:** none in this period.

## What worked and what failed

**Worked** (judge named):
- Grill: 300 of 300 browser checks, scratch copy (worker, 05:51).
- Gold gauntlet, PR 152: 254 of 254 browser checks, 563 of 563 pytest, 2 skipped (worker, scratch copy).
- Numbers idle: 0 redraws in 10 seconds. Voice cache clear: one request. Pairing: one request per call (worker, scratch, 02:21; branch, not merged).
- Ideas CSP errors: 0, down from 309 (worker, scratch, 02:15; branch, not merged).
- Mobile overflow: 0 on the 4 main tabs (lead, 01:34, older HEAD).
- Pizza masters: 0 compile errors, readiness 100 of 100 (lead, 22:16 on 11 Dec).
- P2 and P4 checks above (worker, both branches, not merged).

**Failed or not met:**
- Render speed target of 5 times: measured 1.4 to 1.6 times (worker, 20:44 on 11 Dec). PR 154's title claims 74% less render time. That is the author's claim, not re-measured here.
- Computer Files, Video Steps Scenes and Vault return 500. Skill discovery returns 400. About 90 Ideas SVG links return 403 (lead, 01:34, older HEAD). PR 144 says it fixed them. No later test on record.
- Search "Memory" filter silently searches everything (lead, 01:00).
- Feed shows only settings changes, not renders, approvals or failures (lead, 01:00). PR 147 claims a Studio Pulse feed. Not re-checked.
- `test_scorecard_uses_only_sourced_numbers` failed at base (worker, 02:15). Not shown fixed.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line: "What kind of slop is that?" Dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. DONE: strip-japan (60 s, 0.008751 US).
- Pizza masters (lead, 00:21, 12 Dec): RedSeal 22:23, OrangeSeal 22:48, YellowSeal 22:35 (corrected times). 1080p30, H.264, AAC 48 kHz, −14.2 LUFS, real abv_v9 voice, timed to words. Motion check: RedSeal pass; OrangeSeal and YellowSeal one flag each, called boundary effects by the lead.
- Pizza packs (lead, 00:21): 9 thumbnails, 3 strips, 3 upload packs. All 15 stored picture links return 200 on the live app (Measured). Air gap passes for all 9 thumbnails against 5,250 pictures (Measured). The lead looked at each one at full and phone size. Said RedSeal was ready for the Library of Tehuti "tonight". No upload on record.
- Known flaws (lead): blackout tails not pure black; slight overlaps in three shots; chapter headers drift off the top edge; YellowSeal's parade shows William James twice.
- No outside viewer has watched a full master.
- The pipeline still pauses at the $50 workspace and $25 channel caps. No setting changes them (worker, 01:08).
- Formula id migration not done (worker, 23:01 on 11 Dec). The 01:06 "Formula migration" changed seat text and chapter pods only.

## Web app and rooms

- Merged on main: 462-row LOT archive in List, Calendar, Board and Steps (read-only); three-hub studio; one 7-stage Formula bar; guided 21-minute film picker; cross-city remote page; Settings at 8 items.
- PR 158 (merged): Vault counts packs, not folder versions. Seals catalog and Vault show only a non-admin viewer's own channels and Seals. Settings Channels fails closed while loading. Service worker at gold-5. No test result reported.
- Branch P2 and P4 (not merged): Behind the Curtain drawer, press feedback, keyboard shortcuts, chat curtain, next-move chips, one studio voice for 27 bots.
- Pushed, no PR: W2-2 (02:21), W2-3 (02:15), W2-4 (02:14), and lanes R2, R3, R4 and P3. The Mac memory chip stays hidden until the health check reports memory.
- Still open:
  - Ideas Seal title list is empty on a worktree copy only. Live passes (worker, 00:08).
  - YouTube link not tried on the real YouTube site (mocked).
  - Still-QA toggle not wired. Turning it off would mark films render-ready with no QA.
  - Settings Account theme buttons wrote the shared profile (worker, 02:14). PR 152's title says "per-user theme". Not re-checked.
  - Settings pill reads "Formula 1.3". The version shows only in its tooltip.
- Live server answers 200 (lead, 01:26) and serves the new picture route (lead, 00:20). Whether it runs the newest merged code is not on record.

## Mac app and APK

- One APK file built. Nothing has run on a real phone. Android emulator run (lead, 24 Nov): 19 checks passed, 3 failed, then paused.
- Cross-city link: three devices paired live (11 Dec 19:22). A quick link changes on restart. A named link keeps its address once set. None is set on record.
- No Mac app build shipped. PR 39's claim is not verified.
- Release lock stays closed. No single build with both suites green is on record.
- Version: the VERSION file says 1.3.6. Backend and law lint still report 1.2.6 (worker, 04:26). Branch P4 adds a 1.3.7 migration. No version change for it is on record.

## Agents running now

- The live agent page did not answer at 10:05. Running agents are unknown. This is not proof that nothing runs.
- Mac load rose to 10, 10, 9. Transcripts written in the last 10 minutes: 0.
- Last messages: worker TEHUTI, 10:00 (P2) and 09:50 (P4). Both say full suite still pending. Lead, 01:36 (overnight report).
- Gemini is not signed in on this Mac. Chapter pods fall back to Claude Code.

## Money spent on services

Total $41.4358 over 14,250 calls. Unchanged since 08:03.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46. Pizza voice $1.43.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap: $41.44 of $45.

## Broken, blocked or open

- Four pilot preview files overwritten at 01:09 by a test click. Not recovered (worker and lead, 01:36).
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Eight P0 defects from the 01:37 audit: Numbers loops and pairing fixed on branch (02:21). Ideas CSP fixed on branch (02:15). The 500s, 400 and 403 are claimed fixed in PR 144, not re-tested.
- P2 and P4 branches: full suites not run. P4's push is not confirmed.
- Version mismatch: backend and law lint say 1.2.6. Some screens say 1.3.6.
- RedSeal quotes: 5 of 6 do not match the book edition named (lead, 00:21). Not fixed.
- Third RedSeal hardlink not located. Nothing deleted.
- Blackout tails: the encoder rounds the last second up. Fixing it means re-encoding, which the brief ruled out.
- Pinterest picture rights: licence proven only for the Gérôme painting.
- Title generator ignores the idea it is given. The file `craft_check.py`, required by the worker rules, is missing from this checkout (lead, 00:21).
- Still-QA toggle not wired. Formula id migration not done.
- Full pytest result not confirmed. Last reported: 672 passed (05:51), with 10 tests also red on main.

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go. The lead notes its scripts were hand-written by an agent, not made by Juju.
2. Look at the 3 title options in the app. Sign-in needed; the lead did not see them.
3. Confirm the OrangeSeal and YellowSeal channel links.
4. Decide Pinterest picture rights for the Pizza thumbnails.
5. Yellow parade: keep or replace the second William James figure.
6. Blackout tail: approve a re-encode job, or accept the grey tail.
7. Watch one Pizza master in full. No outside viewer has.
8. Google balance: no top-up or spend decision on record. Voice cap $41.44 of $45.
9. Formula migration: go-ahead to move run folders and change database ids.
10. Restart the live server, if the newest code is needed.
11. Ambi's 09:50 polish ask has no reply on record. The P2 and P4 branches have no merge decision.
























# Sheet of 08:03 EAT, Sat 12 Dec 2026

## Changed since the last sheet

As of 08:03 EAT, Sat 12 Dec 2026. Last sheet: 06:01 EAT, same day.

- **PR 158 merged** at 06:34 EAT (worker TEHUTI, W6 final: privacy and cleanup). It is the newest on main. Its entry gives no test result.
- **PR 157 merged** at 05:53 EAT: the W5 grill branch, 7 screen flaws fixed. The last sheet said it was not merged. Corrected.
- **PR count** still reads 60 merged, 0 open, 0 closed. The list now ends at PR 158. Every PR still shows FAILURE and SKIPPED checks.
- **Pizza masters, corrected times** (lead, 00:21): RedSeal 22:23, OrangeSeal 22:48, YellowSeal 22:35. The last sheet had OrangeSeal 22:49 and YellowSeal 22:36.
- **Pizza packs** (lead, 00:21): 9 thumbnails, 3 strips, 3 upload packs, 5 titles each, 3 thumbnails each. All 15 stored picture links return 200 on the live app (Measured). Air gap passes for all 9 thumbnails against 5,250 pictures (Measured). The lead eyed each one at full and phone size (Judged). The lead said RedSeal was ready for the Library of Tehuti "tonight". No upload is on record.
- **Overnight audit** (lead, 01:36; worker, 01:37): 8 P0, 12 P1 and 15 P2 defects reported. Read-only. Nothing in the audit itself was fixed.
- **Late worker pushes** (02:10 to 02:21): Numbers and pairing loops stopped on a scratch copy. These follow-ups have no PR on record.

## What worked and what failed

**Worked** (judge named):
- Grill: 300 of 300 browser checks, scratch copy (worker, 05:51).
- Gold gauntlet, PR 152: 254 of 254 browser checks and 563 of 563 pytest, 2 skipped (worker, scratch copy).
- Numbers idle: 0 redraws in 10 seconds. Voice cache clear: one request. Pairing: one request per call (worker, scratch copy, 02:21).
- Ideas CSP errors: 0, down from 309 (worker, scratch copy, 02:15).
- Mobile overflow: 0 on the 4 main tabs (lead, 01:34, at older HEAD).
- Pizza masters: 0 compile errors, readiness 100 of 100 (lead, 22:16 on 11 Dec).

**Failed or not met:**
- Render speed target of 5 times: measured 1.4 to 1.6 times (worker, 20:44 on 11 Dec). Newer PR titles claim more (PR 154 claims 74% less render time). These are the authors' claims, not re-measured here.
- Computer Files, Video Steps Scenes and Vault return 500. Skill discovery returns 400. About 90 Ideas SVG links return 403. All re-proven by the lead at an older HEAD (01:34). PR 144 says it fixed them. No later test on record.
- Search "Memory" filter silently searches everything (lead, 01:00).
- Feed shows only settings changes, not renders, approvals or failures (lead, 01:00). PR 147 claims a Studio Pulse feed. Not re-checked.
- `test_scorecard_uses_only_sourced_numbers` failed at base (worker, 02:15). Not shown fixed.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line: "What kind of slop is that?" Dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD is ottoman12f, 25 Nov 11:25, stopped at Pictures and form. DONE: strip-japan (60 s, 0.008751 US).
- Pizza masters (lead, 11 Dec): 1080p30, H.264, AAC 48 kHz, −14.2 LUFS, real abv_v9 voice, timed to words. Motion check: RedSeal pass. OrangeSeal and YellowSeal one flag each, which the lead calls boundary effects.
- Known flaws (lead): blackout tails are not pure black. Slight overlaps in three shots. Chapter headers drift off the top edge. YellowSeal's parade shows William James twice.
- No outside viewer has watched a full master.
- The pipeline still pauses at the $50 workspace and $25 channel caps. No setting changes them (worker, 01:08).
- Formula id migration not done (worker, 23:01 on 11 Dec). The 01:06 "Formula migration" changed seat text and chapter pods, not run folders or ids.

## Web app and rooms

- Merged on main: the 462-row LOT archive in List, Calendar, Board and Steps (read-only); three-hub studio; one 7-stage Formula bar; guided 21-minute film picker; cross-city remote page; Settings at 8 items.
- W6 (PR 158): Vault counts packs, not folder versions. Seals catalog and Vault show only a non-admin viewer's own channels and Seals. Settings Channels fails closed while loading. Service worker at gold-5. No test result reported.
- Pushed, no PR on record: W2-2 (02:21), W2-3 (02:15), W2-4 (02:14), and lanes R2, R3, R4 and P3. The Mac memory chip stays hidden until the health check reports memory.
- Still open:
  - Ideas Seal title list is empty on a worktree copy only. Live passes (worker, 00:08).
  - The YouTube link has not been tried on the real YouTube site (mocked).
  - Still-QA toggle not wired. Turning it off would mark films render-ready with no QA.
  - Settings Account theme buttons wrote the shared profile (worker, 02:14). PR 152's title says "per-user theme". Not re-checked.
  - The Settings pill reads "Formula 1.3". The version shows only in its tooltip.
- The live server answers 200 (lead, 01:26) and serves the new picture route (lead, 00:20). Whether it runs the newest merged code is not on record.

## Mac app and APK

- One APK file built. Nothing has run on a real phone. An Android emulator run (lead, 24 Nov) passed 19 checks and failed 3, then paused.
- Cross-city link: three devices paired live (11 Dec 19:22). A quick link changes on restart. A named link keeps its address once set. None is set on record.
- No Mac app build shipped. PR 39's claim is not verified.
- Release lock stays closed. No single build with both suites green is on record.
- Version: a single VERSION file says 1.3.6. The backend and law lint still report 1.2.6 (worker, 04:26).

## Agents running now

- The live agent page did not answer at 08:03. Running agents are unknown. This is not proof that nothing runs.
- Transcripts written in the last 10 minutes: 0. Mac load (1, 5, 15 min): 2, 2, 1.
- Last messages: lead, 01:36 (overnight report). Worker TEHUTI, W6 entry, merged as PR 158 at 06:34 EAT.
- Gemini is not signed in on this Mac. Chapter pods fall back to Claude Code.

## Money spent on services

Total $41.4358 over 14,250 calls. Unchanged since the last sheet.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46. Pizza voice $1.43.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap: $41.44 of $45.

## Broken, blocked or open

- Four pilot preview files overwritten at 01:09 by a test click. Not recovered (worker and lead, 01:36).
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Eight P0 defects from the 01:37 audit: Numbers loops and pairing fixed on scratch (02:21). Ideas CSP errors fixed on scratch (02:15). The 500s, 400 and 403 are claimed fixed in PR 144 and not re-tested.
- Version mismatch: backend and law lint say 1.2.6. Some screens say 1.3.6.
- RedSeal quotes: 5 of 6 do not match the book edition named (lead, 00:21). Not fixed.
- Third RedSeal hardlink not located. Nothing deleted.
- Blackout tails: the encoder rounds the last second up. Fixing it means re-encoding, which the brief ruled out.
- Pinterest picture rights: licence proven only for the Gérôme painting.
- Title generator ignores the idea it is given. The file `craft_check.py` required by the worker rules is missing from this checkout (lead, 00:21).
- Still-QA toggle not wired. Formula id migration not done.
- Full pytest result not confirmed. Last reported: 672 passed (05:51), with 10 tests also red on main.

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go. The lead notes its scripts were hand-written by an agent, not made by Juju.
2. Look at the 3 title options in the app. Sign-in needed; the lead did not see them.
3. Confirm the OrangeSeal and YellowSeal channel links.
4. Decide Pinterest picture rights for the Pizza thumbnails.
5. Yellow parade: keep or replace the second William James figure.
6. Blackout tail: approve a re-encode job, or accept the grey tail.
7. Watch one Pizza master in full. No outside viewer has.
8. Google balance: no top-up or spend decision on record. Voice cap $41.44 of $45.
9. Formula migration: go-ahead to move run folders and change database ids.
10. Restart the live server, if the newest code is needed.

























# Sheet of 06:01 EAT, Sat 12 Dec 2026

## Changed since the last sheet

As of 06:01 EAT, Sat 12 Dec 2026. Last sheet: 04:01 EAT, same day.

- **PRs 151 to 157 merged** since the last sheet. Newest is PR 157, merged 05:53 EAT. The PR list shows 0 open, 60 merged, 0 closed. Every PR still shows FAILURE and SKIPPED checks. PR titles claim speed gains (for example "-61.5%" on the bootstrap and "68-74% faster" renders). These are the authors' claims. Nothing here re-measured them.
- **Juju Lite version:** one VERSION file now says 1.3.6 (worker, 04:26). The backend still reports 1.2.6.
- **Final live-browser grill (lane W5):** the worker reports 300 of 300 browser checks passing, with 0 console, HTTP or page errors, on a scratch copy. The 05:52 entry says **7 screen flaws fixed**. It is newer than the 05:51 entry, which said 6, so 7 is the count. Branch pushed. No PR.
- **Full pytest:** the 05:51 entry reports 672 passed. It also says 10 failing tests were red on main too. The final full run was still going, so this is unverified.
- Unchanged: finish check 1 of 23. Money $41.4358 over 14,250 calls. Rooms drawn 0. Decisions 0. APK files 1. Logged attempts 594 kept, 77 reverted, 52 inconclusive. Film runs: 4 DONE, 4 FAILED, 24 HOLD.
- Rust code: 45,945 lines in 10 crates (was 41,348).

## What worked and what failed

**Worked** (judge named):
- Grill: 300 of 300 browser checks (worker, scratch copy, 05:51).
- Gold gauntlet, merged as PR 152: 254 of 254 browser checks and 563 of 563 pytest, 2 skipped (worker, scratch copy).
- Numbers redraws: 0 in 10 seconds idle. A voice cache clear gives one request. Pairing gives one request per call (worker, scratch copy, 02:21).
- Ideas CSP errors: 0 on desktop and phone, down from 309 (worker, 02:15).
- Packaging links: 15 of 15 return OK on the live app (worker, 00:21 12 Dec).
- Pizza masters: 0 compile errors, readiness 100 of 100 (lead, 22:16 11 Dec).

**Failed or not met:**
- Render speed target of 5 times: measured 1.4 to 1.6 times (TEHUTI, 20:44 11 Dec). The newer PR titles claim more. Not re-measured here.
- Computer Files, Video Steps Scenes and Vault returned 500 (worker, 01:34, before later fixes). The gauntlet reports no 4xx or 5xx, but it does not name these routes. Each is unconfirmed.
- Skill discovery returned 400 on one bad skill file (01:34). About 90 SVG links in Ideas returned 403 (01:10). Fixes not confirmed.
- `test_scorecard_uses_only_sourced_numbers` failed at base (02:15). Not shown fixed. The gauntlet worker reports `test_ui_text_economy_126` at 7 of 7 on HEAD.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". "What kind of slop is that?" The dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs: newest HOLD is ottoman12f, 25 Nov 11:25. DONE: strip-japan (60 s, 0.008751 US).
- Pizza masters (lead, 11 Dec): RedSeal 22:23, OrangeSeal 22:49, YellowSeal 22:36. 1080p30, H.264, AAC 48 kHz, −14.2 LUFS, real abv_v9 voice, timed to words. Motion check: RedSeal pass. OrangeSeal and YellowSeal each one flag, which the lead calls boundary effects.
- Known flaws (lead): blackout tails are not pure black. Slight overlaps in three shots. Chapter headers drift off the top edge. YellowSeal's parade shows William James twice.
- No outside viewer has watched a full master.
- Packaging (worker, 00:21 12 Dec): an upload pack exists for each film, each with 3 title and thumbnail options. Upload is Ambi's call.
- The pipeline still pauses at the $50 workspace and $25 channel caps. No setting changes them (TEHUTI, 01:08).
- Formula id migration not done (TEHUTI, 23:01 11 Dec).

## Web app and rooms

- Juju Lite has: the 462 LOT archive in List, Calendar, Board and Steps (read-only); a three-hub studio; one 7-stage Formula bar; a guided 21-minute film picker; the cross-city remote page; Settings at 8 items.
- New: the W5 grill fixed 7 screen flaws on its branch. It is not merged. The 05:51 entry names Ideas, Computer, Settings, modals and responsive styling.
- Still open:
  - Ideas Seal title list is empty on the worktree copy only. Live passes.
  - The YouTube link has not been tried on real youtube.com (mocked).
  - Still-QA toggle not wired. Turning it off would mark films render-ready with no QA.
  - Some routes need a live server restart. No restart on record.
  - Settings Account theme buttons still write the shared profile (worker, 02:14).
  - The Settings pill reads "Formula 1.3". The version shows only in its tooltip.
- The grill ran on a scratch copy only. The live app is not re-tested on record.

## Mac app and APK

- One APK file built. Nothing has run on a real phone. An Android emulator run (lead, 24 Nov) passed 19 checks and failed 3, then paused.
- Cross-city link: three devices paired live (11 Dec 19:22). A quick link changes on every restart. A named link keeps its address once set. None is set on record.
- No Mac app build named or shipped. PR 39's claim is not verified.
- Release lock stays closed. No single build with both suites green is on record.

## Agents running now

- The live agent page did not answer at 06:01. Running agents are unknown. This is not proof that nothing runs.
- Transcripts written in the last 10 minutes: 0. Mac load: 2, 2, 2.
- Last messages: worker TEHUTI, 05:52 12 Dec (grill, branch pushed). Lead, 22:16 11 Dec (Pizza masters).
- Gemini is not signed in on this Mac. Chapter pods fall back to Claude Code.

## Money spent on services

Total $41.4358 over 14,250 calls. Unchanged since the last sheet.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46. Pizza voice $1.43.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap: $41.44 of $45.

## Broken, blocked or open

- Four pilot preview files overwritten at 01:09. Not recovered (worker, 01:36).
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Eight P0 defects from the audit (01:37). Fixes for the Numbers loops, pairing and Settings are reported in main. Not all eight re-checked on record.
- Version mismatch: the backend and law lint say 1.2.6. The screen says 1.3.6 in places.
- Live server restart needed.
- RedSeal quote wording does not match its book edition in 5 of 6 quotes (worker).
- Third RedSeal hardlink not located. Nothing deleted.
- Blackout tails: the encoder rounds the last second up. Fixing it means re-encoding, which the brief ruled out.
- Pinterest picture rights: licence proven only for the Gérôme painting.
- Still-QA toggle not wired. Formula id migration not done.
- Grill branch pushed with no PR. Final full pytest result not confirmed.

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go. The worker reports the scripts were hand-written by an agent, not made by Juju.
2. Confirm the OrangeSeal and YellowSeal channel links.
3. Decide Pinterest picture rights for the Pizza thumbnails.
4. Yellow parade: keep or replace the second William James figure.
5. Blackout tail: approve a re-encode job, or accept the grey tail.
6. Restart the live server.
7. Google balance: no top-up or spend decision on record. Voice cap at $41.44 of $45.
8. Formula migration: go-ahead to move run folders and change database ids.
9. Watch one Pizza master in full. No outside viewer has.


























# Sheet of 04:01 EAT, Sat 12 Dec 2026

## Changed since the last sheet

As of 04:01 EAT, Sat 12 Dec 2026. Last sheet: 01:59 EAT, Sat 12 Dec.

- **Juju Lite merges, now PRs 135 to 150.** PRs 144 to 150 are new since the last sheet and all merged. Newest is PR 150, merged 03:42 EAT (no-vanity intros). Also new: PR 148 (Formula museum harvester and BiRefNet cropper, Seals 1.3.5) and PR 149 (divider-free blueprints, Seals 1.3.5). PRs 144 to 147 are the Wave 2 backend, Numbers and Settings, Ideas/Approvals/Computer, and Pulse/Search lanes. Every PR still shows FAILURE and SKIPPED checks.
- **Pull requests:** 0 open, 60 merged, 0 closed. The merged count did not change from the FACTS list, so the 10 new PRs listed in messages are not reflected in the count. The commit list and PR list are the newer source.
- **Wave 2 fixes in main** (lead log, 02:10 to 02:31): Numbers and pairing loops stopped (commit 241f6ca6 and PR 145). Settings cut from 15 to 8 items. Studio Pulse feed and archive search added. Ideas CSP errors removed (PR 146). These are reported by the worker; not re-measured here.
- **Still open from the last sheet:** the four pilot preview files overwritten at 01:09 are not recovered.
- **Unchanged:** finish check 1 of 23. Money $41.4358 over 14,250 calls. Rooms drawn 0. Decisions 0. APK files 1.

## What worked and what failed

**Worked** (judge named):
- Numbers redraws: 0 in 10 seconds idle; voice cache clear gives one request (worker, scratch :4897, 02:21).
- Pairing: 1 request per pair call, not 382 (worker, 02:21).
- Ideas CSP errors: 0 on desktop and phone, down from 309 (worker, scratch :4899, 02:15).
- Strict mobile overflow on the four main tabs: 0 (worker, 01:34).
- Law lint 8 of 8 on the latest commits (lead and worker logs).
- Pulse feed, Search fix, Computer memory line: reported done by the worker (02:14, 02:15). The Computer Pi chip is hidden until the server adds a memory field (worker, 02:15).

**Failed:**
- Computer Files 500; Video Steps Scenes 500; Vault 500 (worker, 01:34, before the 02:31 fix; not re-tested on record).
- Skill discovery 400 on one bad skill file (worker, 01:34; fix not confirmed).
- About 90 SVG links in Ideas refused 403 (worker, 01:10; fix not confirmed).
- Test `test_ui_text_economy_126` and `test_scorecard_uses_only_sourced_numbers` were failing at base (worker, 02:10 and 02:15). Not shown fixed.
- Rendering speed on the renderer: byte-identical 1.4 to 1.6 times faster. Target 5 times not met (TEHUTI, 20:44 11 Dec).

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage"; "What kind of slop is that?"; the dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak"; a screen "a mess"; agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25. DONE: strip-japan (60 s, 0.008751 US).
- Pizza masters (lead, 11 Dec): RedSeal 22:23, OrangeSeal 22:49, YellowSeal 22:36. 1080p30, H.264, AAC 48 kHz, −14.2 LUFS, voiced with abv_v9, timed to words.
- Known flaws (lead): blackout tails not pure black; slight overlaps in RedSeal ch6_s03, OrangeSeal ch4_s08 and YellowSeal ch4_s22; chapter headers drift off the top edge; YellowSeal's parade shows William James twice.
- No outside viewer has watched a full master. Several web-scanned stand-ins have no proven licence.
- Pipeline still pauses at the $50 workspace and $25 channel caps, with no setting to change them (TEHUTI, 01:08).
- Formula id migration not done. The coordinator must move the run folder and database ids after V2 (TEHUTI, 23:01 11 Dec).

## Web app and rooms

- Juju Lite now has: the 462 LOT archive in List, Calendar, Board and Steps (read-only, with a month and year jumper); a three-hub studio with a Studio Director front door; one 7-stage Formula bar in Steps; a guided 21-minute film picker; the cross-city remote page with per-device pairing; Settings at 8 items.
- Still open: Ideas Seal title list empty on a worktree server only (vault check fails there; live server passes). The YouTube link has not been tried on real youtube.com (mocked).
- Still-QA toggle not wired. Turning it off would mark films render-ready with no QA.
- Live server restart needed for some routes. No restart on record.
- The Settings Account theme buttons still write the shared profile (worker, 02:14).

## Mac app and APK

- One APK file built. Nothing has run on a real phone.
- Cross-city link: three devices paired live (11 Dec 19:22). A quick link changes address on every restart. A named link keeps it only when set. Not set on record.
- No Mac app build named or shipped. PR 39's claim is not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Transcripts written in the last 10 minutes: 0.
- Last messages: worker 02:21 12 Dec (Numbers follow-up); lead 03:42 12 Dec (PR 150 merged).
- Gemini is not signed in on this Mac, so chapter pods fall back to Claude Code.

## Money spent on services

Total $41.4358 over 14,250 calls. Unchanged since the last sheet.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46. Pizza voice $1.43.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.

## Broken, blocked or open

- Eight P0 defects from the audit (01:37). Wave 2 fixes reported in main for the loops and Settings; not all eight confirmed.
- Four pilot preview files overwritten 01:09; not recovered.
- RedSeal quote wording mismatched in 5 of 6.
- Pinterest picture rights: licence proven only for the Gérôme painting.
- Live server restart needed.
- Blackout tails: encoder rounds the last second up. Fixing it means re-encoding, which the brief ruled out.
- Formula migration not done.
- Still-QA toggle not wired.
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Third RedSeal hardlink not located. Nothing deleted.
- Lane branches with no PR: W3 final gauntlet (fixes committed, push and full suite pending, worker 04:xx).

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go. The worker reports the scripts were hand-written by an agent, not made by Juju.
2. Confirm the OrangeSeal and YellowSeal channel links.
3. Decide on Pinterest picture rights for the Pizza thumbnails.
4. Yellow parade: keep or replace the second William James figure.
5. Blackout tail: approve a re-encode job, or accept the grey tail.
6. Restart the live server.
7. Google balance: no top-up or spend decision on record. Voice cap: $41.44 of $45.
8. Formula migration: go-ahead to move run folders and change database ids.
9. Watch one Pizza master in full. No outside viewer has.



























# Sheet of 01:59 EAT, Sat 12 Dec 2026

## Changed since the last sheet

As of 01:59 EAT, Sat 12 Dec 2026. Last sheet: 23:57 EAT, Fri 11 Dec.

- **Juju Lite merges:** PRs 134 to 143 are merged. Newest is PR 143, merged 01:54 EAT. Included: the 462-row Notion archive in List (PR 135), the real Formula 1.2.6 brain (PR 138), past LOT videos on Calendar and Board (PR 139), monthly budget removed (PR 140), and the gold pass on Ideas, Approvals and Computer Remote (PRs 141, 142). Day-log entries from 00:08 to 01:18 said "pushed, no PR". The PR list supersedes them.
- **Pizza packaging** (worker, 00:21): three upload packs, nine thumbnails, three title strips. All 15 stored picture links return OK on the running app. The worker says RedSeal is ready for the Library of Tehuti tonight. Whether to upload is Ambi's call.
- **Dogfood audit** (worker, 01:37, read-only): 35 defects, 8 P0, 12 P1, 15 P2. Measured on a scratch copy at an earlier commit. Main has moved since, so line numbers need a re-check.
- **Mistake:** a sweep click on the 60-second pilot overwrote four preview files in the RedSeal pilot folder at 01:09. The originals are not recovered. Disclosed by the worker.
- **UX blueprint** written (worker, 01:00). No unit from it is built on record.
- **Unchanged:** finish check 1 of 23. Money $41.4358 over 14,250 calls. Rooms drawn 0. Decisions 0. APK files 1. Every listed PR still shows FAILURE and SKIPPED checks. Cause not on record.

## What worked and what failed

**Worked** (judge named):
- None of the nine Pizza thumbnails matches any of 5,250 pictures used or gathered (worker, checked by file and near-identical match). The two closest were looked at by the worker and are clearly different.
- Notion archive: 462 rows in List on a scratch copy, at 1440 and 390 widths. 116 tests pass on seven suites, 58 on others (TEHUTI, 00:08). Not tested against real youtube.com; mocked.
- Past LOT videos: May 2024 shows past videos on a scratch copy. 76 tests pass (TEHUTI, 01:13).
- Gold pass: 71 gates pass, law lint 8 of 8 (TEHUTI, 01:18). Escape closes the Ideas lightbox. The earlier audit had found it did not.
- Strict mobile overflow on the four main tabs: 0 (worker, 01:34).

**Failed:**
- Numbers redraws about 225 times a second while idle. Pairing requests loop: 382 failed in 5 seconds (worker, scratch copy).
- Computer Files 500. Video Steps Scenes 500. Vault 500. Skill discovery 400, because one bad skill file breaks the list. About 90 SVG links in Ideas refused (403). Ideas image retries cause 309 console errors per open.
- RedSeal: 5 of 6 on-screen quotes do not match the wording of the book edition named (worker).
- Feed shows only settings changes. Search's "Memory" filter silently searches everything.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage"; "What kind of slop is that?"; the dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak"; a screen "a mess"; agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25. DONE: strip-japan (60 s, 0.008751 US).
- Pizza masters (lead, 11 Dec): 1080p30, H.264, AAC 48 kHz. RedSeal 22:23, OrangeSeal 22:49, YellowSeal 22:36. Loudness −14.2 LUFS. Voiced with abv_v9, timed to words.
- Known flaws (lead): blackout tails not pure black; slight overlaps in RedSeal ch6_s03, OrangeSeal ch4_s08 and YellowSeal ch4_s22; chapter headers drift off the top edge; YellowSeal's parade shows William James twice.
- No outside viewer has watched a full master. Several web-scanned stand-ins have no proven licence.
- Pipeline still pauses at the $50 workspace and $25 channel caps, with no setting to change them (TEHUTI, 01:08).
- Renderer: 1.4 to 1.6 times faster, byte-identical output. Target 5 times not met. Harvest not faster (TEHUTI, 20:44 11 Dec).
- Formula id migration not done. The coordinator must move the run folder and database ids after V2.

## Web app and rooms

- Juju Lite now has: the 462 LOT archive in List, Calendar, Board and Steps (read-only); a three-hub studio with a Studio Director front door; one 7-stage Formula bar in Steps; a guided 21-minute film picker; the cross-city remote page with per-device pairing.
- Still wrong: the Numbers loop; Computer Files and Steps Scenes 500s; monthly-budget wording still live (audit, earlier commit); a hard-coded "16GB guard" line on Computer with no real reading; phone tap targets under 36 px; "Run next step" offered on a finished film with no step rows.
- Blueprint proposes cutting Settings from 15 items to 8. Not built.
- Still-QA toggle not wired. Turning it off would mark films render-ready with no QA.
- Live server restart needed for the timeline route and remote link. No restart on record.
- Worker could not see the three packaging options in the app; sign-in needed.

## Mac app and APK

- One APK file built. Nothing has run on a real phone.
- Cross-city link: three devices paired live (SW4, 11 Dec 19:22). A quick link changes address on every restart. A named link keeps it only when set. Not set on record.
- No Mac app build named or shipped. PR 39's claim is not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Transcripts written in the last 10 minutes: 0.
- Last messages: lead 22:16 11 Dec. Worker 01:36 12 Dec.
- Auto-logs for the 00:03 and 01:06 lanes said work was still pending. No later entry closes them.
- Gemini is not signed in on this Mac, so chapter pods fall back to Claude Code.

## Money spent on services

Total $41.4358 over 14,250 calls. Unchanged since the last sheet.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46. Pizza voice $1.43.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.

## Broken, blocked or open

- Eight P0 defects from the audit: nothing fixed. Numbers and pairing loops first, per the worker's order.
- Four pilot preview files overwritten; not recovered.
- RedSeal quote wording mismatched in 5 of 6.
- Pinterest picture rights: licence proven only for the Gérôme painting.
- Live server restart needed.
- Blackout tails: encoder rounds the last second up. Fixing it means re-encoding, which the brief ruled out.
- Formula migration not done.
- Still-QA toggle not wired.
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Third RedSeal hardlink not located. Nothing deleted.

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti tonight: go or no-go. The worker reports the scripts were hand-written by an agent, not made by Juju.
2. Confirm the OrangeSeal and YellowSeal channel links.
3. Decide on Pinterest picture rights for the Pizza thumbnails.
4. Yellow parade: keep or replace the second William James figure.
5. Blackout tail: approve a re-encode job, or accept the grey tail.
6. Restart the live server.
7. Google balance: no top-up or spend decision on record. Voice cap: $41.44 of $45.
8. Formula migration: go-ahead to move run folders and change database ids.
9. Wave 2 go-ahead on the dogfood fixes.
10. Watch one Pizza master in full. No outside viewer has.




























# Sheet of 23:57 EAT, Fri 11 Dec 2026

## Changed since the last sheet

As of 23:57 EAT, Fri 11 Dec 2026. Last sheet: 21:53 EAT.

- **Pizza masters finished.** The lead reports the RedSeal re-render with the ch6_s09 fix is done and holds (22:09). All three films are voiced with the real abv_v9 voice and timed to the words (22:16). Lengths: RedSeal 22:23, OrangeSeal 22:49, YellowSeal 22:36. Loudness is −14.2 LUFS (lead, 22:16). This corrects the worker's −16.0 (18:24).
- **Motion QA done** (lead, 22:05): no real freezes, two flags at planned blackouts. The lead reports the listening and sync checks done (22:16).
- **Voice spend** for the three films: $1.43 (lead).
- **Stage prober** reads the real masters 7 of 7 verified (M4, 23:19), up from 6 of 7 (23:05).
- **Seal packaging:** a bare "new <seal> video" opens three title and thumbnail cards first (M4).
- **Notion archive:** 462 rows and 379 thumbnails exported and verified (worker, 23:14).
- **Seal art:** cut-outs for the new Seals are done. A worker is writing the compositor (23:54). Not finished.
- **Pull requests:** 60 merged, 0 open, 0 closed. Newest merged is PR 133 at 23:21. Every PR still shows FAILURE and SKIPPED checks. Cause not on record.
- **Mac load** (1, 5, 15 min): 6, 4, 4 (was 41, 39, 34).
- **Money:** ledger $41.4358 over 14,250 calls (was $41.4145 over 14,197).
- **Unchanged:** finish check 1 of 23. Rooms drawn 0. Decisions 0. APK files 1.

## What worked and what failed

**Worked** (judge named):
- Pizza audio sits within 23–50 ms of the timing file; speech-to-text hears 98.2–98.7% of the script (lead, 22:16).
- Final renders: 0 stalls (lead), on a pinned binary copy.
- Cross-city remote link: three devices paired live; signing one out left the others in (SW4, 19:22).
- Renderer frames are byte-identical to base (S1, SW1). Speed 1.4–1.6x (SW1), 1.69x end to end (S1).
- Still-QA: 131 beats to 23 sheets in 9.2 s (S1).
- Tests: 226 pass, 5 skipped (SW5, 21:23).

**Failed or open:**
- 5x speed target not met. Cold harvest about 15 min a film (estimate). Harvest did not get faster (SW1). Under 2 hours for three films is not shown.
- Renderer deadlock hung the PR 122 binary (worker, 18:24). The fix is in PR 125 (S1). No later re-check on record.
- Folio pictures fail strict checks: 0 of 66 verified quotes (SW2).
- Swarm director was tested on simulated messy DeepSeek output only (SW2).

**Ambi's refusals (his sense, not softened):**
- 24 Nov: code-drawn frames "garbage"; "What kind of slop is that?"; the dot strip "the worst looking thing ive ever seen"; the palette sheet "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "very weak"; screen "a mess"; agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen". "None of this is the 4phy system".
- Undated, via lead: "Understood: no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. The record does not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD ottoman12f (25 Nov 11:25). Newest FAILED proof12c (25 Nov 09:47). DONE strip-japan (60 s, 0.008751 US).
- Pizza masters: 1080p30, H.264, AAC 48 kHz. Known flaws: blackout tails not pure black; mild overlaps in RedSeal ch6_s03, OrangeSeal ch4_s08 and YellowSeal ch4_s22; chapter headers drift off the top edge (lead).
- Stand-ins for Pizza include an ostracon, a Met scroll, a painted portrait, a Tuscan farmhouse, a lithograph and a Hiroshige print. Several web scans have no proven licence.
- Formula ids follow vid_<seal>_20m in code. Run folder and database ids are not migrated (SW5).
- Notion data: 33 rows have no LOT number; #0001 appears on two entries; 12 titles say "LOM VID".
- No outside viewer has judged a full master. Frames were judged only by their writers.

## Web app and rooms

- Rooms drawn: 0.
- Juju Lite: eight brain screens folded into three hubs (SW3, 19:52). Checked at 1440 and 390 pixel widths only.
- One 7-stage Formula bar in Steps (M3, 23:01). Launch 21m keeps 21 minutes (SW3, 20:20; SW5 says make-videos keeps target_minutes).
- Web cards for Seal packaging are not wired (M4).
- Still-QA toggle not wired. Turning it off would mark films render-ready with no QA (SW5).
- Live server needs a restart for the timeline route and the remote link. No restart on record.

## Mac app and APK

- One APK file built. Nothing has run on a real phone.
- No Mac app build is named or shipped.
- PR 39 claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- Remote quick link changes address on every restart. A named link keeps its address only with a token. Not set on record.
- Rust: 41,348 lines in 10 crates. Skills: 60.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Transcripts written in the last 10 minutes: 0.
- Lead: last message 22:16. Worker: last message 23:54.
- Sub-agents S1–S3, V1, SW1–SW5, M3, M4, N1 and F3 each reported pushed work and stopped. Not running on record.
- Gemini is not signed in on this Mac, so chapter pods fall back to Claude Code (M4).

## Money spent on services

Total $41.4358 over 14,250 calls.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. API voice and images blocked until above $0. No top-up on record.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46. Pizza voice $1.43.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.

## Broken, blocked or open

- Live server restart needed (timeline route, remote link).
- Blackout tails: the last second is not pure black. Encoder rounds up; RedSeal mean is 1.2 of 255 (lead). Fixing it means re-encoding, which the brief ruled out.
- Yellow parade shows one figure twice (lead).
- Renderer: 5x target not met. Harvest not faster.
- Formula migration not done.
- A third RedSeal hardlink not located. Nothing deleted (lead).
- Bench video overwritten at 15:08 by a `--help` run. Not restored on record.
- Repeats: 16 swapped, 8 kept on purpose. Haremhab and Scribe clash not named settled.
- DeepSeek answers (23:50). One older source said it was retired; the fact wins.

## Waiting on Ambi

1. Yellow parade: keep or replace the second William James figure (lead).
2. Blackout tail: approve a separate re-encode job, or accept the grey tail.
3. Restart the live server.
4. Pissarro: Yellow keeps two different Pissarro paintings of one boulevard. Ambi's call.
5. Google balance: no top-up or spend decision on record.
6. Voice cap: ledger at $41.44 of $45. Raise before any new voice run.
7. Formula migration: go-ahead to move the run folder and change database ids (SW5).
8. Watch one Pizza master in full. No outside viewer on record has.





























# Sheet of 21:53 EAT, Fri 11 Dec 2026

## Changed since the last sheet

As of 21:53 EAT, Fri 11 Dec 2026. Last sheet: 19:49 EAT.

- **Pizza masters re-rendered.** RedSeal's 1080p render was restarted at 21:30 after a crop fault on ch6_s09 (the wide scroll covered the lamp cut-out). The lead says RedSeal is re-rendering (about 27 minutes). No finish on record. The lead also reports ch5_s05 had the same fault, already fixed.
- **OrangeSeal and YellowSeal are rendered and verified by the lead.** Sync checked by eye (lead, 20:54 and 21:21). OrangeSeal's blackout tail was flagged at 20:30 for a grey cast; the lead reports that this check was on RedSeal only.
- **Grey tail on RedSeal.** The lead found the last second of the blackout at luma about 5, not 0. The re-render at 21:30 may or may not address it. Not on record as fixed.
- **Voice spend.** Lead reports $1.43 for all three films (RedSeal $0.47, OrangeSeal $0.49, YellowSeal $0.00 rerun from cache plus the original $0.47). The main ledger is at $41.41 of a $45 cap (lead, 20:00).
- **YellowSeal parade.** The lead reports all five figures now stand upright (20:12). At 21:22 the lead reports four figures at mid-shot, with the fifth opening later.
- **Motion QA and listening check.** Queued at 21:25. Not on record as done.
- **Pull requests:** 60 merged at last sheet; now 72 PRs in the list, 60 to 131 merged after that. 0 open, 0 closed. Every PR still shows FAILURE and SKIPPED checks. Cause not on record.
- **Money:** $41.4145 over 14,197 calls (unchanged since last sheet). Inworld unchanged at $5.7659, last ok 11 Dec 19:46.
- **Rust:** 41,348 lines in 10 crates (was 40,521).
- **Mac load** (1, 5, 15 min): 41, 39, 34 (was 21, 25, 27).
- **Logged attempts:** 586 kept, 77 reverted, 52 inconclusive (was 582 kept).
- **Unchanged:** finish check 1 of 23. Whole-film runs 4 DONE, 4 FAILED, 24 HOLD. Rooms drawn 0. Decisions 0. APK files 1.
- **Correction to the last sheet:** the last sheet said Pizza films use the 1080p render with "a 31-min attempt that hung". That is from the worker's report and stands.

## What worked and what failed

**Worked (measured or judged by the named writer):**
- Pizza masters rendered at 1080p30 by the worker (18:24). Probe checks and range requests passed then.
- Voice and retime for all three Pizza films (lead, 19:45 to 20:12). Voice caller dry run cost $0.47 / $0.49 / $0.47 (V1, 18:27). Real voice cost is on record for RedSeal and OrangeSeal only.
- Sync held on OrangeSeal and YellowSeal by eye (lead, 20:54 and 21:21).
- Renderer hang fix claimed by S1 (17:34); the lead's render ran in a background job and did not stall (not stated as proven).
- Still QA: 131 beats to 23 sheets in 9.2 s (S1, 17:34).
- Cross-city remote link: 3 devices paired on a real Cloudflare address; logging one out left the others in (SW4, 19:22).
- Juju Lite readiness: Pizza films score 100 on the scorer (S3, 16:49; worker reports the old 61/69/74 were a counting fault).

**Failed or open:**
- PR #122 renderer deadlock: still reported by the worker (18:24). The lead's RedSeal and YellowSeal renders ran past a 30-minute background limit, which stopped RedSeal at 94% (20:00). Restarted with a 2-hour limit.
- Renderer speed target 5 times not met: 2.19 times raster, 1.69 times end to end (S1). Another lane (SW1) reports 1.4 to 1.6 times, bit-exact, with the harvest not faster (20:44).
- Cold harvest about 15 minutes a film (estimate, S2). Under 2 hours for three films not shown.
- Blackout tail on RedSeal not black: luma about 5 (lead, 20:29). Not on record as fixed.
- RedSeal ch6_s09 wide scroll covering the lamp cut-out (lead, 21:28). Re-render in progress.

**Ambi's refusals and verdicts (his sense, not softened):**
- 24 Nov: code-drawn storyboard frames "garbage". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". 36-palette sheet: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "very weak". Screen clutter "a mess". Agent spend "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen". "None of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- **Finish check:** 1 of 23 clauses true, so not done. The facts do not name the clause.
- **Whole-film runs, unchanged:** newest HOLD is ottoman12f (11:25). Newest FAILED is proof12c (09:47). strip-japan is DONE (60 s, 0.008751 US, 08:34).
- **Pizza films (21 minutes, 1080p30):**
  - RedSeal: re-render started 21:30, about 27 minutes. Not finished on record. Grey tail and ch6_s09 fix pending in it.
  - OrangeSeal: rendered 20:53, sync checked by eye 20:54.
  - YellowSeal: rendered by 21:21, sync checked by eye 21:21. Parade shows four figures at mid-shot (lead, 21:22).
- **Voice:** all three voiced and retimed (lead, 20:12). Quote fixes checked by eye on OrangeSeal only (19:45).
- **Stand-ins:** an Egyptian ostracon for the stone; a Met scroll, not the Tao Te Ching; a painted portrait for Castiglione; a Tuscan farmhouse; a Roberts Abu Simbel lithograph for the parade hero; a Hiroshige rain print replaced for the umbrella. Several web scans have no proven licence.
- **Pissarro:** Yellow keeps two different Pissarro paintings of one boulevard. Ambi's call.
- **Reviews:** frames are judged only by their writers. No outside review on record.

## Web app and rooms

- **Rooms drawn:** 0. Studio tests: 144 pass (V1, 18:27); 132 pass (SW4, 19:22). SW5 reports 226 passed, 5 skipped (20:44 entry, 21:23).
- **Juju Lite:** LAN video with seeking; cross-city link with per-device QR pairing (SW4). Calendar, Steps, Ideas launch buttons and agent menu checked at two widths by SW3 (20:20). The final full test run was not on record at the last sheet; SW5 reports 226 passed.
- **Launch 21m** on idea cards posts through the API and keeps its length (SW3, 20:20). Make-videos path was fixed by SW5 (21:23).
- **Live server (port 4800):** started 10 Dec. Lacks the timeline route until restarted. Worker and SW4 both said it must restart. No restart on record.
- **Still QA toggle:** not wired. Turning it off would mark films render-ready with no QA (SW5, 21:23).
- **Stage column:** raw "edit" on the Pizza rows (S3). Set to "Final QC" by the worker at 18:12.
- **Formula rename:** the temporary long-form name was retired by SW5 (21:23). Ids are `vid_<seal>_20m`; the run folder is to be migrated by the coordinator. Not on record as migrated.

## Mac app and APK

- One APK file built. No shipped build on record. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- Every listed PR shows FAILURE and SKIPPED checks. Cause not on record.
- Claims in PRs 62 to 131 and their commits: not tested.
- Nothing has run on a real phone.
- Rust: 41,348 lines in 10 crates. Skills: 60.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: last message 21:30 EAT. RedSeal re-render running (about 27 minutes from 21:30). Motion QA running on all three films (21:30).
- Worker (Tehuti): last message 18:24 in the messages on record.
- Sub-agents S1, S2, S3, V1, SW1, SW2, SW3, SW4, SW5: each reports pushed work and stopped. Not running on record.
- The fact count shows zero agent transcripts written in the last 10 minutes. The lead's messages show work to 21:30. The two do not agree.

## Money spent on services

Total $41.4145 over 14,197 calls (unchanged since last sheet).

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46. Voice for RedSeal $0.47, OrangeSeal $0.49. YellowSeal voice $0.47, rerun from cache $0.00 (lead).
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Google balance: −CA$4.67, read 09 Dec, not re-read. API voice and images blocked until above $0. No top-up on record.
- Main ledger: $41.41 of a $45 cap (lead, 20:00). Voice spend for all three films $1.43 (lead, 20:00).

## Broken, blocked or open

- Renderer deadlock: PR #122 binary hangs on a lock (worker, 18:24). Lead reports 30-minute background limit stopped RedSeal at 94% (20:00).
- RedSeal blackout tail not pure black: luma about 5 in the last second (lead, 20:29). Not on record as fixed.
- RedSeal ch6_s09 wide-scroll fault: re-render in progress (lead, 21:30).
- Live server: restart needed for the timeline route and the remote link.
- Bench video overwritten at 15:08 by a `--help` run. Not restored on record.
- Repeats: 16 swapped; 8 kept on purpose. Haremhab and Scribe clash from the 13:23 hash check is not named as settled.
- Quotes: checked by eye on OrangeSeal only (19:45). Red and Yellow quotes not on record as looked at in a still.
- End-of-film motion flag on each master: the worker reads it as a rounding edge, not fixed.
- Audio beds were not heard by anyone; measured and ear-checked only (ear score 90).
- Render sizes: masters at -16 LUFS; YouTube plays at -14.
- Remote link: quick mode changes address on restart. Final full test run not on record as passed.
- Lead reports motion QA and a listening check queued (21:25). Not on record as done.
- Pizza RedSeal master file not registered as a deliverable (SW3, 20:20).
- Not checked live: DeepSeek status (one source says retired). VPN provider (plan and PR 82 name different ones).

## Waiting on Ambi

1. **Restart the live server (port 4800).** Needed for the app to open the timelines and for the remote link.
2. **Google balance:** no top-up or spend decision on record.
3. **Voice cap:** main ledger at $41.41 of $45. Raise it further before any new voice run.
4. **Pissarro:** Yellow keeps two different Pissarro paintings of one boulevard. Left as his call.
5. **Watch the Pizza masters.** No viewer on record has judged a full master by eye outside the writers.
6. **Formula migration:** the coordinator needs a go-ahead to move `runs/pizza-20m` to `runs/longform-20m` and change the DB ids (SW5, 21:23).






























# Sheet of 19:49 EAT, Fri 11 Dec 2026

## Changed since the last sheet

As of 19:49 EAT, Fri 11 Dec 2026. Last sheet: 17:46 EAT.

- **Three Pizza masters rendered at 1080p30** (worker, 18:24). RedSeal 21:08.6, OrangeSeal 21:00.6, YellowSeal 20:54.7. Each file probes as 1920x1080, 30 fps, H.264 with AAC. Set to "Final QC" in the database. The worker checked them by eye (judged by the worker only).
- **Orange render stall fixed by workaround.** The PR #122 binary hangs on a lock. The worker rendered in resumable segments and recovered 2 stalls. The real fix is claimed by sub-agent S1 (17:34); not proven in a clean run.
- **Voice added to Pizza films** (worker, 19:26 to 19:45, through the purse). RedSeal voiced for $0.47, 124 calls OK. OrangeSeal voiced for $0.49, 22:49 long, readiness 100 (worker). YellowSeal voicing was in mixing at 19:45. Not confirmed done.
- **Fixes applied by the worker:** RedSeal pottery shard no longer half behind the woodcut (ch5_s05). OrangeSeal quote contrast darkened on four quote shots. Yellow umbrella cut-out fix was being planned at 19:31; not confirmed.
- **RedSeal 1080p render restarted at 19:31** with a pinned binary copy. About halfway at 19:45. Not finished.
- **Remote access built** (TEHUTI, 19:16 and 19:22, SW4). A cross-city link through Cloudflare, with one QR per device. Live test on a scratch server: 3 devices paired. A quick link changes its address on restart; only a named link keeps it. The final full test run was still going at 19:16; not on record.
- **Under-2-hour pipeline and still QA** (S2 17:28, S1 17:34). Still QA: 9.2 s for 131 beats. Renderer 2.19 times faster on raster. The 5 times target is not met.
- **Direct voice caller and retimer** (V1, 18:27). Dry run on the three films: $0.47, $0.49, $0.47. Not run live by V1. The main ledger is at $39.98 of a $40 cap, so a real run needs the $45 cap.
- **Juju Lite readiness** (S3, 16:49). Pizza films score 100 and "ready". The worker reports the old 61, 69, 74 were a counting fault.
- **Pull requests:** PRs 126 and 127 merged (15:30 and 16:43). PR 127 is the newest merged. PR list shows 0 open, 60 merged as at last sheet; the list now includes 123 to 127 merged after that. Every PR still shows FAILURE and SKIPPED checks. Cause not on record.
- **Money:** $41.4145 over 14,197 calls (was $39.9821 over 13,810). Inworld added 387 OK calls, last 11 Dec 19:46. Its total is $5.7659 (was $4.3336).
- **Rust:** 40,521 lines in 10 crates (was 38,453).
- **Mac load** (1, 5, 15 min): 21, 25, 27 (was 28, 44, 49).
- **Unchanged:** finish check 1 of 23. Whole-film runs 4 DONE, 4 FAILED, 24 HOLD. Rooms drawn 0. Decisions 0. APK files 1. Logged attempts 582 kept, 77 reverted, 52 inconclusive.

## What worked and what failed

**Worked (measured by the writer named):**
- Three 21-minute Pizza masters rendered at 1080p30, checked by the worker's eye. Motion check: every freeze is a planned blackout. One end-of-film flag on each, which the worker reads as a rounding edge (worker, 18:24).
- LAN check: health reachable, timeline 200, range requests 206 in 3.5 to 4.4 ms (worker, 18:24).
- Quote contrast on OrangeSeal: four quotes read clearly after the veil fix (worker, 19:45, by eye).
- Cross-city remote link: 3 devices paired on a real Cloudflare address; logging one out left the others in (SW4, 19:22).
- Still QA: 131 beats to 23 sheets in 9.2 s (S1, 17:34).

**Failed or open:**
- PR #122 renderer deadlocks on a background-image lock. The stack dumps show ffmpeg idle (worker, 18:24).
- Renderer speed target 5 times not met: 2.19 times raster, 1.69 times end to end (S1).
- Cold harvest about 15 minutes a film (estimate, S2). Under 2 hours for three films not shown.
- Voice caller V1 made no paid call. Its dry run is not a live proof.

**Ambi's refusals and verdicts (his sense, not softened):**
- 24 Nov: code-drawn storyboard frames "garbage". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". 36-palette sheet: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "very weak". Screen clutter "a mess". Agent spend "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen". "None of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- **Finish check:** 1 of 23 clauses true, so not done. The facts do not name the clause.
- **Whole-film runs, unchanged:** newest HOLD is ottoman12f (11:25). Newest FAILED is proof12c (09:47). strip-japan is DONE (60 s, 0.008751 US, 08:34).
- **Pizza films:** three 21-minute masters exist at 1080p30. RedSeal and OrangeSeal have voice (OrangeSeal per worker; RedSeal's mix step was running at 19:26). YellowSeal voice was in mixing at 19:45. The RedSeal 1080p render restarted at 19:31 and was about halfway at 19:45.
- **Stand-ins:** an Egyptian ostracon for the stone; a Met scroll, not the Tao Te Ching; a painted portrait for Castiglione; a Tuscan farmhouse; a Roberts Abu Simbel lithograph for the parade hero. Yellow's umbrella cut-out is from a Hiroshige rain print; a replacement was being sought. Several web scans have no proven licence.
- **Pissarro:** Yellow keeps two different Pissarro paintings of one boulevard. Ambi's call.
- **Reviews:** frames are judged only by their writers. No outside review on record.

## Web app and rooms

- **Rooms drawn:** 0. No web suite run since 5 Dec. Studio tests: 144 pass (V1, 18:27); 132 pass (SW4, 19:22).
- **Juju Lite:** LAN video with seeking; cross-city link with per-device QR pairing (SW4, TEHUTI 19:16). The final full test run was not on record at session end.
- **Live server (port 4800):** started 10 Dec. Lacks the timeline route until restarted. The worker and SW4 both say it must restart. No restart on record.
- **Stage column:** raw "edit" on the Pizza rows (S3). Set to "Final QC" by the worker at 18:12.

## Mac app and APK

- One APK file built. No shipped build on record. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- Every listed PR shows FAILURE and SKIPPED checks. Cause not on record.
- Claims in PRs 62 to 127 and their commits: not tested.
- Nothing has run on a real phone.
- Rust: 40,521 lines in 10 crates. Skills: 60. Still QA is not in the main binary yet; pods must rebuild after F3.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Worker (Tehuti): last message 19:45, OrangeSeal done, YellowSeal voicing in mixing, RedSeal render about halfway.
- Sub-agents S1, S2, S3, V1 and SW4: each reports pushed work and stopped. Not running on record.
- Lead: last message 12:00 EAT. Its 12:00 message is the only lead entry on record.
- The fact count shows zero agent transcripts written in the last 10 minutes. The messages show work to 19:45. The two do not agree.

## Money spent on services

Total $41.4145 over 14,197 calls (was $39.9821 over 13,810).

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46. Voice for RedSeal $0.47 and OrangeSeal $0.49 (worker).
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Google balance: −CA$4.67, read 09 Dec, not re-read. API voice and images blocked until above $0. No top-up on record.
- Main ledger: $39.98 of a $40 cap at 18:27 (V1). A real voice run needs the $45 cap.

## Broken, blocked or open

- Renderer deadlock: PR #122 binary hangs on a lock. Workaround in place; the real fix is claimed by S1 and not proven.
- RedSeal 1080p render: running from 19:31; not finished on record.
- YellowSeal voice mix and umbrella fix: not confirmed.
- Live server: restart needed for the timeline route and the remote link.
- Bench video overwritten at 15:08 by a `--help` run. Not restored on record.
- Repeats: 16 swapped; 8 kept on purpose. A Haremhab and Scribe clash from the 13:23 hash check is not named as settled.
- Quotes: checked by eye on OrangeSeal only (19:45). Red and Yellow quotes not on record as looked at in a still.
- End-of-film motion flag on each master: the worker reads it as a rounding edge, not fixed.
- Audio beds were not heard by anyone; measured and ear-checked only (ear score 90).
- Render sizes: masters at -16 LUFS; YouTube plays at -14.
- Remote link: quick mode changes address on restart. Final full test run not on record.
- Pull requests for branches from 16:49 to 19:22: PRs 123 to 127 merged; none for the V1 branch (lead to open).
- Not checked live: DeepSeek status (one source says retired). VPN provider (plan and PR 82 name different ones).

## Waiting on Ambi

1. **Restart the live server (port 4800).** Needed for F3 and the app to open the timelines and for the remote link.
2. **Google balance:** no top-up or spend decision on record.
3. **Voice cap:** the main ledger is at $39.98 of $40. A real voice run needs the cap raised to $45.
4. **Pissarro:** Yellow keeps two different Pissarro paintings of one boulevard (ch2_p32 and ch5_s04). Left as his call.
5. **Watch the Pizza masters.** No viewer on record has judged a full master by eye.































# Sheet of 17:46 EAT, Fri 11 Dec 2026

## Changed since the last sheet

As of 17:46 EAT, Fri 11 Dec 2026. Last sheet: 15:44 EAT.

- **Orange master rendered.** The worker reports a 53.3-minute render with one stall recovered (17:25). A lock hang at shot ch3_s25 at 16:59 killed a run; the watchdog dropped the half-written segment and resumed. Motion check and contact sheets were starting at 17:25. No result on record.
- **Yellow render started** at 17:27, 5 of 142 shots done (worker). No result yet.
- **RedSeal:** a motion check was still running at 16:33 (worker). The 15:17 hang is not reported as cleared.
- **Readiness:** the worker's 16:49 scorer change moves Red, Orange and Yellow from 61, 69 and 74 to 100, "ready" (worker). The earlier "not ready" flag is superseded. Whether any render step reads this score is not on record.
- **Cleanout tool added** (worker, 16:49). On a copy of the database: 8 clutter rows archived, 3 films kept. The live database was not written. Running it live is the coordinator's call after the renders.
- **Three branches pushed, no pull request on record:** cleanout and readiness (16:49); under-2-hour harvest and stitch (17:28); renderer speed and still QA (17:34). Each branch's worker reports its own tests passing. None has run its full live path.
- **Renderer speed:** 2.19 times faster on raster, 1.69 times end to end (17:34, sub-agent S1). The 5 times target is not met.
- **Pull requests:** PRs 123 to 125 merged 13:50 to 14:36. PR 125 is the newest merged PR. PR list shows 0 open, 60 merged.
- **Mac load** (1, 5, 15 min): 28, 44, 49. Was 2, 3, 5.
- **Logged attempts:** 582 kept, 77 reverted, 52 inconclusive. Was 581, 76, 52.
- **Unchanged:** finish check 1 of 23. Whole-film runs 4 DONE, 4 FAILED, 24 HOLD. Rooms drawn 0. Decisions 0. APK files 1. 13,810 paid calls, $39.9821.

## What worked and what failed

**Worked (measured by the writer named):**
- Three Pizza masters compile at 1080p30 with 0 errors: Red 131 shots, 21:08.61; Orange 133 shots, 21:00.56; Yellow 142 shots, 20:54.69 (worker, 15:09).
- Text-free shots: Red 87.2%, Orange 83.8%, Yellow 85.0%. Small credit lines may count as text, so these may be low (worker).
- 16 repeated pictures across chapters were swapped and each was checked as a 16:9 frame. 8 deliberate repeats are kept and marked for review (worker, 15:09; corrected from 9).
- Juju Lite, Tehuti, 08:47 to 09:28: a 236 MB 1080p film seeks in 8.5 ms. A warm harvest rerun serves 6 of 6 from cache in 0.69 ms.
- Orange master finished rendering (17:25). Its quality is not judged on record.

**Failed or open:**
- RedSeal 1080p render hung at 119 MB from 15:17. Motion check started by 16:33. No clearance recorded.
- Orange render hit the lock hang at 16:59. The sub-agent S1 lock fix was logged at 17:34, after that hang. The fix is not proven by a clean run.
- Renderer speed target not met (above).
- Quote placement was checked by position only. No frame has been looked at.

**Ambi's refusals and verdicts (his sense, not softened):**
- 24 Nov: code-drawn storyboard frames "garbage". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". 36-palette sheet: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "very weak". Screen clutter "a mess". Agent spend "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen". "None of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- **Finish check:** 1 of 23 clauses true, so not done. The facts do not name the clause.
- **Whole-film runs, unchanged:** newest HOLD is ottoman12f (11:25, stopped at Pictures and form). Newest FAILED is proof12c (09:47, stopped at Render and mix). strip-japan is DONE (60 s, 0.008751 US, 08:34).
- **Pizza films:** three masters exist. Orange has a 1080p render (17:25). Red's render status is unclear (above). Yellow is rendering (17:27).
- **Voice:** none in any render. Timing is a 178 wpm dry run.
- **Stand-ins:** an Egyptian ostracon for the stone; a Met scroll, not the Tao Te Ching; a painted portrait for Castiglione; a Tuscan farmhouse. Several web scans have no proven licence. Three replaced Orange sources are still marked used.
- **Pipeline:** the under-2-hour harvest and stitch were checked on the Pizza films only in check mode. Never run live: anchor and cutout slots, a whole-film harvest, real BiRefNet mattes (sub-agent S2, 17:28). Cold harvest is about 15 minutes a film (estimate). Under 2 hours for three films is not shown.
- **Reviews:** frames are judged only by their writers. No outside review on record.

## Web app and rooms

- **Rooms drawn:** 0. No web suite run since 5 Dec. Studio tests 64 of 65 (08:52).
- **Juju Lite:** LAN video with seeking, six-candidate picker, QA sheets and a host option. The Mac side was checked. A second laptop has not been tested.
- **Ambi's stated goal:** watch on two laptops. The LAN check was written at 15:14 and is not run on record.
- **Approvals banner:** shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface. Not fixed on record.

## Mac app and APK

- One APK file built. No shipped build on record. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- Every listed PR shows FAILURE and SKIPPED checks. Cause not on record.
- Claims in PRs 62 to 125 and their commits: not tested.
- Nothing has run on a real phone.
- Rust: 38,453 lines in 10 crates. Skills: 60. The still-QA speed work is not in the main binary yet; pods must rebuild after the render.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Worker (Tehuti): last message 17:27, Yellow render running. Orange motion check running.
- Sub-agents S1, S2 and S3: last logs 16:49, 17:28 and 17:34. Each reports pushed work and stopped. Not running on record.
- Lead: last message 12:00 EAT.
- The fact count shows zero agent transcripts written in the last 10 minutes. The messages show work to 17:27. The two do not agree.

## Money spent on services

Total $39.9821 over 13,810 calls. Unchanged.

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Google balance: −CA$4.67, read 09 Dec, not re-read. API voice and images are blocked until it is above $0. No top-up on record.
- No paid call is on record for the Pizza masters or beds.

## Broken, blocked or open

- RedSeal 1080p render: hang at 119 MB since 15:17. No recovery on record.
- No 1080p MP4 is confirmed for any seal. Orange is the only finished master render on record.
- Live server: the worker says it must restart before the timeline route works. No restart on record.
- No voice in any film.
- Renderer stalls: the lock hang recurred at 16:59.
- Bench video overwritten at 15:08 by a `--help` run. Not restored on record.
- Repeats: 16 swapped; no re-scan on record. A Haremhab and Scribe clash from the 13:23 hash check is not named as settled.
- Quotes: no frame check.
- Readiness 100: worker's claim. Not checked against a render.
- Stage column shows a raw "edit" for the Pizza rows (sub-agent S3).
- Pull requests for the three 16:49 to 17:34 branches: none on record.
- Rust draws faint dust on empty beats (09:28). Open.
- Not checked live: DeepSeek status (one source says retired). VPN provider (plan and PR 82 name different ones).

## Waiting on Ambi

1. **Pissarro:** Yellow keeps two different Pissarro paintings of one Paris boulevard (ch2_p32 and ch5_s04). The worker kept both and left it as Ambi's call (15:09).
2. **Audio beds:** nobody has heard them. Measured only, and the ear tool scores them 90 with a note on the -16 LUFS target (worker, 15:09).
3. **Google balance:** no top-up or spend decision on record.
































# Sheet of 15:44 EAT, Fri 11 Dec 2026

## Changed since the last sheet

As of 15:44 EAT, Fri 11 Dec 2026. Last sheet: 13:42 EAT, 11 Dec.

- **Three 21-minute timelines:** Red 131 shots, 21:08.61. Orange 133 shots, 21:00.56. Yellow 142 shots, 20:54.69. Each compiles at 1080p30 with zero errors (worker, 15:09).
- **Correction:** the worker's "zero duplicates" on Red (13:37) was wrong. A crop-proof scan found 16 repeated pictures across chapters. All 16 were swapped and checked by eye (worker, 15:09).
- **Audio beds:** built for each seal. Measured at -16.0 LUFS, peaks -1.9 to -2.1 dBTP, exact length. A 2.75 s gap was cut. Nobody has listened. The worker's ear tool scores them 90. The worker says the -16 is 2 LU off its -14 film target, by design.
- **RedSeal 1080p render: hung.** Started 15:12 on the build from PR 122. The file stopped at 119 MB at 15:17. The renderer used 0% CPU for 26 minutes (worker, 15:43). The worker is inspecting it.
- **Bench video overwritten by accident.** A `--help` run wrote a 24-second bench render over a benchmark file (worker, 15:08). Not restored on record.
- **Juju Lite merges:** PRs 118 to 122 merged 08:55 to 13:48 EAT. They cover Range streaming, LAN host, the 6-candidate picker, the direct compiler and a long-render stderr deadlock fix (PR 122).
- **Mac load** (1, 5, 15 min): 2, 3, 5. Was 9, 9, 8.
- **Unchanged:** 0 PRs open, 60 merged. Finish check 1 of 23. Whole-film runs 4 DONE, 4 FAILED, 24 HOLD. Rooms drawn 0. Decisions 0. APK files 1. 13,810 paid calls, $39.9821.

## What worked and what failed

**Worked (measured by the writer named):**
- Shots with no words: Red 87.2%, Orange 83.8%, Yellow 85.0% (worker). Small credit lines may count as text, so these may be low.
- 8 deliberate repeats are kept and marked for review (worker; corrected from 9).
- Juju Lite, Tehuti, 08:47 to 09:28: a 236 MB 1080p film seeks in 8.5 ms. A warm harvest rerun serves 6 of 6 from cache in 0.69 ms. The breath frame goes from 18,037 bright pixels to 2.

**Failed or open:**
- RedSeal 1080p render hung (above). Earlier stalls: one-piece render stalled twice (worker, 13:21); an Orange chunk stalled and recovered in 8 s (Tehuti, 12:25).
- Readiness scores 61, 69 and 74 read "not ready". The worker says an old check counts shots as missing, and the render does not check the score. Whether it blocks render is not confirmed.
- Quote placement was checked by position only. No frame has been looked at.

**Ambi's refusals and verdicts (his sense, not softened):**
- 24 Nov: code-drawn storyboard frames "garbage". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". 36-palette sheet: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "very weak". Screen clutter "a mess". Agent spend "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen". "None of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in FACTS.

## App engine and films

- **Finish check:** 1 of 23 clauses true, so not done. FACTS do not name the clause.
- **Whole-film runs, unchanged:** newest HOLD is ottoman12f (11:25, stopped at Pictures and form). Newest FAILED is proof12c (09:47, stopped at Render and mix). strip-japan is DONE (60 s, 0.008751 US, 08:34).
- **Pizza films:** three timelines exist. No MP4 of any seal is on record. Orange and Yellow renders have not started on record.
- **Earlier RedSeal work (lead, 12:00):** chapters 5 to 7 are 35 beats over 415.5 s. Judged from two 720p samples. 19 of the 35 beats were never rendered. No later render covers them.
- **OrangeSeal chapters 1 and 2:** three 720p preview parts, 0 motion faults. Judged by eye by the worker (13:20). Three replaced sources are still marked used.
- **Voice:** none in any render. Timing is a 178 wpm dry run.
- **Stand-ins:** an Egyptian ostracon for the stone; a Met scroll, not the Tao Te Ching; a painted portrait for Castiglione; a Tuscan farmhouse. Several web scans have no proven licence.
- **Reviews:** frames judged only by their writers. No outside review on record.

## Web app and rooms

- **Rooms drawn:** 0. No web suite run since 5 Dec. Studio tests 64 of 65 (08:52). Full run not on record.
- **Juju Lite:** LAN video with seeking, six-candidate picker, QA sheets and a host option. The Mac side was checked. A second laptop has not been tested.
- **Ambi's stated goal:** watch on two laptops. The worker wrote a LAN check at 15:14. It has not been run on record.
- **Approvals banner:** shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface. Not fixed on record.

## Mac app and APK

- One APK file built. No shipped build on record. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- Every listed PR shows FAILURE and SKIPPED checks. Cause not on record.
- Claims in PRs 62 to 122 and their commits: not tested.
- Nothing has run on a real phone.
- Rust: 38,453 lines in 10 crates. Skills: 60.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Worker: last message 15:43 EAT. Inspecting the hung RedSeal render.
- Tehuti: last day-log entry 15:15 EAT. RedSeal render started; LAN and verify scripts written.
- Lead: last message 12:00 EAT.
- Zero agent transcripts written in the last 10 minutes.

## Money spent on services

Total $39.9821 over 13,810 calls. Unchanged.

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Google balance: −CA$4.67, read 09 Dec 10:39, not re-read. API voice and images are blocked until it is above $0. No top-up on record.
- No paid call is on record for the Pizza masters or beds.

## Broken, blocked or open

- RedSeal 1080p render hung at 119 MB since 15:17. No recovery on record.
- No 1080p MP4 exists for any seal.
- Live server: the worker says it must restart before any render. The timeline route returned Not Found at 14:32. A 14:33 entry says it serves the rows. No restart on record.
- No voice in any film. The Google balance below $0 blocks API voice and images.
- Renderer stalls and time caps. The stall recurred on the patched build.
- Duplicates: 16 swapped after the scan. No re-scan on record. The Haremhab and Scribe clash from the 13:23 hash check is not named in the swap list and is not on record as settled.
- Unlicensed or unproven picture sources (above).
- Quotes: no frame check.
- Bench video overwritten and not restored.
- Rust draws faint dust on empty beats (Tehuti, 09:28). Open.
- Not checked live: DeepSeek status (one source says retired). VPN provider (plan and PR 82 name different ones).

## Waiting on Ambi

1. Which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. A replacement voice for the banned Inworld voice. No listen on record.
4. Google balance: no top-up or spend decision on record.
5. The lead's 10 Dec setup plan: no decision on record.
6. Pissarro: Yellow keeps two different Pissarro paintings of one Paris boulevard. The worker left it as Ambi's call.
7. The Pizza audio beds: nobody has heard them.

































# Sheet of 13:42 EAT, Fri 11 Dec 2026

## Changed since the last sheet

As of 13:42 EAT, Fri 11 Dec 2026. Last sheet: 11:37 EAT, 11 Dec.

- **RedSeal full compile:** the worker reports 131 shots, 21:08.61, zero duplicate primaries by path or perceptual hash (13:37). This replaces the 137-shot count on the last sheet.
- **YellowSeal and OrangeSeal:** the worker reports both compile with zero errors (13:40). Compile only. No full render.
- **Duplicate check:** the worker reports a second check (ORB) found repeats that the hash missed. It is running on RedSeal and YellowSeal (13:42). Result not on record.
- **RedSeal chapters 5 to 7:** the lead reports 35 beats over 415.5 s, zero errors (12:00). He judged them from two 720p sample renders. A 5-minute cap cut one render at 186 of 232 s (11:47). The 96-second parade was never rendered end to end.
- **Correction:** the last sheet said the lead re-queued at 360p. The lead's 11:30 message says the renderer has no 480p mode, so he recompiled at 720p.
- **OrangeSeal chapters 1 and 2:** the worker reports 39 shots, 367.64 s, merged, zero errors. Three 720p parts rendered; the motion check found 0 faults. The worker judged the frames by eye (13:20).
- **Renderer:** the worker reports a 51-shot render died in a stall (12:42). A one-piece render stalled twice (13:21). Renders now go in six short pieces with a stall watchdog.
- **OrangeSeal check render, Tehuti (12:25):** one chunk stalled and recovered in 8 seconds. QA sheets were rebuilt and viewed by Tehuti. Two chapter 3 faces were brightened. One chunk re-render is queued and has not landed. The sheets are not rebuilt and the faces are not checked.
- **Mac load** (1, 5, 15 min): 9, 9, 8. Was 47, 37, 30.
- **Unchanged in FACTS:** 0 PRs open, 60 merged. Newest commit on main 09:31, 11 Dec. 4 whole-film runs DONE, 4 FAILED, 24 HOLD; newest is still ottoman12f (11:25). Finish check 1 of 23. Rooms drawn 0. Decisions 0. APK files 1. 13,810 paid calls, $39.9821.

## What worked and what failed

**Worked (measured by the writer named):**
- 4 whole-film runs are DONE on disk. Newest: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Pizza timelines compile with zero errors (worker and lead). That is a compile check, not a finished film.
- Crimson quote highlights seen in the frames (lead, 11:51).

**Reported, no other check on record (Tehuti, 08:47 to 09:28):** a 236 MB 1080p film seeks in 8.5 ms; a warm harvest rerun serves 6 of 6 from cache in 0.69 ms; the blank breath falls from 18,037 bright pixels to 2; tests 101 passed, 1 skipped.

**Failed or open:**
- Renderer stalls with all threads asleep. Caps: 300 s per chapter at 360p, 5 minutes under load. No 480p.
- Duplicate pictures: the Haremhab scribe statue is in RedSeal chapter 4 and chapter 7 (worker). The Seated Scribe cutout is in chapter 1 and chapter 7. The worker's own hash check reported Philosopher, Haremhab and Scribe collisions (13:23). The worker's "zero duplicates" stands only until the ORB result arrives.
- Stand-ins: an Egyptian ostracon for the stone; a Met scroll, not the Tao Te Ching; a painted portrait for Castiglione; a Tuscan farmhouse. Several web scans have no licence proven. Three replaced sources are still marked used.
- The exhale is 2.5 s, not the 6.5 s in the brief (worker, OrangeSeal ch1–2).
- Cut-out brightness was lifted to pass the luma floor. Readings from the lead and worker disagree and are not reconciled.
- Rust draws faint dust on empty beats (Tehuti, 09:28).
- Harvest picture drift: five causes. The fix is recorded for none (lead 17:58, Tehuti 17:57, 10 Dec).

**Ambi's refusals and verdicts (his sense, not softened):**
- 24 Nov: code-drawn storyboard frames "garbage" and "Claude made this". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". 36-palette sheet: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "very weak". Screen clutter "a mess". Agent spend "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen". "None of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in FACTS.

## App engine and films

- **Finish check:** 1 of 23 clauses true, so not done. FACTS do not name the clause.
- **Whole-film runs:** newest HOLD is ottoman12f (11:25, stopped at Pictures and form). Newest FAILED is proof12c (09:47, stopped at Render and mix).
- **Pizza films:** none is in the run list and none has a final file.
  - RedSeal: 131 shots compile (worker, 13:37). Chapters 3 and 4 compile at 51 shots, 477.98 s (worker, 12:42). Chapters 5 to 7 compile at 35 beats (lead, 12:00). 19 of those 35 beats have never been rendered.
  - OrangeSeal: chapters 1 and 2 at 39 shots and chapters 3 and 4 at 53 beats, each compiled. Chapters 1 and 2 have three 720p preview parts. Chapters 3 and 4 have a 360p check render only.
  - YellowSeal: compiles (worker, 13:40). An untimed block reports chapters 5 to 7 as three 720p renders.
- **Scripts (hand-written, not rendered):** RedSeal 137 shots and 3,571 words; YellowSeal 137 and 3,531; OrangeSeal 138 and 3,556 (last sheet).
- **Voice:** none in any render. No voice file exists. Timing is an estimated 178 wpm dry run (worker, 13:20).
- **Reviews:** the frames were judged only by their writers. No outside review is on record.

## Web app and rooms

- **Rooms drawn:** 0. No web suite run since 5 Dec. Studio tests 64 of 65 (08:52); the full run is not on record.
- **Juju Lite (Tehuti, 08:47 to 09:28):** LAN video with seeking, a six-candidate picker, QA sheets, a LAN host option. Tehuti reports the LAN option checked live. Its own message said the launcher was outside its files, then the 09:28 entry reports the host option wired.
- **Ambi's stated goal:** watch on two laptops. Nothing on record shows a second laptop connected. Not tested.
- **Approvals banner:** shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface. Not fixed on record.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- Nothing has run on a real phone. Juju Lite's LAN option was checked on the Mac only.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: last message 12:00 EAT. Chapters 5 to 7 compiled; QA sheets and final checks were in progress.
- Worker: last message 13:42 EAT. The ORB duplicate check on RedSeal and YellowSeal is running. The stitch job from 13:34 has no completion on record.
- Tehuti: last day-log entry 12:25 EAT. A chapter 3 face re-render is queued in the shared render queue. It has not landed.
- Zero agent transcripts written in the last 10 minutes.

## Money spent on services

Total $39.9821 over 13,810 calls. Unchanged.

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec 16:34.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Google account balance: −CA$4.67, read 09 Dec 10:39, not re-read. API voice and images are blocked until it is above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- No voice in any real film. The Google balance below $0 blocks API voice and images.
- No pizza film is rendered in full. The parade was never rendered end to end. 19 beats of RedSeal chapters 5 to 7 are unrendered.
- Renderer stalls and time caps. No 1080p master has been run.
- Duplicate check: the ORB result is pending. The Haremhab and Scribe clashes are not settled.
- Unlicensed or unproven picture sources; stand-ins listed above.
- Harvest picture drift: no fix on record for causes 1, 4 and 5.
- Every listed PR shows FAILURE and SKIPPED checks. Cause not on record.
- Claims in PRs 62 to 121 and their commits: not tested.
- Full studio test result: not on record.
- DeepSeek status: one source says retired, another says default. Not checked live.
- VPN: the plan and PR 82 name different providers. Not on record which ships.

## Waiting on Ambi

1. Which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. A replacement voice for the banned Inworld voice. No listen on record.
4. Google balance: no top-up or spend decision on record.
5. The lead's 10 Dec 11:03 setup plan: no decision on record.


































# Sheet of 11:37 EAT, Fri 11 Dec 2026

## Changed since the last sheet

As of 11:37 EAT, Fri 11 Dec 2026. Last sheet: 09:33 EAT, 11 Dec.

- **Pull requests:** 0 open, 60 merged, 0 closed. Unchanged in FACTS. The last sheet named PRs 117 to 121 as merged. FACTS list them as merged at 04:58, 05:55, 06:05, 06:06 and 06:31 UTC on 11 Dec. The last sheet's clock times for those merges are not in FACTS.
- **Code:** 38,114 lines in 10 crates. Skills 60. Unchanged.
- **Unchanged:** 13,810 paid calls, $39.9821. Finish check 1 of 23. Whole-film runs 4 DONE, 4 FAILED, 24 HOLD, none since 25 Nov 11:25. Rooms drawn 0. Decisions 0. APK files 1.
- **Logged attempts:** 581 kept, 76 reverted, 52 inconclusive. Unchanged.
- **Mac load** (1, 5, 15 min): 47, 37, 30. Was 2, 2, 3. Agent transcripts written in the last 10 minutes: 0.
- **Live agent page:** did not answer.
- **Pizza films (lead and worker, 10:34 to 11:38):** Three 20-minute pizza films are being built, RedSeal, YellowSeal and OrangeSeal. Timelines and chapter renders are in progress. Not in the whole-film run list. Lead's compile of 53 shots passes with zero errors (10:44). The worker reports two timelines compiling with zero errors (51 shots, 474.1 s) and a final render finished at 11:38. It also reports the preview render split into three parts after the renderer's 5-minute limit.
- **Lead's 11:09 status:** the full 53-shot render was still in the queue. Lead's 11:16 and 11:30 messages record a time-limited partial pass and a 480p mistake, re-queued at 360p.
- **Worker's 11:31 claim** (Acts 5 to 7 "done", predicate TRUE): claimed, judged by the worker. The worker later reports three more fixes (11:34 to 11:36) and a final render that hit a limit (11:38). Its earlier "done" claim is superseded.
- **Renderer limits (worker):** no 480p mode; 300 s chapter limit at 360p; 5-minute limit under load. No voice in any render.

## What worked and what failed

**Worked (measured):** 4 whole-film runs are DONE on disk. Newest: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.

**Worked (reported by Tehuti, no other check on record):**
- A 236 MB 1080p film seeks in 8.5 ms with correct partial-content replies.
- A warm harvest rerun serves 6 of 6 from cache in 0.69 ms.
- The blank-breath frame drops from 18,037 bright pixels to 2.
- Tests reported: 101 passed, 1 skipped (09:28).
- Juju Lite LAN host option checked live, reachable at 0.0.0.0 (09:28). Its own message said the launcher was outside its files.

**Claimed, not tested:** Rust full-frame cinema, 85 of 86 pass in its worktree; the one failure passes in the real checkout (09:00). A seven-beat real-picture proof was rendered (08:57). The pizza timelines pass the compiler (lead and worker, judged by them).

**Failed or open:**
- Rust still draws faint ambient dust on empty beats (Tehuti, 09:28).
- Harvest picture drift, five causes (lead 17:58 and Tehuti 17:57, 10 Dec). Fix recorded for none of them.
- Plate pages on the three 20-minute scripts were reported wrong (see below).
- Worker's 11:36 review: three fixes found (Chapter 3 overlaps, a reused print, a signature). The 11:38 render hit its limit.
- Lead's Castiglione cut-out measured 65.5 brightness against a 75 floor, lifted to 82.9. The worker says Castiglione is 54, under the 65 floor. Two readings; not reconciled.
- The worker's Act 6 interrupt renders black-and-white.
- The worker's 2.5 s blackout measured near-black (mean 1.8 of 255).

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov: code-drawn storyboard frames "garbage". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". Sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "very weak". Screen clutter: "a mess". Agent spend: "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen". "None of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

**Frame reviews** (reviewers' own judgments, not Ambi's): the pizza chapters were judged by the lead and worker only. No outside review on record.

## App engine and films

- **Finish check:** 1 of 23 clauses true, so not done. The facts do not name the clause.
- **Whole-film runs:** 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix.
- **Pizza 20-minute films** (not in the run list, not rendered to a final file):
  - RedSeal: two timelines, 39 source pictures; the worker reports the preview at 720p and 15 fps in parts.
  - YellowSeal and OrangeSeal: timelines and chapter renders at 360p; a full 720p or 1080p pass is not on record.
- **Scripts** (hand-written reference, no voice, none rendered):
  - RedSeal (worker): 137 shots, 3,571 words.
  - YellowSeal (lead): 137 shots, 3,531 words.
  - OrangeSeal (lead): 138 shots, 3,556 words.
- **Voice:** no voice in any real film. No voice file exists.

## Web app and rooms

- **Rooms drawn:** 0. No web suite run since 5 Dec.
- **Juju Lite** (Tehuti, 08:47 to 09:28): LAN streaming, six-candidate picker, QA sheets, LAN host option. Ambi's stated goal is to watch on two laptops. Nothing on record shows a second laptop connected.
- **Studio tests:** 64 of 65 (08:52). The full run result is not on record.
- **Approvals banner** shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface. Not fixed on record.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- Nothing has run on a real phone.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: last message 11:30 EAT, 11 Dec (RedSeal and OrangeSeal renders, 360p re-queue).
- Worker: last message 11:38 EAT, 11 Dec (final render finished, preview being cut in parts).
- Tehuti: last day-log entry 09:28 EAT, 11 Dec. Named delegates in the log: A1, A2, A3, E1. E1 is in progress with the Rust dust open. Which commit belongs to which delegate is not on record.
- Commits from 06:37 to 09:31 UTC on 11 Dec (PRs 113 to 121) are on main.

## Money spent on services

Total $39.9821 over 13,810 calls. Unchanged.

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec 16:34.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Google account balance: −CA$4.67, read 09 Dec 10:39, not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Google balance below $0: API voice and images blocked.
- No voice in any real film.
- Three 20-minute scripts: plate pages wrong on the last sheet; not rendered in full.
- Pizza films: full-length render not finished; the last full attempt hit a time limit.
- Picture drift: no fix on record for causes 1, 4 and 5.
- Every listed PR shows FAILURE and SKIPPED. Cause not on record.
- Full studio test result: not on record.
- Claims in PRs 62 to 121 and their commits: not tested.
- DeepSeek status: one source says retired, another says default. Not checked live.
- VPN: the plan and PR 82 name different providers. Not on record which ships.

## Waiting on Ambi

1. Which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. A replacement voice for the banned Inworld voice. No listen on record.
4. Google balance: no top-up or spend decision on record.
5. The lead's 10 Dec 11:03 setup plan: no decision on record.



































# Sheet of 09:33 EAT, Fri 11 Dec 2026

## Changed since the last sheet

As of 09:33 EAT, Fri 11 Dec 2026. Last sheet: 07:32 EAT.

- **Pull requests:** 0 open, 60 merged, 0 closed. Last sheet: 1 open (116), 59 merged. PR 116 now reads MERGED at 07:32. The earlier OPEN reading is corrected. Merged since 07:32: 117 (07:58), 118 (08:55), 119 and 120 (09:06), 121 (09:31). Every listed PR, 62 to 121, shows FAILURE and SKIPPED checks. No reason is on record.
- **Code:** 38,114 lines in 10 crates, up from 36,521. Skills 60, unchanged.
- **Unchanged:** 13,810 paid calls, $39.9821. Finish check 1 of 23. Whole-film runs 4 DONE, 4 FAILED, 24 HOLD, none since 25 Nov 11:25. Rooms drawn 0. Decisions 0. APK files 1. Logged attempts 581 kept, 76 reverted, 52 inconclusive.
- **New:** three 20-minute scripts were written, RedSeal, YellowSeal and OrangeSeal (lead and worker, 08:45 to 08:53). They are not rendered and not in the run list.
- **New:** Juju Lite gained LAN streaming, a six-candidate picker, QA sheets and a LAN host option (Tehuti, 08:47 to 09:28). Claimed. No one else has tested it.
- **Mac load** (1, 5, 15 min): 2, 2, 3, was 3, 4, 5. Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.

## What worked and what failed

**Worked (measured):** 4 whole-film runs are DONE on disk. Newest: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.

**Worked (reported by Tehuti, no other check on record):** a 236 MB 1080p film seeks in 8.5 ms with correct partial-content replies. A warm harvest rerun serves 6 of 6 from cache in 0.69 ms. The blank-breath frame drops from 18,037 bright pixels to 2. Tests reported: 101 passed, 1 skipped (09:28).

**Claimed, not tested:** Rust full-frame cinema, 85 of 86 pass in its worktree, and the one failure passes in the real checkout (09:00). A seven-beat real-picture proof rendered (08:57). Six-candidate live harvest, 6 of 6 on-topic (09:25). PRs 62 to 121 and their commits, except the measured items above.

**Failed or open:**
- Rust still draws faint ambient dust on empty beats (Tehuti, 09:28).
- Harvest at 08:57 returned museum dishes and coins. The 09:25 run reports on-topic results. The newer result stands.
- None of the book-page plates in the three new scripts shows its quote. The worker lists the wrong pages for five of six RedSeal plates. The lead lists five wrong plates for YellowSeal and all six for OrangeSeal, which it marks unverified. The lead still marks YellowSeal's exit check TRUE in the same message.
- One line in the YellowSeal opening has no source (lead).

**Picture drift** (lead 17:58 and Tehuti 17:57, 10 Dec). Five causes:
1. Storyboard notes copy the narration.
2. Search drops nouns and adds mood words.
3. Two of three sources ignore the query.
4. Rejected pictures still ship (Orange: 6 approved, 10 used).
5. The edit merges three sentences into one stack and uses no book quotes.

No fix for causes 1, 4 or 5 is on record. The harvester PRs claim on-topic results. Not tested against causes 2 and 3.

**Frame reviews** (reviewers' own judgments, not Ambi's), 10 Dec: one stock picture carries many frames in two films. Centre cards fire early or sit over the clock. The street and dinner film has no dinner table and a blank black beat.

**Seal tests** (lead, 10 Dec): orange has zero coherence. Red and yellow drift after 1:00. No re-test on record since PR 116.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov: code-drawn storyboard frames "garbage". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". Sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "very weak". Screen clutter: "a mess". Agent spend: "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen". "None of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- **Finish check:** 1 of 23 clauses true, so not done. The facts do not name the clause.
- **Whole-film runs:** 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix.
- **Seven-beat proof** (Tehuti, 08:57) is not in the run list.
- **Direct compile:** one shot per beat, claimed by Tehuti. Not tested beyond the proof above.
- **Scripts** (hand-written reference files, no voice, none rendered):
  - RedSeal (worker): 137 shots, 3,571 words, average sentence 14.6 words, about 20:25 estimated.
  - YellowSeal (lead): 137 shots, 3,531 words, 12.01 words per sentence.
  - OrangeSeal (lead): 138 shots, 3,556 words, 13.78 words per sentence, 20:50 estimated.
- **Voice:** no voice in any real film. No sound check result on record.

## Web app and rooms

- **Rooms drawn:** 0. The mockups were purged. No web suite run since 5 Dec.
- **Juju Lite** (Tehuti, 08:47 to 09:28): LAN streaming for other laptops on the same Wi-Fi, a six-candidate picker, QA sheets, and a LAN host option. The default is local only. Ambi's stated goal is to watch on two laptops. Nothing on record shows a second laptop connected. A 390 px phone layout check is reported (08:52).
- **Studio tests:** 64 of 65 (08:52). One guard passes after commit. The full run result is not on record.
- **Approvals banner** shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface. Not fixed on record.
- **Not built, as far as on record:** the Guide and Tips switch, and the sign-in lockout.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: last message 08:52, 11 Dec (scripts).
- Worker: last message 08:53, 11 Dec (RedSeal script).
- Tehuti: last day-log entry 09:28, 11 Dec. Delegates named in the log: A1, A2, A3, E1. E1 is in progress, with the Rust dust open. Which commit belongs to which delegate is not on record.
- Commits from 06:37 to 09:31, 11 Dec (PRs 113 to 121) are on main. The day log claims them for Tehuti's delegates.
- Who made the 21:36 and 22:40 commits on 10 Dec is not on record.

## Money spent on services

Total $39.9821 over 13,810 calls. Unchanged.

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec 16:34.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no ledger line.
- Google account balance: −CA$4.67, read 09 Dec 10:39, not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Google balance below $0: API voice and images blocked.
- No voice in any real film.
- Three 20-minute scripts: plate pages wrong, not rendered.
- Picture drift: no fix for causes 1, 4 and 5.
- Seal tests of 10 Dec: PR 116 claims auto-polish. Not tested.
- Every listed PR shows FAILURE and SKIPPED. Cause not on record.
- Full studio test result: not on record.
- Claims in PRs 62 to 121 and their commits: not tested. "10x faster" not measured.
- Design bake-off iteration 1: no result on record.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Sentence limit: 13.8 words in one rule, 18.0 in code.
- VPN: the plan and PR 82 name different providers. Which one ships is not on record.

## Waiting on Ambi

1. Which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. A replacement voice for the banned Inworld voice. ABV v10 (PRs 83, 93): no listen on record.
4. Story Drama 2D: direction on the season engine and the unfinished sound check.
5. Google balance: no top-up or spend decision on record.
6. The lead's 10 Dec 11:03 setup plan: no decision on record.




































# Sheet of 07:32 EAT, Fri 11 Dec 2026

## Changed since the last sheet

As of 07:32 EAT, Fri 11 Dec 2026. Last sheet: 05:31 EAT.

- Pull requests: 1 open (116, opened 04:31, checks FAILURE and SKIPPED), 59 merged, 0 closed. Last sheet: 0 open, 60 merged. The merged count fell by one with no close on record. Not reconciled.
- Merged since 05:31: 113 (ignore vendored Chrome and cached plates), 114 (Seal Desk 2.0 cockpit, 7-Act skeleton API), 115 (Wave-1 Three Pillars primitives, Wave-2 7-Act script and director). Each lists a FAILURE check.
- Commit 437d96d4 (07:32, "#116": timeline.v2, local cutout cache, spoken-quote gates, Vision Critic auto-polish) is on main, but PR 116 reads OPEN. Not reconciled.
- Code: 36,521 lines in 10 crates, up from 35,548. Skills: 60.
- Unchanged: 13,810 paid calls, $39.9821. Finish check 1 of 23. Whole-film runs 4 DONE, 4 FAILED, 24 HOLD, none since 25 Nov 11:25. Rooms drawn 0. Decisions 0. APK files 1. Logged attempts 581 kept, 76 reverted, 52 inconclusive.
- Mac load (1, 5, 15 min): 3, 4, 5 (was 1, 1, 1). Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Messages and workers: nothing in this material. Lead's last message on record: 19:45, 10 Dec. Day log: "none". The 17:57 Tehuti entry from the last sheet is still missing. Not reconciled.

## What worked and what failed

**Worked (measured):** 4 whole-film runs are DONE on disk. The newest is strip-japan: 60 s, 0.008751 US, 25 Nov 08:34. No test output in this window shows anything passing.

**Claimed, not tested:** PRs 97 to 116 and their commits. Includes the Wave-1 and Wave-2 engine, cockpit, gates and critic.

**Checks failing:** every PR from 53 to 116 lists a FAILURE check. PR 116 also lists SKIPPED. Not reconciled.

**Picture drift, five causes** (lead 17:58, Tehuti 17:57, 10 Dec):
1. Storyboard notes copy the narration, so nothing asks for a table or a phone.
2. Search drops the nouns and adds mood words.
3. Two of three sources ignore the query. Wikimedia returns meeting rooms.
4. Rejected pictures still ship. Orange had 6 approved and 10 used.
5. The edit merges three sentences into one stack, drops spoken text, and uses no book quotes.

No fix is merged.

**Frame reviews** (the reviewers' own judgments, not Ambi's):
- Lead, 19:42, Amenemope film: three stock photos carry 12 beats. No Egyptian imagery. Folio page shows the wrong text. Centre card fires early on 2 of 3 tiles.
- Lead, 19:44, office-meeting film: one laptop photo on 11 frames. Two centre cards early.
- Lead, 19:45, clock film: one watch picture on 10 of 13 frames. The centre card "It has nothing to do with the clock" sits over the clock.
- Undated, street and dinner film: one street picture on most beats. No dinner table. Beat 19 is a blank black frame.

**Seal tests** (lead, 10 Dec, three 1-minute tests): orange has zero coherence. Red drifts after 1:00. Yellow is the same.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov: code-drawn storyboard frames "garbage". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". Sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "very weak". Screen clutter: "too much on the screen at once", "a mess". Agent spend: "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen". "None of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.
- 10 Dec, the lead's ruling: ban the Inworld voice. Name the release 1.2.6, not v2.

## App engine and films

- Finish check: 1 of 23 clauses true, so not done. The facts do not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix. Other HOLDs stop at Deal and package, Render and mix, Publish kit, or Script and heal.
- The lead's 9 Dec final renders and 10 Dec seal tests are not in the run list. Not reconciled.
- Only 1-minute seal tests are on record. PR 90 claims a 20 to 30 minute stress benchmark. No run is on record.
- No voice in any real film. No sound check has a result. Story Drama 2D stopped on 9 Dec before its sound check.

## Web app and rooms

- Rooms drawn: 0. The purge deleted the mockups. No web suite run since 5 Dec. Browser checks of 6 and 7 Dec not re-run.
- Claimed, not tested: installer progress, Cancel, resume and direct launch (PRs 67 to 70). Juju Lite browser setup (PR 66). Scroll and mobile fixes (PRs 76, 78, 81). Timeline, shot-swap and Seal Desk wiring (PR 111). Seal Desk 2.0 cockpit (PR 114).
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built, as far as on record: the Guide and Tips switch, and the sign-in lockout.
- VPN: the plan and PR 82 name different providers. Which one ships is not on record.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: last message 19:45, 10 Dec. Outputs of its seven-agent picture-drift fleet are not on record.
- Tehuti: last day-log entry 17:57, 10 Dec. Not in this material.
- Workers: nothing in this material.
- Who made the 21:36 and 22:40 commits on 10 Dec, and the 06:37 to 07:32 commits on 11 Dec: not on record.

## Money spent on services

Total: $39.9821 over 13,810 calls. Unchanged.

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec 16:34.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no ledger line. Colab and A100 runs not on record.
- Google account balance: −CA$4.67, read by the lead 09 Dec 10:39. Not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Picture drift: no fix merged. The three new reviews show the same faults.
- Google balance below $0: API voice and images blocked.
- No voice in any real film.
- Seal tests of 10 Dec: no fix on record. PR 116 claims auto-polish. Not tested.
- Every PR from 53 to 116 lists FAILURE. Not reconciled.
- PR 116 reads OPEN while its commit is on main. Merged count 60 to 59. Not reconciled.
- Claims in PRs 63 to 116 and their commits: not tested. Colab: no end-to-end render on record. "10x faster" not measured.
- Harvester: test file exists, never run.
- Inworld: PR 97 ban merged 15:18, 10 Dec. Inworld calls still ran until 16:34 the same day. Not reconciled.
- VPN scope not settled.
- Design bake-off iteration 1: no result on record.
- Python or Rust for the two servers: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflict: sentence limit 13.8 words in one rule, 18.0 in code.

## Waiting on Ambi

1. Which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. Replacement voice for the banned Inworld voice. ABV v10 (PRs 83, 93): no listen on record.
4. Story Drama 2D: direction on the season engine and the unfinished sound check.
5. Google balance: no top-up or spend decision on record.
6. The lead's 11:03 setup plan: no decision on record.





































# Sheet of 05:31 EAT, Fri 11 Dec 2026

## Changed since the last sheet

- As of 05:31 EAT, Fri 11 Dec 2026. Last sheet: 03:30 EAT, Fri 11 Dec.
- Nothing new. The facts read at 05:31 match the 03:30 sheet on every line: 0 pull requests open, 60 merged, 0 closed. Newest commit is 1b906745 (10 Dec 22:40, PR 112). 13,810 paid calls, $39.9821 in all. 0 rooms drawn, 0 decisions, 1 APK file. Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. Finish check: 1 of 23 clauses true.
- Mac load (1, 5, 15 min): 1, 1, 1. Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Lead's last message: 19:45 on 10 Dec. Workers: nothing in this material.
- Day log: "none" in this material. The 17:57 Tehuti entry from the last sheet is still not in it. Not reconciled.
- Corrected at 03:30 and still true: the 19:45 clock review is the lead's. The lead also reviewed the Amenemope film (19:42) and the office-meeting film (19:44). The 18-frame street and dinner review has no named author.

## What worked and what failed

**Worked:** no test output in this window shows anything working. One whole-film run is DONE: strip-japan, 60 seconds, 0.008751 US, 25 Nov 08:34. Logged attempts: 581 kept, 76 reverted, 52 inconclusive.

**Claimed, not tested** (PR titles and commits): PRs 97 to 112. These cover the Inworld voice ban, storyboard and director, UX benchmark, coherence oracle, batched harvester, REAV wavelength, repo purge, timeline and shot-swap, Seal Desk engine, and 3-Seal visual rigor. PR 110 claims "123/123 test parity", and its checks list FAILURE. Every PR from 53 to 112 in the facts lists a FAILURE check. The last sheet said 37 to 112. Not reconciled.

**Picture drift, five causes** (lead, 17:58; Tehuti, 17:57):
1. The storyboard notes copy the narration, so nothing asks for a table or a phone.
2. Search drops the nouns and adds mood words.
3. Two of three sources ignore the query. Wikimedia does return meeting rooms.
4. Rejected pictures still ship. Orange had 6 approved and 10 used.
5. The edit merges three sentences into one stack, drops spoken text, and uses no book quotes.

**Frame reviews** (the reviewers' own judgments, not Ambi's):
- Lead, 19:42, Amenemope film: three stock photos carry 12 beats. No Egyptian imagery. The folio page is Ptah-Hotep while the voice credits Amenemope. Centre card fires early on 2 of 3 tiles.
- Lead, 19:44, office-meeting film: one laptop photo on 11 frames. Two centre cards come early. One folio page is from the wrong chapter.
- Lead, 19:45, clock film: one watch picture on 10 of 13 frames. The centre card "It has nothing to do with the clock" sits over the clock. Literal-match scores run 8 to 70.
- Undated, 18 frames, street and dinner film: one street picture on most beats. No dinner table, no listener. Beat 19 is a blank black frame.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov: code-drawn storyboard frames "garbage". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". Sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "is very weak". Screen clutter and sound: "too much on the screen at once", "a mess". Agent spend: "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen". "None of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.
- 10 Dec, via the lead, three 1-minute seal tests: orange has zero coherence. Red drifts after 1:00. Yellow is the same. Ban the Inworld voice. Name the release 1.2.6, not v2.

## App engine and films

- Finish check: 1 of 23 clauses true, so not done. The facts do not name the clause.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov 11:25.
- Newest HOLD: ottoman12f, stopped at Pictures and form. Newest FAILED: proof12c, stopped at Render and mix. Other HOLDs stop at Deal and package, Render and mix, Publish kit, or Script and heal.
- The lead's 9 Dec final renders and 10 Dec seal tests are not in the run list. Not reconciled.
- Only 1-minute seal tests are on record. PR 90 claims a 20 to 30 minute stress benchmark. No run is on record.
- No voice in any real film. No sound check has a result. Story Drama 2D stopped on 9 Dec before its sound check.
- Code: 35,548 lines in 10 crates. 60 skills.

## Web app and rooms

- Rooms drawn: 0. The purge deleted the mockups. No web suite run since 5 Dec. Browser checks of 6 and 7 Dec not re-run.
- Claimed, not tested: installer progress, Cancel, resume and direct launch (PRs 67 to 70). Juju Lite browser setup (PR 66). Scroll and mobile fixes (PRs 76, 78, 81). Timeline, Shot-Swap and Seal Desk wiring (PR 111).
- VPN: the plan and PR 82 name different providers. Which ships is not on record.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built, as far as on record: the Guide and Tips switch, and the sign-in lockout.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: last message 19:45, 10 Dec. Outputs of its seven-agent picture-drift fleet are not on record.
- Tehuti: last day-log entry 17:57, 10 Dec. Not in this material.
- Workers: nothing in this material.
- Who made the 21:36 and 22:40 commits on 10 Dec: not on record.

## Money spent on services

Total: $39.9821 over 13,810 calls. Unchanged.

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec 16:34.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no ledger line. Colab and A100 runs not on record.
- Google account balance: −CA$4.67, read by the lead 09 Dec 10:39. Not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Picture drift: five causes named. No fix merged. The three new reviews show the same faults.
- Google balance below $0: API voice and images blocked.
- No voice in any real film.
- Seal tests of 10 Dec (lead's report): orange has zero coherence. Red and yellow drift after 1:00. No fix on record.
- Every PR from 53 to 112 lists a FAILURE check. Not reconciled.
- Claims in PRs 63 to 112 and their commits: not tested. Colab: no end-to-end render on record. "10x faster" not measured.
- Harvester: test file exists, never run.
- Code, room and decision counts moved after the purge. Not reconciled.
- VPN scope not settled.
- Design bake-off iteration 1: no result on record.
- The 6 Dec hardening work has no review on record.
- Python or Rust for the two servers: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflict: sentence limit 13.8 words in one rule, 18.0 in code.

## Waiting on Ambi

1. Which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. Replacement voice for the banned Inworld voice. ABV v10 (PRs 83, 93): no listen on record.
4. Story Drama 2D: direction on the season engine and the unfinished sound check.
5. Google balance: no top-up or spend decision on record.
6. The lead's 11:03 setup plan: no decision on record.






































# Sheet of 03:30 EAT, Fri 11 Dec 2026

## Changed since the last sheet

- As of 03:30 EAT, Fri 11 Dec 2026. Last sheet: 01:28 EAT, Fri 11 Dec.
- Nothing new in the facts. Pull requests: 0 open, 60 merged, 0 closed. Newest commit is still 1b906745 (10 Dec 22:40, PR 112). No new paid call, film run or logged attempt.
- Code unchanged: 35,548 lines in 10 crates, 60 skills, 0 rooms drawn, 0 decisions, 1 APK file.
- Mac load (1, 5, 15 min): 1, 1, 1. Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Correction: the last sheet called the 19:45 clock review a worker's. Its header says **lead**. Two more lead reviews, 19:42 (Amenemope film, 15 frames) and 19:44 (office-meeting film, 14 frames), are now on record. The last sheet's office review was labelled "undated"; it is the lead's 19:44 review.
- New and undated: a review of 18 frames (a street and dinner film). No author is named.
- Lead's last message: 19:45 on 10 Dec, not 17:58.
- Day log: empty in this material. The 17:57 Tehuti entry is not in it. Not reconciled.
- Workers: nothing in this material.

## What worked and what failed

**Worked:** no test output in this window shows anything working.

**Claimed, not tested** (PR titles and commits): PRs 97 to 112 (Inworld voice ban, storyboard and director, UX benchmark, coherence oracle, batched harvester, REAV wavelength, repo purge, timeline and shot-swap, Seal Desk engine, 3-Seal visual rigor). PR 110 claims "123/123 test parity", and its checks list FAILURE. Every PR from 37 to 112 lists a FAILURE check. Not reconciled.

**Picture drift, five causes** (lead, 17:58; Tehuti, 17:57):
1. The storyboard notes copy the narration, so nothing asks for a table or a phone.
2. Search drops the nouns and adds mood words.
3. Two of three sources ignore the query. Wikimedia does return meeting rooms.
4. Rejected pictures still ship: orange had 6 approved and 10 used.
5. The edit merges three sentences into one stack, drops spoken text, and uses no book quotes.

**Frame reviews (the reviewers' own judgments; not Ambi's):**
- Lead, 19:42, Amenemope film, 15 frames: three stock photos carry 12 window beats (monk 6 times, millstone 5, hooded child 4). No Egyptian imagery. The folio page is Ptah-Hotep while the voice credits Amenemope. The centre card fires early on 2 of 3 tiles. Beat 8 and the closing "Breathe" are clean.
- Lead, 19:44, office-meeting film, 14 frames: one stock photo of a woman at a laptop on 11 frames. No window stacking. Two centre cards come early. One folio page is from the wrong chapter.
- Lead, 19:45, clock film, 13 frames: one watch picture on 10 of 13. The centre card "It has nothing to do with the clock" sits over the clock. Title bars name things not in the frame. "Hold still." stays over a new sentence. Literal-match scores run 8 to 70.
- Undated, 18 frames, street and dinner film: one street picture on most beats, no dinner table, no listener. Beat 19 is a blank black frame. One folio page, Ptah-Hotep, is correct for its line.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov: code-drawn storyboard frames "garbage". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". Sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "is very weak". Screen clutter and sound: "too much on the screen at once", "a mess". Agent spend: "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen"; "none of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.
- 10 Dec, via the lead, three 1-minute seal tests: orange has zero coherence. Red drifts after 1:00. Yellow is the same. Ban the Inworld voice. Name the release 1.2.6, not v2.

## App engine and films

- Finish check: 1 of 23 clauses true, so not done. The facts do not name the clause.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov 11:25.
- The one DONE run: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, stopped at Pictures and form. Newest FAILED: proof12c, stopped at Render and mix.
- The lead's 9 Dec final renders and 10 Dec seal tests are not in the run list. Not reconciled.
- Only 1-minute seal tests are on record. PR 90 claims a 20 to 30 minute stress benchmark. No run is on record.
- No voice in any real film. No sound check has a result. Story Drama 2D stopped on 9 Dec before its sound check.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- PR 112 claims OCR, cartoon and watermark gates at no model cost. Not tested.

## Web app and rooms

- Rooms drawn: 0. The purge deleted the mockups. No web suite run since 5 Dec. Browser checks of 6 and 7 Dec not re-run.
- Claimed, not tested: installer progress, Cancel, resume and direct launch (PRs 67 to 70); Juju Lite browser setup (PR 66); scroll and mobile fixes (PRs 76, 78, 81); Timeline, Shot-Swap and Seal Desk wiring (PR 111).
- VPN: the plan names Windscribe. PR 82 names Proton Unlimited VPN. Which ships is not on record.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built, as far as on record: the Guide and Tips switch; the sign-in lockout.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: last message 19:45, 10 Dec. Outputs of its seven-agent picture-drift fleet are not on record.
- Tehuti: last day-log entry 17:57, 10 Dec, not in this material.
- Workers: nothing in this material.
- Who made the 21:36 and 22:40 commits is not on record.

## Money spent on services

Total: $39.9821 over 13,810 calls. Unchanged.

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec 16:34.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no ledger line. Colab and A100 runs not on record.
- Google account balance: −CA$4.67, read by the lead 09 Dec 10:39. Not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Picture drift: five causes named. No fix merged. The three new reviews show the same faults: one picture reused for 10 to 11 beats, centre cards early or stale, title bars that do not match the frame, no Egyptian imagery.
- Google balance below $0: API voice and images blocked.
- No voice in any real film.
- Seal tests of 10 Dec: orange has zero coherence; red and yellow drift after 1:00. No fix on record.
- Every PR from 37 to 112 lists a FAILURE check. Not reconciled.
- Claims in PRs 63 to 112 and their commits: not tested. Colab: no end-to-end render on record. "10x faster" not measured.
- Harvester: test file exists, never run.
- Code, room and decision counts moved after the purge. Not reconciled.
- VPN: two names on record. Scope not settled.
- Design bake-off iteration 1: no result on record.
- The 6 Dec hardening work has no review on record.
- Python or Rust for the two servers: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflict: sentence limit 13.8 words in one rule, 18.0 in code.

## Waiting on Ambi

1. Which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. Replacement voice for the banned Inworld voice. ABV v10 (PRs 83, 93): no listen on record.
4. Story Drama 2D: direction on the season engine and the unfinished sound check.
5. Google balance: no top-up or spend decision on record.
6. The lead's 11:03 setup plan: no decision on record.







































# Sheet of 01:28 EAT, Fri 11 Dec 2026

## Changed since the last sheet

- As of 01:28 EAT, Fri 11 Dec 2026. Last sheet: 23:27 EAT, Thu 10 Dec.
- Nothing new in the facts. Pull requests: 0 open, 60 merged, 0 closed. Newest commit is still 1b906745 (10 Dec 22:40, PR 112). No new paid call, film run or logged attempt.
- Code unchanged: 35,548 lines in 10 crates, 60 skills, 0 rooms drawn, 0 decisions, 1 APK file.
- Mac load (1, 5, 15 min): 1, 1, 1. Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Messages: nothing newer than the lead's 17:58 message. Day log: nothing newer than TEHUTI 17:57.
- Newly read: the worker's 19:45 review of 13 frames (a clock film), and an undated worker review of 14 frames (an office-meeting film). Both are reports, not Ambi's verdicts.
- The lead's 17:58 cause list is written out in full below. No fix is on record.

## What worked and what failed

**Worked:** no test output in this window shows anything working.

**Claimed, not tested** (PR titles and commits): PRs 97 to 112 and their commits: the Inworld voice ban; storyboard and director; UX benchmark; coherence oracle; batched harvester; REAV wavelength; repo purge; timeline and shot-swap; Seal Desk engine; 3-Seal visual rigor (#112). PR 110 claims "123/123 test parity", and its checks list FAILURE. Every PR from 37 to 112 lists a FAILURE check. Not reconciled.

**Picture drift, five causes** (lead, 17:58; Tehuti, 17:57, traced to file level):
1. The storyboard notes copy the narration, so nothing asks for a table or a phone.
2. Search drops the nouns and adds mood words, e.g. "picture afternoon film noir monochrome" for a budget-meeting line.
3. Two of three sources ignore the query. Anonymous Pinterest search returns nothing. Flickr returns the same photo for every search. Wikimedia does return meeting rooms.
4. Rejected pictures still ship: orange had 6 approved and 10 used.
5. The edit merges three sentences into one stack, drops the spoken text, and uses no book quotes.

**Worker frame reviews** (the worker's judgments):
- 19:45, clock film, 13 frames: one watch picture on 10 of 13. A centre card contradicts its line ("It has nothing to do with the clock" over the clock). Title bars name things not in the frame. "Hold still." stays on screen over a new sentence. Literal-match scores run 8 to 70.
- Undated, office-meeting film, 14 frames: one stock photo on 11 of 14 beats. No window stacking. Two centre cards come early. One folio page is from the wrong chapter.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov: code-drawn storyboard frames "garbage". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". Sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "is very weak". Screen clutter and sound: "too much on the screen at once", "a mess". Agent spend: "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen"; "none of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.
- 10 Dec, via the lead, three 1-minute seal tests: orange has zero coherence. Red drifts after 1:00 (0:52, 1:13 and 1:25 wrong). Yellow is the same. Ban the Inworld voice. Name the release 1.2.6, not v2.

## App engine and films

- Finish check: 1 of 23 clauses true, so not done. The facts do not name the clause.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov 11:25.
- The one DONE run: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, stopped at Pictures and form. Newest FAILED: proof12c, stopped at Render and mix.
- The lead's 9 Dec final renders and the 10 Dec seal tests are not in the run list. Not reconciled.
- Only 1-minute seal tests are on record. PR 90 claims a 20 to 30 minute stress benchmark. No run is on record.
- No voice in any real film. No sound check has a result. Story Drama 2D stopped on 9 Dec before its sound check.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- PR 112 claims OCR, cartoon and watermark gates at no model cost. Not tested.

## Web app and rooms

- Rooms drawn: 0 (was 25). The purge deletes mockups. No web suite run since 5 Dec. Browser checks of 6 and 7 Dec not re-run.
- Claimed, not tested: installer progress, Cancel, resume and direct launch (PRs 67 to 70); Juju Lite browser setup (PR 66); scroll and mobile fixes (PRs 76, 78, 81); Timeline, Shot-Swap and Seal Desk wiring (PR 111).
- VPN: the plan names Windscribe. PR 82 names Proton Unlimited VPN. Which ships is not on record.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built, as far as on record: the Guide and Tips switch; the sign-in lockout.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: last message 17:58. Seven-agent fleet on picture drift. Outputs not on record.
- Tehuti: day log 17:57, fleet 1 in progress.
- Workers: last frame review 19:45. Reports only.
- Who made the 21:36 and 22:40 commits is not on record.

## Money spent on services

Total: $39.9821 over 13,810 calls. Unchanged.

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec 16:34.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no ledger line. Colab and A100 runs not on record.
- Google account balance: −CA$4.67, read by the lead 09 Dec 10:39. Not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Picture drift: five causes named. No fix merged.
- Google balance below $0: API voice and images blocked.
- No voice in any real film.
- Seal tests of 10 Dec: orange has zero coherence; red and yellow drift after 1:00. No fix on record.
- Clock film (19:45 review): one picture held over most beats; centre cards and title bars mismatch. No fix on record.
- Every PR from 37 to 112 lists a FAILURE check. Not reconciled.
- Claims in PRs 63 to 112 and their commits: not tested. Colab: no end-to-end render on record. "10x faster" not measured.
- Harvester: test file exists, never run.
- Code, room and decision counts moved after the purge. Not reconciled.
- VPN: two names on record. Scope not settled.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Python or Rust for the two servers: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflict: sentence limit 13.8 words in one rule, 18.0 in code.
- Windows first-launch warnings for the browser: no fix on record.
- Setup plan and PRs 71 and 82 may overlap. Not checked.

## Waiting on Ambi

1. Which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. Replacement voice for the banned Inworld voice. ABV v10 (PRs 83, 93): no listen on record.
4. Story Drama 2D: direction on the season engine and the unfinished sound check.
5. Google balance: no top-up or spend decision on record.
6. The lead's 11:03 setup plan: no decision on record.








































# Sheet of 23:27 EAT, Thu 10 Dec 2026

## Changed since the last sheet

- As of 23:27 EAT, Thu 10 Dec 2026. Last sheet: 21:26 EAT, same day.
- Commits newer than the last sheet's 21:05: 21:36 (#111, Seal Desk wiring, IIIF harvester, timeline and shot-swap) and 22:40 (#112, 3-Seal visual rigor with OCR, cartoon and watermark gates, readiness and auto-polish). These are commit claims, not tested.
- Pull requests: 0 open, 60 merged, 0 closed. The count is unchanged, but the list runs to PR 112. Not reconciled.
- Code: 35,548 lines in 10 crates, 60 skills, 0 rooms drawn, 0 decisions, 1 APK file. All unchanged.
- Mac load (1, 5, 15 min): 1, 1, 1. Was 10, 5, 4.
- Messages: nothing newer than the lead's 17:58 message and the worker's 19:45 frame review.
- Day log: no entry after TEHUTI 17:57.
- Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Unchanged: paid calls (13,810, $39.9821), finish check (1 of 23), film runs (4 DONE, 4 FAILED, 24 HOLD), logged attempts (581 kept, 76 reverted, 52 inconclusive).

## What worked and what failed

**Worked:** no test output in this window shows anything working.

**Claimed, not tested** (PR titles and commits):
- PRs 97 to 112 and their commits: Jonah voice ban; storyboard and director; UX benchmark; coherence oracle; batched harvester; REAV wavelength; repo purge; timeline and shot-swap; Seal Desk engine; 3-Seal visual rigor (#112).
- PR 110 claims "123/123 test parity". Its checks list FAILURE.

**Failed or weak:**
- Every PR from 37 to 112 lists a FAILURE check. Not reconciled.
- Picture drift, the lead, 17:58: five causes. The storyboard notes copy the narration. Search drops nouns and adds mood words. Two sources ignore the query. Rejected pictures still ship (orange: 6 approved, 10 used). The edit merges sentences and drops spoken text. A seven-agent fleet was started to fix this. No fix is on record.
- Tehuti, 17:57: the same causes, traced to file level. Not finished.
- Worker frame reviews, 16:53 to 19:45: coherence 8 to 72. The 19:45 review (13 frames, film not named) flags one watch image on most frames, a card that contradicts its line, and title bars that do not match the picture. These are the worker's judgments, not Ambi's.
- Day log, 12:14 and 12:21 (MUNGURA): no A100 render receipt; no pytest or harvester run receipt.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec, one-minute depiction: "is very weak".
- 6 Dec, screen clutter and sound: "too much on the screen at once", "a mess".
- 6 Dec, agent spend: "useless".
- 8 Dec, Juju Lite films, via the lead: "such terrible slop".
- 9 Dec, teacup film, via the worker: "worst video I've ever seen"; "none of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.
- 10 Dec, via the lead, on three 1-minute seal tests: orange has zero coherence. Red drifts after 1:00 (0:52, 1:13 and 1:25 wrong). Yellow is the same. Ban the Inworld voice Jonah. Name the release 1.2.6, not v2.

## App engine and films

- Finish check: 1 of 23 clauses true, so not done. The facts do not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov 11:25.
- The one DONE run: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, stopped at Pictures and form. Newest FAILED: proof12c, stopped at Render and mix.
- The lead's 9 Dec final renders and the three 1-minute seal tests are not in the run list. Not reconciled.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- No voice in any real film. No sound check has a result. Story Drama 2D stopped on 9 Dec before its sound check.
- PR 112 claims OCR, cartoon and watermark gates with no model cost. Not tested.

## Web app and rooms

- Rooms drawn: 0 (was 25). The purge deletes mockups. No web suite run since 5 Dec. Browser checks of 6 and 7 Dec not re-run.
- Claimed, not tested: installer progress, Cancel, resume, direct launch (PRs 67 to 70); Juju Lite browser setup (PR 66); scroll and mobile fixes (PRs 76, 78, 81); Timeline and Shot-Swap, and Seal Desk wiring (PR 111).
- VPN: the plan names Windscribe; PR 82 names Proton Unlimited VPN. Which ships is not on record.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built, as far as on record: the Guide and Tips switch; the sign-in lockout.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: last message 17:58. Fleet of seven mapping picture drift. Outputs not on record.
- Tehuti: day log 17:57, fleet 1 in progress.
- Workers: last frame review at 19:45. Reports only.
- Who made the 21:36 and 22:40 commits is not on record.

## Money spent on services

Total: $39.9821 over 13,810 calls. Unchanged since the last sheet.

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec 16:34.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no ledger line. Colab and A100 runs not on record.
- Google account balance: −CA$4.67, read by the lead 09 Dec 10:39. Not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Picture drift: five causes named. No fix merged.
- Google balance below $0. API voice and images blocked.
- No voice in any real film.
- Seal tests of 10 Dec: orange has zero coherence; red and yellow drift after 1:00. No fix on record.
- Every PR from 37 to 112 lists a FAILURE check. Not reconciled.
- Claims in PRs 63 to 112 and their commits: not tested. Colab: no end-to-end render on record. "10x faster" not measured.
- Harvester: test file exists, never run.
- Worker frame reviews: film not named; flags open.
- Code count, room and decision counts moved after the purge. Not reconciled.
- VPN: two names on record. Scope not settled.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Python or Rust for the two servers: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflict: sentence limit 13.8 words in one rule, 18.0 in code.
- Windows first-launch warnings for the browser: no fix on record.
- Setup plan and PRs 71 and 82 may overlap. Not checked.

## Waiting on Ambi

1. Which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. Replacement voice for Jonah (ban decided 10 Dec). ABV v10 (PRs 83, 93): no listen on record.
4. Story Drama 2D: direction on the season engine and the unfinished sound check.
5. Google balance: no top-up or spend decision on record.
6. The lead's 11:03 setup plan: no decision on record.









































# Sheet of 21:26 EAT, Thu 10 Dec 2026

## Changed since the last sheet

- As of 21:26 EAT, Thu 10 Dec 2026. Last sheet: 19:25 EAT, same day.
- Pull requests: 0 open, 60 merged, 0 closed. Last sheet: 1 open (PR 104), 59 merged. PR 104 is now merged, though its checks list FAILURE. PRs 106 to 110 are merged. PR 110 is the newest.
- Commits on main, newest 21:05: a purge of dead code (PRs 107 to 109, by commit message 839,818 + 269,174 + 68.6k lines deleted), a Juju Lite timeline and shot-swap, a harvester wave 2, and a seal desk engine. These are commit claims, not tested.
- Code count: 35,548 lines in 10 crates. Last sheet: 90,002 lines in 18 crates. Rooms drawn: 0 (was 25). Decisions: 0 (was 35). Not reconciled. The purge commits delete mockups, but no record says the decisions moved.
- Mac load (1, 5, 15 min): 10, 5, 4. Was 3, 2, 2.
- Messages: a worker frame review at 19:45 (13 frames, one film, not named). Its flags are the worker's judgments, not Ambi's.
- Day log: no entry after TEHUTI 17:57.
- Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Unchanged: paid calls (13,810, $39.9821), finish check, film runs, logged attempts, APK count (1), design libraries on disk.

## What worked and what failed

**Worked:** no test output in this window shows anything working.

**Claimed, not tested** (PR titles and commits):
- PRs 97 to 110 and the 21:00 to 21:05 commits: Jonah voice ban; 1.2.6 storyboard and director; UX benchmark; coherence oracle; batched harvester; REAV wavelength; repo purge; timeline and shot-swap; seal desk engine; harvester wave 2.
- PR 110 claims "123/123 test parity". Its checks list FAILURE.

**Failed or weak:**
- Every PR from 37 to 110 lists a FAILURE check. Not reconciled.
- Picture drift, the lead, 17:58: five causes. Storyboard notes copy the narration. Search drops nouns and adds mood words. Two sources ignore the query (Pinterest anonymous search returns 0; Flickr returns one photo for every query). Rejected pictures still ship (orange: 6 approved, 10 used). The edit merges sentences and drops spoken text. No fix is on record.
- Tehuti, 17:57: the same causes, traced to file level. Not finished.
- Worker frame reviews, 16:53 to 19:45 (34 frames): coherence 8 to 72. Flags: one stock photo reused up to 11 times; a clock film repeating one watch image; title bars that do not match the picture; centre text one sentence early; a picture that contradicts its line. These are the worker's judgments.
- Day log, 12:14 and 12:21 (MUNGURA): no A100 render receipt; no pytest or harvester run receipt.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec, one-minute depiction: "is very weak".
- 6 Dec, screen clutter and sound: "too much on the screen at once", "a mess".
- 6 Dec, agent spend: "useless".
- 8 Dec, Juju Lite films, via the lead: "such terrible slop".
- 9 Dec, teacup film, via the worker: "worst video I've ever seen"; "none of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.
- 10 Dec, via the lead: three 1-minute seal tests. Orange has zero coherence. Red drifts after 1:00 (0:52, 1:13, 1:25 wrong). Yellow the same. Ban the Inworld voice Jonah. Name the release 1.2.6, not v2.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. The facts do not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov 11:25.
- The one DONE run: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, stopped at Pictures and form. Newest FAILED: proof12c, stopped at Render and mix.
- The lead's 9 Dec final renders and the three 1-minute seal tests are not in the run list. Not reconciled.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- No voice in any real film. No sound check has a result.
- Story Drama 2D: stopped on 9 Dec before its sound check.
- Code: 35,548 lines in 10 crates (after the purge); 60 skills; 17 design-system libraries on disk.

## Web app and rooms

- Room count now reads 0 (was 25). The purge deletes mockups. No web suite run since 5 Dec. Browser checks of 6 and 7 Dec not re-run.
- Claimed, not tested: installer progress, Cancel, resume, direct launch (PRs 67 to 70); Juju Lite browser setup (PR 66); scroll and mobile fixes (76, 78, 81); instant Ideas swap; Timeline and Shot-Swap sub-tab (21:00 commit).
- VPN: the plan names Windscribe; PR 82 names Proton Unlimited VPN. Which ships is not on record.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built, as far as on record: the Guide and Tips switch; the sign-in lockout.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: last message 17:58 (fleet mapping picture drift; no fix shipped).
- Tehuti: day log 17:57, fleet 1 in progress.
- Workers: frame reviews, the last at 19:45. Reports only.

## Money spent on services

Total: $39.9821 over 13,810 calls. Unchanged since the last sheet.
- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec 16:34.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no ledger line. Colab and A100 runs not on record.
- Google account balance: −CA$4.67, read by the lead 09 Dec 10:39. Not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Picture drift: five causes named. No fix merged.
- Google balance below $0. API voice and images blocked.
- No voice in any real film.
- Every PR from 37 to 110 lists a FAILURE check. Not reconciled.
- Claims in PRs 63 to 110 and their commits: not tested. Colab: no end-to-end render on record. "10x faster" not measured.
- Harvester: test file exists, never run.
- Worker frame reviews: the film is not named; flags open.
- Code count and room and decision counts moved after the purge. Not reconciled.
- VPN: two names on record. Scope not settled.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Python or Rust for the two servers: not decided. DeepSeek status: one source says retired, another default. Not checked live.
- Style conflict: sentence limit 13.8 words in one rule, 18.0 in code.
- Windows first-launch warnings for the browser: no fix on record.
- Setup plan and PRs 71 and 82 may overlap. Not checked.

## Waiting on Ambi

1. Which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. Replacement voice for Jonah (ban decided 10 Dec). ABV v10 (PRs 83, 93): no listen on record.
4. Story Drama 2D: direction on the season engine and the unfinished sound check.
5. Google balance: no top-up or spend decision on record.
6. The lead's 11:03 setup plan: no decision on record.










































# Sheet of 19:25 EAT, Thu 10 Dec 2026

## Changed since the last sheet

- As of 19:25 EAT, Thu 10 Dec 2026. Last sheet: 17:24 EAT, same day.
- Pull requests: 1 open (104), 59 merged, 0 closed. Last sheet: 0 open, 60 merged, 0 closed. Not reconciled: the count of merged PRs fell by one while the list now shows 105 as merged and 104 open.
- New commits on main since 17:24: 1f894560 (17:03) is older; newer are 1415f61e (18:26) through bffdebaa (19:24). PRs 97 to 103 and 105 are merged. PR 104 is open.
- Mac load (1, 5, 15 min): 3, 2, 2. Was 3, 6, 6.
- Paid calls: 13,810, $39.9821. Unchanged since the last sheet.
- Messages: the lead's 17:58 message (7-agent fleet mapping pictures drift; no fix yet). Worker frame reviews 16:53 to 17:20 (21 frames, coherence 8 to 72). Tehuti's 17:57 day-log entry on the same root causes.
- Day log: TEHUTI 17:57 entry. No entry after it.
- Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Unchanged: finish check, film runs, logged attempts, APK count, rooms, skills, decisions, Google balance.

## What worked and what failed

**Worked:** no test output in this window shows anything working.

**Claimed, not tested** (PR titles and commits):
- PRs 97 to 103, 105: Jonah voice ban; 1.2.6 storyboard and OS director; UX benchmark; coherence oracle and 3-fleet benchmark; subject-faithful harvester and two-stage reviewer; version parity; batched two-stage harvester.
- PR 104 (open): Bygone x Three Pillars REAV wavelength, subtext briefs, ON/OFF cadence, 3-failure-mode oracle.
- Commit bffdebaa: merge of the REAV wavelength branch.

**Failed or weak:**
- Every PR from 37 to 105 lists a FAILURE check. Not reconciled.
- Lead, 17:58: the picture drift has five causes: storyboard notes copy the narration; search drops nouns and adds mood words; two Pinterest and Flickr sources ignore the query; rejected pictures still ship (orange: 6 approved, 10 used); the edit merges sentences and drops spoken text. No fix is in place yet.
- Tehuti, 17:57 (same causes, file-level trace in fleet 1, not finished).
- Worker frame reviews, 16:53 to 20:20 window (17:20 last): 21 frames, coherence 8 to 72. The film is not named. Flags: AI-looking noir portraits, search-query labels shown as title bars, wrong subjects (a matador, a child on a forest path, a pin-up, a bodiless still life), near-black frames with one word "Breathe...", a clock-less illusion film. These are the worker's judgments, not Ambi's.
- Day log, 12:14 (MUNGURA): no A100 run receipt. End-to-end Colab render not evidenced.
- Day log, 12:21 (MUNGURA): no pytest or harvester run receipt. Test file exists, never run.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec, one-minute depiction: "is very weak".
- 6 Dec, screen clutter and sound: "too much on the screen at once", "a mess".
- 6 Dec, agent spend: "useless".
- 8 Dec, Juju Lite films, via the lead: "such terrible slop".
- 9 Dec, teacup film, via the worker: "worst video I've ever seen"; "none of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.
- 10 Dec, via the lead: the three 1-minute seal tests: orange has zero coherence, red drifts after 1:00 (0:52, 1:13, 1:25 wrong), yellow the same; ban the Inworld voice Jonah; name the release 1.2.6, not v2.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. The facts do not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov 11:25.
- The one DONE run: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, stopped at Pictures and form. Newest FAILED: proof12c, stopped at Render and mix.
- The lead's 9 Dec final renders are not in the run list. Not reconciled.
- Three-seal 1-minute tests (orange, red, yellow) on 10 Dec: judged by Ambi as above. Not in the run list.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- No voice in any real film. No sound check has a result.
- Story Drama 2D: stopped on 9 Dec before its sound check.
- Code: 90,002 lines in 18 crates; 60 skills; 35 decisions; 17 design-system libraries on disk.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec. Browser checks of 6 and 7 Dec not re-run after v1.0.1.
- Claimed, not tested: installer progress, Cancel, resume and direct launch (PRs 67 to 70); Juju Lite browser setup (PR 66); scroll and mobile fixes (76, 78, 81); instant Ideas swap (81); 1.2.6 UX benchmark (PR 100).
- PR 71 and PR 82 name items that may overlap the lead's 11:03 setup plan. Not checked.
- VPN: the plan names Windscribe; PR 82 names Proton Unlimited VPN. Which ships is not on record.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built, as far as on record: the Guide and Tips switch; the sign-in lockout.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: the latest message is 17:58: a 7-agent fleet is mapping the drift causes and building a new score. No fix shipped. He says the build fleet follows.
- Tehuti (day log 17:57): fleet 1 workflow wf_5a698b41-319, seven lanes, status in progress.
- Workers: frame reviews, the last at 17:20. Reports only.

## Money spent on services

Total: $39.9821 over 13,810 calls. Unchanged since the last sheet.
- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec 16:34.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no ledger line. Colab and A100 runs not on record.
- Google account balance: −CA$4.67, read by the lead at 10:39 on 09 Dec. Not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Picture drift: five causes named by the lead and Tehuti. No fix merged yet.
- Google balance below $0. API voice and images blocked.
- No voice in any real film.
- Every PR from 37 to 105 lists a FAILURE check. Not reconciled.
- PR 104 open; checks FAILURE. Not merged.
- PR count moved from 60/0/0 to 59/1/0. Not reconciled.
- Claims in PRs 63 to 105 and their commits: not tested. The 10 times vs 73.4 times conflict is open.
- Colab: no end-to-end render on record. The "10x faster" claim is not measured.
- Harvester: test file exists, never run.
- Worker frame reviews: the film is not named. Their flags are open.
- VPN: two names on record (Proton, Windscribe). Scope not settled.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Python or Rust for the two servers: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflict: sentence limit 13.8 words in one rule, 18.0 in code.
- Windows first-launch warnings for the browser: no fix on record.
- Setup plan and PRs 71 and 82 may overlap. Not on record.

## Waiting on Ambi

1. Which upload, which channel, how long, due in 3 hours. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. ABV v10 voice (PRs 83 and 93): no listen on record. Jonah voice ban (10 Dec) is a decision on record; the replacement voice is not.
4. Story Drama 2D: direction on the season engine and the unfinished sound check.
5. Google balance: no top-up or spend decision on record.
6. The lead's 11:03 setup plan: no decision on record.











































# Sheet of 17:24 EAT, Thu 10 Dec 2026

## Changed since the last sheet

- As of 17:24 EAT, Thu 10 Dec 2026. Last sheet: 15:23 EAT, same day.
- Pull requests: 0 open, 60 merged, 0 closed. Last sheet: 5 open, 50 merged, 5 closed. Not reconciled.
- Twelve commits on main since 15:03, from cf0d9e06 (15:48) to cb499d77 (17:24, newest). PRs 85 to 96 are merged.
- Rust code: 90,002 lines in 18 crates. Was 89,837.
- Mac load (1, 5, 15 min): 3, 6, 6. Was 4, 4, 6.
- Paid calls: 13,810, $39.9821. Was 13,806 and $39.8984. All of the change is Inworld.
- Messages: five worker frame reviews, 16:53 to 17:20. The lead's latest is still the 11:03 plan. No Ambi decision.
- Day log: no new entries.
- Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Unchanged: finish check, film runs, logged attempts, APK count, rooms, skills, decisions.

## What worked and what failed

**Worked:** no test output in this window shows anything working.

**Claimed, not tested** (PR titles and commits):
- PR 93: Inworld TTS 1.5 Max locked to the LOT channel; Orange and Yellow default to Fish Drama 3 JF-10.
- PRs 94 and 95: Pinterest-first query router, 200-node modern and cinema engine, Flickr black-and-white connector.
- PR 91: three-layer harvester with vetoes and Pinterest clip harvesting.
- PRs 86, 88, 90: zero-black timeline, three-minute proof, 20 to 30 minute stress benchmark.
- PR 87: harvester wire bytes cut 10 times. Commit cf0d9e06 says 73.4 times. Conflict; not measured.
- PR 96: a command-line fix and a test mock fix.

**Failed or weak:**
- Every merged PR from 37 to 96 lists a FAILURE check.
- Day log, 12:14 (MUNGURA): no A100 run receipt. The end-to-end Colab render is not evidenced.
- Day log, 12:21 (MUNGURA): no pytest or harvester run receipt. The test file exists, never run.
- Worker frame reviews, 16:53 to 17:20: 21 frames, coherence 8 to 72 on the worker's scale. The film is not named. The worker flags AI-looking noir portraits, search-query labels shown as title bars, wrong subjects (a matador, a child on a forest path, a pin-up), and near-black frames with one word, "Breathe...". These are the worker's judgments, not Ambi's.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec, one-minute depiction: "is very weak".
- 6 Dec, screen clutter and sound: "too much on the screen at once", "a mess".
- 6 Dec, agent spend: "useless".
- 8 Dec, Juju Lite films, via the lead: "such terrible slop".
- 9 Dec, teacup film, via the worker: "worst video I've ever seen"; "none of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. The facts do not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov 11:25.
- The one DONE run: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, stopped at Pictures and form. Newest FAILED: proof12c, stopped at Render and mix.
- The lead's 9 Dec final renders are not in the run list. Not reconciled.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- No voice in any real film. No sound check has a result.
- Story Drama 2D: stopped on 9 Dec before its sound check. Its season check is the agent's own.
- Code: 90,002 lines in 18 crates; 60 skills; 35 decisions; 17 design-system libraries on disk.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec. Browser checks of 6 and 7 Dec not re-run after v1.0.1.
- Claimed, not tested: installer progress, Cancel, resume and direct launch (PRs 67 to 70); Juju Lite browser setup (PR 66); scroll and mobile fixes (76, 78, 81); instant Ideas swap (81).
- PR 71 (merged 08:09, before the plan) has a title naming the same three items as the lead's 11:03 plan: a four-step playbook, a zero-version guide, a quiet Online dot. PR 82 names "Setup & Apps". Whether they match the plan is not checked.
- VPN: the plan limits it to the Colab app and names Windscribe. PR 82 names Proton Unlimited VPN. Which one ships is not on record.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built, as far as on record: the Guide and Tips switch; the sign-in lockout.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: the latest message is the 11:03 plan. He says he edited no files.
- Workers: five frame reviews, the last at 17:20. These are reports only.
- Day log: MUNGURA's 12:14 and 12:21 entries both report committed work and both say verification was not run.

## Money spent on services

Total: $39.9821 over 13,810 calls.
- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec 16:34. Up $0.0837 since the last sheet.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no ledger line. Colab and A100 runs not on record.
- Google account balance: −CA$4.67, read by the lead at 10:39 on 09 Dec. Not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Google balance below $0. API voice and images blocked.
- No voice in any real film.
- Every merged PR from 37 to 96 lists a FAILURE check. Not reconciled.
- PR counts moved from 50/5/5 to 60/0/0. Not reconciled.
- Claims in PRs 63 to 96 and their commits: not tested. The 10 times vs 73.4 times conflict is open.
- Colab: no end-to-end render on record. The "10x faster" claim is not measured.
- Harvester: test file exists, never run.
- Worker frame reviews: the film is not named. Their flags are open.
- VPN: two names on record (Proton, Windscribe). Scope not settled.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Python or Rust for the two servers: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflict: sentence limit 13.8 words in one rule, 18.0 in code.
- Windows first-launch warnings for the browser: no fix on record.
- Setup plan and PRs 71 and 82 may overlap. Not on record.

## Waiting on Ambi

1. What is due in 3 hours: which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. ABV v10 voice (PRs 83 and 93): no listen on record.
4. Story Drama 2D: direction on the season engine and the unfinished sound check.
5. Google balance: no top-up or spend decision on record.
6. The lead's 11:03 setup plan: no decision on record.












































# Sheet of 15:23 EAT, Thu 10 Dec 2026

## Changed since the last sheet

- As of 15:23 EAT, Thu 10 Dec 2026. Last sheet: 13:22 EAT, same day.
- Pull requests: 5 open, 50 merged, 5 closed. Same count as the last sheet. The last sheet's 73 to 83 merged list is unchanged in this data.
- Newest commit on main: 7ef3ef51, 10 Dec 15:03, "wave 8 creative messiness OS, OAuth live vision, Pinterest v2, 5x parallel harvester, 11-seat Juju Lite roster & 17.1m ABV v10 pilot". Commit a33bbde1 (13:17) is now second. Commit 9233a9a0 (12:58) and the commits before it are older.
- Commit 7ef3ef51 is the only new commit since the last sheet. Its title says a 17.1 minute ABV v10 pilot. The title is a claim only.
- Rust code: 89,837 lines in 18 crates. It was 89,336 on the last sheet.
- Mac load (1, 5, 15 min): 4, 4, 6. It was 2, 3, 3.
- Paid calls, spend, finish check, film runs, logged attempts, APK count, rooms, skills and decisions: unchanged.
- Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Messages: none after the lead's 11:03 plan. No Ambi decision on it.
- Day log: none new since the last sheet.

## What worked and what failed

**Worked:** no test output in this window shows anything working.

**Claimed, not tested** (PR titles, commits, day log):
- PRs 73 to 82, as before: Colab Python 3.12 venv, uv and protobuf fixes, CUDA link, stale GPU kill, 900 s startup, A100 token limit, live Colab status, voice upload, Ideas and Settings scroll fixes, mobile fixes, Proton Unlimited VPN guide.
- PR 83 and commit a33bbde1: JF-21 upgraded to ABV v10 on a four-wave A100 loop; hiss-free pause wedges. No listen on record.
- Commit 7ef3ef51 (15:03): wave 8 creative messiness OS, OAuth live vision, Pinterest v2, 5x parallel harvester, 11-seat Juju Lite roster, 17.1 minute ABV v10 pilot. No test or run on record.
- Commit 9233a9a0: seal desk wave 7, blink-free maps, anti-furniture harvester, Folio chanting, Drama 3 pause wedges.
- Commit 3d20cf14: wave 6 harvester. Day log: test file exists, never run.
- Still untested from earlier: 21 Fish voice samples; ABV v9 LoRA on H100; live voice playback; live cross-login test; browser installer progress and Cancel (PR 68); Mac and APK builders (PR 39); cross-device Fish sync (PR 64). Notebook "AST-verified" (PR 63) is a parse check only.

**Failed or weak:**
- Every merged PR from 34 to 83 lists a FAILURE check, including all eleven new ones.
- Day log, 12:14 (MUNGURA): no A100 run receipt. The notebook fixes are committed; the end-to-end Colab render is not evidenced from that machine.
- Day log, 12:21 (MUNGURA): no pytest run or harvester run receipt. Four Dec-09 docs remain untracked.
- Spirit-body demo, 20:44 on 9 Dec: the worker judged arms rigid tubes, hands flat paddles, head flat. The lead calls the look "vector", the clean style Ambi rejected. The lead reports a wobble check passed; no output on record.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec, one-minute depiction: "is very weak".
- 6 Dec, screen clutter and sound: "too much on the screen at once", "a mess".
- 6 Dec, agent spend: "useless".
- 8 Dec, Juju Lite films, via the lead: "such terrible slop".
- 9 Dec, teacup film, via the worker: "worst video I've ever seen"; "none of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. The facts do not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov 11:25.
- The one DONE run: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, stopped at Pictures and form. Newest FAILED: proof12c, stopped at Render and mix.
- The lead's 9 Dec final renders are not in the run list. Not reconciled.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- No voice in any real film. No sound check has a result.
- Story Drama 2D: TEHUTI built a puppet studio, a season engine and skill pages. Its season check (9 of 9 planted faults caught) is the agent's own. Its session stopped on 9 Dec before the sound check. Donor ledgers pending.
- Worker's diagnosis, in Ambi's terms (9 Dec): no plan before the picture; pictures not tied to the line; broken bodies from code drawing; stacked text; agents forgetting taught rules.
- Code: 89,837 lines in 18 crates; 60 skills; 35 decisions; 17 design-system libraries on disk.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec. Browser checks of 6 and 7 Dec not re-run after v1.0.1.
- Claimed, not tested: browser installer progress, Cancel, resume and direct launch (PRs 68 to 70); removed "Standalone Browser App" card and network-first cache (PR 67); Juju Lite browser setup (PR 66); scroll and mobile fixes (76, 78, 81); instant Ideas swap (81).
- PR 71 claims a zero-version guide and a quiet Online dot. PR 82 claims the Setup and Apps rename. The lead's 11:03 plan asked for both. Whether they match the plan is not on record.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built, as far as on record: the Guide and Tips switch; the sign-in lockout.
- Lead's 11:03 plan: one setup playbook with four rows (free VPN, Colab GPU, channel browsers, one message); a six-stop guide that opens the same playbook; a status dot with one word. No Ambi decision.
- VPN scope: the plan limits the VPN to the Colab app. The plan names Windscribe; PR 82 names Proton Unlimited VPN. Which one ships, and whether it is scoped as the plan says, is not on record.
- Windows first-launch warnings for the browser: no fix on record.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show a failing check. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown. No transcripts in the last 10 minutes. This is not proof that nothing runs.
- From messages only: the lead's latest is the 11:03 plan; it says he edited no files.
- Day log: MUNGURA's 12:14 and 12:21 entries both report committed work and both say verification was not run.

## Money spent on services

Total: $39.8984 over 13,806 calls. Unchanged.
- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.2499, 666 ok, 1 failed. Last ok 09 Dec 14:11.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no line in the ledger. Colab and A100 runs not on record.
- Google account balance: −CA$4.67, read by the lead at 10:39 on 09 Dec. Not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Google balance below $0. API voice and images blocked.
- No voice in any real film.
- Every merged PR from 34 to 83 lists a FAILURE check. Not reconciled.
- PR count: 50 merged and 5 closed on both sheets. Not reconciled with the earlier 46 and 9.
- Claims in PR titles, commits and day log from PR 63 on, and commit 7ef3ef51: not tested.
- Colab: no end-to-end render on record. The "10x faster" claim is not measured.
- Harvester: test file exists, never run.
- VPN: two names on record (Proton, Windscribe); scope on PR 82 not on record.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python or Rust: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflict: sentence limit 13.8 words in one rule, 18.0 in code.
- Setup plan and PRs 71 and 82 may overlap. Not on record.

## Waiting on Ambi

1. What is due in 3 hours: which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. Spirit-body demo: play the 8-second video and say whether the motion feels right (lead, 19:54, 09 Dec).
4. ABV v10 voice (PR 83, commit 7ef3ef51): no listen on record.
5. Story Drama 2D: direction on the season engine and the unfinished sound check.
6. Google balance: no top-up or spend decision on record.
7. The lead's 11:03 setup plan: no decision on record.













































# Sheet of 13:22 EAT, Thu 10 Dec 2026

## Changed since the last sheet

- As of 13:22 EAT, Thu 10 Dec 2026. Last sheet: 11:19 EAT, same day.
- Pull requests 73 to 83 merged, all since the last sheet. Count now: 5 open, 50 merged, 5 closed. The last sheet read 46 merged and 9 closed. 46 plus 11 would be 57, so the old count was wrong. Not reconciled.
- Newest commit on main: a33bbde1 (10 Dec 13:17). Twelve commits listed from 11:28 to 13:17.
- Rust code: 89,336 lines in 18 crates. It was 87,807.
- Mac load (1, 5, 15 min): 2, 3, 3. It was 3, 14, 18.
- Day log: two entries by MUNGURA, 12:14 and 12:21, on the voice lane and on Juju Lite's browser and harvester work.
- Messages: none after the lead's 11:03 plan. No Ambi decision on it.
- Unchanged: paid calls, spend, finish check, film runs, logged attempts, APK count.
- Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.

## What worked and what failed

**Worked:** no test output in this window shows anything working.

**Claimed, not tested** (PR titles, commits, day log):
- PRs 73 to 82: Colab Python 3.12 venv, uv and protobuf fixes, CUDA link, stale GPU kill, 900 s startup, A100 token limit, live Colab status, voice upload, Ideas and Settings scroll fixes (76, 78, 81), mobile fixes (81), Proton Unlimited VPN guide (82).
- PR 83 and commit a33bbde1: JF-21 upgraded to ABV v10 on a four-wave A100 loop; hiss-free pause wedges. No listen on record.
- Commit 9233a9a0: seal desk wave 7, blink-free maps, anti-furniture harvester, Folio chanting, Drama 3 pause wedges.
- Commit 3d20cf14: wave 6 harvester. Day log: test file exists, never run.
- Still untested from earlier: 21 Fish voice samples; ABV v9 LoRA on H100; live voice playback; live cross-login test; browser installer progress and Cancel (PR 68); Mac and APK builders (PR 39); cross-device Fish sync (PR 64). Notebook "AST-verified" (PR 63) is a parse check only.

**Failed or weak:**
- Every merged PR from 34 to 83 lists a FAILURE check, including all eleven new ones.
- Day log, 12:14: no A100 run receipt. The notebook fixes are committed; the end-to-end Colab render is not evidenced.
- Spirit-body demo, 20:44 on 9 Dec: the worker judged arms rigid tubes, hands flat paddles, head flat. The lead calls the look "vector", the clean style Ambi rejected. The lead reports a wobble check passed; no output on record.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec, one-minute depiction: "is very weak".
- 6 Dec, screen clutter and sound: "too much on the screen at once", "a mess".
- 6 Dec, agent spend: "useless".
- 8 Dec, Juju Lite films, via the lead: "such terrible slop".
- 9 Dec, teacup film, via the worker: "worst video I've ever seen"; "none of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. The facts do not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov 11:25.
- The one DONE run: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, stopped at Pictures and form. Newest FAILED: proof12c, stopped at Render and mix.
- The lead's 9 Dec final renders are not in the run list. Not reconciled.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- No voice in any real film. No sound check has a result.
- Story Drama 2D: TEHUTI built a puppet studio, a season engine and skill pages. Its season check (9 of 9 planted faults caught) is the agent's own. Its session stopped on 9 Dec before the sound check. Donor ledgers pending.
- Worker's diagnosis, in Ambi's terms (9 Dec): no plan before the picture; pictures not tied to the line; broken bodies from code drawing; stacked text; agents forgetting taught rules.
- Code: 89,336 lines in 18 crates; 60 skills; 35 decisions; 17 design-system libraries on disk.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec. Browser checks of 6 and 7 Dec not re-run after v1.0.1.
- Claimed, not tested: browser installer progress, Cancel, resume and direct launch (PRs 68 to 70); removed "Standalone Browser App" card and network-first cache (PR 67); Juju Lite browser setup (PR 66); scroll and mobile fixes (76, 78, 81); instant Ideas swap (81).
- PR 71 claims a zero-version guide and a quiet Online dot. PR 82 claims the Setup and Apps rename. The lead's 11:03 plan asked for both. Whether they match the plan is not on record.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built, as far as on record: the Guide and Tips switch; the sign-in lockout.
- Lead's 11:03 plan: one setup playbook with four rows (free VPN, Colab GPU, channel browsers, one message); a six-stop guide that opens the same playbook; a status dot with one word. No Ambi decision.
- VPN scope: the plan limits the VPN to the Colab app. The plan names Windscribe; PR 82 names Proton Unlimited VPN. Which one ships, and whether it is scoped as the plan says, is not on record.
- Windows first-launch warnings for the browser: no fix on record.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show a failing check. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown. No transcripts in the last 10 minutes. This is not proof that nothing runs.
- From messages only: the lead's latest is the 11:03 plan; it says he edited no files.
- Day log: MUNGURA's 12:14 and 12:21 entries both report committed work and both say verification was not run.

## Money spent on services

Total: $39.8984 over 13,806 calls. Unchanged.
- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.2499, 666 ok, 1 failed. Last ok 09 Dec 14:11.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no line in the ledger. Colab and A100 runs not on record.
- Google account balance: −CA$4.67, read by the lead at 10:39 on 09 Dec. Not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Google balance below $0. API voice and images blocked.
- No voice in any real film.
- Every merged PR from 34 to 83 lists a FAILURE check. Not reconciled.
- PR count: 50 merged and 5 closed now; 46 and 9 on the last sheet. Not reconciled.
- Claims in PR titles, commits and day log from PR 63 on: not tested.
- Colab: no end-to-end render on record. The "10x faster" claim is not measured.
- Harvester: test file exists, never run.
- VPN: two names on record (Proton, Windscribe); scope on PR 82 not on record.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python or Rust: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflict: sentence limit 13.8 words in one rule, 18.0 in code.
- Setup plan and PRs 71 and 82 may overlap. Not on record.

## Waiting on Ambi

1. What is due in 3 hours: which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. Spirit-body demo: play the 8-second video and say whether the motion feels right (lead, 19:54, 09 Dec).
4. ABV v10 voice (PR 83): no listen on record.
5. Story Drama 2D: direction on the season engine and the unfinished sound check.
6. Google balance: no top-up or spend decision on record.
7. The lead's 11:03 setup plan: no decision on record.














































# Sheet of 11:19 EAT, Thu 10 Dec 2026

## Changed since the last sheet

- As of 11:19 EAT, Thu 10 Dec 2026. Last sheet: 09:18 EAT, same day.
- Pull requests 69 to 72 merged (06:30 to 08:15 UTC, 10 Dec). The count stays at 5 open, 46 merged, 9 closed, so it did not rise by four. The list now has 46 merged, so count and list agree.
- Newest commit on main: 9b6e50a3 (10 Dec 11:15), replacing 032523b7. New since the last sheet: 50e8f6cb, c85ac272, 85b24554, 9b6e50a3.
- Rust code: 87,807 lines in 18 crates. It was 85,818.
- Mac load (1, 5, 15 min): 3, 14, 18. It was 35, 22, 16.
- Unchanged: paid calls, spend, finish check, film runs, logged attempts, APK count, and agent transcripts (0 in the last 10 minutes).
- The live agent page did not answer. Running agents are unknown.
- New message: the lead, 11:03, a plan for the setup playbook, the guide and the status dot. The lead says he edited no files. Nothing in the plan is built.
- Day log: none.

## What worked and what failed

**Worked:** no test output in this window shows anything working. Every merged pull request from 34 to 72 lists a FAILURE check.

**Claimed, not tested** (PR titles and commits):
- PR 69: free open-source VPN card, resumable browser downloader, cleaner Apps screen.
- PR 70: direct native browser launch, Spotlight link, top-level Open button.
- PR 71: Colab A100 fix, four-step beginner playbook, zero-version guide, quiet status dot. It merged at 11:09, after the lead's 11:03 note that the guide still showed a version. Whether PR 71 and the lead's plan are the same work is not on record.
- PR 72: hot-patch for a newer vllm and Python 3.13 in the Colab notebook.
- Commit 50e8f6cb: Wave-3 seal-desk reasoning, anti-random-art veto, dark maps.
- Still untested from earlier: 21 Fish voice samples; ABV v9 LoRA on H100; live voice playback; live cross-login test; browser installer progress and Cancel (PR 68); Mac and APK builders (PR 39); Colab routing (PR 65); cross-device Fish sync (PR 64). Notebook "AST-verified" (PR 63) is a parse check only.

**Failed or weak:**
- Spirit-body demo, 20:44 on 09 Dec: the worker judged arms rigid tubes, hands flat paddles, head flat. The lead calls the look "vector", the clean style Ambi rejected. The lead reports a wobble check passed; no output on record.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec, one-minute depiction: "is very weak".
- 6 Dec, screen clutter and sound: "too much on the screen at once", "a mess".
- 6 Dec, agent spend: "useless".
- 8 Dec, Juju Lite films, via the lead: "such terrible slop".
- 9 Dec, teacup film, via the worker: "worst video I've ever seen"; "none of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. The facts do not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov 11:25.
- The one DONE run: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, stopped at Pictures and form. Newest FAILED: proof12c, stopped at Render and mix.
- The lead's 09 Dec final renders are not in the run list. Not reconciled.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- No voice in any real film. No sound check has a result.
- Story Drama 2D: TEHUTI built a puppet studio, a 200-episode season engine and skill pages. Its season check (9 of 9 planted faults caught) is the agent's own. Donor ledgers pending. In progress.
- Worker's diagnosis, in Ambi's terms: no plan before the picture; pictures not tied to the line; broken bodies from code drawing; stacked text; agents forgetting taught rules.
- Code: 87,807 lines in 18 crates; 60 skills; 35 decisions; 17 design-system entries on disk.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec. Browser checks of 6 and 7 Dec were not re-run after v1.0.1.
- Claimed, not tested: browser installer with progress, Cancel, resume and direct launch (PRs 68 to 70); removed "Standalone Browser App" card and network-first cache (PR 67); Juju Lite browser setup (PR 66).
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built: the Guide & Tips switch and sign-in lockout.
- Lead's plan, not built: one setup playbook with four rows (free VPN, Colab GPU, channel browsers, one message); a six-stop guide that opens the same playbook; a status dot with one word, "Online" or "Offline", replacing the two floating pills.
- The lead says a whole-machine VPN would route the browser with the LOT login, so the plan limits the VPN to the Colab app. The lead also flags Windows first-launch warnings for the browser and a browser-specific menu path. No fix built.
- No Ambi decision on the 11:03 plan is on record.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show a failing check. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown. No transcripts in the last 10 minutes. This is not proof that nothing runs.
- From messages only: the lead's latest report is the 11:03 plan, and it edited no files. No worker message in this window.
- Earlier, 09 Dec: the lead's spirit-body work ended 19:54. TEHUTI's session stopped before its sound check. The worker's fleet finished by 20:52.

## Money spent on services

Total: $39.8984 over 13,806 calls. Unchanged.
- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.2499, 666 ok, 1 failed. Last ok 09 Dec 14:11.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no line in the ledger. Colab and H100 runs not on record.
- Google account balance: −CA$4.67, read by the lead at 10:39 on 09 Dec. Not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Google balance below $0. API voice and images blocked.
- No voice in any real film.
- Merged PRs 34 to 72 each list a FAILURE check. Not reconciled.
- Claims in PR titles and commits from PR 63 on: not tested.
- Colab notebook: no run on record. The "10x faster" claim is not measured.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python or Rust: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflict: sentence limit 13.8 words in one rule, 18.0 in code.
- Setup plan (lead, 11:03) and PR 71 may overlap. Not on record.

## Waiting on Ambi

1. What is due in 3 hours: which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. Spirit-body demo: play the 8-second video and say whether the motion feels right (lead, 19:54, 09 Dec).
4. Story Drama 2D: direction on the season engine and the unfinished sound check.
5. Google balance: no top-up or spend decision on record.
6. The lead's 11:03 setup plan: no decision on record.















































# Sheet of 09:18 EAT, Thu 10 Dec 2026

## Changed since the last sheet

- As of 09:18 EAT, Thu 10 Dec 2026. Last sheet: 07:17 EAT, same day.
- Pull requests 64 to 68 merged, between 02:35 and 06:17 UTC on 10 Dec (new pull requests since the last sheet: 55 to 63 were already in the last sheet). Pull requests 55 to 68 are all merged. No new open or closed pull requests are named in FACTS. The count now reads 5 open, 46 merged, 9 closed. The count is the same as the last sheet and does not match the list of merged numbers. Not reconciled.
- Newest commit on main: 032523b7 (10 Dec 09:17), replacing 7901a526. Commits since the last sheet: 5fc27e2f, 28baf9f8, 0256dc8d, f53f2057, 1445c42f, 902d4ffc, 15f5eb93, fa6a3677, e343700c, 7c145b85, 032523b7. Several commit messages say "Merge" or name the seal-desk and browser work.
- Rust code: 85,818 lines in 18 crates. It was 78,676 at the last sheet.
- Mac load (1, 5, 15 min): 35, 22, 16. It was 4, 3, 4.
- Logged attempts, paid calls, spend, finish check, film runs and APK count: unchanged from the last sheet.
- The live agent page did not answer. Running agents are unknown. Transcripts in the last 10 minutes: 0.
- No messages from the lead or workers. No day log entries.

## What worked and what failed

**Worked:** nothing in this window is shown to work by any test output. Every merged pull request since the last sheet lists a FAILURE check.

**Claimed, not tested** (commit messages and pull request titles):
- Camoufox installer with a live progress bar and a Cancel button (PRs 66, 68). Not tested.
- Seal-desk "Wave-2 cinema polish", a 6-sim script adapter, "zero-defect Desktop+Mobile UI" (commit e343700c). Not tested.
- Cross-device Mac and phone Fish sync, Drive fallback, Colab VRAM guard (PR 64). Not tested.
- Colab routing: L4 to one Fish model, A100 and H100 to another (PR 65). Not tested.
- Notebook cells "AST-verified" (PR 63). That is a parse check. No notebook run on record.
- Earlier claims from the last sheet still stand as not tested: 21 Fish voice samples "audited", ABV v9 LoRA "4-round 1800-step" on H100 (PR 61), live voice playback and refresh fix (PRs 59, 60), live cross-login Test button (PR 62).

**Failed or weak, from earlier:**
- Skill test: 7 of 9 pass (11:42, 09 Dec). Two failures, not explained.
- Spirit-body demo: the worker judged at 20:44, 09 Dec, that arms are rigid tubes, hands are flat paddles, head is flat. The lead calls the look "vector", the clean style Ambi rejected. The lead reports a wobble check passed; no output on record.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec, one-minute depiction: "is very weak".
- 6 Dec, screen clutter and sound: "too much on the screen at once" and "a mess".
- 6 Dec, agent spend: "useless".
- 8 Dec, Juju Lite films, reported second-hand by the lead: "such terrible slop".
- 9 Dec, teacup film, reported by the worker: "worst video I've ever seen", and "none of this is the 4phy system".
- Undated, reported by the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. The facts do not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. No run since 25 Nov 11:25.
- The one DONE run named: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, stopped at Pictures and form. Newest FAILED: proof12c, stopped at Render and mix. Of the twelve newest runs, five stopped at Deal and package and three at Render and mix.
- The lead's 09 Dec final renders are not in the run list. Not reconciled.
- No voice in any real film. No sound check has a result.
- Story Drama 2D: TEHUTI built a puppet studio, a 200-episode season engine and skill pages. The season engine check (0 faults, 9 of 9 planted faults caught) is the agent's own check. Donor ledgers pending. In progress.
- Worker's diagnosis, in Ambi's terms: no plan before the picture; pictures not tied to the line; broken bodies from code drawing; stacked text; agents forgetting taught rules.
- Code: 85,818 lines in 18 crates, 60 skills, 35 decisions, 17 design-system libraries on disk.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec. Browser checks on 6 and 7 Dec were not re-run after v1.0.1.
- New since the last sheet: a Camoufox browser installer with progress and Cancel (PR 68), a Juju Lite browser setup (PR 66), and a removed "Standalone Browser App" card with a network-first service worker (PR 67). All claimed, not tested.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built: the six-stop guide tour, the Guide & Tips switch, sign-in lockout.
- PR 60 claims route and scroll now survive a refresh. Not tested.
- PR 58 claims a tightened voice page with 21 voice samples. Not tested.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show a failing check. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown. No transcripts in the last 10 minutes. This is not proof that nothing runs.
- From messages only: the lead's spirit-body work ended 19:54, 09 Dec. TEHUTI's session stopped before its sound check. The worker's fleet finished by 20:52, 09 Dec.

## Money spent on services

Total: $39.8984 over 13,806 calls. Unchanged.
- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.2499, 666 ok, 1 failed. Last ok 09 Dec 14:11.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no line in the ledger. Colab and H100 runs are not on record.
- Google account balance: −CA$4.67, as the lead read it at 10:39 on 09 Dec. API voice and images stay blocked until it is above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Google balance below $0. API voice and images blocked.
- No voice in any real film. The 11:50 listening check, 09 Dec, has no result.
- Pull requests 34 to 68 each list a FAILURE check. Not reconciled.
- Commit-title claims (db2c64ab and the commits after it, including 032523b7): not tested.
- Colab notebook: no run on record. The "10x faster" claim is not measured.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python or Rust: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflicts: sentence limit 13.8 words in one rule, 18.0 in code.
- Mac load rose from 4 to 35 (1 min) since the last sheet. Cause not on record.

## Waiting on Ambi

1. **What is due in 3 hours**: which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec, with no deliverable named. No answer on record.
2. **The worker's five questions**, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. **Spirit-body demo**: play the 8-second video and say whether the motion feels right (lead, 19:54, 09 Dec).
4. **Story Drama 2D**: direction on the season engine and the unfinished sound check.
5. **Google balance**: no top-up or spend decision on record.
















































# Sheet of 07:17 EAT, Thu 10 Dec 2026

## Changed since the last sheet

- As of 07:17 EAT, Thu 10 Dec 2026. Last sheet: 05:16 EAT, same day.
- Nine pull requests merged, numbers 55 to 63, between 05:35 and 07:06 EAT. All are voice work or UI fixes. The count now reads 5 open, 46 merged, 9 closed. The count rose by six, not nine. Not reconciled.
- Newest commit on main: 7901a526 (10 Dec 07:06), replacing fa8bad28.
- Mac load (1, 5, 15 min): 4, 3, 4. It was 2, 2, 3.
- No messages from the lead or workers. No day log entries.
- The live agent page did not answer. Running agents are unknown. Transcripts in the last 10 minutes: 0.
- Unchanged: spend ($39.8984 over 13,806 calls), finish check (1 of 23), film runs (4 DONE, 4 FAILED, 24 HOLD), logged attempts (581 kept, 76 reverted, 52 inconclusive), one APK file built.

## What worked and what failed

**Worked:** nothing in this window is shown to work. The nine merged pull requests list their own features. Every one of them lists a FAILURE check (9 of 9). No test output is on record for any of them.

**Claimed, not tested** (pull request titles and commit messages):
- 21 Fish voice samples "audited" by Juju Ear (PR 57).
- An ABV v9 LoRA trainer, "4-round 1800-step" on H100 (PR 61). No training run on record.
- Notebook cells "AST-verified" (PR 63). That is a parse check. No notebook run on record.
- Live voice playback and refresh fix (PRs 59, 60).
- Live cross-login Test button (PR 62).

**Failed or weak, from earlier:**
- Skill test: 7 of 9 pass (11:42, 09 Dec). Two failures, not explained.
- Spirit-body demo: the worker judged at 20:44, 09 Dec, that arms are rigid tubes, hands are flat paddles, head is flat. The lead calls the look "vector", the clean style Ambi rejected. The lead reports a wobble check passed; no output on record.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec, one-minute depiction: "is very weak".
- 6 Dec, screen clutter and sound: "too much on the screen at once" and "a mess".
- 6 Dec, agent spend: "useless".
- 8 Dec, Juju Lite films, reported second-hand by the lead: "such terrible slop".
- 9 Dec, teacup film, reported by the worker: "worst video I've ever seen", and "none of this is the 4phy system".
- Undated, reported by the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. The facts do not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. No run since 25 Nov 11:25.
- The one DONE run named: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, stopped at Pictures and form. Newest FAILED: proof12c, stopped at Render and mix. Of the twelve newest runs, five stopped at Deal and package and three at Render and mix.
- The lead's 09 Dec final renders are not in the run list. Not reconciled.
- No voice in any real film. No sound check has a result.
- Story Drama 2D: TEHUTI built a puppet studio, a 200-episode season engine and skill pages. The season engine check (0 faults, 9 of 9 planted faults caught) is the agent's own check. Donor ledgers pending. In progress.
- Worker's diagnosis, in Ambi's terms: no plan before the picture; pictures not tied to the line; broken bodies from code drawing; stacked text; agents forgetting taught rules.
- Code: 78,676 lines in 18 crates, 60 skills, 35 decisions, 17 design-system libraries on disk.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec. Browser checks on 6 and 7 Dec were not re-run after v1.0.1.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built: the six-stop guide tour, the Guide & Tips switch, sign-in lockout.
- PR 60 claims route and scroll now survive a refresh. Not tested.
- PR 58 claims a tightened voice page with 21 voice samples. Not tested.
- PR 54 (merged 09 Dec) names a control plane. Not tested.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show a failing check. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown. No transcripts in the last 10 minutes. This is not proof that nothing runs.
- From messages only: the lead's spirit-body work ended 19:54, 09 Dec. TEHUTI's session stopped before its sound check. The worker's fleet finished by 20:52, 09 Dec.

## Money spent on services

Total: $39.8984 over 13,806 calls. Unchanged.
- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.2499, 666 ok, 1 failed. Last ok 09 Dec 14:11.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no line in the ledger. Colab and H100 runs are not on record.
- Google account balance: −CA$4.67, as the lead read it at 10:39 on 09 Dec. API voice and images stay blocked until it is above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Google balance below $0. API voice and images blocked.
- No voice in any real film. The 11:50 listening check, 09 Dec, has no result.
- Nine merged pull requests, each with a FAILURE check. Not reconciled.
- Earlier pull requests 34 to 54 each list a FAILURE check. Not reconciled.
- Commit-title claims (db2c64ab and the commits after it): not tested.
- Colab notebook: no run on record. The "10x faster" claim is not measured.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python or Rust: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflicts: sentence limit 13.8 words in one rule, 18.0 in code.

## Waiting on Ambi

1. **What is due in 3 hours**: which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec, with no deliverable named. No answer on record.
2. **The worker's five questions**, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. **Spirit-body demo**: play the 8-second video and say whether the motion feels right (lead, 19:54, 09 Dec).
4. **Story Drama 2D**: direction on the season engine and the unfinished sound check.
5. **Google balance**: no top-up or spend decision on record.

















































# Sheet of 05:16 EAT, Thu 10 Dec 2026

## Changed since the last sheet

- As of 05:16 EAT, Thu 10 Dec 2026. Last sheet: 22:57 EAT, Wed 09 Dec.
- No messages from the lead or workers since the last sheet. No day log entries.
- Transcripts written in the last 10 minutes: 0 (same as before). Mac load 2, 2, 3 (was 4, 3, 2).
- The live agent page did not answer again. Running agents are unknown.
- No new commits on main. The newest is fa8bad28, merged 09 Dec 17:14 EAT.
- Unchanged: pull requests (5 open, 40 merged, 9 closed), spend ($39.8984 over 13,806 calls), finish check (1 of 23), film runs (4 DONE, 4 FAILED, 24 HOLD), logged attempts (581 kept, 76 reverted, 52 inconclusive).
- The worker's 3-hour deadline (about 23:52 EAT, 09 Dec) passed with no deliverable named.
- No answer from Ambi is on record.

## What worked and what failed

**Worked** (judged by the agent that reports it; no second reader)
- TEHUTI (log 19:52, 09 Dec): the season engine rolls 200 uploads from 100 stories with 0 faults, and caught 9 of 9 planted faults (agent's check). Two fresh workers built films from the skill alone. A grin fault and a frozen encoder were found and fixed. Films u001 and u004 were checked by eye (agent). The sound check stopped before a result.
- Worker diagnosis (20:52, 09 Dec): 27 readers, then 3 skeptics. The checkers threw out three claims. Diagnosis only; nothing built.

**Failed or weak**
- Spirit-body demo: the lead reports a frame-by-frame wobble check passed. No test output is on record. TEHUTI's 19:52 log said that check had not run. The lead's later message is taken, but still no output. The worker judged the demo at 20:44: arms are rigid tubes, hands are flat paddles, head is flat. The lead calls the look "vector", the clean style Ambi rejected.
- Skill test: 7 of 9 pass (11:42, 09 Dec). Two failures, not explained.
- The lead spent about $3.02 through the API without checking the Google balance (10:39, 09 Dec). He calls it his error.

**Ambi's refusals and verdicts** (his sense, not softened)
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec, one-minute depiction: "is very weak".
- 6 Dec, screen clutter and sound: "too much on the screen at once" and "a mess".
- 6 Dec, agent spend: "useless".
- 8 Dec, Juju Lite films, reported second-hand (10:10): "such terrible slop".
- 9 Dec, teacup film, reported by the worker: "worst video I've ever seen", and "none of this is the 4phy system".
- Undated, reported by the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. The facts do not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. The one DONE run named is strip-japan: 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix. Of the twelve newest runs, five stopped at Deal and package and three at Render and mix.
- The lead's 11:44 final renders (09 Dec) are not in the run list. Not reconciled.
- Story Drama 2D: TEHUTI built a puppet studio, a 200-episode season engine and skill pages, from a request to reverse-engineer a reference channel into a skill-only design system. Donor ledgers pending. In progress.
- Worker's diagnosis, in Ambi's words: no plan before the picture; pictures not tied to the line; broken bodies from code drawing or one-image warp; too much stacked text; agents forgetting taught rules. Sound was rejected on about nine days, a sixth cause. Two quotes may be agent-pasted.
- Code: 78,676 lines in 18 crates, 60 skills, 35 decisions, 17 design-system entries on disk.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec. Browser checks on 6 and 7 Dec at 1440, 390 and 430 px. Not re-run after v1.0.1.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built: the six-stop guide tour, the Guide & Tips switch, sign-in lockout.
- PR 54 (merged 17:14 EAT) and commit db2c64ab name a control plane. Not tested.
- The lead's player (story file in, video out), reported 10:40 on 09 Dec. Not tested.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified. Commit 9193620d names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show a failing check. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Transcripts in the last 10 minutes: 0. This is not proof that nothing runs.
- From messages only: the lead's spirit-body work ended at 19:54 on 09 Dec. TEHUTI's session stopped before its sound check. The worker's 27-agent fleet finished by 20:52.

## Money spent on services

Total: $39.8984 over 13,806 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 170 ok, 16 failed, $11.7224. Last ok 09 Dec 10:35 EAT.
- Inworld: 666 ok, 1 failed, $4.2499. Last ok 09 Dec 14:11 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.
- Google account balance: −CA$4.67, as the lead read it at 10:39 on 09 Dec. API voice and images stay blocked until it is above $0. No top-up on record.
- Juju's own $40 test line: $39.90 used (the ledger total).
- Worker and fleet spend: not on record.
- No spend rule from Ambi since "useless" (6 Dec). The lead's $0 rule is his own (10:37, 09 Dec).

## Broken, blocked or open

- Google balance below $0. API voice and images blocked.
- No voice in any real film. The 11:50 listening check has no result. TEHUTI's sound check on u001 and u004 stopped before a result.
- The worker's 3-hour deadline passed with no deliverable named.
- Spirit-body demo: tube arms and paddle hands, per the worker. Not fixed.
- Merged PRs 34 to 54 each list a FAILURE check. Not reconciled.
- Commit-title claims (db2c64ab and the commits before it): not tested.
- Skill test: 2 of 9 failing (11:42, 09 Dec). Not explained.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python or Rust: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflicts: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another.
- Colab notebook never run (0 cells). The "10x faster" claim is not measured.
- Silence-panic script repeats the same shock study 5 times (worker, 20:41, 09 Dec).
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

1. **What is due in 3 hours**: which upload, which channel, how long. Blocking. No answer on record.
2. **The worker's five questions**, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. **Spirit-body demo**: play the 8-second video and say whether the motion feels right (lead, 19:54, 09 Dec).
4. **Story Drama 2D**: direction on the season engine and the unfinished sound check.
5. **Google balance**: no top-up or spend decision on record.


















































# Sheet of 22:57 EAT, Wed 09 Dec 2026

## Changed since the last sheet

- As of 22:57 EAT, Wed 09 Dec 2026. Last sheet: 20:55 EAT, same day.
- Transcripts written in the last 10 minutes: 0 (was 23). Mac load 4, 3, 2 (was 3, 3, 5). The live agent page still did not answer.
- No new messages after the worker's 20:52 report. No new commits on main. The newest is fa8bad28, merged 17:14 EAT.
- Unchanged: pull requests (5 open, 40 merged, 9 closed), spend ($39.8984 over 13,806 calls), finish check (1 of 23), film runs (4 DONE, 4 FAILED, 24 HOLD), logged attempts (581 kept, 76 reverted, 52 inconclusive).
- No answer from Ambi is on record since the last sheet.

## What worked and what failed

**Worked** (judged by the agent that reports it; no second reader)
- TEHUTI (log 19:52): the season engine rolls 200 uploads from 100 stories, 0 faults, and caught 9 of 9 planted faults (agent's check). Two fresh workers built films from the skill alone. A grin fault and a frozen encoder were found and fixed. Films u001 and u004 were checked by eye (agent). The sound check was still running when the session stopped.
- Donor study (reported 08:46): three films, median shot 3.3 to 3.8 s, about 15 cuts a minute, 153 to 166 words a minute, mix about −25 LUFS, no narrator.
- Worker diagnosis (20:52): 27 readers, then 3 skeptics. The checking agents threw out three claims. Diagnosis only; nothing built.

**Failed or weak**
- Spirit-body demo: the lead reports a frame-by-frame wobble check passed. No test output is on record. TEHUTI's 19:52 log said that check had not run. The lead's later message wins, but still no output. The worker judged the demo at 20:44: arms are rigid tubes, hands are flat paddles, head is flat. The lead calls the look "vector", the clean style Ambi rejected. No commit, no paid calls (lead).
- Skill test: 7 of 9 pass (11:42). Two failures, not explained.
- The lead spent about $3.02 through the API without checking the Google balance. He calls it his error (10:39).

**Ambi's refusals and verdicts** (his sense, not softened)
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec, one-minute depiction: "is very weak".
- 6 Dec, screen clutter and sound: "too much on the screen at once" and "a mess".
- 6 Dec, agent spend: "useless".
- 8 Dec, reported second-hand (10:10), Juju Lite films: "such terrible slop".
- 9 Dec, reported by the worker, the teacup film: "worst video I've ever seen", and "none of this is the 4phy system".
- Undated, reported by the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. The facts do not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. The one DONE run named in the facts is strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix. Of the twelve newest runs, five stopped at Deal and package and three at Render and mix.
- The lead's 11:44 final renders are not in the run list. Not reconciled.
- Story Drama 2D: TEHUTI built a puppet studio, a 200-episode season engine and skill pages, from a request to reverse-engineer a reference channel into a skill-only design system. Donor ledgers pending. In progress.
- Worker's diagnosis, in Ambi's own words: no plan before the picture; pictures not tied to the line; broken bodies from code drawing or one-image warp; too much stacked text; agents forgetting taught rules. Sound was rejected on about nine days, a sixth cause. Two quotes may be agent-pasted.
- Code: 78,676 lines in 18 crates, 60 skills, 35 decisions, 17 design-system libraries on disk.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec. Browser checks on 6 and 7 Dec at 1440, 390 and 430 px. Not re-run after v1.0.1.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built: the six-stop guide tour, the Guide & Tips switch, sign-in lockout.
- PR 54 (merged 17:14 EAT) and commit db2c64ab name a control plane. Not tested.
- The lead's player (story file in, video out), reported 10:40. Not tested.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified. Commit 9193620d names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Transcripts in the last 10 minutes: 0. This is not proof that nothing runs.
- From messages only: the lead's spirit-body work ended at 19:54. TEHUTI's session stopped before its sound check. The worker's 27-agent fleet finished by 20:52.
- Ten Gemini workers: the 08:46 log says launched. Not confirmed on the live page. Plan-image probe: status unknown.

## Money spent on services

Total: $39.8984 over 13,806 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 170 ok, 16 failed, $11.7224. Last ok 09 Dec 10:35 EAT.
- Inworld: 666 ok, 1 failed, $4.2499. Last ok 09 Dec 14:11 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.
- Google account balance: −CA$4.67, as the lead read it at 10:39. API voice and images stay blocked until it is above $0. No top-up on record.
- Juju's own $40 test line: $39.90 (the ledger total).
- Worker and fleet spend: not on record.
- No spend rule from Ambi since "useless" (6 Dec). The lead's $0 rule is his own (10:37).

## Broken, blocked or open

- Google balance below $0. API voice and images blocked.
- No voice in any real film. The 11:50 listening check has no result. TEHUTI's sound check on u001 and u004 stopped before a result.
- The worker's 3-hour deadline, counted from 20:52 (about 23:52 EAT): no deliverable named.
- Spirit-body demo: tube arms and paddle hands, per the worker. Not fixed.
- Merged PRs 34 to 54 each list a FAILURE check. Not reconciled.
- Commit-title claims (db2c64ab and the commits before it): not tested.
- Skill test: 2 of 9 failing (11:42). Not explained.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python or Rust: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflicts: sentence limit 13.8 words in one rule and 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another.
- Colab notebook never run (0 cells). The "10x faster" claim is not measured.
- Silence-panic script repeats the same shock study 5 times (worker, 20:41).
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

1. **What is due in 3 hours**: which upload, which channel, how long. Blocking. No answer on record.
2. **The worker's five questions**, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. **Spirit-body demo**: play the 8-second video and say whether the motion feels right (lead, 19:54).
4. **Story Drama 2D**: direction on the season engine and the unfinished sound check.
5. **Google balance**: no top-up or spend decision on record.



















































# Sheet of 20:55 EAT, Wed 09 Dec 2026

## Changed since the last sheet

- As of 20:55 EAT, Wed 09 Dec 2026. Last sheet: 18:53 EAT, same day.
- Transcripts written in the last 10 minutes: 23 (was 0). Mac load 3, 3, 5 (was 4, 7, 8). The live agent page still did not answer.
- Unchanged: pull requests (5 open, 40 merged, 9 closed), spend ($39.8984), finish check (1 of 23), film run counts.
- Lead, 19:39 to 19:54: built an 8-second spirit-body test film from code. Lead reports it passed a frame-by-frame wobble check. TEHUTI's 19:52 log said that check had not run. The later message wins, but no test output is on record. No commit and no paid calls, per the lead.
- TEHUTI log, 19:52: Story Drama 2D puppet studio and skill pages built. Still in progress.
- Worker, 20:38 to 20:52: diagnosis of the film bottleneck, a five-question draft, and a 27-agent read of 347 of Ambi's critiques. The worker's answers to its own questions ("➡️ Yes") are recommendations. No answer from Ambi is on record.

## What worked and what failed

**Worked** (judged by the agent that reports it; no second reader)
- TEHUTI: season engine rolls 200 uploads from 100 stories, 0 faults, caught 9 of 9 planted faults (agent's check). Two fresh workers built films from the skill alone. A grin fault and a frozen encoder were found and fixed. Films u001 and u004 checked by eye (agent). The sound check was still running when the session stopped, and two background tasks were marked stopped.
- Donor study, reported 08:46: three films, median shot 3.3 to 3.8 s, about 15 cuts a minute, 153 to 166 words a minute, mix about −25 LUFS, no narrator.

**Failed or weak**
- Spirit-body demo, judged by the worker (20:44): arms are rigid tubes, hands are flat paddles, head is flat. The lead calls the look "vector", the clean style Ambi rejected.
- Skill test: 7 of 9 pass (11:42). Two failures, not explained.
- The lead spent about $3.02 through the API without checking the Google balance. He calls it his error (10:39).

**Ambi's refusals and verdicts** (his sense, not softened)
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec, one-minute depiction: "is very weak".
- 6 Dec, screen clutter and sound: "too much on the screen at once" and "a mess".
- 6 Dec, agent spend: "useless".
- 8 Dec, reported second-hand (10:10), Juju Lite films: "such terrible slop".
- 9 Dec, reported by the worker: the teacup film, "worst video I've ever seen", and "none of this is the 4phy system".
- Undated, reported by the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. The facts do not name the clause.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix. Of the twelve newest, five stopped at Deal and package and three at Render and mix.
- The one DONE run named in the facts: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- The lead's 11:44 final renders are not in the run list. Not reconciled.
- Story Drama 2D: TEHUTI built it from a request to reverse-engineer a reference channel into a skill-only design system. The 200-episode engine exists. Donor ledgers still pending.
- Worker diagnosis, 20:52: the causes Ambi named himself are no plan before the picture, pictures not tied to the line, broken bodies, too much stacked text, and agents forgetting taught rules. Sound was rejected on about nine days. Two quotes may be agent-pasted. Diagnosis only; nothing built. Three skeptics tried to refute it. Two claims were rejected.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive. Code: 78,676 lines in 18 crates, 60 skills, 35 decisions.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec. Browser QA on 6 and 7 Dec at 1440, 390 and 430 px. Not re-run after v1.0.1.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built: the six-stop guide tour, the Guide & Tips switch, sign-in lockout.
- PR 54 and db2c64ab name a control plane. No web test on record.
- The lead's player (story file in, video out) is reported at 10:40. Not tested.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified. Commit 9193620d names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Transcripts written in the last 10 minutes: 23.
- From messages only: the lead's spirit-body work ended at 19:54. TEHUTI's session stopped before its sound check. The worker's 27-agent fleet finished by 20:52.
- Ten Gemini workers: the 08:46 log says launched. Not confirmed on the live page.
- Plan-image probe: status unknown.

## Money spent on services

Total: $39.8984 over 13,806 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 170 ok, 16 failed, $11.7224. Last ok 09 Dec 10:35 EAT.
- Inworld: 666 ok, 1 failed, $4.2499. Last ok 09 Dec 14:11 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.
- Google account balance: −CA$4.67, as the lead reads Google's page (10:39). API voice and images stay blocked until it is above $0. No top-up on record.
- Juju's own $40 test line: $39.90.
- Worker and fleet spend: not on record.
- No spend rule from Ambi since "useless" (6 Dec). The lead's $0 rule is his own (10:37).

## Broken, blocked or open

- Google balance below $0. API voice and images blocked.
- No voice in any real film. The 11:50 listening check has no result. TEHUTI's sound check on u001 and u004 stopped before a result.
- No deliverable named for the 3-hour deadline the worker reports (20:52).
- Spirit-body demo: tube arms and paddle hands, per the worker. Not fixed.
- Merged PRs 34 to 54 each list a FAILURE check. Not reconciled.
- Commit-title claims (db2c64ab and the commits before it): not tested.
- Skill test: 2 of 9 failing (11:42). Not explained.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python or Rust: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflicts: sentence limit 13.8 words in one rule and 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another.
- Colab notebook: never run (0 cells). The "10x faster" claim is not measured.
- Silence-panic script repeats the Timothy Wilson shock study 5 times (worker, 20:41).
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

1. **What is due in 3 hours**: which upload, which channel, how long. Blocking. No answer on record.
2. **The worker's five drafted questions** have no answer from Ambi: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. **Spirit-body demo**: play the 8-second video and say whether the motion feels right (lead, 19:54).
4. **Story Drama 2D**: direction on the season engine and the unfinished sound check.
5. **Google balance**: no top-up or spend decision on record. Only Google can say whether images and voice bill from one credit (lead, 10:39).




















































# Sheet of 18:53 EAT, Wed 09 Dec 2026

## Changed since the last sheet

- This sheet: 18:53 EAT, Wed 09 Dec 2026. Last sheet: 16:52 EAT, same day.
- Pull requests: 5 open (29 to 33), 40 merged (was 39), 9 closed.
- New merge: PR 54, merged 17:14 EAT, titled "feat(juju-veve): decoupled Your-Program film engine + Relay-grade Juju Lite control plane". Its checks list FAILURE, SKIPPED and SUCCESS. Not tested.
- Main has two new commits: db2c64ab (17:08) and merge fa8bad28 (17:14). Titles only. Not tested.
- Finish check: 1 of 23 clauses true (was 2). The facts do not name the clause.
- Mac load now 4, 7, 8 (was 2, 2, 3).
- Ledger unchanged: $39.8984 over 13,806 calls.
- Film run counts unchanged. Zero transcripts written in the last 10 minutes. Live agent page still not answering.
- The lead's last message is still 11:50, about seven hours before this sheet. Nothing after it.
- Day log: none in this run. The 08:46 entry stays as recorded in the last sheet.

## What worked and what failed

**Worked** (judged by the lead; no second reader)
- Fixed frames installed and lined up; feet line identical (10:28).
- Living room redrawn in the figures' inked style (10:30).
- Plan-route images made with no API key, including a redraw from the lead's guide (10:44). One lead test.
- Scene reads right: pointing aims at the correct person (10:47).
- Grin on a shocked line fixed in the test film (11:39).
- Final films checked by eye: grin gone, nobody vanishes between speakers (11:50). The listening check was running at 11:50. No result on record.
- Donor study, reported by MUNGURA (08:46), three donor films: median shot 3.3 to 3.8 s, about 15 cuts a minute, 153 to 166 words a minute, mix about −25 LUFS, no narrator.
- Four film runs are DONE on disk. Only strip-japan is named in the facts: 60 s, 0.008751 US, 25 Nov 08:34. The last sheet called it the only DONE run. That is corrected.

**Failed or weak**
- API image and voice calls blocked by the Google balance. The lead spent about $3.02 through the API without checking the real balance first. He calls it his error (10:39).
- Skill test: 7 of 9 pass (11:42, lead). The lead says the 2 failures are a count in another design system's lane. Not explained.
- Every merged PR from 34 to 54 lists a FAILURE check. Not reconciled.

**Ambi's refusals and verdicts** (his sense, not softened)
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec 08:03, the one-minute depiction: "is very weak".
- 6 Dec 08:44, on screen clutter and sound effects: "too much on the screen at once" and "a mess".
- 6 Dec 21:42, agent spend: "useless".
- 8 Dec, reported second-hand (10:10), Juju Lite films: "such terrible slop".
- Undated, the lead reports (10:37): "Understood: no more image generation". Ambi's own words are not in the facts. The lead then made images through the plan route, a free path.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None newer than 25 Nov 11:25.
- Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix.
- Of the twelve newest runs, five stopped at Deal and package and three at Render and mix.
- The lead's 11:44 final renders are not in the run list. Not reconciled.
- The lead reports a player (story file in, video out) and a script-to-shots compiler (10:40). Not tested.
- The lead's plan (10:47): a free-route batch of seated poses, then a 200-episode engine. Neither is started in the facts.
- Commit titles only, not tested:
  - db2c64ab (17:08): decoupled film engine and control plane.
  - b794358d (16:01): v1.2 VEVE audit, live chat history, verbatim Seals 1.2.1 lock, Complete Video Taste Bible.
  - a5b7ffea: native 15 to 30 minute bot engine across 3 seals.
  - 466cf139: $0 primary-source scroll and book resolver, BiRefNet parallax.
  - 9515dba1: whisper-low music beds.
  - fecd0335: single-image depth warp locked to 0.0.
  - ab08ee85: low-thinking execution CLI.
- Story Drama 2D: the 08:46 day log entry says Ambi ordered it. Donor ledgers are pending.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Code: 78,676 lines in 18 crates, 60 skills, 35 decisions.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec.
- Browser QA ran 6 to 7 Dec at 1440, 390 and 430 px. Not re-run after v1.0.1.
- The approvals banner shows machinery counters at rest. A reviewer reports this breaks Ambi's rule of no scores on the surface.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.
- PR 54 and db2c64ab name a control plane. No web test is on record for them.
- No web or Mac surface for the lead's player is named in the facts.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0) names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not been tested since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Transcripts written in the last 10 minutes: 0.
- Ten Gemini workers: the 08:46 day log (MUNGURA) says launched via T3. Not confirmed on the live page.
- Plan-image probe was set to run in the background (lead, 10:40). Status unknown.
- Mac load 1, 5, 15 minutes: 4, 7, 8. The facts do not tie this load to any agent.

## Money spent on services

Total: $39.8984 over 13,806 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 170 ok, 16 failed, $11.7224. Last ok 09 Dec 10:35 EAT.
- Inworld: 666 ok, 1 failed, $4.2499. Last ok 09 Dec 14:11 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.
- Google account balance: −CA$4.67, as the lead reads Google's page (10:39). API voice and images stay blocked until it is above $0. No top-up on record.
- Juju's own $40 test line is at $39.90. The image runner checks it before each call and hit a limit (10:37). It is not the Google balance.
- The lead's earlier "$79.89 of $95 left" and "$0.11 per 10-minute part" were wrong (corrected 10:39). The $0.11 is an estimate, not a measurement.
- Workers' spend is not on record. No spend rule from Ambi since "useless" (6 Dec). The lead set his own $0 rule at 10:37.

## Broken, blocked or open

- Google balance below $0. API voice and images blocked (lead, 10:39).
- No voice in any real film on record. The 11:50 sound check has no result.
- Finish check: 1 of 23 clauses true.
- The 11:44 final renders are not in the run list.
- Plan-route images: one lead test, checked by no one else.
- Ten-worker launch: the day log says launched; no live confirmation.
- Merged PRs 34 to 54 each list a FAILURE check. Not reconciled.
- Commit-title claims listed above: not tested.
- Skill test: 2 of 9 failing (11:42). Not explained.
- Design bakeoff iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python juju-lite or Rust juju-serve: not decided.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflicts: sentence limit 13.8 words in one rule and 18.0 in code. Reading level "Grade-6" in one file and "10-year-old" in another.
- Map spec not rendered. Juju Bench: six files designed, not started.
- Mac load rising: 4, 7, 8.

## Waiting on Ambi

- No top-up request or spend decision on record since the Google balance went negative. Only the Google account can say whether images and voice bill from one credit (lead, 10:39).
- No spend rule from Ambi since "useless" (6 Dec). The lead's $0 rule is his own.
- Story Drama 2D: the 08:46 day log says Ambi ordered it. No direction on record since.





















































# Sheet of 16:52 EAT, Wed 09 Dec 2026

## Changed since the last sheet

- This sheet: 16:52 EAT, Wed 09 Dec 2026. Last sheet: 14:51 EAT, same day.
- Pull requests: 5 open (29 to 33), 39 merged (was 38), 9 closed. New merge: PR 53, merged 16:05 EAT, titled "v1.2 JUJU VEVE audit, live chat history, verbatim Seals 1.2.1 lock & Complete Video Taste Bible". Its checks list FAILURE, SKIPPED and SUCCESS.
- Main has three new commits: b794358d (16:01), dfed8da0 (16:05, docs only), and merge a84393c1 (16:05). Titles only. Not tested.
- Finish check: 2 of 23 clauses true (was 1). The facts do not name the clause.
- Mac load now 2, 2, 3 (was 3, 3, 4).
- Ledger unchanged: $39.8984 over 13,806 calls.
- The day log shows no entries in this run. The 08:46 entry from the last sheet stays as recorded there.
- The lead's last message is still 11:50. Nothing after it.
- Unchanged: film run counts, zero transcripts in the last 10 minutes, live agent page not answering.

## What worked and what failed

**Worked** (judged by the lead; no second reader)
- Fixed frames installed and lined up; feet line identical (10:28).
- Living room redrawn in the figures' inked style (10:30).
- Plan-route images made with no API key, including a redraw from the lead's guide (10:44). One lead test.
- Scene reads right: pointing aims at the correct person (10:47).
- Test film: grin on a shocked line fixed (11:39). Final films checked by eye: grin gone, nobody vanishes between speakers (11:50). The listening check was running at 11:50. No result on record.
- Donor study, reported by MUNGURA (08:46), three donor films: median shot 3.3 to 3.8 s, about 15 cuts a minute, 153 to 166 words a minute, mix about −25 LUFS, no narrator.
- The only DONE film run: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.

**Failed or weak**
- API image and voice calls blocked by the Google balance. The lead spent about $3.02 through the API without checking the real balance first. He calls it his error (10:39).
- Skill test: 7 of 9 pass (11:42, lead). The lead says the 2 failures are a count in another design system's lane. Not explained.
- Every merged PR from 34 to 53 lists a FAILURE check. Not reconciled.

**Ambi's refusals and verdicts** (his sense, not softened)
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec 08:03, the one-minute depiction: "is very weak".
- 6 Dec 08:44, on screen clutter and sound effects: "too much on the screen at once" and "a mess".
- 6 Dec 21:42, agent spend: "useless".
- 8 Dec, reported second-hand (10:10), Juju Lite films: "such terrible slop".
- Undated, the lead (10:37): "Understood: no more image generation". Ambi's own words are not in the facts. The lead then made images through the plan route, a free path.

## App engine and films

- Finish check: 2 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None newer than 25 Nov 11:25.
- Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix.
- Of the twelve newest runs, five stopped at Deal and package and three at Render and mix.
- The lead's 11:44 final renders are not in the run list. Not reconciled.
- The lead reports a player (story file in, video out) and a script-to-shots compiler (10:40). Not tested.
- The lead's plan (10:47): a free-route batch of seated poses, then a 200-episode engine. Neither is started in the facts.
- Commit titles only, not tested:
  - b794358d: v1.2 VEVE audit, Complete Video Taste Bible, verbatim Seals lock.
  - a5b7ffea: native 15 to 30 minute bot engine across 3 seals.
  - 466cf139: $0 primary-source scroll and book resolver, BiRefNet parallax.
  - 9515dba1: whisper-low music beds.
  - fecd0335: single-image depth warp locked to 0.0.
  - ab08ee85: low-thinking execution CLI.
  - 8f9f8141, 779f584b, c6f2639e, 4189902f: named in the last sheet; not in the current listing.
- Story Drama 2D: the 08:46 day log entry says Ambi ordered it. Donor ledgers are pending.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Code: 78,676 lines in 18 crates, 60 skills, 35 decisions.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec.
- Browser QA ran 6 to 7 Dec at 1440, 390 and 430 px. Not re-run after v1.0.1.
- The approvals banner shows machinery counters at rest. A reviewer reports this breaks Ambi's rule of no scores on the surface.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.
- No web or Mac surface for the lead's player is named in the facts.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0) names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not been tested since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Transcripts written in the last 10 minutes: 0. The lead's last message is 11:50, five hours before this sheet. Not reconciled.
- Ten Gemini workers: the 08:46 day log (MUNGURA) says launched via T3. Not confirmed on the live page.
- Plan-image probe was set to run in the background (lead, 10:40). Status unknown.

## Money spent on services

Total: $39.8984 over 13,806 calls.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 170 ok, 16 failed, $11.7224. Last ok 09 Dec 10:35 EAT.
- Inworld: 666 ok, 1 failed, $4.2499. Last ok 09 Dec 14:11 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.
- Google account balance: −CA$4.67, as the lead reads Google's page (10:39). API voice and images stay blocked until it is above $0. No top-up on record.
- Juju's own $40 test line is at $39.90. The image runner checks it before each call and hit a limit (10:37). It is not the Google balance.
- The lead's earlier "$79.89 of $95 left" and "$0.11 per 10-minute part" were wrong (corrected 10:39). The $0.11 is an estimate, not a measurement.
- Workers' spend is not on record. No spend rule from Ambi since "useless" (6 Dec). The lead set his own $0 rule at 10:37.

## Broken, blocked or open

- Google balance below $0. API voice and images blocked (lead, 10:39).
- No voice in any real film on record. The 11:50 sound check does not say whether it has voice.
- Plan-route images: one lead test, checked by no one else.
- Ten-worker launch: the day log says launched; no live confirmation.
- Merged PRs 34 to 53 each list a FAILURE check. Not reconciled.
- Commit-title claims listed above: not tested.
- Skill test: 2 of 9 failing (11:42). Not explained.
- Design bakeoff iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python juju-lite or Rust juju-serve: not decided.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflicts: sentence limit 13.8 words in one rule and 18.0 in code. Reading level "Grade-6" in one file and "10-year-old" in another.
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

- No top-up request or spend decision on record since the Google balance went negative. Only the Google account can say whether images and voice bill from one credit (lead, 10:39).
- No spend rule from Ambi since "useless" (6 Dec). The lead's $0 rule is his own.
- Story Drama 2D: the 08:46 day log says Ambi ordered it. No direction on record since.






















































# Sheet of 14:51 EAT, Wed 09 Dec 2026

## Changed since the last sheet

- This sheet: 14:51 EAT, Wed 09 Dec 2026. Last sheet: 12:50 EAT, same day.
- Main has one new commit: ab08ee85 (14:50), "feat(juju-low): add Low-Thinking Execution OS CLI, zero-@ Channel Manager routing, and 4-harness skill sync". Title only. Not tested.
- The other ten main commits from the last sheet are unchanged.
- Commits f98baad8, fcd8c4b7 and cc5b508f, named in the last sheet, are still not in the listing. Not reconciled.
- Pull requests: unchanged. 5 open (29 to 33), 38 merged, 9 closed. Every merged PR from 34 to 52 still lists a FAILURE check.
- Ledger: $39.8984 over 13,806 calls (was $39.8758 over 13,795). The rise is Inworld: 11 more calls, last ok 09 Dec 14:11 EAT.
- Mac load now 3, 3, 4 (was 3, 5, 5).
- The lead's last message is still 11:50. No later message. Not reconciled with the 14:51 listing.
- New day-log entry (08:46, agent MUNGURA): Story Drama 2D, a second design system. It reports 10 Gemini workers launched via T3, one evidence ledger each. This is the launch claim the last sheet listed as unconfirmed. Ledgers are still pending per the entry.
- Unchanged: film run counts, finish check (1 of 23), zero transcripts in the last 10 minutes, live agent page (no answer).

## What worked and what failed

**Worked** (judged by the lead; no second reader)
- Fixed frames installed and lined up, feet line identical (10:28).
- Living room redrawn in the figures' inked style (10:30).
- Plan-route images made with no API key, including a redraw from the lead's guide (10:44). One lead test.
- Scene reads right: pointing aims at the correct person, mouth steps while eyes hold (10:47).
- Test film: grin on a shocked line fixed (11:39). Final films checked by eye: grin gone, nobody vanishes between speakers (11:50). The listening check on the sound track was running at 11:50. No result on record.
- Donor study (08:46, MUNGURA, three donor films): median shot 3.3 to 3.8 s, about 15 cuts a minute, 153 to 166 words a minute, mix about −25 LUFS, no narrator.
- The only DONE film run on disk: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.

**Failed or weak**
- API image and voice calls blocked by the Google balance. The lead spent about $3.02 through the API without checking the real balance first. He calls it his error (10:39).
- Skill test: 7 of 9 pass (11:42, lead). The 2 failures are a count in another design system's lane, per the lead. Not explained.
- Every merged PR from 34 to 52 lists a FAILURE check. Not reconciled.

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov: code-drawn storyboard frames: "garbage".
- 24 Nov: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov: McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov: sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 6 Dec 21:42: agent spend "useless".
- 8 Dec (reported second-hand, 10:10): the Juju Lite films are "such terrible slop".
- Undated: the lead writes "Understood: no more image generation" (10:37). Ambi's own words are not in the facts. The lead then made images through the plan route, a free path.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None newer than 25 Nov 11:25.
- Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix.
- Of the twelve newest runs, five stopped at Deal and package and three at Render and mix.
- The lead's 11:44 final renders are not in the run list. Not reconciled.
- Lead reports a player (story file in, video out) and a script-to-shots compiler (10:40). Not tested.
- Lead's plan (10:47): a free-route batch of seated poses, then a 200-episode engine. Neither is started in the facts.
- Commit titles only, not tested: 8f9f8141 claims a real 2D engine with an SVG editor and a no-API-key lock. 779f584b claims the Rust 4phy engine as the primary Seal system. c6f2639e claims a taste canvas and a paused gallery. ab08ee85 claims a low-thinking execution CLI.
- Story Drama 2D: the day log says Ambi ordered it. Donor ledgers are pending. The lead's inked-figure set is not linked to it in the facts.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Code: 60 skills, 35 decisions.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec.
- Browser QA ran 6 to 7 Dec at 1440, 390 and 430 px. Not re-run after v1.0.1.
- The approvals banner shows machinery counters at rest. A reviewer reports this breaks Ambi's rule of no scores on the surface.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.
- No web or Mac surface for the lead's player is named in the facts.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0) names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not been tested since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Transcripts written in the last 10 minutes: 0. The lead's last message is 11:50. Not reconciled.
- Ten Gemini workers: the 08:46 day log (MUNGURA) says they were launched via T3. Not confirmed on the live page.
- Plan-image probe was set to run in the background (lead, 10:40). Status unknown.

## Money spent on services

Total: $39.8984 over 13,806 calls.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 170 ok, 16 failed, $11.7224. Last ok 09 Dec 10:35 EAT.
- Inworld: 666 ok, 1 failed, $4.2499. Last ok 09 Dec 14:11 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.
- Google account balance: −CA$4.67, paused, as the lead reads Google's page (10:39). API voice and images stay blocked until it is above $0. No top-up on record.
- Juju's own $40 test line is at $39.90. The image runner checks it before each call and hit a limit (10:37). It is not the Google balance.
- The lead's earlier "$79.89 of $95 left" and "$0.11 per 10-minute part" were wrong (corrected 10:39). The $0.11 is an estimate, not a measurement.
- Workers' spend is not on record. No spend rule from Ambi since "useless" (6 Dec). The lead set his own $0 rule at 10:37.

## Broken, blocked or open

- Google balance below $0. API voice and images blocked (lead, 10:39). No top-up on record.
- No voice in any real film on record. The lead's 10:39 test scene uses on-screen lines. The 11:50 sound check does not say whether it has voice.
- Plan-route images: one lead test, checked by no one else.
- Ten-worker launch: the day log says launched. No live confirmation.
- Merged PRs 34 to 52 each list a FAILURE check. Not reconciled.
- Engine and audio claims in commit titles (bot engine, primary-source scroll resolver, music beds, Seal engine, low-thinking CLI). Not tested.
- Skill test: 2 of 9 failing (11:42). Not yet explained.
- Design bakeoff iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python juju-lite or Rust juju-serve: not decided.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflicts across documents: sentence limit 13.8 words in one rule and 18.0 in code. Reading level "Grade-6" in one file and "10-year-old" in another.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

- No top-up request or spend decision on record since the Google balance went negative. Only the Google account can say whether images and voice bill from one credit (lead, 10:39).
- No spend rule from Ambi since "useless" (6 Dec). The lead's $0 rule is his own.
- Story Drama 2D: the day log says Ambi ordered it. No direction on record since.























































# Sheet of 12:50 EAT, Wed 09 Dec 2026

## Changed since the last sheet

- This sheet: 12:50 EAT, Wed 09 Dec 2026. Last sheet: 10:48 EAT, same day.
- Main has ten new commits, listed newest first: d573343a (12:44, merge of PR 51), a5b7ffea (12:39), 466cf139 (12:37), 9515dba1 (12:32), fecd0335 (12:27), f6b1c36a (12:19, merge of PR 50), a343e790 (12:18, docs), 779f584b (12:02), c6f2639e (12:10), 8f9f8141 (11:39, merge of PR 49). Only titles are known. Not tested.
- The three commits named in the last sheet (f98baad8, fcd8c4b7, cc5b508f) are not in the current listing. Not reconciled.
- Pull requests: 5 open (29 to 33), 38 merged (was 34), 9 closed. New merges: 49, 50, 51, 52. Each lists a FAILURE check. PR 52 has no title.
- Rust: 78,676 lines in 18 crates (was 78,412).
- Ledger unchanged: $39.8758 over 13,795 calls. Last Google call 10:35.
- Mac load now 3, 5, 5 (was 4, 7, 8).
- Lead reports (11:39 to 11:50): a face fault in the test film fixed; the app's skill test at 7 of 9, with the 2 failures in the other design system's lane; final renders running; final films checked by eye, grin gone, nobody vanishing between speakers; a listening check of the sound track running. No second reader.
- Unchanged: film run counts, finish check (1 of 23), transcripts in the last 10 minutes (0), live agent page (no answer).

## What worked and what failed

**Worked** (judged by the lead; no second reader)
- Fixed frames installed and lined up, feet line identical (10:28).
- Living room redrawn in the figures' inked style (10:30).
- Plan-route images made with no API key, including a redraw from the lead's guide (10:44). One lead test.
- Scene reads right: pointing aims at the correct person, mouth steps while eyes hold (10:47).
- Test film: grin on a shocked line fixed (11:39, 11:50).
- Donor study (08:46): median shot 3.3 to 3.8 s, about 15 cuts a minute, 153 to 166 words a minute, mix about −25 LUFS, no narrator.
- The only DONE film run on disk: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.

**Failed or weak**
- API image and voice calls blocked by the Google balance. The lead spent about $3.02 through the API without checking the real balance first, and calls it his error (10:39).
- Skill test: 2 of 9 failing (11:42).
- Every merged PR from 34 to 52 lists a FAILURE check. Not reconciled.

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov: code-drawn storyboard frames: "garbage".
- 24 Nov: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov: McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov: sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 6 Dec 21:42: agent spend "useless".
- 8 Dec (reported second-hand, 10:10): the Juju Lite films are "such terrible slop".
- Undated: the lead writes "Understood: no more image generation" (10:37). Ambi's own words are not in the facts. The lead then made images through the plan route, a free path.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None newer than 25 Nov 11:25.
- Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix.
- Of the twelve newest runs, five stopped at Deal and package and three at Render and mix.
- The lead's 11:44 final renders are not in the run list. Not reconciled.
- Lead reports a player (story file in, video out) and a script-to-shots compiler (10:40). Not tested.
- Lead's plan (10:47): a free-route batch of seated poses, then a 200-episode engine. Neither is started in the facts.
- Design-system commits: 8f9f8141 claims a real 2D engine with an SVG editor and a no-API-key lock. 779f584b claims the Rust 4phy engine as the primary Seal system. c6f2639e claims a taste canvas and a paused gallery. All titles only, not tested.
- Story Drama 2D (second design system, ordered by Ambi at 08:46): donor ledgers are not in the facts. The lead's inked-figure set is not linked to it in the facts.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Code: 60 skills, 35 decisions.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec.
- Browser QA ran 6 to 7 Dec at 1440, 390 and 430 px. Not re-run after v1.0.1.
- The approvals banner shows machinery counters at rest. A reviewer reports this breaks Ambi's rule of no scores on the surface.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.
- No web or Mac surface for the lead's player is named in the facts.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0) names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not been tested since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer at 12:50. Running agents are unknown.
- Transcripts written in the last 10 minutes: 0. The lead's last message is 11:50. Not reconciled.
- The plan-image probe was set to run in the background (10:40).
- Ten Neon workers were reported launched (lead 08:45; donor-study worker 08:46). The WORKERS section is empty. Not confirmed.

## Money spent on services

Total: $39.8758 over 13,795 calls. Unchanged since 10:48.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 170 ok, 16 failed, $11.7224. Last ok 09 Dec 10:35 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.
- Google account balance: −CA$4.67, paused, as the lead reads Google's page (10:39). API voice and images stay blocked until it is above $0.
- The lead's earlier "$79.89 of $95 left" and "$0.11 per 10-minute part" were wrong (corrected 10:39). The $0.11 is an estimate, not a measurement.
- Juju's own $40 test line is at $39.88. The image runner checks it before each call and hit a limit (10:37). It is not the Google balance.
- The workers' spend is not on record. No spend rule from Ambi since "useless" (6 Dec). The lead set its own $0 rule at 10:37.

## Broken, blocked or open

- Google balance below $0. API voice and images blocked (lead, 10:39). No top-up on record.
- No voice in any real film on record. The lead's 10:39 test scene uses on-screen lines. The 11:50 sound check does not say whether it has voice.
- Plan-route images: one lead test, checked by no one else.
- Ten-worker launch unconfirmed.
- Merged PRs 34 to 52 each list a FAILURE check. Not reconciled.
- Engine and audio claims in the ten new commit titles (bot engine, primary-source scroll resolver, music beds, Seal engine). Not tested.
- Skill test: 2 of 9 failing (11:42). Not yet explained.
- Design bakeoff iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python juju-lite or Rust juju-serve: not decided.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflicts across documents: sentence limit 13.8 words in one rule and 18.0 in code. Reading level "Grade-6" in one file and "10-year-old" in another.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

- No top-up request or spend decision on record since the Google balance went negative. Only the Google account can say whether images and voice bill from one credit (lead, 10:39).
- No spend rule from Ambi since "useless" (6 Dec). The lead's $0 rule is his own.
- Questions from 8 Dec are older than 18 hours and not repeated, so they are dropped.
























































# Sheet of 10:48 EAT, Wed 09 Dec 2026

## Changed since the last sheet

- This sheet: 10:48 EAT, Wed 09 Dec 2026. Last sheet: 08:47 EAT, Wed 09 Dec 2026.
- Three commits reached main since the last sheet: f98baad8 (09 Dec 09:01), fcd8c4b7 (09:28) and cc5b508f (09:55). Newest is now cc5b508f (was bc94d6b2, 08 Dec 20:06). Only their titles are known: "10x pure-Rust 4phy engine", "NB3 v3 engine", "preserve Seal light-shock grounds". Not tested.
- Pull request counts did not move (5 open, 34 merged, 9 closed), so none of the three came through a pull request.
- Rust code: 78,412 lines in 18 crates (was 71,832). Growth is 6,580 lines. Size per commit is not in the facts.
- Ledger: $39.8758 over 13,795 calls (was $36.8558 over 13,745). The rise is 50 Google calls and $3.02, matching the lead's image run.
- Correction: the lead's 10:37 voice figures ("$79.89 of $95 left", voice about $0.11 per 10-minute part) were wrong. At 10:39 the lead says the $79.89 came from Juju's own bookkeeping file. Google's page shows −CA$4.67, and API voice and images are blocked until the balance is above $0. The $0.11 figure is an estimate, not a measurement.
- The lead reports (10:39) that all API calls are stopped. The ledger's last Google call is 10:35.
- The lead reports (10:44) images made through the Gemini worker inside T3 with no API key. Only the lead has looked at them.
- Unchanged: film run counts, finish check, Mac load, design-system libraries on disk, transcripts in the last 10 minutes (0), and the live agent page (no answer).

## What worked and what failed

**Worked** (judged by the lead; no second reader)
- Fixed frames installed and lined up, feet line identical (10:28).
- Living room redrawn in the figures' inked style. Kitchen, bedroom, street and shop to follow (10:30).
- Plan-route images made with no API key, including a redraw from the lead's guide (10:44).
- Scene reads correctly: pointing aims at the right person, no crossed arms, mouth steps while eyes hold (10:47).
- Donor study (MUNGURA, 08:46): median shot 3.3 to 3.8 s, about 15 cuts a minute, 153 to 166 words a minute, mix about −25 LUFS, no narrator.

**Failed or weak**
- API image and voice calls are blocked by the Google balance. The lead spent about $3.02 through the API without checking the real balance first and calls it his error (10:39).
- Every merged PR from 34 to 48 lists a FAILURE check. PRs 47 and 48 were merged with that FAILURE listed. Not reconciled.

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov: code-drawn storyboard frames: "garbage".
- 24 Nov: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov: McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov: sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 6 Dec 21:42: agent spend "useless".
- 8 Dec (reported by TEHUTI, 10:10): the Juju Lite films are "such terrible slop".
- Undated: the lead writes "Understood: no more image generation" (10:37). Ambi's own words are not in the facts. The lead then made images through the plan route, a free path.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. The only DONE run is strip-japan: 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix.
- Of the twelve newest runs listed, five stopped at Deal and package and three at Render and mix.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Code: 78,412 lines in 18 crates, 60 skills, 35 decisions.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- The lead reports building a player (story file in, video out) and a script-to-shots compiler (10:40). Not tested. Next, per the lead: a free-route batch of seated poses, then a 200-episode engine (10:47). Neither is started in the facts.
- Story Drama 2D (second design system): donor ledgers are not in the facts. Planned: a skill, a taste canvas, gold stills, and a message to the seals thread. New files only (MUNGURA). The lead's inked-figure set is not linked to this in the facts.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec.
- Juju Lite browser QA ran at 1440 px and at 390 and 430 px (6 to 7 Dec). Not re-run after v1.0.1.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.
- No web or Mac surface for the lead's player is named in the facts.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0) names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not been tested since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- The lead wrote at 10:28, 10:30, 10:37, 10:39, 10:40, 10:44 and 10:47, so it was active at 10:47. Transcripts written in the last 10 minutes: 0. Not reconciled.
- The plan-image probe was set to run in the background (10:40).
- Ten Neon Low workers were reported launched (lead 08:45, MUNGURA 08:46). The WORKERS section is empty. Not confirmed.

## Money spent on services

Total: $39.8758 over 13,795 calls.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT. Unchanged.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT. Unchanged.
- Google: 170 ok, 16 failed, $11.7224. Last ok 09 Dec 10:35 EAT. Up 50 calls and $3.02 since 08:47.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT. Unchanged.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT. Unchanged.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.
- Google account balance: −CA$4.67, paused, as the lead reads Google's page (10:39). The lead says all API calls are stopped.
- Juju's own $40 test line is at $39.88. The lead says the image runner checks it before every call and that it hit a limit (10:37). It is not the Google balance.
- The spend of the ten workers is not on record. No spending rule from Ambi since his "useless" (6 Dec). The lead set its own $0 rule at 10:37.

## Broken, blocked or open

- Google balance below $0. API voice and API images are blocked (lead, 10:39). No top-up is on record.
- No voice in any real film. The lead's test scene will use on-screen lines and no voice (10:39).
- Plan-route images: one lead test. Not checked by anyone else.
- Ten-worker launch unconfirmed: WORKERS is empty, and no transcripts were written in the last 10 minutes.
- Merged PRs 34 to 48 each list a FAILURE check. Not reconciled.
- Three new commits on main, 6,580 lines of growth, no pull request. Engine claims in titles are not tested.
- Design bakeoff iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python juju-lite or Rust juju-serve: not decided.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflicts across documents: sentence limit 13.8 words in one rule and 18.0 in code. Reading level "Grade-6" in one file and "10-year-old" in another.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

- The lead cannot see whether Google bills images and voice from one credit (10:39). Only the Google account can answer that.
- No request to fund the Google balance is on record, and no spend decision is on record since the balance went negative.
- Ambi's order for the second design system (MUNGURA, 08:46) is a decision on record, not a question.
- Questions from 8 Dec are older than 18 hours and not repeated, so they are dropped.

























































# Sheet of 08:47 EAT, Wed 09 Dec 2026

## Changed since the last sheet

- This sheet: 08:47 EAT, Wed 09 Dec 2026. Last sheet: 06:46 EAT, Wed 09 Dec 2026.
- Mac load (1, 5, 15 min) is now 4, 7, 8 (was 6, 3, 2).
- Rust code: 71,832 lines in 18 crates (was 71,557). The newest commit on main did not move, so the source of the 275 new lines is not named.
- The lead reports (08:40 to 08:45) that three donor films were decoded (178, 125 and 123 shots) and that ten "Neon Low" workers were launched, one evidence ledger each, for a second design system. MUNGURA's day log (08:46) says the same and names T3. The WORKERS section is empty, so the workers are not confirmed.
- MUNGURA reports that Ambi ordered this second design system from a donor channel. The first one is the science-guy design system.
- Unchanged: newest commit on main is bc94d6b2 (08 Dec 20:06 EAT). Pull requests: 5 open, 34 merged, 9 closed. Ledger: $36.8558 over 13,745 calls. Film runs: 4 DONE, 4 FAILED, 24 HOLD. Finish check: 1 of 23 clauses true. Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- Merged PRs 34 to 48 are on main, titled v1.0.0 to v1.2.1. No PR title names v1.0.5 or v1.1.x. Commit titles on main name v1.1.1 to v1.2.1.
- The lead reports the decode of all three donor films finished (08:44).
- MUNGURA measured the donor (day log, 08:46): median shot 3.3 to 3.8 s, about 15 cuts a minute, 153 to 166 words a minute, mix about -25 LUFS, no narrator. The channel has 36.5K subscribers. Its first video is dated 3 Dec 2026, with 1.56M, 568K and 382K views on its top three.

**Failed or weak**
- Every merged PR from 34 to 48 lists a FAILURE check. PRs 47 and 48 were merged with that FAILURE listed. Which check failed is not named. Not reconciled.

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov (earlier pages): code-drawn storyboard frames: "garbage".
- 24 Nov: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov: sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 6 Dec 21:42: agent spend "useless".
- 8 Dec (reported by TEHUTI, 10:10): the Juju Lite films are "such terrible slop".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. The only DONE run is strip-japan: 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix.
- Of the twelve newest runs listed, five stopped at Deal and package and three at Render and mix.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Code: 71,832 lines in 18 crates, 60 skills, 35 decisions.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Second design system (Story Drama 2D, a reverse of a three-film body-swap serial): donor ledgers pending. Planned next: a skill, a taste canvas, gold stills, and a message to the seals thread. New files only, per MUNGURA.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec.
- Juju Lite runs in a browser. Last QA was at 1440 px and at 390 and 430 px (6 to 7 Dec). Not re-run after v1.0.1.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0) names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not been tested since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- The lead (08:45) and MUNGURA's day log (08:46) report ten Neon Low workers out. The WORKERS section is empty.
- The lead is studying the motion strips and scripts, and preparing the skill, the voice cast and the Nano Banana gold stills.
- Agent transcripts written in the last 10 minutes: 0. That does not fit ten workers running. Not reconciled.

## Money spent on services

Total: $36.8558 over 13,745 calls. The ledger has not moved since 10:35 on 8 Dec.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

The spend of the ten workers is not on record. No balance or spending cap is in the facts. No spending rule is on record since Ambi's "useless" (6 Dec).

## Broken, blocked or open

- The ten-worker launch is unconfirmed: WORKERS is empty and no transcripts were written.
- Merged PRs 34 to 48 each list a FAILURE check. Not reconciled.
- Code grew by 275 lines while main did not move. Not reconciled.
- Design bakeoff iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work is on record.
- Two servers, Python juju-lite or Rust juju-serve: not decided.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflicts across documents: sentence limit 13.8 words in one rule and 18.0 in code. Reading level "Grade-6" in one file and "10-year-old" in another.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

- No new question for Ambi is on record. His order for the second design system is a decision, not a question.
- Questions from 8 Dec (the pilot verdict, the 15-minute film rebuild, Inworld against Google voice, the Gemini thread) are older than 18 hours and not repeated, so they are dropped.


























































# Sheet of 06:46 EAT, Wed 09 Dec 2026

## Changed since the last sheet

- This sheet: 06:46 EAT, Wed 09 Dec 2026. Last sheet: 04:45 EAT, Wed 09 Dec 2026.
- Mac load (1, 5, 15 min) is now 6, 3, 2 (was 2, 1, 2). This is the only fact that moved.
- Unchanged: newest commit on main is bc94d6b2 (08 Dec 20:06 EAT). Pull requests: 5 open, 34 merged, 9 closed. Ledger: $36.8558 over 13,745 calls. Film runs: 4 DONE, 4 FAILED, 24 HOLD. Finish check: 1 of 23 clauses true. Agent transcripts written in the last 10 minutes: 0.
- No messages, workers or day-log entries on record.
- The live agent page did not answer. Running agents are unknown.
- Design bakeoff iteration 1: no result on record.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- PRs 42 to 46 merged. Their titles name v1.0.0 to v1.0.4. Commit titles on main name v1.1.1 to v1.2.1. The v1.0.5 named in earlier sheets is not in the PR list.
- Line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- 60-second pilot (MUNGURA, 11:01 on 8 Dec): receipt reports all gates passed, 8 of 8 shots reviewed, 0 missing pictures, 0 unplanned freezes, 100% word match. These are gate results only. MUNGURA's eye disagrees on one shot.
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov: code-drawn storyboard frames: "garbage".
- 24 Nov: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 6 Dec 21:42: agent spend "useless".
- 8 Dec (reported by TEHUTI, 10:10): the Juju Lite films are "such terrible slop".

**Failed or weak**
- Three-seat taste vote: close to a coin flip (lead: 17 of 22 win or tie). It cannot hear a robotic but clean voice.
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.
- Swahili coast film, 69 s (lead): same stock beach photo twice; labels "Kilometers Of / Merchant"; a meaningless icon; a route that does not match its line. Its maps are the best part (lead).
- Design bakeoff: 0 of 3 (ended 12:04) and 0 of 2 (ended 12:08). The model lane returned empty replies (MUNGURA, 12:18).
- Regression: scores rise then fall. Root cause not confirmed.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- `juju make` run record: 4 DONE, 4 FAILED, 24 HOLD. The only DONE run is strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix).
- The 15-minute film and the 60-second pilot are not in the `juju make` run record.
- Shot step: the compiler header says "Zero LLM calls", and the pipeline default is off (MUNGURA, code read, 10:09). The pilot used a live model as director (MUNGURA, 11:01). The 15-minute film has not been rebuilt.
- 15-minute film "Why Pure Silence…" (Juju Lite, 15 m 26 s), audited by MUNGURA; TEHUTI agrees: 24 of 199 shots show a "missing picture" marker and only 7 have a real picture. The picture rule gives a warning only, so the film passed. 78 of 199 beats are 3-box diagrams split at commas. Lines with no number get fake "Stage I / II / Peak" bars. Headlines are the first 7 words of a sentence. Chapters 1, 3, 5 and 6 each open at the same kitchen table. Quality checks cover loudness, black frames and word match, not picture. The auditors did not listen to the voices.
- Motion check on the 15-minute film: FAIL (lead, 10:11). 37% of its time shows no motion outside a planned hold. Not re-run. The film shipped as QC-passed without this check.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). The facts do not say whether the 15-minute film came from them.
- Render speed: 4.4 seconds per film second (lead's `juju make`). Not measured against the research document's 1.32 times real time at 720p. Any stage edit re-renders the whole film.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Picture-to-word match: 23 of 60 on the last film. No fix confirmed in any render.
- Code: 71,557 lines in 18 crates. 60 skills. 35 decisions.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run since 5 Dec.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text. The roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0) names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not been tested since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- No messages, workers or day-log entries on record.
- Last logs: MUNGURA 11:01 and 12:18; TEHUTI 10:10. The 12:18 log reports the iteration 1 bakeoff still running and four `claude -p` workers running at that time. Nothing later is on record.
- Commits 211b9f67 (20:05) and bc94d6b2 (20:06) are on main. The facts do not name their authors.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

The ledger has not moved since 10:35 on 8 Dec. The spend of the 11:01 pilot and the 12:04 to 12:18 bakeoff is not on record. No balance or spending cap is in the facts. No spending rule is on record since Ambi's "useless".

## Broken, blocked or open

- Checks: merged PRs 34 to 48 each show a FAILURE check (which one is unknown). PRs 47 and 48 were merged with that FAILURE listed. Not reconciled.
- Merges on main name branches not in the PR list. Not reconciled.
- Design bakeoff: no design system has produced a shot. The model lane returned empty replies, mostly on shot s04. A retry or fallback lane is needed.
- Stick figure: shot s05 in the pilot breaks the no-stick-figure rule. No fix recorded.
- Shot step fix (lead, 10:11; MUNGURA, 11:01): a model plans each shot; a missing picture stops the render; the props list leaves the script prompt; a movement check must pass. The pilot passed its movement and missing-picture gates. The props change is not confirmed.
- Movement: the 15-minute film fails its motion check (37%, lead).
- Taste: the script's hold caps (4.2 s and 16 s) conflict with the reference script's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal. No lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). The cause of the single plate in the Vajra bell scene is inferred.
- Style conflicts across documents: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban two fonts and lock Switzer. Identity files use the banned fonts.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.
- Security: no review of the 6 Dec hardening work is on record.
- Design-system libraries on disk: 17 folders (brand, fonts, house, kits, looks, proof, proto, and work folders).

## Waiting on Ambi

- A human eye verdict on the 60-second pilot, especially shot s05 at 33.3 to 41.6 s (MUNGURA, 11:01). Not given.
- Whether the full 15-minute film is rebuilt the same way. No decision on record.
- The Inworld versus Google voice comparison is unjudged. The auditors did not listen. The lead leaves "Inworld was worse than Google" as Ambi's call (10:11).
- Pasting the pilot brief into the Gemini thread (lead, 10:11). The thread's status is not on record.



























































# Sheet of 04:45 EAT, Wed 09 Dec 2026

## Changed since the last sheet

- This sheet: 04:45 EAT, Wed 09 Dec 2026. Last sheet: 02:44 EAT, Wed 09 Dec.
- Mac load (1, 5, 15 min) is now 2, 1, 2 (was 6, 4, 3). This is the only fact that moved.
- Unchanged: newest commit on main is bc94d6b2 (08 Dec 20:06 EAT). Pull requests: 5 open, 34 merged, 9 closed. Ledger: $36.8558 over 13,745 calls. Film runs: 4 DONE, 4 FAILED, 24 HOLD, no new run. Finish check: 1 of 23 clauses true. Agent transcripts written in the last 10 minutes: 0.
- No messages, workers or day-log entries on record.
- The live agent page did not answer. Running agents are unknown.
- Design bakeoff iteration 1: no result on record.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- PRs 42 to 46 merged. Their titles name v1.0.0 to v1.0.4. Commit titles on main name v1.1.1 to v1.2.1. The v1.0.5 named in earlier sheets is not in the PR list.
- Line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- 60-second pilot (MUNGURA, 11:01 on 8 Dec): receipt reports all gates passed, 8 of 8 shots reviewed, 0 missing pictures, 0 unplanned freezes, 100% word match. These are gate results only. MUNGURA's eye disagrees on one shot.
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov: code-drawn storyboard frames: "garbage".
- 24 Nov: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 6 Dec 21:42: agent spend "useless".
- 8 Dec (reported by TEHUTI, 10:10): the Juju Lite films are "such terrible slop".

**Failed or weak**
- Three-seat taste vote: close to a coin flip (lead: 17 of 22 win or tie). It cannot hear a robotic but clean voice.
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.
- Swahili coast film, 69 s (lead): same stock beach photo twice; labels "Kilometers Of / Merchant"; a meaningless icon; a route that does not match its line. Its maps are the best part (lead).
- Design bakeoff: 0 of 3 (ended 12:04) and 0 of 2 (ended 12:08). The model lane returned empty replies (MUNGURA, 12:18).
- Regression: scores rise then fall. Root cause not confirmed.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- `juju make` run record: 4 DONE, 4 FAILED, 24 HOLD. The only DONE run is strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix).
- The 15-minute film and the 60-second pilot are not in the `juju make` run record.
- Shot step: the compiler header says "Zero LLM calls", and the pipeline default is off (MUNGURA, code read, 10:09). The pilot used a live model as director (MUNGURA, 11:01). The 15-minute film has not been rebuilt.
- 15-minute film "Why Pure Silence…" (Juju Lite, 15 m 26 s), audited by MUNGURA; TEHUTI agrees: 24 of 199 shots show a "missing picture" marker and only 7 have a real picture. The picture rule gives a warning only, so the film passed. 78 of 199 beats are 3-box diagrams split at commas. Lines with no number get fake "Stage I / II / Peak" bars. Headlines are the first 7 words of a sentence. Chapters 1, 3, 5 and 6 each open at the same kitchen table. Quality checks cover loudness, black frames and word match, not picture. The auditors did not listen to the voices.
- Motion check on the 15-minute film: FAIL (lead, 10:11). 37% of its time shows no motion outside a planned hold. Not re-run. The film shipped as QC-passed without this check.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). The facts do not say whether the 15-minute film came from them.
- Render speed: 4.4 seconds per film second (lead's `juju make`). Not measured against the research document's 1.32 times real time at 720p. Any stage edit re-renders the whole film.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Picture-to-word match: 23 of 60 on the last film. No fix confirmed in any render.
- Code: 71,557 lines in 18 crates. 60 skills. 35 decisions.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run since 5 Dec.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text. The roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0) names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not been tested since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- No messages, workers or day-log entries on record.
- Last logs: MUNGURA 11:01 and 12:18; TEHUTI 10:10. The 12:18 log reports the iteration 1 bakeoff still running and four `claude -p` workers running at that time. Nothing later is on record.
- Commits 211b9f67 (20:05) and bc94d6b2 (20:06) are on main. The facts do not name their authors.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

The ledger has not moved since 10:35 on 8 Dec. The spend of the 11:01 pilot and the 12:04 to 12:18 bakeoff is not on record. No balance or spending cap is in the facts. No spending rule is on record since Ambi's "useless".

## Broken, blocked or open

- Checks: merged PRs 34 to 48 each show a FAILURE check (which one is unknown). PRs 47 and 48 were merged with that FAILURE listed. Open PRs 29 to 33 show failing checks. Not reconciled.
- Merges on main name branches not in the PR list. Not reconciled.
- Design bakeoff: no design system has produced a shot. The model lane returned empty replies, mostly on shot s04. A retry or fallback lane is needed.
- Stick figure: shot s05 in the pilot breaks the no-stick-figure rule. No fix recorded.
- Shot step fix (lead, 10:11; MUNGURA, 11:01): a model plans each shot; a missing picture stops the render; the props list leaves the script prompt; a movement check must pass. The pilot passed its movement and missing-picture gates. The props change is not confirmed.
- Movement: the 15-minute film fails its motion check (37%, lead).
- Taste: the script's hold caps (4.2 s and 16 s) conflict with the reference script's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal. No lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). The cause of the single plate in the Vajra bell scene is inferred.
- Style conflicts across documents: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban two fonts and lock Switzer. Identity files use the banned fonts.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.
- Security: no review of the 6 Dec hardening work is on record.
- Design-system libraries on disk: 17 items (brand, fonts, house, kits, looks, proof, proto, and several work folders).

## Waiting on Ambi

- A human eye verdict on the 60-second pilot, especially shot s05 at 33.3 to 41.6 s (MUNGURA, 11:01). Not given.
- Whether the full 15-minute film is rebuilt the same way. No decision on record.
- The Inworld versus Google voice comparison is unjudged. The auditors did not listen. The lead leaves "Inworld was worse than Google" as Ambi's call (10:11).
- Pasting the pilot brief into the Gemini thread (lead, 10:11). The thread's status is not on record.




























































# Sheet of 02:44 EAT, Wed 09 Dec 2026

## Changed since the last sheet

- This sheet: 02:44 EAT, Wed 09 Dec 2026. Last sheet: 00:43 EAT, Wed 09 Dec.
- Mac load (1, 5, 15 min) is now 6, 4, 3 (was 1, 1, 1). This is the only fact that moved.
- Unchanged: no new commits on main (newest is bc94d6b2, 08 Dec 20:06 EAT). Pull requests: 5 open, 34 merged, 9 closed. Ledger: $36.8558 over 13,745 calls. Film runs: 4 DONE, 4 FAILED, 24 HOLD, no new run. Finish check: 1 of 23 clauses true. Agent transcripts written in the last 10 minutes: 0.
- No messages, workers or day-log entries on record.
- The live agent page did not answer. Running agents are unknown.
- Design bakeoff iteration 1: no result on record.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- PRs 42 to 46 merged. Their titles name v1.0.0 to v1.0.4. Commit titles on main name v1.1.1 to v1.2.1. The v1.0.5 named in earlier sheets is not in the PR list.
- Line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- 60-second pilot (MUNGURA, 11:01): receipt reports all gates passed, 8 of 8 shots reviewed, 0 missing pictures, 0 unplanned freezes, 100% word match. These are gate results only. MUNGURA's eye disagrees on one shot.
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov: code-drawn storyboard frames: "garbage".
- 24 Nov: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 6 Dec 21:42: agent spend "useless".
- 8 Dec (reported by TEHUTI, 10:10): the Juju Lite films are "such terrible slop".

**Failed or weak**
- Three-seat taste vote: close to a coin flip (lead: 17 of 22 win or tie). It cannot hear a robotic but clean voice.
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.
- Swahili coast film, 69 s (lead): same stock beach photo twice; labels "Kilometers Of / Merchant"; a meaningless icon; a route that does not match its line. Its maps are the best part (lead).
- Design bakeoff: 0 of 3 (ended 12:04) and 0 of 2 (ended 12:08). The model lane returned empty replies (MUNGURA, 12:18).
- Regression: scores rise then fall. Root cause not confirmed.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- `juju make` run record: 4 DONE, 4 FAILED, 24 HOLD. The only DONE run is strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix).
- The 15-minute film and the 60-second pilot are not in the `juju make` run record.
- Shot step: the compiler header says "Zero LLM calls", and the pipeline default is off (MUNGURA, code read, 10:09). The pilot used a live model as director (MUNGURA, 11:01). The 15-minute film has not been rebuilt.
- 15-minute film "Why Pure Silence…" (Juju Lite, 15 m 26 s), audited by MUNGURA; TEHUTI agrees: 24 of 199 shots show a "missing picture" marker and only 7 have a real picture. The picture rule gives a warning only, so the film passed. 78 of 199 beats are 3-box diagrams split at commas. Lines with no number get fake "Stage I / II / Peak" bars. Headlines are the first 7 words of a sentence. Chapters 1, 3, 5 and 6 each open at the same kitchen table. Quality checks cover loudness, black frames and word match, not picture. The auditors did not listen to the voices.
- Motion check on the 15-minute film: FAIL (lead, 10:11). 37% of its time shows no motion outside a planned hold. Not re-run. The film shipped as QC-passed without this check.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). The facts do not say whether the 15-minute film came from them.
- Render speed: 4.4 seconds per film second (lead's `juju make`). The research document gives 1.32 times real time at 720p; not measured. Any stage edit re-renders the whole film.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Picture-to-word match: 23 of 60 on the last film. No fix confirmed in any render.
- Code: 71,557 lines in 18 crates. 60 skills. 35 decisions.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run since 5 Dec.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text. The roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0) names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not been tested since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- No messages, workers or day-log entries on record.
- Last logs: MUNGURA 11:01 and 12:18; TEHUTI 10:10. The 12:18 log reports the iteration 1 bakeoff still running and four `claude -p` workers running at that time. Nothing later is on record.
- Commits 211b9f67 (20:05) and bc94d6b2 (20:06) are on main. The facts do not name their authors.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

The ledger has not moved since 10:35 on 8 Dec. The spend of the 11:01 pilot and the 12:04 to 12:18 bakeoff is not on record. No balance or spending cap is in the facts. No spending rule is on record since Ambi's "useless".

## Broken, blocked or open

- Checks: merged PRs 34 to 48 each show a FAILURE check (which one is unknown). PRs 47 and 48 were merged with that FAILURE listed. Open PRs 29 to 33 show failing checks. Not reconciled.
- Merges on main name branches not in the PR list. Not reconciled.
- Design bakeoff: no design system has produced a shot. The model lane returned empty replies, mostly on shot s04. A retry or fallback lane is needed.
- Stick figure: shot s05 in the pilot breaks the no-stick-figure rule. No fix recorded.
- Shot step fix (lead, 10:11; MUNGURA, 11:01): a model plans each shot; a missing picture stops the render; the props list leaves the script prompt; a movement check must pass. The pilot passed its movement and missing-picture gates. The props change is not confirmed.
- Movement: the 15-minute film fails its motion check (37%, lead).
- Taste: the script's hold caps (4.2 s and 16 s) conflict with the reference script's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal. No lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). The cause of the single plate in the Vajra bell scene is inferred.
- Style conflicts across documents: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban two fonts and lock Switzer. Identity files use the banned fonts.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.
- Security: no review of the 6 Dec hardening work is on record.
- Design-system folders on disk: 17 items (brand, fonts, house, kits, looks, proof, proto, and several work folders).

## Waiting on Ambi

- A human eye verdict on the 60-second pilot, especially shot s05 at 33.3 to 41.6 s (MUNGURA, 11:01). Not given.
- Whether the full 15-minute film is rebuilt the same way. No decision on record.
- The Inworld versus Google voice comparison is unjudged. The auditors did not listen. The lead leaves "Inworld was worse than Google" as Ambi's call (10:11).
- Pasting the pilot brief into the Gemini thread (lead, 10:11). The thread's status is not on record.





























































# Sheet of 00:43 EAT, Wed 09 Dec 2026

## Changed since the last sheet

- This sheet: 00:43 EAT, Wed 09 Dec 2026. Last sheet: 22:42 EAT, Tue 08 Dec.
- Code size grew: 71,557 lines in 18 crates (was 69,391 in 17).
- Mac load (1, 5, 15 min) is now 1, 1, 1 (was 8, 6, 4).
- Unchanged: no new commits on main (newest is bc94d6b2, 08 Dec 20:06 EAT). Pull requests: 5 open, 34 merged, 9 closed. Ledger: $36.8558 over 13,745 calls, not moved. Film runs: 4 DONE, 4 FAILED, 24 HOLD, no new run. Finish check: 1 of 23 clauses true. Agent transcripts written in the last 10 minutes: 0.
- No messages, workers or day-log entries on record.
- The live agent page did not answer. Running agents are unknown.
- Design bakeoff iteration 1: no result on record.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- PRs 42 to 46 merged. Their titles name v1.0.0 to v1.0.4. Commit titles on main name v1.1.1 to v1.2.1. The v1.0.5 named in the last sheet is not in the PR list.
- Line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- 60-second pilot (MUNGURA, 11:01): receipt reports all gates passed, 8 of 8 shots reviewed, 0 missing pictures, 0 unplanned freezes, 100% word match. These are gate results only. MUNGURA's eye disagrees on one shot (see Waiting on Ambi).
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov: code-drawn storyboard frames: "garbage".
- 24 Nov: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 6 Dec 21:42: agent spend "useless".
- 8 Dec (reported by TEHUTI, 10:10): the Juju Lite films are "such terrible slop".

**Failed or weak**
- Three-seat taste vote: close to a coin flip (lead: 17 of 22 win or tie). It cannot hear a robotic but clean voice.
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.
- Swahili coast film, 69 s (lead): same stock beach photo twice; labels "Kilometers Of / Merchant"; a meaningless icon; a route that does not match its line. Its maps are the best part (lead).
- Design bakeoff: 0 of 3 (ended 12:04) and 0 of 2 (ended 12:08). The model lane returned empty replies (MUNGURA, 12:18).
- Regression: scores rise then fall. Root cause not confirmed.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- `juju make` runs on disk: 4 DONE, 4 FAILED, 24 HOLD. The only DONE run is strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix).
- The 15-minute film and the 60-second pilot are not in the `juju make` run record.
- Shot step: the compiler header says "Zero LLM calls", and the pipeline default is off (MUNGURA, code read, 10:09). The pilot used a live model as director (MUNGURA, 11:01). The 15-minute film has not been rebuilt.
- 15-minute film "Why Pure Silence…" (Juju Lite, 15 m 26 s), audited by MUNGURA; TEHUTI agrees: 24 of 199 shots show a "missing picture" marker and only 7 have a real picture. The picture rule gives a warning only, so the film passed. 78 of 199 beats are 3-box diagrams split at commas. Lines with no number get fake "Stage I / II / Peak" bars. Headlines are the first 7 words of a sentence. Chapters 1, 3, 5 and 6 each open at the same kitchen table. Quality checks cover loudness, black frames and word match, not picture. The auditors did not listen to the voices.
- Motion check on the 15-minute film: FAIL (lead, 10:11). 37% of its time shows no motion outside a planned hold. Not re-run. The film shipped as QC-passed without this check.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). The facts do not say whether the 15-minute film came from them.
- Render speed: 4.4 seconds per film second (lead's `juju make`). The research document gives 1.32 times real time at 720p; not measured. Any stage edit re-renders the whole film.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Picture-to-word match: 23 of 60 on the last film. No fix confirmed in any render.
- Code: 71,557 lines in 18 crates. 60 skills. 35 decisions.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run since 5 Dec.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text. The roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0) names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not been tested since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- No messages, workers or day-log entries on record.
- Last logs: MUNGURA 11:01 and 12:18; TEHUTI 10:10. The 12:18 log reports the iteration 1 bakeoff still running and four `claude -p` workers running at that time. Nothing later is on record.
- Commits 211b9f67 (20:05) and bc94d6b2 (20:06) are on main. The facts do not name their authors.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

The ledger has not moved since 10:35 on 8 Dec. The spend of the 11:01 pilot and the 12:04 to 12:18 bakeoff is not on record. No balance or spending cap is in the facts. No spending rule is on record since Ambi's "useless".

## Broken, blocked or open

- Checks: merged PRs 34 to 48 each show a FAILURE check (which one is unknown). PRs 47 and 48 were merged with that FAILURE listed. Open PRs 29 to 33 show failing checks. Not reconciled.
- Merges on main name branches not in the PR list. Not reconciled.
- Design bakeoff: no design system has produced a shot. The model lane returned empty replies, mostly on shot s04. A retry or fallback lane is needed.
- Stick figure: shot s05 in the pilot breaks the no-stick-figure rule. No fix recorded.
- Shot step fix (lead, 10:11; MUNGURA, 11:01): a model plans each shot; a missing picture stops the render; the props list leaves the script prompt; a movement check must pass. The pilot passed its movement and missing-picture gates. The props change is not confirmed.
- Movement: the 15-minute film fails its motion check (37%, lead).
- Taste: the script's hold caps (4.2 s and 16 s) conflict with the reference script's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal. No lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). The cause of the single plate in the Vajra bell scene is inferred.
- Style conflicts across documents: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban Boska and Ronzino and lock Switzer. Identity files use them.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.
- Security: no review of the 6 Dec hardening work is on record.
- Design-system folders on disk: 17 items (brand, fonts, house, kits, looks, proof, proto, and several work folders).

## Waiting on Ambi

- A human eye verdict on the 60-second pilot, especially shot s05 at 33.3 to 41.6 s (MUNGURA, 11:01). Not given.
- Whether the full 15-minute film is rebuilt the same way. No decision on record.
- The Inworld versus Google voice comparison is unjudged. The auditors did not listen. The lead leaves "Inworld was worse than Google" as Ambi's call (10:11).
- Pasting the pilot brief into the Gemini thread (lead, 10:11). The thread's status is not on record.






























































# Sheet of 22:42 EAT, Tue 08 Dec 2026

## Changed since the last sheet

- This sheet: 22:42 EAT, Tue 08 Dec 2026. Last sheet: 20:41 EAT, same day.
- Mac load is now 8, 6, 4 (was 4, 4, 4). The cause is not on record.
- Unchanged: no new commits on main (newest is bc94d6b2, 20:06 EAT). Pull requests: 5 open, 34 merged, 9 closed. Ledger: $36.8558 over 13,745 calls. Film runs: 4 DONE, 4 FAILED, 24 HOLD, no new run. Finish check: 1 of 23 clauses true. Agent transcripts written in the last 10 minutes: 0.
- No messages, workers or day-log entries are on record.
- The live agent page did not answer. Running agents are unknown.
- Design bakeoff iter1: still no result on record.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- PRs 42 to 46 merged. Their titles name v1.0.0 to v1.0.4. Commit titles on main name v1.1.1 to v1.2.1. The last sheet's "v1.0.5" is not in the PR list.
- Line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- 60-second pilot (MUNGURA, 11:01): receipt reports all gates passed, 8 of 8 shots reviewed, 0 missing pictures, 0 unplanned freezes, 100% word match. These are gate results. MUNGURA's eye disagrees on one shot (see below).
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov 13:51: code-drawn storyboard frames: "garbage".
- 24 Nov 20:57: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov 23:17: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 6 Dec 21:42: agent spend "useless".
- 8 Dec (per TEHUTI, 10:10): the Juju Lite films are "such terrible slop".

**Failed or weak**
- Three-seat taste vote: close to a coin flip (lead: 17 of 22 win or tie). It cannot hear a robotic but clean voice.
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.
- Swahili coast film, 69 s (lead): same stock beach photo twice; labels "Kilometers Of / Merchant"; a meaningless icon; a route that does not match its line. Its maps are the best part.
- Design bakeoff: 0 of 3 (ended 12:04) and 0 of 2 (ended 12:08). The model lane returned empty replies (MUNGURA, 12:18).
- Regression: scores rise then fall. Root cause not confirmed.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- `juju make` runs: 4 DONE, 4 FAILED, 24 HOLD. Newest DONE: strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix).
- The 15-minute film and the 60-second pilot are not in the `juju make` run record.
- Shot step: the compiler header says "Zero LLM calls", and the pipeline default is off (MUNGURA, code read, 10:09). The pilot used a live model as director (MUNGURA, 11:01). The 15-minute film has not been rebuilt.
- 15-minute film "Why Pure Silence…" (Juju Lite, 15 m 26 s), audit by MUNGURA; TEHUTI agrees: 24 of 199 shots show a "missing picture" marker; only 7 have a real picture. The picture rule gives a warning only, so the film passed. 78 of 199 beats are 3-box diagrams split at commas. Lines with no number get fake "Stage I / II / Peak" bars. Headlines are the first 7 words of a sentence. Chapters 1, 3, 5 and 6 each open at the same kitchen table. Quality checks cover loudness, black frames and word match, not picture. The auditors did not listen to the voices.
- Motion check on the 15-minute film: FAIL (lead, 10:11). 37% of its time shows no motion outside a planned hold. Not re-run. The film shipped as QC-passed without this check.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). The facts do not say whether the 15-minute film came from them.
- Render speed: 4.4 seconds per film second (lead's `juju make`). The research document gives 1.32 times real time at 720p. Not measured. Any stage edit re-renders the whole film.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Picture-to-word match: 23 of 60 on the last film. No fix confirmed in any render.
- Code: 69,391 lines in 17 crates. 60 skills. 35 decisions.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run since 5 Dec.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text. The roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0) names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not been tested since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- No messages, workers or day-log entries are on record.
- Last logs: MUNGURA 11:01 and 12:18; TEHUTI 10:10. The 12:18 log reports the iter1 bakeoff still running and four `claude -p` workers running at that time. Nothing later is on record.
- Commits 211b9f67 (20:05) and bc94d6b2 (20:06) are on main. The facts do not name their authors.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

The ledger has not moved since 10:35. The spend of the 11:01 pilot and the 12:04 to 12:18 bakeoff is not on record. No balance or spending cap is in the facts. No spending rule is on record since Ambi's "useless".

## Broken, blocked or open

- Checks: merged PRs 34 to 48 each show a FAILURE check (which one is unknown). PRs 47 and 48 were merged with that FAILURE listed. Open PRs 29 to 33 show failing checks. Not reconciled.
- Merges on main name branches not in the PR list. Not reconciled.
- Design bakeoff: no design system has produced a shot. The model lane returned empty replies, mostly on shot s04. A retry or fallback lane is needed.
- Stick figure: shot s05 in the pilot breaks the no-stick-figure rule. No fix recorded.
- Shot step fix (lead, 10:11; MUNGURA, 11:01): a model plans each shot; a missing picture stops the render; the props list leaves the script prompt; a movement check must pass. The pilot passed its movement and missing-picture gates. The props change is not confirmed.
- Movement: the 15-minute film fails its motion check (37%, lead).
- Taste: the script's hold caps (4.2 s and 16 s) conflict with the reference script's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal. No lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). The cause of the single plate in the Vajra bell scene is inferred.
- Style conflicts across documents: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban Boska and Ronzino and lock Switzer. Identity files use them.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.
- Security: no review of the 6 Dec hardening commit is on record.
- Design-system folders on disk: 17 items, including brand, fonts, foundry-mystic, foundry-winners, house, kits, looks, proof, proto and several work folders.

## Waiting on Ambi

- A human eye verdict on the 60-second pilot, especially shot s05 at 33.3 to 41.6 s (MUNGURA, 11:01). Not given.
- Whether the full 15-minute film is rebuilt the same way. No decision on record.
- The Inworld versus Google voice comparison is unjudged. The auditors did not listen. The lead leaves "Inworld was worse than Google" as Ambi's call (10:11).
- Pasting the pilot brief into the Gemini thread (lead, 10:11). The thread's status is not on record.































































# Sheet of 20:41 EAT, Tue 08 Dec 2026

## Changed since the last sheet

- This sheet: 20:41 EAT, Tue 08 Dec 2026. Last sheet: 18:40 EAT, same day.
- New on main: commit 211b9f67 (20:05), "v1.2.1 Master Craft Lexicon, Studio E-Konte annotations & zero-truncation bots", and merge bc94d6b2 (20:06). Commit titles only. No test or render is on record.
- PR 47 (v1.2.0) is merged, at 18:59 EAT. It was open at the last sheet. Its check list still shows one FAILURE.
- PR 48 (v1.2.1) was opened and merged at 20:06 EAT. Its check list shows one FAILURE.
- Pull requests: 5 open (was 6), 34 merged (was 32), 9 closed.
- Mac load now 4, 4, 4 (was 6, 3, 3).
- Unchanged: ledger $36.8558 over 13,745 calls. Rust 69,391 lines in 17 crates. Film runs 4 DONE, 4 FAILED, 24 HOLD, no new run. Finish check 1 of 23 clauses true. 0 agent transcripts written in the last 10 minutes.
- No messages, workers or day-log entries are on record.
- The live agent page did not answer. Running agents are unknown.
- Design bakeoff iter1: still no result on record.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- PRs 42 to 46 merged. v1.0.5 through v1.2.1 are on main by commit title only.
- Line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- 60-second pilot (MUNGURA, 11:01): receipt reports all gates passed, 8 of 8 shots reviewed, 0 missing pictures, 0 unplanned freezes, 100% word match. These are gate results. MUNGURA's eye disagrees on one shot (see below).
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov 13:51: code-drawn storyboard frames: "garbage".
- 24 Nov 20:57: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov 23:17: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 6 Dec 21:42: agent spend "useless".
- 8 Dec (per TEHUTI, 10:10): the Juju Lite films are "such terrible slop".

**Failed or weak**
- Three-seat taste vote: close to a coin flip (lead: 17 of 22 win or tie). It cannot hear a robotic but clean voice.
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.
- Swahili coast film, 69 s (lead): same stock beach photo twice; labels "Kilometers Of / Merchant"; a meaningless icon; a route that does not match its line. Its maps are the best part.
- Design bakeoff: 0 of 3 (ended 12:04) and 0 of 2 (ended 12:08). Cause: the model lane returned empty replies (MUNGURA, 12:18).
- Regression: scores rise then fall. Root cause not confirmed.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- `juju make` runs: 4 DONE, 4 FAILED, 24 HOLD. Newest DONE: strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix).
- The 15-minute film and the 60-second pilot are not in the `juju make` run record.
- Shot step: the compiler header says "Zero LLM calls", and the pipeline default is off (MUNGURA, code read, 10:09). The 60-second pilot used a live model as director (MUNGURA, 11:01). The 15-minute film has not been rebuilt.
- 60-second pilot: 8 shots, 60.1 s, 854 by 480. Receipt: live model as director and as source, text share 25%, validation and motion checks passed.
- 15-minute film "Why Pure Silence…" (Juju Lite, 15 m 26 s), audit by MUNGURA; TEHUTI agrees: 24 of 199 shots show a green "missing picture" triangle; only 7 have a real picture. The 35% picture rule gives a warning only, so the film passed. 78 of 199 beats are 3-box diagrams split at commas. Lines with no number get fake "Stage I / II / Peak" bars. Headlines are the first 7 words of a sentence. Chapters 1, 3, 5 and 6 each open at the same kitchen table. Quality checks cover loudness, black frames and word match, not picture. The auditors did not listen to the voices.
- Motion check on the 15-minute film: FAIL (lead, 10:11). 37% of its time shows no motion outside a planned hold. Not re-run. The film shipped as QC-passed without this check.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). The facts do not say whether the 15-minute film came from them.
- Render speed: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document). Not measured. Any stage edit re-renders the whole film.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Picture-to-word match: 23 of 60 on the last film. No fix confirmed in any render.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run since 5 Dec.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text. The roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec 10:49) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0, 18:39) names "native UI fixes". Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- Last logs: MUNGURA 11:01 and 12:18; TEHUTI 10:10. The 12:18 log reports the iter1 bakeoff still running and four `claude -p` workers running at that time. Nothing later is on record.
- Commits 211b9f67 (20:05) and bc94d6b2 (20:06) are on main. The facts do not name their authors.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

The ledger has not moved since 10:35. The spend of the 11:01 pilot and the 12:04 to 12:18 bakeoff is not on record. No balance or spending cap is in the facts. No spending rule is on record since Ambi's "useless".

## Broken, blocked or open

- Checks: merged PRs 34 to 48 each show a FAILURE check (which one is unknown). PRs 47 and 48 were merged with that FAILURE listed. Open PRs 29 to 33 show failing checks. Not reconciled.
- Merges on main name branches not in the PR list. Not reconciled.
- Design bakeoff, 0 of 3 and 0 of 2: the model lane returned empty replies, mostly on shot s04. No design system has produced a shot. A retry or fallback lane is needed. iter1's result is not on record.
- Stick figure in the pilot: shot s05 breaks the no-stick-figure rule. No fix recorded.
- Shot step fix (lead, 10:11; MUNGURA, 11:01): a model plans each shot; a missing picture stops the render; the props list leaves the script prompt; a movement check must pass. The pilot passed its movement and missing-picture gates. The props change is not confirmed. The 15-minute film is not rebuilt.
- Movement: the 15-minute film fails its motion check (37%, lead).
- Taste: the script's hold caps (4.2 s and 16 s) conflict with the reference script's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal. No lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). The cause of the single plate in the Vajra bell scene is inferred.
- Style conflicts across docs: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban Boska and Ronzino and lock Switzer. Identity files use them.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.
- Security: no review of the 6 Dec hardening commit is on record.

## Waiting on Ambi

- A human eye verdict on the 60-second pilot, especially shot s05 at 33.3 to 41.6 s (MUNGURA, 11:01). Not given.
- Whether the full 15-minute film is rebuilt the same way. No decision on record.
- The Inworld versus Google voice comparison is unjudged. The auditors did not listen. The lead leaves "Inworld was worse than Google" as Ambi's call (10:11).
- Pasting the pilot brief into the Gemini thread (lead, 10:11). The thread's status is not on record.
































































# Sheet of 18:40 EAT, Tue 08 Dec 2026

## Changed since the last sheet

- This sheet: 18:40 EAT, Tue 08 Dec 2026. Last sheet: 16:39 EAT, same day.
- New on main at 18:39 EAT: commit 9193620d, "feat(juju-lite): v1.2.0 2-pass storyboard director, studio e-konte, cinema_primitives, motionqa & native UI fixes." This is by commit title only. No test or render of it is on record.
- Its pull request, PR 47, is still open. Checks: one FAILURE, one IN_PROGRESS, one SUCCESS. It adds 65,370 lines and removes 6,546.
- Pull requests: 6 open (was 5), 32 merged, 9 closed.
- Mac load now 6, 3, 3 (was 2, 3, 3).
- Unchanged: ledger $36.8558 over 13,745 calls. Rust 69,391 lines in 17 crates. Film runs 4 DONE, 4 FAILED, 24 HOLD, with no new run. Finish check 1 of 23 clauses true. 0 agent transcripts written in the last 10 minutes.
- No messages, workers or day-log entries after 12:18 EAT.
- The live agent page did not answer, so running agents are unknown.
- Design bakeoff iter1: still no result on record.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- PRs 42 to 46 (v1.0.0 to v1.0.4) merged. v1.0.5 through v1.2.0 are on main by commit title only. Nothing on record shows a test or render of them.
- Line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- 60-second pilot (MUNGURA, 11:01): receipt reports all gates passed, 8 of 8 shots reviewed, 0 missing pictures, 0 unplanned freezes, 100% word match. These are gate results. MUNGURA's eye disagrees on one shot (see below).
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov 13:51: code-drawn storyboard frames: "garbage".
- 24 Nov 20:57: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov 23:17: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 8 Dec (per TEHUTI, 10:10): the Juju Lite films are "such terrible slop".

**Failed or weak**
- Three-seat taste vote: close to a coin flip (lead: 17 of 22 win or tie). It cannot hear a robotic but clean voice.
- Both held-out proofs failed their own answer sheets (lead, 7 Dec).
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.
- Swahili coast film, 69 s (lead): same stock beach photo twice; labels "Kilometers Of / Merchant"; a meaningless icon; a route that does not match its line. Its maps are the best part.
- Design bakeoff: 0 of 3 (ended 12:04) and 0 of 2 (ended 12:08). Cause: the model lane returned empty replies (MUNGURA, 12:18).

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- `juju make` runs: 4 DONE, 4 FAILED, 24 HOLD. Newest DONE: strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix).
- The 15-minute film and the 60-second pilot are not in the `juju make` run record.
- Shot step: the compiler header says "Zero LLM calls", and the pipeline default is off (MUNGURA, code read, 10:09). The 60-second pilot used a live model as director (MUNGURA, 11:01). The 15-minute film has not been rebuilt.
- 15-minute film "Why Pure Silence…" (Juju Lite, 15 m 26 s), audit by MUNGURA; TEHUTI agrees: 24 of 199 shots show a green "missing picture" triangle; only 7 have a real picture. The 35% picture rule gives a warning only, so the film passed. 78 of 199 beats are 3-box diagrams split at commas. Lines with no number get fake "Stage I / II / Peak" bars. Headlines are the first 7 words of a sentence. Chapters 1, 3, 5 and 6 each open at the same kitchen table. Quality checks cover loudness, black frames and word match, not picture. The auditors did not listen to the voices.
- Motion check on the 15-minute film: FAIL (lead, 10:11). 37% of its time shows no motion outside a planned hold. Not re-run since. The film shipped as QC-passed without this check.
- 60-second pilot (MUNGURA, 11:01): 8 shots, 60.1 s, 854 by 480. Receipt: director live model, source live model, text share 25%, validation and motion checks passed. MUNGURA's eye: shot s05 (33.3 to 41.6 s) is a literal stick figure, which breaks his own "HARD ZERO-STICKMEN" rule. s03 and s06 sit on the same edge. The counting reviewer approved it anyway.
- Reference: 5 Dec 60 s SFE-KING proof: 9 shots, each planned by a model for its line. Ambi called it "an excellent start" (reported by MUNGURA). The 3D work was paused.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document). Not measured. Any stage edit re-renders the whole film.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). The facts do not say whether the 15-minute film came from them.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Regression: scores rise then fall. Root cause not confirmed. Picture-to-word match: 23 of 60 on the last film. No fix confirmed in any render.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run since 5 Dec.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text. The roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec 10:49) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0, 18:39) names "native UI fixes". Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33 and 47 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- Last logs: MUNGURA 11:01 and 12:18; TEHUTI 10:10. The 12:18 log reports the iter1 bakeoff still running and four `claude -p` workers running at that time. Nothing later is on record.
- Commits on main: one new at 18:39 (9193620d). The facts do not name its author.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

The ledger has not moved since 10:35. The spend of the 11:01 pilot and the 12:04 to 12:18 bakeoff is not on record. No balance or spending cap is in the facts. Ambi called agent spend "useless" (6 Dec 21:42). No spending rule is on record since.

## Broken, blocked or open

- Checks: merged PRs 34 to 46 each show a FAILURE check (which one is unknown). Open PRs 29 to 33 and 47 show failing checks.
- PR 47 (v1.2.0): open, failing check, and its commit is already on main. Not reconciled.
- Merges on main name branches not in the PR list. Not reconciled.
- Security: no review of the 6 Dec hardening commit is on record.
- **Design bakeoff, 0 of 3 and 0 of 2** (MUNGURA, 12:18): the model lane returned empty replies, mostly on shot s04. No design system has produced a shot. A retry or fallback lane is needed before any look comparison means anything. iter1's result is not on record.
- **Stick figure in the pilot**: shot s05 breaks the no-stick-figure rule. No fix recorded.
- **Shot step fix** (lead, 10:11; MUNGURA, 11:01): a model plans each shot; a missing picture stops the render; the props list leaves the script prompt; a movement check must pass. The pilot passed its movement and missing-picture gates. The props change is not confirmed. The 15-minute film is not rebuilt.
- Movement: the 15-minute film fails its motion check (37%, lead).
- Taste: the script's hold caps (4.2 s and 16 s) conflict with the reference script's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal. No lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). The cause of the single plate in the Vajra bell scene is inferred.
- Style conflicts across docs: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban Boska and Ronzino and lock Switzer. Identity files use them.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

- A human eye verdict on the 60-second pilot, especially shot s05 at 33.3 to 41.6 s (MUNGURA, 11:01). Not given.
- Whether the full 15-minute film is rebuilt the same way. No decision on record.
- The Inworld versus Google voice comparison is unjudged. The auditors did not listen. The lead leaves "Inworld was worse than Google" as Ambi's call (10:11).
- Pasting the pilot brief into the Gemini thread (lead, 10:11). The 11:01 pilot answers part of it. The thread's own status is not on record.

































































# Sheet of 16:39 EAT, Tue 08 Dec 2026

## Changed since the last sheet

- This sheet: 16:39 EAT, Tue 08 Dec 2026. Last sheet: 14:38 EAT, same day.
- Nothing new in the messages or day log after 12:18 EAT. No commits on main since 07:07. No new film run.
- Mac load now 2, 3, 3 (was 1, 1, 1).
- Unchanged: 5 pull requests open, 32 merged, 9 closed. Ledger $36.8558 over 13,745 calls. Rust 69,391 lines in 17 crates. Film runs 4 DONE, 4 FAILED, 24 HOLD. Finish check 1 of 23 clauses true. 0 agent transcripts written in the last 10 minutes.
- The live agent page did not answer. Running agents are unknown.
- Design bakeoff iter1: no result on record after 12:18.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- PRs 42 to 46 (v1.0.0 to v1.0.4) merged. v1.0.5 to v1.1.4 are on main by commit title only. Nothing shows a test or render of them.
- Line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- 60-second pilot (MUNGURA, 11:01): receipt reports all gates passed, 8 of 8 shots reviewed, 0 missing pictures, 0 unplanned freezes, 100% word match. These are gate results. MUNGURA's eye disagrees on one shot (see below).
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov 13:51: code-drawn storyboard frames: "garbage".
- 24 Nov 20:57: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov 23:17: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 8 Dec (per TEHUTI, 10:10): the Juju Lite films are "such terrible slop".

**Failed or weak**
- Three-seat taste vote: close to a coin flip (lead: 17 of 22 win or tie). It cannot hear a robotic but clean voice.
- Both held-out proofs failed their own answer sheets (lead, 7 Dec).
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.
- Swahili coast film, 69 s (lead): same stock beach photo twice; labels "Kilometers Of / Merchant"; a meaningless icon; a route that does not match its line. Its maps are the best part.
- Design bakeoff: 0 of 3 (ended 12:04) and 0 of 2 (ended 12:08). Cause: the model lane returned empty replies (MUNGURA, 12:18).

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- `juju make` runs: 4 DONE, 4 FAILED, 24 HOLD. Newest DONE: strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix).
- The 15-minute film and the 60-second pilot are not in the `juju make` run record.
- Shot step: the compiler header says "Zero LLM calls", and the pipeline default is off (MUNGURA, code read, 10:09). The 60-second pilot used a live model as director (MUNGURA, 11:01). The 15-minute film has not been rebuilt.
- 15-minute film "Why Pure Silence…" (Juju Lite, 15 m 26 s), audit by MUNGURA; TEHUTI agrees: 24 of 199 shots show a green "missing picture" triangle; only 7 have a real picture. The 35% picture rule gives a warning only, so the film passed. 78 of 199 beats are 3-box diagrams split at commas. Lines with no number get fake "Stage I / II / Peak" bars. Headlines are the first 7 words of a sentence. The look rotates in fixed order. Chapters 1, 3, 5 and 6 each open at the same kitchen table. Quality checks cover loudness, black frames and word match, not picture. The auditors did not listen to the voices.
- Motion check on the 15-minute film: FAIL (lead, 10:11). 341 s of 926 s (37%) show no motion outside a planned hold. Not re-run since. The film shipped as QC-passed without this check.
- 60-second pilot (MUNGURA, 11:01): 8 shots, 60.1 s, 854 by 480. Receipt: director live model, source live model, text share 25%, validation and motion checks passed. MUNGURA's eye: shot s05 (33.3 to 41.6 s) is a literal stick figure, which breaks his own "HARD ZERO-STICKMEN" rule. s03 and s06 sit on the same edge. The counting reviewer approved it anyway.
- Reference: 5 Dec 60 s SFE-KING proof: 9 shots, each planned by a model for its line, with a real papyrus, a scribe statue and a 3D monk. Ambi called it "an excellent start" (reported by MUNGURA). The 3D work was paused. The potion engine is not wired into Juju Lite.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document). A 32.5-minute film at 720p: about 50 minutes (lead). Not measured. Any stage edit re-renders the whole film.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Regression: scores rise then fall. Root cause not confirmed.
- Picture-to-word match: 23 of 60 on the last film. Fix not confirmed in any render.
- Research document: 13 candidate changes, none decided.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). The facts do not say whether the 15-minute film came from them.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- On disk: 60 skills, 25 rooms drawn, 35 decisions, 17 design-system entries.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run since 5 Dec.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text. The roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec 10:49) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- Last logs: MUNGURA 11:01 and 12:18; TEHUTI 10:10. The 12:18 log reports the iter1 bakeoff still running and four `claude -p` workers running at that time. Nothing later is on record.
- Commits on main: none since 07:07. The facts do not name their authors.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

The ledger has not moved since 10:35. The spend of the 11:01 pilot and the 12:04 to 12:18 bakeoff is not on record. No balance or spending cap is in the facts. Ambi called agent spend "useless" (6 Dec 21:42). No spending rule is on record since.

## Broken, blocked or open

- Checks: merged PRs 34 to 46 each show a FAILURE check (which one is unknown). Open PRs 29 to 33 show failing checks.
- Merges on main name branches not in the PR list. Not reconciled.
- Security: no review of the 6 Dec hardening commit is on record.
- **Design bakeoff, 0 of 3 and 0 of 2** (MUNGURA, 12:18): the model lane returned empty replies, mostly on shot s04. No design system has produced a shot. A retry or fallback lane is needed before any look comparison means anything. iter1's result is not on record.
- **Stick figure in the pilot**: shot s05 breaks the no-stick-figure rule. No fix recorded.
- **Shot step fix** (lead, 10:11; MUNGURA, 11:01): a model plans each shot; a missing picture stops the render; the props list leaves the script prompt; a movement check must pass. The pilot passed its movement and missing-picture gates. The props change is not confirmed. The 15-minute film is not rebuilt.
- Movement: the 15-minute film fails its motion check (37%, lead).
- Taste: the script's hold caps (4.2 s and 16 s) conflict with the reference script's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal. No lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). The cause of the single plate in the Vajra bell scene is inferred.
- Style conflicts across docs: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban Boska and Ronzino and lock Switzer. Identity files use them.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

- A human eye verdict on the 60-second pilot, especially shot s05 at 33.3 to 41.6 s (MUNGURA, 11:01). Not given.
- Whether the full 15-minute film is rebuilt the same way. No decision on record.
- The Inworld versus Google voice comparison is unjudged. The auditors did not listen. The lead leaves "Inworld was worse than Google" as Ambi's call (10:11).
- Pasting the pilot brief into the Gemini thread (lead, 10:11). The 11:01 pilot answers part of it. The thread's own status is not on record.


































































# Sheet of 14:38 EAT, Tue 08 Dec 2026

## Changed since the last sheet

- This sheet: 14:38 EAT, Tue 08 Dec 2026. Last sheet: 12:37 EAT, same day.
- Main head unchanged: 81a797b0 (07:07). Commits on main have not moved since 07:07.
- Pull requests unchanged: 5 open, 32 merged, 9 closed.
- Ledger unchanged: $36.8558 over 13,745 calls. Rust unchanged: 69,391 lines in 17 crates.
- Film runs unchanged: 4 DONE, 4 FAILED, 24 HOLD. Finish check unchanged: 1 of 23 clauses true.
- Mac load now 1, 1, 1 (was 9, 5, 5). Agent transcripts written in the last 10 minutes: 0.
- The live agent page did not answer. Running agents are unknown.
- Bakeoff status: the 12:18 report (MUNGURA) said iter1 was still running with no result. No later result is on record, so its outcome is not known.
- No new messages or day-log entries after 12:18 EAT.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- v1.0.0 to v1.0.4 merged (PRs 42 to 46). v1.0.5 to v1.1.4 are on main by commit title only. Nothing shows a test or render of them.
- Line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- 60-second pilot (MUNGURA, 11:01): receipt reports all gates passed, 8 of 8 shots reviewed, 0 missing pictures, 0 unplanned freezes, 100% word match. These are gate results. MUNGURA's eye disagrees on one shot (see below).
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov 13:51: code-drawn storyboard frames: "garbage".
- 24 Nov 20:57: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov 23:17: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 8 Dec (per TEHUTI): the Juju Lite films are "such terrible slop".

**Failed or weak**
- Three-seat taste vote: close to a coin flip (lead: 17 of 22 win or tie). It cannot hear a robotic but clean voice.
- Both held-out proofs failed their own keys (lead, 7 Dec).
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.
- Swahili coast film, 69 s (lead): the same stock beach photo twice; labels "Kilometers Of / Merchant"; a meaningless icon; a route that does not match its line. Its maps are the best part.
- Design bakeoff: 0 of 3 (ended 12:04) and 0 of 2 (ended 12:08). Cause: the model lane returned empty replies (MUNGURA, 12:18).

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- `juju make` runs: 4 DONE, 4 FAILED, 24 HOLD. Newest DONE: strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix).
- The 15-minute film and the 60-second pilot are not in the `juju make` run record.
- Shot step: the compiler header says "Zero LLM calls", and the pipeline default is off (MUNGURA, code read, 10:09). The 60-second pilot used a live model as director (MUNGURA, 11:01). The 15-minute film has not been rebuilt.
- 15-minute film "Why Pure Silence…" (Juju Lite, 15 m 26 s), audit by MUNGURA, TEHUTI agrees: 24 of 199 shots show a green "missing picture" triangle; only 7 have a real picture. The 35% picture rule gives a warning only, so the film passed. 78 of 199 beats are 3-box diagrams split at commas. Lines with no number get fake "Stage I / II / Peak" bars. Headlines are the first 7 words of a sentence. The look rotates in fixed order. Chapters 1, 3, 5 and 6 each open at the same kitchen table. Quality checks cover loudness, black frames and word match, not picture. The auditors did not listen to the voices.
- Motion check on the 15-minute film FAILED (lead, 10:11): 341 s of 926 s (37%) show no motion outside a planned hold. Not re-run since.
- 60-second pilot (MUNGURA, 11:01): 8 shots, 60.1 s, 854 by 480. Receipt: director live model, source live model, text share 25%, validation and motion checks passed. MUNGURA's eye: shot s05 (33.3 to 41.6 s) is a literal stick figure. His own rule "HARD ZERO-STICKMEN" forbids that. Shots s03 and s06 sit on the same edge. A counting reviewer approved what its own law rejects.
- Reference: 5 Dec 60 s SFE-KING proof (MUNGURA, lead): 9 shots, each planned by a model for its line, with a real papyrus, a scribe statue and a 3D monk. Ambi called it "an excellent start" (per MUNGURA). The 3D work was paused. The potion engine is not wired into Juju Lite.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document). A 32.5-minute film at 720p: about 50 minutes (lead). Not measured. Any stage edit re-renders the whole film.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Regression: scores rise then fall. Root cause not confirmed.
- Picture-to-word match: 23 of 60 on the last film. Fix not confirmed in any render.
- Research document: 13 candidate changes, none decided.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). The facts do not say whether the 15-minute film came from them.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- On disk: 60 skills, 25 rooms drawn, 35 decisions, 17 design-system entries.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run since 5 Dec.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text.
- Roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec 10:49) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed from the record.
- Last logs: MUNGURA 11:01 and 12:18; TEHUTI 10:10. The 12:18 log reports the iter1 bakeoff still running and four `claude -p` workers running at that time. Nothing after 12:18 is on record.
- Commits on main: none since 07:07. The facts do not name their authors.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

The ledger did not move between 10:35 and 14:38. The spend of the 11:01 pilot and the 12:04 to 12:18 bakeoff is not on record. No balance or spending cap is in the facts. Ambi called agent spend "useless" (6 Dec 21:42). No spending rule is on record since.

## Broken, blocked or open

- Checks: merged PRs 34 to 46 each show a FAILURE check (which one is unknown). Open PRs 29 to 33 show failing checks.
- Merges on main name branches not in the PR list. Not reconciled.
- Security: no review of the 6 Dec hardening commit is on record.
- **Design bakeoff, 0 of 3 and 0 of 2** (MUNGURA, 12:18): the model lane returned empty replies, mostly on shot s04 in all three systems. No design system has produced a shot under it. A retry or fallback lane is needed before any look comparison means anything (MUNGURA). iter1 was still running at 12:18; its result is not on record.
- **Stick figure in the 60-second pilot** (MUNGURA, 11:01): shot s05 breaks the no-stick-figure rule. No fix recorded.
- **Shot step fix** (lead, 10:11; MUNGURA, 11:01): a model plans each shot; a missing picture stops the render; the props list leaves the script prompt; a movement check must pass. The pilot passed its movement and missing-picture gates. The props change is not confirmed. The 15-minute film is not rebuilt.
- Movement: the 15-minute film fails its motion check (37%, lead).
- Taste: the 5,500-word script's hold caps (4.2 s and 16 s) conflict with King's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal. No lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). The cause of the single plate in the Vajra bell scene is inferred.
- Style conflicts across docs: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban Boska and Ronzino and lock Switzer. Identity files use them.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

- A human eye verdict on the 60-second pilot, especially shot s05 at 33.3 to 41.6 s (MUNGURA, 11:01). Not given.
- Whether the full 15-minute film is rebuilt the same way. No decision on record.
- The Inworld versus Google voice comparison is unjudged. The auditors did not listen. The lead leaves "Inworld was worse than Google" as Ambi's call (10:11).
- The 10:11 ask to paste the pilot brief into the Gemini thread is answered in part by the 11:01 pilot. The Gemini thread's own status is not on record.
- The asks from 6 and 7 Dec are older than 18 hours and not repeated, so they are dropped. No answer to them is on record.



































































# Sheet of 12:37 EAT, Tue 08 Dec 2026

## Changed since the last sheet

- This sheet: 12:37 EAT, Tue 08 Dec 2026. Last sheet: 10:35 EAT, same day.
- Main head unchanged: 81a797b0 (07:07). No new commits.
- Pull requests unchanged: 5 open, 32 merged, 9 closed.
- Ledger unchanged: $36.8558 over 13,745 calls. Rust unchanged: 69,391 lines in 17 crates.
- Film runs unchanged: 4 DONE, 4 FAILED, 24 HOLD. Finish check unchanged: 1 of 23 clauses true.
- Mac load now 9, 5, 5 (was 1, 2, 3). Agent transcripts written in the last 10 minutes: 0.
- New, reported by MUNGURA (11:01): the 15-minute film was rebuilt as a 60-second pilot with a live model in the shot seat. Its gate receipt is clean. His own eye finds a stick figure in one shot. No human verdict yet.
- New, MUNGURA (12:18): a three-design bakeoff ended 0 of 3 at 12:04. A rerun ended 0 of 2 at 12:08. Cause: the model returned empty replies. A new run started at 12:11 and was still running at 12:18.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- v1.0.0 to v1.0.4 merged (PRs 42 to 46). v1.0.5 to v1.1.4 are on main by commit title only. Nothing shows a test or render of them.
- Line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- 60-second pilot (MUNGURA, 11:01): receipt reports all gates passed, 8 of 8 shots reviewed, 0 missing pictures, 0 unplanned freezes, 100% word match. These are gate results. MUNGURA's eye disagrees on one shot (see below).
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov 13:51: code-drawn storyboard frames: "garbage".
- 24 Nov 20:57: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov 23:17: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 8 Dec (per TEHUTI): the Juju Lite films are "such terrible slop".

**Failed or weak**
- Three-seat taste vote: close to a coin flip (lead: 17 of 22 win or tie). It cannot hear a robotic but clean voice.
- Both held-out proofs failed their own keys (lead, 7 Dec).
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.
- Swahili coast film, 69 s (lead): the same stock beach photo twice; labels "Kilometers Of / Merchant"; a meaningless icon; a route that does not match its line. Its maps are the best part.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- `juju make` runs: 4 DONE, 4 FAILED, 24 HOLD. Newest DONE: strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix).
- The 15-minute film and the 60-second pilot are not in the `juju make` run record.
- Shot step: the compiler header says "Zero LLM calls", and the pipeline default is off (MUNGURA, code read, 10:09). The 60-second pilot used a live model as director (MUNGURA, 11:01). The 15-minute film has not been rebuilt.
- 15-minute film "Why Pure Silence…" (Juju Lite, 15 m 26 s), audit by MUNGURA, TEHUTI agrees: 24 of 199 shots show a green "missing picture" triangle; only 7 have a real picture. The 35% picture rule gives a warning only, so the film passed. 78 of 199 beats are 3-box diagrams split at commas. Lines with no number get fake "Stage I / II / Peak" bars. Headlines are the first 7 words of a sentence. The look rotates in fixed order. Chapters 1, 3, 5 and 6 each open at the same kitchen table. Quality checks cover loudness, black frames and word match, not picture. The auditors did not listen to the voices.
- Motion check on the 15-minute film FAILED (lead, 10:11): 341 s of 926 s (37%) show no motion outside a planned hold. Not re-run since.
- 60-second pilot (MUNGURA, 11:01): 8 shots, 60.1 s, 854 by 480. Receipt: director live model, source live model, text share 25%, validation and motion checks passed. MUNGURA's eye: shot s05 (33.3 to 41.6 s) is a literal stick figure. His own rule "HARD ZERO-STICKMEN" forbids that. Shots s03 and s06 sit on the same edge. A counting reviewer approved what its own law rejects.
- Reference: 5 Dec 60 s SFE-KING proof (MUNGURA, lead): 9 shots, each planned by a model for its line, with a real papyrus, a scribe statue and a 3D monk. Ambi called it "an excellent start" (per MUNGURA). The 3D work was paused. The potion engine is not wired into Juju Lite.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document). A 32.5-minute film at 720p: about 50 minutes (lead). Not measured. Any stage edit re-renders the whole film.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Regression: scores rise then fall. Root cause not confirmed.
- Picture-to-word match: 23 of 60 on the last film. Fix not confirmed in any render.
- Research document: 13 candidate changes, none decided.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). The facts do not say whether the 15-minute film came from them.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- On disk: 60 skills, 25 rooms drawn, 35 decisions, 17 design-system entries.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run since 5 Dec.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text.
- Roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec 10:49) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer at 12:37. Running agents are not confirmed from the record.
- MUNGURA reports at 12:18: the new bakeoff run is still running, and four `claude -p` workers are running.
- Last logs: MUNGURA 11:01 and 12:18; TEHUTI 10:10, whose motion check was still running when its session ended. The 10:09 and 10:10 audits changed no product code. Code changes since 10:11 are not stated.
- Commits on main: none since 07:07. The facts do not name their authors.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

The ledger did not move between 10:35 and 12:37. The spend of the 11:01 pilot and the 12:04 to 12:18 bakeoff is not on record. No balance or spending cap is in the facts. Ambi called agent spend "useless" (6 Dec 21:42). No spending rule is on record since.

## Broken, blocked or open

- Checks: merged PRs 34 to 46 each show a FAILURE check (which one is unknown). Open PRs 29 to 33 show failing checks.
- Merges on main name branches not in the PR list. Not reconciled.
- Security: no review of the 6 Dec hardening commit is on record.
- **Design bakeoff, 0 of 3 and 0 of 2** (MUNGURA, 12:18): the model lane returned empty replies, mostly on shot s04 in all three systems. No design system has produced a shot under it. A retry or fallback lane is needed before any look comparison means anything (MUNGURA).
- **Stick figure in the 60-second pilot** (MUNGURA, 11:01): shot s05 breaks the no-stick-figure rule. No fix recorded.
- **Shot step fix** (lead, 10:11; MUNGURA, 11:01): a model plans each shot; a missing picture stops the render; the props list leaves the script prompt; a movement check must pass. The pilot passed its movement and missing-picture gates. The props change is not confirmed. The 15-minute film is not rebuilt.
- Movement: the 15-minute film fails its motion check (37%, lead).
- Taste: the 5,500-word script's hold caps (4.2 s and 16 s) conflict with King's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal. No lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). The cause of the single plate in the Vajra bell scene is inferred.
- Style conflicts across docs: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban Boska and Ronzino and lock Switzer. Identity files use them.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

- A human eye verdict on the 60-second pilot, especially shot s05 at 33.3 to 41.6 s (MUNGURA, 11:01). Not given.
- Whether the full 15-minute film is rebuilt the same way. No decision on record.
- The Inworld versus Google voice comparison is unjudged. The auditors did not listen. The lead leaves "Inworld was worse than Google" as Ambi's call (10:11).
- The 10:11 ask to paste the pilot brief into the Gemini thread is answered in part by the 11:01 pilot. The Gemini thread's own status is not on record.
- The asks from 6 and 7 Dec are older than 18 hours and not repeated, so they are dropped. No answer to them is on record.




































































# Sheet of 10:35 EAT, Tue 08 Dec 2026

## Changed since the last sheet

- This sheet: 10:35 EAT, Tue 08 Dec 2026. Last sheet: 08:34 EAT, same day.
- Main head unchanged: 81a797b0 (07:07). No new commits since the last sheet.
- Pull requests unchanged: 5 open, 32 merged, 9 closed.
- Ledger unchanged: $36.8558 over 13,745 calls.
- Rust unchanged: 69,391 lines in 17 crates.
- Film runs unchanged: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov.
- Finish check unchanged: 1 of 23 clauses true.
- Mac load now 1, 2, 3 (was 2, 1, 1).
- New: two read-only audits of Juju Lite films, by MUNGURA (10:09) and TEHUTI (10:10). The lead's motion check on the 15-minute film failed (10:11). No code changed. Main finding: the shot step makes no model calls.
- Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- v1.0.0 to v1.0.4 merged (PRs 42 to 46). v1.0.5 to v1.1.4 are on main by commit title only. Nothing shows a test or render of them.
- Script-versus-heard line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).
- Dead-sound cap: the lead reports it held. The long-freeze cap was also reported as held, but the 10:11 motion check below contradicts that for the 15-minute film.

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov 13:51: code-drawn storyboard frames: "garbage".
- 24 Nov 20:57: script line "the sun gave nothing": "What kind of slop is that?" The judges that praised it are not trusted for taste.
- 24 Nov 23:17: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 8 Dec (per TEHUTI): the Juju Lite films are "such terrible slop".

**Failed or weak**
- Three-seat taste vote: close to a coin flip (17 of 22 win or tie, lead). It cannot hear a robotic but clean voice.
- Both held-out proofs failed their own keys (lead, 7 Dec).
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.
- **15-minute film "Why Pure Silence…"** (Juju Lite, 15 m 26 s; audit by MUNGURA, TEHUTI agrees): 24 of 199 shots show a green "missing picture" triangle. Only 7 shots have a real picture. The 35% rule gives a warning only, so the film passed. 78 of 199 beats are 3-box diagrams split at commas. Lines with no number get fake "Stage I / II / Peak" bars with random heights. Headlines are the first 7 words of a sentence, cut where they stop. The look rotates in fixed order, not by meaning. Chapters 1, 3, 5 and 6 each open at the kitchen table with the phone and the mug. The quality checks cover loudness, black frames and voice-to-word match, not what is on screen. The auditors did not listen to the voices.
- **Motion check FAILED on the same film** (lead, 10:11): 341 s of 926 s (37%) with no motion outside a planned hold. First freeze at 1 s. The film was marked QC-passed without this check.
- **Swahili coast film, 69 s** (lead): the same stock beach photo twice; labels "Kilometers Of / Merchant"; a red-and-blue diamond icon that means nothing; a Delhi to Alexandria route that does not match its line. Its maps are the best part (lead).
- **Reference: the 5 Dec 60 s SFE-KING proof** (MUNGURA, lead): 9 shots, each planned by a model for its line, with a real papyrus, a scribe statue and a 3D monk. Ambi called it "an excellent start" (per MUNGURA). The 3D work was paused after that. The potion engine is not wired into Juju Lite.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- `juju make` runs: 4 DONE, 4 FAILED, 24 HOLD. Newest DONE: strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix).
- The 15-minute Juju Lite film is not in the `juju make` run record.
- Shot step: the compiler's own header says "Zero LLM calls". The pipeline default is off (MUNGURA, code read).
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document).
- A 32.5-minute film at 720p: about 50 minutes (lead). Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Regression: scores rise then fall. Root cause not confirmed; no pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent; not confirmed in any render.
- Research document: 13 candidate changes, none decided.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). The facts do not say whether the audited 15-minute film came from them.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- On disk: 60 skills, 25 rooms drawn, 35 decisions, 17 design-system entries.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run since 5 Dec.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text.
- Roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec 10:49) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Commits up to 07:07 are on main. The facts do not name their authors.
- Last logs: MUNGURA 10:09 and TEHUTI 10:10, both read-only audits asked by Ambi. No product code changed. TEHUTI's log says its motion check was still running when its session ended. The lead's 10:11 result is the one on record.
- The fix sits in the builder lane (a Gemini thread). The lead and MUNGURA both say it has not started.
- Fifteen read-only research cards were written 21:43 to 21:46 on 7 Dec. Per the cards, no product code was changed.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Ambi called agent spend "useless" (6 Dec 21:42). No spending rule is on record since. The lead's pilot estimate: about 2 hours, $0 new voice cost, because the voice is saved.

## Broken, blocked or open

- Checks: merged PRs 34 to 46 each show a FAILURE check (which one is unknown). Open PRs 29 to 33 show failing checks.
- Merges on main name branches not in the PR list. Not reconciled.
- Security: no review of the 6 Dec hardening commit is on record.
- **Shot step (new):** no model plans the shots. Proposed fix (MUNGURA, TEHUTI, lead): a model picks a real picture and writes a viewer's label per shot; a missing picture stops the render; the props list leaves the script prompt; a movement check must pass before anything counts as done. Not started, not tested.
- **Movement (new):** 37% of the 15-minute film has no motion outside planned holds (lead, 10:11).
- Taste: the 5,500-word script's hold caps (4.2 s and 16 s) conflict with King's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal. No lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). Cause of the single plate in the Vajra bell scene is still inferred.
- Style conflicts across docs: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban Boska and Ronzino and lock Switzer. Identity files use them.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

- Paste into the Gemini thread (lead, 10:11): a 60-second pilot where a model plans each shot, missing pictures stop the render, the scriptwriter's prop list leaves the prompt, and the movement check must pass before anything counts as done.
- The Inworld versus Google voice comparison is unjudged. The auditors did not listen. The lead leaves "Inworld was worse than Google" as Ambi's call.
- The asks from 6 and 7 Dec are older than 18 hours and not repeated, so they are dropped. No answer to them is on record.





































































# Sheet of 08:34 EAT, Tue 08 Dec 2026

## Changed since the last sheet

- This sheet: 08:34 EAT, Tue 08 Dec 2026. Last sheet: 06:33 EAT, same day.
- Main head is now 81a797b0 (07:07). New since the last sheet: v1.1.3 (06:50, viewer eyebrows, title case, complete headlines, Check 2 and AAC headroom) and v1.1.4 (07:07, autopilot cap of 3 queued per channel, historical city gazetteer for engraved maps). Commit titles only. Not tested.
- Pull requests unchanged: 5 open, 32 merged, 9 closed. Merges on main still name branches not in the PR list. Not reconciled.
- Ledger unchanged: $36.8558 over 13,745 calls.
- Rust unchanged: 69,391 lines in 17 crates.
- Mac load now 2, 1, 1 (was 9, 13, 10).
- Film runs unchanged: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov.
- Finish check unchanged: 1 of 23 clauses true.
- Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer. No messages, worker reports or day-log entries this round.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- v1.0.0 to v1.0.4 merged (PRs 42 to 46). v1.0.5 to v1.1.4 are on main by commit title only; nothing shows a test or render of them.
- Script-versus-heard line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- Dead-sound and long-freeze caps: the lead reports they held.
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).
- Kreelux is the only recent live taste source (worker, 7 Dec).

**Ambi's refusals** (in his sense, not softened)
- 24 Nov 13:51: code-drawn storyboard frames: "garbage".
- 24 Nov 20:57: script line "the sun gave nothing": "What kind of slop is that?" The judges that praised it are not trusted for taste.
- 24 Nov 23:17: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.

**Failed or weak**
- Three-seat taste vote: close to a coin flip (17 of 22 win or tie, lead). It cannot hear a robotic but clean voice.
- Both held-out proofs failed their own keys (lead, 7 Dec).
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Newest DONE: strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document).
- A 32.5-minute film at 720p: about 50 minutes (lead). Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Regression: scores rise then fall. Root cause not confirmed; no pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent; not confirmed in any render.
- Research document: 13 candidate changes, none decided.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). No film from them in the facts.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run recorded since 5 Dec.
- Approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. Compiled prompt box fixed at 358 px over about 4,000 px of text.
- Roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec 10:49) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Commits up to 07:07 are on main. The facts do not name their authors.
- Last logs: MUNGURA and TEHUTI at 21:46 on 7 Dec. The lead's last card was 21:45 on 7 Dec. No log after that.
- Fifteen read-only research cards were written 21:43 to 21:46 on 7 Dec. Per the cards, no product code was changed.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged since the last sheet.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Ambi called agent spend "useless" (6 Dec 21:42). No spending rule is on record since.

## Broken, blocked or open

- Checks: merged PRs 34 to 46 each show a FAILURE check (which one is unknown). Open PRs 29 to 33 show failing checks.
- Security: no review of the 6 Dec hardening commit is on record.
- Taste: a 5,500-word script's hold caps (4.2 s and 16 s) conflict with King's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal; no lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). Cause of the single plate in the Vajra bell scene is still inferred.
- Style conflicts across docs: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban Boska and Ronzino and lock Switzer; identity files use them.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

- No open ask is in the facts this round.
- The asks from 6 and 7 Dec are older than 18 hours and not repeated, so they are dropped. No answer to them is on record.






































































# Sheet of 06:33 EAT, Tue 08 Dec 2026

## Changed since the last sheet

- This sheet: 06:33 EAT, Tue 08 Dec 2026 (facts). Last sheet: 04:31 EAT, same day.
- Main head is now fe431513, a merge of Juju Lite v1.1.2 (06:17). Commits added since the last sheet, newest first: v1.1.2 (06:17), stale preview fix (05:54), v1.1.0 edit schema and balance fix (05:48), v1.0.9 cinema craft (05:34), v1.0.8 pure spoken script engine (05:20). These are commit titles only. Not tested.
- Pull requests unchanged: 5 open, 32 merged, 9 closed. The merges on main name branches that are not in the PR list, which stops at 46. Not reconciled.
- Ledger: $36.8558 over 13,745 calls (was $36.5517 over 13,548). All 197 new calls are Inworld, adding $0.3041.
- Rust: 69,391 lines in 17 crates (was 69,413).
- Mac load (1, 5, 15 min): 9, 13, 10 (was 7, 4, 3).
- Film runs unchanged: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov.
- Finish check unchanged: 1 of 23 clauses true.
- Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer. No messages or worker reports in this round.

## What worked and what failed

**Worked** (judged by the one who ran it; no second reader)
- v1.0.0 to v1.0.4 merged (PRs 42 to 46). v1.0.5 to v1.1.2 are on main by commit title. Nothing shows a test or render of v1.0.5 onward.
- Script-versus-heard line-order check (lead's measure): found 120 of 120 swapped strips and flagged 0 of 120 good ones. It does not judge taste.
- Dead-sound and long-freeze caps: the lead reports they held.
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).
- Kreelux is the only recent live taste source (worker, 7 Dec).

**Ambi's standing refusals** (in his sense, not softened; profanity removed from quotes)
- 24 Nov 13:51: code-drawn storyboard frames: "garbage".
- 24 Nov 20:57: script line "the sun gave nothing": "What kind of slop is that?" The judges that praised it are not trusted for taste.
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.

**Failed or weak**
- Three-seat taste vote: close to a coin flip (17 of 22 win or tie, lead). It cannot hear a robotic but clean voice.
- Both held-out proofs failed their own keys (lead, 7 Dec).
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Seen earlier; not re-tested.
- RedSeal: seal routes 404; chat fails. Not re-tested.
- Hades skin resets on sign-in. Not re-tested.
- Mobile at 430 px: Computer and Settings hidden in the bottom bar. Not re-tested.
- Render profile revert: disputed. A worker says confirmed; TEHUTI says not.
- Chat: `/bro` double post (cause read in code, not reproduced). Literal bold markers show raw when bold holds italics (reproduced in node). Agent chats share one thread across channels (cause read, not fixed).

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Newest DONE: strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document).
- A 32.5-minute film at 720p: about 50 minutes (lead). Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- R-N3 90-second 480p test: the lead says it "looks clean" (6 Dec 21:32). No second check.
- Regression: scores rise then fall. Root cause not confirmed; no pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent; not confirmed in any render.
- Research document: 13 candidate changes, none decided.
- 4 films a day at 1080p: blueprint only.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8). No film from them in the facts.
- Film-harvest skill: 6 of 6 on its own self test, scored by its maker (25 Nov).

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1 to v1.1.2.
- 25 rooms drawn. No web suite run recorded since 5 Dec.
- Approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. Compiled prompt box fixed at 358 px over about 4,000 px of text.
- Roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout. One lead finding from 17:40 is still open.
- Blueprint items not built: scope checks, schema change, per-channel threads, seed fix, isolation test, seal reservations.
- Ideas (both read, 6 Dec): titles claimed by a channel stay in the Available list; the calendar anchors to the oldest video.

## Mac app and APK

- 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Commits up to 06:17 landed on main. The facts do not name the authors.
- Last logs: MUNGURA and TEHUTI at 21:46 on 7 Dec. The lead's last card was 21:45 on 7 Dec. No log after that.
- Fifteen read-only research cards were written 21:43 to 21:46 on 7 Dec. Per the cards, no product code was changed.

## Money spent on services

Total: $36.8558 over 13,745 calls (facts).
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT. Up from 458 ok and $3.9231 at 04:31; all of the new spend.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. The voice pot balance of $82.64 is one agent's reading of a file, not a fact.

## Broken, blocked or open

- Security: fix commit b22a3661 (6 Dec 18:34) is titled as hardening. The facts do not show it closes the lead's 17:40 findings. No review recorded.
- Checks: merged PRs 37 to 46 each show a FAILURE check (which one is unknown). Open PRs 29 to 33 show failing checks.
- Taste: a 5,500-word script's hold caps (4.2 s and 16 s) conflict with King's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal; no lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate held across a scene; red fallback colour on focal rings (code read). The cause for the single plate in the Vajra bell scene is still inferred; one query has not been run.
- Style conflicts across docs: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Label floors 22, 24 and 28 px. Version 0.9.7 against 0.8.
- Font rule: agent rules ban Boska and Ronzino and lock Switzer; identity files use them.
- Background: the direct-director doc bans cream; a world file needs it; the v1.1.2 title says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Powers routing for Atticus King, Three Pillars and Science Guy: not in the files read. Three Pillars figures come from one cited file, not re-measured.
- Map spec not rendered. Juju Bench: six files designed, not started.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: not reachable from the voice pipeline (last sheet). Commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Film-to-JSON and blueprint chart: not rendered.

## Waiting on Ambi

1. Watch the R-N3 90-second 480p test once and name the worst thing in it.
2. Decide the lead's proposal (6 Dec 21:47): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. No answer.
3. Say which server runs the app: Python juju-lite or Rust juju-serve. Asked 6 Dec. No answer.
4. Approve or deny the security fixes before the v1.0.0 tag. No review recorded.
5. Decide four architecture points: the taken-title name shown to the other person, the away-from-home link, and Supervisor chat per channel or per person.
6. Choose label names: Channel, Rule and Skill, or the current names.
7. Decide whether the guide tour, Guide & Tips switch and sign-in lockout go into a release.
8. Decide which font rule wins, and whether pure black or cream worlds apply.
9. Decide the Google Voice expiry fallback.
10. Set an agent spending rule. He called agent spend "useless" (6 Dec 21:42); none set since.
11. Give the go-ahead for the map spec's one 10-second 360p render and for the Juju Bench build. No answer.
12. Name the S-tier reference mapping for Atticus King, Three Pillars and Science Guy, or say where it lives. The cards found none.
13. Decide the hold-cap conflict before a 480p test of the 5,500-word script.
14. Decide literal versus non-literal cuts for Blacksite-style scenes.
15. Confirm the merges of v1.0.1 to v1.1.2, given failing checks on PRs 37 to 46, if he wants them kept.







































































# Sheet of 04:31 EAT, Tue 08 Dec 2026

## Changed since the last sheet

- This sheet: 04:31 EAT, Tue 08 Dec 2026 (facts). Last sheet: 02:30 EAT, same day.
- Main head is now d9d6a8cc (merge of Juju Lite v1.0.6, 03:47). Before it: d580f32d (v1.0.6, 03:47) and 9bc6e120 (live Claude Code chat brain, a real 1,079-video outliers list, four v1.0.5 engine tools wired, 02:42). These are commit titles only. Not tested.
- Pull requests unchanged: 5 open, 32 merged, 9 closed.
- Ledger unchanged: $36.5517 over 13,548 calls. No new paid calls.
- Finish check unchanged: 1 of 23 clauses true.
- Film runs unchanged: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov.
- Mac load (1, 5, 15 min): 7, 4, 3 (was 2, 3, 3).
- Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Fifteen read-only research cards were written 21:43 to 21:46 on 7 Dec by the lead and two workers. The last sheet dated the worker cards 6 Dec. The day log dates them 7 Dec, so 7 Dec is used. No product code was changed, per the cards.
- The cards find no routing for Atticus King, Three Pillars or Science Guy in the files they read. Three Pillars figures come from one cited file that was not re-measured (the lead).
- The plate-picker cause is read from code. The cause for the single plate in the Vajra bell scene is still inferred. One plate_ledger query has not been run.

## What worked and what failed

**Worked** (judged by the one who ran it; no second reader)
- v1.0.0 to v1.0.4 merged (PRs 42 to 46). v1.0.5 and v1.0.6 are on main. Nothing in the messages shows a test or render of either.
- Script-versus-heard line-order check (lead's measure): found 120 of 120 swapped strips and flagged 0 of 120 good ones. It does not judge taste.
- Dead-sound and long-freeze caps: the lead reports they held.
- Juju Lite v1.0.4 HyperFrames engine and live Google voice test: 3.7 minutes of proof, the lead's claim.
- Kreelux is the only recent live source for taste (worker, 7 Dec). Riley Brown material is mostly archived. No Ambi-dropped links from the last three weeks were found.

**Failed or weak**
- Three-seat taste vote: close to a coin flip (17 of 22 win or tie, largely by which opponent is drawn; lead). It cannot hear a robotic but clean voice.
- Both held-out proofs failed their own keys (lead, 7 Dec).
- The judge sources hold one Ambi refusal ("the sun gave nothing") and three praise rows (lead).
- The storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- Videos: 1080p render, voice mode and mic upload return 404. Seen earlier; not re-tested.
- RedSeal: seals route 404; chat fails. Not re-tested.
- Hades skin resets on sign-in. Not re-tested.
- Mobile at 430 px: Computer and Settings hidden in the bottom bar. Not re-tested.
- Render profile revert: disputed. A worker says confirmed; TEHUTI says not.
- Chat: `/bro` double post (cause read in code, not reproduced). Literal `**…**` shows raw when bold holds italics (reproduced in node). Agent chats share one thread across channels (cause read, not fixed).

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Newest DONE: strip-japan, 60 s, 0.008751 US. Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document).
- A 32.5-minute film at 720p: about 50 minutes (lead). Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- R-N3 90-second 480p test: the lead says it "looks clean" (21:32, 6 Dec). No second check.
- Regression: scores rise then fall. Root cause not confirmed. No pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent; not confirmed in any render.
- Research document: 13 candidate changes, none decided.
- Pipeline for 4 films a day at 1080p: blueprint only.
- Harvest: the 20-second film-harvest skill was judged 6 of 6 on its own self test by its maker (25 Nov, older).
- Ambi on the one-minute depiction (6 Dec, 08:03): "is very weak". Ambi on screen clutter and sound effects (6 Dec, 08:44): "too much shit on the screen at once" and "a mess".

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1 to v1.0.6.
- 25 rooms drawn. Web suite: no run recorded since 5 Dec.
- Approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. Compiled prompt box fixed at 358 px over about 4,000 px of text.
- Roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout (the lead's 17:40 finding stands; see Broken).
- Blueprint items not built: scope checks, schema change, per-channel threads, seed fix, isolation test, seal reservations.
- Ideas: titles claimed by a channel stay in the Available list. Calendar anchors to the oldest video (both read, 6 Dec).

## Mac app and APK

- Facts: 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33 all show a failing check. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Commits at 02:42 and 03:47 show work landed on main. The facts do not name the authors.
- Last logs: MUNGURA and TEHUTI 21:46 on 7 Dec. The lead's last card was 21:45 on 7 Dec. No log after that in the material.

## Money spent on services

Total: $36.5517 over 13,548 calls (facts). No change.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov.
- Inworld: 458 ok, 1 failed, $3.9231. Last ok 26 Nov.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. The voice pot balance of $82.64 is one agent's reading of a file, not a fact.

## Broken, blocked or open

- Security: fix commit b22a3661 (6 Dec, 18:34) is titled as hardening. The facts do not show it closes the lead's 17:40 findings. No review recorded.
- Checks on merged PRs 37 to 46: each shows a FAILURE check. Which check is unknown.
- Open PRs 29 to 33: failing checks.
- Taste: a 5,500-word script's hold caps (4.2 s and 16 s) conflict with King's 10 to 24 s held scenes (lead, h02).
- Literal versus non-literal cuts: the Blacksite rule is literal; no lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate held across a scene; red fallback colour on focal rings (code read).
- Style conflicts across docs: sentence-length limit 13.8 words in one rule text, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Label floors 22, 24 and 28 px. Version 0.9.7 versus 0.8.
- Font rule: agent rules ban Boska and Ronzino and lock Switzer; identity files use them.
- Background rule: the direct-director doc bans cream; a world file needs it.
- DeepSeek status: one source says retired, another says it is the default. Not checked live.
- Powers routing for Atticus King, Three Pillars and Science Guy: not in the files read.
- Map spec: not rendered. Juju Bench: six files designed, not started.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: not reachable from the voice pipeline. Expiry fallback needs a decision.
- Film-to-JSON and blueprint chart: not rendered.

## Waiting on Ambi

1. Watch the R-N3 90-second 480p test once and name the worst thing in it.
2. Decide the lead's proposal (6 Dec, 21:47): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. No answer.
3. Say which server runs the app: Python juju-lite or Rust juju-serve. Asked 6 Dec. No answer.
4. Approve or deny the security fixes before the v1.0.0 tag. No review recorded.
5. Decide the four architecture points: the taken-title name shown to the other person, the away-from-home link, and Supervisor chat per channel or per person.
6. Choose label names: Channel, Rule and Skill, or the current names. Not decided.
7. Decide whether the guide tour, Guide & Tips switch and sign-in lockout go into a release.
8. Decide which font rule wins, and whether pure black or cream worlds apply.
9. Decide the Google Voice expiry fallback.
10. Agent spend: called "useless" (21:42, 6 Dec). No spending rule set since.
11. Give the go-ahead for the map spec's one 10-second 360p render, and for the Juju Bench build. No answer.
12. Name the S-tier reference mapping for Atticus King, Three Pillars and Science Guy, or say where it lives. The cards found none.
13. Decide the hold-cap conflict before a 480p test of the 5,500-word script.
14. Decide literal versus non-literal cuts for Blacksite-style scenes.
15. Confirm the merges of v1.0.1 to v1.0.6, given failing checks on PRs 37 to 46, if he wants them.








































































# Sheet of 02:30 EAT, Tue 08 Dec 2026

## Changed since the last sheet

- Time of this sheet: 02:30 EAT, Tue 08 Dec 2026 (facts). Last sheet 00:30 EAT, Tue 08 Dec.
- Main head is now bd5ca11f (merge of Juju Lite v1.0.5, 02:12 EAT). Before it: 02be2ccc (feat, v1.0.5, 02:12), 4d9c9f76 (merge of PR 46, v1.0.4, 00:39), 90327175 (feat, v1.0.4, 00:39).
- PR 46 (v1.0.4) merged 21:39 UTC on 7 Dec (facts). Checks: FAILURE, SKIPPED, SUCCESS. The facts do not say which check failed.
- v1.0.5 (02be2ccc, merged): scoped 9-department skills, lexicon, Parakeet QC, REA fork, map-collage and UI overhaul. Nothing in the facts or messages shows a test or a render of it.
- Merged pull requests: 32 (was 31). Open: 5 (PRs 29 to 33). Closed: 9. Unchanged.
- Rust: 69,413 lines in 17 crates. Unchanged.
- Finish check: 1 of 23 clauses true (unchanged). Not done.
- Mac load (1, 5, 15 min): 2, 3, 3 (was 3, 4, 4).
- Agent transcripts written in the last 10 minutes: 0 (facts). The live agent page did not answer, so running agents are unknown.
- Paid ledger, skills (60), rooms (25), decisions (35), APK files (1) unchanged. Ledger: $36.5517 over 13,548 calls. No new paid calls.
- Ambi's words of 6 Dec still stand: the one-minute depiction "is very weak" (08:03); "too much shit on the screen at once" and sound effects "a mess" (08:44); agent spend "useless" (21:42).
- Plate picker and red circle (TEHUTI, 21:46 on 6 Dec): the single-plate cause is still inferred, pending one plate_ledger query. Not run.
- Lead's 17:40 to 17:57 security findings: fix commit b22a3661 (18:34) is titled "v1.0.0 security hardening". The facts do not show that it closes them. Not verified.

## What worked and what failed

**Worked (judged by the one who ran it; no second reader)**
- v1.0.0 to v1.0.4 merged to main (PRs 42 to 46); v1.0.5 is on main as bd5ca11f. Checks not all green; see Broken.
- UX sift (MUNGURA and TEHUTI, 18:36, 7 Dec): six of eight causes read in code. The lead says four of them landed by 20:12. Not reproduced live.
- Architecture blueprint (TEHUTI, 18:49, 7 Dec): read-only.
- Google Voice red-team (MUNGURA, 20:09, corrected 20:12): spec only.
- Taste research cards (read-only, 21:43 to 21:45, 7 Dec): Kreelux is the only recent live source; the free script-vs-heard line-order check found 120 of 120 swapped strips (lead's measure). The three-seat taste vote is close to a coin flip (lead's measure); it cannot see a robotic but clean voice.
- Powers routing map: 5 families, 18 identities. Atticus King, Three Pillars and Science Guy appear in none of the sources.
- Juju Lite v1.0.4 (PR 46) adds a HyperFrames motion engine and a live Google voice test with 3.7 minutes of proof. Measured by the lead's claim only; no second reader.

**Failed or weak**
- Videos: the 1080p render, voice mode and mic upload routes returned 404 on the live server (seen before PR 36). Not re-tested.
- RedSeal ideation chat: FAIL (09:27, 7 Dec). Seals route 404. Not re-tested.
- Hades skin resets to default after sign-in (09:29). Not re-tested.
- Mobile at 430 px: Computer and Settings hidden in the bottom bar (09:27). Not re-tested.
- Render profile revert: worker says confirmed; TEHUTI says not confirmed. Not settled.
- Chat: `/bro` double post (cause read in code, 18:36). Not reproduced.
- Chat: literal `**…**` shows raw when bold text holds italics (state.js:1260, reproduced in node, 20:09).
- Agent chats share one thread across channels (cause read, 18:49). Not fixed in the facts.
- Lead's own taste-vote measure: close to a coin flip; both held-out proofs failed their own keys (21:43, 7 Dec).

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan, 60 s, 0.008751 US. Newest HOLD: ottoman12f, 25 Nov 11:25.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document).
- A 32.5-minute film at 720p: about 50 minutes (lead). Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- R-N3 90-second 480p test: lead says it "looks clean" (21:32, 6 Dec). No second check.
- Regression (TEHUTI, 12:37, 6 Dec): scores rise then fall. Root cause not confirmed. No pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30, 6 Dec. Not confirmed in any render.
- Research document: 13 candidate changes, none decided.
- Wave 5 (PR 40), v1.0.2 VidRush recipe compiler (PR 44), v1.0.3 taste director and semantic plates (PR 45), v1.0.4 HyperFrames engine (PR 46), v1.0.5 skills and QC (main): none tested or rendered in any message.
- Videos pipeline for 4 a day at 1080p: blueprint only (TEHUTI, 20:12); session interrupted before final check.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1 to v1.0.5.
- 25 rooms drawn (facts).
- Web suite: no run recorded since 5 Dec.
- Approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. Compiled prompt box fixed at 358 px over about 4,000 px of text.
- Roundtable button icon-only at 390 px.
- Guide spec (MUNGURA, 17:46): six-stop tour, ten tips, Guide & Tips switch. Not built.
- Sign-in lockout: not built. Nothing limits wrong-password tries (lead, 17:40; TEHUTI, 17:44). Not confirmed as fixed by b22a3661.
- Blueprint (TEHUTI, 18:49): scope checks, schema change, thread resolver, seed fix, isolation test. Not built.
- Ideas: titles claimed by a channel stay in the Available list (read, 20:09).
- Calendar anchors to the oldest video (read, 20:09).

## Mac app and APK

- Facts: 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 10:49 UTC, 7 Dec) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33: all show a failing check; PR 29 mixed. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents unknown. Facts show 0 transcripts written in the last 10 minutes.
- Last logs: MUNGURA and TEHUTI 21:46 (6 Dec; routing map, Riley and Bradley cards, plate autopsy, J-Stack card). No log after 21:46 on 6 Dec in the material.

## Money spent on services

No change since the last sheet. Total $36.5517 over 13,548 calls (facts).

- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov.
- Inworld: 458 ok, 1 failed, $3.9231. Last ok 26 Nov.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger. The voice pot balance of $82.64 is the agent's reading of a file, not a facts-level figure.

## Broken, blocked or open

- Security: the lead's 17:40 to 17:57 findings (browser drives studio; `/media/` serves private files; default passwords; no login lockout; 154 old sessions). Fix commit b22a3661 exists; closure not verified.
- Checks on merged PRs 37 to 46: each shows a FAILURE check. Which check: unknown.
- Open PRs 29 to 33: failing checks.
- Videos: 1080p render, voice mode and mic upload 404. Not re-tested.
- RedSeal: seals route 404; chat fails on thumbnails and titles.
- Hades skin resets on sign-in.
- Mobile bottom bar at 430 px: Computer and Settings not reached.
- Render profile revert: worker and TEHUTI disagree.
- Chat `/bro` double post and doubled Scriptwriter reply: cause read; not reproduced.
- Mark-posted undo still missing (20:09).
- Google Voice: not reachable from the voice pipeline. Expiry fallback (vault inworld versus pot silent captions) needs a decision.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Regression: root cause not confirmed.
- Map spec: not rendered.
- Juju Bench: six files designed. Not started.
- Blueprint items not built: guide tour, Guide & Tips switch, sign-in lockout, per-channel threads, seal reservations, Google Voice wiring.
- Key storage: keys go to the Mac Keychain; the fallback file is scrambled, not encrypted. Copy line marked BLOCKED.
- Font conflict: AGENTS.md bans Boska and Ronzino and locks Switzer; identity files use them. Ambi must decide.
- Background conflict: direct.md bans cream; sfe-king.json needs it. Open.
- Sentence-length limit: 13.8 words in T-017 rule text, 18.0 in code. Reading level: "Grade-6" in AMBI-EAR.md, "10-year-old" in taste.py. Open.
- Label-size floors (22, 24, 28 px) and version strings (0.9.7 vs 0.8) conflict across docs. Open.
- Powers routing for Atticus King, Three Pillars and Science Guy: not in any source.
- Plate picker: zero-score plates not rejected; ties fall to path order; single-plate cause still inferred.
- Film-to-JSON and blueprint Mermaid chart: not rendered.

## Waiting on Ambi

1. How he is. The lead asked at 21:32 on 6 Dec. No answer. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. Asked 02:49 on 6 Dec. No answer.
3. Approve or deny the security fixes before v1.0.0 tag. The fix commit landed at 18:34; no review recorded.
4. Four decisions in the architecture blueprint: taken-title name shown to the other person; away-from-home link; Supervisor chat per channel or per person. Defaults exist; no answer recorded.
5. Choose label names: Channel, Rule and Skill, or the current "Vessels / Wards" and "channels / Rules". Not decided.
6. Decide whether the 6-card tour, Guide & Tips switch and sign-in lockout go into v1.0.0. None recorded.
7. Watch the 90-second R-N3 480p test once and name the worst thing in it.
8. Decide the lead's proposal (21:47, 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. None recorded.
9. Agent spend: called useless (21:42, 6 Dec). No rule set since.
10. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
11. Go-ahead for the Juju Bench build. None recorded.
12. Decide the Google Voice expiry fallback (vault inworld or pot silent captions). None recorded.
13. Font rule: which wins, AGENTS.md (Switzer only) or the identity files.
14. Background rule: pure black (direct.md) or the cream worlds (sfe-king.json).
15. Confirm the v1.0.1 to v1.0.5 merges (PRs 43 to 46 and main bd5ca11f), with failing checks on PRs 37 to 46, if he wants them.









































































# Sheet of 00:30 EAT, Tue 08 Dec 2026

## Changed since the last sheet

- Time of this sheet: 00:30 EAT, Tue 08 Dec 2026 (facts). Last sheet 22:29 EAT, Mon 07 Dec.
- Main head is now 0cc37493 (merge of PR 45, v1.0.3, 23:33 EAT). Before it: e73b0ca5 (feat, v1.0.3, 23:32), f59001d9 (merge of PR 44, v1.0.2, 21:19).
- PR 45 merged 20:33 UTC (facts). Checks: FAILURE, SKIPPED, SUCCESS. The facts do not say which check failed.
- Merged pull requests: 31 (was 30). Open: 5 (PRs 29 to 33). Closed: 9. Unchanged.
- Rust: 69,413 lines in 17 crates. Unchanged.
- Finish check: 1 of 23 clauses true (unchanged). Not done.
- Mac load (1, 5, 15 min): 3, 4, 4 (was 2, 3, 4).
- Agent transcripts written in the last 10 minutes: 0 (facts). The live agent page did not answer, so running agents are unknown.
- Paid ledger, skills (60), rooms (25), decisions (35), APK files (1) unchanged. Ledger: $36.5517 over 13,548 calls. No new paid calls.
- v1.0.3 (PR 45, merged): the lead's commit message lists a taste director, semantic plates, steady chapter voice, dual meters and YouTube-to-REAV. Nothing in the facts or messages shows a test or a render of it.
- Lead's 17:40 to 17:57 security findings: the lead lists them as fix-before-v1.0.0. Commit b22a3661 (18:34) is titled "v1.0.0 security hardening". The facts do not show that it closes them. Not verified.
- Plate picker and red circle (TEHUTI, 21:46): one Vajra bell scene drew random plates and a red ring. Causes read in code. The single-plate cause is still inferred, pending one query. The v1.0.3 commit lists "semantic plates" as a fix; not tested.
- Ambi's words of 6 Dec still stand: the one-minute depiction "is very weak" (08:03); "too much shit on the screen at once" and sound effects "a mess" (08:44); agent spend "useless" (21:42).
- Worker card series (21:44 to 21:45, read-only, no product code touched): five research cards on taste sources, JSON recipes, seat prompts, plate picking and links. Summaries under "What worked".

## What worked and what failed

**Worked (judged by the one who ran it; no second reader)**
- v1.0.0, v1.0.1, v1.0.2 and v1.0.3 merged to main (PRs 42, 43, 44, 45). Checks not all green; see Broken.
- Beginner copy pack (TEHUTI, 17:45): 45 cards written and word-checked. Wiring not reported.
- Guide UX spec (MUNGURA, 17:46): written. Not built or run.
- Name and security blueprint (MUNGURA, 17:57): about 40 renames, 8 security steps. Read from tests only; nothing run.
- UX sift (MUNGURA and TEHUTI, 18:36): six of eight causes read in code. Not reproduced live.
- Architecture blueprint (TEHUTI, 18:49): read-only.
- Google Voice red-team (MUNGURA, 20:09, corrected 20:12): spec only.
- Taste research cards (worker, 21:44 to 21:45, read-only):
  - Video JSON recipe: a validator should enforce schema, template blocklist and visual_mix summing to 100. Inferred from docs, not from a captured response.
  - J-Stack seat prompts: prefix sizes measured by calling `kit()`. A background-colour conflict found (direct.md bans cream; sfe-king.json needs it).
  - Science grammar and King gates: numbers recorded; Sciencephile, Veritasium and Lemmino not mined.
  - Plate picking: zero-score plates not rejected; ties fall to path order.
  - Powers routing map: 5 families, 18 identities. S-tier references (Atticus King, Three Pillars, Science Guy) appear in none of the sources.
  - Links search: Kreelux is the only recent live source. Riley Brown, Bradley and Cavill mostly dead ends.
- Mac load fell from 4 to 3 in the last minute reading (facts: 3, 4, 4 now).

**Failed or weak**
- Videos: the 1080p render, voice mode and mic upload routes returned 404 on the live server (seen before PR 36). Not re-tested.
- RedSeal ideation chat: FAIL (09:27). Seals route 404. Not re-tested.
- Hades skin resets to default after sign-in (09:29). Not re-tested.
- Mobile at 430 px: Computer and Settings hidden in the bottom bar (09:27). Not re-tested.
- Settings: seals route 404; Anthropic row repeats text; Codex CLI row shows no status (09:28).
- Render profile revert: worker says confirmed; TEHUTI says not confirmed (09:28). Not settled.
- New Video, Brew from Seal: zero seal rows (MUNGURA, 12:35). Not re-run.
- Chat: `/bro` double post (cause read in code, 18:36). Not reproduced.
- Chat: literal `**…**` shows raw when bold text holds italics (state.js:1260, reproduced in node, 20:09).
- Videos list: Approve button cut off (cause read, 18:36). Not reproduced live.
- Agent chats share one thread across channels (cause read, 18:49). Not fixed in the facts.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan, 60 s, 0.008751 US. Newest HOLD: ottoman12f, 25 Nov 11:25.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document).
- A 32.5-minute film at 720p: about 50 minutes (lead). Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- R-N3 90-second 480p test: lead says it "looks clean" (21:32, 6 Dec). No second check.
- Regression (TEHUTI, 12:37, 6 Dec): scores rise then fall. Root cause not confirmed. No pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30, 6 Dec. Not confirmed in any render.
- Map spec (worker, 19:27, 6 Dec): judged, not rendered.
- Research document: 13 candidate changes, none decided.
- Wave 5 (PR 40) adds a parametric 8-archetype engine. Not tested or rendered in any message.
- v1.0.2 adds a VidRush recipe compiler (PR 44). Not tested or rendered in any message.
- v1.0.3 (PR 45) adds a taste director, semantic plates and a steady chapter voice. Not tested or rendered in any message.
- Videos pipeline for 4 a day at 1080p: blueprint only (TEHUTI, 20:12); session interrupted before final check.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1, v1.0.2 or v1.0.3.
- 25 rooms drawn (facts).
- Web suite: no run recorded since 5 Dec.
- Approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. Compiled prompt box fixed at 358 px over about 4,000 px of text.
- Roundtable button icon-only at 390 px.
- Guide spec (MUNGURA, 17:46): six-stop tour, ten tips, Guide & Tips switch. Not built. Requires `sw.js` cache bump to v3.
- Sign-in lockout: not built. Nothing limits wrong-password tries (lead, 17:40; TEHUTI, 17:44). Not confirmed as fixed by b22a3661.
- Blueprint (TEHUTI, 18:49): scope checks, schema change, thread resolver, seed fix, isolation test. Not built.
- Ideas: titles claimed by a channel stay in the Available list (read, 20:09).
- Calendar anchors to the oldest video (read, 20:09).

## Mac app and APK

- Facts: 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 10:49 UTC) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33: all show a failing check; PR 29 mixed. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents unknown. Facts show 0 transcripts written in the last 10 minutes.
- Last logs: MUNGURA 21:46 (routing map and Riley, Bradley and Cavill cards); TEHUTI 21:46 (plate autopsy and J-Stack card); worker 21:45 (five taste cards).
- TEHUTI v1.0.2 video audit: interrupted 20:12, final state unconfirmed.

## Money spent on services

No change since the last sheet. Total $36.5517 over 13,548 calls (facts).

- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov.
- Inworld: 458 ok, 1 failed, $3.9231. Last ok 26 Nov.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger. The voice pot balance of $82.64 is the agent's reading of a file, not a facts-level figure.

## Broken, blocked or open

- Security: the lead's 17:40 to 17:57 findings (browser drives studio; `/media/` serves private files; default passwords; no login lockout; 154 old sessions). Fix commit b22a3661 exists; closure not verified.
- Checks on merged PRs 37 to 45: each shows a FAILURE check. Which check: unknown.
- Open PRs 29 to 33: failing checks.
- Videos: 1080p render, voice mode and mic upload 404. Not re-tested.
- RedSeal: seals route 404; chat fails on thumbnails and titles.
- New Video, Brew from Seal: zero seal rows (not re-run).
- Hades skin resets on sign-in.
- Mobile bottom bar at 430 px: Computer and Settings not reached.
- Render profile revert: worker and TEHUTI disagree.
- Roundtable button icon-only at 390 px.
- Chat `/bro` double post and doubled Scriptwriter reply: cause read; not reproduced.
- Mark-posted undo still missing (20:09).
- Google Voice: not reachable from the voice pipeline. Expiry fallback (vault inworld versus pot silent captions) needs a decision.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Regression: root cause not confirmed.
- Sound effects: 26 cues placed; code caps at 4.
- Map spec: not rendered.
- Juju Bench: six files designed. Not started.
- Blueprint items not built: guide tour, Guide & Tips switch, sign-in lockout, per-channel threads, seal reservations, Google Voice wiring.
- Key storage: keys go to the Mac Keychain; the fallback file is scrambled, not encrypted. Copy line marked BLOCKED.
- Font conflict: AGENTS.md bans Boska and Ronzino and locks Switzer; identity files use them. Ambi must decide.
- Background conflict: direct.md bans cream; sfe-king.json needs it. Open.
- Label-size floors (22, 24, 28 px) and version strings (0.9.7 vs 0.8) conflict across docs. Open.
- Powers routing for Atticus King, Three Pillars and Science Guy: not in any source.

## Waiting on Ambi

1. How he is. The lead asked at 21:32 on 6 Dec. No answer. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. Asked 02:49 on 6 Dec. No answer.
3. Approve or deny the security fixes before v1.0.0 tag. The fix commit landed at 18:34; no review recorded.
4. Four decisions in the architecture blueprint: taken-title name shown to the other person; away-from-home link; Supervisor chat per channel or per person. Defaults exist; no answer recorded.
5. Choose label names: Channel, Rule and Skill, or the current "Vessels / Wards" and "channels / Rules". Not decided.
6. Decide whether the 6-card tour, Guide & Tips switch and sign-in lockout go into v1.0.0. None recorded.
7. Watch the 90-second R-N3 480p test once and name the worst thing in it.
8. Decide the lead's proposal (21:47, 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. None recorded.
9. Agent spend: called useless (21:42, 6 Dec). No rule set since.
10. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
11. Go-ahead for the Juju Bench build. None recorded.
12. Decide the Google Voice expiry fallback (vault inworld or pot silent captions). None recorded.
13. Font rule: which wins, AGENTS.md (Switzer only) or the identity files. Needed before a cheap model picks fonts.
14. Background rule: pure black (direct.md) or the cream worlds (sfe-king.json).
15. Confirm the v1.0.1, v1.0.2 and v1.0.3 merges (PRs 43, 44, 45), with failing checks on PRs 37 to 45, if he wants them.










































































# Sheet of 22:29 EAT, Mon 07 Dec 2026

## Changed since the last sheet

- Time of this sheet: 22:29 EAT, Mon 07 Dec 2026 (facts). Last sheet 20:28 EAT, 7 Dec.
- Main head is f59001d9 (21:19, merge of PR 44, v1.0.2). Before it: aa69a4cd (feat, v1.0.2, 21:19), 83da3e9e (merge of PR 43, v1.0.1, 19:51), 82ceda6e (feat, v1.0.1, 19:50).
- PR 44 merged 18:19 UTC (facts). Checks: FAILURE, SKIPPED, SUCCESS. The facts do not say which check failed.
- Merged pull requests: 30 (was 29). Open: 5 (PRs 29 to 33). Closed: 9. Unchanged.
- Rust: 69,413 lines in 17 crates (was 68,780).
- Finish check: 1 of 23 clauses true (unchanged). Not done.
- Mac load (1, 5, 15 min): 2, 3, 4 (was 5, 5, 5).
- Agent transcripts written in the last 10 minutes: 0 (facts). The live agent page did not answer, so running agents are unknown.
- Paid ledger, skills (60), rooms (25), decisions (35), APK files (1) unchanged. Ledger: $36.5517 over 13,548 calls. No new paid calls.
- Lead's 17:40 to 17:57 security findings: the lead lists them as fix-before-v1.0.0. Commit b22a3661 (18:34) is titled "v1.0.0 security hardening". The facts do not show that it closes them. Not verified.
- Worker 18:36 UX sift (8 bugs): six causes confirmed in code by the worker; two inferred. Not reproduced live. The worker's 20:11 note corrected the D5 modal claim.
- TEHUTI blueprint (18:49): per-channel threads, one ownership check per route, `seal_reservations` table. Written, not built. The Mermaid chart was not rendered.
- MUNGURA Google Voice red-team (20:09, corrected 20:12): the Google Voice channel setting exists and nothing uses it. Voice pot balance $82.64 per the agent's read of a file (not a facts-level figure). Spec only.
- TEHUTI v1.0.2 video audit (20:12): session interrupted by Ambi during final edits. Final state not confirmed.
- Worker card series (21:44 to 21:45, read-only, no product code touched): five research cards on taste sources, JSON recipes, seat prompts, plate picking, and links. Summaries under "What worked".
- Ambi's words of 6 Dec still stand: the one-minute depiction "is very weak" (08:03); "too much shit on the screen at once" and sound effects "a mess" (08:44); agent spend "useless" (21:42).

## What worked and what failed

**Worked (judged by the one who ran it; no second reader)**
- v1.0.0, v1.0.1 and v1.0.2 merged to main (PRs 42, 43, 44). Checks not all green; see Broken.
- Beginner copy pack (TEHUTI, 17:45): 45 cards written and word-checked. Wiring not reported.
- Guide UX spec (MUNGURA, 17:46): written. Not built or run.
- Name and security blueprint (MUNGURA, 17:57): about 40 renames, 8 security steps. Read from tests only; nothing run.
- UX sift (MUNGURA 18:36, TEHUTI 18:36): six of eight causes read in code. Not reproduced live.
- Architecture blueprint (TEHUTI, 18:49): read-only.
- Google Voice red-team (MUNGURA, 20:09, corrected 20:12): spec only.
- Taste research cards (worker, 21:44 to 21:45, read-only):
  - Video JSON recipe: a validator should enforce schema, template blocklist and visual_mix summing to 100. Inferred from docs, not from a captured response.
  - J-Stack seat prompts: prefix sizes measured by calling `kit()`. A background-colour conflict found (direct.md bans cream; sfe-king.json needs it).
  - Science grammar and King gates: numbers recorded; Sciencephile, Veritasium and Lemmino not mined.
  - Plate picking: zero-score plates not rejected; ties fall to path order. Vajra bell cause still inferred.
  - Powers routing map: 5 families, 18 identities. S-tier references (Atticus King, Three Pillars, Science Guy) appear in none of the sources.
  - Links search: Kreelux is the only recent live source. Riley Brown, Bradley and Cavill mostly dead ends.
- Mac load fell from 5 to 2 over the period (facts).

**Failed or weak**
- Videos: the 1080p render, voice mode and mic upload routes returned 404 on the live server (seen before PR 36). Not re-tested.
- RedSeal ideation chat: FAIL (09:27). Seals route 404. Not re-tested.
- Hades skin resets to default after sign-in (09:29). Not re-tested.
- Mobile at 430 px: Computer and Settings hidden in the bottom bar (09:27). Not re-tested.
- Settings: seals route 404; Anthropic row repeats text; Codex CLI row shows no status (09:28).
- Render profile revert: worker says confirmed; TEHUTI says not confirmed (09:28). Not settled.
- New Video, Brew from Seal: zero seal rows (MUNGURA, 12:35). Not re-run.
- Chat: `/bro` double post (cause read in code, 18:36). Not reproduced.
- Chat: literal `**…**` shows raw when bold text holds italics (state.js:1260, reproduced in node, 20:09).
- Videos list: Approve button cut off (cause read, 18:36). Not reproduced live.
- Agent chats share one thread across channels (cause read, 18:49). Not fixed.
- Voice: the Google Voice channel setting is never used (read, 20:09).
- Plate picker and red circle (TEHUTI, 21:46): one Vajra bell scene drew random plates and a red ring. Causes read in code; the single-plate cause is inferred, pending one query.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan, 60 s, 0.008751 US. Newest HOLD: ottoman12f, 25 Nov 11:25.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document).
- A 32.5-minute film at 720p: about 50 minutes (lead). Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- R-N3 90-second 480p test: lead says it "looks clean" (21:32, 6 Dec). No second check.
- Regression (TEHUTI, 12:37, 6 Dec): scores rise then fall. Root cause not confirmed. No pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30, 6 Dec. Not confirmed in any render.
- Map spec (worker, 19:27, 6 Dec): judged, not rendered.
- Research document: 13 candidate changes, none decided.
- Wave 5 (PR 40) adds a parametric 8-archetype engine. Not tested or rendered in any message.
- v1.0.2 adds a VidRush recipe compiler (PR 44). Not tested or rendered in any message.
- Videos pipeline for 4 a day at 1080p: blueprint only (TEHUTI, 20:12); session interrupted before final check.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1 or v1.0.2.
- 25 rooms drawn (facts).
- Web suite: no run recorded since 5 Dec.
- Approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. Compiled prompt box fixed at 358 px over about 4,000 px of text.
- Roundtable button icon-only at 390 px.
- Guide spec (MUNGURA, 17:46): six-stop tour, ten tips, Guide & Tips switch. Not built. Requires `sw.js` cache bump to v3.
- Sign-in lockout: not built. Nothing limits wrong-password tries (lead, 17:40; TEHUTI, 17:44). Not confirmed as fixed by b22a3661.
- Blueprint (TEHUTI, 18:49): `scope.py`, schema change, thread resolver, seed fix, `test_isolation_v101.py`. Not built.
- Ideas: titles claimed by a channel stay in the Available list (read, 20:09).
- Calendar anchors to the oldest video (read, 20:09).

## Mac app and APK

- Facts: 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 13:49) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33: all show a failing check; PR 29 mixed. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents unknown. Facts show 0 transcripts written in the last 10 minutes.
- Last logs: MUNGURA 21:46 (routing map and Riley/Bradley/Cavill cards); TEHUTI 21:46 (plate autopsy and J-Stack card); worker 21:45 (five taste cards).
- TEHUTI v1.0.2 video audit: interrupted 20:12, final state unconfirmed.

## Money spent on services

No change since the last sheet. Total $36.5517 over 13,548 calls (facts).

- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov.
- Inworld: 458 ok, 1 failed, $3.9231. Last ok 26 Nov.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger. The voice pot balance of $82.64 is the agent's reading of a file, not a facts-level figure.

## Broken, blocked or open

- Security: the lead's 17:40 to 17:57 findings (browser drives studio; `/media/` serves private files; default passwords; no login lockout; 154 old sessions). Fix commit b22a3661 exists; closure not verified.
- Checks on merged PRs 37 to 44: each shows a FAILURE check. Which check: unknown.
- Open PRs 29 to 33: failing checks.
- Videos: 1080p render, voice mode and mic upload 404. Not re-tested.
- RedSeal: seals route 404; chat fails on thumbnails and titles.
- New Video, Brew from Seal: zero seal rows (not re-run).
- Hades skin resets on sign-in.
- Mobile bottom bar at 430 px: Computer and Settings not reached.
- Render profile revert: worker and TEHUTI disagree.
- Roundtable button icon-only at 390 px.
- Chat `/bro` double post and doubled Scriptwriter reply: cause read; not reproduced.
- Mark-posted undo still missing (20:09).
- Google Voice: not reachable from the voice pipeline. Expiry fallback (vault inworld versus pot silent captions) needs a decision.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Regression: root cause not confirmed.
- Sound effects: 26 cues placed; code caps at 4.
- Map spec: not rendered.
- Juju Bench: six files designed. Not started.
- Blueprint items not built: guide tour, Guide & Tips switch, sign-in lockout, per-channel threads, `seal_reservations`, `getNextAction` helper, Google Voice wiring.
- Mermaid chart in the architecture blueprint not rendered.
- Key storage: keys go to the Mac Keychain; the fallback file is scrambled, not encrypted. Copy line marked BLOCKED.
- Font conflict: AGENTS.md bans Boska and Ronzino and locks Switzer; identity files use them. Ambi must decide.
- Background conflict: direct.md bans cream; sfe-king.json needs it. Open.
- Label-size floors (22, 24, 28 px) and version strings (0.9.7 vs 0.8) conflict across docs. Open.
- Powers routing for Atticus King, Three Pillars and Science Guy: not in any source.

## Waiting on Ambi

1. How he is. The lead asked at 21:32 on 6 Dec. No answer. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. Asked 02:49 on 6 Dec. No answer.
3. Approve or deny the security fixes before v1.0.0 tag. The fix commit landed at 18:34; no review recorded.
4. Four decisions in the architecture blueprint: taken-title name shown to the other person; away-from-home link; Supervisor chat per channel or per person. Defaults exist; no answer recorded.
5. Choose label names: Channel, Rule and Skill or the current "Vessels / Wards" and "channels / Rules". Not decided.
6. Decide whether the 6-card tour, Guide & Tips switch and sign-in lockout go into v1.0.0. None recorded.
7. Watch the 90-second R-N3 480p test once and name the worst thing in it.
8. Decide the lead's proposal (21:47, 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. None recorded.
9. Agent spend: called useless (21:42, 6 Dec). No rule set since.
10. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
11. Go-ahead for the Juju Bench build. None recorded.
12. Decide the Google Voice expiry fallback (vault inworld or pot silent captions). None recorded.
13. Font rule: which wins, AGENTS.md (Switzer only) or the identity files. Needed before a cheap model picks fonts.
14. Background rule: pure black (direct.md) or the cream worlds (sfe-king.json).
15. Confirm the v1.0.1 and v1.0.2 merges (PRs 43, 44) with failing checks on PRs 37 to 44, if he wants them.











































































# Sheet of 20:28 EAT, Mon 07 Dec 2026

## Changed since the last sheet

- Now 08:15 EAT, Wed 25 Nov 2026 is NOT the time of this sheet. This sheet is at 20:28 EAT, Mon 07 Dec 2026 (facts), last sheet 18:27 EAT, 7 Dec.
- Main head is 83da3e9e (19:51, merge of PR 43, v1.0.1). Before it: 82ceda6e (feat, v1.0.1), b22a3661 and 04488ef0 (v1.0.0, merged 18:34 and 18:35).
- PR 43 merged 16:51 (facts). Its checks: CANCELLED, FAILURE, SKIPPED, SUCCESS. The facts do not say which check failed. Commit time (19:50) and merge time (16:51 UTC) are in different clocks; the facts give no reconciliation.
- Merged pull requests: 29 (was 27). Open: 5 (PRs 29 to 33). Closed: 9.
- PRs 42 and 43 merged since the last sheet. PR 42 checks: FAILURE, SKIPPED, SUCCESS. PR 42 merged 15:35 UTC.
- Rust: 68,780 lines in 17 crates (unchanged).
- Finish check: 1 of 23 clauses true (unchanged). Not done.
- Mac load (1, 5, 15 min): 5, 5, 5 (was 3, 3, 3).
- Paid ledger, skills (60), rooms (25), decisions (35), APK files (1) unchanged. Ledger: $36.5517 over 13,548 calls.
- Agent transcripts written in the last 10 minutes: 0 (facts). The live agent page did not answer, so running agents are unknown.
- Lead's 17:40 to 17:57 security audit (live server): any browser page on the Mac can drive the studio; `/media/` serves private files; default passwords active; no login lockout; 154 old sessions. The lead says fix before v1.0.0. A commit titled "v1.0.0 security hardening" (b22a3661, 18:34) exists. The facts do not show whether it closes these holes. Not verified.
- Worker 18:36 UX sift (8 bugs). Six causes confirmed in code by the worker; two inferred (doubled Scriptwriter reply, channel bleed on LOT). Reproduction not reported. The worker's 20:11 note says the D5 modal claim was wrong and corrected.
- Architecture blueprint (TEHUTI, 18:49): per-channel threads, one ownership check per route, `seal_reservations` table. Written, not built. The Mermaid chart was not rendered.
- Google Voice red-team (MUNGURA, 20:09, corrected 20:12): Google Voice channel setting exists, nothing uses it. Voice pot balance $82.64 per the agent (not $95). The 20:12 correction drops the modal-hotkey claim. Spec only.
- Ambi's words of 6 Dec still stand: the one-minute depiction "is very weak" (08:03); "too much shit on the screen at once" and sound effects "a mess" (08:44); agent spend "useless" (21:42).

## What worked and what failed

**Worked (judged by the one who ran it; no second reader)**
- v1.0.0 and v1.0.1 merged to main (PRs 42, 43). Checks not all green; see Broken.
- Beginner copy pack (TEHUTI, 17:45): 45 cards written and word-checked. Wiring not reported.
- Guide UX spec (MUNGURA, 17:46): written. Not built or run.
- Name and security blueprint (MUNGURA, 17:57): about 40 renames, 8 security steps. Reading of tests only; nothing run.
- UX sift (MUNGURA, 18:36): 6 of 8 causes read in code. Not reproduced live.
- Architecture blueprint (TEHUTI, 18:49): 174 lines, read-only.
- Google Voice red-team (MUNGURA, 20:09, corrected 20:12): spec only.

**Failed or weak**
- Videos: the 1080p render, voice mode and mic upload routes returned 404 on the live server (seen before PR 36). Not re-tested.
- RedSeal ideation chat: FAIL (09:27). Seals route 404. Not re-tested.
- Hades skin resets to default after sign-in (09:29). Not re-tested.
- Mobile at 430 px: Computer and Settings hidden in the bottom bar (09:27). Not re-tested.
- Settings: seals route 404; Anthropic row repeats text; Codex CLI row shows no status (09:28).
- Render profile revert: worker says confirmed; TEHUTI says not confirmed (09:28). Not settled.
- New Video, Brew from Seal: zero seal rows (MUNGURA, 12:35). Not re-run.
- Chat: `/bro` double post (cause read in code, 18:36). Not reproduced.
- Chat: literal `**…**` shows raw when bold text holds italics (state.js:1260, reproduced in node, 20:09).
- Videos list: Approve button cut off (cause read, 18:36). Not reproduced live.
- Agent chats share one thread across channels (cause read, 18:49). Not fixed.
- Voice: a Google Voice channel setting is never used (read, 20:09).

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan, 60 s, 0.008751 US. Newest HOLD: ottoman12f, 25 Nov 11:25.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document).
- A 32.5-minute film at 720p: about 50 minutes (lead). Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- R-N3 90-second 480p test: lead says it "looks clean" (21:32, 6 Dec). No second check.
- Regression (TEHUTI, 12:37, 6 Dec): scores rise then fall. Root cause not confirmed. No pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30, 6 Dec. Not confirmed in any render.
- Map spec (worker, 19:27, 6 Dec): judged, not rendered.
- Research document: 13 candidate changes, none decided.
- Wave 5 (PR 40) adds a parametric 8-archetype engine. Not tested or rendered in any message.
- Videos pipeline for 4 a day at 1080p: blueprint only (TEHUTI, 20:12); session interrupted before final check.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn (facts).
- Web suite: no run recorded since 5 Dec.
- Approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. Compiled prompt box fixed at 358 px over about 4,000 px of text.
- Roundtable button icon-only at 390 px.
- Guide spec (MUNGURA, 17:46): six-stop tour, ten tips, Guide & Tips switch. Not built. Requires `sw.js` cache bump to v3.
- Sign-in lockout: not built. Nothing limits wrong-password tries (lead, 17:40; TEHUTI, 17:44). Not confirmed as fixed by b22a3661.
- Blueprint (TEHUTI, 18:49): `scope.py`, schema change, thread resolver, seed fix, `test_isolation_v101.py`. Not built.
- Ideas: titles claimed by a channel stay in the Available list (read, 20:09).
- Calendar anchors to the oldest video (read, 20:09).

## Mac app and APK

- Facts: 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 13:49) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33: all show a failing check; PR 29 mixed. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents unknown. Facts show 0 transcripts written in the last 10 minutes.
- MUNGURA: last log 20:12 (Google Voice dossier corrected).
- TEHUTI: last log 20:12 (video pipeline audit, interrupted by Ambi during final edits).
- Worker: last message 20:11 (corrected D5 and List chip in the dossier).
- Lead: last message 17:57 (security blueprint).

## Money spent on services

No change since the last sheet. Total $36.5517 over 13,548 calls (facts).

- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov.
- Inworld: 458 ok, 1 failed, $3.9231. Last ok 26 Nov.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger. The voice pot balance of $82.64 is the agent's reading of a file, not a facts-level figure.

## Broken, blocked or open

- Security: the lead's 17:40 to 17:57 findings (browser drives studio; `/media/` serves private files; default passwords; no login lockout; 154 old sessions). Fix commit b22a3661 exists; closure not verified.
- Checks on merged PRs 37 to 43: each shows a FAILURE check. Which check: unknown.
- Open PRs 29 to 33: failing checks.
- Videos: 1080p render, voice mode and mic upload 404. Not re-tested.
- RedSeal: seals route 404; chat fails on thumbnails and titles.
- New Video, Brew from Seal: zero seal rows (not re-run).
- Hades skin resets on sign-in.
- Mobile bottom bar at 430 px: Computer and Settings not reached.
- Render profile revert: worker and TEHUTI disagree.
- Roundtable button icon-only at 390 px.
- Chat `/bro` double post and doubled Scriptwriter reply: cause read; not reproduced.
- Mark-posted undo still missing (20:09).
- Google Voice: not reachable from the voice pipeline. Expiry fallback (vault inworld versus pot silent captions) needs a decision.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Regression: root cause not confirmed.
- Sound effects: 26 cues placed; code caps at 4.
- Map spec: not rendered.
- Juju Bench: six files designed. Not started.
- Blueprint items not built: guide tour, Guide & Tips switch, sign-in lockout, per-channel threads, `seal_reservations`, `getNextAction` helper, Google Voice wiring.
- Mermaid chart in the architecture blueprint not rendered.
- Key storage: keys go to the Mac Keychain; the fallback file is scrambled, not encrypted (`llm_bridge.py:387-417`). Copy line marked BLOCKED.

## Waiting on Ambi

1. How he is. The lead asked at 21:32 on 6 Dec. No answer. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. Asked 02:49 on 6 Dec. No answer.
3. Approve or deny the security fixes before v1.0.0 tag. The fix commit landed at 18:34; no review recorded.
4. Four decisions in the architecture blueprint: taken-title name shown to the other person; away-from-home link; Supervisor chat per channel or per person. Defaults exist; no answer recorded.
5. Choose label names: Channel, Rule and Skill or the current "Vessels / Wards" and "channels / Rules". Not decided.
6. Decide whether the 6-card tour, Guide & Tips switch and sign-in lockout go into v1.0.0. None recorded.
7. Watch the 90-second R-N3 480p test once and name the worst thing in it.
8. Decide the lead's proposal (21:47, 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. None recorded.
9. Agent spend: called useless (21:42, 6 Dec). No rule set since.
10. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
11. Go-ahead for the Juju Bench build. None recorded.
12. Decide the Google Voice expiry fallback (vault inworld or pot silent captions). None recorded.
13. Confirm the v1.0.1 merge (PR 43) with failing checks on PRs 37 to 43, if he wants them.












































































# Sheet of 18:27 EAT, Mon 07 Dec 2026

## Changed since the last sheet

- Now 18:27 EAT, Mon 7 Dec 2026 (facts). Last sheet was at 16:27.
- Main head is c03560f0 (16:42): merge of PR 41, Wave 6 (Graphite stack bar, Linear 9-key speed, Grokbot voice law). Its feature commit is ecb5eef0.
- Since the last sheet, PR 41 merged. Its checks show one FAILURE, one SKIPPED, one SUCCESS. The facts do not say which check failed.
- Merged pull requests: 27 (was 26). Open: 5 (PRs 29 to 33, unchanged). Closed: 9.
- Rust: 68,780 lines in 17 crates (unchanged).
- Finish check: 1 of 23 clauses true (unchanged). Not done.
- Mac load (1, 5, 15 min): 3, 3, 3 (was 1, 2, 2).
- Paid ledger, skills (60), rooms (25), decisions (35) and APK files (1) are unchanged. Ledger: $36.5517 over 13,548 calls.
- Agent transcripts written in the last 10 minutes: 0 (facts). The live agent page did not answer, so running agents are unknown.
- Three guide and tips specs were written at 17:43 to 17:57 by MUNGURA and TEHUTI. Those are the copy pack, the guide UX spec and the name and security blueprint. Nothing was built or run (the reports say so).
- Lead's 17:40 to 17:57 security audit (reported on the live server): any browser page on the Mac can drive the studio; `/media/` serves the database, server log and spend ledger; default passwords are active; no login lockout; 154 old sessions never cleaned. The lead says these must be fixed before v1.0.0. Not yet fixed in any message.

## What worked and what failed

**Worked (judged by the one who ran it; no second reader)**
- Wave 3 verify (MUNGURA, 12:35, earlier): 32 of 33 checks pass. Local dictation returned in 1,403 ms. Superseded in part by PR 38 merge; not re-run.
- Pre-launch blueprint (MUNGURA, 15:55): most wanted features already exist in code (Cmd+K, j/k/a/r, optimistic approve, always-gated upload, 9-pip bar). Code read only; nothing run.
- Beginner copy pack (TEHUTI, 17:45): 45 cards written and checked by word counts, against real labels. Not wired.
- Guide UX spec (MUNGURA, 17:46): written, self-reviewed. Not built or run.
- Name and security blueprint (lead, 17:57): about 40 renames and 8 security steps, with a proposed 10-case test file. Reading of tests only; nothing run.

**Failed or weak**
- Videos: the 1080p render, voice mode and mic upload routes returned 404 on the live server (seen before PR 36). Not re-tested.
- RedSeal ideation chat: FAIL (09:27). No thumbnails. Seals route 404. Not re-tested.
- Hades skin resets to default after sign-in (reproduced twice, 09:29). Not re-tested.
- Mobile at 430 px: Computer and Settings hidden in the bottom bar (09:27). No tap route confirmed.
- Settings: seals route 404 on every load; Anthropic row repeats text; Codex CLI row shows no status (09:28).
- Render profile revert: the worker says confirmed; TEHUTI's log says not confirmed (09:28). Not settled.
- New Video, Brew from Seal: zero seal rows (MUNGURA, 12:35). Reported, not re-run.
- Ambi's words of 6 Dec still stand: the one-minute-three-second depiction "is very weak" (08:03); "too much shit on the screen at once" and sound effects "a mess" (08:44); agent spend "useless" (21:42).

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan, 60 s, 0.008751 US. Newest HOLD: ottoman12f, 25 Nov 11:25.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document).
- A 32.5-minute film at 720p: about 50 minutes (lead). Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- R-N3 90-second 480p test: lead says it "looks clean" (21:32, 6 Dec). No second check.
- Regression (TEHUTI, 12:37, 6 Dec): scores rise then fall. Root cause not confirmed. No pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30, 6 Dec. Not confirmed in any render.
- Map spec (worker, 19:27, 6 Dec): judged, not rendered.
- Research document: 13 candidate changes, none decided.
- Wave 5 (PR 40) adds a parametric 8-archetype engine. Not tested or rendered in any message.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec).
- 25 rooms drawn (facts).
- Web suite: no run recorded since 5 Dec.
- Approvals banner shows machinery counters at rest (Beats 100%, cache 100%, Rules 7, Bugs 0). TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Account page shows storage location and hashing method. People page shows a port and renderer cap. Two password forms on one page.
- Agent modal: Lessons and Memory summaries cut mid-word. Compiled prompt box fixed at 358 px over about 4,000 px of text.
- Roundtable button icon-only at 390 px (worker, 09:37).
- Blueprint (MUNGURA, 15:55): add one `getNextAction` helper; next-action logic duplicated across six buttons. Not built.
- Guide spec (MUNGURA, 17:46): six-stop welcome tour, ten tips, a Guide & Tips switch in Settings. Not built. Spec requires a `sw.js` cache bump to v3 before paired phones see it.
- Sign-in lockout: not built. Nothing limits wrong-password tries today (lead, 17:40; TEHUTI, 17:44).

## Mac app and APK

- Facts: 1 APK file built. No record of a shipped build. No Mac app build is named.
- PR 39 (merged 13:49) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33: PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents unknown. Facts show 0 transcripts written in the last 10 minutes.
- Lead: last message 17:57 (security blueprint written).
- Worker: last message 17:46 (guide spec written).
- TEHUTI: last message 17:45 (copy pack written).
- MUNGURA: last message 17:57 (blueprint written); its 17:46 guide spec and 17:57 audit are the last build reports.

## Money spent on services

No change since the last sheet. Total $36.5517 over 13,548 calls (facts).

- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov.
- Inworld: 458 ok, 1 failed, $3.9231. Last ok 26 Nov.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger.

## Broken, blocked or open

- Security (lead, 17:41, live server): any browser page on the Mac can drive the studio; `/media/` serves private files; default passwords still active; no login lockout; 154 old sessions. Fixes proposed in the blueprint, not applied.
- Videos: 1080p render, voice mode and mic upload 404. Not re-tested.
- RedSeal: seals route 404; chat fails on thumbnails and titles.
- New Video, Brew from Seal: zero seal rows (MUNGURA, 12:35; not re-run).
- Hades skin resets on sign-in.
- Mobile bottom bar at 430 px: Computer and Settings not reached.
- Render profile revert: worker and TEHUTI disagree.
- Roundtable button icon-only at 390 px.
- PR 41 check FAILURE; PRs 37 to 40 also show a FAILURE check. Which check: unknown.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Regression: root cause not confirmed.
- Sound effects: 26 cues placed; code caps at 4.
- Map spec: not rendered.
- Juju Bench: six files designed. Not started.
- Blueprint items not built: `getNextAction` helper, `a` key opening the confirm, Shift+K for catch-up, Shift+R for re-render, `voice_lint`, `→ Rule` button, the 6-card tour, the Guide & Tips switch, sign-in lockout.
- Key storage: keys go to the Mac Keychain; fallback file is scrambled, not encrypted (`llm_bridge.py:387-417`). Copy line marked BLOCKED.

## Waiting on Ambi

1. How he is. The lead asked at 21:32 on 6 Dec. No answer. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. Asked at 02:49 on 6 Dec. No answer.
3. Read the Juju Lite QA reports (09:27 to 09:37) and the Wave 3 verifier result, then choose which bugs to fix first. None recorded.
4. Approve the security fixes in the lead's 17:57 blueprint before v1.0.0. None recorded.
5. Choose the label names: Channel, Rule and Skill (worker's pick) or the current "Vessels / Wards" and "channels / Rules". Not decided.
6. Decide whether the 6-card tour, Guide & Tips switch and sign-in lockout go into v1.0.0. None recorded.
7. Watch the 90-second R-N3 480p test once and name the worst thing in it.
8. Decide the lead's proposal (21:47, 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. None recorded.
9. Agent spend: called useless (21:42, 6 Dec). No rule set since.
10. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
11. Go-ahead for the Juju Bench build. None recorded.
12. Confirm Wave 3 to Wave 6 merges to main (PRs 37 to 41, merged 07 Dec) are what he wants, given failing checks on each.













































































# Sheet of 16:27 EAT, Mon 07 Dec 2026

## Changed since the last sheet

- Now 16:27 EAT, Mon 7 Dec 2026 (facts). The last sheet was written at 14:26.
- Head of main is c46ad312, a merge at 15:10 of PR 40 (Wave 5, Rust v0.4.0: parametric 8-archetype engine, scene-cache patching, phone pairing). Commit a3d3b548 is the feature commit.
- Commit messages are claims, not verified. The lead, the worker and TEHUTI have not reported on PR 40.
- Merged pull requests: 26 (was 25). Open: 5 (PRs 29 to 33, unchanged). Closed: 9.
- PR 40 checks: one FAILURE, one SKIPPED, one SUCCESS. Merged at 12:10 UTC (facts). The facts do not say which check failed.
- Rust: 68,780 lines in 17 crates (was 66,045).
- Finish check: 1 of 23 clauses true (was 2 of 23). Not done.
- Mac load (1, 5, 15 min): 1, 2, 2 (was 3, 4, 4).
- Paid ledger, skill count, room count, decision count and APK count are unchanged: $36.5517 over 13,548 calls; 60 skills; 25 rooms; 35 decisions; 1 APK file.
- Agent transcripts written in the last 10 minutes: 0 (facts). The live agent page did not answer, so running agents are unknown.
- MUNGURA's 12:41 Wave 3 verify (32 of 33) and its uncommitted-changes note are superseded by PR 38 and PR 39 merging. Whether the Brew from Seal failure is fixed is not in the facts.
- Ambi's words of 6 Dec still stand (see below).

## What worked and what failed

**Worked (judged by the one who ran the check; no second reader)**
- Numbers tab: PASS with one minor issue (lead, 09:25). Throughput and Agent activity toggles match the API. Agent Utility shows All 26, Shipped 8, Skill 18. Minor: pills show zero and "Loading" until data arrives. TEHUTI logged the same verdict (09:27).
- Login and account (worker, 09:31): typed text stays in focus. Setup download works and reports no secrets.
- Agent modals (worker and TEHUTI, 09:37): run report works for Packaging Strategist, Outlier Scout and Video Editor. PASS with minor issues.
- Team chat (worker and TEHUTI, 09:37): inspector and specialist pills work at 1440 px. PASS with one minor issue at 390 px.
- Approvals (TEHUTI, 09:27): j/k movement and Request changes work. Approve path not tested.
- Composer clears on Enter in three DMs (TEHUTI, 09:28). Sending once is not confirmed.
- Wave 3 verifier (MUNGURA, 12:35): 32 of 33 checks pass. Local dictation returned a line in 1,403 ms. Reported by MUNGURA only.
- Pre-launch blueprint (MUNGURA, 15:55): most of the wanted features already exist in code (Cmd+K, j/k/a/r, optimistic approve, always-gated upload). Code read only; nothing run.

**Failed or weak**
- Videos (worker, 09:28; TEHUTI, 09:29): the 1080p render, voice mode and mic upload routes return 404 on the live server. Seen before PR 36 merged. Not re-tested since.
- RedSeal ideation chat (TEHUTI, 09:27): FAIL. No thumbnails in the reply. Table shows as raw text. A seals route returns 404. Rank 5 numbers changed between turns.
- Hades skin (worker and TEHUTI, 09:29): FAIL. The skin resets to default after sign-in. Reproduced on two logins. Not re-tested.
- Mobile at 430 px (TEHUTI, 09:27): Computer and Settings are hidden in the bottom bar. No tap route confirmed.
- Settings (worker, 09:28): pass with defects. A seals route returns 404 on every load. The Anthropic row repeats its text. The Codex CLI row shows no connection status.
- Render profile test (worker, 09:28): the worker reports the revert to 1080p confirmed. TEHUTI's log says the revert is not confirmed. Not settled.
- Wave 3 verifier (MUNGURA, 12:35): New Video, Brew from Seal shows zero seal rows. Open.
- Ambi's own words, still standing: the one-minute-three-second depiction "is very weak" (08:03, 6 Dec). "Too much shit on the screen at once" and sound effects "a mess" (08:44, 6 Dec). Agent spend "useless" (21:42, 6 Dec).

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. Down from 2 of 23 at the last sheet.
- Film runs: 4 DONE, 4 FAILED, 24 HOLD (facts, unchanged). None since 25 Nov. Newest DONE: strip-japan, 60 s, 0.008751 US. Newest HOLD: ottoman12f, 25 Nov 11:25.
- Render speed is not reconciled. The lead's `juju make` figure is 4.4 seconds per film second. The research document says 1.32 times real time at 720p.
- A 32.5-minute film at 720p: about 50 minutes for the job (lead). 1080p: estimated 45 to 60 minutes. Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- R-N3 90-second 480p test: the lead says it "looks clean" (21:32, 6 Dec). No second check. 92 shots, 71 use a picture, but only 21 different pictures.
- Forget90: 6 real images in 396 shots. 61 of 141 reel-1 shots are filler.
- Regression (TEHUTI, 12:37, 6 Dec): scores rise then fall. Root cause not confirmed. No pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30, 6 Dec. Not confirmed in any render.
- Map spec (worker, 19:27, 6 Dec): 12 starting values for a black-and-white map style, 1920×1080, 24 fps. Judged, not rendered.
- Research document: 13 candidate changes, each with one keep-or-kill test. Nothing decided.
- Wave 5 (PR 40) adds a parametric 8-archetype engine and scene-cache patching. Not tested or rendered in any message.

## Web app and rooms

- Juju Lite runs in a browser, tested at 1440 px and at 390 and 430 px (earlier QA, 6 to 7 Dec).
- 25 rooms drawn (facts).
- Web suite: no run recorded since 5 Dec. Not tested on the current head.
- Approvals banner shows machinery counters at rest (Beats 100%, cache 100%, Rules 7, Bugs 0). TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Account page shows a storage location and a hashing method on screen. People page shows a port and a renderer cap. Two password forms sit on one page.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text.
- Team chat roundtable button is icon-only at 390 px (worker, 09:37).
- Blueprint (MUNGURA, 15:55): add one `getNextAction` helper in approvals.js; the next-action logic is duplicated across six buttons. Three key fixes and a `voice_lint` are proposed. Not built.

## Mac app and APK

- Facts: 1 APK file built. No record of a shipped build. No Mac app build is named.
- PR 39 (10:49 merged, 13:49 merge) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33: PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown. Facts show 0 agent transcripts written in the last 10 minutes.
- Lead: last message 09:25. Numbers verdict done.
- Worker: last message 15:55 (blueprint, per the log). Stopped its loop after the team-chat slice at 09:37 earlier.
- TEHUTI: last log 09:37. Logged its QA slices, 09:27 to 09:37.
- MUNGURA: last report 15:55, blueprint written. Its 12:41 verify report is the last build report.

## Money spent on services

No change since the last sheet. Total $36.5517 over 13,548 calls (facts, unchanged).

- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov.
- Inworld: 458 ok, 1 failed, $3.9231. Last ok 26 Nov.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger. Wave 3 local dictation (Hex, Parakeet) runs on this Mac; no cost is recorded.

## Broken, blocked or open

- Videos: 1080p render, voice mode and mic upload return 404. Seen before PR 36. Not re-tested.
- RedSeal: seals route returns 404. Chat fails on thumbnails and titles.
- New Video, Brew from Seal: zero seal rows (MUNGURA, 12:35; reported, not re-run).
- Hades skin resets on sign-in.
- Send-once in chat: not confirmed.
- Mobile bottom bar at 430 px: Computer and Settings not reached. High, to confirm.
- Render profile revert: the worker and TEHUTI disagree.
- Roundtable button is icon-only at 390 px.
- Agent Utility shows zero counts while loading.
- PR 40 check FAILURE; PRs 37, 38, 39 each have a FAILURE check. Which check: unknown.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Regression: root cause not confirmed; no pinned baseline.
- Ken Burns: Wave 5 and Run 10 prompts ask for a 1.00 to 1.09 push on still plates. The King canon forbids this on stills.
- Sound effects: the receipt shows 26 cues placed. The code caps at 4.
- Map spec: not rendered.
- Juju Bench: six files designed. Not started.
- Research document: 15 internal rule conflicts (C1 to C19), unassigned.
- Blueprint items not built: `getNextAction` helper, the `a` key opening the confirm, Shift+K for catch-up, Shift+R for re-render, `voice_lint`, and the `→ Rule` button.

## Waiting on Ambi

1. How he is. The lead asked at 21:32 on 6 Dec. No answer. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. Asked at 02:49. No answer.
3. Read the Juju Lite QA reports from 09:27 to 09:37 and the Wave 3 verifier result, then choose which bugs to fix first. None recorded.
4. Watch the 90-second R-N3 480p test once and name the worst thing in it.
5. Decide the lead's proposal (21:47, 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. None recorded.
6. Agent spend: called useless (21:42, 6 Dec). No rule set since.
7. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
8. Go-ahead for the Juju Bench build. None recorded.
9. Confirm the Wave 3 and Wave 5 merges to main (PRs 37 to 40, merged 07 Dec) are what he wants, given failing checks on each.
10. Choose the label names: the blueprint asks Channel, Rule and Skill in labels, but the app uses "Vessels / Wards" and "channels / Rules". Pick one. Not decided.
11. Say "send it" to post the face note to jj-potion. Not sent.














































































# Sheet of 14:26 EAT, Mon 07 Dec 2026

## Changed since the last sheet

- Now 14:26 EAT, Mon 7 Dec 2026. The last sheet was written at 10:12.
- Head of main is now 7239de79, a merge at 13:49 of PR 39. Commits since the last sheet: PR 37 (08:32, Juju SEALS 0.8.1, 36 slash commands, 30m LOT engine), PR 38 (09:46, REAV Bridge, Hex/Parakeet voice dictation, Videos cockpit, 12-tab Settings), PR 39 (10:49, VidRush gallery, REAV continuity, PWA/phone renderer, native Mac/APK builders). Commit messages are claims, not verified.
- Merged pull requests: 25 (was 22). Open: 5 (PRs 29 to 33, unchanged).
- PR 39 checks: one CANCELLED, one FAILURE, one SKIPPED, one SUCCESS. PR 38 and PR 37 each show one FAILURE. The facts do not say which check failed.
- Rust: 66,045 lines in 17 crates (was 65,098).
- Mac load (1, 5, 15 min): 3, 4, 4 (was 2, 2, 4).
- Paid ledger, skill count, room count, decision count and APK count are unchanged since 10:12.
- MUNGURA, 12:41: Wave 3 app changes are uncommitted against HEAD e93ca500. Its verifier ran at 12:35: 32 of 33 checks pass. The one failure: New Video, Brew from Seal shows zero seal rows, while the API roundtrip passes. Reported by MUNGURA, not re-run here.
- Ambi's own words still standing from 6 Dec (see below).

## What worked and what failed

**Worked (judged by the one who ran the check; no second reader)**
- Numbers tab: PASS with one minor issue (lead, 09:25). Throughput and Agent activity toggles match the API. Agent Utility shows All 26, Shipped 8, Skill 18. Minor: pills show zero and "Loading" until data arrives.
- Login and account (worker, 09:31): typed text stays in focus. Setup download works and reports no secrets.
- Agent modals (worker and TEHUTI, 09:37): run report works for Packaging Strategist, Outlier Scout and Video Editor. PASS with minor issues.
- Team chat (worker and TEHUTI, 09:37): inspector and specialist pills work at 1440 px. PASS with one minor issue at 390 px.
- Approvals (TEHUTI, 09:27): j/k movement and Request changes work. Approve path not tested.
- Composer clears on Enter in three DMs (TEHUTI, 09:28). Sending once is not confirmed.
- Wave 3 verifier (MUNGURA, 12:35): 32 of 33 checks pass. Local dictation returned a line in 1,403 ms. Reported by MUNGURA only.

**Failed or weak**
- Videos (worker, 09:28; TEHUTI logged the same): the 1080p render, voice mode and mic upload routes return 404 on the live server. Seen before PR 36 merged. Not re-tested since.
- RedSeal ideation chat (TEHUTI, 09:27): FAIL. No thumbnails in the reply. Table shows as raw text. A seals route returns 404. Rank 5 numbers changed between turns.
- Hades skin (worker and TEHUTI, 09:29): FAIL. The skin resets to default after sign-in. Reproduced on two logins. Not re-tested.
- Mobile at 430 px (TEHUTI, 09:27): Computer and Settings are hidden in the bottom bar. No tap route confirmed.
- Settings (worker, 09:28): pass with defects. A seals route returns 404 on every load. The Anthropic row repeats its text. The Codex CLI row shows no connection status.
- Render profile test (worker, 09:28): the worker reports the revert to 1080p confirmed. TEHUTI's log says the revert is not confirmed. Not settled.
- Wave 3 verifier (MUNGURA, 12:35): New Video, Brew from Seal shows zero seal rows. Open.
- Ambi's own words, still standing: the one-minute-three-second depiction "is very weak" (08:03, 6 Dec). "Too much shit on the screen at once" and sound effects "a mess" (08:44, 6 Dec). Agent spend "useless" (21:42, 6 Dec).

## App engine and films

- Finish check: 2 of 23 clauses true. Not done.
- Film runs: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan, 60 s, 0.008751 US. Newest HOLD: ottoman12f, 25 Nov 11:25.
- Render speed is not reconciled. The lead's `juju make` figure is 4.4 seconds per film second. The research document says 1.32 times real time at 720p.
- A 32.5-minute film at 720p: about 50 minutes for the job (lead). 1080p: estimated 45 to 60 minutes. Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- R-N3 90-second 480p test: the lead says it "looks clean" (21:32, 6 Dec). No second check. 92 shots, 71 use a picture, but only 21 different pictures.
- Forget90: 6 real images in 396 shots. 61 of 141 reel-1 shots are filler.
- Regression (TEHUTI, 12:37, 6 Dec): scores rise then fall. Root cause not confirmed. No pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30, 6 Dec. Not confirmed in any render.
- Map spec (worker, 19:27, 6 Dec): 12 starting values for a black-and-white map style, 1920×1080, 24 fps. Judged, not rendered.
- Research document: 13 candidate changes, each with one keep-or-kill test. Nothing decided.
- Juju Lite size: 66,045 lines of Rust in 17 crates (facts). Python and JS counts from 02:49 are not updated.

## Web app and rooms

- Juju Lite runs in a browser, tested at 1440 px and at 390 and 430 px (earlier QA, 6 to 7 Dec).
- 25 rooms drawn (facts).
- Web suite: no run recorded since 5 Dec. Not tested on the current head.
- Approvals banner shows machinery counters at rest (Beats 100%, cache 100%, Rules 7, Bugs 0). TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Account page shows a storage location and a hashing method on screen. People page shows a port and a renderer cap. Two password forms sit on one page.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text.
- Team chat roundtable button is icon-only at 390 px (worker, 09:37).

## Mac app and APK

- Facts: 1 APK file built. No record of a shipped build. No Mac app build is named.
- The 13:48 commit (PR 39) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33: PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown. Facts show 0 agent transcripts written in the last 10 minutes.
- Lead: last message 09:25. Numbers verdict done. The 6-line face note for jj-potion waits for "send it".
- Worker: last message 09:37. Stopped its loop after the team-chat slice.
- TEHUTI: last log 09:37. Logged its QA slices, 09:27 to 09:37.
- MUNGURA: last report 12:41. Wave 3 built; verify 32 of 33. Its 15-minute watcher was deleted 21:42, 6 Dec.

## Money spent on services

No change since 10:12. Total $36.5517 over 13,548 calls (facts, unchanged).

- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov.
- Inworld: 458 ok, 1 failed, $3.9231. Last ok 26 Nov.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger. Wave 3 local dictation (Hex, Parakeet) runs on this Mac; no cost is recorded.

## Broken, blocked or open

- Videos: 1080p render, voice mode and mic upload return 404. Seen before PR 36. Not re-tested.
- RedSeal: seals route returns 404. Chat fails on thumbnails and titles.
- New Video, Brew from Seal: zero seal rows (MUNGURA, 12:35; reported, not re-run).
- Hades skin resets on sign-in.
- Send-once in chat: not confirmed.
- Mobile bottom bar at 430 px: Computer and Settings not reached. High, to confirm.
- Render profile revert: the worker and TEHUTI disagree.
- Roundtable button is icon-only at 390 px.
- Agent Utility shows zero counts while loading.
- PR 39 check CANCELLED; PRs 37, 38, 39 each have a FAILURE check. Which check: unknown.
- Wave 3 app changes are uncommitted (MUNGURA, 12:41).
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Regression: root cause not confirmed; no pinned baseline.
- Ken Burns: Wave 5 and Run 10 prompts ask for a 1.00 to 1.09 push on still plates. The King canon forbids this on stills.
- Sound effects: the receipt shows 26 cues placed. The code caps at 4.
- Map spec: not rendered.
- Juju Bench: six files designed. Not started.
- Research document: 15 internal rule conflicts (C1 to C19), unassigned.

## Waiting on Ambi

1. How he is. The lead asked at 21:32 on 6 Dec. No answer. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. Asked at 02:49. No answer.
3. Read the Juju Lite QA reports from 09:27 to 09:37 and the Wave 3 verifier result, then choose which bugs to fix first. None recorded.
4. Watch the 90-second R-N3 480p test once and name the worst thing in it.
5. Decide the lead's proposal (21:47, 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. None recorded.
6. Agent spend: called useless (21:42, 6 Dec). No rule set since.
7. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
8. Go-ahead for the Juju Bench build. None recorded.
9. Decide whether to commit the Wave 3 changes against HEAD e93ca500 (MUNGURA, 12:41).
10. Say "send it" to post the face note to jj-potion. Not sent.















































































# Sheet of 10:12 EAT, Mon 07 Dec 2026

## Changed since the last sheet

- Now 10:12 EAT, Mon 7 Dec 2026. The last sheet was written at 08:11.
- Head of main is now 5f7a7651, a merge at 10:00 of PR 36. Its commit (09:59) claims a Juju Lite UX rework, the full Seals catalog, a live scanner and a Rust 1080p pipeline. Those claims are the commit's, not verified.
- PR 36 checks: one FAILURE, one SKIPPED, one SUCCESS. The facts do not say which check failed.
- PR 36 merged after every QA run below. The QA results are on a build before PR 36. Not tested on the merged head.
- Merged pull requests: 22 (was 21). Open: 5 (PRs 29 to 33, unchanged).
- Rust: 65,098 lines in 17 crates (was 62,332).
- Mac load (1, 5, 15 min): 2, 2, 4 (was 1, 1, 2).
- Ambi asked for read-only QA of Juju Lite. The lead ran the Numbers tab. Workers ran the other slices, 09:12 to 09:37. TEHUTI logged them. No product files were edited, per the reports.
- No new film run, paid call or message from Ambi.

## What worked and what failed

**Worked (judged by the one who ran the check; no second reader)**
- Numbers tab: PASS with one minor issue (lead, 09:25). Throughput and Agent activity toggles match the API. Agent Utility shows All 26, Shipped 8, Skill 18, matching the craft status. Minor: pills show zero and "Loading" until data arrives. The earlier 96 vs 99 actions count was live drift.
- Login and account (worker, 09:31): typed text stays in focus. The setup download works and reports no secrets.
- Agent modals (worker and TEHUTI, 09:37): run report works for Packaging Strategist, Outlier Scout and Video Editor. PASS with minor issues.
- Team chat (worker and TEHUTI, 09:37): inspector and specialist pills work at 1440 px. PASS with one minor issue at 390 px.
- Approvals (TEHUTI, 09:27): j/k movement and Request changes work. Approve path not tested.
- Composer clears on Enter in three DMs (TEHUTI, 09:28). Sending once is not confirmed.

**Failed or weak**
- Videos (worker, 09:28; TEHUTI logged the same): the 1080p render, voice mode and mic upload routes return 404 on the live server. Seen before PR 36 merged. Not re-tested.
- RedSeal ideation chat (TEHUTI, 09:27): FAIL. No thumbnails in the reply. The table shows as raw text. A seals route returns 404. Rank 5 numbers changed between turns, after the agent had said it would not invent them.
- Hades skin (worker and TEHUTI, 09:29): FAIL. The skin resets to the default after sign-in. Reproduced on two logins.
- Mobile at 430 px (TEHUTI, 09:27): Computer and Settings are hidden in the bottom bar. No tap route to them was confirmed. Still to confirm. No verdict stated.
- Settings (worker, 09:28): pass with defects. A seals route returns 404 on every load. The Anthropic row repeats its text. The Codex CLI row shows no connection status.
- Render profile test (worker, 09:28): the worker set Library of Tehuti from 1080p to 720p and back. It reports the revert confirmed. TEHUTI's log says the revert is not confirmed. Not settled.
- Ambi's own words, still standing: the one-minute-three-second depiction "is very weak" (08:03, 6 Dec). "Too much shit on the screen at once" and sound effects "a mess" (08:44, 6 Dec). Agent spend "useless" (21:42, 6 Dec).

## App engine and films

- Finish check: 2 of 23 clauses true. Not done.
- Film runs: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan, 60 s, 0.008751 US. Newest HOLD: ottoman12f, 25 Nov 11:25.
- Render speed is not reconciled. The lead's `juju make` figure is 4.4 seconds per film second. The research document says 1.32 times real time at 720p.
- A 32.5-minute film at 720p: about 50 minutes for the job (lead). 1080p: estimated 45 to 60 minutes. Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- R-N3 90-second 480p test: the lead says it "looks clean" (21:32, 6 Dec). No second check. 92 shots, 71 use a picture, but only 21 different pictures. 12 of 22 get the same default box.
- Forget90: 6 real images in 396 shots. 61 of 141 reel-1 shots are filler.
- Regression (TEHUTI, 12:37, 6 Dec): scores rise then fall. Root cause not confirmed. No pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30, 6 Dec. Not confirmed in any render.
- Map spec (worker, 19:27, 6 Dec): 12 starting values for a black-and-white map style, 1920×1080, 24 fps. Judged, not rendered.
- Research document: 13 candidate changes, each with one keep-or-kill test. Its speed estimate (3.4 to 5.1 times real time) is its own. Nothing decided.
- Juju Lite size (worker, 02:49): 22,586 lines of Python, 18,166 of JS.

## Web app and rooms

- Juju Lite runs in a browser, tested at 1440 px and at 390 and 430 px.
- 25 rooms drawn.
- Web suite: no run recorded since 5 Dec. Not tested on the current head.
- Approvals banner shows machinery counters at rest (Beats 100%, cache 100%, Rules 7, Bugs 0). TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Account page shows a storage location and a hashing method on screen. People page shows a port and a renderer cap. Two password forms sit on one page.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text.

## Mac app and APK

- 1 APK built. No record of a shipped build. No Mac app build is named.
- Release lock stays closed until both suites pass on one build.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- The 71 of 71 test claim (5 Dec) is not verified on the current head.
- Open PRs 29 to 33: PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.
- Chrome runs waited about 10 minutes on slot locks shared with other QA runs.

## Agents running now

- The live agent page did not answer. Running agents are unknown. The facts show 0 agent transcripts written in the last 10 minutes.
- Lead: last message 09:25. Numbers verdict done. The 6-line face note for jj-potion waits for "send it".
- Worker: last message 09:37. It stopped its loop after the team-chat slice. Its 02:49 question (which server runs the app) is unanswered.
- TEHUTI: last log 09:37. Logged seven QA slices, 09:27 to 09:37.
- MUNGURA: last log 02:06. Judges a render only when Ambi pastes it. The 15-minute watcher was deleted 21:42, 6 Dec.

## Money spent on services

No change since 08:11. Total $36.5517 over 13,548 calls. QA did not click the roundtable, to avoid paid calls.

- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov.
- Inworld: 458 ok, 1 failed, $3.9231. Last ok 26 Nov. Was $6.7142 at 02:07; a ledger change, not new spend.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger.

## Broken, blocked or open

- Videos: 1080p render, voice mode and mic upload return 404. Seen before PR 36.
- RedSeal: seals route returns 404. Chat fails on thumbnails and titles.
- Hades skin resets on sign-in.
- Send-once in chat: not confirmed. Check the message list for one test message.
- Mobile bottom bar at 430 px: Computer and Settings not reached. High, to confirm.
- Render profile revert: the worker and TEHUTI disagree.
- Roundtable button is icon-only at 390 px.
- Agent Utility shows zero counts while loading.
- Approve path and Shift+K not tested.
- PR 36's failing check: unknown which.
- Two servers: Python juju-lite or Rust juju-serve. Not decided. Worker advises Python for the app layer and Rust for hot paths.
- Regression: root cause not confirmed; no pinned baseline; no decision rows for 3 to 6 Dec.
- Ken Burns: Wave 5 and Run 10 prompts ask for a 1.00 to 1.09 push on still plates. The King canon forbids this on stills.
- Sound effects: the receipt shows 26 cues placed. The code caps at 4.
- Text share: the code enforces 22%. No measured field.
- Belief file: the code does not read it. No 6 Dec request to turn on the LOT mystic language.
- Map spec: not rendered. Next step: one 10-second 360p take, then the motion check.
- Juju Bench: six files designed. Not started.
- Ledger: 35-call and 14,404-call readings. Cause unknown.
- Research document: 15 internal rule conflicts (C1 to C19), unassigned.

## Waiting on Ambi

1. How he is. The lead asked at 21:32 on 6 Dec. No answer. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. Asked at 02:49. No answer.
3. Read the seven Juju Lite QA reports and choose which bugs to fix first. None recorded.
4. Watch the 90-second R-N3 480p test once and name the worst thing in it.
5. Decide the lead's proposal (21:47, 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. None recorded.
6. Agent spend: called useless (21:42, 6 Dec). No rule set since.
7. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
8. Go-ahead for the Juju Bench build. None recorded.
9. Choose among TEHUTI's three fixes: pin a measured baseline, restore decision rows, wire the beliefs.
10. Pick the research document's first candidates, W2 and W3. Nothing decided.
11. Run #11's 08:44 instruction, 6 Dec, "execute, dont wait for my confirmation": no reply recorded.
12. Say "send it" to post the face note to jj-potion. Not sent.
















































































# Sheet of 08:11 EAT, Mon 07 Dec 2026

## Changed since the last sheet

- Now 08:11 EAT, Mon 7 Dec 2026. The last sheet was written at 06:10 the same day.
- Mac load (1, 5, 15 min): 1, 1, 2 (was 4, 2, 2).
- No new merge, pull request, commit, film run, paid call or message. The newest commit on main is c05ceae8 (04:34 EAT). The newest message is the worker's, at 02:49.
- The live agent page still did not answer. Running agents are unknown.
- The worker's 02:49 question, which server runs the app, is still unanswered.

## What worked and what failed

**Worked (measured or receipt)**
- Juju Lite is on main (PR 34, commits 587306dc to 60a0375c). The 02:06 warning that it was untracked is superseded. PR 34 checks: one FAILURE, one SKIPPED, one SUCCESS. The facts do not say which check failed. Not tested as a working app.
- Research document on Poteto, Linear and JStack, 783 lines, 9 parts. MUNGURA logged it at 02:06 and TEHUTI at 02:08. No code changed; nothing rendered. Quote check: 236 of 241 match saved sources. The lead reports the 5 misses are labelled examples or a principle name.
- The lead corrected two of its own claims. "Grok" was right. pstack had 4 new commits since 24 Nov, not 1,563.
- REAV study (lead, 23:56 on 6 Dec): 437 shots across three films, each paired with its spoken words. Bygone has one clear spoken word for 95 to 98% of shots. Two audits corrected 59 of 141 numbers. The sample is 2 of Bygone's 290 films and 1 of Three Pillars' 16. The lead recommends sorting the picture picker by the feeling tag already stored. Not built.
- R-N1 v2 receipt: blind score 87.8 (lead's figure; not re-run). King canon text matches the reference harvest byte for byte.

**Worked (by eye; lead's judgement, no second reader)**
- Wave 3 and wave 4 slices scored 52 to 72.
- R-N3 90-second 480p test "looks clean" (lead, 21:32 on 6 Dec). No one else has checked it.

**Failed or weak**
- Forget90: 6 real images in 396 shots; 61 of 141 reel-1 shots are filler from a build script.
- R-N3 test: 92 shots, 71 use a picture, but only 21 different pictures. 12 of 22 get the same default box.
- Regression (TEHUTI, 12:37 on 6 Dec): scores rise then fall. Root cause not confirmed. No pinned baseline.
- Ambi, 08:03 on 6 Dec: the one-minute-three-second depiction "is very weak". Ambi, 08:44: "too much shit on the screen at once"; sound effects "a mess".
- Ambi called agent spend useless (21:42 on 6 Dec).
- Not tested: bench pieces B1 to B3 and M_B1 to M_B3; motion check on new bench files; voice in any Potion clip; the 1080p speed target; anything on a real phone; the 20:30 picture-naming fix in any render.

## App engine and films

- Finish check: 2 of 23 clauses true. Not done.
- Film runs: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan, 60 s, 0.008751 US. The R-N3 test is a Potion render and is not in these counts.
- Render speed disagrees. The lead's `juju make` figure is 4.4 seconds per film second, one chunk at a time. The research document says 1.32 times real time at 720p. Not reconciled.
- A 32.5-minute film at 720p: about 24.5 minutes of render, about 50 minutes for the job (lead). 1080p uses a slow x264 setting; estimate 45 to 60 minutes on this Mac. Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Map spec (worker, 19:27 on 6 Dec): 12 starting values for a black-and-white map style, 1920×1080, 24 fps. Judged, not rendered.
- Research document: 13 candidate changes, each with one keep-or-kill measurement. Its speed estimate of 3.4 to 5.1 times real time is its own and not measured. Nothing decided.
- Juju Lite size (worker, 02:49): 22,586 lines of Python, 18,166 of JS. This supersedes the 17,093 figure.

## Web app and rooms

- 25 rooms drawn.
- Web suite: no run recorded since 5 Dec. Not tested on the current head.

## Mac app and APK

- 1 APK built. No record of a shipped build. No Mac app build is named in the messages.
- Release lock stays closed until both suites pass on one build.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- Head of main is c05ceae8 (PR 35 merge, 7 Dec 04:34 EAT). Its title is empty in the facts; its branch name says cats login and LOT 1080p. Checks: one FAILURE, one SKIPPED, one SUCCESS. The 71 of 71 test claim (5 Dec) is not verified on this head.
- Open pull requests 29 to 33. PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.

## Agents running now

- Live agent page: no answer at 08:11. Running agents are unknown.
- Lead: last message 02:06. Research document done. The 15 readers finished at 01:53 with 0 errors. Its request to commit Juju Lite is done. The 6-line face note to the jj-potion thread waits for "send it". The lead reports work on Ambi's list there (leaf zoom, lighter bar font, caption timing, four dark loops, lower breath sounds). Status unknown.
- Worker: last message 02:49. Answered the Rust and Python question and asked which server the app runs on. No answer.
- MUNGURA: last log 02:06. Judges a render only when Ambi pastes it in. The 15-minute watcher was deleted 21:42 on 6 Dec.
- TEHUTI: last log 02:08. Watcher stopped.

## Money spent on services

- DeepSeek: 7,287 ok, 23 refused or failed; last ok 29 Nov 02:25 EAT; $11.1336.
- OpenRouter: 5,574 ok, 49 refused or failed; last ok 28 Nov 18:45 EAT; $12.368.
- Google: 120 ok, 16 refused or failed; last ok 28 Nov 22:22 EAT; $8.7024.
- Inworld: 458 ok, 1 refused or failed; last ok 26 Nov 10:54 EAT; $3.9231. It was $6.7142 at 02:07. The facts do not explain the drop. It is a ledger change, not new spend.
- WaveSpeed: 6 ok, 2 refused or failed; last ok 25 Nov 11:24 EAT; $0.288.
- Unsettled: 0 ok, 9 refused or failed; $0.1365. Lead-test: 0 ok, 3 refused or failed; $0.00.

Total: $36.5517 over 13,548 calls. No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger.

## Broken, blocked or open

- Two servers: the launcher starts the Python juju-lite server (worker, 02:49). The Rust juju-serve crate is not wired in. Which one is meant to run is not decided. The worker advises keeping Python as the app layer, moving hot paths to Rust, and picking one server. Its advice, not decided.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30 on 6 Dec. Not confirmed.
- Regression: root cause not confirmed. No pinned baseline. No decision rows for 3 to 6 Dec.
- Ken Burns: Wave 5 and Run 10 prompts ask for a 1.00 to 1.09 push on still plates. The King canon forbids this on stills.
- Sound effects: the R-N1 v2 receipt shows 26 cues placed. The code caps at 4.
- Text share: the code enforces 22%. No measured field in the receipt.
- Belief file: the code does not read it. TEHUTI found no 6 Dec request to turn on the LOT mystic language.
- Map spec: not rendered. Next step: one 10-second 360p take, then the motion check.
- Juju Bench: six files designed. Not started.
- Ledger: 35-call and 14,404-call readings. Cause unknown.
- Wave 4 slice 02 covers 00:44 to 01:28, not the 45 to 90 second brief.
- Script seat says to pay off inside 12 seconds (REAV study). Three Pillars holds one promise for 28 minutes.
- Research document: 15 internal rule conflicts (C1 to C19), not yet assigned to owners.

## Waiting on Ambi

1. How he is. The lead asked on 21:32 on 6 Dec. No answer recorded. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. The worker asked at 02:49. No answer.
3. Watch the 90-second R-N3 480p test once and name the worst thing in it.
4. Decide the lead's proposal (21:47 on 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. No decision recorded.
5. Agent spend: called useless (21:42 on 6 Dec). No rule set since.
6. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
7. Go-ahead for the Juju Bench build. None recorded.
8. Choose among TEHUTI's three fixes: pin a measured baseline, restore decision rows, wire the beliefs.
9. Pick the research document's first candidates, W2 and W3. Nothing decided.
10. Run #11's 08:44 instruction on 6 Dec, "execute, dont wait for my confirmation": no reply recorded.
11. Say "send it" to post the 6-line face note to the jj-potion thread. Not sent.

















































































# Sheet of 06:10 EAT, Mon 07 Dec 2026

## Changed since the last sheet

- Now 06:10 EAT, Mon 7 Dec 2026. The last sheet was written at 04:09 EAT, same day.
- New merge: PR 35, merged 04:34 EAT. The facts do not give its title. Its branch name says cats login and LOT 1080p. Checks: FAILURE, SKIPPED, SUCCESS. Head of main is now c05ceae8.
- Pull requests: 5 open, 21 merged (was 20), 9 closed.
- Finish check: 2 of 23 clauses true (was 1). Not done.
- Mac load (1, 5, 15 min): 4, 2, 2 (was 2, 2, 4).
- Unchanged: paid calls and spend, film runs, 62,332 lines in 17 crates, 60 skills, 25 rooms, 35 decisions, 1 APK, attempts (581 kept, 76 reverted, 52 inconclusive). Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Juju Lite: PR 34 and commits 587306dc to 60a0375c are on main. The 02:06 warning that it was untracked is superseded.
- The worker's 02:49 question (which of two servers runs the app) is still unanswered.

## What worked and what failed

**Worked (measured or receipt)**
- Juju Lite is on main as a checkpoint. PR 34 checks: one FAILURE, one SKIPPED, one SUCCESS. The facts do not say which check failed. Not tested as a working app.
- Research document on Poteto, Linear and JStack: 783 lines. Quote check: 236 of 241 match saved sources. The worker says the 5 misses are labelled examples or a principle name.
- REAV study (lead, 23:56 on 6 Dec): 437 shots across three films, each paired with its spoken words. Bygone has one clear spoken word for 95 to 98% of shots. Two audits corrected 59 of 141 numbers. The sample is 2 of Bygone's 290 films and 1 of Three Pillars' 16. The lead recommends that Juju's picture picker sort by the feeling tag it already stores. Not built.
- R-N1 v2 receipt: blind score 87.8 (lead's figure; not re-run). Frame puller: 31 frames in 1.5 s on a 90-second test. King canon text matches the reference harvest byte for byte.

**Worked (by eye; lead's judgement, no second reader)**
- Wave 3 and wave 4 slices scored 52 to 72.
- R-N3 90-second 480p test "looks clean" (lead, 21:32 on 6 Dec). No one else has checked it.

**Failed or weak**
- Forget90, last film: 6 real images in 396 shots. 61 of 141 reel-1 shots are filler from a build script. Picture-to-word match 23 of 60 by eye (MUNGURA).
- R-N3 test: 92 shots, 71 use a picture, but only 21 different pictures. 12 of 22 pictures get the same default box. One is described as "a gourd-shaped vessel"; it is a seated figure seen from behind.
- Regression (TEHUTI, 12:37 on 6 Dec): scores rise then fall. Root cause not confirmed. No pinned baseline.
- Ambi, 08:03 on 6 Dec: the one-minute-three-second depiction "is very weak". Ambi, 08:44: "too much shit on the screen at once"; sound effects "a mess".
- Ambi called agent spend useless (21:42 on 6 Dec).
- Not tested: frames from bench pieces B1 to B3 and M_B1 to M_B3; motion check on new bench files; voice in any Potion clip; the 1080p speed target; anything on a real phone; the 20:30 picture-naming fix in any render; the worker's map spec.

## App engine and films

- Finish check: 2 of 23 true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan, 60 s, 0.008751 US. The R-N3 test is a Potion render and is not in these counts.
- Render speed disagrees. The lead's `juju make` figure: 4.4 seconds per film second, one chunk at a time. The research doc: 1.32 times real time at 720p. Not reconciled.
- 32.5-minute film at 720p: about 24.5 minutes of render, about 50 minutes for the whole job (lead).
- 1080p uses a slow x264 setting. Estimate 45 to 60 minutes on this Mac. Not measured.
- Any stage edit re-renders the whole film. The cache hashes the whole stage file (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Map spec (worker, 19:27 on 6 Dec): 12 starting values for a black-and-white map style, 1920×1080, 24 fps. Judged, not rendered.
- Research document: 13 candidate changes, each with one keep-or-kill measurement. The first two named are W2 (meaning gate) and W3 (capture bake-off). Its speed estimate of 3.4 to 5.1 times real time, if the main drawing tool is sped up, is its own and not measured. Nothing decided.
- Two servers exist: the Python juju-lite server and the Rust juju-serve crate. The worker reports the launcher starts the Python one. Which is meant to run is not decided.
- Juju Lite size (worker, 02:49): 22,586 lines of Python, 18,166 of JS. This supersedes the 17,093 figure of 02:06.

## Web app and rooms

- 25 rooms drawn.
- Web suite: no run recorded since 5 Dec. Not tested on the current head.

## Mac app and APK

- 1 APK built. No record of a shipped build.
- Release lock stays closed until both suites pass on one build.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- No Mac app build is named in the messages.
- Head of main is c05ceae8 (7 Dec 04:34 EAT). The 71 of 71 test claim (5 Dec) is not verified on this head.
- Open pull requests 29 to 33. PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.

## Agents running now

- Live agent page: no answer at 06:10. Running agents are unknown.
- Worker: last message 02:49. Finished the research doc at 02:06. Committed Juju Lite (PR 34). Current status not recorded.
- Lead: REAV study finished 23:56 on 6 Dec. Nothing sent to the jj-potion thread. Waiting for "send it" to post the 6-line face note.
- MUNGURA: last log 02:06 (research doc). Judges a render only when Ambi pastes it in. The 15-minute watcher was deleted 21:42 on 6 Dec.
- TEHUTI: last log 02:08 (auto-log of the research doc session). Watcher stopped.
- jj-potion thread: lead reports work on Ambi's list (leaf zoom, lighter bar font, caption timing, four dark loops, lower breath sounds). Status unknown.

## Money spent on services

- DeepSeek: 7,287 ok, 23 refused or failed; last ok 29 Nov 02:25 EAT; $11.1336.
- OpenRouter: 5,574 ok, 49 refused or failed; last ok 28 Nov 18:45 EAT; $12.368.
- Google: 120 ok, 16 refused or failed; last ok 28 Nov 22:22 EAT; $8.7024.
- Inworld: 458 ok, 1 refused or failed; last ok 26 Nov 10:54 EAT; $3.9231. It was $6.7142 at 02:07. The lead's correction reports the cut; the facts do not explain it. A ledger change, not new spend.
- WaveSpeed: 6 ok, 2 refused or failed; last ok 25 Nov 11:24 EAT; $0.288.
- Unsettled: 0 ok, 9 refused or failed; $0.1365. Lead-test: 0 ok, 3 refused or failed; $0.00.

Total: $36.5517 over 13,548 calls. No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger.

## Broken, blocked or open

- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30 on 6 Dec. Not confirmed by the thread.
- Regression: root cause not confirmed. No pinned baseline. No decision rows for 3 to 6 Dec.
- Two servers: which one runs the app is not decided.
- Render figures disagree: 4.4 s per film second (lead) against 1.32 times real time (research doc).
- Ken Burns: Wave 5 and Run 10 prompts ask for a 1.00 to 1.09 push on still plates. The King canon forbids this on stills.
- Sound effects: the R-N1 v2 receipt shows 26 cues placed. The code caps at 4.
- Text share: the code enforces 22%. No measured field in the receipt.
- Belief file: the code does not read it. TEHUTI found no 6 Dec request to turn on the LOT mystic language.
- Map spec: not rendered. Next step: one 10-second 360p take, then the motion check.
- Juju Bench: six files designed. Not started.
- Ledger: 35-call and 14,404-call readings. Cause unknown.
- Wave 4 slice 02 covers 00:44 to 01:28, not the 45 to 90 second brief.
- Script seat says to pay off inside 12 seconds (REAV study). Three Pillars holds one promise for 28 minutes.
- Research document: 15 internal rule conflicts (C1 to C19), not yet assigned to owners.
- PRs 30 to 33 show failing checks; PR 29 is mixed. PRs 34 and 35 each show one FAILURE.

## Waiting on Ambi

1. How he is. The lead asked on 21:32 on 6 Dec whether he is safe. No answer is recorded. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. The worker asked at 02:49. No answer.
3. Watch the 90-second R-N3 480p test once and name the worst thing in it.
4. Decide the lead's proposal (21:47 on 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. No decision recorded.
5. Agent spend: called useless (21:42 on 6 Dec). No rule set since.
6. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
7. Go-ahead for the Juju Bench build. None recorded.
8. Choose among TEHUTI's three fixes: pin a measured baseline, restore decision rows, wire the beliefs.
9. Pick the research document's first candidates, W2 and W3. Nothing decided.
10. Run #11's 08:44 instruction on 6 Dec, "execute, dont wait for my confirmation": no reply recorded.
11. Say "send it" to post the 6-line face note to the jj-potion thread. Not sent.


















































































# Sheet of 04:09 EAT, Mon 07 Dec 2026

## Changed since the last sheet

- Now 04:09 EAT, Mon 7 Dec 2026. The last sheet was written at 02:07 EAT, same day.
- Pull requests: 5 open, 20 merged, 9 closed. One new merge: PR 34 "ship Juju Lite 0.0.1 + Poteto/Linear/JStack engines & clean repo to main", merged 00:24 UTC, 7 Dec. Its check shows FAILURE, SKIPPED and SUCCESS. PR 34 is the first commit set for Juju Lite.
- Commits on main, new since 02:07 EAT: 587306dc (02:18, "checkpoint Juju Lite 0.0.1 working baseline"), e4d04306 (03:08, "wire Poteto, Linear & JStack statechart, beat gate, film log, enforcers & local-first UX"), 05859113 (03:21, "prune dead clutter, gitignore generated runs/caches, align working engines"), 592d4ff5 and 60a0375c (03:22 and 03:24, merge commits). Head of main: 60a0375c.
- Paid calls and spend: 13,548 calls, $36.5517. The last sheet had 13,784 calls and $39.3427. The inworld line changed: 458 ok, 1 refused or failed, last ok 26 Nov 10:54 EAT (was 654 ok, 41 refused, last ok 6 Dec 21:49). The lead's correction reports the cut. Not explained in the facts. Treat as a ledger change, not new spend.
- Rust: 62,332 lines in 17 crates (was 61,446 in 16).
- Mac load (1, 5, 15 min): 2, 2, 4 (was 4, 4, 5).
- Unchanged: 60 skills, 25 rooms drawn, 35 decisions, 1 APK built. Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Juju Lite: the worker's 02:06 ask ("say commit juju lite") is answered by the commits above. It is now on main. The 02:06 worker warning (untracked, not ignored, one bad disk loses it) is superseded by PR 34 and the commits. The lead reports these merges; they are in the facts.
- 02:49, worker: two-server risk. Python `apps/juju-lite` (server.py) and Rust `crates/juju-serve` both exist. Worker asks Ambi which server is meant to run. Not answered.

## What worked and what failed

**Worked (measured):**
- Juju Lite is on main as a checkpoint (PR 34 merged, commits 587306dc to 60a0375c). Checks on PR 34: one FAILURE, one SKIPPED, one SUCCESS. Which check failed is not in the facts. Not tested as a working app.
- Research document written: docs/research/MENTAL-MODELS-POTETO-LINEAR-JSTACK.md, 783 lines, about 15,500 words. Quote check: 236 of 241 match saved sources (worker). The 5 misses are labelled examples or a principle name. Rerun from runs/research/mental-models-20261207/.
- Earlier, from the last sheet and still true: R-N1 v2 receipt (blind score 87.8, frozen 4.97%, frame fill 25.1%), lead says; not re-run. King canon text matches reference harvest byte for byte. Frame puller: 31 frames in 1.5 s on a 90-second test (TEHUTI). REAV study: 437 shots across three films paired with spoken words; Bygone 95 to 98% of shots answer one spoken word; audits corrected 59 of 141 numbers.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.

**Worked (by eye, lead's judgement, no second reader):**
- Wave 3 and wave 4 slices scored 52 to 72. R-N3 90-second 480p test: "looks clean" (lead, 21:32). Nobody else checked it.

**Failed or weak:**
- Last film, Forget90: 6 real images in 396 shots. 61 of 141 reel-1 shots were filler from a build script. Picture-to-word match 23 of 60 by eye (MUNGURA, audit 5).
- R-N3 test: 92 shots, 71 use a picture, but only 21 different pictures. 12 of 22 pictures get the same default box. One is described as "a gourd-shaped vessel"; it is a seated figure seen from behind.
- Regression (TEHUTI, 12:37): scores rise then fall. Root cause not confirmed.
- Ambi, 08:03: the one-minute-three-second depiction "is very weak". Ambi, 08:44: "too much shit on the screen at once", sound effects "a mess".
- Ambi said agent spend was useless and the jj-potion thread already does this work (MUNGURA, 21:42).
- Ambi's figures "82 to 50" and "75 to 50" appear in no receipt (lead, 12:09).

**Not tested:** frames from bench pieces B1 to B3 and M_B1 to M_B3; motion check on new bench files; voice in any Potion clip; the 1080p speed target; anything on a real phone; the 20:30 picture-naming fix in any render; the worker's map spec.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan (60 s, 0.008751 US). The R-N3 test is a Potion render and is not in these counts.
- `juju make` render: 4.4 seconds per film second, one chunk at a time (lead). The worker's research doc gives 1.32 times real time at 720p. The two are not reconciled.
- A 32.5-minute film at 720p: about 24.5 minutes of render, about 50 minutes for the whole job (lead).
- Any stage edit re-renders the whole film. The cache key hashes the whole stage file (from code).
- 1080p uses a slow x264 setting. Estimated 45 to 60 minutes on this Mac.
- Research document (worker, 13 candidates, each with one keep-or-kill measurement). The first two it names: W2 meaning gate and W3 capture bake-off. Its speed estimate (render to about 3.4 to 5.1 times real time if the main drawing tool is sped up) is its own, not measured. Nothing decided.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Map spec (worker, 19:27 on 6 Dec): 12 starting values for a black-and-white map style, 1920×1080, 24 fps. Judged, not rendered.
- Rust code: 62,332 lines in 17 crates. 60 skills. 35 decisions.

## Web app and rooms

- 25 rooms are drawn.
- Web suite: no run recorded since 5 Dec. Not tested on the current head.

## Mac app and APK

- 1 APK built. No record of a shipped build.
- Release lock stays closed until both suites pass on one build.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- No Mac app build is named in the messages.
- Head of main: 60a0375c (7 Dec 03:24). The last check claim of 71 of 71 tests (e75e1b46, 5 Dec) is not verified on this head.
- Pull requests: 5 open (29 to 33). PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.

## Agents running now

- Live agent page: no answer. Other running agents are unknown.
- Worker: finished the research document at 02:06. Committed Juju Lite per the "commit juju lite" request (PR 34). Current status not recorded.
- Lead: 16 reading agents finished by 23:41; REAV study finished at 23:56. Nothing sent to the jj-potion thread.
- MUNGURA: last log 02:06 (research doc). Judges a render only when Ambi pastes its file path. The 15-minute watcher was deleted 21:42.
- TEHUTI: last log 20:54. Watcher stopped.
- jj-potion thread: lead reports work on Ambi's list (leaf zoom, lighter bar font, caption timing, four dark loops, lower breath sounds). Status unknown.
- Another thread's Run #11: last state 09:09. Current state unknown.

## Money spent on services

- DeepSeek: 7,287 ok, 23 refused or failed; last ok 29 Nov 02:25 EAT; $11.1336.
- OpenRouter: 5,574 ok, 49 refused or failed; last ok 28 Nov 18:45 EAT; $12.368.
- Google: 120 ok, 16 refused or failed; last ok 28 Nov 22:22 EAT; $8.7024.
- Inworld: 458 ok, 1 refused or failed; last ok 26 Nov 10:54 EAT; $3.9231 (was $6.7142 at 02:07; the ledger changed).
- WaveSpeed: 6 ok, 2 refused or failed; last ok 25 Nov 11:24 EAT; $0.288.
- Unsettled: 0 ok, 9 refused or failed; $0.1365. Lead-test: 0 ok, 3 refused or failed; $0.00.

Total: $36.5517 over 13,548 calls. No balance or spending cap is in the facts. The Neon runs and local transcription are not in the ledger.

## Broken, blocked or open

- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30. Not confirmed by the thread.
- Regression: root cause not confirmed. No pinned baseline. No decision rows for 3 to 6 Dec.
- Two servers: `apps/juju-lite` (Python server.py) and `crates/juju-serve` (Rust). Worker reports the launcher starts the Python one. Which one is meant to run is not decided.
- Render figures disagree: 4.4 s per film second (lead) vs 1.32× real time (research doc).
- Ken Burns: Wave 5 and Run 10 prompts ask for a 1.00 to 1.09 push on still plates. The King canon forbids this on stills.
- Sound effects: the R-N1 v2 receipt shows 26 cues placed. The code caps at 4.
- Text share: the code enforces 22%. No measured field in the receipt.
- Belief file: the code does not read it. TEHUTI found no 6 Dec request to turn on the LOT mystic language.
- Map spec: not rendered. Next step: one 10-second 360p take, then the motion check.
- Juju Bench: six files designed. Not started.
- Ledger: 35-call and 14,404-call readings, cause unknown.
- Wave 4 slice 02 covers 00:44 to 01:28, not the 45 to 90 second brief.
- Script seat says to pay off inside 12 seconds (REAV study). Three Pillars holds one promise for 28 minutes.
- Research document: 15 internal rule conflicts (C1 to C19), not yet assigned to owners.
- PR 33, 32, 31, 30 failing checks; PR 29 mixed.

## Waiting on Ambi

1. How he is. He said the work made him feel suicidal (MUNGURA, 21:42). The lead asked on 21:32 whether he is safe. No answer is recorded. Ask him before any work talk.
2. Which server runs the app: `apps/juju-lite` (Python) or `crates/juju-serve` (Rust). Worker asks (02:49). No answer.
3. Watch the 90-second R-N3 480p test once and name the worst thing in it.
4. Decide the lead's proposal (21:47): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. No decision recorded.
5. Agent spend: he called it useless (21:42). No rule set since.
6. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
7. Go-ahead for the Juju Bench build. None recorded.
8. Choose among TEHUTI's three fixes: pin a measured baseline, restore decision rows, wire the beliefs.
9. Pick the research document's first candidates: W2 meaning gate and W3 capture bake-off. Nothing decided.
10. Run #11's 08:44 instruction "execute, dont wait for my confirmation": no reply recorded.



















































































# Sheet of 02:07 EAT, Mon 07 Dec 2026

## Changed since the last sheet

- Now 02:07 EAT, Mon 7 Dec 2026. The last sheet was written at 00:06 EAT, same day.
- Paid calls and spend unchanged: 13,784 calls, $39.3427.
- Mac load (1, 5, 15 min): 4, 4, 5. It was 3, 3, 4.
- Unchanged: commits, pull requests, film runs, rooms, skills, decisions, code size. Transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- 01:37 to 02:06, worker: wrote a research document on working methods (about 15,500 words, 9 parts). Research only. No code changed, nothing rendered, nothing committed. The worker reports 236 of 241 quotes match saved sources. The 5 misses are labelled examples or a principle name.
- 02:06, worker: Juju Lite (17,093 lines of Python) has no commits and is not ignored by git. The worker says one bad disk would lose it. Not committed; the worker waits for the word.

## What worked and what failed

**Worked (measured):**
- R-N1 v2 receipt: blind score 87.8, frozen 4.97%, frame fill 25.1%. The lead says these match the receipt. Not re-run.
- The six King canon text files match the reference harvest byte for byte (MUNGURA, 12:15).
- Picture-map checker: failed a deliberately bad map, passed a good one. Two cases only (lead, 20:48). Not run on the 67 pictures.
- Frame puller: 31 frames with their lines in 1.5 s on a 90-second test (TEHUTI, 20:54).
- REAV study (lead, 23:56): 437 shots across three films paired with spoken words. Bygone: 95 to 98% of shots answer one spoken word. Two audits corrected 59 of the lead's 141 numbers. Sample: 2 of 290 Bygone films and 1 of 16 Three Pillars films.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.

**Worked (by eye, lead's judgement, no second reader):**
- Wave 3 and wave 4 slices scored 52 to 72.
- R-N3 90-second 480p test: the lead says it "looks clean" (21:32). Nobody else has checked it.

**Failed or weak:**
- Last film, Forget90: 6 real images in 396 shots. 61 of 141 reel-1 shots were filler from a build script. Filler shots matched the spoken line 0 of 12 times. Picture-to-word match 23 of 60 by eye (MUNGURA, audit 5).
- Audit 3: the director never reads the script.
- R-N3 test: 92 shots, 71 use a picture, but only 21 different pictures. The top three appear 12 times each. 12 of 22 pictures get the same default box. One is described as "a gourd-shaped vessel"; it is a seated figure seen from behind.
- Regression (TEHUTI, 12:37): scores rise, then fall. Root cause not confirmed.
- Ambi, 08:03: the one-minute-three-second depiction "is very weak". Ambi, 08:44: "too much shit on the screen at once", and the sound effects "a mess".
- Ambi said the extra agent spend was useless and the jj-potion thread already does this work (MUNGURA, 21:42).
- Ambi's figures "82 to 50" and "75 to 50" appear in no receipt (lead, 12:09).

**Not tested:** frames from bench pieces B1 to B3 and M_B1 to M_B3; motion check on new bench files; voice in any Potion clip; the 1080p speed target; anything on a real phone; the 20:30 picture-naming fix in any render; the worker's map spec.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan (60 s, 0.008751 US). The R-N3 test is a Potion render and is not in these counts.
- `juju make` render: 4.4 seconds per film second, one chunk at a time. 720p needs 12 fps.
- A 32.5-minute film at 720p: about 24.5 minutes of render, about 50 minutes for the whole job (lead).
- Any stage edit re-renders the whole film. The cache key hashes the whole stage file (from code).
- 1080p uses a slow x264 setting. Estimated 45 to 60 minutes on this Mac.
- Speed fixes, lead's ranking (Estimated, none applied): one check pass; 1080p to a fast setting; rented many-core boxes.
- The research document gives a 720p baseline of 1.32 times real time. That does not match the 4.4 seconds per film second above. Not reconciled.
- Research document (worker): 13 candidate changes, each with one measurement that would keep or kill it. Its own estimate, not measured: render to about 3.4 to 5.1 times real time if the main drawing tool is sped up. Nothing decided.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused. The R-N3 script has 212 shots; 185 ask for a picture; none names which one.
- Code: the lit book-page quote is in the v0.9 planner, not in the current director. No blurred-panel rule. No "act or stand-in" picture role (lead's word search, not run).
- Map spec (worker, 19:27 on 6 Dec): 12 starting values for a black-and-white map style at 1920×1080, 24 fps. Judged, not measured. Not rendered.
- Rust code: 61,446 lines in 16 crates. 60 skills. 35 decisions.

## Web app and rooms

- 25 rooms are drawn.
- Web suite: no run recorded since 5 Dec. Not tested on the current head.

## Mac app and APK

- 1 APK built. No record of a shipped build.
- Release lock stays closed until both suites pass on one build.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- No Mac app build is named in the messages.
- Latest commit on main: e75e1b46 (5 Dec 23:06). Its message claims 71 of 71 tests. Not checked here. No new commit since.
- Pull requests: 5 open (29 to 33), 19 merged, 9 closed. PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.

## Agents running now

- Live agent page: no answer. Other running agents are unknown.
- Lead: the 16 reading agents finished by 23:41. The study was finished at 23:56. Nothing was sent to the jj-potion thread.
- Eight background agents stopped (20:54 and 21:42). Their half-written picture maps are unread.
- MUNGURA: last log 02:06, the research document. Judges a render only when Ambi pastes its file path. The 15-minute watcher was deleted at 21:42.
- Worker: finished the research document at 02:06. No further task recorded.
- TEHUTI: last log 20:54. Watcher stopped.
- jj-potion thread: lead reports it is working on Ambi's list (leaf zoom, lighter bar font, caption timing, four dark loops, lower breath sounds). Status unknown.
- Another thread's Run #11: last state 09:09. Current state unknown.

## Money spent on services

- DeepSeek: 7,287 ok, 23 refused or failed; last ok 29 Nov 02:25 EAT; $11.1336.
- OpenRouter: 5,574 ok, 49 refused or failed; last ok 28 Nov 18:45 EAT; $12.368.
- Google: 120 ok, 16 refused or failed; last ok 28 Nov 22:22 EAT; $8.7024.
- Inworld: 654 ok, 41 refused or failed; last ok 6 Dec 21:49 EAT; $6.7142.
- WaveSpeed: 6 ok, 2 refused or failed; last ok 25 Nov 11:24 EAT; $0.288.
- Unsettled: 0 ok, 9 refused or failed; $0.1365. Lead-test: 0 ok, 3 refused or failed; $0.00.

Total: $39.3427 over 13,784 calls. No balance or spending cap is in the facts. The Neon runs and the local transcription are not in the ledger. No cost was given for them.

## Broken, blocked or open

- Picture-to-word match: 23 of 60 on the last film. Fix plan sent at 20:30. Not confirmed by the thread. No render since has been checked against the words.
- Regression: root cause not confirmed. No pinned baseline. No decision rows for 3 to 6 Dec.
- Ken Burns: Wave 5 and Run 10 prompts ask for a 1.00 to 1.09 push on still plates. The King canon forbids this on stills (lead, 12:13; MUNGURA, 12:15).
- Sound effects: the R-N1 v2 receipt shows 26 cues placed. The code caps at 4.
- Text share: the code enforces 22%. The receipt has no text-share field. Not measured.
- King lexicon: the source video's title differs from the harvested video's title. No second harvest on disk.
- Belief file: the code does not read it (lead, 12:36). The 6 Dec request to turn on the LOT mystic language is not found in user turns (TEHUTI).
- Map spec: not rendered. Next step: one 10-second 360p take, then the motion check.
- Juju Bench: six files designed. Not started.
- Ledger: 35-call and 14,404-call readings, cause unknown.
- Wave 4 slice 02: covers 00:44 to 01:28, not the 45 to 90 second brief. Lead suspects the slice generator.
- B3 crop: loses the Ori crown.
- Script seat: says to pay off inside 12 seconds (lead, REAV study). Three Pillars holds one promise for 28 minutes.
- Juju Lite: no commits, untracked, not ignored (worker, 02:06). Not committed.
- Research document: 15 internal rule conflicts, not yet assigned to owners.

## Waiting on Ambi

1. How he is. He said the work made him feel suicidal (MUNGURA, 21:42). The lead asked on 21:32 whether he is safe. No answer is recorded. Ask him before any work talk.
2. Watch the 90-second R-N3 480p test once and name the worst thing in it.
3. Decide the lead's proposal (21:47): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. No decision recorded.
4. Agent spend: he called it useless (21:42). No rule has been set since.
5. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
6. Go-ahead for the Juju Bench build. None recorded.
7. Choose among TEHUTI's three fixes: pin a measured baseline, restore the decision rows, wire the beliefs.
8. Run #11's 08:44 instruction "execute, dont wait for my confirmation": no reply recorded.
9. Confirm or reject four locked calls; decide five lexicon calls; rule on small text over a big word; rights on the Nighthawks (1942) images.
10. Say "send it" for the lead's six-line note to the jj-potion thread with the feeling-tag recommendation for the picture picker. Not sent.
11. Say "commit juju lite" and the worker will commit Juju Lite on its own (worker, 02:06).
12. Decide the research document's first candidates: the meaning gate (W2) and the capture bake-off (W3). Nothing decided.

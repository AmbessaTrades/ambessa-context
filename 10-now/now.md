# Juju now

As of 06:12 EAT, Sun 29 Nov 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet
- Covers 04:07 to 06:12 EAT, Sun 29 Nov 2026. Messages run to 06:10.
- Pull requests: 3 open (29, 30, 31), 19 merged, 9 closed. Nothing merged since the last sheet.
- Main: newest save is still 8d83f900 (03:24). Main still does not compile.
- Branch `fix/main-compiles` (not pushed): restores the reviewed spend meter, fixes 16 skill packs, fixes the callers of a removed function, untracks 161 files over 1 MB (the spend ledger stays tracked), moves 8 Python files out of the Rust folders, and makes the Mac check runner keep one clone (worker, 05:35). The lead ruled on big files and Python at 05:39.
- Full workspace build and tests started 06:05 and were still running at 06:10. Before that, the two crates it touched compiled clean with tests, 0 errors (worker, 05:35).
- Four tools built, each with one real run: Hand, Folio, Gather, Cut. Gather cold search takes about 5 s, against 96 to 173 s before (measured). Cut now fills backgrounds from the painting's own pixels, 2.25 s per fill; the licence-unclear model is off (lead, 05:09).
- Seven feels exist as data. Measured: dark corners 0, push jitter 0.06 to 0.11 px, motion check 0 faults. These are not films.
- Map engine: zz-debt-r5 at 1080 went from 19.5 frozen seconds to 0 (measured, 05:57). Not pushed. zz-len11 not re-rendered at 1080. Colours and labels unchanged.
- Speed lab: encoding on the Mac's chip is 1.8 times cheaper; the phone path is 1.07 times (measured, 04:53). Frames are byte-identical. Not merged. The colour faults sit in the phone's drawing engine and were not fixed.
- Screen check (PR 31): 0 layout faults and 0 screen faults on 522 frames (measured). Two reviewers blocked it because it could pass after a crash. A fixer made both cases fail (05:48, 05:57). Five Lato font findings are waived to Ambi.
- Title say-check: refused "Shortest Distances Between Today and Tomorrow". Before rewrites it refused 12 of 51 visible lines; after, 0 of 54 (worker, 04:39). 16 of 25 kept bends rewritten; craft check 0 faults.
- Script checks: 37 more films fetched; 61 films in one caption format; 20 held out. No check separates hits from flops on the held-out films (06:01).
- Cohesion run (started 04:05) and regression run (restarted 04:58): no result reported.

## What worked and what failed
**Worked** (as stated by who measured):
- Gather speed, above. Screen-check planted cases 9 of 9. Plan checker 9 of 9 planted faults caught.
- Money tests on the fix branch: 30 of 30; meter 47 of 47; gate 6 of 6 (worker). Branch only.
- Skills check: "59 packs valid and linked" (worker, 05:05).
- Held-out winners: all 6 are real hits, 180k to 2.1M views (worker, 05:44).
- Ambi, 29 Nov: Folio is about ten times better than its donor.

**Failed:**
- Ambi, 29 Nov: "title packaging still sucks … who says a sentence like shortest distances between today and tomorrow." That is a refusal in his sense.
- Ambi, 29 Nov (relayed by lead): the math bends do not understand the premise. Math bends were rebuilt; 0 of 6 stand on a third-order chain.
- Ambi, 29 Nov: craft rules were "simplistic generic". Rebuilt; only the checker has judged the rebuild.
- Ambi, 29 Nov: math bends are 20 to 30% good; spirit bends 80%.
- Held-out: F13 hit 1 of 6 winners vs 6 of 14 flops; F14 hit 5 of 6 vs 11 of 14. Neither separates.
- Motion: Slate take 2 frozen 45 of 46 seconds. Map zz-len11 has 68 unplanned stalls, not fixed.
- Remotion and Juju Motion draw the same frames by eye. No choice made.
- Blender refused. Style lane refused sakuga and 13 of 15 mg styles.
- Math look: a generic chalkboard, called "goofy" by Ambi (01:15). Not redone.

## App engine and films
- No new film run on disk. Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. Newest is still ottoman12f, HOLD 25 Nov 11:25.
- Finish check: 1 of 23 clauses true. Not done.
- Engines:
  - Juju Motion: one motion engine for spirit and math. Forked, not proven. Needs a frames layer and word-timed reveal.
  - Juju Board: diagrams. Screen check runs clean on 522 frames.
  - Juju Slate: math. 2.8 s per film second; 11 of 11 planted faults caught.
  - Juju Gather, Hand, Folio, Cut: 8 of 9 check parts each. Hand 0.886 s, Folio 69 s, Cut 90 s per picture the first time, all per film second except Cut. Proof still open for all four: 10 cheap-model fillings and a person's eye.
- Feels: seven, as data. Relic clears only the plain feel on real pictures. Lead ruled (03:40) that moods must act on the picture itself, not the background.
- Spirit rule: a real picture fills at least 70% of the frame. Math and diagram films keep the 69% empty rule.
- Speed, shared Mac (worker, 05:53): 3.19, Remotion 4.29, GSAP 5.39 s per film second. Target 1.0.
- Owed: a one-minute spirit proof at 1080p, rendered three times, with a planted bad case; a 45-second math proof the same way. Neither exists.
- Titles: 60 evidence rows from 19 screenshots (lead, 04:01). "the secret of" is now a warning (1 winner, 0 flops). A title repeating the thumbnail is now a warning (6 of 42 winners, 0 of 5 flops). "The X That…" stays banned because Ambi named it.
- Not proven: a voiced film over 10 minutes; any film on 0.4.4; the 95 of 100 taste bar; cheap models filling recipes at 95% legal first answers.

## Web app and rooms
- Web live at 0.4.4. Six of 22 rooms reachable by tapping (18:19 figure, not re-measured).
- Wiring plan: 35 units, every room, seat and step owned. Its checker reports 0 faults. Nothing built.
- Tonight the web and phone can offer only kingdoms and wealth (lead, 03:02).
- PR 30 fixes Gate, New Vessel, Crossroads and Mojo Bag. Two CLEAN reviews; checks red; not merged.
- Still open: every path ends at the practice minute; the five cards are placeholders; Mirror Bend and Feed Sight show broken or empty pictures; the Tank is a drawing; Arcana shows three look cards only; the Sound room is one word over the cap; Altar's main action is "pick"; titles keep old examples.
- A refusal such as "Not that code" still looks like an ordinary label.
- 143 first-tier buttons have no robot journey (23:11).
- Ambi cannot open the Doop canvas; he gets snapshots (23:33).
- Three doors (Altar, Cauldron, Shelf): a candidate, not decided. The Door is the home for thinking and the follow clock (lead, 03:02).

## Mac app and APK
- Mac: 0.4.4. No new build reported since 15:52.
- APK: one file, built earlier. No new build reported.
- Phone: Android emulator only. No real phone. Last combined robot run: web 28 pass, 14 fail; Android 24 pass, 18 fail (22:03). Not rerun.
- Not tested: a real phone; sound on iPhone and Safari.
- Phone export must work with no connection (Said).
- Proposed, not built: a release lock that refuses unless the robot pressed that exact build.

## Agents running now
- The live agent page did not answer, so the running count is unknown. 36 agent transcripts were written in the last 10 minutes, all Juju work on this Mac.
- Reported running at 06:10: the workspace build on the fix branch (worker); the cohesion and regression runs (lead); design renders in the heavy queue, which is full; a 155 s reel queued since 03:02.
- Finished since the last sheet: speed lab (04:54), screen check (04:55), four tools (04:16 and 04:41), map QA fix (05:57), script-check held-out (06:01), packaging say-check (04:39).

## Money spent on services
- Ledger: $36.55 across 13,548 calls. Unchanged since the last sheet.
- DeepSeek $11.13 (last answer 29 Nov 02:25). OpenRouter $12.37 (28 Nov 18:45). Google $8.70 (28 Nov 22:22). Inworld $3.92 (26 Nov). WaveSpeed $0.29 (25 Nov). Unsettled $0.14.
- Paid math film harvest: 0.317 US. Slate writer: 0.0078 US.
- Spend cap: $35 (last sheet) against 10 US (audit). The money clause reads 36.55 against a 10.00 ceiling (lead, 02:36). No ruling.
- Main's spend meter is an older, weaker copy. The reviewed copy on the fix branch tests 30 of 30. Not yet merged.
- GitHub checks: the account is at its limit and refuses every job. Checks run on the Mac.

## Broken, blocked or open
- Main does not compile: a removed function is still called in two crates. Fixed on the fix branch; the full build is not yet verified. Not pushed.
- Push needs 10 GB free. Disk is 4 GB free (06:10). The build guard stops cargo under 2.5 GB. The Mac runner refuses checks under 6 GB.
- PR 29: two CLEAN; checks were cancelled under low disk, not failed on code. Needs lead approval.
- PR 30: two CLEAN; checks red because GitHub refuses the repo.
- PR 31: checks failing or skipped. The false-clean fix is made; re-review pending.
- Juju-conduct remerge of the 25 Nov merge: about 95 conflicts, 7 in money code. Its own unit; not started.
- Six late fixes and six app branches are not on main.
- Colour: the phone's drawing engine drifted from the Mac engine. A shared colour source is planned, not built. Regression run result not reported.
- Cut: 10 real fillings and an independent check still owed before the app offers it.
- Script checks: the F5 floor (now 15 s) and the S1 reader rule need a countersign. F5 still refuses winners on its 120 s clause. Within-channel contrast only.
- Titles: the lead's rewrites have not been judged by a rival. "Tomorrow Island Is Just 3.8 km Away" needs a date check, because the gap is true only November to March (lead).
- Subtitles: word by word conflicts with rule R0 (feels worker). Ambi decides.
- Math look, Slate freezes, pale spark, owed proofs: open.
- Tree: 31 files dirty; 16 can never clear by saving.

## Waiting on Ambi
1. Yes or no on the wax-seal sketch. The approve sound is a drawer; the first-numbers sound is a water drop. The seal is not wired.
2. Listen to the sound set. Not yet done.
3. Look at the flow and look charts side by side. Not yet sent.
4. Name the first proof channel and the phone model. Plug in a real phone.
5. Rule on the spend cap: $35 or 10 US.
6. Rule on Neon as planner without a side-by-side test.
7. Remove the extra Spiral channel: tap its bin, type DELETE, tap Delete.
8. Subtitles: word by word, or keep R0. Ambi decides.
9. Three doors (Altar, Cauldron, Shelf): not decided.
10. Five Lato font findings: waived to him as font owner.
11. Judge the lead's three rewritten titles. The lead says one still reads awkward.

## Counted by code

- Pull requests: 3 open, 19 merged, 9 closed
- Paid calls in the test ledger: 13548, $36.5517 in all {deepseek: 11.1336, openrouter: 12.368, google: 8.7024, inworld: 3.9231, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7287 ok, 23 refused or failed, last ok 29 Nov 02:25 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 120 ok, 16 refused or failed, last ok 28 Nov 22:22 EAT; inworld 458 ok, 1 refused or failed, last ok 26 Nov 10:54 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 38,423 lines in 15 crates. Skills: 60. Rooms drawn: 22. Decisions: 29. APK files built: 1
- Design-system libraries on disk: camera_motion.json, fonts, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 36
- Logged attempts: 482 kept, 71 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [31, 33, 34]
- The live agent page did not answer, so running agents are unknown

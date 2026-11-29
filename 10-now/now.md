# Juju now

As of 08:16 EAT, Sun 29 Nov 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet
- Covers 06:12 to 08:16 EAT, Sun 29 Nov 2026. Messages run to 08:14.
- Pull requests: 4 open (29, 30, 31, 32), 19 merged, 9 closed. PR 32 (auto-save off trunk, THRESHOLD CHANGE) opened 04:49 and is OPEN, with two clean reviews per the lead (08:04). PR 31 has two clean reviews per the lead (08:04). Checks on 29 to 32 cannot pass: GitHub billing, and the Mac runner is not merged.
- Main: newest save is 8d83f900 (03:24). Main still does not compile. The lead reports main is partly repaired (08:02): juju-stage tests 66 of 66; pack-rule test passes; picture-rights format restored. Other command-line tests still fail on stale skill fingerprints, a protected file. Not re-measured here.
- Auto-save now writes to a separate save branch since 07:56 (lead, measured). Main has not moved. 231 generated files of 1 to 3 MB are no longer backed up. Some hand-made files over 1 MB were also left unsaved; a follow-up is fixing it (lead, 08:04).
- Branch `fix/main-compiles` (not pushed): untracks 161 generated files over 1 MB, moves 8 Python files out of the Rust folders, makes the Mac check runner keep one clone. The worker (06:32) reports `cargo build --workspace` passes and money door tests pass. 166 tests fail, all also on main. The worker stopped before the push.
- Money: the reviewed spend meter is restored on the fix branch (30 of 30 money tests, worker 05:07; not on main).
- Four tools built with one real run each: Hand, Folio, Gather, Cut. Each lacks 10 cheap-model fillings and an independent check (worker, 04:41).
- Seven feels written as data. Lead rules moods must act on the picture itself.
- Map engine: zz-debt-r5 at 1080 went from 19.5 frozen seconds to 0 (measured, 05:57). zz-len11 not re-rendered at 1080. The lead reports the map regression hunt is done (08:06): 1382 items harvested, 27 checks each catch a planted fault. Causes found: same-yellow countries (10 of 19 share a colour), stair-step terrain, white names on yellow (1.46:1). Fix run applying the rulings is in progress; not reported finished.
- Speed (Mac encoder chip) is 1.8 times cheaper; phone path 1.07 times (measured, 04:53). Not merged.
- Engines test (worker, 07:44, corrected): Juju Motion stays the renderer, at 3.19 and 4.30 s per film second. Remotion 4.29 and 3.85, GSAP 5.39 and 7.95, Theatre 6.17 (one run). Remotion is not forked (free up to 3 employees, forbids selling a derivative). GSAP refused on licence. Theatre Studio is AGPL-3.0 in its editor part and had no commit since April 2024. Lottie and Three.js are typed layer options. Repeatability: 2 of 3 Juju Motion renders identical; the third drifted from frame 320 by up to 36 levels; cause not isolated. Remotion 3 of 3 identical. The lead's 07:45 note still states the 3 of 3 rule.
- Math film (Slate): case take 2 at 1080p30, all laws pass, 11 of 11 planted faults caught, 9 short freezes left. Latest lead ruling (08:14): the film opens on the accused, clue cards write on with speech, a card still for more than 3 seconds counts as a fault. The motion check got worse (9 to 27 freezes) before the rules were applied. Not re-measured.
- Relic (spirit): three 60 s films rendered (worker, 06:39). A new caption scrim measured (08:04): spoken words minimum 3.93:1 against a 4.5:1 bar; one word ("if") short. Fix needs a decision: 40% scrim cap reached.
- Screen check (PR 31): 0 layout faults and 0 screen faults on 522 frames (measured, 04:55). Five Lato font findings waived to Ambi. Two findings (fail-open on engine crash and timeout) were fixed (lead, 06:35); both reviewers then countersigned (08:04).
- Script checks: 37 more films fetched; 61 films in one caption format; 20 held out. No check separates hits from flops on the held-out films. All checks are warnings, not gates (lead, 06:35). Lead countersigned the F5 and S1 changes.
- Harvest: the lead reports 12 key-like strings found in harvested chat messages and blanked. The auto-save had held the files containing them; the private GitHub copies have none (lead, 07:32, 08:04). Keys rotation is Ambi's.
- Cohesion review (lead, 07:32): 76 findings, 67 confirmed by two skeptics. Wiring plan grew from 35 to 54 units. Lead rulings in lead-rulings-1129.json.
- Cohesion and regression runs (started 04:05 and 04:58): the regression run result is not reported; the cohesion review is reported done.

## What worked and what failed
**Worked** (as stated by who measured):
- Gather cold search about 5 s, against 96 to 173 s before (measured).
- Screen check: 9 of 9 planted cases caught; 0 faults on 522 frames (measured).
- Auto-save fix: main has not moved since the fix (lead, 07:58 and 08:04; checked by two reviewers).
- Map engine QA: zz-debt-r5 frozen time 19.5 s to 0 (measured).
- Money tests on the fix branch: 30 of 30 (worker).
- Engines: Juju Motion holds the renderer ruling on speed (measured).
- Math film: 11 of 11 planted faults caught; motion QA 9 short freezes, down from 12 (worker, 07:28).
- Relic subtitles: spoken words minimum 3.93:1, up from 1.67:1 earlier (lead, 07:24 and 08:04).

**Failed:**
- Ambi, 29 Nov (earlier sheet): title packaging refused; "shortest distances between today and tomorrow" refused in his sense.
- Math film: the first motion check went from 9 to 27 frozen stretches; the lead ruled new rules (08:14). Not re-measured.
- Relic: caption contrast short by one spoken word (3.93:1 against 4.5:1).
- Engine repeatability: one Juju Motion render drifted from frame 320; cause unknown.
- Held-out scripts: F13 hit 1 of 6 winners vs 6 of 14 flops; F14 hit 5 of 6 vs 11 of 14. Neither separates.
- Main: 166 tests red on main from other lanes (worker, 06:31).
- Map engine: zz-len11 has 68 unplanned stalls, not fixed (earlier sheet).
- Remotion and Juju Motion draw the same frames by eye. No choice made.
- Earlier refusals stand: Blender refused; sakuga and 13 of 15 mg styles refused by the style lane.

## App engine and films
- No new whole-film run reported since the last sheet. Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest is still ottoman12f, HOLD 25 Nov 11:25.
- Finish check: 1 of 23 clauses true. Not done.
- Engines:
  - Juju Motion: renderer. Repeatability 2 of 3 identical. Needs a frames layer and word-timed reveal.
  - Juju Board: diagrams. Screen check runs clean on 522 frames.
  - Juju Slate: math. Case look (M4thFun device) in progress; not proven on a person's eye.
  - Juju Gather, Hand, Folio, Cut: 8 of 9 check parts each. Proof still open for all four: 10 cheap-model fillings and a person's eye.
  - Juju Relic: spirit power. Three 60 s films rendered; contract 6 of 9 parts (worker, 06:39).
- Feels: seven, as data. Lead rule: moods act on the picture, not the background.
- Speed, shared Mac (worker, 07:44): Juju Motion 3.19 and 4.30 s per film second; target 1.0.
- Owed: a one-minute spirit proof at 1080p rendered three times with a planted bad case; a 45-second math proof the same way. Neither exists.
- Titles: "the secret of" is a warning. A title repeating the thumbnail is a warning. "The X That…" stays banned because Ambi named it.
- Not proven: a voiced film over 10 minutes; any film on 0.4.4; the 95 of 100 taste bar; cheap models filling recipes at 95% legal first answers.

## Web app and rooms
- Web live at 0.4.4. Six of 22 rooms reachable by tapping (18:19 figure, not re-measured).
- Wiring plan: 54 units, up from 35 (lead, 07:32). Each unit has its own reviewed kickoff file. Nothing built.
- PR 30 fixes Gate, New Vessel, Crossroads and Mojo Bag. Two CLEAN reviews; checks red; not merged.
- Still open: every path ends at the practice minute; the five cards are placeholders; Mirror Bend and Feed Sight show broken or empty pictures; the Tank is a drawing; the Sound room is one word over the cap; Altar's main action is "pick".
- Ambi cannot open the Doop canvas; he gets snapshots (23:33).
- Three doors (Altar, Cauldron, Shelf): ruled to three (lead, 07:32). Door: split per person, each with own space, meter and PIN (lead ruling, pending deploy).
- The Door wipes a space's database when its alarm fires (lead, 07:32). Open.

## Mac app and APK
- Mac: 0.4.4. No new build reported since 15:52.
- APK: one file, built earlier. No new build reported.
- Phone: Android emulator only. Last combined robot run: web 28 pass, 14 fail; Android 24 pass, 18 fail (22:03). Not rerun.
- Phone engine drifted from the Mac map colours; a shared colour source is planned, not built (worker and lead, 08:06).
- Not tested: a real phone; sound on iPhone and Safari.
- Phone export must work with no connection (Said).

## Agents running now
- The live agent page did not answer, so the running count is unknown.
- Reported running at 08:14: the math-film fix run (lead); map colour and relief fix run in both drawers (lead, 08:06); the main-green workflow fixing skill pins and the test clusters (lead, 06:35); Relic caption fix (worker, 08:04); the engine bake-off is finished (worker, 07:44).
- Blocked by disk: engine renders theatre-2, lottie-1 and three-1 (worker, 07:44).

## Money spent on services
- Ledger: $36.55 across 13,551 calls. Up $0.0032 since 06:12 (DeepSeek calls added).
- DeepSeek $11.14 (last answer 29 Nov 07:32). OpenRouter $12.37 (28 Nov 18:45). Google $8.70 (28 Nov 22:22). Inworld $3.92 (26 Nov). WaveSpeed $0.29 (25 Nov). Unsettled $0.14.
- Relic's three films: about $0.004 (worker, 06:53).
- Spend cap: $35 (earlier sheet) against $10 US (audit). The ledger reads $36.55 against a $10.00 ceiling. No ruling. Lead asks Ambi for the cap number and split between the two people; this is the one question for the morning.
- The lead says Juju's spend meter on main is weaker than the reviewed copy; restored on the fix branch, not merged.
- GitHub checks: the account is at its limit and refuses jobs. Checks run only on the Mac, and the Mac runner is not merged.

## Broken, blocked or open
- Main does not compile for the full workspace; 166 tests red from other lanes. Fixed in parts on the fix branch; not pushed.
- Push needs 10 GB free. Disk was 3.7 GB after the lead's clean-up (07:38) and 1.4 GB at 08:02, then 6.1 GB after clearing the debug cache. Current free space not reported.
- PR 29: checks cancelled under low disk, not failed on code. Needs lead approval.
- PR 30: two CLEAN; checks red because GitHub refuses the repo.
- PR 31: two clean reviews (08:04); checks blocked on the Mac runner merge.
- PR 32: two clean reviews (08:04); gap on hand-made files over 1 MB under follow-up.
- Juju-conduct remerge of the 25 Nov merge: about 95 conflicts, 7 in money code. Its own unit; not started.
- Relic: spoken caption contrast one word short of 4.5:1; needs a decision on the 40% scrim cap.
- Engines: three blocked renders; Juju Motion one-of-three drift unexplained.
- Math film: motion check worse (27 frozen stretches) before the 08:14 ruling; rules not yet re-measured.
- Colour: phone drawing engine drift from the Mac map; shared colour source planned.
- Cut: 10 real fillings and an independent check still owed.
- Script checks: F5 still refuses winners on its 120 s clause; within-channel contrast only.
- Subtitles: word by word conflicts with rule R0. Ambi decides.
- Harvest: keys rotation is Ambi's.
- Tree: many files dirty; some can never clear by saving.

## Waiting on Ambi
1. Spending cap: the number and the split between the two of you (lead's one question for the morning).
2. Deploy the Door. Rotate the keys that appeared in old messages.
3. Relic caption: accept the 40% scrim cap, allow 50%, or change the one caption.
4. Yes or no on the wax-seal sketch. Not wired.
5. Listen to the sound set. Not yet done.
6. Name the first proof channel and the phone model. Plug in a real phone.
7. Subtitles: word by word, or keep R0.
8. Three doors and the Door's per-person split: confirm.
9. Five Lato font findings: waived to him as font owner.
10. Judge the lead's three rewritten titles. The lead says one still reads awkward.

## Counted by code

- Pull requests: 4 open, 19 merged, 9 closed
- Paid calls in the test ledger: 13551, $36.5532 in all {deepseek: 11.1351, openrouter: 12.368, google: 8.7024, inworld: 3.9231, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7290 ok, 23 refused or failed, last ok 29 Nov 07:32 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 120 ok, 16 refused or failed, last ok 28 Nov 22:22 EAT; inworld 458 ok, 1 refused or failed, last ok 26 Nov 10:54 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 38,423 lines in 15 crates. Skills: 60. Rooms drawn: 22. Decisions: 29. APK files built: 1
- Design-system libraries on disk: camera_motion.json, fonts, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 14
- Logged attempts: 491 kept, 72 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [32, 40, 36]
- The live agent page did not answer, so running agents are unknown

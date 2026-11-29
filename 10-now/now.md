# Juju now

As of 10:18 EAT, Sun 29 Nov 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet
- Covers 08:16 to 10:18 EAT, Sun 29 Nov 2026. Messages run to 10:12.
- Pull requests: 5 open (29, 30, 31, 32, 33), 19 merged, 9 closed. PR 33 (keeps 17 large hand-made files backed up) opened 05:17. PRs 31, 32 and 33 each have two clean reviews (lead, 08:04 and 08:20). Checks on 29 to 33 fail or are skipped. GitHub billing blocks them, and the Mac runner is not merged.
- Main has not moved. Newest save is 8d83f900 (03:24). Auto-save writes to a separate save branch since 07:56 (lead). Main still does not compile in full.
- Ship: Ambi ordered "we need to ship everything as is. update the app now. both web and phone. wire it in perfectly." The lead started Juju 0.5.0 at 10:03 from origin main. The main repair was paused at 10:01 to free disk.
- Map colours: partly fixed on a 1080p test stretch (lead, 08:28). Russia, China, the US and Canada now have distinct colours. Still flagged: about 4 of 10 colours used, stair-step terrain, names 22 to 26 px against a 28 px minimum.
- Map engine: zz-debt-r5 went from 19.5 frozen seconds to 0 at 1080 (worker, 08:17). Sound now lands 1 frame after its picture. Only a 20 to 70 s window of zz-len11 was drawn. Engine commits are local, not pushed.
- Math films: all three rendered at 1080p (lead, 08:43). Take 2 has 16 frozen stretches, down from 27. The opening freeze is gone. The still-stretch checker is ruled, not built.
- Spirit film (Relic): captions pass on measured frames. Lowest spoken word is 4.56:1 (lead, 09:00). The 40% scrim decision from 08:04 is no longer needed.
- Math engines (worker, 09:30): Juju Motion keeps the math films. Motion Canvas refused. Manim kept only for exact plots and number morphs.
- Carved card art finished (lead, 10:12).
- Money: ledger $36.56 across 13,564 calls, up $0.0065 since 08:16, all DeepSeek.
- Disk filled twice (08:53, 09:26). Lead reports 7.9 GB free at 10:03.

## What worked and what failed
**Worked** (as stated by who measured):
- Map engine: zz-debt-r5 frozen time 19.5 s to 0 at 1080 (worker, measured). Regression check: 55 faults to 49, with only the frozen-stretch law changed.
- Spirit captions: spoken words at least 4.55:1 to 4.56:1 (lead, measured on frames).
- Math take 2: frozen stretches 27 to 16 (lead).
- Command-line tests: 96 passed, 0 failed, on the repair branch (lead, 09:01).
- Money meter: identical to the reviewed version; 15 meter tests pass on the repair branch (lead, 09:26). Not on main.
- Skill pins: 744 of 744 hashes match (fresh reviewer, 08:27).

**Failed:**
- Juju Motion repeatability: one of three renders drifted from frame 320 (worker, 07:44). Two runs of the math film also differ from frame 796 (26.5 s) on (worker, 09:30). Cause not traced. The rule now is 3 of 3 identical renders.
- Motion Canvas: 2.6 times slower than Juju Motion; renders only from its own editor; its maths probe never loaded in 300 s (worker).
- Manim: fast and repeatable, but cannot hold the reference look. Glyphs blob and there is no blur (worker).
- Spirit: still pen drawings, not dark oil paintings. Two images ghost at 24 s (lead, 09:36).
- Map: about 4 of 10 colours used. Names too small. No contrast law. The debt film has no legend (lead, 08:28).
- Cut: only 1 of 7 paintings separated cleanly (lead, 09:00).
- Ambi's refusals stand, in his sense: title packaging refused; "shortest distances between today and tomorrow" refused.

## App engine and films
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest is still ottoman12f, HOLD 25 Nov 11:25. No new `juju make` film reported.
- Finish check: 1 of 23 clauses true. Not done.
- Engines (worker, 09:30, Mac under load 12 to 22):
  - Juju Motion: renderer. 2.35 s per film second at 1080p. Not frame-deterministic from 26.5 s.
  - Manim: exact plots and number morphs only, 1.85 s per second. Repeatable, 924 of 924 frames. A transparent plot clip inside a Juju Motion film is not yet proven.
  - Slate planner: the stamp covers the card's numbers and Equals' eyes in all three engines (planner fault). A placement rule is not built.
- Math (lead, 08:43): storyboard must give one new thing to see per clause, at least every 3 seconds. A checker predicts still stretches before render (matched 24 of 26 measured freezes). Not built.
- Spirit (lead, 09:36): a third version re-picks pictures with the paintings filter, target 80% paintings. Under way.
- Relic owed: a one-minute spirit proof rendered three times with a planted bad case. Not done.
- Titles: every title must pass a "would a person type this" check. Weak titles rewritten; one reads awkward (lead, 10:04).
- Scripts: 61 films in one caption format; no check separates hits from flops. All checks are warnings (lead, 06:35).
- Not proven: a voiced film over 10 minutes; the 95 of 100 taste bar; cheap models filling recipes at 95% legal first answers.

## Web app and rooms
- 0.5.0 build (lead, 10:04): merges room fixes (two clean reviews), programs fixes and learn-from-film. Puts on the v5 look with three main doors: Altar, Cauldron, Shelf. Target: 0 screen faults at phone and desktop size. Not reported done.
- Door deploy is not in 0.5.0 (lead, 10:03). Door per-person split waits for deploy.
- Carved card art finished (lead, 10:12): 208 carved designs. 6 of 40 cards have their emblem. No room uses the art yet. The sheet still shows "Down One Rung" and "Hold One Back"; the app uses the renamed deck.
- Still open, not reported fixed: every path ends at the practice minute; the five cards are placeholders; Mirror Bend and Feed Sight show broken or empty pictures; the Tank is a drawing; the Sound room is one word over the cap; Altar's main action is "pick".
- Six of 22 rooms reachable by tapping (old figure, not re-measured).
- Wiring plan: 54 units. Nothing built per the last reading.

## Mac app and APK
- Mac: 0.4.4 is still the last build. No Mac build named in the 0.5.0 order.
- APK: one file built earlier. The 0.5.0 APK is planned for the Android emulator with a screenshot of each room. Not reported built.
- Phone: emulator only. Last combined robot run (28 Nov 22:03): web 28 pass, 14 fail; Android 24 pass, 18 fail. Not rerun.
- Phone colours drift from the Mac map. A shared colour source is planned, not built.
- Not tested: a real phone; sound on iPhone and Safari.
- Phone export must work with no connection (Said).

## Agents running now
- The live agent page did not answer, so the running count is unknown.
- Last reported running:
  - the 0.5.0 release workflow (lead, started 10:03);
  - the Spirit third version (lead, 09:36);
  - the map colour and relief fix, partly done; the Rust drawer not started (lead, 08:28).
- Paused: the main repair, paused 10:01 for disk. It resumes after the release.
- Finished: the math engine bake-off (worker, 09:30).
- Blocked by disk, last reported: three engine renders (theatre-2, lottie-1, three-1) (worker, 07:44).

## Money spent on services
- Ledger: $36.56 across 13,564 calls. Up $0.0065 since 08:16, all DeepSeek (last ok 29 Nov 09:50).
- DeepSeek $11.14. OpenRouter $12.37 (28 Nov 18:45). Google $8.70 (28 Nov 22:22). Inworld $3.92 (26 Nov). WaveSpeed $0.29 (25 Nov). Unsettled $0.14.
- Spend cap: $10 US ceiling (audit) against $36.56 in the ledger. No ruling. Lead says new paid calls stay held until a number is set (10:04).
- Small runs: Relic films about $0.004 (worker, 06:53). Math still-stretch refills $0.006 (lead, 08:43).

## Broken, blocked or open
- Main: does not compile in full. Engine tests on the repair branch: 178 of 195 pass; 17 fail from the 25 Nov merge. Repair paused.
- Disk: repeatedly full. Builds, renders and pushes need several GB.
- PR 29: checks cancelled under low disk. PR 30: two clean reviews; checks red. PRs 31 to 33: two clean reviews each; checks blocked on the Mac runner.
- Juju Motion: unexplained frame drift. Manim plot clip not proven in a film.
- Math: 16 frozen stretches; still-stretch checker not built. Stamp covers the numbers.
- Map: colours, name size, stair-step terrain, contrast law, debt legend, Rust drawer, full zz-len11 render, and a timemap-fast handoff all open.
- Spirit: pen drawings; ghosting at 24 s. Cut: 1 of 7.
- Door's open faults (lead, 07:32) stay open.
- Subtitles: word by word conflicts with rule R0.
- Harvest: secret-like strings blanked; rotation is Ambi's.
- Finish check: 1 of 23.

## Waiting on Ambi
1. Spending cap: the number and the split between the two of you. New paid calls stay held until then.
2. Deploy the Door. Rotate the secret-like strings that appeared in old messages.
3. Subtitles: word by word, or keep R0. No ruling yet.
4. Wax-seal sketch: yes or no. Not wired.
5. Listen to the sound set. Not done.
6. Name the first proof channel and the phone model. Plug in a real phone.
7. Confirm three doors and the Door's per-person split.
8. Five Lato font findings: waived to you as font owner.
9. Judge the three rewritten titles; the lead says one still reads awkward.

## Counted by code

- Pull requests: 5 open, 19 merged, 9 closed
- Paid calls in the test ledger: 13564, $36.5597 in all {deepseek: 11.1416, openrouter: 12.368, google: 8.7024, inworld: 3.9231, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7303 ok, 23 refused or failed, last ok 29 Nov 09:50 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 120 ok, 16 refused or failed, last ok 28 Nov 22:22 EAT; inworld 458 ok, 1 refused or failed, last ok 26 Nov 10:54 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 38,423 lines in 15 crates. Skills: 60. Rooms drawn: 22. Decisions: 29. APK files built: 1
- Design-system libraries on disk: camera_motion.json, fonts, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 4
- Logged attempts: 506 kept, 74 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [5, 12, 21]
- The live agent page did not answer, so running agents are unknown

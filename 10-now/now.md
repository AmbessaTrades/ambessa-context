# Juju now

As of 14:21 EAT, Sun 29 Nov 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet
- Covers 12:22 to 14:21 EAT, Sun 29 Nov 2026. Messages run to 14:07.
- 0.5.0 is not published. The 12:24 hold (MUNGURA, TEHUTI) says the shipped rooms lacked the approved 0.5 design. The lead then ordered the 0.5 design into the real screens: 14 screen rebuilds, click tests, two fresh reviews, then publish. Not reported done.
- Flow chart updated and committed as 26c7ca7c on release/0.5.0 (TEHUTI, 14:07). Lead ruling: chart ships with the app. Claim of a shipped release is not confirmed.
- Money property tests (MUNGURA, 14:06; TEHUTI, 14:07): 95 properties, 20+ leaks reported fixed, a z3 cap proof, two reviews signed. Not checked by me. One leak (inv-money-11) pinned as an open todo; Ambi has not ruled on it.
- Super Juju on the API, one 240p film (TEHUTI, 14:01): thinking $0.2815, second call 94.4% from cache, engine $0.1401. Measured by the lead. The end-to-end run stopped at the voice when the Mac data volume filled (282 MB free, 14:00).
- Brand pack round 2 (12:22) and logo cat (12:44) reported done. The two X bio files still disagree.
- Lead ruled 0.5.0 keeps the Door spend cap at $200 a month, $4 per film. Door cap change (CAP_USD 5 to 24) is a threshold change needing countersign; not deployed.
- Disk: 282 MB free at 14:00 (down from 5.7 GiB at 12:19, 8.9 GB at 13:00).
- Release round 2 (12:20): web 48 pass, 0 fail, 2 blocked. Phone tap 23 pass, 1 fail (j21), 1 blocked. Nothing published.
- Attempts: 519 kept (was 511), 74 reverted, 52 inconclusive.
- Mac load now [3, 3, 6] (was [19, 15, 11]).
- Main has not moved. Newest save is still 8d83f900 (03:24).
- Pull requests unchanged: 5 open, 19 merged, 9 closed. PRs 31 to 33 still have failing or skipped checks.

## What worked and what failed
**Worked** (as stated by who measured):
- Web journeys on 0.5.0 round 2: 48 pass, 0 fail (log, 12:20, measured).
- Super Juju thinking on one 240p film: $0.2815, cache read 94.4% on call 2 (log, 14:01, measured by TEHUTI).
- Brand layout: safe box and 2040 ratio asserted in code (log, 12:22).
- Money leak fixes: 95 property tests and a z3 cap proof, two reviews signed (MUNGURA 14:06; not re-run by me).
- Math bake-off verdict: Juju Motion keeps the math films; Motion Canvas refused; Manim kept for exact plots (log, 09:30).

**Failed:**
- Phone tap round 2: j21 fails (only makeable kinds are dealt, offered and ordered). j10 Gate blocked on web and phone.
- Super Juju end-to-end run: stopped at the voice on a full disk (log, 14:01).
- Test server: cannot find ideas or steer (cfg.rs:21, 403). Door off on test servers (door.rs:14) (log, 13:27).
- Juju Motion repeatability: one of three renders drifted from frame 320; cause not traced.
- Spirit: ghosting still visible at 24 s (log, 10:39).

**Refusals, in Ambi's sense:** title packaging refused; "shortest distances between today and tomorrow" refused. Motion Canvas refused by the lead's verdict, not by Ambi.

## App engine and films
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest run is 25 Nov. No new `juju make` film reported since.
- Super Juju API film: super-caspian2, 240p, one run (log 14:01). Not a finished full film.
- Finish check: 1 of 23 clauses true. Not done.
- Map engine: frozen time 19.5 s to 0 at 1080p (TEHUTI 08:43). Fix is in the engine, not yet in the app's Rust drawer. Local, not pushed.
- Spirit: third version re-picks paintings; five of six verified oil. Ghosting at 24 s still visible. Not done.
- Scripts: 61 films in one caption format. No check separates hits from flops.
- Not proven: a voiced film over 10 minutes; the 95 of 100 taste bar; cheap models filling recipes at 95% legal first answers.

## Web app and rooms
- 0.5.0 (log, 12:20): merges room fixes, programs fixes and learn-from-film. Puts the v5 look with three doors on the rooms. The Door deploy is not in 0.5.0.
- Hold (12:24, MUNGURA): shipped rooms lacked the approved 0.5 design (medallions, cauldron, carved cards, jars). The lead ordered 14 Opus screen rebuilds before publish. Not reported done.
- Carved card art: 208 designs finished. 6 of 40 cards have their emblem. No room uses the art yet.
- Still open, last reported at 12:20: every path ends at the practice minute; the five cards are placeholders; Mirror Bend and Feed Sight show broken or empty pictures; the Tank is a drawing.
- Five screen faults found at 11:53 (title cut off on phone, "Your own" repeated, empty Crossroads corner, "Both" tag clipped, grey cat for a missing picture). Fix plan dropped at 11:54. Not re-checked.

## Mac app and APK
- Mac: 0.4.4 is the last named build. Juju icon swapped and re-signed locally at 11:22. Not checked on a fresh install.
- APK: one file built earlier. The 0.5.0 APK is built inside the release run and tapped on the Android emulator (juju_s21). The emulator was closed at 12:44 and boots headless for checks.
- Not pressed: the Android shell itself (WebView, JNI, MediaCodec). The phone tap ran as a Mac program over HTTP, with a stand-in for the Door (log, 12:20).
- Phone: no real phone tested. Sound on iPhone and Safari not tested.

## Agents running now
- The live agent page did not answer, so the running count is unknown.
- Last reported running:
  - 0.5.0 release: 14 screen rebuilds, click tests, two fresh reviewers (TEHUTI 12:25; MUNGURA 12:24);
  - Super Juju builder: finishing the Door connection and the build pass (TEHUTI 13:00, 13:27);
  - the money follow-up applying five lead rulings (MUNGURA 14:06);
  - flow conductor and test fleet on juju-serve (TEHUTI 13:27).
- Finished: brand pack round 2 (12:22); logo cat export (12:44); flow chart commit 26c7ca7c (14:07).
- Paused: the main repair, paused 10:01 for disk. Resumes after the release.

## Money spent on services
- Ledger: $38.45 across 13,851 calls (was $36.56 across 13,564 at 10:18).
- DeepSeek $11.42. OpenRouter $12.96. Google $9.52. Inworld $4.12. WaveSpeed $0.29. Unsettled $0.14.
- OpenRouter spend since 10:18 includes $0.548 spent by the Super Juju architect on 16 Claude calls before the routing fix. Lead says it is now blocked in code.
- Spend cap: the Door's Claude limit is set to $200 a month and $4 per film by lead ruling (TEHUTI 13:27, MUNGURA 14:06). Needs countersign; not deployed. The old $10 cap figure and "no ruling" are superseded for the Door.
- Per-film cost, estimated: about $0.50 to $1.50 per film (lead, 11:22). Super Juju thinking measured at $0.17 to $0.36 per film, thinking only. Full-film "does everything" cost is estimated at about $2.50 with folding and $16 to $20 without, not measured.

## Broken, blocked or open
- 0.5.0 is not published. Phone lock needs a receipt with no fail and no block; none yet. Two fresh reviews owed. Both earlier reviews are stale.
- Disk: 282 MB free at 14:00. The Super Juju end-to-end run stopped on it. The release stops itself under 3 GB.
- Door: deploy not in 0.5.0. Per-person split waits for deploy. Door cap change needs countersign.
- Money leak inv-money-11 (retries under a no-answer count): open todo, Ambi has not ruled.
- Main: does not compile in full. Engine tests: 178 of 195 pass; 17 fail from the 25 Nov merge. Ruling: bring reviewed code back piece by piece. Money meter port done, not pushed.
- PRs 31 to 33: two clean reviews each; checks fail or are skipped. PR 29 cancelled under low disk. PR 30 checks red.
- Map: colour use, name size, stair-step terrain, Rust drawer, debt legend open. Local, not pushed.
- Bug ledger: 967 bugs, 1041 invariants, 152 suspects, 45 plan batches. Invariant rows not executed (checked_now null). 170 not covered. 19 to 22 Nov uncovered.
- Brand: the two X bio files disagree. The round-2 pick is only in _r2; the main file has round-1 wording. No human has picked. X banner not checked in X's header crop. Phone wallpaper not looked at.
- Keys: 12 secret-like strings were blanked from harvested messages (08:04). Rotation is Ambi's.
- Finish check: 1 of 23.

## Waiting on Ambi
1. Ship 0.5.0 now, or hold until the 0.5 design is in the real screens. The lead ordered the rebuild; no ruling from Ambi recorded.
2. Ruling on money leak inv-money-11 (retries under a no-answer count).
3. Countersign the Door cap change: $200 a month, $4 per film.
4. Free disk space, or allow the release to wait.
5. Pick the X bio. Two files disagree.
6. Deploy the Door. Rotate the secret-like strings in old messages.
7. Name the first proof channel and the phone model. Plug in a real phone.
8. Judge the three rewritten titles; the lead says one still reads awkward.
9. Subtitles: word by word, or keep R0. No ruling yet.
10. Listen to the sound set. Not done.

## Counted by code

- Pull requests: 5 open, 19 merged, 9 closed
- Paid calls in the test ledger: 13851, $38.4503 in all {deepseek: 11.4214, openrouter: 12.9618, google: 9.521, inworld: 4.1215, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7515 ok, 23 refused or failed, last ok 29 Nov 14:20 EAT; openrouter 5608 ok, 49 refused or failed, last ok 29 Nov 14:21 EAT; google 133 ok, 16 refused or failed, last ok 29 Nov 14:21 EAT; inworld 486 ok, 1 refused or failed, last ok 29 Nov 14:21 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 38,423 lines in 15 crates. Skills: 60. Rooms drawn: 22. Decisions: 29. APK files built: 1
- Design-system libraries on disk: brand, camera_motion.json, fonts, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 5
- Logged attempts: 519 kept, 74 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [3, 3, 6]
- The live agent page did not answer, so running agents are unknown

# Juju now

As of 12:20 EAT, Sun 29 Nov 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet
- Covers 10:18 to 12:20 EAT, Sun 29 Nov 2026. Messages run to 12:22.
- 0.5.0 round 1 did not ship. It packed the old screens, let a setup digit into the PIN, and failed click tests (2 pass, 44 fail, 4 stuck). The safety lock refused to publish (log, 11:54).
- Round 2 was re-pressed at 12:20 on commit ff886db0 (log, MUNGURA). Web journeys: 48 pass, 0 fail, 2 blocked. Phone tap: 23 pass, 1 fail, 1 blocked. Nothing published. The worker's 11:53 claim that the click tests passed is superseded by this.
- Both reviews of commit 28fb2ce4 came back FINDINGS. They are stale now. Two fresh reviews are still owed.
- Brand pack round 2 was written at 12:13: wallpapers, banners, real 0.5.0 screens, and the 2040 ratio held by code. The X bio wording is not settled (see below).
- The new app icon is in the 0.5.0 release and was swapped into the Mac app locally at 11:22. Not checked by eye.
- Disk: 5.7 GiB free at 12:19 (log). The lead set a 4 GB watch line.
- Bug ledger: 16 harvest sources and 156 invariant rows written (log, 12:21). None run. The checked field is empty on every row.
- Attempts: 511 kept (was 506), 74 reverted, 52 inconclusive.
- Mac load now [19, 15, 11] (1, 5, 15 min). Recently written agent transcripts: 13 (was 4).
- Main has not moved. Newest save is 8d83f900 (03:24). Auto-save writes to a separate save branch.

## What worked and what failed
**Worked** (as stated by who measured):
- Web journeys on 0.5.0 round 2: 48 pass, 0 fail (log, 12:20, measured run).
- Setup-code fix: PIN reads "0 of 4" with the new screens (worker, 11:53).
- Brand layout: safe box and 2040 ratio are asserted in code, not eyeballed (log, 12:22).
- Spirit captions: lowest spoken word 4.56:1 (log, 09:26, measured on frames).
- Command-line tests: 96 passed, 0 failed (log, 09:26).
- Math bake-off verdict: Juju Motion keeps the math films; Motion Canvas refused; Manim kept for exact plots (log, 09:30).

**Failed:**
- Phone tap round 2: j21 fails (only makeable kinds are dealt, offered and ordered). j10 Gate blocked on both web and phone.
- Juju Motion repeatability: one of three renders drifted from frame 320; cause not traced.
- Map colour check: a fresh verifier says NOT VERIFIED (log, 08:28).
- Spirit: ghosting still visible at 24 s (log, 10:39).

**Refusals, in Ambi's sense:** title packaging refused; "shortest distances between today and tomorrow" refused.

## App engine and films
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest run is 25 Nov. No new `juju make` film reported since.
- Finish check: 1 of 23 clauses true. Not done.
- Math: storyboard must give one new thing to see at least every 3 seconds. A still-stretch checker is ruled, not built. Take 2 has 16 frozen stretches.
- Map engine: zz-debt-r5 frozen time 19.5 s to 0 at 1080. The fix is on local branch ramani, not pushed.
- Spirit: a third version re-picks pictures for paintings. Five of six verified oil in v2. Relic owes a one-minute proof rendered three times with a planted bad case. Not done.
- Scripts: 61 films in one caption format. No check separates hits from flops. All checks are warnings.
- Not proven: a voiced film over 10 minutes; the 95 of 100 taste bar; cheap models filling recipes at 95% legal first answers.

## Web app and rooms
- 0.5.0 (log, 12:20): merges the room fixes, the programs fixes and learn-from-film. It puts the v5 look with three doors on the rooms. The Door deploy is not in 0.5.0 (lead, 10:03).
- The release builds rooms from its own checkout. The receipt reads 38 files from the release copy (log, 12:20).
- Carved card art: 208 designs finished (lead, 10:12). 6 of 40 cards have their emblem. No room uses the art yet.
- Not in the release yet: medallion channel faces, the cauldron, the jars, and the carved cards in real screens (worker, 12:09).
- Still open, last reported, not re-measured since 10:18: every path ends at the practice minute; the five cards are placeholders; Mirror Bend and Feed Sight show broken or empty pictures; the Tank is a drawing; the Sound room is one word over the cap; Altar's main action is "pick".
- Five screen faults found on 11:53 (title cut off on phone, "Your own" repeated, empty Crossroads in the corner, "Both" tag clipped, grey cat for a missing picture). Saved. The worker dropped the fix plan at 11:54 because the release only fixes buttons that are actually broken.

## Mac app and APK
- Mac: 0.4.4 is the last named build. The Juju icon was swapped and re-signed locally at 11:22, old icon backed up. Not checked on a fresh install.
- APK: one file built earlier. The 0.5.0 APK is built inside the release run and tapped on the Android emulator (juju_s21).
- Not pressed: the Android shell itself (WebView, JNI, MediaCodec). The phone tap ran as a Mac program over HTTP, with a stand-in for the real Door (log, 12:20).
- Phone: no real phone tested. Sound on iPhone and Safari not tested.
- Phone colours drift from the Mac map. A shared colour source is planned, not built.

## Agents running now
- The live agent page did not answer, so the running count is unknown.
- Last reported running:
  - the 0.5.0 release round 2 (log, 12:20; a third tap press was mid-run at 12:15);
  - the Relic third version of the spirit film (log, 10:39);
  - the bug ledger, invariant rows written, not yet run.
- Finished: brand pack round 2 (log, 12:22); math bake-off verdict (log, 09:30).
- Paused: the main repair, paused 10:01 for disk. Resumes after the release.

## Money spent on services
- Ledger: $36.56 across 13,564 calls. Unchanged since 10:18. Last DeepSeek answer 09:50.
- DeepSeek $11.14. OpenRouter $12.37. Google $8.70. Inworld $3.92. WaveSpeed $0.29. Unsettled $0.14.
- Spend cap: $10 US ceiling (audit) against $36.56 in the ledger. No ruling. Lead says new paid calls stay held until a number is set (10:04).
- Per-film cost: two figures. The log at 11:22 gives $0.50 to $1.50 per film. A worker message at 10:56 claims $0.10 for a two-minute film. Neither is measured for a 20-minute film.

## Broken, blocked or open
- 0.5.0 is not published. Phone lock needs a receipt with no fail and no block; none yet. Both reviews stale. Two fresh reviews owed.
- Door: deploy not in 0.5.0. Per-person split waits for deploy.
- Main: does not compile in full. Engine tests: 178 of 195 pass; 17 fail from the 25 Nov merge. Juju-conduct: 17 red tests traced to the same merge. Ruling: bring reviewed code back piece by piece. Money meter port done, not pushed.
- Disk: repeatedly low. Builds need several GB.
- PRs 31 to 33: two clean reviews each; checks fail or are skipped (GitHub billing; Mac runner not merged). PR 29 cancelled under low disk. PR 30 checks red.
- Map: about 4 of 10 colours used; names 22 to 26 px against 28 px minimum; stair-step terrain; Rust drawer not fixed; no debt legend; full zz-len11 re-render open; final regress run open. Commits local, not pushed.
- Bug ledger: 156 rows with no run and no index. Nothing covers 19 to 22 Nov.
- Brand: the two X bio files disagree. The round-2 pick ("No faces, no stock footage") is only in the round-2 folder; the main file still has the round-1 wording. No human has picked a bio. X banner not checked inside X's header crop. Phone wallpaper not looked at.
- Math: Slate determinism after frame 796 not proven. Stamp covers the card's numbers and the eyes.
- Spirit: ghosting at 24 s. Cut: 1 of 7 separated cleanly.
- Keys: 12 secret-like strings were blanked from harvested messages (log, 08:04). Rotation is Ambi's.
- Finish check: 1 of 23.

## Waiting on Ambi
1. Ship 0.5.0 now, as ordered, or hold until the drawings are in the real screens (worker, 12:09). No answer yet.
2. The spending cap: the number and the split. New paid calls stay held until then.
3. Deploy the Door. Rotate the secret-like strings that appeared in old messages.
4. Pick the X bio. Two files disagree.
5. Subtitles: word by word, or keep R0. No ruling yet.
6. Wax-seal sketch: yes or no. Not wired.
7. Listen to the sound set. Not done.
8. Name the first proof channel and the phone model. Plug in a real phone.
9. Confirm the three doors and the Door's per-person split.
10. Five Lato font findings: waived to you as font owner.
11. Judge the three rewritten titles; the lead says one still reads awkward.

## Counted by code

- Pull requests: 5 open, 19 merged, 9 closed
- Paid calls in the test ledger: 13564, $36.5597 in all {deepseek: 11.1416, openrouter: 12.368, google: 8.7024, inworld: 3.9231, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7303 ok, 23 refused or failed, last ok 29 Nov 09:50 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 120 ok, 16 refused or failed, last ok 28 Nov 22:22 EAT; inworld 458 ok, 1 refused or failed, last ok 26 Nov 10:54 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 38,423 lines in 15 crates. Skills: 60. Rooms drawn: 22. Decisions: 29. APK files built: 1
- Design-system libraries on disk: brand, camera_motion.json, fonts, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 13
- Logged attempts: 511 kept, 74 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [19, 15, 11]
- The live agent page did not answer, so running agents are unknown

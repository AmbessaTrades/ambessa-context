# Juju now

As of 00:27 EAT, Mon 30 Nov 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet
Covers 22:26 to 00:27 EAT, Mon 30 Nov 2026.
- Publish Kit now loads on web and phone at both sizes, with Copy working (journey 59, commit 2dd5ea41; worker). This closes the 501 route fault from the last sheet.
- Money left is now cap minus spent, not a rounded figure (journey 60, web and tap, a877d601; worker).
- Mojo Bag jars show money left. A pot under $0.50 is marked low (journey 61, web only, 32c713ea; worker).
- One person's channel list no longer shows to the next person who signs in (journey 62, web 24ae12ee, phone 3b472fdc; worker).
- On phone, a dropped sign-in opens the sign-in screen, not an empty Shelf (journey 63, 520060f9; worker).
- The overseer's round: the worker reports 18 saved app fixes, each with a click test that failed before and passes after. No one else has checked them.
- Test setup changes: room-copy path fixed (a9d407ed); journey 45 signs Ambi back in (c1f73588); journey 49 needs the delete confirm and now runs last as j89; journey 41 passes after journey 34. Journey 39 now skips controls off screen and passes. The worker calls this a test change, not an app fix.
- Release branch head is 42ab3673 (worker, 00:14). Both suites were rerun there from about 00:14. The lock refused once at 00:14: it counts 25 journeys, and the web service file's commit stamp did not match.
- TEHUTI's log (23:18) says Ambi asked for $80 as the last money for 0.5.0. The cap file reads 80. This is not in the messages.
- Mac load rose from [2, 2, 3] to [10, 12, 12]. No agent transcript was written in the last 10 minutes.

## What worked and what failed
**Worked** (as stated by who measured):
- Full suites at 1ef38f25 (worker, 23:31): web 100 pass, 7 fail, 3 blocked. Phone 101 pass, 6 fail, 3 blocked.
- Journeys 50 to 54: 14 of 14 on web and phone (TEHUTI, 19:52).
- Journeys 59 to 63 went red, then green (worker).

**Failed or open:**
- Suites are not all green. Journey 10 needs a different stand-in Door. Journey 21 needs an environment setting, no code change. Journey 41 fails in full order but passes alone.
- The result of the rerun at 42ab3673 is not reported as of 00:27.
- Refused by TEHUTI (19:31), still true: the Door-gone state shows the Gate; the Mojo pill 7-day figure.
- Pact is unreachable from Crossroads. No pact route exists in either program.
- Cauldron shows "Nothing cooking" while a failed film is in the Door. Not reported fixed.
- The Look sheet still has the length slider and size row. Journey 33 tests it.

## App engine and films
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest run 25 Nov. No new `juju make` film since.
- Finish check: 1 of 23 clauses true. Not done.
- Super Juju: one 240p run measured (TEHUTI, 15:20). Thinking $0.16 to $0.36. A whole 240p film $0.33 to $0.42. No full film finished.
- Juju Motion drifts between identical runs. Determinism is open.
- Main does not compile in full. Engine tests: 178 of 195 pass; 17 fail from the 25 Nov merge.
- Main's newest save is still 8d83f900 (29 Nov 03:24). The release branch is at 42ab3673.
- Size: 38,423 lines in 15 crates; 60 skills; 29 decisions.

## Web app and rooms
- The web build matches the prepared rooms byte for byte (worker, 00:14).
- 22 rooms drawn.
- Tested and passing in 0.5.0: Vessel crash fix (journey 90); Crossroads Make price (34, 6); Settings removed from Crossroads (56); leaf pencil edits the title (57); Shelf phone sheet on screen (58); Publish Kit (59); money left (60); Mojo jars (61); channel list privacy (62); sign-in (63).
- Still open, not reported fixed: Altar Settings opens New Vessel's reshape; "More ideas" changes the top leaf; Cards, Outliers, Refresh this branch and Plan the week not built; a first-time Shelf with no channel bounces to the Altar; locked look cards are silent; four look cards have no still; Your own has no title or paste box; Vessel at 390 and film controls not run.
- Conjuring with a run id gets 501. Conjuring and Spell Strip get 404 on a channel.
- Web Post it stays dimmed with no reason shown.
- Rooms still draw with the old art file, not the new art set (worker, 22:19). The worker names this the biggest open item.
- Carved card art: 208 designs done; 6 of 40 cards have their emblem. No room uses it yet.

## Mac app and APK
- Mac: last named build 0.4.4. Icon swapped and re-signed locally. Not checked on a fresh install.
- APK: the only one on disk is 0.5.0, built 17:54 at 262f5603. It predates every fix above and has not been rebuilt. The worker says its rooms file differs from the prepared one by one phone line.
- Phone tests run as a Mac program over HTTP, with a stand-in for the Door. The Android shell itself is not pressed.
- No real phone tested. Sound on iPhone and Safari not tested.

## Agents running now
- The live agent page did not answer. The running count is unknown.
- Worker: last message 00:14. Rerunning both suites at 42ab3673. Drafting the test target list.
- Overseer (one Opus): the worker reports its 18 fixes are done. Its session did not close by itself. The worker expects the 80-minute limit to end it about 23:41. Not confirmed.
- Release run: join, phone check, two reviewers and publish are still pending. The worker expects the next step around 00:30.
- TEHUTI: last log 23:18. Lead: last message 18:13. MUNGURA: last message 19:01.

## Money spent on services
- Test ledger: 14,040 paid calls, $40.02 in all. OpenRouter $13.01, DeepSeek $11.67, Google $9.99, Inworld $4.20, Anthropic $0.73, WaveSpeed $0.29, unsettled $0.14. Unchanged.
- Last paid answers: DeepSeek 29 Nov 19:31; OpenRouter 19:35; Google 15:37; Inworld 15:36; Anthropic 15:34; WaveSpeed 25 Nov 11:24.
- The ledger has no paid answer after 19:35, though the release run kept working until 00:14. Release spend is only agent estimates.
- Release cap: $80, set final (TEHUTI, 23:18). Worker estimates: about $48 used and $32 left at 22:22; about $25 left at 23:18. About $5 of the $7 overseer round was spent (worker, 23:31). Estimates only.
- Join and overseer budgets are $7 per job.
- Lead's Console balance: $197.70 at 16:12 Sun. Not re-checked.
- Door cap change ($200 a month, $4 a film): proposed, needs countersign, not deployed.
- A full film: about $2.50 with fold, $16 to $20 without. Estimated, not measured.

## Broken, blocked or open
- 0.5.0 is not published.
- Suite result at 42ab3673 is unknown. The lock refused at 00:14.
- Journey 39 passes after a test change. The app is not shown fixed.
- Journey 41 failure is order-based and only partly addressed.
- The worker's list holds 22 more sweep faults for 0.5.1. The lead must rule on two: whether the Cauldron lists films made on the other phone, and where sign-in lands after a session expires.
- Serve faults 1, 2, 3, 6 and writing speed have no owner group. The lead must route them.
- Phone faults 7 to 10 (juju-core switch, session loss, land-110m pack, loudness) not done. They need film builds, and the Door needs shared lock state.
- Door deploy is not in 0.5.0.
- Money leak inv-money-11: open.
- PRs: 5 open, 19 merged, 9 closed. PR 29 cancelled. PR 30 checks red. PRs 31 to 33 checks failing or skipped.
- A credential pasted in chat (16:06 Sun): no report that it was deleted or rotated. Rotation is Ambi's.
- Brand: three X bio options written (13:01 Sun); none chosen.
- Not proven: a phone on a real device; a fresh Mac install; a Shelf film or copy-title step on the real build.

## Waiting on Ambi
1. Confirm the $80 cap as the last money for 0.5.0. The day log says Ambi asked; the messages do not show it.
2. Rule on the Blacksite deletion (deleted 20:20; lessons kept as text).
3. Countersign the Door cap change ($200 a month, $4 a film).
4. Rule on money leak inv-money-11.
5. Decide the Cauldron fault: fix before publish, or ship with it.
6. Judge the rebuilt screens and rewritten titles before publish. The lead says one still reads awkward.
7. Delete the pasted credential and rotate it. Ambi's key was saved to the Mac keychain at 19:09; value not logged.
8. Name the first proof channel and the phone model. Plug in a real phone.
9. Pick the X bio.

## Counted by code

- Pull requests: 5 open, 19 merged, 9 closed
- Paid calls in the test ledger: 14040, $40.0205 in all {deepseek: 11.6661, openrouter: 13.0067, google: 9.9935, inworld: 4.1996, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288, anthropic: 0.7301}
- Paid services answering: deepseek 7665 ok, 23 refused or failed, last ok 29 Nov 19:31 EAT; openrouter 5617 ok, 49 refused or failed, last ok 29 Nov 19:35 EAT; google 144 ok, 16 refused or failed, last ok 29 Nov 15:37 EAT; inworld 499 ok, 1 refused or failed, last ok 29 Nov 15:36 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT; anthropic 6 ok, 0 refused or failed, last ok 29 Nov 15:34 EAT
- Rust: 38,423 lines in 15 crates. Skills: 60. Rooms drawn: 22. Decisions: 29. APK files built: 1
- Design-system libraries on disk: brand, camera_motion.json, fonts, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 531 kept, 75 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [10, 12, 12]
- The live agent page did not answer, so running agents are unknown

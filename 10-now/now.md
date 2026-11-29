# Juju now

As of 16:22 EAT, Sun 29 Nov 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet
- Covers 14:21 EAT to 16:22 EAT, Sun 29 Nov 2026. Newest message is 16:22.
- 0.5.0 is not published. The lead says the release run is working on the API credit: crossroads, shelf, gate and Mojo Bag are being rebuilt (16:22, lead). A worker reports the shelf room (tank.html) is written and under a browser probe (16:22, worker). Not tested end to end.
- API credit: the first Opus call was refused on 16:06 ("Credit balance is too low"). Lead reports (16:12) the lead now runs through the Agent SDK, which the credit covers. Lead reports $197.70 left in Console at 16:12. Nothing else confirmed.
- Super Juju round 2 (Coven, "does everything" mode, keys) and the money follow-up are paused until 0.5.0 ships (16:12, lead). Their work sits on their own branches.
- Lead reports one earlier run cost about $1 to $2, outside the $30 board count (16:16, lead).
- Disk: 9.6 GB free (16:22, lead). Lead deleted old builds and caches; kept the phone toolchain. Disk was 282 MB at 14:00 and 2.8 GB at 15:20.
- Super Juju: lead reports real Claude calls through the Door, about $2.30 total (16:12, lead).
- Mojo Bag: the Mojo Bag pill goes to the tank room (flow/app.json, read by a worker, 16:16). Not confirmed built.
- Fact check: money property tests 95 properties, two reviews signed (MUNGURA 14:06). Not re-run by me.
- Ledger after 15:... : Anthropic 6 calls ok, last 15:34 EAT. Total paid calls 14038, $40.0187 in all.
- Attempts: 527 kept (was 519), 75 reverted, 52 inconclusive.
- Mac load now [10, 12, 14] (was [3, 3, 6]).
- Main has not moved. Newest save is still 8d83f900 (03:24).
- Pull requests unchanged: 5 open, 19 merged, 9 closed. PRs 31 to 33 still have failing or skipped checks.

## What worked and what failed
**Worked** (as stated by who measured):
- Super Juju on the API: one 240p film, thinking $0.2815, cache read 94.4% on call 2 (TEHUTI 14:01, measured).
- Super Juju round 1 at 240p (lead, 15:19): thinking $0.16 warm, $0.27 to $0.28 cold; whole film $0.33 to $0.42. Cache reused 90 to 94%.
- Money fixes: 95 property tests, z3 cap proof, two reviews signed (MUNGURA 14:06; not re-run by me).
- Brand pack round 2 (12:22) reported done.

**Failed:**
- Phone tap round 2 (12:20 receipt): j21 fails (only makeable kinds dealt, offered and ordered). j10 Gate blocked on web and phone.
- First API release lead: refused, "Credit balance is too low" (16:06, TEHUTI). Nothing spent.
- Super Juju end-to-end run: stopped at the voice on a full disk (14:01).
- Test server: cannot find ideas or steer (cfg.rs:21, 403); Door off on test servers (door.rs:14) (13:27).
- Juju Motion repeatability: one of three renders drifted from frame 320 (cause not traced).
- Spirit: ghosting still visible at 24 s (10:39).

**Refusals, in Ambi's sense:** title packaging refused; "shortest distances between today and tomorrow" refused. Motion Canvas refused by the lead's verdict, not by Ambi.

## App engine and films
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest run 25 Nov. No new `juju make` film reported since.
- Super Juju films: super-caspian2, 240p, one measured run (14:01). Round 1 test films reported at 240p (15:19). Not finished full films.
- Finish check: 1 of 23 clauses true. Not done.
- Map engine: frozen time 19.5 s to 0 at 1080p (08:43). Fix is in the engine, not yet in the app's Rust drawer. Local, not pushed.
- Spirit: captions pass contrast 4.5:1 (TEHUTI 09:26). Ghosting still visible at 24 s (10:39). Not done.
- Math: Juju Motion keeps the math films; Manim for exact plots; Motion Canvas refused (09:30). Juju Motion drifts; determinism open.

## Web app and rooms
- 0.5.0 (12:20): web 48 pass, 0 fail, 2 blocked. Measured on the release checkout.
- Hold (12:24, MUNGURA): shipped rooms lacked the approved 0.5 design. The lead ordered 14 screen rebuilds before publish.
- Lead (16:16): 11 screens, 4 at a time, then a join step, 12 click testers, Opus fixers, a second fleet, emulator check, two reviewers, publish. Not reported done.
- Shelf room (worker, 16:19 to 16:22): rewritten on live data at `tank.html`; the Read again and hold controls are wired to `/api/purse`. Lock write is a stub on the Mac, so a lock the server does not confirm shows a failed state. Journey 22 probe in progress; one setup-code field missing in the scratch copy, being fixed (16:22). Not tested.
- Flow chart committed 26c7ca7c on release/0.5.0 (14:07). Lead ruling: chart ships with the app.
- Still open, last reported at 12:20: every path ends at the practice minute; five cards are placeholders; Mirror Bend and Feed Sight show broken or empty pictures; the Tank is a drawing.
- Carved card art: 208 designs finished. 6 of 40 cards have their emblem. No room uses the art yet.

## Mac app and APK
- Mac: 0.4.4 is the last named build. Juju icon swapped and re-signed locally at 11:22. Not checked on a fresh install.
- APK: one file built earlier. The 0.5.0 APK is built inside the release run; the emulator was closed at 12:44 and boots headless for checks.
- Not pressed: the Android shell itself (WebView, JNI, MediaCodec). The phone tap ran as a Mac program over HTTP, with a stand-in for the Door (12:20).
- No real phone tested. Sound on iPhone and Safari not tested.

## Agents running now
- Lead reports (16:16 to 16:22): a code-decided release run with Haiku screen builders and Opus joining, fixes and reviews. Four screen builders started 16:16. Running count not confirmed.
- Worker reports: shelf room porter (16:16 to 16:22); crossroads port from an earlier owner (16:17).
- The live agent page did not answer in the last sheet; the count is unknown.
- Paused: main repair (10:01, for disk). Super Juju round 2 and the money follow-up (until 0.5.0 ships).

## Money spent on services
- Ledger: $40.02 across 14,038 calls (was $38.45 across 13,851 at 14:21).
- DeepSeek $11.67. OpenRouter $13.01. Google $9.99. Inworld $4.20. WaveSpeed $0.29. Anthropic $0.73 (ledger). Unsettled $0.14.
- Lead reports Super Juju's real Claude test calls about $2.30 in total (16:12). The lead's first run cost about $1 to $2 outside the board count (16:16).
- Release run hard cap: $30 total; Haiku jobs $1.50 each, Opus $4 each (lead, 16:16). The lead says the true total may be $1 to $2 over $30 (Estimated).
- Claude limit: $200 a month and $4 a film is the lead's ruling. It needs countersign and is not deployed. Lead says the API credit shows $197.70 left (16:12).
- Per-film cost, estimated: about $0.50 to $1.50 per film (lead, 11:22). Super Juju thinking measured at $0.16 to $0.36 per film, thinking only. Full-film "does everything" cost estimated at about $2.50 with folding and $16 to $20 without; not measured.

## Broken, blocked or open
- 0.5.0 is not published. Phone lock needs a receipt with no fail and no block; none yet. Two fresh reviews owed. Both earlier reviews are stale.
- Disk: 9.6 GB free at 16:22 (lead). The release stops itself under 3 GB.
- Door: deploy not in 0.5.0. Per-person split waits for deploy. Door cap change needs countersign.
- Money leak inv-money-11 (retries under a no-answer count): open todo, Ambi has not ruled.
- Main: does not compile in full; engine tests 178 of 195 pass, 17 fail from the 25 Nov merge.
- PRs 31 to 33: two clean reviews each; checks fail or are skipped. PR 29 cancelled under low disk. PR 30 checks red.
- Bug ledger: 967 bugs, 1041 invariants, 152 suspects, 45 plan batches. No invariant executed (checked_now null). 170 not covered. 19 to 22 Nov uncovered.
- Brand: the two X bio files disagree; no human has picked. X banner not checked in X's header crop. Phone wallpaper not looked at.
- Keys: 12 secret-like strings were blanked from harvested messages (08:04). A key was pasted in chat (16:06); lead asked Ambi to delete it. Rotation is Ambi's.
- Finish check: 1 of 23.

## Waiting on Ambi
1. Add API credit or confirm the $197 balance is usable; lead says the release can start now on the Agent SDK. Say "done" if asked.
2. Run `juju-lead key` once in the terminal so future runs work without the lead.
3. Ruling on money leak inv-money-11.
4. Countersign the Door cap change: $200 a month, $4 per film.
5. Free disk space, or allow the release to wait.
6. Pick the X bio. Two files disagree.
7. Deploy the Door. Rotate the secret-like strings, and delete the key pasted in chat (16:06).
8. Name the first proof channel and the phone model. Plug in a real phone.
9. Ship 0.5.0 now, or hold for the rebuilt screens (lead's run is the rebuild).
10. Judge the three rewritten titles; the lead says one still reads awkward.

## Counted by code

- Pull requests: 5 open, 19 merged, 9 closed
- Paid calls in the test ledger: 14038, $40.0187 in all {deepseek: 11.6658, openrouter: 13.0052, google: 9.9935, inworld: 4.1996, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288, anthropic: 0.7301}
- Paid services answering: deepseek 7664 ok, 23 refused or failed, last ok 29 Nov 15:44 EAT; openrouter 5616 ok, 49 refused or failed, last ok 29 Nov 15:38 EAT; google 144 ok, 16 refused or failed, last ok 29 Nov 15:37 EAT; inworld 499 ok, 1 refused or failed, last ok 29 Nov 15:36 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT; anthropic 6 ok, 0 refused or failed, last ok 29 Nov 15:34 EAT
- Rust: 38,423 lines in 15 crates. Skills: 60. Rooms drawn: 22. Decisions: 29. APK files built: 1
- Design-system libraries on disk: brand, camera_motion.json, fonts, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 5
- Logged attempts: 527 kept, 75 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [10, 12, 14]
- The live agent page did not answer, so running agents are unknown

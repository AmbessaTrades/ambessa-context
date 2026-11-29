# Juju now

As of 18:23 EAT, Sun 29 Nov 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet
- Covers 16:22 EAT to 18:23 EAT, Sun 29 Nov 2026.
- Release 0.5.0 is built on `release/0.5.0` at commit 262f5603 (17:54, TEHUTI). Build matches on the checkout and targets.json (18:06, lead). Not published.
- Gate room committed c19b6419 (17:23, TEHUTI). Crossroads ported to v5, committed 43c26826 (16:54, TEHUTI). Both pass some journeys; see Web app.
- Shelf room (tank.html) written and under a browser probe at 16:22 (worker). Not tested end to end.
- Click sweep, round 1 (18:22, worker): 9 faults recorded in `runs/fleet/click/r1-1.json`. Round 1 is partial.
- Click sweep, round 1, lead (18:13): 4 wrong-result faults at 1440 on web, same 3 wrong-result faults on tap. 0 dead controls on both targets (49 presses each). The 390x844 runs and the film controls were not run. The lead's receipt is `runs/fleet/click/r1-3.json`, uncommitted.
- Lead's fault list (18:13): Cauldron shows "Nothing cooking" while a planted failed film is in the Door. Conjuring with a run id returns 501. Conjuring and Spell Strip return 404 on a channel route. Cause not proven.
- Worker's fault list (18:11 to 18:13, `r1-2.json`): 3 money faults, 3 wrong-result, 4 dead-control, 0 layout. Includes "Make" with no price on the sheet, "More ideas" with no price, Pact unreachable from Crossroads, Open button needs name and a confirm box.
- Correction to the sheet at 16:22: the last sheet said Mojo Bag pill was going to the tank room; not confirmed.
- Disk: 4.7 GB free at 17:54 (TEHUTI). Earlier 9.6 GB at 16:22 is stale.
- Money: API credit issue at 16:06 (blocked). Lead reports $197.70 left in Console at 16:12. Lead reports real Super Juju calls about $2.30 total (16:12). Not re-checked here.
- Super Juju round 2 and money follow-up remain paused until 0.5.0 ships (16:12, lead).
- Mac load last seen [14, 11, 8] (18:23). Main has not moved: newest save 8d83f900 (29 Nov 03:24).
- Pull requests: 5 open, 19 merged, 9 closed. PRs 31 to 33 still show failing or skipped checks.

## What worked and what failed
**Worked** (as stated by who measured):
- Super Juju on the API: one 240p film, thinking $0.2815, cache read 94.4% on call 2 (TEHUTI 14:01, measured).
- Super Juju round 1 at 240p: thinking $0.16 warm, $0.27 to $0.28 cold; whole film $0.33 to $0.42 (TEHUTI 15:20, measured).
- Money property tests: 95 properties, 20+ leaks fixed, z3 cap proof, two reviews signed (MUNGURA 14:06). Not re-run here.
- Web journeys at 12:20: 48 pass, 0 fail, 2 blocked on the release checkout (MUNGURA, measured). Phone: 23 pass, 1 fail, 1 blocked (same receipt).
- Gate: journeys 1 and 10 pass at 390 and 1440 on web, and at 390 on tap (TEHUTI 17:23, measured).
- Crossroads v5: web journeys 16 of 16 at 390 and 1440, tap 8 of 8 at 390 (TEHUTI 16:54, measured).
- Integration suites at 17:54 (TEHUTI): web 48 pass, 0 fail, plus j10 2 of 2; tap 24 pass, 0 fail, plus j10 1 of 1. Dry-run release rc 0.

**Failed:**
- Phone j21 fails: only makeable kinds are dealt, offered and ordered (12:20 receipt).
- Round 1 release: packed old screens, PIN digit leak, click tests 2 pass, 44 fail, 4 stuck (TEHUTI 11:54). Safety lock refused publish.
- First API release lead refused: "Credit balance is too low" (16:06). Nothing spent.
- Super Juju end-to-end run stopped at the voice on a full disk (14:01).
- Test server cannot find ideas or steer (cfg.rs:21, 403); Door off on test servers (door.rs:14) (13:27).
- Juju Motion one of three renders drifted from frame 320 (cause not traced).
- Spirit: ghosting still visible at 24 s (10:39).
- Click sweep (18:13, lead; 18:22, worker): wrong results and dead or missing controls listed in the sections below. Verified by screenshots, per the worker.
- Architect spent $0.548 from the OpenRouter pot on Claude calls before the correction (13:01, TEHUTI). Refusal added: Claude through OpenRouter is now blocked.

**Refusals, in Ambi's sense:** title packaging refused; "shortest distances between today and tomorrow" refused. Ambi said ship 0.5.0 as is, no app redesign, then the release was held until the 0.5 design reached the real screens (12:25, TEHUTI).

## App engine and films
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest run 25 Nov. No new `juju make` film since.
- Super Juju films: super-caspian2 at 240p, one measured run (14:01). Round 1 test films at 240p (15:20). Not finished full films.
- Finish check: 1 of 23 clauses true. Not done.
- Math: Juju Motion keeps the math films; Manim for exact plots; Motion Canvas refused (10:39, TEHUTI). Juju Motion drifts between identical runs; determinism open.
- Bug ledger: 967 bugs, 1041 invariants, 152 suspects, 45 plan batches (12:42 and 12:21). No invariant executed.
- Cauldron, planted failed film: "Nothing cooking" shown while the film is in the Door (lead, 18:13). Cause not proven.

## Web app and rooms
- 0.5.0 on `release/0.5.0`, commit 262f5603 (17:54). Web and tap suites green at that commit (see Worked). Not published.
- Shelf room (tank.html) rewritten on live data; Read again and hold wired to `/api/purse`. Lock write is a stub on the Mac. Not tested end to end (worker, 16:22).
- Click sweep, round 1 (lead, 18:13; worker 18:22):
  - Money: Make button has no price on the Make sheet; "More ideas" has no price; Pact has "What it costs" only.
  - Wrong results: Altar ⋯ Settings opens New Vessel's reshape, not the Vessel. Gris-gris press under open card navigates away. Pact unreachable from Crossroads and shows "No film is waiting here" when opened directly. "More ideas" changes the top leaf.
  - Dead or missing: first-time Shelf door does nothing (no channel); locked look cards are silent; four look cards have no still; Your own has no "What it is about" or "Title" boxes and no paste box; Crossroads lacks the spec's Why, Outliers, Plan the week, See price and related controls.
  - Lead's totals on web at 1440: 4 faults (3 wrong-result, 1 slow borderline). Tap at 1440: same 3 wrong-result. Dead controls: 0 on both (49 presses each).
- Typed-DELETE works and persists (worker, 18:21).
- Looks: "Ready-made" chart label differs from approved "From a look" wording (worker, 18:08).
- Not run: the Vessel room on both targets; New Vessel "From a channel" and "One line" tabs; tap card, receipt and Vessel stages; 390x844 controls and film controls (Approve, Play, Stop, Carry on, comment).
- Carved card art: 208 designs finished. 6 of 40 cards have their emblem. No room uses the art yet (13:01, TEHUTI).

## Mac app and APK
- Mac: 0.4.4 is the last named build. Icon swapped and re-signed locally (11:22). Not checked on a fresh install.
- APK: 0.5.0 APK sha256 9e49ccb1…be3d built at 17:54 (TEHUTI). The emulator was closed at 13:01 and boots headless for checks.
- Not pressed: the Android shell itself (WebView, JNI, MediaCodec). The phone tap runs as a Mac program over HTTP with a stand-in for the Door (12:20).
- No real phone tested. Sound on iPhone and Safari not tested.

## Agents running now
- The live agent page did not answer, so the running count is unknown.
- Lead (18:06 to 18:13): click sweep and fault report. Stopped its two test servers.
- Worker (18:08 to 18:23): click sweep on web and tap, round 1. Stopped its sweeps and servers before reporting.
- Paused: main repair (10:01, for disk). Super Juju round 2 and money follow-up (until 0.5.0 ships).

## Money spent on services
- Ledger (last sheet, 16:22): $40.02 across 14,038 calls. Not updated in FACTS here.
- DeepSeek $11.67. OpenRouter $13.01. Google $9.99. Inworld $4.20. WaveSpeed $0.29. Anthropic $0.73 (ledger). Unsettled $0.14.
- Lead reports Super Juju's real Claude test calls about $2.30 total (16:12). Lead reports the API credit shows $197.70 left (16:12).
- Release run hard cap: $30 total; Haiku jobs $1.50 each, Opus $4 each (lead, 16:16). Lead says the true total may be $1 to $2 over $30 (estimated).
- Claude limit proposal: $200 a month and $4 a film. Needs countersign. Not deployed.
- Per-film cost, estimated: about $0.50 to $1.50 (TEHUTI 11:22). Super Juju thinking measured at $0.16 to $0.36 per film. Full "does everything" film estimated at about $2.50 with fold and $16 to $20 without; not measured.
- Ambi asked where money matters most: voice (Inworld, $3.92 of $36.55 spent), thinking budget, thumbnails (13 cents to 5 cents each), pictures free (10:39, TEHUTI).

## Broken, blocked or open
- 0.5.0 not published. Two fresh reviews owed; the earlier reviews are stale. Phone lock needs a receipt with no fail and no block. Round 1 click sweep is partial; faults above are open.
- Disk: 4.7 GB free at 17:54 (TEHUTI). Release stops itself under 3 GB.
- Door: deploy not in 0.5.0. Door cap change needs countersign.
- Money leak inv-money-11 (retries under a no-answer count): open todo, Ambi has not ruled.
- Claude through OpenRouter: now refused by scripts (tested with no call).
- Main: does not compile in full; engine tests 178 of 195 pass, 17 fail from the 25 Nov merge.
- PRs 31 to 33: checks fail or are skipped. PR 29 cancelled under low disk. PR 30 checks red.
- Bug ledger: no invariant executed (checked_now null). 170 not covered. 19 to 22 Nov uncovered.
- Brand: the two X bio files disagree; no human has picked. X banner not checked in X's header crop. Phone wallpaper not looked at.
- Keys: 12 secret-like strings blanked from harvested messages (08:04). A key was pasted in chat (16:06); lead asked Ambi to delete it. Rotation is Ambi's.
- Finish check: 1 of 23.

## Waiting on Ambi
1. Add API credit or confirm the $197 balance is usable. Say "done" if asked.
2. Run `juju-lead key` once in the terminal so future runs work without the lead.
3. Ruling on money leak inv-money-11.
4. Countersign the Door cap change: $200 a month, $4 per film.
5. Free disk space, or allow the release to wait.
6. Pick the X bio. Two files disagree.
7. Deploy the Door. Rotate the secret-like strings, and delete the key pasted in chat (16:06).
8. Name the first proof channel and the phone model. Plug in a real phone.
9. Ship 0.5.0 now, or hold for the click-sweep faults and the rebuilt screens.
10. Judge the rewritten titles; the lead says one still reads awkward.
11. Decide the Cauldron "Nothing cooking" fault and the 501 and 404 route faults before publish.

## Counted by code

- Pull requests: 5 open, 19 merged, 9 closed
- Paid calls in the test ledger: 14038, $40.0187 in all {deepseek: 11.6658, openrouter: 13.0052, google: 9.9935, inworld: 4.1996, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288, anthropic: 0.7301}
- Paid services answering: deepseek 7664 ok, 23 refused or failed, last ok 29 Nov 15:44 EAT; openrouter 5616 ok, 49 refused or failed, last ok 29 Nov 15:38 EAT; google 144 ok, 16 refused or failed, last ok 29 Nov 15:37 EAT; inworld 499 ok, 1 refused or failed, last ok 29 Nov 15:36 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT; anthropic 6 ok, 0 refused or failed, last ok 29 Nov 15:34 EAT
- Rust: 38,423 lines in 15 crates. Skills: 60. Rooms drawn: 22. Decisions: 29. APK files built: 1
- Design-system libraries on disk: brand, camera_motion.json, fonts, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 529 kept, 75 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [14, 11, 8]
- The live agent page did not answer, so running agents are unknown

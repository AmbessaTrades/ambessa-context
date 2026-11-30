# Juju now

As of 06:29 EAT, Mon 30 Nov 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet
Covers 04:29 to 06:29 EAT, Mon 30 Nov 2026.
- The free phone test on the 0.5.0 APK is done: 38 problems reported, 32 confirmed by a second tester, all minor (TEHUTI 05:26; lead 05:27).
- The live server now runs the 0.5.0 code. Its spend cap went from $5 to $16. Server tests: 61 pass, 0 fail (lead 05:13; TEHUTI 05:52).
- Correction: the "$1.81 left" figure in the last sheet is superseded. The lead reports the pill read $12.81 after a relaunch (05:27). The worker read $12.79 at 06:00 and 06:05.
- The Gris-gris paid film test passed at 05:55 for $0.10 (lead 05:56).
- The High Juju paid test failed. A Kingdoms idea (GEOTORYX) stopped at the polities step, which is not yet ported to juju-core. The worker reports no charge (06:00).
- The paid learn-from-film test did not run. The worker found no paste field on any reachable screen (06:06).
- Phone fixes committed by the worker, 06:14 to 06:23: title Cancel (087d0d58), learn link on the Your-own sheet and Rival card (9dbe8853), money headline line (d3305195), slider drag gate (e43d2d68), and one more (898e0833). The messages do not name the fault for 898e0833. The full suites were running at 06:23. No result yet.
- The 0.5.1 run in code mode started at 05:50. $60.56 of $100 was spent at 05:56 (TEHUTI). TEHUTI estimates $30 to $34 more. Nothing is shipped.
- No plan chart was deleted. Five charts exist; four are read by code. A line in the agent front-door file now says to open the main chart first. The lead reports this was not saved at 05:58. TEHUTI says the hourly auto-save should pick it up. Not verified.

## What worked and what failed
**Worked** (by who measured):
- Free phone round on 0.5.0: testers went through every room. A second tester rechecked each problem (lead 05:25).
- Server tests: 61 pass, 0 fail (lead 05:13).
- Gris-gris film test: passed, $0.10 (lead 05:56).
- Web and tap suites at d3cd8dbb: 107 pass, 0 fail each (lead 03:17). Still the newest full result.
- Title, learn-link and slider journeys: the worker reports red, then green, at web and phone sizes.

**Failed:**
- High Juju Kingdoms film stopped at the polities step (worker 06:00).
- Learn-from-film path not found (worker 06:06). Fix R1 is committed, not yet run.
- Money pill stale: it showed $1.81 for about an hour after the cap raise, until relaunch (lead 05:27). Worker's reading: the page asks for the figure only on load and on return. Fix S2 has no result yet.
- The $22.60 total in the Mojo Bag is the sum of the AI services' own accounts, not Juju's money (worker 06:09). Fix S1 is committed; no suite result.
- Slider: a vertical touch moved it from 60 to 94 at 390 wide (worker, red, 06:18).
- Journey 1 fails in both red and green runs. It only sets the PIN (worker 06:23). This is a test problem, not an app fault.

**Not tested:** no film has been made, finished and played on a phone. The learn path has not been run.

## App engine and films
- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. No new run listed since 25 Nov.
- Kingdoms cannot finish. The worker reads the code as showing that only the wealth and series films can finish (06:09). The phone and web still offer MAKE for Kingdoms. Port the step or hide the button: neither is done.
- Main does not compile in full. Engine tests: 178 of 195 pass, 17 fail from the 25 Nov merge (last sheet; not re-run). Newest save on main: 8d83f900, 29 Nov 03:24.

## Web app and rooms
- Web 0.5.0 is live and shows 0.5.0 (TEHUTI 03:21).
- Open from the 0.5.0 round (lead 05:27; TEHUTI 05:26): the money pill stale; the mismatched $22.60 headline; broken Rival and face pictures; the Thinking sheet shows both Lean-on options ticked; the back button sometimes goes to the wrong room; no sign when offline.
- Thinking sheet switch works: High Juju on, then back to Gris-gris (worker 06:00).
- Crossroads: Make shows "$0.15" against a $0.03 button, and Your own's Make has no price (lead, 21:17 on 29 Nov). No fix reported.
- The Pact cannot be reached from either Make path (22:18 on 29 Nov). No fix reported.
- Journeys 39, 41 and 49 to 54 fail in full order and pass alone (21:05 on 29 Nov). No fix reported.
- Front screen: the lead first held it for Ambi as a design call (05:27). Then code mode was told to match it to the approved sheets (05:40). No ruling from Ambi appears in the messages.

## Mac app and APK
- APK 0.5.0 is published. Its checksum matched the site (TEHUTI 03:21). Built from d3cd8dbb.
- The 0.5.1 APK is not built. Code mode will build it after the checks.
- The free phone round ran on an emulator, signed in to the live account (TEHUTI 05:26).
- Mac app: last named build 0.4.4. Not checked on a fresh install.
- Not tested: a real phone model; sound on iPhone or Safari.

## Agents running now
- At 06:29 no agent transcript was written in the last 10 minutes. Mac load [5, 5, 5]. The live agent page did not answer. Running agents are not confirmed.
- Code mode 0.5.1 run (started 05:50): last status 06:00. The High Juju test stopped; the learn test is pending. What it did after 06:00 is not shown.
- Phone fix worker: last message 06:23. Full suites running. No result.
- Lead: last message 05:58 (charts). It stopped its own run at 05:40 to hand over to code mode.
- TEHUTI: last log 06:00.
- MUNGURA: last message 19:01 on 29 Nov.

## Money spent on services
- Test ledger: 14,040 paid calls, $40.02 in all. DeepSeek $11.67, OpenRouter $13.01, Google $9.99, Inworld $4.20, Anthropic $0.73, WaveSpeed $0.29, unsettled $0.14.
- Release run: $60.46 of $80 at publish (TEHUTI 03:21).
- Code mode 0.5.1: $60.56 of $100 spent at 05:56. The run stops before passing $100.
- Phone test account: $12.79 left (worker 06:00). Before the cap raise, the Door had $3.19 spent (lead 05:13).
- Proposed Door change, $200 a month and $4 a film: needs countersign. Not deployed (last sheet).
- Lead's Console balance: $197.70 at 16:12 on 29 Nov. Not re-checked.

## Broken, blocked or open
- Kingdoms films stop at the polities step. MAKE still shown for Kingdoms. Not fixed.
- Learn-from-film: no way to paste a link until R1 is in a build. Paid learn test not run.
- Money pill stale, and the $22.60 headline mismatch: fixes committed or in progress, no suite result.
- Broken Rival and face pictures: the worker reads the cause from code. The phone would keep its own copy. Not measured or fixed yet.
- Journey 1 fails in red and green runs. Journeys 39, 41, 49 to 54 fail in full order.
- Crossroads prices and the Pact: not reported fixed.
- Cauldron: the failed High Juju film shows "Needs you" with the reason. The last sheet's "Nothing cooking" fault has not been re-checked.
- Lock line reads 25 journeys; the receipt lists 110 with 55 run. Not checked.
- PRs: 5 open, 19 merged, 9 closed. PR 29 was cancelled. PR 30 checks red. PRs 31 to 33 checks failing or skipped.
- Skills drifted from their fingerprints (PR-checking skill and Ghost Onions). Update waits for a second reviewer's sign-off (lead 05:24).
- The shipped release is not merged into main. Merge request waits for two reviews (lead 05:24).
- Credential pasted in chat (16:06 on 29 Nov): no report that it was deleted or rotated.
- Not proven: a real phone beyond the test device; a film finished on 0.5.0; a fresh Mac install.

## Waiting on Ambi
1. Look-alike channels "Spiral5D" and "spiral 5d": rename or keep. Left as is; the lead and worker call them Ambi's real channels.
2. Front screen: the design call (05:27), or the approved-sheet plan code mode is following (05:40). Confirm which.
3. Rule on the Crossroads money faults and the Pact gap for 0.5.1.
4. Delete the pasted credential and rotate it.
5. Countersign the $200 a month Door cap change.
6. Rule on money leak inv-money-11.
7. Name the first proof channel. Decide whether to keep the test PIN in use.
8. Judge the rebuilt screens and rewritten titles.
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
- Mac load (1, 5, 15 min): [5, 5, 5]
- The live agent page did not answer, so running agents are unknown

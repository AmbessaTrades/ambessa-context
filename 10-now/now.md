# Juju now

As of 08:31 EAT, Mon 30 Nov 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet
Covers 06:29 to 08:31 EAT, Mon 30 Nov 2026.
- The 0.5.1 phone fixer committed fixes P2 (pictures), P3 (back button), P4 (chapters) and P5 (ideas) (06:38 log). It reports red-then-green web journeys 97 and 98 and unit tests pass. P1, Kingdoms, is still open.
- The how-to guide (tips per room, "Help" switch, What's new) is built and committed (worker, 08:10). Journeys 130 to 134 pass 12 of 12 on web and 6 of 6 on the phone at 390 wide. Copy checks find 0 faults. Journey 130 fails in the full run: the tip card covers channel faces. Not fixed.
- Altar home screen: journey 128 is green on web at 390 and 1440, and on phone at 390 (home-screen worker, no time given). The release web pages still need rebuilding.
- Version 0.5.1 and its What's new lines are committed (08:16, worker).
- The plan chart is rewritten from the receipts and parses (08:15, worker). It corrects two numbers: the Door cap is $16 (not $5), and the Mac meter cap reads 40 (not 60).
- A 0.5.1 APK and the web pages were built (08:19, worker). The release lock stays closed until the suites pass on this build. At 08:29 the web suite was still running. The check does not confirm it.

## What worked and what failed
**Worked** (by who measured):
- Gris-gris paid film test passed at 05:55 for $0.10 (lead, 05:56). It is not on the disk run list.
- Server tests: 61 pass, 0 fail (lead, 05:13).
- Guide journeys: 12 of 12 web, 6 of 6 phone (worker, 08:10). A planted fault was caught.
- Web suite at 08:10 (worker): 136 pass, 11 fail, 3 blocked.

**Failed:**
- Kingdoms films stop at the polities step (worker, 06:00). Fixer: P1 still open (06:38).
- Journey 130: tip card over channel faces (worker, 08:10).
- Journeys 21 and 22: a build folder is missing in this checkout. Journey 22 may also fail now on the new home line "1 ready" (worker, 08:29).
- Journeys 4 and 128: reason not read. Journey 99: failed in an earlier run too.
- Tap journeys 97, 98 and 99 red on the harness. The fixer says the test server drops a call and the planted ideas never reach the phone run (06:38).
- Kotlin side not compiled (fixer, 06:38).
- Journey 1 fails in red and green runs (worker, 06:23). This is a test problem, not an app fault.

**Not tested:** no 0.5.1 build has passed its suites. No film has been finished and played on a phone. The learn-from-film path has not run. No real 240p film has been made.

## App engine and films
- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. The newest is from 25 Nov. Nothing new has been listed since.
- Main does not compile in full. Engine tests: 178 of 195 pass, 17 fail from the 25 Nov merge (last sheet; not re-run). Newest save on main: 8d83f900, 29 Nov 03:24.
- Plan chart: five charts exist; none deleted. The Powers board and the chart's POW names differ. Not reconciled (worker).
- Counts on disk: 15 crates, 38,423 lines of Rust, 60 skills, 22 rooms drawn, 29 decisions.

## Web app and rooms
- Web 0.5.0 is live. A 0.5.1 web build exists on the machine but is not published.
- Fixed in code, not shipped: money pill refresh, broken Rival and face pictures, back button routing (P2, P3). No suite result yet.
- Two money figures disagree: the Mojo Bag shows $22.60 while the pill shows $1.81 (later $12.81). The $22.60 is the AI services' own accounts, not Juju's money (worker). Fix committed; no suite result.
- Thinking sheet shows both "Lean on" options ticked. No fix reported.
- No offline sign. No fix reported.
- Crossroads: Make shows $0.15 against a $0.03 button; Your-own Make has no price (lead, 21:17 on 29 Nov). No fix reported.
- The Pact cannot be reached from either Make path (22:18 on 29 Nov). No fix reported.
- Journeys 39, 41 and 49 to 54 fail in full order and pass alone (21:05 on 29 Nov). No fix reported.
- Home screen: code mode matched it to the approved sheets. No ruling from Ambi appears in the messages.

## Mac app and APK
- APK 0.5.0 is published (03:21). Its checksum matched the site.
- APK 0.5.1 is built but not shipped (08:19).
- The free phone round ran on an emulator signed in to the live account. No phone test has run on 0.5.1.
- Mac app: last named build 0.4.4. Not checked on a fresh install.
- Not tested: a real phone model; sound on iPhone or Safari.

## Agents running now
- At 08:31 no agent transcript had been written in the last 10 minutes. Mac load is [5, 5, 5]. The live agent page did not answer, so running agents are unknown.
- 0.5.1 code-mode run: last full log 06:00. Phone fixer: last log 06:38. Worker: last message 08:29.
- Lead: last message 05:58 (charts). It handed over at 05:40.
- MUNGURA: last message 19:01 on 29 Nov.

## Money spent on services
- Test ledger: 14,040 paid calls, $40.02 in all. DeepSeek $11.67, OpenRouter $13.01, Google $9.99, Inworld $4.20, Anthropic $0.73, WaveSpeed $0.29, unsettled $0.14.
- Last successful paid calls: 29 Nov 15:34 to 19:35 EAT for most services; WavesSpeed on 25 Nov.
- Release run 0.5.0: $60.46 of $80 (03:21).
- 0.5.1 code-mode run: $60.56 of $100 at 05:56. No later figure reported. Estimate of $30 to $34 more (TEHUTI).
- Phone test account: $12.79 left (worker, 06:00). Door cap raised to $16 for testing (lead, 05:13).
- Proposed Door change, $200 a month and $4 a film: needs countersign. Not deployed.
- Console balance: $197.70 at 16:12 on 29 Nov. Not re-checked.

## Broken, blocked or open
- **Kingdoms blocks 0.5.1.** Films stop at the polities step. MAKE is still shown for Kingdoms. Either port the step or hide the button: neither is done.
- Learn-from-film: no paste field on the phone build (worker, 07:10). The approved sheet shows one. Fix R1 is committed, not in a build.
- Money pill and $22.60 mismatch: see Web app.
- Charge on a failed Kingdoms film is unclear. The worker reads no charge (06:00). The research worker recorded a $0.00 drop, but called it unclear.
- Cauldron: failed High Juju film shows "Needs you" with the reason. Not re-checked.
- Lock line reads 25 journeys; the receipt lists 110 with 55 run. Not checked.
- Pull requests: 5 open, 19 merged, 9 closed. PRs 29 to 33 are open. Their checks show failure, cancelled or skipped. PR 30 is red.
- Skills drifted from their fingerprints (PR-checking skill, Ghost Onions). Update waits for a second reviewer's sign-off.
- The release is not merged into main. The merge request waits for two reviews.
- A credential pasted in chat on 29 Nov 16:06 has no report of deletion or rotation.
- Plan chart note in the front-door file was not saved (another save in progress). The hourly auto-save should pick it up; not verified.
- Not proven: a real phone beyond the test device; a film finished on 0.5.0 or 0.5.1; a fresh Mac install.

## Waiting on Ambi
1. Name which money figure is real: the $22.60 Mojo Bag headline or the pill. The research worker calls this blocking.
2. Rule on the Crossroads money faults and the Pact gap for 0.5.1.
3. Kingdoms: port the polities step, or hide MAKE for Kingdoms.
4. Delete the pasted credential and rotate it.
5. Countersign the $200 a month Door cap change.
6. Rule on money leak inv-money-11.
7. Name the first proof channel. Decide whether to keep the test PIN path.
8. Judge the rebuilt Altar, the guide tips, and the rewritten titles.
9. Home screen: confirm the approved-sheet plan the code run is following.
10. Spiral channels: "Spiral5D" and "spiral 5d" left as they are. Rename or keep.
11. Pick the X bio.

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

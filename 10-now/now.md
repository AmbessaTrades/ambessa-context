# Juju now

As of 16:00 EAT, Sun 06 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

- Now 16:00 EAT, Sun 6 Dec 2026. The last sheet was written at 13:11.
- The paid-call ledger has changed. It now reads 13,728 calls and $38.4989 in all. The old reading of 35 calls and $0.9080 is superseded. The "?" service (−$1.50) is gone. Neither ledger explains the change.
- Inworld answers again: 598 ok, last ok 06 Dec 14:49 EAT. The last sheet read 22 ok, last ok 11:55.
- Attempts: 581 kept (was 580). 76 reverted and 52 inconclusive are unchanged.
- Mac load (1, 5, 15 min): 4, 4, 7 (was 5, 5, 5).
- The live agent page still did not answer.
- The last agent message on record is TEHUTI's report at 12:37.
- No new film run since ottoman12f (25 Nov 11:25). Pull requests, rooms, skills, decisions and code size are unchanged.

## What worked and what failed

**Worked (measured):**
- Wave 2 frozen share 38.9%. Loudness −14.2 LUFS (lead; peak not checked).
- Chunk-report data exists for 69 chunks (lead, read from disk).
- The six text files of the reference canon match the reference harvest byte for byte (agent check, 12:15).
- R-N1 v2 receipt: blind score 87.8, frozen 4.97%, fill 25.1%. Numbers match the receipt. Not re-run.

**Worked (by eye, lead's judgement, no second reader):**
- Wave 3 slices 01 to 05: 58, 66, 62, 66, 66.
- Wave 4 slices 01 to 05: 52, 62, 62, 62, 72.
- Blind judge: Board Y 73.3, X 70.7. Narrow; rests mostly on M_B2. Judge A: Y 72.7, X 69.7, low confidence.

**Failed or weak (lead, by eye):**
- Repeated holds and small labels in waves 3 and 4. Three freezes in wave 4 slice 05 are suspects, not measurements.
- Wave 4 slice 02 covered 00:44 to 01:28, not the 45 to 90 s brief. The lead suspects the slice generator.
- Wave 3 slice 03 timestamps read 89 to 133 s, not 90 to 135 s.
- Y's B3 crop loses the Ori crown.
- Both B3 pieces use *Nighthawks* (1942), still in copyright. Rights check needed.

**Corrected:** wave 1 mean. The header said 73.6. The lead's table adds to 77.6 (09:00).

**Regression report (TEHUTI, 12:37, in progress):** scores rise, then fall. This has appeared five times since late November. A Red Seal critic score rose 50, 64, 70 while the RN1 v3 render measured 93.5% frozen. A Potion loop's frozen share fell 58.1% to 42.8%, but M02, M03 and M08 stayed at 79 to 84%. The agent's inferred cause: each round rebuilds the whole artifact, the gate is one fresh judged score, and no measured baseline is pinned. The day log says the root cause was not confirmed. The decision log's last row is 2 Dec 14:07, so 3 to 6 Dec has no keep-or-revert rows.

**Not tested:** no frames rendered from B1 to B3 or M_B1 to M_B3 to video. No `motionqa` run on the new bench files. No voice in any Potion clip. The 1080p speed target has not run. Nothing has run on a real phone.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD.
- Newest DONE: strip-japan (25 Nov 08:34, 60 s, 0.008751 US).
- Newest FAILED: proof12c (25 Nov 09:47, stopped at render and mix).
- Newest HOLD: ottoman12f (25 Nov 11:25, stopped at pictures and form).
- Potion speed: Loop 2 at 114.2 fps; best 156.0 fps. The 1080p target of 120 fps is untested.
- Render ran one chunk at a time: 4.4 s per film second, 5.4 fps. The 720p need is 12 fps (lead, from disk).
- Counts: 61,446 lines of Rust in 16 crates; 60 skills; 25 rooms; 35 decisions; 1 APK built.
- Red-seal hook, round 1: ITERATE 5.5 of 10. No newer result.
- Pull requests: 5 open (29 to 33), 19 merged, 9 closed. PRs 30 to 33 show a failing check. PR 29 is mixed. PR 31 adds 51,578 lines.

## Web app and rooms

- The published web build still offers Kingdoms (14:35 Dec 5). Not updated.
- The Kingdoms borders step is not ported. Paused in 0.5.1.
- The 0.5.1 web build was made at 15:16 Dec 5. Not released.
- Last web suite (15:02 Dec 5): 153 pass, 2 fail, 3 blocked. Not re-run. Not green on one head.

## Mac app and APK

- APK 0.5.1 built 15:16 Dec 5. Not shipped. The release lock stays closed until both suites pass on one build.
- Phone suite (15:48 Dec 5): 155 pass, 0 fail. Nothing on a real phone.
- No Mac app build is named in the messages.
- Latest commit on main: e75e1b46 (05 Dec 23:06). Its message claims 71 of 71 tests. That is the commit's claim, not checked here.

## Agents running now

- Lead: last report 12:36 (read-only reads on another thread). Last Juju report 10:22 (Juju Bench design spec).
- MUNGURA: audit delivered 12:15, status complete. Design spec delivered 10:22; build not started.
- TEHUTI: regression report delivered 12:37, status in progress. Belief-log location not confirmed.
- Another thread's Run #11: live at 09:09 with two sub-agents running. No assistant reply recorded. Current state unknown.
- Live agent page did not answer. Other running agents unknown.

## Money spent on services

Paid calls, from the new ledger (ok / failed; last ok; spend):
- DeepSeek: 7,287 / 23; 29 Nov 02:25 EAT; $11.1336
- OpenRouter: 5,574 / 49; 28 Nov 18:45 EAT; $12.368
- Google: 120 / 16; 28 Nov 22:22 EAT; $8.7024
- Inworld: 598 / 41; 06 Dec 14:49 EAT; $5.8704
- WaveSpeed: 6 / 2; 25 Nov 11:24 EAT; $0.288
- Unsettled: 0 / 9; no ok call; $0.1365
- Lead-test: 0 / 3; no ok call; $0.00
- Total: $38.4989

The new per-service figures replace the older ones. The last sheet's Anthropic line ($0.73) is not in this ledger. Its status is unknown. The 29 Neon medium sub-agent runs have no stated cost and are not in the ledger. No current balance or spending cap is in the facts.

## Broken, blocked or open

- **Ledger:** now 13,728 calls. The 35-call and 14,404-call readings are both superseded. Cause unknown.
- **Juju Bench:** six files designed (collector, sources, ledger, rules, CLI, page). Not started. No go-ahead recorded.
- **Missing figures:** the build receipt and the Pinterest timing file are not on disk. Loop 1 and 2 speeds (34.9 and 162.8 fps) are not in the benchmark ledger. Drop them (lead, 10:22).
- **Comparisons:** 62.0 and 83.6 use different judging methods. "37x faster" compares 794 s with 21 s, different jobs. Salience 84.3 vs 83.2 cannot separate good from bad (lead, 10:22).
- **Neon vs Opus:** no winner. Gaps of 3.0 and 2.6 sit inside a 66 to 80 spread.
- **Ken Burns:** Wave 5 and Run 10 prompts specify a 1.00 to 1.09 push on still plates. The reference canon forbids that on stills (lead's reading, 12:13).
- **Sound effects:** the R-N1 v2 receipt shows 26 cues placed. The code caps at 4 (agent check). The cap was not applied on that path.
- **Text share:** the code enforces 22% (agent check). The R-N1 v2 receipt has no text-share field. Not measured.
- **Lexicon source:** its reference video title differs from the harvested video's title. The citation needs fixing.
- **Second pass:** a second reviewer's artifact is not on disk. A second-pass diff cannot be done.
- **Unreconciled numbers:** Ambi's 82 to 50 and 75 to 50 figures appear in no receipt (lead, 12:09).
- **Belief log:** Juju code does not read the belief file of a separate script lane (agent check, 12:37).
- **Wave 4 slice 02:** coverage gap, see above.
- **Regression:** root cause not confirmed. No pinned baseline. No decision rows for 3 to 6 Dec.
- **Web suite:** not green on one head. Kingdoms still offered on the published build.

## Waiting on Ambi

1. Confirm or reject the four locked calls the red-seal treatment attributes to him. No message from him records them.
2. Decide five lexicon calls: holds up to 16.5 s, flat colour filling half the frame, a blank screen on purpose, sound at sentence ends, and simple stick drawings.
3. Rule on small text stacked over a big word. The canon bans it; the lab brief allows it.
4. Rights decision on the *Nighthawks* images in both bench B3 pieces.
5. Standing instruction from Run #11 (08:44): keep sound effects minimal, cut on-screen load by 90%, and "execute, dont wait for my confirmation." No reply recorded since.
6. Bench build: spec delivered 10:22. Waiting on a go-ahead.

## Counted by code

- Pull requests: 5 open, 19 merged, 9 closed
- Paid calls in the test ledger: 13728, $38.4989 in all {deepseek: 11.1336, openrouter: 12.368, google: 8.7024, inworld: 5.8704, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7287 ok, 23 refused or failed, last ok 29 Nov 02:25 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 120 ok, 16 refused or failed, last ok 28 Nov 22:22 EAT; inworld 598 ok, 41 refused or failed, last ok 06 Dec 14:49 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 61,446 lines in 16 crates. Skills: 60. Rooms drawn: 25. Decisions: 35. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [4, 4, 7]
- The live agent page did not answer, so running agents are unknown

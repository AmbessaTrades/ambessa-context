# Juju now

As of 13:11 EAT, Sun 06 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

- The test ledger now reads 35 paid calls, $0.9080 in all. The last sheet read 4 calls and −$1.50. The ledger shows three services: "?" (4 calls, −$1.50), unsettled (9 calls, $2.2518) and inworld (22 calls, $0.1561). The last sheet's $43.675 across 14,404 calls is not in it. Cause not explained.
- Services answering: "?" 0 ok, 4 refused or failed. Unsettled 0 ok, 9 refused or failed. Inworld 22 ok, last ok 06 Dec 11:55 EAT.
- Mac load (1, 5, 15 min): 5, 5, 5 (was 6, 4, 5).
- Two read-only reports on other threads were posted at 12:15 and 12:37. Both are summarised below. Nothing in them was built or run here.
- No new film run since ottoman12f (25 Nov 11:25).
- Pull requests, attempts, rust, skills, rooms and decisions: unchanged.
- The live agent page still did not answer.

## What worked and what failed

**Worked (measured):**
- Wave 2 frozen share 38.9%. Loudness −14.2 LUFS (lead; peak not checked).
- Chunk-report data exists for 69 chunks (lead, read from disk).
- The six text files of the reference canon match the reference harvest byte for byte (agent check, 12:15).
- R-N1 v2 receipt: blind score 87.8, frozen 4.97%, fill 25.1% (agent, 12:09; numbers match its receipt; not re-run here).

**Worked (by eye, lead's judgement, not checked by a second reader):**
- Wave 3 slices 01 to 05: 58, 66, 62, 66, 66.
- Wave 4 slices 01 to 05: 52, 62, 62, 62, 72.
- Blind judge: Board Y won 73.3 vs 70.7. Narrow; rests mostly on M_B2. Judge A: Y 72.7, X 69.7, low confidence.

**Failed or weak (lead, by eye):**
- Repeated holds and small labels in waves 3 and 4. Three freezes in wave 4 slice 05 are suspects, not measured.
- Wave 4 slice 02 covered 00:44 to 01:28, not the 45 to 90 s brief. Lead suspects the slice generator.
- Wave 3 slice 03 timestamps read 89 to 133 s, not 90 to 135 s (measured from labels).
- Y's B3 crop loses the Ori crown.
- Both B3 pieces use *Nighthawks* (1942), still in copyright. Rights check needed (lead, 09:23).

**Corrected:** wave 1 mean. The header said 73.6; the lead's table adds to 77.6 (09:00).

**Regression report (agent, 12:37, "in progress"):** the glitch of scores rising then falling appears five times since late November. A Red Seal script critic score rose 50, 64, 70 while the RN1 v3 render (12:16 Dec 6) measured 93.5% frozen. Potion Loop 1 to Loop 2 frozen share fell 58.1% to 42.8%, but M02, M03 and M08 stayed at 79 to 84%. The agent's inferred cause: every round rebuilds the whole artifact, the gate is one fresh judged score, and no measured baseline is pinned. The day log says the root cause was not confirmed. The decision log's last row is 2 Dec 14:07, so Dec 3 to 6 has no keep-or-revert rows.

**Not tested:** no frames rendered from B1 to B3 or M_B1 to M_B3 to video. No `motionqa` run on the new bench files. No voice in any Potion clip. The 1080p speed target has not run. Nothing has run on a real phone.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD.
- Newest DONE: strip-japan (25 Nov 08:34, 60 s, 0.008751 US).
- Newest FAILED: proof12c (25 Nov 09:47, stopped at render and mix).
- Newest HOLD: ottoman12f (25 Nov 11:25, stopped at pictures and form).
- Potion speed: Loop 2 at 114.2 fps; best 156.0 fps. The 1080p target of 120 fps is untested.
- Lead's ranker reads 69 chunk reports. Render ran one chunk at a time: 4.4 s per film second, 5.4 fps. The 720p need is 12 fps (lead, from disk).
- Counts: 61,446 lines of Rust in 16 crates; 60 skills; 25 rooms; 35 decisions; 1 APK built.
- Attempts: 580 kept, 76 reverted, 52 inconclusive.
- Red-seal hook, round 1: ITERATE 5.5 of 10. No newer result.
- Pull requests: 5 open (29 to 33), 19 merged, 9 closed. PRs 30 to 33 show a failing check. PR 29 is mixed. PR 31 adds 51,578 lines.

## Web app and rooms

- The published web build still offers Kingdoms (14:35 Dec 5). Not updated.
- Kingdoms borders step is not ported; paused in 0.5.1.
- 0.5.1 web build made 15:16 Dec 5. Not released.
- Last web suite: 153 pass, 2 fail, 3 blocked (15:02 Dec 5). Not re-run. Not green on one head.

## Mac app and APK

- APK 0.5.1 built 15:16 Dec 5. Not shipped. Release lock stays closed until both suites pass on one build.
- Phone suite: 155 pass, 0 fail (15:48 Dec 5). Nothing on a real phone.
- No Mac app build named in the messages.

## Agents running now

- Lead: last report 12:36 (read-only reads on another thread). Last Juju report 10:22 (Juju Bench design spec).
- MUNGURA: audit delivered at 12:15, status complete. Design spec delivered at 10:22; build not started.
- TEHUTI: regression report delivered at 12:37, status in progress. Belief-log location not confirmed.
- Another thread's Run #11: live at 09:09 with two sub-agents running. No assistant reply recorded at the 12:09 read. Current state unknown.
- Live agent page did not answer. Other running agents unknown.

## Money spent on services

- The fresh ledger shows 35 calls, $0.9080 in all.
- "?": 4 calls, −$1.50. A negative spend, unexplained.
- Unsettled: 9 calls, $2.2518 recorded on refused or failed calls. Cause not explained.
- Inworld: 22 calls, $0.1561, all ok.
- The last sheet's per-service figures (DeepSeek $11.75, OpenRouter $13.01, Google $11.03, WaveSpeed $0.91, Anthropic $0.73, Inworld $5.98) are not in this ledger. Their status is unconfirmed. The two ledgers disagree.
- The 29 Neon medium sub-agent runs have no stated cost and are not in the ledger.
- No current balance or spending cap is in the facts.

## Broken, blocked or open

- **Ledger:** conflicts with the last sheet; cause unknown.
- **Juju Bench:** six files designed (collector, sources, ledger, rules, CLI, a page). Not started. No go-ahead message recorded.
- **Missing figures:** the build receipt and the Pinterest timing file are not on disk. Loop 1 and 2 speeds (34.9 and 162.8 fps) are not in the benchmark ledger; drop them (lead, 10:22).
- **Comparisons:** 62.0 and 83.6 use different judging methods. "37x faster" compares 794 s with 21 s, different jobs. Salience 84.3 vs 83.2 cannot separate good from bad (lead, 10:22).
- **Neon vs Opus:** no winner. Gaps of 3.0 and 2.6 sit inside a 66 to 80 spread.
- **Ken Burns:** the Wave 5 and Run 10 prompts specify a 1.00 to 1.09 push on still plates. The reference canon forbids that on stills (lead's reading, 12:13).
- **Sound effects:** the R-N1 v2 receipt shows 26 cues placed. The code caps at 4 (agent check). The cap was not applied on that path.
- **Text share:** the code enforces 22% (agent check). The R-N1 v2 receipt has no text-share field. Not measured.
- **Lexicon source:** its reference video title differs from the harvested video's title. The citation needs fixing.
- **Second pass:** a second reviewer's artifact is not on disk. A second-pass diff cannot be done.
- **Unreconciled numbers:** Ambi's 82 to 50 and 75 to 50 figures appear in no receipt (lead, 12:09).
- **Belief log:** Juju code does not read the belief file of a separate script lane (agent check, 12:37).
- **Wave 4 slice 02:** coverage gap, see above.
- **Web suite:** not green on one head. **Kingdoms:** still offered on the published build.
- **Power:** a power freeze on these runs to 2 January (lead, 19:40 Dec 5).

## Waiting on Ambi

1. Confirm or reject the four locked calls the red-seal treatment attributes to him. No message from him records them.
2. Decide five lexicon calls: holds up to 16.5 s, flat colour filling half the frame, a blank screen on purpose, sound at sentence ends, and simple stick drawings.
3. Rule on small text stacked over a big word. The canon bans it; the lab brief allows it.
4. Should Neon medium be the default for every sub-agent fleet? Asked 19:40 Dec 5; no answer.
5. Rights decision on the *Nighthawks* images in both bench B3 pieces.
6. Standing instruction from Run #11 (08:44): keep sound effects minimal, cut on-screen load by 90%, and "execute, dont wait for my confirmation." No reply recorded since.
7. Bench build: spec delivered 10:22. Waiting on a go-ahead.

## Counted by code

- Pull requests: 5 open, 19 merged, 9 closed
- Paid calls in the test ledger: 35, $0.9080 in all {?: -1.5, unsettled: 2.2518, inworld: 0.1561}
- Paid services answering: ? 0 ok, 4 refused or failed, last ok None; unsettled 0 ok, 9 refused or failed, last ok None; inworld 22 ok, 0 refused or failed, last ok 06 Dec 11:55 EAT
- Rust: 61,446 lines in 16 crates. Skills: 60. Rooms drawn: 25. Decisions: 35. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 580 kept, 76 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [5, 5, 5]
- The live agent page did not answer, so running agents are unknown

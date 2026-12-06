# Juju now

As of 09:09 EAT, Sun 06 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 09:09 EAT, Sun 06 Dec 2026. Covers 07:08 to 09:09 EAT.

- Mac load (1, 5, 15 min) rose from 2, 2, 2 to 3, 4, 6.
- Test ledger: 14,404 paid calls, $43.675 in all (was 14,391, $43.60). All 13 new calls are Inworld. Its last OK call is now 06 Dec 07:57.
- The lead posted five reports from 08:21 to 09:00 on the Potion short-film track: two Loop 1 audits, a Loop 1 vs Loop 2 verdict, and Wave 1 and Wave 2 audits. Nothing is committed.
- Unchanged in facts: 5 pull requests open, 19 merged, 9 closed. Newest commit on main is e75e1b46 (05 Dec 23:06). Finish check 1 of 23. Film runs 4 DONE, 4 FAILED, 24 HOLD. Attempts 580 kept, 76 reverted, 52 inconclusive.
- The live agent page does not answer. Running agents are unknown. No agent transcript was written in the last 10 minutes.

## What worked and what failed

**Worked** (by who measured):
- Loop 2 clips: all 10 at the full 640×360 frame (lead, measured).
- Loop 2 frozen share 42.8%, down from 58.1% in Loop 1 (lead, measured).
- Map tools cut M04 from 66% to 14% frozen (lead, measured).
- Wave 2 frozen share 38.9%, down from 59.1% in Wave 1 (lead, measured, 09:00).
- Wave 2 loudness −14.2 LUFS, on target. Peak level not checked (lead, measured).
- Scores are the lead's judgement by eye, not checked by a second reader: Loop 1 58.9, Loop 2 68.2, Wave 2 83.6. Wave 2 keeps M03 (87), M06 (88), M08 (86), M09 (87).

**Corrected:**
- Wave 1 mean was first reported as 73.6 (08:52). The lead's 09:00 message says its own table adds to 77.6 and the header is wrong.
- Wave 1 loudness was −19.5 LUFS (08:52). Wave 2 is −14.2 LUFS.

**Failed or weak:**
- Loop 1: M09 and M10 came out 640×288, cropped, not squashed. Cause not found (lead, 08:26).
- Loop 2: M02, M03 and M08 are 79–84% frozen. M02 went from 17% to 80% after a silent 1.2 s opening (lead, measured).
- Wave 2 frozen (measured): M10 52%, M09 51%, M08 49%. The board's "frz" labels disagree with measurement (M01 shows 0%; measured 14.4%).
- M05 scored 81 in Wave 2, one point below Wave 1, because the Wave 1 fix was not applied (lead).
- Shapes that read as app screens: M01's dot table, M03's grey slab, M04's red diamond and zigzag (lead, by eye).
- Labels too small for a phone: M05, M06, M07, M10 (lead, by eye).
- Facts: M05's "150 ms sooner" against a cited gap near 100 ms; M05's "140 ms" has no source; M08's quote has changed wording every round and was never checked word for word; M04 says the monks left from Alexandria (lead).
- The lead says the 10.92 s and 7.6% figures from its brief do not match its measurements (longest freeze 3.38 s). Unverified.

**Not tested:** no voice in any Potion clip or reel, and no listening check. The 1080p speed target has not run. The freeze check is not yet in the renderer. The 71 of 71 claim in commit e75e1b46 has no test output. No 0.5.1 build has passed both suites at one head. Nothing has run on a real phone.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Newest DONE run: strip-japan (25 Nov 08:34, 60 s, 0.008751 US). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form).
- Counts: 61,446 lines of Rust in 16 crates; 60 skills; 25 rooms; 35 decisions; 1 APK built.
- Speed (measured): Loop 2 renders at 114.2 fps, about 6.3 minutes for a 30-minute film. The render size is not stated. Best run 156.0 fps, a Loop 1 re-render with the new renderer. The 163 fps figure from the brief appears in no file. The target of 120 fps at full 1080p has never been tested.
- Batched capture, sharding and six workers were proposed at 08:22 and partly measured in the speed run above. The lead's ten primitive additions are listed but not reported built.
- Loop 2 reel: a 48 kHz stereo soundtrack with 43 cues and no voice.
- Red-seal run redseal_01: a 60 s treatment with 12 beats. Track A script and Track B cues are not written. Nothing is rendered. Its hook round 1 scored ITERATE 5.5 of 10 (20:41 Dec 5, stills only). The median frame fill is 19.5% (measured).
- Director lexicon: 88 terms. The lead reports each passed four gates (19:40 Dec 5). Not checked here.

## Web app and rooms

- The published web build still offers Kingdoms. A rebuild is needed before release (worker, 14:35 Dec 5).
- A 0.5.1 web build was made at 15:16 Dec 5. It is not released.
- The Kingdoms Crossroads room shows one line, "Kingdoms films are paused for now", and a Pick a look button. A copy check refused the phrase as one people would not search for. The worker kept it.
- Journey 138 (Make is not offered for Kingdoms) is green at 390 and 1440 widths.
- Journey 50 holds $0.05. A wealth film's lowest price is $0.10.
- Last web suite result: 153 pass, 2 fail, 3 blocked (15:02 Dec 5). Full runs are unstable and fail different journeys each time. The worker suspects page reloads under load; not proven. Flaky-journey fixes are at commit 10851995, with no result since.

## Mac app and APK

- APK 0.5.1 was built at 15:16 Dec 5. It is not shipped. The release lock stays closed until both suites pass on one build.
- No Mac app build is named in the messages.
- Phone suite: 155 pass, 0 fail (worker, 15:48 Dec 5, before its latest fix). Nothing has run on a real phone. No 0.5.1 film has been finished on a phone.
- Version labels differ. Commits say 0.8.1; the APK and web builds say 0.5.1. In 0.5.1 the engine makes wealth films only. The Kingdoms borders step is not ported.
- Default-app change (lead, 22:34 Dec 5): a Mac setting, not a Juju change. VLC is now the default for many video types. Not tested by opening a file.

## Agents running now

- Lead: active 08:21 to 09:00 on the Potion track. Its 19:40 Dec 5 master list reports all 29 sub-agents finished, all on Neon medium.
- Worker: last Juju result is the red-seal critique (20:41 Dec 5). No result since.
- Live agent page does not answer. Running agents are not confirmed.

## Money spent on services

- Test ledger: 14,404 paid calls, $43.675 in all.
- DeepSeek $11.75 (7,732 ok; last 30 Nov 19:06). OpenRouter $13.01 (5,617 ok; last 29 Nov 19:35). Google $11.03 (175 ok; last 30 Nov 18:54). Inworld $5.98 (731 ok; last 06 Dec 07:57). WaveSpeed $0.91 (27 ok; last 30 Nov 19:46). Anthropic $0.73 (6 ok; last 29 Nov 15:34). Unsettled $0.27.
- The 29 Neon medium sub-agent runs have no stated cost and are not in the ledger.
- No current balance or spending cap is in the facts.

## Broken, blocked or open

- **Kingdoms:** the borders step is not ported. Paused in 0.5.1.
- **Web suite:** not green at one head.
- **Published web build:** still offers Kingdoms.
- **Pull requests:** 5 open (29 to 33). PRs 30 to 33 show a failing check; PR 29 is mixed. Checks on the newest commits are not in the facts.
- **Red-seal hook:** round 1 ITERATE. Cards clipped and too small to read a face; B11 repeats B9; B8 repeats B2; a 240p re-render is not done.
- **Loop 2 moments:** M02, M03 and M08 are frozen. The lead says M03 must be rebuilt around a drawn object.
- **Lexicon law conflicts (lead):** hold cap 16 s against the reference's 16.5 s; seal colour cap 4% against flat colour halves; asset reuse ban against recalled diagrams.
- **Harness:** a change so an integrator cannot end while a run is going (16:36 Dec 5). Not checked.
- **Power:** the lead reports a power freeze on these runs to 2 January (19:40 Dec 5).

## Waiting on Ambi

1. Confirm or reject the four locked calls the red-seal treatment attributes to him. No message from him records them.
2. Decide five lexicon calls the lead ranks highest: holds up to 16.5 s, flat colour filling half the frame, a blank screen on purpose, sound at sentence ends, and simple stick drawings. Eleven lexicon calls in all break a standing law.
3. Rule on small text stacked over a big word. King's canon bans it; the lab brief and the donor allow it. The lead left the guard as a warning and built A/B test 2 for this ruling.
4. Should Neon medium be the default for every sub-agent fleet? Asked 19:40 Dec 5; no answer.

## Counted by code

- Pull requests: 5 open, 19 merged, 9 closed
- Paid calls in the test ledger: 14404, $43.6750 in all {deepseek: 11.7469, openrouter: 13.0067, google: 11.0299, inworld: 5.9809, unsettled: 0.2715, lead-test: 0.0, wavespeed: 0.909, anthropic: 0.7301}
- Paid services answering: deepseek 7732 ok, 25 refused or failed, last ok 30 Nov 19:06 EAT; openrouter 5617 ok, 49 refused or failed, last ok 29 Nov 19:35 EAT; google 175 ok, 23 refused or failed, last ok 30 Nov 18:54 EAT; inworld 731 ok, 2 refused or failed, last ok 06 Dec 07:57 EAT; unsettled 0 ok, 12 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 27 ok, 2 refused or failed, last ok 30 Nov 19:46 EAT; anthropic 6 ok, 0 refused or failed, last ok 29 Nov 15:34 EAT
- Rust: 61,446 lines in 16 crates. Skills: 60. Rooms drawn: 25. Decisions: 35. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 580 kept, 76 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [3, 4, 6]
- The live agent page did not answer, so running agents are unknown

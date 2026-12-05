# Juju now

As of 21:01 EAT, Sat 05 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

Covers 05 Dec 18:59 to 21:01 EAT.

- Two commits on main: d2cb5cb2 (20:05, "JUJU POTION unified hub, Director Lexicon, Ambi 4 calls") and 2fed09c6 (20:18, "ship JUJU SEALS 0.8.1", claims 66/66 tests). The commit titles are the only source. No test output is in the messages. Not checked here.
- The reference study is finished. The lead reports all 29 sub-agents ran on Neon medium and all have reported. The lead reports four gate checks passed their runs.
- The lead wrote the master list at 19:40: 88 director terms, each tied to a second in the reference film. Tehuti's log at 19:27 said the frame check was still running and no list was written. The lead's later message replaces that.
- The lead revised one measure. The reference's first minute covers 33% of the frame (was 23%). The prototype stays at 1.3%. Near-empty time: prototype 63% (was 66%), reference 21%.
- The lead asked Ambi whether Neon medium should be the default for every sub-agent fleet. No answer.
- The worker judged the 60-second red-seal hook (run redseal_01), round 1, on stills only: ITERATE, 5.5 out of 10. It did not play the video or hear the audio.
- Mac load fell from 26, 24, 19 (18:59) to 4, 4, 4.
- Transcripts written in the last 10 minutes: 0. The live agent page did not answer.

## What worked and what failed

**Worked** (by who measured):
- Door server tests: 61 pass, 0 fail (worker, 15:14).
- Phone suite: 155 pass, 0 fail (worker, 15:48, before the latest fix).
- Web suite: 153 pass, 2 fail, 3 blocked (worker, 15:02). The two failing journeys passed on rerun.
- Reader rows: 429 timed rows from 17 readers (lead, 18:58). Read, not checked.
- Frame measure: reproduces the prototype's 1.3% fill, 66% near-empty and 2.0 big changes per 10 s (lead, 19:25). Not checked by anyone else.

**Failed or weak** (lead's same 60-second test on both films, 19:40 revision):
- Picture share, median: reference 33%, prototype 1.3%.
- Time with almost nothing on screen: reference 21%, prototype 63%.
- Big on-screen changes per 10 s: reference 3.8, prototype 2.0.
- Text: 12 of the prototype's 35 changes are words. About 8% of the reference's are. About 14 of the prototype's 60 seconds sit on empty grids or near-blank pages (lead, 18:58).
- Script: the prototype names more physical things (54% of sentences, against 15%). The lead's read: the gap is writing for change on screen. This rests on 13 prototype sentences, judged by one reader.
- Planning: the beat plan held 39 events. About 13 showed as real changes on screen (lead, 19:40).
- Red-seal hook, round 1 (worker, 20:41, stills only): the idea lands in three frames but the cut reads as a slide deck. Blockers: B10 cards clipped and too small to read a face; B11 is the same frame as B9; B8 is the same shot as B2; B12's photo is about 28% of frame width and its line is the smallest text. Measured median frame fill 19.5%, below the reference's bar.
- Web full runs are not stable. Each full run fails different journeys. The worker suspects page reloads under load. Not proven.
- Kingdoms could not finish a film on the phone.
- Integration round 4 ended with no receipt (16:34).

**Not tested:** no 0.5.1 build has passed both suites at one head. Nothing has run on a real phone. The red-seal treatment was checked by arithmetic only; nothing was rendered or validated. The 95%, "50/50" and "live proof" claims have no test output in the messages.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. The newest is from 25 Nov 11:25. No new run is listed.
- Counts on disk: 61,446 lines of Rust in 16 crates, 60 skills, 25 rooms, 35 decisions, 1 APK file built. Seventeen design libraries on disk.
- In 0.5.1 the engine makes wealth films only. The borders step for Kingdoms is not ported.
- Red-seal (run redseal_01): a 60-second treatment with 12 beats exists. Track A script and Track B cues are not written. The strict validator has not run. Five flags are open before the first render.
- Director lexicon (lead, 19:40): 88 terms. 37 are new words, 38 are short handles for moves the study never named, 13 restate existing terms. 11 name moves no current instrument can draw.
- Engine limits found by a gate (lead, 19:21): the picture may lead the word by only 150 to 260 ms in code (reference uses 0.2 to 1.5 s). Pauses are capped at 3.0 to 4.0 s (reference uses about 1.5 to 2 s). No instrument renders a blank stage, stick figures, pictograms, large cell grids or colour blends.

## Web app and rooms

- The published web build still offers Kingdoms. It must be rebuilt before release (worker, 14:35).
- A 0.5.1 web build was made at 15:16. It is not released.
- A Kingdoms channel's Crossroads room shows one line, "Kingdoms films are paused for now", and a Pick a look button. A copy check refuses the phrase as one people would not search for. The worker kept it.
- Journey 138 checks that Make is not offered for Kingdoms. It is green on web at 390 and 1440.
- Journey 50 holds $0.05. A wealth film's lowest price is $0.10.
- The test stand-in seeds wealth ideas. This is test setup, not product.

## Mac app and APK

- APK 0.5.1 was built at 15:16. It is not shipped.
- The release lock stays closed until both suites pass on one build. It is closed.
- No Mac app build is named in the messages.
- Nothing has run on a real phone. No 0.5.1 film has been finished on a phone.

## Agents running now

- Lead: last message 19:40. The master list is written. All 29 sub-agents are reported finished.
- Worker: last message 20:41, the red-seal critique. Its suites were last reported at 10851995, waiting. No later result.
- Tehuti: last log 19:27. Its tools and files are reported built.
- Live agent page did not answer, so running agents are not confirmed.
- Integration round 4: stopped at 16:34.

## Money spent on services

- Test ledger: 14,391 paid calls, $43.60 in all. Unchanged since the last sheet. No new paid call is logged.
- By service: DeepSeek $11.75 (7,732 ok); OpenRouter $13.01 (5,617 ok); Google $11.03 (175 ok); Inworld $5.91 (718 ok); WaveSpeed $0.91 (27 ok); Anthropic $0.73 (6 ok); unsettled $0.27.
- Last successful calls: DeepSeek 30 Nov 19:06; Google 30 Nov 18:54; WaveSpeed 30 Nov 19:46; Inworld 03 Dec 22:29; OpenRouter 29 Nov 19:35; Anthropic 29 Nov 15:34.
- The 29 sub-agent runs on Neon medium: no cost is stated in the messages, and none is in the ledger.
- Run cap: $125 (lead, 10:25).
- Worker estimate, not re-read: about $24 left. A further round needs about $12, plus $6.20 held back for publishing.

## Broken, blocked or open

- **Kingdoms:** the borders step is not ported. Paused in 0.5.1.
- **Web suite:** not green at one head. Flaky-journey fixes are committed at 10851995, with no results.
- **Release lock:** closed until both suites pass on one build.
- **Published web build:** still offers Kingdoms. Needs a rebuild.
- **Pull requests:** 5 open (29 to 33), 19 merged, 9 closed. Open checks show failing, cancelled or skipped. PR 30 is red. The CI status of the two new commits is not in the facts.
- **Red-seal hook:** round 1 ITERATE. Four blockers listed above. Next is a 240p re-render, not yet done.
- **Law conflicts in the lexicon (the lead's findings, for Ambi):** hold cap 16 s against the reference's 16.5 s; seal colour cap 4% and five locked backgrounds against the reference's flat colour halves; asset reuse ban against the reference's recalled diagrams.
- **Prototype:** measured sparser than the reference on pictures, motion and words.
- **Harness:** the worker says it changed the harness so an integrator cannot end while a run is still going (16:36). Not checked.

## Waiting on Ambi

1. Yes or no: start version 0.5.2, which adds voice and painted thumbnails, at about $20 to $25 more. The lead asked at 10:11. No answer appears.
2. Eleven calls in the director lexicon where the reference breaks a standing law. The lead asks for a decision on the five that matter most: long quiet holds, flat colour filling half the frame, a blank screen on purpose, sound at sentence ends, and simple stick drawings.
3. Should Neon medium be the default for every sub-agent fleet? The lead asked at 19:40.
4. The lead reads Ambi's messages in the Potion thread as input. No decision from him is recorded there.

## Counted by code

- Pull requests: 5 open, 19 merged, 9 closed
- Paid calls in the test ledger: 14391, $43.6037 in all {deepseek: 11.7469, openrouter: 13.0067, google: 11.0299, inworld: 5.9096, unsettled: 0.2715, lead-test: 0.0, wavespeed: 0.909, anthropic: 0.7301}
- Paid services answering: deepseek 7732 ok, 25 refused or failed, last ok 30 Nov 19:06 EAT; openrouter 5617 ok, 49 refused or failed, last ok 29 Nov 19:35 EAT; google 175 ok, 23 refused or failed, last ok 30 Nov 18:54 EAT; inworld 718 ok, 2 refused or failed, last ok 03 Dec 22:29 EAT; unsettled 0 ok, 12 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 27 ok, 2 refused or failed, last ok 30 Nov 19:46 EAT; anthropic 6 ok, 0 refused or failed, last ok 29 Nov 15:34 EAT
- Rust: 61,446 lines in 16 crates. Skills: 60. Rooms drawn: 25. Decisions: 35. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 580 kept, 76 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [4, 4, 4]
- The live agent page did not answer, so running agents are unknown

# Juju now

As of 18:59 EAT, Sat 05 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

Covers 05 Dec 16:57 to 18:59 EAT.

- No new test result. The last test result is still the worker's from 16:36.
- Two commits on main since the last sheet: 2ea3f370 (18:14) and 1d14df3c (18:55). Their titles claim a 95% lock, a "50/50 prototype" and a "live proof". Not checked here.
- The lead started a research run on a reference film. It cut that film into 13 one-minute windows and gave each minute to one reader. Four more readers covered the 60-second prototype, the sound and voice, the script, and Ambi's messages in the Potion thread. The lead reports all 17 readers finished at 18:58, with 429 timed rows.
- The lead reports eight more agents running on Neon medium: one absorber that counts the reference film's distinct moves, and seven that give each move a craft name. The master list comes after they report. Nothing is written yet.
- Mac load rose from 3, 4, 5 (16:57) to 26, 24, 19 (18:59).
- Conflict, not resolved: the lead's messages show eight agents running at 18:58. The transcript count shows 0 transcripts written in the last 10 minutes.

## What worked and what failed

**Worked** (by who measured):
- Door server tests: 61 pass, 0 fail (worker, 15:14).
- Phone suite: 155 pass, 0 fail (worker, 15:48, before the latest fix).
- Web suite: 153 pass, 2 fail, 3 blocked (worker, 15:02). The two failing journeys passed when rerun.
- Reader rows: 429 timed rows from 17 readers (lead, 18:58). Read, not checked.

**Failed or weak** (the lead's same 60-second test on both films, 18:44):
- Picture share of the frame, median: reference 23.4%, prototype 1.3%.
- Time with almost nothing on screen: reference 23.6%, prototype 66%.
- Big on-screen changes per 10 seconds: reference 3.8, prototype 2.0.
- Time with something big moving: reference 11.7%, prototype 2.6%.
- Longest stretch with no big change: reference 7.5 s, prototype 12.9 s.
- Text: 12 of the prototype's 35 changes are words appearing. About 8% of the reference's changes are words. About 14 of the prototype's 60 seconds sit on empty grids or near-blank pages (lead, 18:58).
- Script: the prototype names more physical things than the reference (54% of sentences against 15%). The lead's read: the gap is in writing for change on screen, not in nouns. The prototype uses 2 of the 15 writing moves the reference uses, in part.
- Web full runs are not stable. Each full run failed different journeys. The worker suspects the page reloads under load. Not proven.
- Kingdoms could not finish a film on the phone.
- Integration round 4 ended with no receipt (16:34).

**Not tested:** no 0.5.1 build has passed both suites at one head. Nothing has run on a real phone. The 95%, "50/50" and "live proof" claims have no test output in the messages.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. The newest is from 25 Nov 11:25. No new run is listed.
- Counts on disk: 61,446 lines of Rust in 16 crates, 60 skills, 25 rooms, 35 decisions, 1 APK file built.
- In 0.5.1 the engine makes wealth films only. The borders step for Kingdoms is not ported.
- The 60-second prototype from the new commits is not a listed run. Its measurements are in the failed section above.

## Web app and rooms

- The published web build still offers Kingdoms. It must be rebuilt before release (worker, 14:35).
- A 0.5.1 web build and APK were made at 15:16. Neither is released.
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

- Lead: last message 18:58. Reports eight agents running on Neon medium: one absorber and seven naming agents. The 17 readers have finished.
- Worker: last message 16:36. It reported suites running at 10851995 and waiting. No later message.
- Live agent page did not answer, so running agents are not confirmed. The transcript count conflicts with the lead's report (see Changed).
- Integration round 4: stopped at 16:34.

## Money spent on services

- Test ledger: 14,391 paid calls, $43.60 in all. Unchanged since the last sheet. No new paid call is logged.
- By service: DeepSeek $11.75 (7,732 ok); OpenRouter $13.01 (5,617 ok); Google $11.03 (175 ok); Inworld $5.91 (718 ok); WaveSpeed $0.91 (27 ok); Anthropic $0.73 (6 ok); unsettled $0.27.
- Last successful calls: DeepSeek 30 Nov 19:06; Google 30 Nov 18:54; WaveSpeed 30 Nov 19:46; Inworld 03 Dec 22:29; OpenRouter 29 Nov 19:35; Anthropic 29 Nov 15:34.
- The reader and naming runs on Neon medium: no cost is stated in the messages and none is in the ledger.
- Run cap: $125 (lead, 10:25).
- Worker estimate, not re-read: about $24 left. A further round needs about $12, plus $6.20 held back for publishing.

## Broken, blocked or open

- **Kingdoms:** the borders step is not ported. Paused in 0.5.1.
- **Web suite:** not green at one head. Flaky-journey fixes are committed at 10851995, with no results yet.
- **Release lock:** closed until both suites pass on one build.
- **Published web build:** still offers Kingdoms. Needs a rebuild.
- **Pull requests:** 5 open (29 to 33), 19 merged, 9 closed. Checks show failing, cancelled or skipped. PR 30 is red. The status of the two new commits in any pull request is not in the facts.
- **Reference study:** the absorber and seven naming agents have not reported. No master list exists yet. The lexicon sits in a git-ignored folder, so commits will not carry it.
- **Prototype:** measured sparser than the reference on pictures, motion and words.
- **Harness:** the worker says it changed the harness so an integrator cannot end while a run is still going (16:36). Not checked.

## Waiting on Ambi

1. Yes or no: start version 0.5.2, which adds voice and painted thumbnails to the app, at about $20 to $25 more. The lead asked at 10:11. No answer appears.
2. The lead reads Ambi's messages in the Potion thread as input. No decision from him is recorded there.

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
- Mac load (1, 5, 15 min): [26, 24, 19]
- The live agent page did not answer, so running agents are unknown

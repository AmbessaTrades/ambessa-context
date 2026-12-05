# Juju now

As of 16:57 EAT, Sat 05 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

Covers 30 Nov 08:31 EAT to 05 Dec 16:57 EAT. The messages give times only, not dates.

- **Kingdoms films are paused in 0.5.1.** The lead and a worker report that the phone's film engine cannot draw a Kingdoms map yet, because the borders step was never ported. The engine now takes only wealth films (juju-core 9c58f493). The app's list of films it can make was rebuilt to match (857e03a2). The Kingdoms channel GEOTORYX cannot make a film in 0.5.1. Restoring Kingdoms is one edit, after the step is ported. No ruling from Ambi was asked for.
- **Run cap raised.** The lead reports it raised the run's cap from $100 to $125 and paused the run to re-plan (10:25).
- **Voice and thumbnails.** The lead reports (10:11) that the app never calls the voice service (Inworld) or the painted-thumbnail service (WaveSpeed). It proposes a version 0.5.2 that adds both, at about $20 to $25 more. It asked for a yes or no. No answer appears.
- **Round 4 repair.** Journey 4 had labelled the main test channel as the wealth channel. Journey 7 then deleted it. Fixed in a5913863 (worker, 15:04).
- **Test results.** Web: 153 pass, 2 fail, 3 blocked (worker, 15:02). Phone: 155 pass, 0 fail (worker, 15:48, before the latest fix).
- **Latest fix.** A journey fix was committed at 10851995 (16:24). Full suites started at that head. No results are in the messages.
- **Integration round 4** hit its 80-minute limit at 16:34 with no receipt. The worker ran the missing suites itself.
- **Ledger.** 351 more paid calls and $3.58 more spent than at the last sheet. See Money.
- **Main.** Eleven commits from 05 Dec 07:43 to 15:19, titled "Juju 0.8.1 Ratchet" and "REDSEAL". The newest is 9823b387. Their titles claim locks and proofs. Not checked here.

## What worked and what failed

**Worked** (by who measured):
- Door server tests: 61 pass, 0 fail (worker, 15:14).
- Phone suite: 155 pass, 0 fail (worker, 15:48).
- Web suite: 153 pass, 2 fail, 3 blocked (worker, 15:02). The two failing journeys passed when rerun.

**Failed:**
- **Web full runs are not stable.** Each full run failed different journeys: 60 and 62 (15:48); 21 and 138 (16:03, caused by a setting the worker left out on a rerun); journey 6 (16:19). The worker suspects the web page reloads itself under load. Not proven.
- **Kingdoms** could not finish a film on the phone. The pause is the current answer.
- **Integration round 4** ended with no receipt (16:34).

**Not tested:** no 0.5.1 build has passed both suites at one head. Nothing has run on a real phone. No 0.5.1 film has been finished on a phone. The app has no voice or thumbnail path.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. The newest run is from 25 Nov 11:25. No new run is listed.
- Counts on disk: 61,446 lines of Rust in 16 crates (was 38,423 in 15). 25 rooms drawn (was 22). 35 decisions (was 29). 60 skills.
- In 0.5.1 the engine makes wealth films only.

## Web app and rooms

- The published web build still offers Kingdoms. It must be rebuilt before release (worker, 14:35).
- A 0.5.1 web build and APK were made at 15:16. Neither is released.
- A Kingdoms channel's Crossroads room now shows one line, "Kingdoms films are paused for now", and a Pick a look button. The worker reads the 390 screen as correct. A copy check refuses "paused for now" as a phrase people would not search for. The worker kept it.
- Journey 138 is new. It checks that Make is not offered for Kingdoms. It was red before the change and is green on web at 390 and 1440.
- Journey 50 now holds $0.05. A wealth film's lowest price is $0.10.
- The test stand-in seeds wealth ideas, because the build seeds none. This is test setup, not product.

## Mac app and APK

- APK 0.5.1 was built at 15:16. It is not shipped.
- The release lock stays closed until both suites pass on one build. It is closed now.
- No Mac app build is named in the messages.

## Agents running now

- At 16:57 no agent transcript had been written in the last 10 minutes. The live agent page did not answer, so running agents are unknown. Mac load (1, 5, 15 min): 3, 4, 5.
- Worker: last message 16:36. It reported suites running at 10851995 and waiting. No later message. No results shown.
- Lead: last message 10:25. The run is paused to re-plan.
- Integration round 4: stopped at 16:34.

## Money spent on services

- Test ledger: 14,391 paid calls, $43.60 in all. At the last sheet it was 14,040 calls and $40.02.
- By service: DeepSeek $11.75 (7,732 ok); OpenRouter $13.01 (5,617 ok); Google $11.03 (175 ok); Inworld $5.91 (718 ok); WaveSpeed $0.91 (27 ok); Anthropic $0.73 (6 ok); unsettled $0.27.
- Last successful calls: DeepSeek 30 Nov 19:06; Google 30 Nov 18:54; WaveSpeed 30 Nov 19:46; Inworld 3 Dec 22:29; OpenRouter 29 Nov 19:35; Anthropic 29 Nov 15:34.
- The lead said at 10:11 that the voice and thumbnail balances had not moved. The ledger shows 219 more Inworld calls and 21 more WaveSpeed calls since the last sheet. The newest Inworld call is 3 Dec.
- Run cap: $125 (lead, 10:25), up from $100.
- Worker estimate, not re-read: about $24 left. A further round needs about $12, plus $6.20 held back for publishing.
- Paid phone tests spent no film money (lead, 10:11). One reused an old film. One failed on Kingdoms before any voice or picture step.

## Broken, blocked or open

- **Kingdoms:** the borders step is not ported. Paused in 0.5.1.
- **Web suite:** not green at one head. Fixes for the flaky journeys are committed at 10851995 but have no results yet.
- **Release lock:** closed until both suites pass on one build.
- **Published web build:** still offers Kingdoms. Needs a rebuild.
- **Pull requests:** 5 open (29 to 33), 19 merged, 9 closed. Their checks show failing, cancelled or skipped. PR 30 is red. The release is not reported merged into main.
- **Harness:** the worker says it changed the harness so an integrator cannot end while a run is still going (16:36). Not checked.

## Waiting on Ambi

1. Yes or no: start version 0.5.2, which adds voice and painted thumbnails to the app, at about $20 to $25 more. The lead asked at 10:11. No answer appears.

No other decision from Ambi appears in the messages. The Kingdoms pause and the cap change were made by the team, with no ruling from him shown.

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
- Mac load (1, 5, 15 min): [3, 4, 5]
- The live agent page did not answer, so running agents are unknown

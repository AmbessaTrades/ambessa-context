# Juju now

As of 01:46 EAT, Tue 22 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 01:46 EAT, Tue 22 Dec 2026. Last sheet: 23:45 EAT, Mon 21 Dec. GitHub times are UTC. EAT is UTC+3.

- Mac load (1, 5, 15 min): 37, 42, 35. Last sheet: 3, 3, 3. Cause not on record.
- Paid calls: 15,549 (was 15,547). Spend: $53.6339 (was $53.6322). DeepSeek: 7,359 ok (was 7,357), last ok 22 Dec 01:44 EAT.
- Audit: the lead reports all 12 audit lanes done (01:46). Workers wrote 11 lane files: gates, renderer, director, sound, script, pictures, brain, screen, packaging, server, money. Each reports its checker at 0 faults.
- The lead reports the text reader works and a known-answer search passes (01:28).
- The lead reports an offline index of 259,561 public-domain Met records, with title, culture and link, and a picture host that answers again (01:36 to 01:39).
- Day log: MUNGURA opened the 1.5.0 audit at 01:12. TEHUTI logged its lanes from 01:19 to 01:40.
- Not changed: pull requests (0 open, 58 merged, 2 closed); main head f5d5498e; Rust 54,500 lines in 11 crates; skills 60; rooms drawn 0; decisions 0; APK files 1; finish check 1 of 23; whole-film runs none; logged attempts 629 kept, 77 reverted, 55 inconclusive.
- The hand-written pages are dated 25 Nov. Nothing newer repeats them, so they describe an older state.

## What worked and what failed

"Reported" means the lead, a worker, MUNGURA or TEHUTI said it. The audits read code and ran small probes. The app was not run. Ambi has judged none of this audit.

**Worked (reported)**
- Known-answer search: "armor" finds armor; the wave finds Hokusai's Great Wave (lead).
- Each lane checker reports 0 faults (workers). This checks the lane file, not the app.

**Failed (found by audit)**
- Film searches are not written from the line's idea. Red W1: 408 searches, 76 distinct. Yellow W4: 336, 70. Orange W3: 488, 43 (MUNGURA).
- The default picture check approves everything: 547 approved, 0 rejected on A1 to A3. It names a model that never ran. Make Film uses that default (MUNGURA).
- Wikimedia "too busy" is logged as no pictures, with no retry. 9 of 18 parallel test searches came back empty (TEHUTI).
- Ordinary words delete real art: "led", "pub", "baroque", "dog", "bedroom". At least 43 of 1,665 pool titles would drop (TEHUTI).
- Scripts repeat. 6 of 10 newest Red and Yellow scripts share one seven-chapter skeleton (MUNGURA). Every film has about ten quotes and the same callback ending (TEHUTI).
- With an empty model answer, a built-in template passes 100 of 100. A stub accepted 911 of 3,450 words. The grader passed shuffled text. Two channels shared 57 sentences (TEHUTI).
- Layout: 126 of 184 quote cards are fake book pages with invented page numbers. Layout quotas override the word-list pick in 44 of 115 shots (measured, TEHUTI).
- Gates: random noise, one repeated sentence and four pictures cycled 30 times all passed both prep gates (TEHUTI probe).
- Renderer: missing pictures drop silently. All 15 recent manifests share one overlay at 35%.
- Sound: music ignores the script and sits about 30 dB under the voice. Designed swells mostly never happen. A silent voice file still passes as ok.
- Packaging: Generate picks a mood lane, not a thought. 7 of 9 titles got "labyrinth mind loop."
- Learning loop: it learns only from lifetime views, so new films count as flops. Script rotation is dead on the pipeline path. Publishing records nothing.
- MUNGURA refused the Rattle rewrite: research preview, x86 Linux only, not for production.

**Ambi's refusals (his sense, not softened)**
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via the lead: Juju Lite films are "such terrible slop".
- 9 Dec, via a worker: the teacup film is the "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. The team marked it fixed. Ambi has not re-judged it.
- Undated, via the lead: "no more image generation".
- Older pages, 25 Nov: storyboard pictures "garbage"; palettes "Just like some slideshows. 2017"; a script line "What kind of slop is that?"; a dot strip "the worst looking thing ive ever seen".

**Ambi's decisions**
- 13 Dec: the fleet learns what each screen is for before any redesign.
- 15 Dec: all seals on the abv_v9 voice. Not confirmed in the code.
- 20 Dec, 19:13 EAT: no AI-generated thumbnails. Keep SEALS 1.4.3 and evolve it to 1.5.0.

## App engine and films

- Finish check: 1 of 23. Whole-film `juju make` runs on disk: none. Newest film run: none.
- The lead is writing a module that turns each spoken line into a thought, then a picture idea. Not finished.
- Voice: measured $0.51 to $0.97 per film (TEHUTI). Text per film: estimated $0.03 to $0.05. The writing calls skip the spend meter and record $0.00.
- A failed step can pass. With no working model, the brain writes a template script and marks it done. It then buys voice, gathers pictures and fails only at picture pick (TEHUTI).
- Render: ffmpeg started per beat costs 11 to 23% (TEHUTI). A 20.6-minute 1080p30 film took 7.9 to 19 minutes (logs).
- Harvest: about 10 busy minutes a film on A1 (estimated), against 36 to 338 minutes for hand-written harvests.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0. No room work reported.
- Screen lane: typed topics, the New video dialog and Autopilot start the old 10-step chain, not the film maker that card picks use (judged from code). "Render on Device" is capped at 7.5 seconds. A failed film can show every stage done. A card film takes 2 taps to start.
- Server lane: faults in login, sync and writes. Unrepaired. Details are kept out of this sheet.
- Data loss: deleting a non-vault film, or transferring a new file over one, keeps no copy. A render running at restart stays "running".

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- No Mac app build on record.
- Pull request 296 (main head f5d5498e, merged 21 Dec) reads FAILURE and SKIPPED. Not tested.

## Agents running now

- The live agent page did not answer, so the count of running agents is unknown.
- Messages show the lead and several workers active at 01:46 and 01:47.
- The count of agent transcripts written in the last 10 minutes is 0. This conflicts with those messages.
- Lead: 12 audit lanes done. Building the line-to-picture module. Comparison sheets built slowly in the background.
- Workers: lanes written; no fixes applied. Next step on record: merge the brain and director lanes (lead).

## Money spent on services

Total $53.6339 over 15,549 calls. Meter: $53.63 of a $55.00 cap (worker).

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT).
- DeepSeek $11.1588 (7,359 ok, 24 failed; last ok 22 Dec 01:44 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- The lead reports a real provider balance of $1.54. Not in facts. Estimated: a whole film of idea cards costs about half a cent.

## Broken, blocked or open

- Checks: every pull request from 236 to 296 reads FAILURE or SKIPPED. Cause not confirmed.
- Mac load 37, 42, 35. The lead says memory is short after a 260,000-row file loaded whole. Not confirmed as the cause.
- No app run. No live-model run. No real one-tap film. No phone run.
- Silent passes: failed films can show all stages done. A silent voice file passes.
- Yellow and Orange are linked to unrelated YouTube channels, so their results are unknown (worker).
- Not read by audits: long-form harvester, museum connectors, most of the server and pipeline files, most voice training scripts, parts of the script engine.
- Conflict: "no more image generation" (undated) against the 20 Dec decision. Unresolved.
- Conflict: the 15 Dec voice order against the code defaults. Unconfirmed.

## Waiting on Ambi

1. Confirm whether the 15 Dec voice order (all seals on abv_v9) stands. The code does not show it.
2. Rule on "no more image generation", which conflicts with the bake-off and the 1.5.0 plan.
3. No message yet asks Ambi which audit findings to fix first. Workers advise fixing silent failures before rewriting searches.

## Counted by code

- Pull requests: 0 open, 58 merged, 2 closed
- Paid calls in the test ledger: 15549, $53.6339 in all {deepseek: 11.1588, openrouter: 12.368, google: 11.7224, inworld: 17.3784, unsettled: 0.7183, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7359 ok, 24 refused or failed, last ok 22 Dec 01:44 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 2286 ok, 36 refused or failed, last ok 20 Dec 11:05 EAT; unsettled 0 ok, 24 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 54,500 lines in 11 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: none
- Newest film runs: 
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 629 kept, 77 reverted, 55 inconclusive
- Mac load (1, 5, 15 min): [37, 42, 35]
- The live agent page did not answer, so running agents are unknown

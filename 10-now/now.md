# Juju now

As of 06:10 EAT, Mon 07 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

- Now 06:10 EAT, Mon 7 Dec 2026. The last sheet was written at 04:09 EAT, same day.
- New merge: PR 35, merged 04:34 EAT. The facts do not give its title. Its branch name says cats login and LOT 1080p. Checks: FAILURE, SKIPPED, SUCCESS. Head of main is now c05ceae8.
- Pull requests: 5 open, 21 merged (was 20), 9 closed.
- Finish check: 2 of 23 clauses true (was 1). Not done.
- Mac load (1, 5, 15 min): 4, 2, 2 (was 2, 2, 4).
- Unchanged: paid calls and spend, film runs, 62,332 lines in 17 crates, 60 skills, 25 rooms, 35 decisions, 1 APK, attempts (581 kept, 76 reverted, 52 inconclusive). Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Juju Lite: PR 34 and commits 587306dc to 60a0375c are on main. The 02:06 warning that it was untracked is superseded.
- The worker's 02:49 question (which of two servers runs the app) is still unanswered.

## What worked and what failed

**Worked (measured or receipt)**
- Juju Lite is on main as a checkpoint. PR 34 checks: one FAILURE, one SKIPPED, one SUCCESS. The facts do not say which check failed. Not tested as a working app.
- Research document on Poteto, Linear and JStack: 783 lines. Quote check: 236 of 241 match saved sources. The worker says the 5 misses are labelled examples or a principle name.
- REAV study (lead, 23:56 on 6 Dec): 437 shots across three films, each paired with its spoken words. Bygone has one clear spoken word for 95 to 98% of shots. Two audits corrected 59 of 141 numbers. The sample is 2 of Bygone's 290 films and 1 of Three Pillars' 16. The lead recommends that Juju's picture picker sort by the feeling tag it already stores. Not built.
- R-N1 v2 receipt: blind score 87.8 (lead's figure; not re-run). Frame puller: 31 frames in 1.5 s on a 90-second test. King canon text matches the reference harvest byte for byte.

**Worked (by eye; lead's judgement, no second reader)**
- Wave 3 and wave 4 slices scored 52 to 72.
- R-N3 90-second 480p test "looks clean" (lead, 21:32 on 6 Dec). No one else has checked it.

**Failed or weak**
- Forget90, last film: 6 real images in 396 shots. 61 of 141 reel-1 shots are filler from a build script. Picture-to-word match 23 of 60 by eye (MUNGURA).
- R-N3 test: 92 shots, 71 use a picture, but only 21 different pictures. 12 of 22 pictures get the same default box. One is described as "a gourd-shaped vessel"; it is a seated figure seen from behind.
- Regression (TEHUTI, 12:37 on 6 Dec): scores rise then fall. Root cause not confirmed. No pinned baseline.
- Ambi, 08:03 on 6 Dec: the one-minute-three-second depiction "is very weak". Ambi, 08:44: "too much shit on the screen at once"; sound effects "a mess".
- Ambi called agent spend useless (21:42 on 6 Dec).
- Not tested: frames from bench pieces B1 to B3 and M_B1 to M_B3; motion check on new bench files; voice in any Potion clip; the 1080p speed target; anything on a real phone; the 20:30 picture-naming fix in any render; the worker's map spec.

## App engine and films

- Finish check: 2 of 23 true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan, 60 s, 0.008751 US. The R-N3 test is a Potion render and is not in these counts.
- Render speed disagrees. The lead's `juju make` figure: 4.4 seconds per film second, one chunk at a time. The research doc: 1.32 times real time at 720p. Not reconciled.
- 32.5-minute film at 720p: about 24.5 minutes of render, about 50 minutes for the whole job (lead).
- 1080p uses a slow x264 setting. Estimate 45 to 60 minutes on this Mac. Not measured.
- Any stage edit re-renders the whole film. The cache hashes the whole stage file (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Map spec (worker, 19:27 on 6 Dec): 12 starting values for a black-and-white map style, 1920×1080, 24 fps. Judged, not rendered.
- Research document: 13 candidate changes, each with one keep-or-kill measurement. The first two named are W2 (meaning gate) and W3 (capture bake-off). Its speed estimate of 3.4 to 5.1 times real time, if the main drawing tool is sped up, is its own and not measured. Nothing decided.
- Two servers exist: the Python juju-lite server and the Rust juju-serve crate. The worker reports the launcher starts the Python one. Which is meant to run is not decided.
- Juju Lite size (worker, 02:49): 22,586 lines of Python, 18,166 of JS. This supersedes the 17,093 figure of 02:06.

## Web app and rooms

- 25 rooms drawn.
- Web suite: no run recorded since 5 Dec. Not tested on the current head.

## Mac app and APK

- 1 APK built. No record of a shipped build.
- Release lock stays closed until both suites pass on one build.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- No Mac app build is named in the messages.
- Head of main is c05ceae8 (7 Dec 04:34 EAT). The 71 of 71 test claim (5 Dec) is not verified on this head.
- Open pull requests 29 to 33. PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.

## Agents running now

- Live agent page: no answer at 06:10. Running agents are unknown.
- Worker: last message 02:49. Finished the research doc at 02:06. Committed Juju Lite (PR 34). Current status not recorded.
- Lead: REAV study finished 23:56 on 6 Dec. Nothing sent to the jj-potion thread. Waiting for "send it" to post the 6-line face note.
- MUNGURA: last log 02:06 (research doc). Judges a render only when Ambi pastes it in. The 15-minute watcher was deleted 21:42 on 6 Dec.
- TEHUTI: last log 02:08 (auto-log of the research doc session). Watcher stopped.
- jj-potion thread: lead reports work on Ambi's list (leaf zoom, lighter bar font, caption timing, four dark loops, lower breath sounds). Status unknown.

## Money spent on services

- DeepSeek: 7,287 ok, 23 refused or failed; last ok 29 Nov 02:25 EAT; $11.1336.
- OpenRouter: 5,574 ok, 49 refused or failed; last ok 28 Nov 18:45 EAT; $12.368.
- Google: 120 ok, 16 refused or failed; last ok 28 Nov 22:22 EAT; $8.7024.
- Inworld: 458 ok, 1 refused or failed; last ok 26 Nov 10:54 EAT; $3.9231. It was $6.7142 at 02:07. The lead's correction reports the cut; the facts do not explain it. A ledger change, not new spend.
- WaveSpeed: 6 ok, 2 refused or failed; last ok 25 Nov 11:24 EAT; $0.288.
- Unsettled: 0 ok, 9 refused or failed; $0.1365. Lead-test: 0 ok, 3 refused or failed; $0.00.

Total: $36.5517 over 13,548 calls. No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger.

## Broken, blocked or open

- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30 on 6 Dec. Not confirmed by the thread.
- Regression: root cause not confirmed. No pinned baseline. No decision rows for 3 to 6 Dec.
- Two servers: which one runs the app is not decided.
- Render figures disagree: 4.4 s per film second (lead) against 1.32 times real time (research doc).
- Ken Burns: Wave 5 and Run 10 prompts ask for a 1.00 to 1.09 push on still plates. The King canon forbids this on stills.
- Sound effects: the R-N1 v2 receipt shows 26 cues placed. The code caps at 4.
- Text share: the code enforces 22%. No measured field in the receipt.
- Belief file: the code does not read it. TEHUTI found no 6 Dec request to turn on the LOT mystic language.
- Map spec: not rendered. Next step: one 10-second 360p take, then the motion check.
- Juju Bench: six files designed. Not started.
- Ledger: 35-call and 14,404-call readings. Cause unknown.
- Wave 4 slice 02 covers 00:44 to 01:28, not the 45 to 90 second brief.
- Script seat says to pay off inside 12 seconds (REAV study). Three Pillars holds one promise for 28 minutes.
- Research document: 15 internal rule conflicts (C1 to C19), not yet assigned to owners.
- PRs 30 to 33 show failing checks; PR 29 is mixed. PRs 34 and 35 each show one FAILURE.

## Waiting on Ambi

1. How he is. The lead asked on 21:32 on 6 Dec whether he is safe. No answer is recorded. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. The worker asked at 02:49. No answer.
3. Watch the 90-second R-N3 480p test once and name the worst thing in it.
4. Decide the lead's proposal (21:47 on 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. No decision recorded.
5. Agent spend: called useless (21:42 on 6 Dec). No rule set since.
6. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
7. Go-ahead for the Juju Bench build. None recorded.
8. Choose among TEHUTI's three fixes: pin a measured baseline, restore decision rows, wire the beliefs.
9. Pick the research document's first candidates, W2 and W3. Nothing decided.
10. Run #11's 08:44 instruction on 6 Dec, "execute, dont wait for my confirmation": no reply recorded.
11. Say "send it" to post the 6-line face note to the jj-potion thread. Not sent.

## Counted by code

- Pull requests: 5 open, 21 merged, 9 closed
- Paid calls in the test ledger: 13548, $36.5517 in all {deepseek: 11.1336, openrouter: 12.368, google: 8.7024, inworld: 3.9231, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7287 ok, 23 refused or failed, last ok 29 Nov 02:25 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 120 ok, 16 refused or failed, last ok 28 Nov 22:22 EAT; inworld 458 ok, 1 refused or failed, last ok 26 Nov 10:54 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 62,332 lines in 17 crates. Skills: 60. Rooms drawn: 25. Decisions: 35. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 2 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [4, 2, 2]
- The live agent page did not answer, so running agents are unknown

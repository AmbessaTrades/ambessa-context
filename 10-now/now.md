# Juju now

As of 04:09 EAT, Mon 07 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

- Now 04:09 EAT, Mon 7 Dec 2026. The last sheet was written at 02:07 EAT, same day.
- Pull requests: 5 open, 20 merged, 9 closed. One new merge: PR 34 "ship Juju Lite 0.0.1 + Poteto/Linear/JStack engines & clean repo to main", merged 00:24 UTC, 7 Dec. Its check shows FAILURE, SKIPPED and SUCCESS. PR 34 is the first commit set for Juju Lite.
- Commits on main, new since 02:07 EAT: 587306dc (02:18, "checkpoint Juju Lite 0.0.1 working baseline"), e4d04306 (03:08, "wire Poteto, Linear & JStack statechart, beat gate, film log, enforcers & local-first UX"), 05859113 (03:21, "prune dead clutter, gitignore generated runs/caches, align working engines"), 592d4ff5 and 60a0375c (03:22 and 03:24, merge commits). Head of main: 60a0375c.
- Paid calls and spend: 13,548 calls, $36.5517. The last sheet had 13,784 calls and $39.3427. The inworld line changed: 458 ok, 1 refused or failed, last ok 26 Nov 10:54 EAT (was 654 ok, 41 refused, last ok 6 Dec 21:49). The lead's correction reports the cut. Not explained in the facts. Treat as a ledger change, not new spend.
- Rust: 62,332 lines in 17 crates (was 61,446 in 16).
- Mac load (1, 5, 15 min): 2, 2, 4 (was 4, 4, 5).
- Unchanged: 60 skills, 25 rooms drawn, 35 decisions, 1 APK built. Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Juju Lite: the worker's 02:06 ask ("say commit juju lite") is answered by the commits above. It is now on main. The 02:06 worker warning (untracked, not ignored, one bad disk loses it) is superseded by PR 34 and the commits. The lead reports these merges; they are in the facts.
- 02:49, worker: two-server risk. Python `apps/juju-lite` (server.py) and Rust `crates/juju-serve` both exist. Worker asks Ambi which server is meant to run. Not answered.

## What worked and what failed

**Worked (measured):**
- Juju Lite is on main as a checkpoint (PR 34 merged, commits 587306dc to 60a0375c). Checks on PR 34: one FAILURE, one SKIPPED, one SUCCESS. Which check failed is not in the facts. Not tested as a working app.
- Research document written: docs/research/MENTAL-MODELS-POTETO-LINEAR-JSTACK.md, 783 lines, about 15,500 words. Quote check: 236 of 241 match saved sources (worker). The 5 misses are labelled examples or a principle name. Rerun from runs/research/mental-models-20261207/.
- Earlier, from the last sheet and still true: R-N1 v2 receipt (blind score 87.8, frozen 4.97%, frame fill 25.1%), lead says; not re-run. King canon text matches reference harvest byte for byte. Frame puller: 31 frames in 1.5 s on a 90-second test (TEHUTI). REAV study: 437 shots across three films paired with spoken words; Bygone 95 to 98% of shots answer one spoken word; audits corrected 59 of 141 numbers.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.

**Worked (by eye, lead's judgement, no second reader):**
- Wave 3 and wave 4 slices scored 52 to 72. R-N3 90-second 480p test: "looks clean" (lead, 21:32). Nobody else checked it.

**Failed or weak:**
- Last film, Forget90: 6 real images in 396 shots. 61 of 141 reel-1 shots were filler from a build script. Picture-to-word match 23 of 60 by eye (MUNGURA, audit 5).
- R-N3 test: 92 shots, 71 use a picture, but only 21 different pictures. 12 of 22 pictures get the same default box. One is described as "a gourd-shaped vessel"; it is a seated figure seen from behind.
- Regression (TEHUTI, 12:37): scores rise then fall. Root cause not confirmed.
- Ambi, 08:03: the one-minute-three-second depiction "is very weak". Ambi, 08:44: "too much shit on the screen at once", sound effects "a mess".
- Ambi said agent spend was useless and the jj-potion thread already does this work (MUNGURA, 21:42).
- Ambi's figures "82 to 50" and "75 to 50" appear in no receipt (lead, 12:09).

**Not tested:** frames from bench pieces B1 to B3 and M_B1 to M_B3; motion check on new bench files; voice in any Potion clip; the 1080p speed target; anything on a real phone; the 20:30 picture-naming fix in any render; the worker's map spec.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan (60 s, 0.008751 US). The R-N3 test is a Potion render and is not in these counts.
- `juju make` render: 4.4 seconds per film second, one chunk at a time (lead). The worker's research doc gives 1.32 times real time at 720p. The two are not reconciled.
- A 32.5-minute film at 720p: about 24.5 minutes of render, about 50 minutes for the whole job (lead).
- Any stage edit re-renders the whole film. The cache key hashes the whole stage file (from code).
- 1080p uses a slow x264 setting. Estimated 45 to 60 minutes on this Mac.
- Research document (worker, 13 candidates, each with one keep-or-kill measurement). The first two it names: W2 meaning gate and W3 capture bake-off. Its speed estimate (render to about 3.4 to 5.1 times real time if the main drawing tool is sped up) is its own, not measured. Nothing decided.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Map spec (worker, 19:27 on 6 Dec): 12 starting values for a black-and-white map style, 1920×1080, 24 fps. Judged, not rendered.
- Rust code: 62,332 lines in 17 crates. 60 skills. 35 decisions.

## Web app and rooms

- 25 rooms are drawn.
- Web suite: no run recorded since 5 Dec. Not tested on the current head.

## Mac app and APK

- 1 APK built. No record of a shipped build.
- Release lock stays closed until both suites pass on one build.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- No Mac app build is named in the messages.
- Head of main: 60a0375c (7 Dec 03:24). The last check claim of 71 of 71 tests (e75e1b46, 5 Dec) is not verified on this head.
- Pull requests: 5 open (29 to 33). PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.

## Agents running now

- Live agent page: no answer. Other running agents are unknown.
- Worker: finished the research document at 02:06. Committed Juju Lite per the "commit juju lite" request (PR 34). Current status not recorded.
- Lead: 16 reading agents finished by 23:41; REAV study finished at 23:56. Nothing sent to the jj-potion thread.
- MUNGURA: last log 02:06 (research doc). Judges a render only when Ambi pastes its file path. The 15-minute watcher was deleted 21:42.
- TEHUTI: last log 20:54. Watcher stopped.
- jj-potion thread: lead reports work on Ambi's list (leaf zoom, lighter bar font, caption timing, four dark loops, lower breath sounds). Status unknown.
- Another thread's Run #11: last state 09:09. Current state unknown.

## Money spent on services

- DeepSeek: 7,287 ok, 23 refused or failed; last ok 29 Nov 02:25 EAT; $11.1336.
- OpenRouter: 5,574 ok, 49 refused or failed; last ok 28 Nov 18:45 EAT; $12.368.
- Google: 120 ok, 16 refused or failed; last ok 28 Nov 22:22 EAT; $8.7024.
- Inworld: 458 ok, 1 refused or failed; last ok 26 Nov 10:54 EAT; $3.9231 (was $6.7142 at 02:07; the ledger changed).
- WaveSpeed: 6 ok, 2 refused or failed; last ok 25 Nov 11:24 EAT; $0.288.
- Unsettled: 0 ok, 9 refused or failed; $0.1365. Lead-test: 0 ok, 3 refused or failed; $0.00.

Total: $36.5517 over 13,548 calls. No balance or spending cap is in the facts. The Neon runs and local transcription are not in the ledger.

## Broken, blocked or open

- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30. Not confirmed by the thread.
- Regression: root cause not confirmed. No pinned baseline. No decision rows for 3 to 6 Dec.
- Two servers: `apps/juju-lite` (Python server.py) and `crates/juju-serve` (Rust). Worker reports the launcher starts the Python one. Which one is meant to run is not decided.
- Render figures disagree: 4.4 s per film second (lead) vs 1.32× real time (research doc).
- Ken Burns: Wave 5 and Run 10 prompts ask for a 1.00 to 1.09 push on still plates. The King canon forbids this on stills.
- Sound effects: the R-N1 v2 receipt shows 26 cues placed. The code caps at 4.
- Text share: the code enforces 22%. No measured field in the receipt.
- Belief file: the code does not read it. TEHUTI found no 6 Dec request to turn on the LOT mystic language.
- Map spec: not rendered. Next step: one 10-second 360p take, then the motion check.
- Juju Bench: six files designed. Not started.
- Ledger: 35-call and 14,404-call readings, cause unknown.
- Wave 4 slice 02 covers 00:44 to 01:28, not the 45 to 90 second brief.
- Script seat says to pay off inside 12 seconds (REAV study). Three Pillars holds one promise for 28 minutes.
- Research document: 15 internal rule conflicts (C1 to C19), not yet assigned to owners.
- PR 33, 32, 31, 30 failing checks; PR 29 mixed.

## Waiting on Ambi

1. How he is. He said the work made him feel suicidal (MUNGURA, 21:42). The lead asked on 21:32 whether he is safe. No answer is recorded. Ask him before any work talk.
2. Which server runs the app: `apps/juju-lite` (Python) or `crates/juju-serve` (Rust). Worker asks (02:49). No answer.
3. Watch the 90-second R-N3 480p test once and name the worst thing in it.
4. Decide the lead's proposal (21:47): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. No decision recorded.
5. Agent spend: he called it useless (21:42). No rule set since.
6. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
7. Go-ahead for the Juju Bench build. None recorded.
8. Choose among TEHUTI's three fixes: pin a measured baseline, restore decision rows, wire the beliefs.
9. Pick the research document's first candidates: W2 meaning gate and W3 capture bake-off. Nothing decided.
10. Run #11's 08:44 instruction "execute, dont wait for my confirmation": no reply recorded.

## Counted by code

- Pull requests: 5 open, 20 merged, 9 closed
- Paid calls in the test ledger: 13548, $36.5517 in all {deepseek: 11.1336, openrouter: 12.368, google: 8.7024, inworld: 3.9231, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7287 ok, 23 refused or failed, last ok 29 Nov 02:25 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 120 ok, 16 refused or failed, last ok 28 Nov 22:22 EAT; inworld 458 ok, 1 refused or failed, last ok 26 Nov 10:54 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 62,332 lines in 17 crates. Skills: 60. Rooms drawn: 25. Decisions: 35. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [2, 2, 4]
- The live agent page did not answer, so running agents are unknown

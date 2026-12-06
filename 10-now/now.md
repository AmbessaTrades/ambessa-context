# Juju now

As of 02:07 EAT, Mon 07 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

- Now 02:07 EAT, Mon 7 Dec 2026. The last sheet was written at 00:06 EAT, same day.
- Paid calls and spend unchanged: 13,784 calls, $39.3427.
- Mac load (1, 5, 15 min): 4, 4, 5. It was 3, 3, 4.
- Unchanged: commits, pull requests, film runs, rooms, skills, decisions, code size. Transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- 01:37 to 02:06, worker: wrote a research document on working methods (about 15,500 words, 9 parts). Research only. No code changed, nothing rendered, nothing committed. The worker reports 236 of 241 quotes match saved sources. The 5 misses are labelled examples or a principle name.
- 02:06, worker: Juju Lite (17,093 lines of Python) has no commits and is not ignored by git. The worker says one bad disk would lose it. Not committed; the worker waits for the word.

## What worked and what failed

**Worked (measured):**
- R-N1 v2 receipt: blind score 87.8, frozen 4.97%, frame fill 25.1%. The lead says these match the receipt. Not re-run.
- The six King canon text files match the reference harvest byte for byte (MUNGURA, 12:15).
- Picture-map checker: failed a deliberately bad map, passed a good one. Two cases only (lead, 20:48). Not run on the 67 pictures.
- Frame puller: 31 frames with their lines in 1.5 s on a 90-second test (TEHUTI, 20:54).
- REAV study (lead, 23:56): 437 shots across three films paired with spoken words. Bygone: 95 to 98% of shots answer one spoken word. Two audits corrected 59 of the lead's 141 numbers. Sample: 2 of 290 Bygone films and 1 of 16 Three Pillars films.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.

**Worked (by eye, lead's judgement, no second reader):**
- Wave 3 and wave 4 slices scored 52 to 72.
- R-N3 90-second 480p test: the lead says it "looks clean" (21:32). Nobody else has checked it.

**Failed or weak:**
- Last film, Forget90: 6 real images in 396 shots. 61 of 141 reel-1 shots were filler from a build script. Filler shots matched the spoken line 0 of 12 times. Picture-to-word match 23 of 60 by eye (MUNGURA, audit 5).
- Audit 3: the director never reads the script.
- R-N3 test: 92 shots, 71 use a picture, but only 21 different pictures. The top three appear 12 times each. 12 of 22 pictures get the same default box. One is described as "a gourd-shaped vessel"; it is a seated figure seen from behind.
- Regression (TEHUTI, 12:37): scores rise, then fall. Root cause not confirmed.
- Ambi, 08:03: the one-minute-three-second depiction "is very weak". Ambi, 08:44: "too much shit on the screen at once", and the sound effects "a mess".
- Ambi said the extra agent spend was useless and the jj-potion thread already does this work (MUNGURA, 21:42).
- Ambi's figures "82 to 50" and "75 to 50" appear in no receipt (lead, 12:09).

**Not tested:** frames from bench pieces B1 to B3 and M_B1 to M_B3; motion check on new bench files; voice in any Potion clip; the 1080p speed target; anything on a real phone; the 20:30 picture-naming fix in any render; the worker's map spec.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan (60 s, 0.008751 US). The R-N3 test is a Potion render and is not in these counts.
- `juju make` render: 4.4 seconds per film second, one chunk at a time. 720p needs 12 fps.
- A 32.5-minute film at 720p: about 24.5 minutes of render, about 50 minutes for the whole job (lead).
- Any stage edit re-renders the whole film. The cache key hashes the whole stage file (from code).
- 1080p uses a slow x264 setting. Estimated 45 to 60 minutes on this Mac.
- Speed fixes, lead's ranking (Estimated, none applied): one check pass; 1080p to a fast setting; rented many-core boxes.
- The research document gives a 720p baseline of 1.32 times real time. That does not match the 4.4 seconds per film second above. Not reconciled.
- Research document (worker): 13 candidate changes, each with one measurement that would keep or kill it. Its own estimate, not measured: render to about 3.4 to 5.1 times real time if the main drawing tool is sped up. Nothing decided.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused. The R-N3 script has 212 shots; 185 ask for a picture; none names which one.
- Code: the lit book-page quote is in the v0.9 planner, not in the current director. No blurred-panel rule. No "act or stand-in" picture role (lead's word search, not run).
- Map spec (worker, 19:27 on 6 Dec): 12 starting values for a black-and-white map style at 1920×1080, 24 fps. Judged, not measured. Not rendered.
- Rust code: 61,446 lines in 16 crates. 60 skills. 35 decisions.

## Web app and rooms

- 25 rooms are drawn.
- Web suite: no run recorded since 5 Dec. Not tested on the current head.

## Mac app and APK

- 1 APK built. No record of a shipped build.
- Release lock stays closed until both suites pass on one build.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- No Mac app build is named in the messages.
- Latest commit on main: e75e1b46 (5 Dec 23:06). Its message claims 71 of 71 tests. Not checked here. No new commit since.
- Pull requests: 5 open (29 to 33), 19 merged, 9 closed. PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.

## Agents running now

- Live agent page: no answer. Other running agents are unknown.
- Lead: the 16 reading agents finished by 23:41. The study was finished at 23:56. Nothing was sent to the jj-potion thread.
- Eight background agents stopped (20:54 and 21:42). Their half-written picture maps are unread.
- MUNGURA: last log 02:06, the research document. Judges a render only when Ambi pastes its file path. The 15-minute watcher was deleted at 21:42.
- Worker: finished the research document at 02:06. No further task recorded.
- TEHUTI: last log 20:54. Watcher stopped.
- jj-potion thread: lead reports it is working on Ambi's list (leaf zoom, lighter bar font, caption timing, four dark loops, lower breath sounds). Status unknown.
- Another thread's Run #11: last state 09:09. Current state unknown.

## Money spent on services

- DeepSeek: 7,287 ok, 23 refused or failed; last ok 29 Nov 02:25 EAT; $11.1336.
- OpenRouter: 5,574 ok, 49 refused or failed; last ok 28 Nov 18:45 EAT; $12.368.
- Google: 120 ok, 16 refused or failed; last ok 28 Nov 22:22 EAT; $8.7024.
- Inworld: 654 ok, 41 refused or failed; last ok 6 Dec 21:49 EAT; $6.7142.
- WaveSpeed: 6 ok, 2 refused or failed; last ok 25 Nov 11:24 EAT; $0.288.
- Unsettled: 0 ok, 9 refused or failed; $0.1365. Lead-test: 0 ok, 3 refused or failed; $0.00.

Total: $39.3427 over 13,784 calls. No balance or spending cap is in the facts. The Neon runs and the local transcription are not in the ledger. No cost was given for them.

## Broken, blocked or open

- Picture-to-word match: 23 of 60 on the last film. Fix plan sent at 20:30. Not confirmed by the thread. No render since has been checked against the words.
- Regression: root cause not confirmed. No pinned baseline. No decision rows for 3 to 6 Dec.
- Ken Burns: Wave 5 and Run 10 prompts ask for a 1.00 to 1.09 push on still plates. The King canon forbids this on stills (lead, 12:13; MUNGURA, 12:15).
- Sound effects: the R-N1 v2 receipt shows 26 cues placed. The code caps at 4.
- Text share: the code enforces 22%. The receipt has no text-share field. Not measured.
- King lexicon: the source video's title differs from the harvested video's title. No second harvest on disk.
- Belief file: the code does not read it (lead, 12:36). The 6 Dec request to turn on the LOT mystic language is not found in user turns (TEHUTI).
- Map spec: not rendered. Next step: one 10-second 360p take, then the motion check.
- Juju Bench: six files designed. Not started.
- Ledger: 35-call and 14,404-call readings, cause unknown.
- Wave 4 slice 02: covers 00:44 to 01:28, not the 45 to 90 second brief. Lead suspects the slice generator.
- B3 crop: loses the Ori crown.
- Script seat: says to pay off inside 12 seconds (lead, REAV study). Three Pillars holds one promise for 28 minutes.
- Juju Lite: no commits, untracked, not ignored (worker, 02:06). Not committed.
- Research document: 15 internal rule conflicts, not yet assigned to owners.

## Waiting on Ambi

1. How he is. He said the work made him feel suicidal (MUNGURA, 21:42). The lead asked on 21:32 whether he is safe. No answer is recorded. Ask him before any work talk.
2. Watch the 90-second R-N3 480p test once and name the worst thing in it.
3. Decide the lead's proposal (21:47): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. No decision recorded.
4. Agent spend: he called it useless (21:42). No rule has been set since.
5. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
6. Go-ahead for the Juju Bench build. None recorded.
7. Choose among TEHUTI's three fixes: pin a measured baseline, restore the decision rows, wire the beliefs.
8. Run #11's 08:44 instruction "execute, dont wait for my confirmation": no reply recorded.
9. Confirm or reject four locked calls; decide five lexicon calls; rule on small text over a big word; rights on the Nighthawks (1942) images.
10. Say "send it" for the lead's six-line note to the jj-potion thread with the feeling-tag recommendation for the picture picker. Not sent.
11. Say "commit juju lite" and the worker will commit Juju Lite on its own (worker, 02:06).
12. Decide the research document's first candidates: the meaning gate (W2) and the capture bake-off (W3). Nothing decided.

## Counted by code

- Pull requests: 5 open, 19 merged, 9 closed
- Paid calls in the test ledger: 13784, $39.3427 in all {deepseek: 11.1336, openrouter: 12.368, google: 8.7024, inworld: 6.7142, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7287 ok, 23 refused or failed, last ok 29 Nov 02:25 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 120 ok, 16 refused or failed, last ok 28 Nov 22:22 EAT; inworld 654 ok, 41 refused or failed, last ok 06 Dec 21:49 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 61,446 lines in 16 crates. Skills: 60. Rooms drawn: 25. Decisions: 35. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [4, 4, 5]
- The live agent page did not answer, so running agents are unknown

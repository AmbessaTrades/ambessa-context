# Juju now

As of 22:04 EAT, Sun 06 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

- Now 22:04 EAT, Sun 6 Dec 2026. The last sheet was written at 20:03.
- Paid calls: 13,784 (was 13,728). Spend: $39.3427 (was $38.4989). The rise is all Inworld: 654 ok, last ok 6 Dec 21:49 EAT.
- Mac load (1, 5, 15 min): 4, 4, 5. At 20:03 it was 5, 6, 8.
- At 20:54 the lead stopped all eight Neon agents and the 15-minute watcher. MUNGURA confirmed at 21:42 that the watcher's cron was deleted.
- Six read-only Neon audits reported into the speed audit folder. Audit 3 (director and images) and audit 5 (frames against words) are in.
- At 20:26 the lead made a 90-second, 480p test of chapter 1 of the new film "Why The Kindest People Turn Cold" (R-N3). The lead reports it passed its own checks and "looks clean" (21:32). Nobody else has checked it.
- At 20:30 the lead sent its fix plan to the jj-potion thread, after Ambi said "send it". The thread has not confirmed it.
- The lead built a picture-map checker and a frame puller, and tested both. Neither is in use.
- At 21:47 the lead proposed: freeze everything, ship the 90-second test as a 10-minute chapter at 720p, then Ambi approves or edits. No decision is recorded.
- Commits, pull requests, film runs, rooms, skills, decisions and code size are unchanged.
- The live agent page did not answer. Agent transcripts written in the last 10 minutes: 0.

## What worked and what failed

**Worked (measured):**
- R-N1 v2 receipt: blind score 87.8, frozen 4.97%, frame fill 25.1%. The lead says these match the receipt. Not re-run.
- The six King canon text files match the reference harvest byte for byte (MUNGURA, 12:15).
- Picture-map checker: failed a deliberately bad map and passed a good one. Two cases only (lead, 20:48). Not run on the 67 pictures.
- Frame puller: 31 frames with their lines in 1.5 s on a 90-second test (lead, 20:48).

**Worked (by eye, lead's judgement, no second reader):**
- Wave 3 and wave 4 slices scored 52 to 72.

**Failed or weak:**
- Last film, Forget90: 6 real images in 396 shots (counted). 61 of 141 reel-1 shots were filler from the one-off build script, which cut long shots in two and filled the rest from 8 stock drawings. Filler shots scored 0 of 12 for matching the spoken line; uncut shots scored 14 of 18 (lead, counted).
- Audit 5, judged by eye: 23 of 60 picture-to-word matches. 16 of 30 frames were unrelated. Lead agrees on two frames.
- Audit 3: the director never reads the script, and the script names no picture (TEHUTI, 20:32).
- R-N3 test: 92 shots, 71 use a picture, only 21 different pictures. The top three appear 12 times each. 12 of 22 pictures got the same default box for "important part". One is described as "a gourd-shaped vessel"; it is a seated figure seen from behind.
- Ambi said the extra agent spend was useless and that the jj-potion thread already does this work (MUNGURA, 21:42).
- Regression (TEHUTI, 12:37): scores rise, then fall. Root cause not confirmed.
- Ambi, 08:03: the one-minute-three-second depiction "is very weak". Ambi, 08:44: "too much shit on the screen at once", and the sound effects "a mess".
- Ambi's figures "82 to 50" and "75 to 50" appear in no receipt (lead, 12:09).

**Not tested:** frames from bench pieces B1 to B3 and M_B1 to M_B3; motion check on new bench files; voice in any Potion clip; the 1080p speed target; anything on a real phone; the 19:27 map spec; the 20:30 picture-naming fix in any render.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan (25 Nov 08:34, 60 s, 0.008751 US). The R-N3 test is a Potion render and is not in these counts.
- `juju make` render: 4.4 seconds per film second, 5.4 fps, one chunk at a time. 720p needs 12 fps (last sheet, from disk).
- Measured by lead: a 32.5-minute film at 720p rendered its three reels in 555, 488 and 429 s (about 24.5 min). The whole job took about 50 min, including four re-reads of the finished film (6 min 23 s).
- Any stage edit re-renders the whole film. The cache key hashes the whole stage file (lead, from code). Practice renders at 360p: 1 of 141 shots reused at 720p (Measured).
- 1080p uses the slow x264 setting. The lead estimates 2 to 3 times slower, about 45 to 60 min on this Mac (Estimated).
- Speed fixes, lead's ranking (Estimated, none applied): one check pass (about 5 min per 30-minute film); 1080p to the fast setting (15 to 20 min); rented many-core boxes (3 to 5 min for a 30-minute 1080p film). The lead said on 20:30 to keep two Chrome windows, not four.
- Pictures: 65 harvested on disk, 22 used in the R-N3 test, 43 unused. The thread had 20 paintings and 2 maps ready. The R-N3 script has 212 shots; 185 ask for a picture; none names which one.
- Potion render speed unconfirmed. The lead's 10:22 report says some speeds are missing from the benchmark ledger.
- Counts: 61,446 lines of Rust in 16 crates; 60 skills; 25 rooms; 35 decisions; 1 APK built.

## Web app and rooms

- 25 rooms are drawn.
- Last web suite: 5 Dec 15:02, 153 pass, 2 fail, 3 blocked. Not re-run. Not confirmed green on one head.
- The published web build still offers Kingdoms (5 Dec 14:35). Not updated.

## Mac app and APK

- 1 APK built. No record of a shipped build. The release lock stays closed until both suites pass on one build.
- Last phone suite: 5 Dec 15:48, 155 pass, 0 fail. Nothing on a real phone.
- No Mac app build is named in the messages.
- Latest commit on main: e75e1b46 (5 Dec 23:06). Its message claims 71 of 71 tests. Not checked here.
- Pull requests: 5 open (29 to 33), 19 merged, 9 closed. PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.

## Agents running now

- Live agent page: no answer. Other running agents are unknown.
- Lead: stopped all eight Neon agents at 20:54. Their reports are in the speed audit folder. Half-written picture maps from them are unread. Last report 21:47.
- MUNGURA: in progress, last log 21:42. Judges a render only when Ambi pastes its file path.
- TEHUTI: in progress, last log 20:54. Watcher stopped.
- jj-potion thread: the lead reports it is working on Ambi's list (leaf zoom, lighter bar font, caption timing, four dark loops, lower breath sounds). Status unknown.
- Worker: map spec delivered 19:27. No later status.
- Another thread's Run #11: last state 09:09. Current state unknown.

## Money spent on services

- DeepSeek: 7,287 ok, 23 refused or failed; last ok 29 Nov 02:25 EAT; $11.1336.
- OpenRouter: 5,574 ok, 49 refused or failed; last ok 28 Nov 18:45 EAT; $12.368.
- Google: 120 ok, 16 refused or failed; last ok 28 Nov 22:22 EAT; $8.7024.
- Inworld: 654 ok, 41 refused or failed; last ok 6 Dec 21:49 EAT; $6.7142.
- WaveSpeed: 6 ok, 2 refused or failed; last ok 25 Nov 11:24 EAT; $0.288.
- Unsettled: 0 ok, 9 refused or failed; no ok call; $0.1365.
- Lead-test: 0 ok, 3 refused or failed; no ok call; $0.00.

Total: $39.3427 over 13,784 calls. No balance or spending cap is in the facts. Neon runs (20:19 to 20:54) are not in the ledger and no cost was given.

## Broken, blocked or open

- Picture-to-word match: 23 of 60 on the last film. The fix was sent at 20:30. Not confirmed by the thread. No render since has been checked against the words.
- Regression: root cause not confirmed. No pinned baseline. No decision rows for 3 to 6 Dec.
- Ken Burns: Wave 5 and Run 10 prompts ask for a 1.00 to 1.09 push on still plates. The King canon forbids this on stills (lead, 12:13; MUNGURA, 12:15).
- Sound effects: the R-N1 v2 receipt shows 26 cues placed. The code caps at 4.
- Text share: the code enforces 22%. The R-N1 v2 receipt has no text-share field. Not measured.
- King lexicon: source video title differs from the harvested video's title. No second harvest on disk.
- Belief file: code does not read it (lead, 12:36). The 6 Dec request to turn on LOT mystic language is not found in user turns (TEHUTI).
- Map spec: not rendered.
- Juju Bench: six files designed. Not started.
- Ledger: 35-call and 14,404-call readings, cause unknown.
- Wave 4 slice 02: covers 00:44 to 01:28, not the 45 to 90 s brief. Lead suspects the slice generator.
- Y's B3 crop: loses the Ori crown.
- Test suites: web and phone results are from 5 Dec and not re-run.

## Waiting on Ambi

1. Ambi's wellbeing: after he said the work made him feel suicidal, the lead asked on 21:32 whether he is safe. He has not answered (lead, MUNGURA 21:42). Ask him how he is before any work talk.
2. Watch the 90-second R-N3 480p test once and name the worst thing in it.
3. Decide the lead's proposal: freeze, ship the test as a 10-minute 720p chapter, then approve or edit. Not recorded.
4. Agent spend: he called it useless (21:42). No rule has been set since.
5. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
6. Go-ahead for the Juju Bench build (spec 10:22). None recorded.
7. Choose among TEHUTI's three fixes: pin a measured baseline, restore the decision rows, wire the beliefs.
8. Run #11's 08:44 instruction to "execute, dont wait for my confirmation": no reply recorded.
9. Confirm or reject four locked calls; decide five lexicon calls; rule on small text over a big word; rights on the Nighthawks (1942) images.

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

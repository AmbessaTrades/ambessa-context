# Juju now

As of 13:42 EAT, Fri 11 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 13:42 EAT, Fri 11 Dec 2026. Last sheet: 11:37 EAT, 11 Dec.

- **RedSeal full compile:** the worker reports 131 shots, 21:08.61, zero duplicate primaries by path or perceptual hash (13:37). This replaces the 137-shot count on the last sheet.
- **YellowSeal and OrangeSeal:** the worker reports both compile with zero errors (13:40). Compile only. No full render.
- **Duplicate check:** the worker reports a second check (ORB) found repeats that the hash missed. It is running on RedSeal and YellowSeal (13:42). Result not on record.
- **RedSeal chapters 5 to 7:** the lead reports 35 beats over 415.5 s, zero errors (12:00). He judged them from two 720p sample renders. A 5-minute cap cut one render at 186 of 232 s (11:47). The 96-second parade was never rendered end to end.
- **Correction:** the last sheet said the lead re-queued at 360p. The lead's 11:30 message says the renderer has no 480p mode, so he recompiled at 720p.
- **OrangeSeal chapters 1 and 2:** the worker reports 39 shots, 367.64 s, merged, zero errors. Three 720p parts rendered; the motion check found 0 faults. The worker judged the frames by eye (13:20).
- **Renderer:** the worker reports a 51-shot render died in a stall (12:42). A one-piece render stalled twice (13:21). Renders now go in six short pieces with a stall watchdog.
- **OrangeSeal check render, Tehuti (12:25):** one chunk stalled and recovered in 8 seconds. QA sheets were rebuilt and viewed by Tehuti. Two chapter 3 faces were brightened. One chunk re-render is queued and has not landed. The sheets are not rebuilt and the faces are not checked.
- **Mac load** (1, 5, 15 min): 9, 9, 8. Was 47, 37, 30.
- **Unchanged in FACTS:** 0 PRs open, 60 merged. Newest commit on main 09:31, 11 Dec. 4 whole-film runs DONE, 4 FAILED, 24 HOLD; newest is still ottoman12f (11:25). Finish check 1 of 23. Rooms drawn 0. Decisions 0. APK files 1. 13,810 paid calls, $39.9821.

## What worked and what failed

**Worked (measured by the writer named):**
- 4 whole-film runs are DONE on disk. Newest: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Pizza timelines compile with zero errors (worker and lead). That is a compile check, not a finished film.
- Crimson quote highlights seen in the frames (lead, 11:51).

**Reported, no other check on record (Tehuti, 08:47 to 09:28):** a 236 MB 1080p film seeks in 8.5 ms; a warm harvest rerun serves 6 of 6 from cache in 0.69 ms; the blank breath falls from 18,037 bright pixels to 2; tests 101 passed, 1 skipped.

**Failed or open:**
- Renderer stalls with all threads asleep. Caps: 300 s per chapter at 360p, 5 minutes under load. No 480p.
- Duplicate pictures: the Haremhab scribe statue is in RedSeal chapter 4 and chapter 7 (worker). The Seated Scribe cutout is in chapter 1 and chapter 7. The worker's own hash check reported Philosopher, Haremhab and Scribe collisions (13:23). The worker's "zero duplicates" stands only until the ORB result arrives.
- Stand-ins: an Egyptian ostracon for the stone; a Met scroll, not the Tao Te Ching; a painted portrait for Castiglione; a Tuscan farmhouse. Several web scans have no licence proven. Three replaced sources are still marked used.
- The exhale is 2.5 s, not the 6.5 s in the brief (worker, OrangeSeal ch1–2).
- Cut-out brightness was lifted to pass the luma floor. Readings from the lead and worker disagree and are not reconciled.
- Rust draws faint dust on empty beats (Tehuti, 09:28).
- Harvest picture drift: five causes. The fix is recorded for none (lead 17:58, Tehuti 17:57, 10 Dec).

**Ambi's refusals and verdicts (his sense, not softened):**
- 24 Nov: code-drawn storyboard frames "garbage" and "Claude made this". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". 36-palette sheet: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "very weak". Screen clutter "a mess". Agent spend "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen". "None of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in FACTS.

## App engine and films

- **Finish check:** 1 of 23 clauses true, so not done. FACTS do not name the clause.
- **Whole-film runs:** newest HOLD is ottoman12f (11:25, stopped at Pictures and form). Newest FAILED is proof12c (09:47, stopped at Render and mix).
- **Pizza films:** none is in the run list and none has a final file.
  - RedSeal: 131 shots compile (worker, 13:37). Chapters 3 and 4 compile at 51 shots, 477.98 s (worker, 12:42). Chapters 5 to 7 compile at 35 beats (lead, 12:00). 19 of those 35 beats have never been rendered.
  - OrangeSeal: chapters 1 and 2 at 39 shots and chapters 3 and 4 at 53 beats, each compiled. Chapters 1 and 2 have three 720p preview parts. Chapters 3 and 4 have a 360p check render only.
  - YellowSeal: compiles (worker, 13:40). An untimed block reports chapters 5 to 7 as three 720p renders.
- **Scripts (hand-written, not rendered):** RedSeal 137 shots and 3,571 words; YellowSeal 137 and 3,531; OrangeSeal 138 and 3,556 (last sheet).
- **Voice:** none in any render. No voice file exists. Timing is an estimated 178 wpm dry run (worker, 13:20).
- **Reviews:** the frames were judged only by their writers. No outside review is on record.

## Web app and rooms

- **Rooms drawn:** 0. No web suite run since 5 Dec. Studio tests 64 of 65 (08:52); the full run is not on record.
- **Juju Lite (Tehuti, 08:47 to 09:28):** LAN video with seeking, a six-candidate picker, QA sheets, a LAN host option. Tehuti reports the LAN option checked live. Its own message said the launcher was outside its files, then the 09:28 entry reports the host option wired.
- **Ambi's stated goal:** watch on two laptops. Nothing on record shows a second laptop connected. Not tested.
- **Approvals banner:** shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface. Not fixed on record.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- Nothing has run on a real phone. Juju Lite's LAN option was checked on the Mac only.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: last message 12:00 EAT. Chapters 5 to 7 compiled; QA sheets and final checks were in progress.
- Worker: last message 13:42 EAT. The ORB duplicate check on RedSeal and YellowSeal is running. The stitch job from 13:34 has no completion on record.
- Tehuti: last day-log entry 12:25 EAT. A chapter 3 face re-render is queued in the shared render queue. It has not landed.
- Zero agent transcripts written in the last 10 minutes.

## Money spent on services

Total $39.9821 over 13,810 calls. Unchanged.

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec 16:34.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Google account balance: −CA$4.67, read 09 Dec 10:39, not re-read. API voice and images are blocked until it is above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- No voice in any real film. The Google balance below $0 blocks API voice and images.
- No pizza film is rendered in full. The parade was never rendered end to end. 19 beats of RedSeal chapters 5 to 7 are unrendered.
- Renderer stalls and time caps. No 1080p master has been run.
- Duplicate check: the ORB result is pending. The Haremhab and Scribe clashes are not settled.
- Unlicensed or unproven picture sources; stand-ins listed above.
- Harvest picture drift: no fix on record for causes 1, 4 and 5.
- Every listed PR shows FAILURE and SKIPPED checks. Cause not on record.
- Claims in PRs 62 to 121 and their commits: not tested.
- Full studio test result: not on record.
- DeepSeek status: one source says retired, another says default. Not checked live.
- VPN: the plan and PR 82 name different providers. Not on record which ships.

## Waiting on Ambi

1. Which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. A replacement voice for the banned Inworld voice. No listen on record.
4. Google balance: no top-up or spend decision on record.
5. The lead's 10 Dec 11:03 setup plan: no decision on record.

## Counted by code

- Pull requests: 0 open, 60 merged, 0 closed
- Paid calls in the test ledger: 13810, $39.9821 in all {deepseek: 11.1336, openrouter: 12.368, google: 11.7224, inworld: 4.3336, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7287 ok, 23 refused or failed, last ok 29 Nov 02:25 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 669 ok, 2 refused or failed, last ok 10 Dec 16:34 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 38,114 lines in 10 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [9, 9, 8]
- The live agent page did not answer, so running agents are unknown

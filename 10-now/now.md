# Juju now

As of 11:37 EAT, Fri 11 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 11:37 EAT, Fri 11 Dec 2026. Last sheet: 09:33 EAT, 11 Dec.

- **Pull requests:** 0 open, 60 merged, 0 closed. Unchanged in FACTS. The last sheet named PRs 117 to 121 as merged. FACTS list them as merged at 04:58, 05:55, 06:05, 06:06 and 06:31 UTC on 11 Dec. The last sheet's clock times for those merges are not in FACTS.
- **Code:** 38,114 lines in 10 crates. Skills 60. Unchanged.
- **Unchanged:** 13,810 paid calls, $39.9821. Finish check 1 of 23. Whole-film runs 4 DONE, 4 FAILED, 24 HOLD, none since 25 Nov 11:25. Rooms drawn 0. Decisions 0. APK files 1.
- **Logged attempts:** 581 kept, 76 reverted, 52 inconclusive. Unchanged.
- **Mac load** (1, 5, 15 min): 47, 37, 30. Was 2, 2, 3. Agent transcripts written in the last 10 minutes: 0.
- **Live agent page:** did not answer.
- **Pizza films (lead and worker, 10:34 to 11:38):** Three 20-minute pizza films are being built, RedSeal, YellowSeal and OrangeSeal. Timelines and chapter renders are in progress. Not in the whole-film run list. Lead's compile of 53 shots passes with zero errors (10:44). The worker reports two timelines compiling with zero errors (51 shots, 474.1 s) and a final render finished at 11:38. It also reports the preview render split into three parts after the renderer's 5-minute limit.
- **Lead's 11:09 status:** the full 53-shot render was still in the queue. Lead's 11:16 and 11:30 messages record a time-limited partial pass and a 480p mistake, re-queued at 360p.
- **Worker's 11:31 claim** (Acts 5 to 7 "done", predicate TRUE): claimed, judged by the worker. The worker later reports three more fixes (11:34 to 11:36) and a final render that hit a limit (11:38). Its earlier "done" claim is superseded.
- **Renderer limits (worker):** no 480p mode; 300 s chapter limit at 360p; 5-minute limit under load. No voice in any render.

## What worked and what failed

**Worked (measured):** 4 whole-film runs are DONE on disk. Newest: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.

**Worked (reported by Tehuti, no other check on record):**
- A 236 MB 1080p film seeks in 8.5 ms with correct partial-content replies.
- A warm harvest rerun serves 6 of 6 from cache in 0.69 ms.
- The blank-breath frame drops from 18,037 bright pixels to 2.
- Tests reported: 101 passed, 1 skipped (09:28).
- Juju Lite LAN host option checked live, reachable at 0.0.0.0 (09:28). Its own message said the launcher was outside its files.

**Claimed, not tested:** Rust full-frame cinema, 85 of 86 pass in its worktree; the one failure passes in the real checkout (09:00). A seven-beat real-picture proof was rendered (08:57). The pizza timelines pass the compiler (lead and worker, judged by them).

**Failed or open:**
- Rust still draws faint ambient dust on empty beats (Tehuti, 09:28).
- Harvest picture drift, five causes (lead 17:58 and Tehuti 17:57, 10 Dec). Fix recorded for none of them.
- Plate pages on the three 20-minute scripts were reported wrong (see below).
- Worker's 11:36 review: three fixes found (Chapter 3 overlaps, a reused print, a signature). The 11:38 render hit its limit.
- Lead's Castiglione cut-out measured 65.5 brightness against a 75 floor, lifted to 82.9. The worker says Castiglione is 54, under the 65 floor. Two readings; not reconciled.
- The worker's Act 6 interrupt renders black-and-white.
- The worker's 2.5 s blackout measured near-black (mean 1.8 of 255).

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov: code-drawn storyboard frames "garbage". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". Sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "very weak". Screen clutter: "a mess". Agent spend: "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen". "None of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

**Frame reviews** (reviewers' own judgments, not Ambi's): the pizza chapters were judged by the lead and worker only. No outside review on record.

## App engine and films

- **Finish check:** 1 of 23 clauses true, so not done. The facts do not name the clause.
- **Whole-film runs:** 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix.
- **Pizza 20-minute films** (not in the run list, not rendered to a final file):
  - RedSeal: two timelines, 39 source pictures; the worker reports the preview at 720p and 15 fps in parts.
  - YellowSeal and OrangeSeal: timelines and chapter renders at 360p; a full 720p or 1080p pass is not on record.
- **Scripts** (hand-written reference, no voice, none rendered):
  - RedSeal (worker): 137 shots, 3,571 words.
  - YellowSeal (lead): 137 shots, 3,531 words.
  - OrangeSeal (lead): 138 shots, 3,556 words.
- **Voice:** no voice in any real film. No voice file exists.

## Web app and rooms

- **Rooms drawn:** 0. No web suite run since 5 Dec.
- **Juju Lite** (Tehuti, 08:47 to 09:28): LAN streaming, six-candidate picker, QA sheets, LAN host option. Ambi's stated goal is to watch on two laptops. Nothing on record shows a second laptop connected.
- **Studio tests:** 64 of 65 (08:52). The full run result is not on record.
- **Approvals banner** shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface. Not fixed on record.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- Nothing has run on a real phone.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: last message 11:30 EAT, 11 Dec (RedSeal and OrangeSeal renders, 360p re-queue).
- Worker: last message 11:38 EAT, 11 Dec (final render finished, preview being cut in parts).
- Tehuti: last day-log entry 09:28 EAT, 11 Dec. Named delegates in the log: A1, A2, A3, E1. E1 is in progress with the Rust dust open. Which commit belongs to which delegate is not on record.
- Commits from 06:37 to 09:31 UTC on 11 Dec (PRs 113 to 121) are on main.

## Money spent on services

Total $39.9821 over 13,810 calls. Unchanged.

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec 16:34.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Google account balance: −CA$4.67, read 09 Dec 10:39, not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Google balance below $0: API voice and images blocked.
- No voice in any real film.
- Three 20-minute scripts: plate pages wrong on the last sheet; not rendered in full.
- Pizza films: full-length render not finished; the last full attempt hit a time limit.
- Picture drift: no fix on record for causes 1, 4 and 5.
- Every listed PR shows FAILURE and SKIPPED. Cause not on record.
- Full studio test result: not on record.
- Claims in PRs 62 to 121 and their commits: not tested.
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
- Mac load (1, 5, 15 min): [47, 37, 30]
- The live agent page did not answer, so running agents are unknown

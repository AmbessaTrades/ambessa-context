# Juju now

As of 15:44 EAT, Fri 11 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 15:44 EAT, Fri 11 Dec 2026. Last sheet: 13:42 EAT, 11 Dec.

- **Three 21-minute timelines:** Red 131 shots, 21:08.61. Orange 133 shots, 21:00.56. Yellow 142 shots, 20:54.69. Each compiles at 1080p30 with zero errors (worker, 15:09).
- **Correction:** the worker's "zero duplicates" on Red (13:37) was wrong. A crop-proof scan found 16 repeated pictures across chapters. All 16 were swapped and checked by eye (worker, 15:09).
- **Audio beds:** built for each seal. Measured at -16.0 LUFS, peaks -1.9 to -2.1 dBTP, exact length. A 2.75 s gap was cut. Nobody has listened. The worker's ear tool scores them 90. The worker says the -16 is 2 LU off its -14 film target, by design.
- **RedSeal 1080p render: hung.** Started 15:12 on the build from PR 122. The file stopped at 119 MB at 15:17. The renderer used 0% CPU for 26 minutes (worker, 15:43). The worker is inspecting it.
- **Bench video overwritten by accident.** A `--help` run wrote a 24-second bench render over a benchmark file (worker, 15:08). Not restored on record.
- **Juju Lite merges:** PRs 118 to 122 merged 08:55 to 13:48 EAT. They cover Range streaming, LAN host, the 6-candidate picker, the direct compiler and a long-render stderr deadlock fix (PR 122).
- **Mac load** (1, 5, 15 min): 2, 3, 5. Was 9, 9, 8.
- **Unchanged:** 0 PRs open, 60 merged. Finish check 1 of 23. Whole-film runs 4 DONE, 4 FAILED, 24 HOLD. Rooms drawn 0. Decisions 0. APK files 1. 13,810 paid calls, $39.9821.

## What worked and what failed

**Worked (measured by the writer named):**
- Shots with no words: Red 87.2%, Orange 83.8%, Yellow 85.0% (worker). Small credit lines may count as text, so these may be low.
- 8 deliberate repeats are kept and marked for review (worker; corrected from 9).
- Juju Lite, Tehuti, 08:47 to 09:28: a 236 MB 1080p film seeks in 8.5 ms. A warm harvest rerun serves 6 of 6 from cache in 0.69 ms. The breath frame goes from 18,037 bright pixels to 2.

**Failed or open:**
- RedSeal 1080p render hung (above). Earlier stalls: one-piece render stalled twice (worker, 13:21); an Orange chunk stalled and recovered in 8 s (Tehuti, 12:25).
- Readiness scores 61, 69 and 74 read "not ready". The worker says an old check counts shots as missing, and the render does not check the score. Whether it blocks render is not confirmed.
- Quote placement was checked by position only. No frame has been looked at.

**Ambi's refusals and verdicts (his sense, not softened):**
- 24 Nov: code-drawn storyboard frames "garbage". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". 36-palette sheet: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "very weak". Screen clutter "a mess". Agent spend "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen". "None of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in FACTS.

## App engine and films

- **Finish check:** 1 of 23 clauses true, so not done. FACTS do not name the clause.
- **Whole-film runs, unchanged:** newest HOLD is ottoman12f (11:25, stopped at Pictures and form). Newest FAILED is proof12c (09:47, stopped at Render and mix). strip-japan is DONE (60 s, 0.008751 US, 08:34).
- **Pizza films:** three timelines exist. No MP4 of any seal is on record. Orange and Yellow renders have not started on record.
- **Earlier RedSeal work (lead, 12:00):** chapters 5 to 7 are 35 beats over 415.5 s. Judged from two 720p samples. 19 of the 35 beats were never rendered. No later render covers them.
- **OrangeSeal chapters 1 and 2:** three 720p preview parts, 0 motion faults. Judged by eye by the worker (13:20). Three replaced sources are still marked used.
- **Voice:** none in any render. Timing is a 178 wpm dry run.
- **Stand-ins:** an Egyptian ostracon for the stone; a Met scroll, not the Tao Te Ching; a painted portrait for Castiglione; a Tuscan farmhouse. Several web scans have no proven licence.
- **Reviews:** frames judged only by their writers. No outside review on record.

## Web app and rooms

- **Rooms drawn:** 0. No web suite run since 5 Dec. Studio tests 64 of 65 (08:52). Full run not on record.
- **Juju Lite:** LAN video with seeking, six-candidate picker, QA sheets and a host option. The Mac side was checked. A second laptop has not been tested.
- **Ambi's stated goal:** watch on two laptops. The worker wrote a LAN check at 15:14. It has not been run on record.
- **Approvals banner:** shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface. Not fixed on record.

## Mac app and APK

- One APK file built. No shipped build on record. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- Every listed PR shows FAILURE and SKIPPED checks. Cause not on record.
- Claims in PRs 62 to 122 and their commits: not tested.
- Nothing has run on a real phone.
- Rust: 38,453 lines in 10 crates. Skills: 60.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Worker: last message 15:43 EAT. Inspecting the hung RedSeal render.
- Tehuti: last day-log entry 15:15 EAT. RedSeal render started; LAN and verify scripts written.
- Lead: last message 12:00 EAT.
- Zero agent transcripts written in the last 10 minutes.

## Money spent on services

Total $39.9821 over 13,810 calls. Unchanged.

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Google balance: −CA$4.67, read 09 Dec 10:39, not re-read. API voice and images are blocked until it is above $0. No top-up on record.
- No paid call is on record for the Pizza masters or beds.

## Broken, blocked or open

- RedSeal 1080p render hung at 119 MB since 15:17. No recovery on record.
- No 1080p MP4 exists for any seal.
- Live server: the worker says it must restart before any render. The timeline route returned Not Found at 14:32. A 14:33 entry says it serves the rows. No restart on record.
- No voice in any film. The Google balance below $0 blocks API voice and images.
- Renderer stalls and time caps. The stall recurred on the patched build.
- Duplicates: 16 swapped after the scan. No re-scan on record. The Haremhab and Scribe clash from the 13:23 hash check is not named in the swap list and is not on record as settled.
- Unlicensed or unproven picture sources (above).
- Quotes: no frame check.
- Bench video overwritten and not restored.
- Rust draws faint dust on empty beats (Tehuti, 09:28). Open.
- Not checked live: DeepSeek status (one source says retired). VPN provider (plan and PR 82 name different ones).

## Waiting on Ambi

1. Which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. A replacement voice for the banned Inworld voice. No listen on record.
4. Google balance: no top-up or spend decision on record.
5. The lead's 10 Dec setup plan: no decision on record.
6. Pissarro: Yellow keeps two different Pissarro paintings of one Paris boulevard. The worker left it as Ambi's call.
7. The Pizza audio beds: nobody has heard them.

## Counted by code

- Pull requests: 0 open, 60 merged, 0 closed
- Paid calls in the test ledger: 13810, $39.9821 in all {deepseek: 11.1336, openrouter: 12.368, google: 11.7224, inworld: 4.3336, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7287 ok, 23 refused or failed, last ok 29 Nov 02:25 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 669 ok, 2 refused or failed, last ok 10 Dec 16:34 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 38,453 lines in 10 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [2, 3, 5]
- The live agent page did not answer, so running agents are unknown

# Juju now

As of 17:46 EAT, Fri 11 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 17:46 EAT, Fri 11 Dec 2026. Last sheet: 15:44 EAT.

- **Orange master rendered.** The worker reports a 53.3-minute render with one stall recovered (17:25). A lock hang at shot ch3_s25 at 16:59 killed a run; the watchdog dropped the half-written segment and resumed. Motion check and contact sheets were starting at 17:25. No result on record.
- **Yellow render started** at 17:27, 5 of 142 shots done (worker). No result yet.
- **RedSeal:** a motion check was still running at 16:33 (worker). The 15:17 hang is not reported as cleared.
- **Readiness:** the worker's 16:49 scorer change moves Red, Orange and Yellow from 61, 69 and 74 to 100, "ready" (worker). The earlier "not ready" flag is superseded. Whether any render step reads this score is not on record.
- **Cleanout tool added** (worker, 16:49). On a copy of the database: 8 clutter rows archived, 3 films kept. The live database was not written. Running it live is the coordinator's call after the renders.
- **Three branches pushed, no pull request on record:** cleanout and readiness (16:49); under-2-hour harvest and stitch (17:28); renderer speed and still QA (17:34). Each branch's worker reports its own tests passing. None has run its full live path.
- **Renderer speed:** 2.19 times faster on raster, 1.69 times end to end (17:34, sub-agent S1). The 5 times target is not met.
- **Pull requests:** PRs 123 to 125 merged 13:50 to 14:36. PR 125 is the newest merged PR. PR list shows 0 open, 60 merged.
- **Mac load** (1, 5, 15 min): 28, 44, 49. Was 2, 3, 5.
- **Logged attempts:** 582 kept, 77 reverted, 52 inconclusive. Was 581, 76, 52.
- **Unchanged:** finish check 1 of 23. Whole-film runs 4 DONE, 4 FAILED, 24 HOLD. Rooms drawn 0. Decisions 0. APK files 1. 13,810 paid calls, $39.9821.

## What worked and what failed

**Worked (measured by the writer named):**
- Three Pizza masters compile at 1080p30 with 0 errors: Red 131 shots, 21:08.61; Orange 133 shots, 21:00.56; Yellow 142 shots, 20:54.69 (worker, 15:09).
- Text-free shots: Red 87.2%, Orange 83.8%, Yellow 85.0%. Small credit lines may count as text, so these may be low (worker).
- 16 repeated pictures across chapters were swapped and each was checked as a 16:9 frame. 8 deliberate repeats are kept and marked for review (worker, 15:09; corrected from 9).
- Juju Lite, Tehuti, 08:47 to 09:28: a 236 MB 1080p film seeks in 8.5 ms. A warm harvest rerun serves 6 of 6 from cache in 0.69 ms.
- Orange master finished rendering (17:25). Its quality is not judged on record.

**Failed or open:**
- RedSeal 1080p render hung at 119 MB from 15:17. Motion check started by 16:33. No clearance recorded.
- Orange render hit the lock hang at 16:59. The sub-agent S1 lock fix was logged at 17:34, after that hang. The fix is not proven by a clean run.
- Renderer speed target not met (above).
- Quote placement was checked by position only. No frame has been looked at.

**Ambi's refusals and verdicts (his sense, not softened):**
- 24 Nov: code-drawn storyboard frames "garbage". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". 36-palette sheet: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "very weak". Screen clutter "a mess". Agent spend "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen". "None of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- **Finish check:** 1 of 23 clauses true, so not done. The facts do not name the clause.
- **Whole-film runs, unchanged:** newest HOLD is ottoman12f (11:25, stopped at Pictures and form). Newest FAILED is proof12c (09:47, stopped at Render and mix). strip-japan is DONE (60 s, 0.008751 US, 08:34).
- **Pizza films:** three masters exist. Orange has a 1080p render (17:25). Red's render status is unclear (above). Yellow is rendering (17:27).
- **Voice:** none in any render. Timing is a 178 wpm dry run.
- **Stand-ins:** an Egyptian ostracon for the stone; a Met scroll, not the Tao Te Ching; a painted portrait for Castiglione; a Tuscan farmhouse. Several web scans have no proven licence. Three replaced Orange sources are still marked used.
- **Pipeline:** the under-2-hour harvest and stitch were checked on the Pizza films only in check mode. Never run live: anchor and cutout slots, a whole-film harvest, real BiRefNet mattes (sub-agent S2, 17:28). Cold harvest is about 15 minutes a film (estimate). Under 2 hours for three films is not shown.
- **Reviews:** frames are judged only by their writers. No outside review on record.

## Web app and rooms

- **Rooms drawn:** 0. No web suite run since 5 Dec. Studio tests 64 of 65 (08:52).
- **Juju Lite:** LAN video with seeking, six-candidate picker, QA sheets and a host option. The Mac side was checked. A second laptop has not been tested.
- **Ambi's stated goal:** watch on two laptops. The LAN check was written at 15:14 and is not run on record.
- **Approvals banner:** shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface. Not fixed on record.

## Mac app and APK

- One APK file built. No shipped build on record. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- Every listed PR shows FAILURE and SKIPPED checks. Cause not on record.
- Claims in PRs 62 to 125 and their commits: not tested.
- Nothing has run on a real phone.
- Rust: 38,453 lines in 10 crates. Skills: 60. The still-QA speed work is not in the main binary yet; pods must rebuild after the render.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Worker (Tehuti): last message 17:27, Yellow render running. Orange motion check running.
- Sub-agents S1, S2 and S3: last logs 16:49, 17:28 and 17:34. Each reports pushed work and stopped. Not running on record.
- Lead: last message 12:00 EAT.
- The fact count shows zero agent transcripts written in the last 10 minutes. The messages show work to 17:27. The two do not agree.

## Money spent on services

Total $39.9821 over 13,810 calls. Unchanged.

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Google balance: −CA$4.67, read 09 Dec, not re-read. API voice and images are blocked until it is above $0. No top-up on record.
- No paid call is on record for the Pizza masters or beds.

## Broken, blocked or open

- RedSeal 1080p render: hang at 119 MB since 15:17. No recovery on record.
- No 1080p MP4 is confirmed for any seal. Orange is the only finished master render on record.
- Live server: the worker says it must restart before the timeline route works. No restart on record.
- No voice in any film.
- Renderer stalls: the lock hang recurred at 16:59.
- Bench video overwritten at 15:08 by a `--help` run. Not restored on record.
- Repeats: 16 swapped; no re-scan on record. A Haremhab and Scribe clash from the 13:23 hash check is not named as settled.
- Quotes: no frame check.
- Readiness 100: worker's claim. Not checked against a render.
- Stage column shows a raw "edit" for the Pizza rows (sub-agent S3).
- Pull requests for the three 16:49 to 17:34 branches: none on record.
- Rust draws faint dust on empty beats (09:28). Open.
- Not checked live: DeepSeek status (one source says retired). VPN provider (plan and PR 82 name different ones).

## Waiting on Ambi

1. **Pissarro:** Yellow keeps two different Pissarro paintings of one Paris boulevard (ch2_p32 and ch5_s04). The worker kept both and left it as Ambi's call (15:09).
2. **Audio beds:** nobody has heard them. Measured only, and the ear tool scores them 90 with a note on the -16 LUFS target (worker, 15:09).
3. **Google balance:** no top-up or spend decision on record.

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
- Logged attempts: 582 kept, 77 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [28, 44, 49]
- The live agent page did not answer, so running agents are unknown

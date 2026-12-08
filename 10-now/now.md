# Juju now

As of 18:40 EAT, Tue 08 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

- This sheet: 18:40 EAT, Tue 08 Dec 2026. Last sheet: 16:39 EAT, same day.
- New on main at 18:39 EAT: commit 9193620d, "feat(juju-lite): v1.2.0 2-pass storyboard director, studio e-konte, cinema_primitives, motionqa & native UI fixes." This is by commit title only. No test or render of it is on record.
- Its pull request, PR 47, is still open. Checks: one FAILURE, one IN_PROGRESS, one SUCCESS. It adds 65,370 lines and removes 6,546.
- Pull requests: 6 open (was 5), 32 merged, 9 closed.
- Mac load now 6, 3, 3 (was 2, 3, 3).
- Unchanged: ledger $36.8558 over 13,745 calls. Rust 69,391 lines in 17 crates. Film runs 4 DONE, 4 FAILED, 24 HOLD, with no new run. Finish check 1 of 23 clauses true. 0 agent transcripts written in the last 10 minutes.
- No messages, workers or day-log entries after 12:18 EAT.
- The live agent page did not answer, so running agents are unknown.
- Design bakeoff iter1: still no result on record.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- PRs 42 to 46 (v1.0.0 to v1.0.4) merged. v1.0.5 through v1.2.0 are on main by commit title only. Nothing on record shows a test or render of them.
- Line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- 60-second pilot (MUNGURA, 11:01): receipt reports all gates passed, 8 of 8 shots reviewed, 0 missing pictures, 0 unplanned freezes, 100% word match. These are gate results. MUNGURA's eye disagrees on one shot (see below).
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov 13:51: code-drawn storyboard frames: "garbage".
- 24 Nov 20:57: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov 23:17: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 8 Dec (per TEHUTI, 10:10): the Juju Lite films are "such terrible slop".

**Failed or weak**
- Three-seat taste vote: close to a coin flip (lead: 17 of 22 win or tie). It cannot hear a robotic but clean voice.
- Both held-out proofs failed their own answer sheets (lead, 7 Dec).
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.
- Swahili coast film, 69 s (lead): same stock beach photo twice; labels "Kilometers Of / Merchant"; a meaningless icon; a route that does not match its line. Its maps are the best part.
- Design bakeoff: 0 of 3 (ended 12:04) and 0 of 2 (ended 12:08). Cause: the model lane returned empty replies (MUNGURA, 12:18).

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- `juju make` runs: 4 DONE, 4 FAILED, 24 HOLD. Newest DONE: strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix).
- The 15-minute film and the 60-second pilot are not in the `juju make` run record.
- Shot step: the compiler header says "Zero LLM calls", and the pipeline default is off (MUNGURA, code read, 10:09). The 60-second pilot used a live model as director (MUNGURA, 11:01). The 15-minute film has not been rebuilt.
- 15-minute film "Why Pure Silence…" (Juju Lite, 15 m 26 s), audit by MUNGURA; TEHUTI agrees: 24 of 199 shots show a green "missing picture" triangle; only 7 have a real picture. The 35% picture rule gives a warning only, so the film passed. 78 of 199 beats are 3-box diagrams split at commas. Lines with no number get fake "Stage I / II / Peak" bars. Headlines are the first 7 words of a sentence. Chapters 1, 3, 5 and 6 each open at the same kitchen table. Quality checks cover loudness, black frames and word match, not picture. The auditors did not listen to the voices.
- Motion check on the 15-minute film: FAIL (lead, 10:11). 37% of its time shows no motion outside a planned hold. Not re-run since. The film shipped as QC-passed without this check.
- 60-second pilot (MUNGURA, 11:01): 8 shots, 60.1 s, 854 by 480. Receipt: director live model, source live model, text share 25%, validation and motion checks passed. MUNGURA's eye: shot s05 (33.3 to 41.6 s) is a literal stick figure, which breaks his own "HARD ZERO-STICKMEN" rule. s03 and s06 sit on the same edge. The counting reviewer approved it anyway.
- Reference: 5 Dec 60 s SFE-KING proof: 9 shots, each planned by a model for its line. Ambi called it "an excellent start" (reported by MUNGURA). The 3D work was paused.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document). Not measured. Any stage edit re-renders the whole film.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). The facts do not say whether the 15-minute film came from them.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Regression: scores rise then fall. Root cause not confirmed. Picture-to-word match: 23 of 60 on the last film. No fix confirmed in any render.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run since 5 Dec.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text. The roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec 10:49) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0, 18:39) names "native UI fixes". Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33 and 47 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- Last logs: MUNGURA 11:01 and 12:18; TEHUTI 10:10. The 12:18 log reports the iter1 bakeoff still running and four `claude -p` workers running at that time. Nothing later is on record.
- Commits on main: one new at 18:39 (9193620d). The facts do not name its author.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

The ledger has not moved since 10:35. The spend of the 11:01 pilot and the 12:04 to 12:18 bakeoff is not on record. No balance or spending cap is in the facts. Ambi called agent spend "useless" (6 Dec 21:42). No spending rule is on record since.

## Broken, blocked or open

- Checks: merged PRs 34 to 46 each show a FAILURE check (which one is unknown). Open PRs 29 to 33 and 47 show failing checks.
- PR 47 (v1.2.0): open, failing check, and its commit is already on main. Not reconciled.
- Merges on main name branches not in the PR list. Not reconciled.
- Security: no review of the 6 Dec hardening commit is on record.
- **Design bakeoff, 0 of 3 and 0 of 2** (MUNGURA, 12:18): the model lane returned empty replies, mostly on shot s04. No design system has produced a shot. A retry or fallback lane is needed before any look comparison means anything. iter1's result is not on record.
- **Stick figure in the pilot**: shot s05 breaks the no-stick-figure rule. No fix recorded.
- **Shot step fix** (lead, 10:11; MUNGURA, 11:01): a model plans each shot; a missing picture stops the render; the props list leaves the script prompt; a movement check must pass. The pilot passed its movement and missing-picture gates. The props change is not confirmed. The 15-minute film is not rebuilt.
- Movement: the 15-minute film fails its motion check (37%, lead).
- Taste: the script's hold caps (4.2 s and 16 s) conflict with the reference script's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal. No lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). The cause of the single plate in the Vajra bell scene is inferred.
- Style conflicts across docs: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban Boska and Ronzino and lock Switzer. Identity files use them.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

- A human eye verdict on the 60-second pilot, especially shot s05 at 33.3 to 41.6 s (MUNGURA, 11:01). Not given.
- Whether the full 15-minute film is rebuilt the same way. No decision on record.
- The Inworld versus Google voice comparison is unjudged. The auditors did not listen. The lead leaves "Inworld was worse than Google" as Ambi's call (10:11).
- Pasting the pilot brief into the Gemini thread (lead, 10:11). The 11:01 pilot answers part of it. The thread's own status is not on record.

## Counted by code

- Pull requests: 6 open, 32 merged, 9 closed
- Paid calls in the test ledger: 13745, $36.8558 in all {deepseek: 11.1336, openrouter: 12.368, google: 8.7024, inworld: 4.2272, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7287 ok, 23 refused or failed, last ok 29 Nov 02:25 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 120 ok, 16 refused or failed, last ok 28 Nov 22:22 EAT; inworld 655 ok, 1 refused or failed, last ok 08 Dec 05:39 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 69,391 lines in 17 crates. Skills: 60. Rooms drawn: 25. Decisions: 35. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [6, 3, 3]
- The live agent page did not answer, so running agents are unknown

# Juju now

As of 10:35 EAT, Tue 08 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

- This sheet: 10:35 EAT, Tue 08 Dec 2026. Last sheet: 08:34 EAT, same day.
- Main head unchanged: 81a797b0 (07:07). No new commits since the last sheet.
- Pull requests unchanged: 5 open, 32 merged, 9 closed.
- Ledger unchanged: $36.8558 over 13,745 calls.
- Rust unchanged: 69,391 lines in 17 crates.
- Film runs unchanged: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov.
- Finish check unchanged: 1 of 23 clauses true.
- Mac load now 1, 2, 3 (was 2, 1, 1).
- New: two read-only audits of Juju Lite films, by MUNGURA (10:09) and TEHUTI (10:10). The lead's motion check on the 15-minute film failed (10:11). No code changed. Main finding: the shot step makes no model calls.
- Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- v1.0.0 to v1.0.4 merged (PRs 42 to 46). v1.0.5 to v1.1.4 are on main by commit title only. Nothing shows a test or render of them.
- Script-versus-heard line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).
- Dead-sound cap: the lead reports it held. The long-freeze cap was also reported as held, but the 10:11 motion check below contradicts that for the 15-minute film.

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov 13:51: code-drawn storyboard frames: "garbage".
- 24 Nov 20:57: script line "the sun gave nothing": "What kind of slop is that?" The judges that praised it are not trusted for taste.
- 24 Nov 23:17: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 8 Dec (per TEHUTI): the Juju Lite films are "such terrible slop".

**Failed or weak**
- Three-seat taste vote: close to a coin flip (17 of 22 win or tie, lead). It cannot hear a robotic but clean voice.
- Both held-out proofs failed their own keys (lead, 7 Dec).
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.
- **15-minute film "Why Pure Silence…"** (Juju Lite, 15 m 26 s; audit by MUNGURA, TEHUTI agrees): 24 of 199 shots show a green "missing picture" triangle. Only 7 shots have a real picture. The 35% rule gives a warning only, so the film passed. 78 of 199 beats are 3-box diagrams split at commas. Lines with no number get fake "Stage I / II / Peak" bars with random heights. Headlines are the first 7 words of a sentence, cut where they stop. The look rotates in fixed order, not by meaning. Chapters 1, 3, 5 and 6 each open at the kitchen table with the phone and the mug. The quality checks cover loudness, black frames and voice-to-word match, not what is on screen. The auditors did not listen to the voices.
- **Motion check FAILED on the same film** (lead, 10:11): 341 s of 926 s (37%) with no motion outside a planned hold. First freeze at 1 s. The film was marked QC-passed without this check.
- **Swahili coast film, 69 s** (lead): the same stock beach photo twice; labels "Kilometers Of / Merchant"; a red-and-blue diamond icon that means nothing; a Delhi to Alexandria route that does not match its line. Its maps are the best part (lead).
- **Reference: the 5 Dec 60 s SFE-KING proof** (MUNGURA, lead): 9 shots, each planned by a model for its line, with a real papyrus, a scribe statue and a 3D monk. Ambi called it "an excellent start" (per MUNGURA). The 3D work was paused after that. The potion engine is not wired into Juju Lite.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- `juju make` runs: 4 DONE, 4 FAILED, 24 HOLD. Newest DONE: strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix).
- The 15-minute Juju Lite film is not in the `juju make` run record.
- Shot step: the compiler's own header says "Zero LLM calls". The pipeline default is off (MUNGURA, code read).
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document).
- A 32.5-minute film at 720p: about 50 minutes (lead). Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Regression: scores rise then fall. Root cause not confirmed; no pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent; not confirmed in any render.
- Research document: 13 candidate changes, none decided.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). The facts do not say whether the audited 15-minute film came from them.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- On disk: 60 skills, 25 rooms drawn, 35 decisions, 17 design-system entries.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run since 5 Dec.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text.
- Roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec 10:49) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Commits up to 07:07 are on main. The facts do not name their authors.
- Last logs: MUNGURA 10:09 and TEHUTI 10:10, both read-only audits asked by Ambi. No product code changed. TEHUTI's log says its motion check was still running when its session ended. The lead's 10:11 result is the one on record.
- The fix sits in the builder lane (a Gemini thread). The lead and MUNGURA both say it has not started.
- Fifteen read-only research cards were written 21:43 to 21:46 on 7 Dec. Per the cards, no product code was changed.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Ambi called agent spend "useless" (6 Dec 21:42). No spending rule is on record since. The lead's pilot estimate: about 2 hours, $0 new voice cost, because the voice is saved.

## Broken, blocked or open

- Checks: merged PRs 34 to 46 each show a FAILURE check (which one is unknown). Open PRs 29 to 33 show failing checks.
- Merges on main name branches not in the PR list. Not reconciled.
- Security: no review of the 6 Dec hardening commit is on record.
- **Shot step (new):** no model plans the shots. Proposed fix (MUNGURA, TEHUTI, lead): a model picks a real picture and writes a viewer's label per shot; a missing picture stops the render; the props list leaves the script prompt; a movement check must pass before anything counts as done. Not started, not tested.
- **Movement (new):** 37% of the 15-minute film has no motion outside planned holds (lead, 10:11).
- Taste: the 5,500-word script's hold caps (4.2 s and 16 s) conflict with King's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal. No lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). Cause of the single plate in the Vajra bell scene is still inferred.
- Style conflicts across docs: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban Boska and Ronzino and lock Switzer. Identity files use them.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

- Paste into the Gemini thread (lead, 10:11): a 60-second pilot where a model plans each shot, missing pictures stop the render, the scriptwriter's prop list leaves the prompt, and the movement check must pass before anything counts as done.
- The Inworld versus Google voice comparison is unjudged. The auditors did not listen. The lead leaves "Inworld was worse than Google" as Ambi's call.
- The asks from 6 and 7 Dec are older than 18 hours and not repeated, so they are dropped. No answer to them is on record.

## Counted by code

- Pull requests: 5 open, 32 merged, 9 closed
- Paid calls in the test ledger: 13745, $36.8558 in all {deepseek: 11.1336, openrouter: 12.368, google: 8.7024, inworld: 4.2272, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7287 ok, 23 refused or failed, last ok 29 Nov 02:25 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 120 ok, 16 refused or failed, last ok 28 Nov 22:22 EAT; inworld 655 ok, 1 refused or failed, last ok 08 Dec 05:39 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 69,391 lines in 17 crates. Skills: 60. Rooms drawn: 25. Decisions: 35. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [1, 2, 3]
- The live agent page did not answer, so running agents are unknown

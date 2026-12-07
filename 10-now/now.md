# Juju now

As of 10:12 EAT, Mon 07 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

- Now 10:12 EAT, Mon 7 Dec 2026. The last sheet was written at 08:11.
- Head of main is now 5f7a7651, a merge at 10:00 of PR 36. Its commit (09:59) claims a Juju Lite UX rework, the full Seals catalog, a live scanner and a Rust 1080p pipeline. Those claims are the commit's, not verified.
- PR 36 checks: one FAILURE, one SKIPPED, one SUCCESS. The facts do not say which check failed.
- PR 36 merged after every QA run below. The QA results are on a build before PR 36. Not tested on the merged head.
- Merged pull requests: 22 (was 21). Open: 5 (PRs 29 to 33, unchanged).
- Rust: 65,098 lines in 17 crates (was 62,332).
- Mac load (1, 5, 15 min): 2, 2, 4 (was 1, 1, 2).
- Ambi asked for read-only QA of Juju Lite. The lead ran the Numbers tab. Workers ran the other slices, 09:12 to 09:37. TEHUTI logged them. No product files were edited, per the reports.
- No new film run, paid call or message from Ambi.

## What worked and what failed

**Worked (judged by the one who ran the check; no second reader)**
- Numbers tab: PASS with one minor issue (lead, 09:25). Throughput and Agent activity toggles match the API. Agent Utility shows All 26, Shipped 8, Skill 18, matching the craft status. Minor: pills show zero and "Loading" until data arrives. The earlier 96 vs 99 actions count was live drift.
- Login and account (worker, 09:31): typed text stays in focus. The setup download works and reports no secrets.
- Agent modals (worker and TEHUTI, 09:37): run report works for Packaging Strategist, Outlier Scout and Video Editor. PASS with minor issues.
- Team chat (worker and TEHUTI, 09:37): inspector and specialist pills work at 1440 px. PASS with one minor issue at 390 px.
- Approvals (TEHUTI, 09:27): j/k movement and Request changes work. Approve path not tested.
- Composer clears on Enter in three DMs (TEHUTI, 09:28). Sending once is not confirmed.

**Failed or weak**
- Videos (worker, 09:28; TEHUTI logged the same): the 1080p render, voice mode and mic upload routes return 404 on the live server. Seen before PR 36 merged. Not re-tested.
- RedSeal ideation chat (TEHUTI, 09:27): FAIL. No thumbnails in the reply. The table shows as raw text. A seals route returns 404. Rank 5 numbers changed between turns, after the agent had said it would not invent them.
- Hades skin (worker and TEHUTI, 09:29): FAIL. The skin resets to the default after sign-in. Reproduced on two logins.
- Mobile at 430 px (TEHUTI, 09:27): Computer and Settings are hidden in the bottom bar. No tap route to them was confirmed. Still to confirm. No verdict stated.
- Settings (worker, 09:28): pass with defects. A seals route returns 404 on every load. The Anthropic row repeats its text. The Codex CLI row shows no connection status.
- Render profile test (worker, 09:28): the worker set Library of Tehuti from 1080p to 720p and back. It reports the revert confirmed. TEHUTI's log says the revert is not confirmed. Not settled.
- Ambi's own words, still standing: the one-minute-three-second depiction "is very weak" (08:03, 6 Dec). "Too much shit on the screen at once" and sound effects "a mess" (08:44, 6 Dec). Agent spend "useless" (21:42, 6 Dec).

## App engine and films

- Finish check: 2 of 23 clauses true. Not done.
- Film runs: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan, 60 s, 0.008751 US. Newest HOLD: ottoman12f, 25 Nov 11:25.
- Render speed is not reconciled. The lead's `juju make` figure is 4.4 seconds per film second. The research document says 1.32 times real time at 720p.
- A 32.5-minute film at 720p: about 50 minutes for the job (lead). 1080p: estimated 45 to 60 minutes. Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- R-N3 90-second 480p test: the lead says it "looks clean" (21:32, 6 Dec). No second check. 92 shots, 71 use a picture, but only 21 different pictures. 12 of 22 get the same default box.
- Forget90: 6 real images in 396 shots. 61 of 141 reel-1 shots are filler.
- Regression (TEHUTI, 12:37, 6 Dec): scores rise then fall. Root cause not confirmed. No pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30, 6 Dec. Not confirmed in any render.
- Map spec (worker, 19:27, 6 Dec): 12 starting values for a black-and-white map style, 1920×1080, 24 fps. Judged, not rendered.
- Research document: 13 candidate changes, each with one keep-or-kill test. Its speed estimate (3.4 to 5.1 times real time) is its own. Nothing decided.
- Juju Lite size (worker, 02:49): 22,586 lines of Python, 18,166 of JS.

## Web app and rooms

- Juju Lite runs in a browser, tested at 1440 px and at 390 and 430 px.
- 25 rooms drawn.
- Web suite: no run recorded since 5 Dec. Not tested on the current head.
- Approvals banner shows machinery counters at rest (Beats 100%, cache 100%, Rules 7, Bugs 0). TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Account page shows a storage location and a hashing method on screen. People page shows a port and a renderer cap. Two password forms sit on one page.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text.

## Mac app and APK

- 1 APK built. No record of a shipped build. No Mac app build is named.
- Release lock stays closed until both suites pass on one build.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- The 71 of 71 test claim (5 Dec) is not verified on the current head.
- Open PRs 29 to 33: PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.
- Chrome runs waited about 10 minutes on slot locks shared with other QA runs.

## Agents running now

- The live agent page did not answer. Running agents are unknown. The facts show 0 agent transcripts written in the last 10 minutes.
- Lead: last message 09:25. Numbers verdict done. The 6-line face note for jj-potion waits for "send it".
- Worker: last message 09:37. It stopped its loop after the team-chat slice. Its 02:49 question (which server runs the app) is unanswered.
- TEHUTI: last log 09:37. Logged seven QA slices, 09:27 to 09:37.
- MUNGURA: last log 02:06. Judges a render only when Ambi pastes it. The 15-minute watcher was deleted 21:42, 6 Dec.

## Money spent on services

No change since 08:11. Total $36.5517 over 13,548 calls. QA did not click the roundtable, to avoid paid calls.

- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov.
- Inworld: 458 ok, 1 failed, $3.9231. Last ok 26 Nov. Was $6.7142 at 02:07; a ledger change, not new spend.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger.

## Broken, blocked or open

- Videos: 1080p render, voice mode and mic upload return 404. Seen before PR 36.
- RedSeal: seals route returns 404. Chat fails on thumbnails and titles.
- Hades skin resets on sign-in.
- Send-once in chat: not confirmed. Check the message list for one test message.
- Mobile bottom bar at 430 px: Computer and Settings not reached. High, to confirm.
- Render profile revert: the worker and TEHUTI disagree.
- Roundtable button is icon-only at 390 px.
- Agent Utility shows zero counts while loading.
- Approve path and Shift+K not tested.
- PR 36's failing check: unknown which.
- Two servers: Python juju-lite or Rust juju-serve. Not decided. Worker advises Python for the app layer and Rust for hot paths.
- Regression: root cause not confirmed; no pinned baseline; no decision rows for 3 to 6 Dec.
- Ken Burns: Wave 5 and Run 10 prompts ask for a 1.00 to 1.09 push on still plates. The King canon forbids this on stills.
- Sound effects: the receipt shows 26 cues placed. The code caps at 4.
- Text share: the code enforces 22%. No measured field.
- Belief file: the code does not read it. No 6 Dec request to turn on the LOT mystic language.
- Map spec: not rendered. Next step: one 10-second 360p take, then the motion check.
- Juju Bench: six files designed. Not started.
- Ledger: 35-call and 14,404-call readings. Cause unknown.
- Research document: 15 internal rule conflicts (C1 to C19), unassigned.

## Waiting on Ambi

1. How he is. The lead asked at 21:32 on 6 Dec. No answer. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. Asked at 02:49. No answer.
3. Read the seven Juju Lite QA reports and choose which bugs to fix first. None recorded.
4. Watch the 90-second R-N3 480p test once and name the worst thing in it.
5. Decide the lead's proposal (21:47, 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. None recorded.
6. Agent spend: called useless (21:42, 6 Dec). No rule set since.
7. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
8. Go-ahead for the Juju Bench build. None recorded.
9. Choose among TEHUTI's three fixes: pin a measured baseline, restore decision rows, wire the beliefs.
10. Pick the research document's first candidates, W2 and W3. Nothing decided.
11. Run #11's 08:44 instruction, 6 Dec, "execute, dont wait for my confirmation": no reply recorded.
12. Say "send it" to post the face note to jj-potion. Not sent.

## Counted by code

- Pull requests: 5 open, 22 merged, 9 closed
- Paid calls in the test ledger: 13548, $36.5517 in all {deepseek: 11.1336, openrouter: 12.368, google: 8.7024, inworld: 3.9231, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7287 ok, 23 refused or failed, last ok 29 Nov 02:25 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 120 ok, 16 refused or failed, last ok 28 Nov 22:22 EAT; inworld 458 ok, 1 refused or failed, last ok 26 Nov 10:54 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 65,098 lines in 17 crates. Skills: 60. Rooms drawn: 25. Decisions: 35. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 2 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [2, 2, 4]
- The live agent page did not answer, so running agents are unknown

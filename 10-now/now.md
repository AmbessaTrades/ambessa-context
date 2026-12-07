# Juju now

As of 16:27 EAT, Mon 07 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

- Now 16:27 EAT, Mon 7 Dec 2026 (facts). The last sheet was written at 14:26.
- Head of main is c46ad312, a merge at 15:10 of PR 40 (Wave 5, Rust v0.4.0: parametric 8-archetype engine, scene-cache patching, phone pairing). Commit a3d3b548 is the feature commit.
- Commit messages are claims, not verified. The lead, the worker and TEHUTI have not reported on PR 40.
- Merged pull requests: 26 (was 25). Open: 5 (PRs 29 to 33, unchanged). Closed: 9.
- PR 40 checks: one FAILURE, one SKIPPED, one SUCCESS. Merged at 12:10 UTC (facts). The facts do not say which check failed.
- Rust: 68,780 lines in 17 crates (was 66,045).
- Finish check: 1 of 23 clauses true (was 2 of 23). Not done.
- Mac load (1, 5, 15 min): 1, 2, 2 (was 3, 4, 4).
- Paid ledger, skill count, room count, decision count and APK count are unchanged: $36.5517 over 13,548 calls; 60 skills; 25 rooms; 35 decisions; 1 APK file.
- Agent transcripts written in the last 10 minutes: 0 (facts). The live agent page did not answer, so running agents are unknown.
- MUNGURA's 12:41 Wave 3 verify (32 of 33) and its uncommitted-changes note are superseded by PR 38 and PR 39 merging. Whether the Brew from Seal failure is fixed is not in the facts.
- Ambi's words of 6 Dec still stand (see below).

## What worked and what failed

**Worked (judged by the one who ran the check; no second reader)**
- Numbers tab: PASS with one minor issue (lead, 09:25). Throughput and Agent activity toggles match the API. Agent Utility shows All 26, Shipped 8, Skill 18. Minor: pills show zero and "Loading" until data arrives. TEHUTI logged the same verdict (09:27).
- Login and account (worker, 09:31): typed text stays in focus. Setup download works and reports no secrets.
- Agent modals (worker and TEHUTI, 09:37): run report works for Packaging Strategist, Outlier Scout and Video Editor. PASS with minor issues.
- Team chat (worker and TEHUTI, 09:37): inspector and specialist pills work at 1440 px. PASS with one minor issue at 390 px.
- Approvals (TEHUTI, 09:27): j/k movement and Request changes work. Approve path not tested.
- Composer clears on Enter in three DMs (TEHUTI, 09:28). Sending once is not confirmed.
- Wave 3 verifier (MUNGURA, 12:35): 32 of 33 checks pass. Local dictation returned a line in 1,403 ms. Reported by MUNGURA only.
- Pre-launch blueprint (MUNGURA, 15:55): most of the wanted features already exist in code (Cmd+K, j/k/a/r, optimistic approve, always-gated upload). Code read only; nothing run.

**Failed or weak**
- Videos (worker, 09:28; TEHUTI, 09:29): the 1080p render, voice mode and mic upload routes return 404 on the live server. Seen before PR 36 merged. Not re-tested since.
- RedSeal ideation chat (TEHUTI, 09:27): FAIL. No thumbnails in the reply. Table shows as raw text. A seals route returns 404. Rank 5 numbers changed between turns.
- Hades skin (worker and TEHUTI, 09:29): FAIL. The skin resets to default after sign-in. Reproduced on two logins. Not re-tested.
- Mobile at 430 px (TEHUTI, 09:27): Computer and Settings are hidden in the bottom bar. No tap route confirmed.
- Settings (worker, 09:28): pass with defects. A seals route returns 404 on every load. The Anthropic row repeats its text. The Codex CLI row shows no connection status.
- Render profile test (worker, 09:28): the worker reports the revert to 1080p confirmed. TEHUTI's log says the revert is not confirmed. Not settled.
- Wave 3 verifier (MUNGURA, 12:35): New Video, Brew from Seal shows zero seal rows. Open.
- Ambi's own words, still standing: the one-minute-three-second depiction "is very weak" (08:03, 6 Dec). "Too much shit on the screen at once" and sound effects "a mess" (08:44, 6 Dec). Agent spend "useless" (21:42, 6 Dec).

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. Down from 2 of 23 at the last sheet.
- Film runs: 4 DONE, 4 FAILED, 24 HOLD (facts, unchanged). None since 25 Nov. Newest DONE: strip-japan, 60 s, 0.008751 US. Newest HOLD: ottoman12f, 25 Nov 11:25.
- Render speed is not reconciled. The lead's `juju make` figure is 4.4 seconds per film second. The research document says 1.32 times real time at 720p.
- A 32.5-minute film at 720p: about 50 minutes for the job (lead). 1080p: estimated 45 to 60 minutes. Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- R-N3 90-second 480p test: the lead says it "looks clean" (21:32, 6 Dec). No second check. 92 shots, 71 use a picture, but only 21 different pictures.
- Forget90: 6 real images in 396 shots. 61 of 141 reel-1 shots are filler.
- Regression (TEHUTI, 12:37, 6 Dec): scores rise then fall. Root cause not confirmed. No pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30, 6 Dec. Not confirmed in any render.
- Map spec (worker, 19:27, 6 Dec): 12 starting values for a black-and-white map style, 1920×1080, 24 fps. Judged, not rendered.
- Research document: 13 candidate changes, each with one keep-or-kill test. Nothing decided.
- Wave 5 (PR 40) adds a parametric 8-archetype engine and scene-cache patching. Not tested or rendered in any message.

## Web app and rooms

- Juju Lite runs in a browser, tested at 1440 px and at 390 and 430 px (earlier QA, 6 to 7 Dec).
- 25 rooms drawn (facts).
- Web suite: no run recorded since 5 Dec. Not tested on the current head.
- Approvals banner shows machinery counters at rest (Beats 100%, cache 100%, Rules 7, Bugs 0). TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Account page shows a storage location and a hashing method on screen. People page shows a port and a renderer cap. Two password forms sit on one page.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text.
- Team chat roundtable button is icon-only at 390 px (worker, 09:37).
- Blueprint (MUNGURA, 15:55): add one `getNextAction` helper in approvals.js; the next-action logic is duplicated across six buttons. Three key fixes and a `voice_lint` are proposed. Not built.

## Mac app and APK

- Facts: 1 APK file built. No record of a shipped build. No Mac app build is named.
- PR 39 (10:49 merged, 13:49 merge) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33: PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown. Facts show 0 agent transcripts written in the last 10 minutes.
- Lead: last message 09:25. Numbers verdict done.
- Worker: last message 15:55 (blueprint, per the log). Stopped its loop after the team-chat slice at 09:37 earlier.
- TEHUTI: last log 09:37. Logged its QA slices, 09:27 to 09:37.
- MUNGURA: last report 15:55, blueprint written. Its 12:41 verify report is the last build report.

## Money spent on services

No change since the last sheet. Total $36.5517 over 13,548 calls (facts, unchanged).

- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov.
- Inworld: 458 ok, 1 failed, $3.9231. Last ok 26 Nov.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger. Wave 3 local dictation (Hex, Parakeet) runs on this Mac; no cost is recorded.

## Broken, blocked or open

- Videos: 1080p render, voice mode and mic upload return 404. Seen before PR 36. Not re-tested.
- RedSeal: seals route returns 404. Chat fails on thumbnails and titles.
- New Video, Brew from Seal: zero seal rows (MUNGURA, 12:35; reported, not re-run).
- Hades skin resets on sign-in.
- Send-once in chat: not confirmed.
- Mobile bottom bar at 430 px: Computer and Settings not reached. High, to confirm.
- Render profile revert: the worker and TEHUTI disagree.
- Roundtable button is icon-only at 390 px.
- Agent Utility shows zero counts while loading.
- PR 40 check FAILURE; PRs 37, 38, 39 each have a FAILURE check. Which check: unknown.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Regression: root cause not confirmed; no pinned baseline.
- Ken Burns: Wave 5 and Run 10 prompts ask for a 1.00 to 1.09 push on still plates. The King canon forbids this on stills.
- Sound effects: the receipt shows 26 cues placed. The code caps at 4.
- Map spec: not rendered.
- Juju Bench: six files designed. Not started.
- Research document: 15 internal rule conflicts (C1 to C19), unassigned.
- Blueprint items not built: `getNextAction` helper, the `a` key opening the confirm, Shift+K for catch-up, Shift+R for re-render, `voice_lint`, and the `→ Rule` button.

## Waiting on Ambi

1. How he is. The lead asked at 21:32 on 6 Dec. No answer. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. Asked at 02:49. No answer.
3. Read the Juju Lite QA reports from 09:27 to 09:37 and the Wave 3 verifier result, then choose which bugs to fix first. None recorded.
4. Watch the 90-second R-N3 480p test once and name the worst thing in it.
5. Decide the lead's proposal (21:47, 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. None recorded.
6. Agent spend: called useless (21:42, 6 Dec). No rule set since.
7. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
8. Go-ahead for the Juju Bench build. None recorded.
9. Confirm the Wave 3 and Wave 5 merges to main (PRs 37 to 40, merged 07 Dec) are what he wants, given failing checks on each.
10. Choose the label names: the blueprint asks Channel, Rule and Skill in labels, but the app uses "Vessels / Wards" and "channels / Rules". Pick one. Not decided.
11. Say "send it" to post the face note to jj-potion. Not sent.

## Counted by code

- Pull requests: 5 open, 26 merged, 9 closed
- Paid calls in the test ledger: 13548, $36.5517 in all {deepseek: 11.1336, openrouter: 12.368, google: 8.7024, inworld: 3.9231, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7287 ok, 23 refused or failed, last ok 29 Nov 02:25 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 120 ok, 16 refused or failed, last ok 28 Nov 22:22 EAT; inworld 458 ok, 1 refused or failed, last ok 26 Nov 10:54 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 68,780 lines in 17 crates. Skills: 60. Rooms drawn: 25. Decisions: 35. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [1, 2, 2]
- The live agent page did not answer, so running agents are unknown

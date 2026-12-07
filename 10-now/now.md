# Juju now

As of 18:27 EAT, Mon 07 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

- Now 18:27 EAT, Mon 7 Dec 2026 (facts). Last sheet was at 16:27.
- Main head is c03560f0 (16:42): merge of PR 41, Wave 6 (Graphite stack bar, Linear 9-key speed, Grokbot voice law). Its feature commit is ecb5eef0.
- Since the last sheet, PR 41 merged. Its checks show one FAILURE, one SKIPPED, one SUCCESS. The facts do not say which check failed.
- Merged pull requests: 27 (was 26). Open: 5 (PRs 29 to 33, unchanged). Closed: 9.
- Rust: 68,780 lines in 17 crates (unchanged).
- Finish check: 1 of 23 clauses true (unchanged). Not done.
- Mac load (1, 5, 15 min): 3, 3, 3 (was 1, 2, 2).
- Paid ledger, skills (60), rooms (25), decisions (35) and APK files (1) are unchanged. Ledger: $36.5517 over 13,548 calls.
- Agent transcripts written in the last 10 minutes: 0 (facts). The live agent page did not answer, so running agents are unknown.
- Three guide and tips specs were written at 17:43 to 17:57 by MUNGURA and TEHUTI. Those are the copy pack, the guide UX spec and the name and security blueprint. Nothing was built or run (the reports say so).
- Lead's 17:40 to 17:57 security audit (reported on the live server): any browser page on the Mac can drive the studio; `/media/` serves the database, server log and spend ledger; default passwords are active; no login lockout; 154 old sessions never cleaned. The lead says these must be fixed before v1.0.0. Not yet fixed in any message.

## What worked and what failed

**Worked (judged by the one who ran it; no second reader)**
- Wave 3 verify (MUNGURA, 12:35, earlier): 32 of 33 checks pass. Local dictation returned in 1,403 ms. Superseded in part by PR 38 merge; not re-run.
- Pre-launch blueprint (MUNGURA, 15:55): most wanted features already exist in code (Cmd+K, j/k/a/r, optimistic approve, always-gated upload, 9-pip bar). Code read only; nothing run.
- Beginner copy pack (TEHUTI, 17:45): 45 cards written and checked by word counts, against real labels. Not wired.
- Guide UX spec (MUNGURA, 17:46): written, self-reviewed. Not built or run.
- Name and security blueprint (lead, 17:57): about 40 renames and 8 security steps, with a proposed 10-case test file. Reading of tests only; nothing run.

**Failed or weak**
- Videos: the 1080p render, voice mode and mic upload routes returned 404 on the live server (seen before PR 36). Not re-tested.
- RedSeal ideation chat: FAIL (09:27). No thumbnails. Seals route 404. Not re-tested.
- Hades skin resets to default after sign-in (reproduced twice, 09:29). Not re-tested.
- Mobile at 430 px: Computer and Settings hidden in the bottom bar (09:27). No tap route confirmed.
- Settings: seals route 404 on every load; Anthropic row repeats text; Codex CLI row shows no status (09:28).
- Render profile revert: the worker says confirmed; TEHUTI's log says not confirmed (09:28). Not settled.
- New Video, Brew from Seal: zero seal rows (MUNGURA, 12:35). Reported, not re-run.
- Ambi's words of 6 Dec still stand: the one-minute-three-second depiction "is very weak" (08:03); "too much shit on the screen at once" and sound effects "a mess" (08:44); agent spend "useless" (21:42).

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan, 60 s, 0.008751 US. Newest HOLD: ottoman12f, 25 Nov 11:25.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document).
- A 32.5-minute film at 720p: about 50 minutes (lead). Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- R-N3 90-second 480p test: lead says it "looks clean" (21:32, 6 Dec). No second check.
- Regression (TEHUTI, 12:37, 6 Dec): scores rise then fall. Root cause not confirmed. No pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30, 6 Dec. Not confirmed in any render.
- Map spec (worker, 19:27, 6 Dec): judged, not rendered.
- Research document: 13 candidate changes, none decided.
- Wave 5 (PR 40) adds a parametric 8-archetype engine. Not tested or rendered in any message.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec).
- 25 rooms drawn (facts).
- Web suite: no run recorded since 5 Dec.
- Approvals banner shows machinery counters at rest (Beats 100%, cache 100%, Rules 7, Bugs 0). TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Account page shows storage location and hashing method. People page shows a port and renderer cap. Two password forms on one page.
- Agent modal: Lessons and Memory summaries cut mid-word. Compiled prompt box fixed at 358 px over about 4,000 px of text.
- Roundtable button icon-only at 390 px (worker, 09:37).
- Blueprint (MUNGURA, 15:55): add one `getNextAction` helper; next-action logic duplicated across six buttons. Not built.
- Guide spec (MUNGURA, 17:46): six-stop welcome tour, ten tips, a Guide & Tips switch in Settings. Not built. Spec requires a `sw.js` cache bump to v3 before paired phones see it.
- Sign-in lockout: not built. Nothing limits wrong-password tries today (lead, 17:40; TEHUTI, 17:44).

## Mac app and APK

- Facts: 1 APK file built. No record of a shipped build. No Mac app build is named.
- PR 39 (merged 13:49) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33: PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents unknown. Facts show 0 transcripts written in the last 10 minutes.
- Lead: last message 17:57 (security blueprint written).
- Worker: last message 17:46 (guide spec written).
- TEHUTI: last message 17:45 (copy pack written).
- MUNGURA: last message 17:57 (blueprint written); its 17:46 guide spec and 17:57 audit are the last build reports.

## Money spent on services

No change since the last sheet. Total $36.5517 over 13,548 calls (facts).

- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov.
- Inworld: 458 ok, 1 failed, $3.9231. Last ok 26 Nov.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger.

## Broken, blocked or open

- Security (lead, 17:41, live server): any browser page on the Mac can drive the studio; `/media/` serves private files; default passwords still active; no login lockout; 154 old sessions. Fixes proposed in the blueprint, not applied.
- Videos: 1080p render, voice mode and mic upload 404. Not re-tested.
- RedSeal: seals route 404; chat fails on thumbnails and titles.
- New Video, Brew from Seal: zero seal rows (MUNGURA, 12:35; not re-run).
- Hades skin resets on sign-in.
- Mobile bottom bar at 430 px: Computer and Settings not reached.
- Render profile revert: worker and TEHUTI disagree.
- Roundtable button icon-only at 390 px.
- PR 41 check FAILURE; PRs 37 to 40 also show a FAILURE check. Which check: unknown.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Regression: root cause not confirmed.
- Sound effects: 26 cues placed; code caps at 4.
- Map spec: not rendered.
- Juju Bench: six files designed. Not started.
- Blueprint items not built: `getNextAction` helper, `a` key opening the confirm, Shift+K for catch-up, Shift+R for re-render, `voice_lint`, `→ Rule` button, the 6-card tour, the Guide & Tips switch, sign-in lockout.
- Key storage: keys go to the Mac Keychain; fallback file is scrambled, not encrypted (`llm_bridge.py:387-417`). Copy line marked BLOCKED.

## Waiting on Ambi

1. How he is. The lead asked at 21:32 on 6 Dec. No answer. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. Asked at 02:49 on 6 Dec. No answer.
3. Read the Juju Lite QA reports (09:27 to 09:37) and the Wave 3 verifier result, then choose which bugs to fix first. None recorded.
4. Approve the security fixes in the lead's 17:57 blueprint before v1.0.0. None recorded.
5. Choose the label names: Channel, Rule and Skill (worker's pick) or the current "Vessels / Wards" and "channels / Rules". Not decided.
6. Decide whether the 6-card tour, Guide & Tips switch and sign-in lockout go into v1.0.0. None recorded.
7. Watch the 90-second R-N3 480p test once and name the worst thing in it.
8. Decide the lead's proposal (21:47, 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. None recorded.
9. Agent spend: called useless (21:42, 6 Dec). No rule set since.
10. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
11. Go-ahead for the Juju Bench build. None recorded.
12. Confirm Wave 3 to Wave 6 merges to main (PRs 37 to 41, merged 07 Dec) are what he wants, given failing checks on each.

## Counted by code

- Pull requests: 5 open, 27 merged, 9 closed
- Paid calls in the test ledger: 13548, $36.5517 in all {deepseek: 11.1336, openrouter: 12.368, google: 8.7024, inworld: 3.9231, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7287 ok, 23 refused or failed, last ok 29 Nov 02:25 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 120 ok, 16 refused or failed, last ok 28 Nov 22:22 EAT; inworld 458 ok, 1 refused or failed, last ok 26 Nov 10:54 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 68,780 lines in 17 crates. Skills: 60. Rooms drawn: 25. Decisions: 35. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [3, 3, 3]
- The live agent page did not answer, so running agents are unknown

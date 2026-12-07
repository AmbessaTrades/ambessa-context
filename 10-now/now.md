# Juju now

As of 00:30 EAT, Tue 08 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

- Time of this sheet: 00:30 EAT, Tue 08 Dec 2026 (facts). Last sheet 22:29 EAT, Mon 07 Dec.
- Main head is now 0cc37493 (merge of PR 45, v1.0.3, 23:33 EAT). Before it: e73b0ca5 (feat, v1.0.3, 23:32), f59001d9 (merge of PR 44, v1.0.2, 21:19).
- PR 45 merged 20:33 UTC (facts). Checks: FAILURE, SKIPPED, SUCCESS. The facts do not say which check failed.
- Merged pull requests: 31 (was 30). Open: 5 (PRs 29 to 33). Closed: 9. Unchanged.
- Rust: 69,413 lines in 17 crates. Unchanged.
- Finish check: 1 of 23 clauses true (unchanged). Not done.
- Mac load (1, 5, 15 min): 3, 4, 4 (was 2, 3, 4).
- Agent transcripts written in the last 10 minutes: 0 (facts). The live agent page did not answer, so running agents are unknown.
- Paid ledger, skills (60), rooms (25), decisions (35), APK files (1) unchanged. Ledger: $36.5517 over 13,548 calls. No new paid calls.
- v1.0.3 (PR 45, merged): the lead's commit message lists a taste director, semantic plates, steady chapter voice, dual meters and YouTube-to-REAV. Nothing in the facts or messages shows a test or a render of it.
- Lead's 17:40 to 17:57 security findings: the lead lists them as fix-before-v1.0.0. Commit b22a3661 (18:34) is titled "v1.0.0 security hardening". The facts do not show that it closes them. Not verified.
- Plate picker and red circle (TEHUTI, 21:46): one Vajra bell scene drew random plates and a red ring. Causes read in code. The single-plate cause is still inferred, pending one query. The v1.0.3 commit lists "semantic plates" as a fix; not tested.
- Ambi's words of 6 Dec still stand: the one-minute depiction "is very weak" (08:03); "too much shit on the screen at once" and sound effects "a mess" (08:44); agent spend "useless" (21:42).
- Worker card series (21:44 to 21:45, read-only, no product code touched): five research cards on taste sources, JSON recipes, seat prompts, plate picking and links. Summaries under "What worked".

## What worked and what failed

**Worked (judged by the one who ran it; no second reader)**
- v1.0.0, v1.0.1, v1.0.2 and v1.0.3 merged to main (PRs 42, 43, 44, 45). Checks not all green; see Broken.
- Beginner copy pack (TEHUTI, 17:45): 45 cards written and word-checked. Wiring not reported.
- Guide UX spec (MUNGURA, 17:46): written. Not built or run.
- Name and security blueprint (MUNGURA, 17:57): about 40 renames, 8 security steps. Read from tests only; nothing run.
- UX sift (MUNGURA and TEHUTI, 18:36): six of eight causes read in code. Not reproduced live.
- Architecture blueprint (TEHUTI, 18:49): read-only.
- Google Voice red-team (MUNGURA, 20:09, corrected 20:12): spec only.
- Taste research cards (worker, 21:44 to 21:45, read-only):
  - Video JSON recipe: a validator should enforce schema, template blocklist and visual_mix summing to 100. Inferred from docs, not from a captured response.
  - J-Stack seat prompts: prefix sizes measured by calling `kit()`. A background-colour conflict found (direct.md bans cream; sfe-king.json needs it).
  - Science grammar and King gates: numbers recorded; Sciencephile, Veritasium and Lemmino not mined.
  - Plate picking: zero-score plates not rejected; ties fall to path order.
  - Powers routing map: 5 families, 18 identities. S-tier references (Atticus King, Three Pillars, Science Guy) appear in none of the sources.
  - Links search: Kreelux is the only recent live source. Riley Brown, Bradley and Cavill mostly dead ends.
- Mac load fell from 4 to 3 in the last minute reading (facts: 3, 4, 4 now).

**Failed or weak**
- Videos: the 1080p render, voice mode and mic upload routes returned 404 on the live server (seen before PR 36). Not re-tested.
- RedSeal ideation chat: FAIL (09:27). Seals route 404. Not re-tested.
- Hades skin resets to default after sign-in (09:29). Not re-tested.
- Mobile at 430 px: Computer and Settings hidden in the bottom bar (09:27). Not re-tested.
- Settings: seals route 404; Anthropic row repeats text; Codex CLI row shows no status (09:28).
- Render profile revert: worker says confirmed; TEHUTI says not confirmed (09:28). Not settled.
- New Video, Brew from Seal: zero seal rows (MUNGURA, 12:35). Not re-run.
- Chat: `/bro` double post (cause read in code, 18:36). Not reproduced.
- Chat: literal `**…**` shows raw when bold text holds italics (state.js:1260, reproduced in node, 20:09).
- Videos list: Approve button cut off (cause read, 18:36). Not reproduced live.
- Agent chats share one thread across channels (cause read, 18:49). Not fixed in the facts.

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
- v1.0.2 adds a VidRush recipe compiler (PR 44). Not tested or rendered in any message.
- v1.0.3 (PR 45) adds a taste director, semantic plates and a steady chapter voice. Not tested or rendered in any message.
- Videos pipeline for 4 a day at 1080p: blueprint only (TEHUTI, 20:12); session interrupted before final check.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1, v1.0.2 or v1.0.3.
- 25 rooms drawn (facts).
- Web suite: no run recorded since 5 Dec.
- Approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. Compiled prompt box fixed at 358 px over about 4,000 px of text.
- Roundtable button icon-only at 390 px.
- Guide spec (MUNGURA, 17:46): six-stop tour, ten tips, Guide & Tips switch. Not built. Requires `sw.js` cache bump to v3.
- Sign-in lockout: not built. Nothing limits wrong-password tries (lead, 17:40; TEHUTI, 17:44). Not confirmed as fixed by b22a3661.
- Blueprint (TEHUTI, 18:49): scope checks, schema change, thread resolver, seed fix, isolation test. Not built.
- Ideas: titles claimed by a channel stay in the Available list (read, 20:09).
- Calendar anchors to the oldest video (read, 20:09).

## Mac app and APK

- Facts: 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 10:49 UTC) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33: all show a failing check; PR 29 mixed. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents unknown. Facts show 0 transcripts written in the last 10 minutes.
- Last logs: MUNGURA 21:46 (routing map and Riley, Bradley and Cavill cards); TEHUTI 21:46 (plate autopsy and J-Stack card); worker 21:45 (five taste cards).
- TEHUTI v1.0.2 video audit: interrupted 20:12, final state unconfirmed.

## Money spent on services

No change since the last sheet. Total $36.5517 over 13,548 calls (facts).

- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov.
- Inworld: 458 ok, 1 failed, $3.9231. Last ok 26 Nov.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger. The voice pot balance of $82.64 is the agent's reading of a file, not a facts-level figure.

## Broken, blocked or open

- Security: the lead's 17:40 to 17:57 findings (browser drives studio; `/media/` serves private files; default passwords; no login lockout; 154 old sessions). Fix commit b22a3661 exists; closure not verified.
- Checks on merged PRs 37 to 45: each shows a FAILURE check. Which check: unknown.
- Open PRs 29 to 33: failing checks.
- Videos: 1080p render, voice mode and mic upload 404. Not re-tested.
- RedSeal: seals route 404; chat fails on thumbnails and titles.
- New Video, Brew from Seal: zero seal rows (not re-run).
- Hades skin resets on sign-in.
- Mobile bottom bar at 430 px: Computer and Settings not reached.
- Render profile revert: worker and TEHUTI disagree.
- Roundtable button icon-only at 390 px.
- Chat `/bro` double post and doubled Scriptwriter reply: cause read; not reproduced.
- Mark-posted undo still missing (20:09).
- Google Voice: not reachable from the voice pipeline. Expiry fallback (vault inworld versus pot silent captions) needs a decision.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Regression: root cause not confirmed.
- Sound effects: 26 cues placed; code caps at 4.
- Map spec: not rendered.
- Juju Bench: six files designed. Not started.
- Blueprint items not built: guide tour, Guide & Tips switch, sign-in lockout, per-channel threads, seal reservations, Google Voice wiring.
- Key storage: keys go to the Mac Keychain; the fallback file is scrambled, not encrypted. Copy line marked BLOCKED.
- Font conflict: AGENTS.md bans Boska and Ronzino and locks Switzer; identity files use them. Ambi must decide.
- Background conflict: direct.md bans cream; sfe-king.json needs it. Open.
- Label-size floors (22, 24, 28 px) and version strings (0.9.7 vs 0.8) conflict across docs. Open.
- Powers routing for Atticus King, Three Pillars and Science Guy: not in any source.

## Waiting on Ambi

1. How he is. The lead asked at 21:32 on 6 Dec. No answer. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. Asked 02:49 on 6 Dec. No answer.
3. Approve or deny the security fixes before v1.0.0 tag. The fix commit landed at 18:34; no review recorded.
4. Four decisions in the architecture blueprint: taken-title name shown to the other person; away-from-home link; Supervisor chat per channel or per person. Defaults exist; no answer recorded.
5. Choose label names: Channel, Rule and Skill, or the current "Vessels / Wards" and "channels / Rules". Not decided.
6. Decide whether the 6-card tour, Guide & Tips switch and sign-in lockout go into v1.0.0. None recorded.
7. Watch the 90-second R-N3 480p test once and name the worst thing in it.
8. Decide the lead's proposal (21:47, 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. None recorded.
9. Agent spend: called useless (21:42, 6 Dec). No rule set since.
10. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
11. Go-ahead for the Juju Bench build. None recorded.
12. Decide the Google Voice expiry fallback (vault inworld or pot silent captions). None recorded.
13. Font rule: which wins, AGENTS.md (Switzer only) or the identity files. Needed before a cheap model picks fonts.
14. Background rule: pure black (direct.md) or the cream worlds (sfe-king.json).
15. Confirm the v1.0.1, v1.0.2 and v1.0.3 merges (PRs 43, 44, 45), with failing checks on PRs 37 to 45, if he wants them.

## Counted by code

- Pull requests: 5 open, 31 merged, 9 closed
- Paid calls in the test ledger: 13548, $36.5517 in all {deepseek: 11.1336, openrouter: 12.368, google: 8.7024, inworld: 3.9231, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7287 ok, 23 refused or failed, last ok 29 Nov 02:25 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 120 ok, 16 refused or failed, last ok 28 Nov 22:22 EAT; inworld 458 ok, 1 refused or failed, last ok 26 Nov 10:54 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 69,413 lines in 17 crates. Skills: 60. Rooms drawn: 25. Decisions: 35. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [3, 4, 4]
- The live agent page did not answer, so running agents are unknown

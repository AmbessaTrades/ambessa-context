# Juju now

As of 11:10 EAT, Sun 06 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 11:10 EAT, Sun 06 Dec 2026. Covers 09:09 to 11:10 EAT.

- Pull requests: 5 open, 19 merged, 9 closed. Unchanged.
- Test ledger: now 4 paid calls, −$1.50 in all, shown under "?" with no service name. This does not fit the last sheet's 14,404 calls and $43.675. The ledger is not trusted until explained.
- Services answering: "?" 0 ok, 4 refused or failed. No other service listed.
- Mac load (1, 5, 15 min): 6, 4, 5 (was 3, 4, 6).
- Attempts, films, commits, libraries and rust counts: unchanged from the last sheet.
- The live agent page did not answer. Running agents are unknown.
- The lead posted about 25 reports from 09:12 to 10:22 on the Potion track: wave 3 and 4 slice scores, B1–B3 and M_B1–M_B3 bench files, a blind judge verdict (Board Y won, 73.3 vs 70.7, by eye), and a Juju Bench design spec.
- Juju Bench spec (lead, 10:22): six files planned in `bench/`. Not started. The day log says no files were changed.

## What worked and what failed

**Worked (measured):**
- Wave 2 frozen share 38.9% (lead, measured, 09:00). Still true from the last sheet.
- Wave 2 loudness −14.2 LUFS (lead, measured). Peak not checked.
- Chunk-report data exists for 69 chunks (lead, 10:22, read from disk).

**Worked (by eye, lead's judgement, not checked by a second reader):**
- Wave 3 slice 03: 66. Slice 05: 66. Slice 02: 62. Slice 04: 58. Slice 01: 58.
- Wave 4 slice 01: 52. Slice 02: 62. Slice 03: 62. Slice 04: 62. Slice 05: 72.
- Blind judge A (B1–B3): X 69.7, Y 72.7, Y wins. Low confidence.
- Blind judge B (M_B1–M_B3): Y 73.3, X 70.7, Y wins, narrow, rests on M_B2.

**Failed or weak (lead, by eye):**
- Slice reads show repeated holds and small labels across waves 3 and 4.
- Wave 4 slice 02 contact sheet covered 00:44–01:28, not the 45–90 s brief range. Lead suspects the slice generator.
- Wave 3 slice 03 timestamps read 89–133 s, not the brief's 90–135 s (lead, measured from labels).
- Wave 3 slice 02 (sheet ends at 01:28 vs the 90 s header): lead asks for a frame-grid check.
- Both bench B3 pieces use Hopper's *Nighthawks* (1942), which is in copyright. The lead says WORKER.md requires open-licence images. A rights check is needed (lead, 09:23).
- Y B3 crops the Ori head too tight; crown lost (lead).

**Corrected:**
- Wave 1 mean: first 73.6, then the lead says its table adds to 77.6. Header is wrong (09:00, from last sheet).

**Not tested:** no frames rendered from B1–B3 or M_B1–M_B3 to video. No `motionqa.py` run on the new bench files. No voice in any Potion clip. The 1080p speed target has not run. Nothing has run on a real phone.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs: 4 DONE, 4 FAILED, 24 HOLD. Newest DONE: strip-japan (25 Nov 08:34). Newest FAILED: proof12c (25 Nov 09:47). Newest HOLD: ottoman12f (25 Nov 11:25). No new run in the facts since.
- Counts: 61,446 lines of Rust in 16 crates; 60 skills; 25 rooms; 35 decisions; 1 APK built.
- Attempts: 580 kept, 76 reverted, 52 inconclusive.
- Potion speed (measured, last sheet): Loop 2 at 114.2 fps; best 156.0 fps. Full 1080p target of 120 fps never tested.
- Potion Juju Bench spec (10:22): the lead's ranker reads 69 chunk reports. Render ran one chunk at a time. Chunk time sums to 4.4 s per film second, against a 720p need of 12 fps (lead's figure, from disk).
- Red-seal run redseal_01: hook round 1 ITERATE 5.5 of 10 (last sheet). No new result.

## Web app and rooms

- The published web build still offers Kingdoms (last sheet, 14:35 Dec 5). Not updated.
- 0.5.1 web build made at 15:16 Dec 5. Not released.
- Last web suite result: 153 pass, 2 fail, 3 blocked (15:02 Dec 5). Not rerun in these messages.

## Mac app and APK

- APK 0.5.1 built 15:16 Dec 5. Not shipped. Release lock stays closed until both suites pass on one build.
- No Mac app build named in the messages.
- Phone suite: 155 pass, 0 fail (15:48 Dec 5). Nothing on a real phone.

## Agents running now

- Lead: last report 10:22 Dec 6 (Juju Bench design spec). Active on the Potion and bench work.
- Worker MUNGURA: auto-log at 10:22 Dec 6, design spec delivered, build not started.
- Live agent page did not answer. Other running agents are unknown.

## Money spent on services

- Test ledger shows 4 paid calls, −$1.50 (the "?" line). Does not match last sheet's $43.675 across 14,404 calls. Not explained in the facts.
- Last sheet's per-service figures (DeepSeek $11.75; OpenRouter $13.01; Google $11.03; Inworld $5.98; WaveSpeed $0.91; Anthropic $0.73; unsettled $0.27) are not restated here. They stand until a fresh ledger reads them again.
- The 29 Neon medium sub-agent runs have no stated cost and are not in the ledger.
- No current balance or spending cap is in the facts.

## Broken, blocked or open

- **Ledger:** −$1.50 and "?" entry conflicts with the last sheet. Cause unknown.
- **Juju Bench:** six files in `bench/` designed; not started.
- **Potion Loop 1/2 speed:** 34.9 and 162.8 fps are not in the benchmark ledger. Drop them (lead, 10:22).
- **62.0 vs 83.6:** different judging methods; do not compare on one axis (lead, 10:22).
- **Neon vs Opus:** no winner. Gaps 3.0 and 2.6 points sit inside a 66–80 spread. Opus Medium froze less (5.5% vs 10.8%) and scored lower.
- **"37x faster" claim:** compares 794 s (titles and thumbnails) with 21 s (offline forge only). Not like for like.
- **Salience:** 84.3 on a batch with 6 slop fails and 83.2 on a clean batch. Cannot tell good from bad (lead, 10:22).
- **Nighthawks rights:** both B3 pieces need a rights check.
- **Build receipt and Pinterest timing:** `build_receipt.json` and the Pinterest timing file are not on disk.
- **Pull requests:** 5 open (29 to 33). PRs 30 to 33 show a failing check; PR 29 is mixed.
- **Kingdoms:** borders step not ported; paused in 0.5.1.
- **Web suite:** not green on one head.
- **Red-seal hook:** ITERATE (last sheet). Still open.
- **Harness:** integrator cannot end while a run is going (16:36 Dec 5). Not checked.
- **Power:** a power freeze on these runs to 2 January (19:40 Dec 5, lead).

## Waiting on Ambi

1. Confirm or reject the four locked calls the red-seal treatment attributes to him. No message from him records them.
2. Decide five lexicon calls: holds up to 16.5 s, flat colour filling half the frame, a blank screen on purpose, sound at sentence ends, and simple stick drawings.
3. Rule on small text stacked over a big word (King's canon bans it; the lab brief allows it).
4. Should Neon medium be the default for every sub-agent fleet? Asked 19:40 Dec 5; no answer.
5. Rights decision on the *Nighthawks* images used in both bench B3 pieces.

## Counted by code

- Pull requests: 5 open, 19 merged, 9 closed
- Paid calls in the test ledger: 4, $-1.5000 in all {?: -1.5}
- Paid services answering: ? 0 ok, 4 refused or failed, last ok None
- Rust: 61,446 lines in 16 crates. Skills: 60. Rooms drawn: 25. Decisions: 35. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 580 kept, 76 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [6, 4, 5]
- The live agent page did not answer, so running agents are unknown

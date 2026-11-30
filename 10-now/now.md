# Juju now

As of 04:29 EAT, Mon 30 Nov 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet
Covers 02:28 to 04:29 EAT, Mon 30 Nov 2026.
- Release 0.5.0 is published. Web and APK are live, built from commit d3cd8dbb, engine d019fe24. Lead reports the live version.json shows 0.5.0 and the APK sha256 matches (74b426d8…787c). Worker and TEHUTI report this. Checked by TEHUTI (03:21).
- The 0.5.0 APK at 42ab3673 (sha 29ceaaab…) is superseded by the published build.
- Click suites rerun at d3cd8dbb, by TEHUTI (03:21): web 107 pass, 0 fail; tap 107 pass, 0 fail. Cost $0. Worker (03:17) reported the same on its build.
- Publish cost $60.46 of the $80 cap (TEHUTI, 03:21). Cap was set to $80 at 22:21 and 23:18 by TEHUTI, who says Ambi asked for it. The messages do not show Ambi's ask.
- Phone: the worker stopped at the Gate on the test phone at 00:38 (no PIN). At 04:06 TEHUTI reports Ambi gave PIN 1930 and an intense phone test started on the real account. Worker (04:06): five testers, plus a stress round. Ambi's PIN is a credential; this sheet does not record it.
- Phone test: account has $1.81 left (worker, 04:06). Testers only visit price screens and back out. First issue: a Altar picture (GEOTORYX) looks like a missing-image placeholder. Not yet confirmed.
- Journey 21 needs `JUJU_CORE` set (worker, 01:01). Its engine source folder is not in the checkout.
- Lock line says 25 journeys; the receipt lists 110, with 55 run. Not checked (TEHUTI, 03:20).
- Facts (04:29): 4 new agent transcripts in the last 10 minutes; Mac load [6, 5, 4]. Live agent page did not answer. Running agents are unknown.
- Lead's last message: 21:17 on 29 Nov. No lead message since.

## What worked and what failed
**Worked** (by who measured):
- Web suite at d3cd8dbb: 107 pass, 0 fail (TEHUTI, 03:21).
- Tap suite at d3cd8dbb: 107 pass, 0 fail (TEHUTI, 03:21).
- Live version.json and APK hash match the release (TEHUTI, 03:21). Measured.
- Journeys 59 to 63 red, then green (TEHUTI, 23:16).
- Worker, 02:54: the app opens on the phone with the v5 Gate and no crash.
- Journey 21 passes 2/2 web and 1/1 tap when `JUJU_CORE` is set (worker, 01:01).

**Failed or open:**
- Phone check: no real film made end to end (not tested).
- Worker, 00:40: an idea with no picture of its own borrows an unlabelled Kanem/Borno map.
- Worker, 01:02: Publish Kit "Copied" marks are lost on reload. The phone answers 401 to a call made after the session ends, even for a write that went through.
- Lead, 21:17: Crossroads Make shows "never more than $0.15" against a $0.03 button. Your own's Make opens a confirm with no price. Lead's receipt; not reported fixed.
- Lead, 21:17: the Look sheet still has a length slider and a format row.
- Lead, 21:13: the Pact cannot be reached from either Make path (TEHUTI, 22:18: no pact route in sw.js or tap.rs).
- Rooms still load the old art file `art.js`, not `art5` (TEHUTI, 22:18; lead, 21:06).
- Appearance uses tiles where v5 shows rows (TEHUTI, 00:36).
- Journeys 39, 41, 49 to 54 fail in full order, pass alone (TEHUTI, 21:05). Journey 41 reported to pass after journey 34 (TEHUTI, 00:36).

## App engine and films
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD (unchanged). No new `juju make` run since 25 Nov.
- Finish check: 1 of 23 clauses true. Not done.
- No real 240p film has been made or played on 0.5.0. The suites used a stand-in Door with made-up lessons (worker, 00:40).
- Main does not compile in full; engine tests 178 of 195 pass; 17 fail from the 25 Nov merge (not re-run).
- Main's newest save is 8d83f900 (29 Nov 03:24). Release branch head is d3cd8dbb.
- Size: 38,423 lines in 15 crates; 60 skills; 29 decisions.

## Web app and rooms
- Web 0.5.0 is live at the public web address (TEHUTI, 03:21). Shows version 0.5.0 (measured).
- Passing in 0.5.0 (suites): Vessel crash fix; Crossroads Make price (worst case); Settings removed from Crossroads; leaf pencil edits the title; Shelf phone sheet on screen; Publish Kit; money left; Mojo jars; channel list privacy; sign-in.
- Open: Altar Settings opens New Vessel's reshape; "More ideas" changes the top leaf; Cards, Outliers, Refresh this branch and Plan the week are not built; a first-time Shelf with no channel bounces to the Altar; locked look cards are silent; four look cards have no still; Your own has no title or paste box.
- Conjuring with a run id gets 501. Conjuring and Spell Strip get 404 on a channel. The Pact is unreachable.
- Cauldron shows "Nothing cooking" while a failed film sits in the Door. Not reported fixed.
- Carved card art: 208 designs done; 6 of 40 cards have their emblem. No room uses it yet.

## Mac app and APK
- Mac: last named build 0.4.4. Not checked on a fresh install.
- APK 0.5.0: published, sha256 74b426d8…787c (TEHUTI, 03:21; downloaded and checked). Built from d3cd8dbb.
- Phone: opened on the v5 Gate, no crashes (worker, 02:54; 00:37). Phone test on the released app with Ambi's PIN started 04:06 (TEHUTI, worker). Result pending.
- No real phone model is named. Sound on iPhone and Safari not tested.

## Agents running now
- The live agent page did not answer; running count unknown.
- Worker: last message 04:06. Phone test with five testers and a stress round, 60 to 90 minutes, running.
- TEHUTI: last log 04:06 (release published; phone test started).
- Lead: last message 21:17 on 29 Nov.
- MUNGURA: last message 19:01 on 29 Nov.
- Mac load at 04:29: [6, 5, 4]. Four agent transcripts written in the last 10 minutes.

## Money spent on services
- Test ledger (04:29): 14,040 paid calls, $40.02 in all. OpenRouter $13.01, DeepSeek $11.67, Google $9.99, Inworld $4.20, Anthropic $0.73, WaveSpeed $0.29, unsettled $0.14.
- Release run: $60.46 of $80 at publish (TEHUTI, 03:21).
- Phone test account: $1.81 left (worker, 04:06). Not measured here.
- Join and overseer budgets: $7 per job (TEHUTI, 22:20).
- Door cap change ($200 a month, $4 a film): proposed, needs countersign, not deployed.
- Lead's Console balance: $197.70 at 16:12 on 29 Nov. Not re-checked.

## Broken, blocked or open
- Phone test: Altar picture (GEOTORYX) may be a missing-image placeholder. Testers checking. Not confirmed.
- Lock line reads 25 journeys; receipt shows 110 with 55 run. Not checked.
- Journey 21 needs `JUJU_CORE` set; not an app fault (worker).
- Journeys 39, 41, 49 to 54 fail in full order.
- Lead's two money faults at Crossroads (21:17): Make price "$0.15" vs "$0.03", and Your own's confirm with no price. Not reported fixed.
- The Pact is unreachable from Crossroads.
- Cauldron "Nothing cooking" fault: open.
- Money leak inv-money-11: open.
- No real 240p film finished on 0.5.0.
- PRs: 5 open, 19 merged, 9 closed. PR 29 cancelled. PR 30 checks red. PRs 31 to 33 checks failing or skipped.
- Credential pasted in chat (16:06 on 29 Nov): no report that it was deleted or rotated. Rotation is Ambi's.
- Not proven: a phone on a real device beyond the test phone; a fresh Mac install; a Shelf film or copy-title step on the real build.

## Waiting on Ambi
1. Read the verified phone-test problem list when it arrives (due about 05:30 to 06:00).
2. Rule on the Crossroads money faults and the Pact gap for 0.5.1.
3. Countersign the Door cap change ($200 a month, $4 a film).
4. Rule on money leak inv-money-11.
5. Judge the rebuilt screens and rewritten titles.
6. Delete the pasted credential and rotate it.
7. Name the first proof channel. Decide whether to keep the phone test PIN in use.
8. Pick the X bio.

## Counted by code

- Pull requests: 5 open, 19 merged, 9 closed
- Paid calls in the test ledger: 14040, $40.0205 in all {deepseek: 11.6661, openrouter: 13.0067, google: 9.9935, inworld: 4.1996, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288, anthropic: 0.7301}
- Paid services answering: deepseek 7665 ok, 23 refused or failed, last ok 29 Nov 19:31 EAT; openrouter 5617 ok, 49 refused or failed, last ok 29 Nov 19:35 EAT; google 144 ok, 16 refused or failed, last ok 29 Nov 15:37 EAT; inworld 499 ok, 1 refused or failed, last ok 29 Nov 15:36 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT; anthropic 6 ok, 0 refused or failed, last ok 29 Nov 15:34 EAT
- Rust: 38,423 lines in 15 crates. Skills: 60. Rooms drawn: 22. Decisions: 29. APK files built: 1
- Design-system libraries on disk: brand, camera_motion.json, fonts, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 4
- Logged attempts: 531 kept, 75 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [6, 5, 4]
- The live agent page did not answer, so running agents are unknown

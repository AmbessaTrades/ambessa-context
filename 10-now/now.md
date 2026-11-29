# Juju now

As of 02:28 EAT, Mon 30 Nov 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet
Covers 00:27 to 02:28 EAT, Mon 30 Nov 2026.
- Suites at 42ab3673 are green per TEHUTI (00:36): web 107 pass, 0 fail, 3 blocked by design; tap 54 pass, 0 fail, 1 blocked (j10). The lead's 00:27 "result not reported" is now answered.
- Dry run at 42ab3673: lock reads OK for web and phone. APK sha256 29ceaaab…abba (TEHUTI, 00:36). An APK built in this run is the one on disk; it is not the 17:54 build.
- Worker (00:40, 01:02, 01:33) calls the release CLEAN. Worker's own check: journey 21 fails until `JUJU_CORE` is set; it passes with it (2/2 web, 1/1 tap). Worker's verdict is by its own reading, not a second reviewer.
- Lead (21:05–21:17): ran a click sweep on the Crossroads, 32 presses on web 1440 and tap 390. The Pact was never reached. Lead's 21:17 receipt: 8 faults, 2 of them money.
- Money leak inv-money-11 and the Cauldron "Nothing cooking" fault: not reported as changed.
- Phone: the emulator launched the app with no crash lines. The Gate PIN was not available, so the doors were not tested (worker, 00:38).
- Not in the messages: the $80 cap as final. TEHUTI (22:21 and 23:18) says Ambi asked for it; the cap file reads 80.
- Mac load now [1, 1, 1]. Zero agent transcripts written in the last 10 minutes at the last sheet.

## What worked and what failed
**Worked** (by who measured):
- Web suite at 42ab3673: 107 pass, 0 fail, 3 blocked (TEHUTI, 00:36). Worker re-run at 01:02: 105 pass, 2 fail (journey 21), 3 blocked. Worker re-run at 01:33: same numbers, from the logs.
- Phone program on the Mac at 42ab3673: 54 pass, 0 fail, 1 blocked (TEHUTI). Worker: 53 pass, 1 fail (journey 21), 1 blocked.
- Journey 21 passes 2/2 web and 1/1 tap when `JUJU_CORE` points at juju-core (worker, 01:01).
- Journeys 59 to 63 red, then green (TEHUTI, 23:16).
- Lead's 21:17 check: Crossroads Make, pencil, Your own and Look controls mostly reached; the Pact was not.

**Failed or open:**
- Journey 21 fails by default. Its engine source folder is not in the checkout (worker, 00:59).
- Journeys 39, 41, 49 to 54 fail in full order but pass alone (TEHUTI, 21:05). Not reported fixed at 42ab3673; journey 41 is reported to pass after journey 34 (TEHUTI, 00:36).
- Lead, 21:17: Crossroads Make shows "never more than $0.15" against a $0.03 button. Your own's Make opens a confirm with no price. Two money faults open.
- Lead, 21:17: the Look sheet still has a length slider and a format row.
- Lead, 21:13: the Pact cannot be reached from either Make path. The lead did not verify Not now or Make it.
- Worker, 00:40: an idea with no picture of its own borrows an unlabelled Kanem/Borno map.
- Worker, 01:02: Publish Kit "Copied" marks are lost on reload. The phone answers 401 to any call made after the session ends, even for a write that went through.

## App engine and films
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD (unchanged). No new `juju make` run since 25 Nov.
- Finish check: 1 of 23 clauses true. Not done.
- No real 240p film has been made or played on 0.5.0. The worker says the suites used a stand-in Door with made-up lessons (worker, 00:40).
- Main does not compile in full; engine tests 178 of 195 pass; 17 fail from the 25 Nov merge (unchanged; not re-run).
- Main's newest save is 8d83f900 (29 Nov 03:24). Release branch head is 42ab3673.
- Size: 38,423 lines in 15 crates; 60 skills; 29 decisions.

## Web app and rooms
- Web build matches `mockups/r2` byte for byte (worker, 00:14; TEHUTI, 00:36).
- 22 rooms drawn (fact). The worker's contact sheet counts 23 rooms at 390 dark.
- Passing in 0.5.0: Vessel crash fix; Crossroads Make price; Settings removed from Crossroads; leaf pencil edits the title; Shelf phone sheet on screen; Publish Kit; money left; Mojo jars; channel list privacy; sign-in (journeys 34, 6, 56 to 63, 90).
- Open, not reported fixed: Altar Settings opens New Vessel's reshape; "More ideas" changes the top leaf; Cards, Outliers, Refresh this branch and Plan the week are not built (lead, 21:15; TEHUTI, 22:18); a first-time Shelf with no channel bounces to the Altar; locked look cards are silent; four look cards have no still; Your own has no title or paste box; Vessel at 390 and film controls not run.
- Conjuring with a run id gets 501. Conjuring and Spell Strip get 404 on a channel. Pact is unreachable from Crossroads: no pact route in sw.js or tap.rs (TEHUTI, 22:18).
- Cauldron shows "Nothing cooking" while a failed film is in the Door. Not reported fixed.
- Rooms still load the old art file `art.js`, not `art5` (TEHUTI, 22:18; lead, 21:06).
- Appearance uses tiles where v5 shows rows (TEHUTI, 00:36; worker, 00:36).
- Carved card art: 208 designs done; 6 of 40 cards have their emblem. No room uses it yet.

## Mac app and APK
- Mac: last named build 0.4.4. Icon swapped and re-signed locally. Not checked on a fresh install.
- APK: the build at 42ab3673 is sha256 29ceaaab…abba (TEHUTI, 00:36; worker, 00:36). Its rooms match the prepared set, except one phone.js line (worker).
- The 17:54 APK at 262f5603 is superseded.
- Phone: launched on the emulator, permission Allow, no crash lines (worker, 00:37). The Gate needs a PIN; the worker did not have one. Doors not tested. Worker's verdict: FAIL (blocked at the Gate). The worker also reports the phone smoke test did not pass.
- Phone tests run on the Mac over HTTP with a stand-in Door. The Android shell is not pressed by a real journey.
- No real phone tested. Sound on iPhone and Safari not tested.

## Agents running now
- The live agent page did not answer at the last sheet; running count unknown.
- Lead: last message 21:17 (click sweep done; receipt at runs/fleet/click/r2-2.json).
- Worker: last message 01:33. Verdict CLEAN at 42ab3673, nothing further pending.
- TEHUTI: last log 23:18 (repair round); 00:36 integration entry. No newer log.
- MUNGURA: last message 19:01.
- Release run: join, phone check, two reviewers and publish were pending at 00:27. No report of them finishing; the phone check is stuck at the Gate.

## Money spent on services
- Test ledger (last sheet): 14,040 paid calls, $40.02 in all. OpenRouter $13.01, DeepSeek $11.67, Google $9.99, Inworld $4.20, Anthropic $0.73, WaveSpeed $0.29, unsettled $0.14.
- Release cap: $80, final (TEHUTI, 22:21; cap file reads 80). Ambi's ask of the $80 as final is reported by TEHUTI (23:18); not in the messages themselves.
- Spend at 20:40 was $36.54 of $50 (TEHUTI). Estimates after that: about $48 used at 22:22, about $25 left at 23:18 (worker estimates). Not measured.
- Join and overseer budgets: $7 per job (TEHUTI, 22:20).
- Door cap change ($200 a month, $4 a film): proposed, needs countersign, not deployed.
- Lead's Console balance: $197.70 at 16:12 Sun. Not re-checked.

## Broken, blocked or open
- 0.5.0 is not published. Publish step not reported.
- Journey 21 needs `JUJU_CORE` set; not a fault in the app (worker).
- Journeys 39, 41, 49 to 54 fail in full order (TEHUTI, 21:05); pass alone.
- Lead's two money faults at Crossroads (21:17): Make price "$0.15" vs "$0.03", and Your own's confirm with no price.
- The Pact is unreachable from Crossroads.
- Phone faults 7 to 10 (juju-core switch, session loss, land-110m pack, loudness) not done. They need film builds, and the Door needs shared lock state (TEHUTI, 19:52).
- Door deploy is not in 0.5.0.
- Money leak inv-money-11: open.
- No real 240p film has been finished on 0.5.0.
- PRs: 5 open, 19 merged, 9 closed. PR 29 cancelled. PR 30 checks red. PRs 31 to 33 checks failing or skipped.
- Credential pasted in chat (16:06 Sun): no report that it was deleted or rotated. Rotation is Ambi's.
- Brand: three X bio options written (13:01 Sun); none chosen.
- Not proven: a phone on a real device; a fresh Mac install; a Shelf film or copy-title step on the real build.

## Waiting on Ambi
1. Confirm the $80 cap as the last money for 0.5.0. TEHUTI says Ambi asked; the messages do not show it.
2. Rule on the Blacksite deletion (deleted 20:20; lessons kept as text).
3. Countersign the Door cap change ($200 a month, $4 a film).
4. Rule on money leak inv-money-11.
5. Decide the two Crossroads money faults and the Pact gap: fix before publish, or ship with them.
6. Judge the rebuilt screens and rewritten titles before publish.
7. Delete the pasted credential and rotate it.
8. Name the first proof channel and the phone model. Plug in a real phone and give the Gate PIN for the test instance.
9. Pick the X bio.

## Counted by code

- Pull requests: 5 open, 19 merged, 9 closed
- Paid calls in the test ledger: 14040, $40.0205 in all {deepseek: 11.6661, openrouter: 13.0067, google: 9.9935, inworld: 4.1996, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288, anthropic: 0.7301}
- Paid services answering: deepseek 7665 ok, 23 refused or failed, last ok 29 Nov 19:31 EAT; openrouter 5617 ok, 49 refused or failed, last ok 29 Nov 19:35 EAT; google 144 ok, 16 refused or failed, last ok 29 Nov 15:37 EAT; inworld 499 ok, 1 refused or failed, last ok 29 Nov 15:36 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT; anthropic 6 ok, 0 refused or failed, last ok 29 Nov 15:34 EAT
- Rust: 38,423 lines in 15 crates. Skills: 60. Rooms drawn: 22. Decisions: 29. APK files built: 1
- Design-system libraries on disk: brand, camera_motion.json, fonts, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 531 kept, 75 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [1, 1, 1]
- The live agent page did not answer, so running agents are unknown

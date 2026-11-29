# Juju now

As of 22:26 EAT, Sun 29 Nov 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet
Covers 20:24 EAT to 22:26 EAT, Sun 29 Nov 2026.
- Phone program: the phone tap fixes at 49091e7e are still the base. Worker (21:58) reran the phone story at 390 px on build 917e5824 with the tap binary from 49091e7e. Four faults found; the report is `runs/fleet/click/r2-7.json`.
- Phone Shelf sheet: the sheet sat 195 px off the left edge (`shelf.html:51` with `kit2.css` centring). Fixed at cd85ef34 (worker, 22:19). Journey 58 red then green.
- Phone Publish Kit: the kit asks `/api/films/<id>/kit`, which returns 501 on both targets. The handler exists only at `/api/tap/films/<id>/kit`. Worker (22:22) added a fallback to the phone's kit route. Not verified.
- Web Shelf sheet and Publish Kit: a dimmed Post it has no reason shown. Confirmed by shot (worker, 21:58).
- Crossroads money: the Make button shows the most a film may cost; the confirm repeats it; the 600 MB line is gone (commit 375a0f3c, journeys 34 and 6, worker 22:02 to 22:19).
- Crossroads Settings removed (bd715e8c, journey 56). Vessel owns Settings, per the chart.
- Leaf pencil now edits the title in place with "Go · $x" (fc9d3c04, journey 57).
- Vessel with no channel no longer crashes (111c833d, journey 90). Open tab marked as open.
- Resweep: 34 problems left after the second tester round (TEHUTI, 22:20). Worker says about 28 serious and 3 money. 7 fixed (see above); 27 not fixed.
- Release run: spent about $45 of $50 by 22:20. Cap raised to $80 (lead's command line `juju-lead cap 80; juju-lead ship`, TEHUTI 22:21). The worker says the run is already going on the new cap. No Ambi confirmation appears in the messages.
- Overseer: one Opus fixing the remaining serious faults, money first. Worker says it stops at $80 or after two reviewer blocks.
- Pull requests unchanged: 5 open, 19 merged, 9 closed.
- Main's newest save is still 8d83f900 (29 Nov 03:24).

## What worked and what failed
**Worked** (as stated by who measured):
- Crossroads Settings removed: journey 56 passes (worker, 22:19).
- Shelf phone sheet on screen and above the veil: journey 58 passes (worker, 22:19; screenshot looked at).
- Vessel crash fix: journey 90 red then green (worker, 22:01).
- Crossroads Make price: journeys 34 and 6 pass on web and tap (worker, 22:19).
- Leaf pencil: journey 57 passes (worker, 22:19).
- j55, 10 of 10 on web and tap (worker, 22:19; receipts `runs/journey/j55/`).
- Tap story at 390 px: 12 runs (4 web, 8 tap), 17 taps per target, about 18 s (worker, 21:58).

**Failed or refused:**
- Phone story, fault 4: the Shelf card opens a sheet that cannot act; the phone's mend route returns 501 (worker, 21:49). Sheet fixed; mend route not reported fixed.
- Web Post it: stays dimmed with no reason (worker, 21:58, confirmed by shot).
- Phone publish kit: 501 on `/api/films/<id>/kit` (worker, 21:56).
- Pact: unreachable from Crossroads; neither `sw.js` nor `tap.rs` has `/api/pacts`. Must be built in both (worker, 22:19).
- Look sheet: still has the length slider and size row. Not touched; journey 33 tests it.
- Refused earlier, unchanged: Door-gone shows the Gate (TEHUTI, 19:31); Mojo pill 7-day figure (TEHUTI, 19:31).
- Journey sessions: session lost mid-suite; j39, j41, j49 to 54 fail in full order, pass alone (TEHUTI, 21:05). Not reported fixed.
- Worker warning: the Shelf film and the copy-title step never ran on the real build. Nothing draws a film on either target here. Fixtures used.

## App engine and films
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest run 25 Nov. No new `juju make` film since.
- Finish check: 1 of 23 clauses true. Not done.
- Super Juju: one 240p run measured (TEHUTI, 15:20). No full film finished.
- Cauldron shows "Nothing cooking" while a planted failed film is in the Door (lead, 18:13). Not fixed.
- Juju Motion drifts between identical runs. Determinism open.
- Main does not compile in full. Engine tests: 178 of 195 pass, 17 fail from the 25 Nov merge.

## Web app and rooms
- Release branch: release/0.5.0 at 917e5824 (worker, 21:58 build; TEHUTI 21:05). Then the worker's commits at 111c833d, 375a0f3c, bd715e8c, fc9d3c04, cd85ef34 (22:19).
- Full web suite (TEHUTI, 21:05): 79 pass. Journeys 39, 41, 49 to 54 fail in full order, pass alone.
- Still open from the 18:13 sweep:
  - Altar ⋯ Settings opens New Vessel's reshape, not the Vessel.
  - "More ideas" changes the top leaf.
  - Pact unreachable from Crossroads.
  - Cards, Outliers, Refresh this branch, Plan the week not built.
  - A first-time Shelf with no channel bounces to the Altar.
  - Locked look cards are silent; four look cards have no still; Your own has no title or paste box.
  - Vessel room, 390x844 controls and film controls not run.
- Rooms still on `art.js`, not `art5` (worker, 22:19). Biggest open item the worker names.
- Carved card art: 208 designs finished; 6 of 40 cards have their emblem. No room uses the art yet.

## Mac app and APK
- Mac: 0.4.4 is the last named build. Icon swapped and re-signed locally (11:22). Not checked on a fresh install.
- APK: 0.5.0 built 17:54 at 262f5603. It is the only APK on disk. It predates the fixes above. Not rebuilt in this window.
- Not pressed: the Android shell itself (WebView, JNI, MediaCodec). Phone tests run as a Mac program over HTTP with a stand-in for the Door.
- No real phone tested. Sound on iPhone and Safari not tested.

## Agents running now
- The live agent page did not answer, so the running count is unknown.
- Release run: the overseer (one Opus) is fixing the remaining serious faults, money first. The worker says it is running on the $80 cap. Joining, phone check, two reviewers and publish still pending.
- Worker: journeys j59 (Publish Kit) in progress, red on old rooms then green on fixed. Last message 22:23.
- TEHUTI: last message 22:21 (cap $80 set). Last day log entry 22:21.
- Lead: last message 18:13 (click sweep). Its two test servers were stopped.

## Money spent on services
- Test ledger: 14,040 paid calls, $40.02 in all. OpenRouter $13.01, DeepSeek $11.67, Google $9.99, Inworld $4.20, Anthropic $0.73, WaveSpeed $0.29, unsettled $0.14.
- Last successful answers: DeepSeek 19:31; OpenRouter 19:35; Google 15:37; Inworld 15:36; Anthropic 15:34; WaveSpeed 25 Nov 11:24.
- Release run: about $45 of $50 spent by 22:20 (TEHUTI). Cap raised to $80 at 22:21. Worker estimates about $48 used and $32 left at 22:22. The worker estimates $25 to $35 more to publish, roughly $80 total. Estimate only.
- Per job budgets: join step and overseer raised from $4 to $7 (TEHUTI, 22:20). Worker says the join step had hit its $4 cap with 79 passed and 13 failed.
- Cap history: $30 earlier, $50 from 19:19, $80 from 22:21. No Ambi ruling on the raise appears in the messages.
- Lead reported a Console balance of $197.70 at 16:12. Not re-checked.
- Super Juju per film: thinking $0.16 to $0.36 (measured). A 240p test film, whole, $0.33 to $0.42 (TEHUTI 15:20). A full film: about $2.50 with fold, $16 to $20 without (estimated, not measured).
- Door cap: code moves from 5 to 24 (14:01). Proposed limit $200 a month and $4 a film. Needs countersign. Not deployed.

## Broken, blocked or open
- 0.5.0 not published. The release run is going on the $80 cap.
- 27 of 34 resweep faults not fixed (worker, 22:19). Mostly need new features.
- Publish Kit route mismatch (`/api/films/<id>/kit` 501): fallback added at 22:22, not verified.
- Web Post it dimmed with no reason shown: open.
- Pact unreachable: needs `/api/pacts` in `sw.js` and `tap.rs`.
- Cauldron "Nothing cooking" fault: open.
- Route faults: `/api/runs` 501 fixed. Channel 404 on Conjuring and Spell Strip: journey 36 passes by showing the "not here" message. Cause not reported fixed.
- Phone faults 7 to 10: open, not run.
- Serve faults 1, 2, 3, 6 and writing speed (juju-maps): no owner group. The lead must route them (MUNGURA, 19:01).
- Door: deploy not in 0.5.0. Shared lock state missing. Cap change needs countersign.
- Money leak inv-money-11: open todo. Ambi has not ruled.
- Journey 49 deletes channels without `?confirm=DELETE`, so it cannot empty the tap program. Journey 90 sends it.
- Session loss mid-suite: journeys 39, 41, 49 to 54 fail in full order (TEHUTI, 21:05). Not reported fixed.
- Full tap suite not run. Web suite: 79 pass (21:05).
- PRs 31 to 33: checks fail or are skipped. PR 29 cancelled. PR 30 checks red.
- Secret: a credential was pasted in chat (16:06). The lead asked Ambi to delete it; rotation is Ambi's. Ambi's key was saved to the Mac keychain (19:09), value not logged.
- Brand: the two X bio files disagree. Three options were written (13:01); no human has chosen.
- Not proven: any phone on a real device; a fresh Mac install; a Shelf film or copy-title step on the real build.

## Waiting on Ambi
1. Confirm the $80 release cap. Lead's command: `juju-lead cap 80; juju-lead ship`. Worker says it is already running; no confirmation in the messages.
2. Rule on the Blacksite deletion. Its lessons are kept as text. Deleted 20:20 by the worker.
3. Countersign the Door cap change: $200 a month, $4 a film.
4. Rule on money leak inv-money-11.
5. Decide the Cauldron fault: fix it before publish, or ship with it.
6. Judge the rebuilt screens and the rewritten titles before publish; the lead says one still reads awkward.
7. Delete the pasted credential and rotate it.
8. Name the first proof channel and the phone model. Plug in a real phone.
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
- Mac load (1, 5, 15 min): [2, 2, 3]
- The live agent page did not answer, so running agents are unknown

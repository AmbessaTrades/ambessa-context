# Juju now

As of 06:07 EAT, Tue 22 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 06:07 EAT, Tue 22 Dec 2026. Last sheet: 01:46 EAT, Tue 22 Dec. Times in EAT (UTC+3) unless marked.

- Facts now (06:07): paid calls 16,479 (was 15,549). Spend $54.9110 (was $53.6339). Meter: the lead reports $54.91 of $55.00 cap (05:37, MUNGURA).
- DeepSeek 7,658 ok (was 7,359), 102 failed (was 24), last ok 22 Dec 04:15. OpenRouter 6,048 ok (was 5,574), 120 failed (was 49), last ok 22 Dec 03:06. Both now answering again.
- Mac load (1, 5, 15 min): 77, 119, 121 (was 37, 42, 35). Lead and workers report the Mac is overloaded. Ran the cheap models and voice on Google's machine to relieve it (MUNGURA, 05:37).
- Logged attempts: 631 kept (was 629), 77 reverted, 55 inconclusive.
- Agent transcripts written in last 10 minutes: 2 (was 0). Running agents: still unknown; the live agent page did not answer.
- Not changed: pull requests 0 open, 58 merged, 2 closed. Rust 54,500 lines in 11 crates. Skills 60. Rooms drawn 0. Decisions 0. APK files 1. Finish check 1 of 23. Whole-film `juju make` runs on disk: none.
- Corrected: the 01:46 sheet's "audit lanes done" is older; the lead now runs new 1.5.0 lanes (see below).
- Dropped: the 01:46 audit findings are still true in part and kept under "What worked and what failed". The 25 Nov pages are older than 18 hours, but Ambi's refusals in them are kept.

## What worked and what failed

"Reported" means the lead, a worker, MUNGURA or TEHUTI said it. Nothing here is measured by Ambi.

**Worked (reported)**
- Offer page for the 1.5.0 pitch: "The voice you kept" won a cold-reader test, 4 of 20 named the price, 0 trick (MUNGURA, 03:58). Figures judged by a cheap model, not sales.
- Live site sync: row flood fixed; the site now says "already has this"; rows today held at 16,645 (MUNGURA, 04:23, measured in log).
- Finder: advert cards refused, words stop deleting art; Saraha and Nzinga right on a five-name sheet; Nalanda 5 of 6, Imhotep 5 of 6, Timbuktu about 3 of 6 (TEHUTI, 04:38).
- Red film written through the paid writer: 3,553 words, 0.012 USD (TEHUTI, 02:40).
- Film one, "Your Father Can't Speak Until You Open His Mouth": 12 chapters, 5,060 words, checked against the tomb text (MUNGURA, 05:37). Voice run started 05:33.
- Voice test on the Google machine: heard back 109 of 109 words on a three-beat test (MUNGURA, 05:37).
- Covers for seven films, 21 covers. The lead reports 14 of 21 at the bar at 06:09; seven being redone (worker, 06:09).

**Failed or refused (found in the logs)**
- Sync broke by a bad stop command: `pkill -f ... -i` ended 12 agent threads at 02:38. All recovered by 02:49 (MUNGURA). Fixed as a rule in code.
- Live site row limit would have refused sign-ins near 09:00 on the free plan. Slowed the sync from 120 s to 1,800 s (MUNGURA, 03:44). Fixed again 04:23.
- Every RedSeal film failed at stitch on a banned music track (TEHUTI, 02:40). Stubbed in tests only. Not confirmed fixed.
- A cheap seeing model judges pictures; the lead stopped the picture-look work because of it (TEHUTI, 05:23). Not judged by Ambi.
- Story engine: 8 older script tests red after the engine change (TEHUTI, 05:51).
- Museum collector written and tested, not run (TEHUTI, 05:23).
- Ambi's refusals on record (his sense, not softened): 6 Dec a one-minute depiction "very weak"; 8 Dec Juju Lite films "such terrible slop"; 9 Dec the teacup film "the worst video I've ever seen"; 12 Dec pictures did not match the spoken line; "no more image generation" (undated); 25 Nov storyboard pictures "garbage", a script line "What kind of slop is that?". Ambi's 20 Dec decision: no AI-generated thumbnails. No new refusal since 01:46.
- Ambi's 03:10 words (via MUNGURA): offer target changed to 20K a month. Not confirmed by Ambi in facts.

## App engine and films

- Whole-film runs on disk: none. Finish check 1 of 23.
- Run-builder lane (TEHUTI, 05:26): one Make Film door. Start, crash-stop and resume, money guard and pre-spend check built. Tested only with fake writer, voice and renderer. Nothing paid for a real film. Not proven on a real film.
- Story engine: beat planner (story.make_beats) added; a cheap writer planned a 10-scene sheet in 2 tries (TEHUTI, 05:51). Old plan path not removed.
- Picture finder: pictures stay within a film's two worlds when a card names them; Film One may show only those (TEHUTI, 05:50). Vectors for two photo sets still queued. Not measured.
- Pictures: a film's key pictures locked to their sentences; 8 of 8 tests (worker, 06:08).
- Voice: Google's free voice server speaks Film One in Ambi's voice; a likeness of 0.76 against 0.74 measured (MUNGURA, 05:37).
- Crash safety: a crashed film is marked stopped and resumes without rebuying (TEHUTI, 02:40, not verified then).
- Not yet built or unclear: learning by film age, prompt chat rules, RedSeal music pin.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0.
- Live site: answering 200 (MUNGURA, 04:23). Sign-in works (lead, 03:31).
- Offer page: built from first screen to last (worker, 05:49). Three cold-reader pages; the winner is "The voice you kept". Not public, nothing charged.
- Make Film door: one door wired for new video, brew, batch, chat and site orders (TEHUTI, 05:26). Not verified on the final code.
- Cover machine: first cover in 30 s, three in 109 s (worker, 05:49).
- Server faults: sync no longer takes over a channel; work is not lost on restart (TEHUTI, 02:40). Verified only in tests.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- No Mac app build on record.
- Pull request 296 (main head f5d5498e, merged 21 Dec) reads FAILURE and SKIPPED. Every pull request from 236 to 296 reads FAILURE or SKIPPED. Cause not confirmed.
- GitHub runs fail on account payments since 21 Dec (MUNGURA, 03:21). No Actions run starts.
- Branches: feat/cloud-150 pushed (MUNGURA). Build branches t3/juju-lite-150-build, t3/lite-150-finder-build, t3/juju-lite-150-build-kick, and t3/lite-150-implementation exist locally; not pushed, not merged.

## Agents running now

- Count unknown. Live agent page did not answer. 2 transcripts written in last 10 minutes.
- Lead (06:08): sent six new agents for the posting page, the Drive second home, the letter box, the film runner and two attackers. Seven builders running on the offer and renderer work (worker, 06:01). Nine lanes reported running (MUNGURA, 05:37).
- TEHUTI: 4 build lanes (finder, eye, renderer, story, run builder, safety) on the 150 branches.
- Last lead message: 06:08. Nothing from the lead after it.

## Money spent on services

Total $54.9110 over 16,479 calls. Meter: $54.91 of a $55.00 cap (MUNGURA, 05:37).

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT).
- DeepSeek $11.8302 (7,658 ok, 102 failed; last ok 22 Dec 04:15 EAT).
- OpenRouter $12.726 (6,048 ok, 120 failed; last ok 22 Dec 03:06 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.966 (32 failed, none ok). Lead-test $0.00 (3 failed).
- Lead reports a real provider balance of $1.54 (01:36 sheet, not in facts).
- Lane choice: the team moved heavy work to the already-paid Google plan and its free voice server. No capital added (MUNGURA, 05:37). Stripe needs Ambi's own sign-in; not created.
- Estimated: one film of idea cards costs about half a cent.

## Broken, blocked or open

- Checks: every pull request from 236 to 296 reads FAILURE or SKIPPED. Cause not confirmed.
- Mac load 77, 119, 121: the lead says the Mac is crowded by nine lanes. Relief: heavy work moved to Google.
- No whole film on disk. No real one-tap film. No phone run. No app run reported.
- RedSeal: every film failed at stitch on a banned music track (TEHUTI, 02:40). Unresolved.
- Silent passes (01:46): a failed film can show all stages done; a silent voice file passes. Not re-checked.
- Stripe: no account exists on the address named; old 2019 account with a negative balance. Asked Ambi (MUNGURA, 03:58). Open.
- Offer target 20K a month (MUNGURA, 03:21): not confirmed by Ambi.
- Pulled-out Mac backup job com.auh.juju-save has failed since 10 Dec (MUNGURA, 02:49). Open with Ambi.
- Story engine: 8 older script tests red (TEHUTI, 05:51).
- Run builder: server.py still calls the old path for some doors (TEHUTI, 04:51). Learning by age and prompt rules not built.
- Silent failure: with no working model the brain writes a template and marks it done (01:46). Not re-checked.

## Waiting on Ambi

1. Sign in to Stripe himself, or choose PayPal Kenya or Ko-fi (MUNGURA, 03:33 and 03:58). Ko-fi tips page is open; takes no money yet.
2. Confirm the 20K a month offer target (MUNGURA, 03:21). Not decided.
3. Decide on the backup job com.auh.juju-save (MUNGURA, 02:49).
4. Rule on "no more image generation" (undated) against the 20 Dec thumbnail decision and the 1.5.0 picture plan.
5. Confirm the 15 Dec voice order (all seals on abv_v9). Not confirmed in code.
6. Watch and judge Film One once it is voiced and drawn. No judgment yet.

## Counted by code

- Pull requests: 0 open, 58 merged, 2 closed
- Paid calls in the test ledger: 16479, $54.9110 in all {deepseek: 11.8302, openrouter: 12.726, google: 11.7224, inworld: 17.3784, unsettled: 0.966, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7658 ok, 102 refused or failed, last ok 22 Dec 04:15 EAT; openrouter 6048 ok, 120 refused or failed, last ok 22 Dec 03:06 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 2286 ok, 36 refused or failed, last ok 20 Dec 11:05 EAT; unsettled 0 ok, 32 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 54,500 lines in 11 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: none
- Newest film runs: 
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 2
- Logged attempts: 631 kept, 77 reverted, 55 inconclusive
- Mac load (1, 5, 15 min): [77, 119, 121]
- The live agent page did not answer, so running agents are unknown

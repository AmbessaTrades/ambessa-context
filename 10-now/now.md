# Juju now

As of 16:27 EAT, Tue 22 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 16:27 EAT, Tue 22 Dec 2026. Last sheet: 14:25 EAT, same day. Times EAT.

- **Facts (16:27):** paid calls 16,528, spend $54.9726. Unchanged since 14:25. Pull requests: 0 open, 58 merged, 2 closed. Main head still dc32fd1aa (08:17). Finish check 1 of 23. Whole-film runs on disk: none. Rooms drawn: 0. Decisions: 0.
- **Mac load (16:27):** 14, 12, 11 (was 8, 6, 5). Transcripts written in last 10 minutes: 0. The live agent page did not answer. Running agents unknown.
- **Juju Lite 1.5.0:** built and committed on branch v150/juju-lite-150 (15:39, 16:09). Rehearsed going live and back on a copy. Not merged, not live. Ambi's yes needed. Reviews by TEHUTI at 15:40, 16:06 and 16:21 found faults; repairs applied at 16:09 and reported closed at 16:21 for four of them. Four new faults reported at 16:21, repairs not yet written.
- **Ambi (reported, 15:18):** 1.5.0 is a downgrade. Lost chats, Board, List, Sync Vault, Launch Swarm. Agent withdrew its yes. Builder must list every 1.4.3 button and fix page by page after Ambi's yes.
- **Ambi (reported, 14:33):** the cover comes first, then the title answers it.
- **Title maker (MUNGURA, 14:39):** works: claim first, then the film. Four tests green. The 360 scripts have the wrong subjects (reported). Ambi approved the 360 scripts, father script and voice method (TEHUTI, 15:18).
- **Titles (reviewed 16:03 and 16:04):** a title-voice review found faults. Not ready to merge.
- **Covers (MUNGURA, 16:25 and 16:28):** six rounds drawn. Round 5 judged a clear no by Ambi. Round 6 best four chosen. A single art style, flat and one brush line. Pick 1 is the lead's choice. A cheap Gemini model's first six ideas are in, not yet judged.
- **Corrected:** the title-voice review at 16:03 says findings were in an earlier build; the cover review's artist credit is unconfirmed for red 05 and red 23.
- **Dropped:** the 08:36 stop, the 09:38 skills start and the 10:14 order are repeated only where still true.

## What worked and what failed

"Reported" means the lead, a worker, MUNGURA or TEHUTI said it. Ambi has judged nothing new in these sheets except the items below.

**Worked (reported)**
- Title maker: claim first, then the film (MUNGURA, 14:39). Four tests green.
- Engine that deals 370 cover ideas with no repeat idea on the same body (MUNGURA, 16:09 and 16:12). Passes on 370 (reported).
- Juju Lite 1.5.0 faster: first data 0.03 s, down from about 6 s. App opens in under 2 seconds instead of 9 on a test copy (TEHUTI, 15:39).
- Restore and views faults from the 16:06 review closed (TEHUTI, 16:21, re-checked on head a41ee5ec4).
- Title-voice checks: fallback drop and double-escape fault closed; two flat-sentence refusals closed (worker, 16:04).

**Failed or refused**
- Ambi's refusals on record (his sense, not softened): 6 Dec a one-minute depiction "very weak"; 8 Dec Juju Lite films "such terrible slop"; 9 Dec the teacup film "the worst video I've ever seen"; 12 Dec pictures did not match the spoken line; "no more image generation" (undated); 20 Dec no AI-generated thumbnails; 22 Dec last night's covers "ugly" and the screens "stupid artefact stuff and goofy".
- 22 Dec 15:18, Ambi: Juju Lite 1.5.0 is a downgrade.
- Round 5 of covers: judged a clear no (MUNGURA, 16:25).
- Title maker lost to Ambi's own titles in a test on his 8 best covers (TEHUTI, 15:18).
- Title voice: orders to die still pass in some forms (worker, 16:04). Unescaped quotes cut a title and pass it as clean (worker, 16:04).
- Covers for orange and yellow still use Library of Tehuti's subjects, including sex and past-life subjects (worker, 16:03).
- Juju Lite 1.5.0 review at a41ee5ec4: four new faults open (upload retry aborts on 500 and up; a folder left in trash; a vault film with no paper; a revenue-only report labelled as views) (TEHUTI, 16:21).
- Juju Lite 1.5.0 at 14:23: 8 test failures not in baseline; cause unchecked. Later test run at 16:09: 2017 passed; one real new red under investigation.

## App engine and films

- Whole-film runs on disk: none. Finish check 1 of 23.
- Film One: voice done (reported). 106 pictures fetched (TEHUTI, 08:38). Drawing not started on record.
- Make Film: beat planner wired. Live run not proven.
- Title maker: claim first, then the film; wired into the Ideas page not yet (MUNGURA, 14:39).
- Title voice: 18 tests pass (worker, 16:03). Several faults open (see Failed).
- Covers: six rounds drawn. Round 6 engine test with a cheap model is still drawing; not judged.
- Funnel and 1 to 2 hour Complete Guide films (300 to 370 wanted): plan written (MUNGURA, 10:14). Not built.
- Bar title set by Ambi at 10:14: "Humans Who Became Gods: The ENTIRE Process & Story".

## Web app and rooms

- Facts count 0 rooms drawn and 0 decisions. Juju Lite 1.5.0 has redrawn Today/Chat, Films and Ideas on a branch. Not in the live app.
- Views page labels gains as "Views so far, your newest N films": fixed (reported, 16:09, 16:21).
- Ideas cover switches still sit on cards (TEHUTI, 14:23). Not reported fixed.
- Make Film, covers, offer and the app are not public.
- Ambi wants the 1.4.3 buttons kept; builder must list every button and fix page by page (15:18).

## Mac app and APK

- Juju Lite 1.5.0: built, committed on v150/juju-lite-150, not merged, not live. Restart needs Ambi's yes, and only when no film is rendering.
- APK: 1 built. No run on a phone. Not tested.
- No Mac app build on record.
- Checks: every pull request from 236 to 296 reads FAILURE or SKIPPED. Cause not confirmed.
- GitHub runs fail on account payments since 21 Dec (MUNGURA, 03:21). No Actions run starts.
- Backup: all code saved to private GitHub (TEHUTI, 15:18). Pushes of unpushed branches started at 14:23; result not confirmed in transcript.
- Script `juju-save.py` pushed secret-looking keys in review; repair applied; dry run result not shown (TEHUTI, 16:09).

## Agents running now

- Count unknown. 0 transcripts written in the last 10 minutes at 16:27.
- Reader teams: stopped at 11:54, not resumed.
- Covers chat: open with Ambi. Round 1 and his choice of number still unanswered.
- 1.5.0 builder: fixing review faults; two reviewers pending before merge (TEHUTI, 16:09). The four faults at 16:21 are open.
- Title voice reviewer: reports at 16:03 and 16:04. Not known to be fixed.
- Cheap-model cover test: drawing six ideas; result not in.
- Antigravity and Hermes skills /overlord and /swarm added to Claude Code (MUNGURA, 09:38). Not verified by any run.

## Money spent on services

Total $54.9726 over 16,528 calls. Unchanged since 14:25.

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT).
- DeepSeek $11.8918 (7,698 ok, 111 failed; last ok 22 Dec 07:39 EAT).
- OpenRouter $12.726 (6,048 ok, 120 failed; last ok 22 Dec 03:06 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.966 (32 failed, none ok). Lead-test $0.00 (3 failed).
- Shared money meter refused a call at 08:30: 54.97 of 55 USD used. Stops the cheap writer for every lane. Not reported fixed.
- Lead reports a real provider balance of $1.54 (not in facts).
- Stripe needs Ambi's own sign-in; not created.

## Broken, blocked or open

- Juju Lite 1.5.0: not merged; 4 review faults open (16:21); 1.4.3 buttons not all listed yet.
- No whole film on disk. No real one-tap film. No phone run. No live Make Film run.
- Shared money meter at the 55 USD cap: cheap writer stopped for all lanes.
- Title voice: orders to die pass in several forms; unescaped quotes cut titles silently.
- Covers for orange and yellow use the wrong subject set.
- Renderer: speed not proven; 4 tests fail; branch not pushed.
- 33 older script tests red.
- Pull request checks failing across 236 to 296; GitHub payments blocking runs.
- Backup job failed since 10 Dec. Open with Ambi.
- Silent failure: with no working model the brain writes a template and marks it done (01:46). Not re-checked.
- Licence: the Yellow film's upload pack says 15 of 120 pictures come from a national library with commercial-use conditions. Not cleared. The Orange cover's hourglass credit line is missing.
- Rule conflict: "no more image generation" against the 20 Dec thumbnail decision and the 1.5.0 picture plan.

## Waiting on Ambi

1. Yes or no: merge and go live Juju Lite 1.5.0, only when no film is rendering. Also: list of 1.4.3 buttons to keep (15:18).
2. Cover round 1 and round 2 look: yes or no on the flat black body with blue line; his choice of number (16:25).
3. Yes or no on the Orange and Yellow covers. Yellow is not posted. Orange is not approved. Red was still being made.
4. Choose one price idea (worker, 08:12). No page is built until he says yes.
5. Confirm the 20K a month offer target and the 20 to 30 dollar monthly target with DeepSeek V4.1 Flash as runner. Not decided.
6. Record or confirm the voice choice. The Drama 3 test on his A100 is not reported done.
7. Rule on "no more image generation" against the thumbnail decision and the 1.5.0 pictures plan.
8. Two viewer-safety items from the audience lane (08:01). Not answered.
9. Decide on the backup job.
10. Watch and judge Film One once drawn.
11. Stripe sign-in.
12. Bar title set by Ambi: confirm the build follows it.

## Counted by code

- Pull requests: 0 open, 58 merged, 2 closed
- Paid calls in the test ledger: 16528, $54.9726 in all {deepseek: 11.8918, openrouter: 12.726, google: 11.7224, inworld: 17.3784, unsettled: 0.966, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7698 ok, 111 refused or failed, last ok 22 Dec 07:39 EAT; openrouter 6048 ok, 120 refused or failed, last ok 22 Dec 03:06 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 2286 ok, 36 refused or failed, last ok 20 Dec 11:05 EAT; unsettled 0 ok, 32 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 54,500 lines in 11 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: none
- Newest film runs: 
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 641 kept, 81 reverted, 55 inconclusive
- Mac load (1, 5, 15 min): [14, 12, 11]
- The live agent page did not answer, so running agents are unknown

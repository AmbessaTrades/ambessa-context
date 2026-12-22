# Every sheet, newest first

The last 84 two-hour sheets. Older ones are in the git history of this file.

---

# Sheet of 16:27 EAT, Tue 22 Dec 2026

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

# Sheet of 14:25 EAT, Tue 22 Dec 2026

## Changed since the last sheet

As of 14:25 EAT, Tue 22 Dec 2026. Last sheet: 10:14 EAT, same day. Times EAT.

- **Facts (14:25):** paid calls 16,528, spend $54.9726. Unchanged. Pull requests: 0 open, 58 merged, 2 closed. Main head still dc32fd1aa (08:17). Logged attempts unchanged. Rust, skills, APK and finish check unchanged. Finish check 1 of 23.
- **Transcripts written in last 10 minutes:** 0 (was 18). Mac load 8, 6, 5 (was 5, 5, 6). The live agent page did not answer. Running agents unknown.
- **Juju Lite 1.5.0:** built in a worktree (14:23). Version now set from one source. Three rooms (Today/Chat, Films, Ideas) redrawn on a separate look branch, checked on a private copy. Merge into main not finished. Not live.
- **Reader teams:** stopped at about 11:54 when the T3 server restarted. Night verdict written. Not resumed.
- **Ambi:** said "go ahead" after the 10:14 order (reported by MUNGURA).
- **Corrected (worker, 10:49):** DeepSeek has made nothing yet; a helper only read the code. Its price in the app is about 15 cents per million words read and 60 written, not 3. One film's thinking is estimated at 17 to 39 cents. The "DeepSeek as runner" plan is still open.
- **Ambi's direction (reported by the worker, 11:17):** helpers were too slow. All stopped. New rule: at most three helpers; only work that changes the app for all films; no personal details in briefs.
- **Covers:** cover chat open with Ambi. Round 1 waits for his number and change (11:47).
- **Titles:** a title maker is built. A title voice module runs on 12 of 360 films (11:54). Test runs again after an internet outage (14:25). Nothing shown to Ambi.
- **Four researchers** started 10:53 (worker). No result reported.
- **Claude Code:** auto-compact raised to about 800K for Ambi's chats (worker, 10:06). Not watched compacting.
- **Dropped:** nothing from the last sheet older than 18 hours is repeated here unless still true or set by Ambi.

## What worked and what failed

"Reported" means the lead, a worker, MUNGURA or TEHUTI said it. Ambi has judged nothing new in these sheets except the items below.

**Worked (reported)**
- Film One voice: spoken and checked for 0 US$, 208 lines, 33 min 25 s (MUNGURA, 07:13). Measured only by its makers.
- Film One title: 7 of 10 in a model's feed test, chance 3 of 10 (Judged by its maker).
- Casting by world: "egypt" means ancient Egypt, 18,854 to 13,485 pictures (TEHUTI, 06:55).
- Audience lane closed (TEHUTI, 08:01): 20 of 20 checks pass.
- Version now set from one source; one-source test added (TEHUTI, 14:23). Not verified live.

**Failed or refused**
- Juju Lite 1.5.0: 8 test failures not in the baseline, causes not checked. Session ended on an API DNS error (14:23).
- Make Film with an idea card writes a beat film on stand-ins only. Live run not proven (TEHUTI, 06:55).
- Renderer: no measured speed gain; 4 tests fail (TEHUTI, 07:21).
- Ambi's refusals on record (his sense, not softened): 6 Dec a one-minute depiction "very weak"; 8 Dec Juju Lite films "such terrible slop"; 9 Dec the teacup film "the worst video I've ever seen"; 12 Dec pictures did not match the spoken line; "no more image generation" (undated); 20 Dec: no AI-generated thumbnails; 22 Dec last night's covers "ugly" and the screens "stupid artefact stuff and goofy".
- Last night's rejected cover look was deleted from the branch (TEHUTI, 08:36).

## App engine and films

- Whole-film runs on disk: none. Finish check 1 of 23.
- Film One: voice done (reported). 106 pictures fetched (TEHUTI, 08:38). Drawing not started on record.
- Make Film: beat planner wired. Live app run not proven.
- Picture casting: a card names its worlds; only those shelves are offered. Thin cast for several sentences (empty chair, old man's hands, silent grown son).
- Picture taste fix built (TEHUTI, 08:38): the harvester searched "buddhist mudra" and "Japanese painted door". Not verified after the fix.
- Renderer: branch not pushed. Lead must confirm the binary.
- Honesty gate: pictures that look alike are refused at 0.45. Countersign needed.
- Funnel and 1 to 2 hour Complete Guide films (300 to 370 wanted): plan written (MUNGURA, 10:14). Not built.
- Bar title set by Ambi at 10:14: "Humans Who Became Gods: The ENTIRE Process & Story".

## Web app and rooms

- Facts count 0 rooms drawn and 0 decisions. The lead's 14:23 log says three rooms were redrawn on a separate branch. Not in the live app.
- Offer page and night page walked on the Mac (MUNGURA, 06:13, 07:13). Auto mode on the night page has 3 faults, open.
- Front page and sharing script changed at 08:05. Dead pointers mended at 08:08 and 08:17 on main.
- Make Film, covers, offer and the app are not public. Server faults fixed earlier are verified only in tests.
- Ideas cover switches still sit on cards (14:23).

## Mac app and APK

- Juju Lite 1.5.0: not merged, not live. Restart needs Ambi's yes, and only when no film is rendering.
- APK: 1 built. No run on a phone. Not tested.
- No Mac app build on record.
- Checks: every pull request from 236 to 296 reads FAILURE or SKIPPED. Cause not confirmed.
- GitHub runs fail on account payments since 21 Dec (MUNGURA, 03:21). No Actions run starts.
- Several branches not pushed or merged. Pushes to private save names were started at 14:23; result not confirmed.
- Version bump committed on the 1.5.0 worktree; merge into main started at 08:43, not confirmed.

## Agents running now

- Count unknown. 0 transcripts written in the last 10 minutes at 14:25.
- Reader teams: stopped at 11:54, not resumed.
- Covers chat: open, round 1 waiting for Ambi (worker, 11:47).
- 1.5.0 builder: fixing five faults (11:53). The session ended at 14:23. State not verified after that.
- Title maker: running on 12 of 360 films; test restarted at 14:25.
- Four researchers started 10:53: no result.
- Antigravity and Hermes skills /overlord and /swarm added to Claude Code (MUNGURA, 09:38). Not verified by any run.

## Money spent on services

Total $54.9726 over 16,528 calls. Unchanged since 10:14.

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT).
- DeepSeek $11.8918 (7,698 ok, 111 failed; last ok 22 Dec 07:39 EAT).
- OpenRouter $12.726 (6,048 ok, 120 failed; last ok 22 Dec 03:06 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.966 (32 failed, none ok). Lead-test $0.00 (3 failed).
- Film One voice: 0 US$ (MUNGURA, 07:13).
- Shared money meter refused a call at 08:30: 54.97 of 55 USD used. Stops the cheap writer for every lane. Not reported fixed.
- Lead reports a real provider balance of $1.54 (not in facts).
- Stripe needs Ambi's own sign-in; not created.

## Broken, blocked or open

- Juju Lite 1.5.0: merge not done; 8 test failures unchecked.
- No whole film on disk. No real one-tap film. No phone run. No live Make Film run.
- Shared money meter at the 55 USD cap: cheap writer stopped for all lanes.
- Renderer: speed not proven; 4 tests fail; branch not pushed.
- 33 older script tests red.
- Honesty gate: countersign needed; head-cut check not run on 19 tall pictures.
- Pull request checks failing across 236 to 296; GitHub payments blocking runs.
- Backup job failed since 10 Dec. Open with Ambi.
- Silent failure: with no working model the brain writes a template and marks it done (01:46). Not re-checked.
- RedSeal: every film failed at stitch on a banned music track (02:40). Not confirmed fixed.
- Licence: the Yellow film's upload pack says 15 of 120 pictures come from a national library with commercial-use conditions. Not cleared. The Orange cover's hourglass credit line is missing ("Hourglass: Wellcome Collection, CC BY 4.0, coloured").
- Rule conflict: "no more image generation" against the 20 Dec thumbnail decision and the 1.5.0 picture plan.

## Waiting on Ambi

1. Yes or no: restart Juju Lite once 1.5.0 merges, only when no film is rendering (worker, 10:49 and 11:53).
2. Cover round 1: say a number and what to change in the cover chat (11:47).
3. Yes or no on the Orange and Yellow covers (worker, 08:36). Yellow is not posted. Orange is not approved. Red was still being made.
4. Choose one price idea (worker, 08:12). No page is built until he says yes.
5. Confirm the 20K a month offer target (MUNGURA, 03:21) and the 20 to 30 dollar monthly target with DeepSeek V4.1 Flash as runner (MUNGURA, 09:38, 10:14). Not decided.
6. Record or confirm the voice choice. The worker says Drama 3 is the only voice. The Drama 3 test on Ambi's A100 (08:43) is not reported done.
7. Rule on "no more image generation" against the thumbnail decision and the 1.5.0 pictures plan.
8. Two viewer-safety items from the audience lane (08:01): replies that need a person, and one plain warning sentence. Not answered.
9. Studio members download: not checked whether it opens.
10. Decide on the backup job.
11. Watch and judge Film One once drawn. No judgment yet.
12. Direction on packaging before anything restarts (08:36).
13. Stripe sign-in.
14. The bar title is set by Ambi. Confirm the build follows it.
15. The short answer owed after the 08:43 stop: not confirmed sent.


# Sheet of 10:14 EAT, Tue 22 Dec 2026

## Changed since the last sheet

As of 10:14 EAT, Tue 22 Dec 2026. Last sheet: 08:12 EAT, Tue 22 Dec. Times EAT (UTC+3) unless marked.

- Facts now (10:14): paid calls 16,528, spend $54.9726. Unchanged since 08:12. DeepSeek 7,698 ok, 111 failed, last ok 22 Dec 07:39. Other services unchanged.
- Mac load (1, 5, 15 min): 5, 5, 6 (was 27, 27, 34).
- Logged attempts: 641 kept, 81 reverted, 55 inconclusive. Unchanged.
- Agent transcripts written in last 10 minutes: 18 (was 16). Running agents: still unknown; the live agent page did not answer.
- Pull requests: 0 open, 58 merged, 2 closed. Unchanged. Head on main now dc32fd1aa (08:17, "the voice has to match his LOT AUD tracks") and 9e58ed344 (08:17). Both after the last sheet.
- Not changed: Rust 54,500 lines in 11 crates. Skills 60 (the lead's note of 09:38 says more were added, not in facts). Rooms drawn 0. Decisions 0. APK files 1. Finish check 1 of 23. Whole-film `juju make` runs on disk: none.
- Corrected: the 08:12 "Waiting on Ambi" item 4 (price idea) and item 6 (20K target) are still open.
- New in messages: all lanes stopped at Ambi's order (08:35 to 08:37), one chat kept (MUNGURA 08:43). Packaging cover maker saved on a branch, not run (TEHUTI 08:36). Ambi ordered an audit only at 08:59, then at 09:22 said start, with DeepSeek V4.1 Flash as the runner (MUNGURA 09:38). Ambi set the bar title "Humans Who Became Gods: The ENTIRE Process & Story" (MUNGURA 10:14). Reader teams were still running at about 10:20; not verified.
- Dropped: the 08:12 "Film One pictures 66 of 106" and the worker's 08:25 "317 pictures" are older than the current stop and are not repeated here.

## What worked and what failed

"Reported" means the lead, a worker, MUNGURA or TEHUTI said it. Ambi has judged nothing new since 08:12 except his stop orders and the bar title.

**Worked (reported)**
- Film One voice: spoken and checked on the Google machine for 0 US$, 208 lines, 33 min 25 s, "both ears clean" (MUNGURA, 07:13). Measured only by its makers.
- Film One title "They Left the Son Standing Outside His Father's Tomb": 7 of 10 in a model's feed test, chance 3 of 10 (MUNGURA, 07:13, Judged).
- Casting by world: "egypt" means ancient Egypt, 18,854 to 13,485 pictures. Woodson and Lyon read onto the shelf. A museum shelf of 1,248 people photographs (TEHUTI, 06:52, 06:55).
- Audience lane closed (TEHUTI, 08:01): 39 viewer comments asking to buy, join, be taught or meet. 20 of 20 tests pass.
- Age rule for viewers under 18 widened: it catches 25 comments where the old rule caught 14, none lost (TEHUTI, 08:01).
- Juju Lite harness: Days, paper and house covers rebuilt; a press script hit 172 buttons and flagged 8, all fixed or explained (TEHUTI, 08:37). Not countersigned.
- Renderer: 1024 default frames identical to the old binary (measured). No measured speed gain (TEHUTI, 07:21, 07:42).
- Cover maker in the 1.4.3 look: 16 of 16 tests at aa1735ea9; two figures cut and looked at enlarged. Trial covers only (TEHUTI, 08:36).
- Read all 377 playlist covers; a title recount corrected the Greek myth claim: that film was a one-time hit (MUNGURA, 10:14).

**Failed or refused (found in the logs)**
- Make Film with an idea card writes a beat film on stand-ins only. A live app run is not proven (TEHUTI, 06:55).
- Listener pass on the thief sheet tried and reverted: 1.67 to 1.17 stops per reading, no gain (TEHUTI, 06:54).
- Renderer: 4 tests fail; one is a 1-second timing limit (TEHUTI, 07:21).
- 33 older script tests red; none from the latest unit (TEHUTI, 06:54).
- Cover branch: 2 tests fail at aa1735ea9, the same two as before (TEHUTI, 08:36).
- Ambi's refusals on record (his sense, not softened): 6 Dec a one-minute depiction "very weak"; 8 Dec Juju Lite films "such terrible slop"; 9 Dec the teacup film "the worst video I've ever seen"; 12 Dec pictures did not match the spoken line; "no more image generation" (undated); 20 Dec: no AI-generated thumbnails. 22 Dec: last night's covers "ugly" and the screens "stupid artefact stuff and goofy" (reported by TEHUTI and MUNGURA). Last night's rejected cover look was deleted from the branch.
- Drama 3 voice: 24-hour training ran on Fish S2, not Drama 3. Worker says this is corrected: Drama 3 only (07:58, 08:02). Drama 3 test running on Ambi's A100 at 08:43 (MUNGURA), not reported done.

## App engine and films

- Whole-film runs on disk: none. Finish check 1 of 23.
- Film One: voice done (reported). Pictures: 106 fetched for Film One (TEHUTI, 08:38, the agent's log). Drawing not started on record.
- Make Film door: beat planner wired; live app run not proven.
- Picture casting: a card names its worlds; only those shelves are offered. Thin cast: no true picture for several sentences (empty chair, old man's hands, silent grown son).
- Picture taste fix built on the lite branch (TEHUTI, 08:38): the harvester searched "buddhist mudra" and "Japanese painted door". Not verified after the fix.
- Renderer: branch t3/juju-renderer-build-150, not pushed. Lead must confirm the binary.
- Honesty gate: pictures that look alike are refused at 0.45. Countersign needed.
- Funnel and 1 to 2 hour Complete Guide films: plan written in runs/juju_150 (MUNGURA, 10:14). Not built.
- Not yet built or unclear: learning by film age; prompt chat rules; RedSeal music pin.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0.
- Offer page "Don't play it yet" stands on the Mac from first screen to last; walked on 23 screens with 0 page faults (MUNGURA, 06:13). Not public, nothing charged.
- Night page: walks loud, quiet and friend with 0 faults; auto mode has 3 faults, open (MUNGURA, 07:13).
- Front page and sharing script changed at 08:05 with a check for pointers to deleted pieces (worker). Two dead pointers mended at 08:08 and 08:17 on main.
- Make Film, covers, offer and the app are not public. Server faults fixed earlier are verified only in tests.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- No Mac app build on record.
- Checks: every pull request from 236 to 296 reads FAILURE or SKIPPED. Cause not confirmed.
- GitHub runs fail on account payments since 21 Dec (MUNGURA, 03:21). No Actions run starts.
- Git: a stale lock on main blocked commits from 01:19; the worker moved it aside, not deleted, at 08:08.
- Branches not pushed or merged: t3/juju-lite-150-build (head 9779e51f6); t3/juju-150-honesty-build; t3/juju-renderer-build-150 (f1e81b4a7); t3/lite-150-implementation; t3/juju-150-audience (bf4522e3c); feat/crew-150 (3442847b4); feat/packaging-150 (aa1735ea9 tested, 8201298ea half written); feat/lite-150 (e4ef83d15); feat/harness-150 (131f9c93b). Version 1.5.0 bump committed on juju-150 worktree; merge into main started, not confirmed (MUNGURA, 08:43).

## Agents running now

- Count unknown. Live agent page did not answer. 18 transcripts written in last 10 minutes.
- All lanes stopped at Ambi's order, 08:35 to 08:37 (MUNGURA, TEHUTI). Worker and TEHUTI confirm no helpers left.
- MUNGURA (09:38, 10:14): three reader teams of Sonnet 5.6 running in one chat (covers and taste; the 360 scripts; what Juju needs to run alone). Files to land in runs/audit_150/day2/. Not verified when the session paused at about 10:20.
- Antigravity and Hermes skills: /overlord and /swarm added to Claude Code (MUNGURA, 09:38). Not verified by any run.

## Money spent on services

Total $54.9726 over 16,528 calls. Unchanged since 08:12.

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT).
- DeepSeek $11.8918 (7,698 ok, 111 failed; last ok 22 Dec 07:39 EAT).
- OpenRouter $12.726 (6,048 ok, 120 failed; last ok 22 Dec 03:06 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.966 (32 failed, none ok). Lead-test $0.00 (3 failed).
- Film One voice: 0 US$ on the Google machine (MUNGURA, 07:13).
- Shared money meter refused a call at 08:30: 54.97 of 55 USD used (worker). Stops the cheap writer for every lane. Not reported as fixed.
- Lead reports a real provider balance of $1.54 (01:36 sheet, not in facts).
- Stripe needs Ambi's own sign-in; not created.

## Broken, blocked or open

- Checks: every pull request from 236 to 296 reads FAILURE or SKIPPED. Cause not confirmed.
- No whole film on disk. No real one-tap film. No phone run. No live app run of Make Film.
- Shared money meter at 55 USD cap: cheap writer stopped for all lanes (worker, 08:30).
- Renderer speed not proven. 4 renderer tests fail.
- 33 older script tests red.
- Honesty gate: countersign needed; head-cut check not run on 19 tall pictures.
- Auto night-page mode: 3 faults (MUNGURA, 07:13).
- Stripe: no account on the named address; old 2019 account with a negative balance. Open.
- Pulled-out Mac backup job com.auh.juju-save failed since 10 Dec. Open with Ambi.
- Silent failure: with no working model the brain writes a template and marks it done (01:46). Not re-checked.
- RedSeal: every film failed at stitch on a banned music track (TEHUTI, 02:40). Not confirmed fixed.
- Packaging branch head 8201298ea half written and never run; tested commit aa1735ea9.
- Packaging cover trial covers: none meant for posting. Orange and Yellow covers wait for Ambi's yes; Red was still being made when stopped.
- Licence: the Yellow film's upload pack says 15 of 120 pictures come from the French national library, with commercial-use conditions. Not cleared (worker, 08:36). The Orange cover's hourglass credit line is missing from the description.

## Waiting on Ambi

1. Answer the 13-year-old who asked for help under the 7 Stages film, in public, pointing to a parent, school nurse or doctor (TEHUTI, 08:01). Then the 10 people in danger. Nobody has answered this child in a year.
2. Say yes or no to one plain warning sentence for kundalini films (TEHUTI, 08:01).
3. Try Studio > Earn > Memberships > Download for lost members; not checked whether it opens.
4. Choose one price idea (worker, 08:12). No page is built until he says yes.
5. Record or confirm the voice choice: the worker says Drama 3 is the only voice. Not confirmed by Ambi.
6. Confirm the 20K a month offer target (MUNGURA, 03:21). Not decided.
7. Decide on the backup job com.auh.juju-save.
8. Rule on "no more image generation" (undated) against the 20 Dec thumbnail decision and the 1.5.0 picture plan.
9. Watch and judge Film One once drawn. No judgment yet.
10. Yes or no on the Orange and Yellow covers (worker, 08:36). The Yellow cover is not posted; the Orange cover is not approved.
11. Direction on packaging before anything restarts (TEHUTI, 08:36).
12. The short answer owed to Ambi after the 08:43 stop (MUNGURA): not yet sent.
13. Approve the bar title "Humans Who Became Gods: The ENTIRE Process & Story" (set by Ambi, 10:14; the lead's build is not started).
14. Confirm the DeepSeek V4.1 Flash runner and the 20 to 30 dollar monthly target (MUNGURA, 09:38, 10:14). Not verified.



# Sheet of 08:12 EAT, Tue 22 Dec 2026

## Changed since the last sheet

As of 08:12 EAT, Tue 22 Dec 2026. Last sheet: 06:07 EAT, Tue 22 Dec. Times EAT (UTC+3) unless marked.

- Facts now (08:12): paid calls 16,528 (was 16,479). Spend $54.9726 (was $54.9110). DeepSeek 7,698 ok (was 7,658), 111 failed (was 102), last ok 22 Dec 07:39. Other services unchanged.
- Mac load (1, 5, 15 min): 27, 27, 34 (was 77, 119, 121). The lead's own gauge of 149 waiting programs at 06:48 is older and not in facts.
- Logged attempts: 641 kept (was 631), 81 reverted (was 77), 55 inconclusive.
- Agent transcripts written in last 10 minutes: 16 (was 2). Running agents: still unknown; the live agent page did not answer.
- Pull requests: 0 open, 58 merged, 2 closed. Unchanged. Head 099fa801b (08:08, "give every agent what Ambi said", skip ci) is on main.
- Not changed: Rust 54,500 lines in 11 crates. Skills 60. Rooms drawn 0. Decisions 0. APK files 1. Finish check 1 of 23. Whole-film `juju make` runs on disk: none.
- New in messages: the audience lane closed at 08:01 (TEHUTI). The worker reports 08:02 a 13-year-old asking for help under the 7 Stages film, unanswered for a year.
- Dropped: the 06:07 "Waiting on Ambi" items about the 20K target and the undated "no more image generation" rule are still open and kept below.

## What worked and what failed

"Reported" means the lead, a worker, MUNGURA or TEHUTI said it. Ambi has judged nothing new since the last sheet.

**Worked (reported)**
- Film One voice: spoken and checked on the Google machine for 0 US$, 208 lines, 33 min 25 s, "both ears clean" (MUNGURA, 07:13). Measured only by its makers.
- Film One title "They Left the Son Standing Outside His Father's Tomb": 7 of 10 picked in a model's feed test, chance 3 of 10 (MUNGURA, 07:13, Judged).
- Covers: 48 new covers, a colour rule per channel (MUNGURA, 06:13). Lead reports 14 of 21 at the bar (06:09). Three cover chats restarted on 14 Dec covers (worker, 08:03).
- Honesty build: chapter 2 passes the picture gate with 0 failures; freeze, flash and black frames block approval (TEHUTI, 06:14–06:15). Not countersigned. Head-cut check ran on 0 of 19 tall pictures.
- Casting by world: "egypt" means ancient Egypt, 18,854 to 13,485 pictures. Woodson and Lyon read onto the shelf. A museum shelf of 1,248 people photographs (TEHUTI, 06:52, 06:55; proof sheets looked at by TEHUTI).
- Renderer: 1024 default frames identical to the old binary (measured). No measured speed gain (TEHUTI, 07:21, 07:42).
- Audience lane closed (TEHUTI, 08:01): 39 viewer comments asking to buy, join, be taught or meet. 20 of 20 tests pass; quotes checked against saved comments.
- Age rule for viewers under 18 widened: it catches 25 comments where the old rule caught 14, none lost (TEHUTI, 08:01).

**Failed or refused (found in the logs)**
- Make Film with an idea card writes a beat film on stand-ins only. A live app run is not proven (TEHUTI, 06:55).
- Listener pass on the thief sheet tried and reverted: 1.67 to 1.17 stops per reading, no gain (TEHUTI, 06:40, 06:54).
- Renderer: 4 unit tests fail; one is a 1-second timing limit (TEHUTI, 07:21). The speed gain is not proven.
- 33 older script tests red; none from the latest unit (TEHUTI, 06:54).
- Drama 3 voice: 24-hour training ran on Fish S2, not Drama 3, and used skipped LOT audio. Worker says this is corrected: Drama 3 only, S2 out (07:58, 08:02).
- Ambi's refusals on record (his sense, not softened): 6 Dec a one-minute depiction "very weak"; 8 Dec Juju Lite films "such terrible slop"; 9 Dec the teacup film "the worst video I've ever seen"; 12 Dec pictures did not match the spoken line; "no more image generation" (undated); 25 Nov storyboard pictures "garbage", a script line "What kind of slop is that?". Ambi's 20 Dec decision: no AI-generated thumbnails. No new refusal since 06:07.

## App engine and films

- Whole-film runs on disk: none. Finish check 1 of 23.
- Film One: voice done (reported). Pictures: 66 of 106 in at 08:12 (worker). Pictures were stopped and restarted; drawing waits on pictures.
- Make Film door: story beat planner wired; a cheap writer planned a 10-scene sheet in 2 tries (TEHUTI, 05:51). Live app run not proven.
- Picture casting: a card names its worlds; only those shelves are offered. Lead merged at 8c90c4db5 (TEHUTI, 06:55). Thin cast: no true picture for several sentences (empty chair, old man's hands, silent grown son).
- Renderer: camera path, dark wall, place labels built on branch t3/juju-renderer-build-150, not pushed (TEHUTI, 07:21). Lead must confirm the binary.
- Honesty gate: pictures that look alike are refused at 0.45 (judgement, would refuse 4 of 11 films). Countersign needed.
- Not yet built or unclear: learning by film age; prompt chat rules; RedSeal music pin.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0.
- Offer page "Don't play it yet" stands on the Mac from first screen to last; walked on 23 screens with 0 page faults (MUNGURA, 06:13). Not public, nothing charged.
- Night page ("longest night", 337 windows): walks loud, quiet and friend with 0 faults; auto mode has 3 faults, open (MUNGURA, 07:13).
- App: all rooms use the cover look; a press script pressed 172 desktop buttons and flagged 8, six being checked (worker, 08:06–08:07). The front page and sharing script changed at 08:05 with a check for pointers to deleted pieces (worker).
- Make Film, covers, offer and the app are not public. Server faults fixed earlier are verified only in tests.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- No Mac app build on record.
- Checks: every pull request from 236 to 296 reads FAILURE or SKIPPED. Cause not confirmed.
- GitHub runs fail on account payments since 21 Dec (MUNGURA, 03:21). No Actions run starts.
- Git: a stale lock on main blocked commits from 01:19; the worker moved it aside, not deleted, at 08:08.
- Branches not pushed or merged: t3/juju-lite-150-build (head 9779e51f6); t3/juju-150-honesty-build (47de17f3a); t3/juju-renderer-build-150 (f1e81b4a7); t3/lite-150-implementation; t3/juju-150-audience (bf4522e3c); feat/crew-150 (3442847b4).

## Agents running now

- Count unknown. Live agent page did not answer. 16 transcripts written in last 10 minutes.
- Worker (08:12): fleet of 20 ideas, three rounds of attacks; five fresh agents attacking one new idea. Merge of all branches to main as 1.5.0 due by 08:25.
- Lead: last messages 06:08 (six agents sent). Nothing from the lead after it.
- TEHUTI: audience lane closed at 08:01. No later lane reported.

## Money spent on services

Total $54.9726 over 16,528 calls.

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT).
- DeepSeek $11.8918 (7,698 ok, 111 failed; last ok 22 Dec 07:39 EAT).
- OpenRouter $12.726 (6,048 ok, 120 failed; last ok 22 Dec 03:06 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.966 (32 failed, none ok). Lead-test $0.00 (3 failed).
- Film One voice: 0 US$ on the Google machine (MUNGURA, 07:13).
- Lead reports a real provider balance of $1.54 (01:36 sheet, not in facts).
- Stripe needs Ambi's own sign-in; not created.

## Broken, blocked or open

- Checks: every pull request from 236 to 296 reads FAILURE or SKIPPED. Cause not confirmed.
- No whole film on disk. No real one-tap film. No phone run. No live app run of Make Film.
- Renderer speed not proven. 4 renderer tests fail.
- 33 older script tests red.
- Honesty gate: countersign needed; head-cut check not run on 19 tall pictures.
- Auto night-page mode: 3 faults (MUNGURA, 07:13).
- Stripe: no account on the named address; old 2019 account with a negative balance. Open.
- Offer target 20K a month (MUNGURA, 03:21, 06:13): not confirmed by Ambi.
- Pulled-out Mac backup job com.auh.juju-save failed since 10 Dec. Open with Ambi.
- Silent failure: with no working model the brain writes a template and marks it done (01:46). Not re-checked.
- RedSeal: every film failed at stitch on a banned music track (TEHUTI, 02:40). Not confirmed fixed.

## Waiting on Ambi

1. Answer the 13-year-old who asked for help under the 7 Stages film, in public, pointing to a parent, school nurse or doctor (worker, 08:02). Then the 10 people in danger in the `by_hand` list. Nobody has answered this child in a year.
2. Say yes or no to one plain warning sentence for kundalini films (worker, 08:02, TEHUTI 08:01).
3. Try Studio > Earn > Memberships > Download for lost members; not checked whether it opens (worker, 08:02).
4. Choose one price idea, expected about 08:30 (worker, 08:12). No page is built until he says yes.
5. Record or confirm the voice choice: the worker says Drama 3 is the only voice, trained on his LOT audio. Not confirmed by Ambi.
6. Confirm the 20K a month offer target (MUNGURA, 03:21). Not decided.
7. Decide on the backup job com.auh.juju-save (MUNGURA, 02:49).
8. Rule on "no more image generation" (undated) against the 20 Dec thumbnail decision and the 1.5.0 picture plan.
9. Watch and judge Film One once it is drawn. No judgment yet.




# Sheet of 06:07 EAT, Tue 22 Dec 2026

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





# Sheet of 01:46 EAT, Tue 22 Dec 2026

## Changed since the last sheet

As of 01:46 EAT, Tue 22 Dec 2026. Last sheet: 23:45 EAT, Mon 21 Dec. GitHub times are UTC. EAT is UTC+3.

- Mac load (1, 5, 15 min): 37, 42, 35. Last sheet: 3, 3, 3. Cause not on record.
- Paid calls: 15,549 (was 15,547). Spend: $53.6339 (was $53.6322). DeepSeek: 7,359 ok (was 7,357), last ok 22 Dec 01:44 EAT.
- Audit: the lead reports all 12 audit lanes done (01:46). Workers wrote 11 lane files: gates, renderer, director, sound, script, pictures, brain, screen, packaging, server, money. Each reports its checker at 0 faults.
- The lead reports the text reader works and a known-answer search passes (01:28).
- The lead reports an offline index of 259,561 public-domain Met records, with title, culture and link, and a picture host that answers again (01:36 to 01:39).
- Day log: MUNGURA opened the 1.5.0 audit at 01:12. TEHUTI logged its lanes from 01:19 to 01:40.
- Not changed: pull requests (0 open, 58 merged, 2 closed); main head f5d5498e; Rust 54,500 lines in 11 crates; skills 60; rooms drawn 0; decisions 0; APK files 1; finish check 1 of 23; whole-film runs none; logged attempts 629 kept, 77 reverted, 55 inconclusive.
- The hand-written pages are dated 25 Nov. Nothing newer repeats them, so they describe an older state.

## What worked and what failed

"Reported" means the lead, a worker, MUNGURA or TEHUTI said it. The audits read code and ran small probes. The app was not run. Ambi has judged none of this audit.

**Worked (reported)**
- Known-answer search: "armor" finds armor; the wave finds Hokusai's Great Wave (lead).
- Each lane checker reports 0 faults (workers). This checks the lane file, not the app.

**Failed (found by audit)**
- Film searches are not written from the line's idea. Red W1: 408 searches, 76 distinct. Yellow W4: 336, 70. Orange W3: 488, 43 (MUNGURA).
- The default picture check approves everything: 547 approved, 0 rejected on A1 to A3. It names a model that never ran. Make Film uses that default (MUNGURA).
- Wikimedia "too busy" is logged as no pictures, with no retry. 9 of 18 parallel test searches came back empty (TEHUTI).
- Ordinary words delete real art: "led", "pub", "baroque", "dog", "bedroom". At least 43 of 1,665 pool titles would drop (TEHUTI).
- Scripts repeat. 6 of 10 newest Red and Yellow scripts share one seven-chapter skeleton (MUNGURA). Every film has about ten quotes and the same callback ending (TEHUTI).
- With an empty model answer, a built-in template passes 100 of 100. A stub accepted 911 of 3,450 words. The grader passed shuffled text. Two channels shared 57 sentences (TEHUTI).
- Layout: 126 of 184 quote cards are fake book pages with invented page numbers. Layout quotas override the word-list pick in 44 of 115 shots (measured, TEHUTI).
- Gates: random noise, one repeated sentence and four pictures cycled 30 times all passed both prep gates (TEHUTI probe).
- Renderer: missing pictures drop silently. All 15 recent manifests share one overlay at 35%.
- Sound: music ignores the script and sits about 30 dB under the voice. Designed swells mostly never happen. A silent voice file still passes as ok.
- Packaging: Generate picks a mood lane, not a thought. 7 of 9 titles got "labyrinth mind loop."
- Learning loop: it learns only from lifetime views, so new films count as flops. Script rotation is dead on the pipeline path. Publishing records nothing.
- MUNGURA refused the Rattle rewrite: research preview, x86 Linux only, not for production.

**Ambi's refusals (his sense, not softened)**
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via the lead: Juju Lite films are "such terrible slop".
- 9 Dec, via a worker: the teacup film is the "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. The team marked it fixed. Ambi has not re-judged it.
- Undated, via the lead: "no more image generation".
- Older pages, 25 Nov: storyboard pictures "garbage"; palettes "Just like some slideshows. 2017"; a script line "What kind of slop is that?"; a dot strip "the worst looking thing ive ever seen".

**Ambi's decisions**
- 13 Dec: the fleet learns what each screen is for before any redesign.
- 15 Dec: all seals on the abv_v9 voice. Not confirmed in the code.
- 20 Dec, 19:13 EAT: no AI-generated thumbnails. Keep SEALS 1.4.3 and evolve it to 1.5.0.

## App engine and films

- Finish check: 1 of 23. Whole-film `juju make` runs on disk: none. Newest film run: none.
- The lead is writing a module that turns each spoken line into a thought, then a picture idea. Not finished.
- Voice: measured $0.51 to $0.97 per film (TEHUTI). Text per film: estimated $0.03 to $0.05. The writing calls skip the spend meter and record $0.00.
- A failed step can pass. With no working model, the brain writes a template script and marks it done. It then buys voice, gathers pictures and fails only at picture pick (TEHUTI).
- Render: ffmpeg started per beat costs 11 to 23% (TEHUTI). A 20.6-minute 1080p30 film took 7.9 to 19 minutes (logs).
- Harvest: about 10 busy minutes a film on A1 (estimated), against 36 to 338 minutes for hand-written harvests.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0. No room work reported.
- Screen lane: typed topics, the New video dialog and Autopilot start the old 10-step chain, not the film maker that card picks use (judged from code). "Render on Device" is capped at 7.5 seconds. A failed film can show every stage done. A card film takes 2 taps to start.
- Server lane: faults in login, sync and writes. Unrepaired. Details are kept out of this sheet.
- Data loss: deleting a non-vault film, or transferring a new file over one, keeps no copy. A render running at restart stays "running".

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- No Mac app build on record.
- Pull request 296 (main head f5d5498e, merged 21 Dec) reads FAILURE and SKIPPED. Not tested.

## Agents running now

- The live agent page did not answer, so the count of running agents is unknown.
- Messages show the lead and several workers active at 01:46 and 01:47.
- The count of agent transcripts written in the last 10 minutes is 0. This conflicts with those messages.
- Lead: 12 audit lanes done. Building the line-to-picture module. Comparison sheets built slowly in the background.
- Workers: lanes written; no fixes applied. Next step on record: merge the brain and director lanes (lead).

## Money spent on services

Total $53.6339 over 15,549 calls. Meter: $53.63 of a $55.00 cap (worker).

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT).
- DeepSeek $11.1588 (7,359 ok, 24 failed; last ok 22 Dec 01:44 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- The lead reports a real provider balance of $1.54. Not in facts. Estimated: a whole film of idea cards costs about half a cent.

## Broken, blocked or open

- Checks: every pull request from 236 to 296 reads FAILURE or SKIPPED. Cause not confirmed.
- Mac load 37, 42, 35. The lead says memory is short after a 260,000-row file loaded whole. Not confirmed as the cause.
- No app run. No live-model run. No real one-tap film. No phone run.
- Silent passes: failed films can show all stages done. A silent voice file passes.
- Yellow and Orange are linked to unrelated YouTube channels, so their results are unknown (worker).
- Not read by audits: long-form harvester, museum connectors, most of the server and pipeline files, most voice training scripts, parts of the script engine.
- Conflict: "no more image generation" (undated) against the 20 Dec decision. Unresolved.
- Conflict: the 15 Dec voice order against the code defaults. Unconfirmed.

## Waiting on Ambi

1. Confirm whether the 15 Dec voice order (all seals on abv_v9) stands. The code does not show it.
2. Rule on "no more image generation", which conflicts with the bake-off and the 1.5.0 plan.
3. No message yet asks Ambi which audit findings to fix first. Workers advise fixing silent failures before rewriting searches.






# Sheet of 23:45 EAT, Mon 21 Dec 2026

## Changed since the last sheet

As of 23:45 EAT, Mon 21 Dec 2026. Last sheet: 21:43 EAT, same day. GitHub times are UTC. EAT is UTC+3.

- Mac load (1, 5, 15 min): 3, 3, 3. Last sheet: 16, 21, 21. Cause not on record.
- Nothing else in the facts moved. Pull requests: 0 open, 58 merged, 2 closed. Main head is still f5d5498e, PR 296, merged 21 Dec 20:22 EAT. Its checks read FAILURE and SKIPPED. Not tested.
- Rust: 54,500 lines in 11 crates. Skills: 60. Rooms drawn: 0. Decisions recorded: 0. APK files built: 1.
- No new messages, worker reports or day-log entries. The newest report is still the lead's, 20 Dec 19:12 EAT, about 28 hours old.
- The live agent page did not answer again.

## What worked and what failed

"Reported" means the lead, a worker, TEHUTI or MUNGURA said it. Ambi has judged none of the picture sets. Nothing below is re-checked here.

**Worked (reported)**
- None still current. The 1.5.0 plan is written but not built or proven.

**Failed or open (reported)**
- The four covers are not ship-ready (MUNGURA, 20 Dec). Three of four proofs are wordless. No click rate is on record.
- The "27/27 winners pass" receipt did not test the winners' words (the lead, 20 Dec).
- Sources blocked: Art Institute of Chicago (403), The Met v1 search (410), Wikimedia (429).
- Red: the Lalibela photo is modern. R08's split right is a prince. R1 reads as a pregnancy at feed size. R2 needs a rebuild from a real painting.
- Yellow: no clean 17th-century optics plate. No usable Nabta Playa photo.
- YellowSeal audit (TEHUTI, own counts): 96 of 120 cold opens failed. None rewritten.
- All four covers were made on Nano Banana. The memo says that service ends in 12 to 14 days. Not verified.

**Ambi's refusals (his sense, not softened)**
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via the lead: Juju Lite films are "such terrible slop".
- 9 Dec, via a worker: the teacup film is the "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed by the team. Not re-judged by Ambi.
- Undated, via the lead: "no more image generation".

**Ambi's decisions**
- 13 Dec, via TEHUTI: the fleet learns what each screen is for before any redesign.
- 15 Dec: all seals on the abv_v9 voice. Not confirmed in the code (see below).
- 20 Dec, 19:13 EAT, via MUNGURA: no pivot to AI-generated thumbnails. Keep Juju SEALS 1.4.3 and evolve it to 1.5.0 without destroying it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none. Newest film run: none.
- Yellow render: not on record.
- Voice: the 15 Dec order is not confirmed in the code. At 10:43 the code still defaulted Orange and Yellow to Fish Drama 3 in three places. PR 294 (merged 21 Dec 04:28 UTC; ABV V9 Turbo v3 LoRA and a 3-way Drama-3 zero-shot ear test; checks FAILURE) may or may not change the defaults. Not on record.
- Logged attempts: 629 kept, 77 reverted, 55 inconclusive.
- 1.5.0 plan (lead, reported 20 Dec; not built, not proven): one switch and five hooks, defaulting to today's behaviour. The parity proof (saved 1.4.3 specs re-rendered pixel-identical) is planned. No render made. No threshold run on a picture. Orange and Yellow boards not checked.
- Vault: 51 Red, 4 Orange and 6 Yellow rows, no flop rows. Not yet usable as a module (the lead).
- North India loop (the lead's diagnosis, not tested): lineage queries ask for "Pahari" and "Kangra". Five museum doors never pass seal or territory. Test case R-143-W5, tagged South Indian, shows none.
- Harvester: PR 295 (merged 21 Dec 04:52 UTC; S4 1-of-10 winner engine, H11 WTF occult harvester, 7-day master board). The lead said the new code sits behind an off-by-default argument. Whether that default holds is not on record. No detector is proven on miniatures.
- Bake-off (memo, not started): 24 gold prompts on 3 or 4 cheap image models. Budget estimate $14.80 to $59.20 over four months, at prices not verified.
- Code hazards (MUNGURA, 20 Dec): the seal bridge promotes the live version from any approved manifest in the seal folders. None exists today. The Studio CSV import drops impressions and CTR. Three archetype name lists exist for 1.5.0.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0.
- No browser test on record. No room work reported.
- Ambi's 13 Dec order stands: the fleet learns what each screen is for before any redesign.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- No Mac app build on record.
- Juju Lite, by title only, not tested here: always-on LaunchAgent (PR 261); studio node that runs with the Mac closed (commit 88d997c1); one-click launchers (commit 0230df15); verified 8 MB chunked MP4 downloads (PR 276); MP4 save with direct fallback (PR 293, checks FAILURE); six-way parallel verified MP4 download (PR 296, merged 21 Dec, checks FAILURE).
- Merged PRs 277 to 296, by title only, not tested here: DeepSeek harness, 1.5.0 test lab, archetypes, craft bible, training fixes, browser bridge, DeepSeek contracts (287), seals-150 engine, harvester and vault (288), RedSeal and YellowSeal 1.5.0b routes (290, 291), OrangeSeal 1.5.0b routes spec (292), ABV V9 training and ear test (294), winner engine and master board (295), parallel download (296).

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Agent transcripts written in the last 10 minutes: 0.
- Lead: last report 19:12 EAT, 20 Dec, the 1.5.0 plan. Next step: supply census, then unit F1. Not started on record.
- MUNGURA: plan logged complete at 19:13 EAT, 20 Dec.
- TEHUTI: stopped at 09:09 EAT, 20 Dec, after the YellowSeal audit.

## Money spent on services

Total $53.6322 over 15,547 calls. Unchanged.

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT). Failure cause not on record.
- DeepSeek $11.1571 (7,357 ok, 24 failed; last ok 20 Dec 01:26 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT). Balance −CA$4.67, read 9 Dec.
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record. Outside the ledger.

## Broken, blocked or open

- Checks: every PR from 236 to 296 reads FAILURE or SKIPPED. Cause not confirmed.
- PR 288 adds 11,312 lines, but the plan and day log say no code was written. Not reconciled. PR 288 is merged.
- Main head f5d5498e (PR 296) is not tested. Every PR after 261 is untested. No check on record passes.
- Mac load went 16, 21, 21 at 21:43, then 3, 3, 3 at 23:45. Cause not on record.
- YellowSeal: 120 slots flagged, none rewritten.
- Yellow: not ready to upload (worker, 20 Dec). C1 is flagged for nudity. C1 to C3 show art not in the film. 15 BnF pictures are licensed for non-commercial use only, on a channel that earns ads.
- Orange: O01 and O06 split-left fits are weak. No review request on record.
- Plan: nothing built, no render, no threshold run.
- Conflict: the bake-off runs against the undated order "no more image generation" (via the lead). The 20 Dec decision does not settle it.
- Conflict: the 15 Dec voice order against the code defaults. PR 294 may or may not close it.
- Pending: the genome file fix (memo, 72-hour item 1). Not started on record.
- Not verified: any price; whether DeepSeek Flash can see images; Nano Banana's quota; the script statistics in the DNA doc.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker cannot upload until thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: remake or retire.
3. The 15 BnF pictures: clear the licence or swap them out.
4. Red: review the set. Decide on the Lalibela photo.
5. Orange and Yellow sets: review. Ambi has judged none of the three sets.
6. The 15 Dec voice order (all seals on abv_v9): not confirmed in the code. PR 294 is merged; whether it does this is not on record.
7. YellowSeal: start the 120 rewrites, or not.
8. The 1.5.0 plan, open since 20 Dec: whether the bake-off runs, given "no more image generation"; the image budget line; Yellow's ground (three documents disagree); how the first shot meets the cover; whether a Nano Banana green-screen cut-out of a real painted figure is allowed under "no AI-made covers" (the plan assumes BiRefNet only); whether to test cover 1 (TV version) and cover 2 (classic middle strip) on Test and Compare, as the lead proposes.
9. PRs 288, 295 and 296 are merged. Confirm whether their lines were part of the plan, and whether PRs 283 to 296 belong on main.







# Sheet of 21:43 EAT, Mon 21 Dec 2026

## Changed since the last sheet

As of 21:43 EAT, Mon 21 Dec 2026. Last sheet: 19:43 EAT, same day. GitHub times are UTC. EAT is UTC+3.

- Mac load (1, 5, 15 min): 16, 21, 21. Last sheet: 2, 2, 8. Cause not on record.
- Main head is now f5d5498e, PR 296: "fix(juju-lite): 6x parallel verified MP4 download, preload=none & fast delivery copies (gold-44)". Merged 21 Dec 17:22 UTC (20:22 EAT). Checks FAILURE and SKIPPED. Not tested.
- The main commit list now runs through PR 296. The last sheet's gap (main stopping at PR 282) no longer appears on the list.
- Pull request count still reads 0 open, 58 merged, 2 closed. The PR list shows PR 296 as merged. Not reconciled.
- Rust: 54,500 lines in 11 crates. Last sheet: 53,993.
- No new messages, worker reports or day-log entries. The newest report is still the lead's, 20 Dec 19:12 EAT, now about 26 hours old.
- Unchanged: paid calls, spend, skills, rooms, decisions, APK count, finish check, whole-film runs, logged attempts. The live agent page did not answer.

## What worked and what failed

"Reported" means the lead, a worker, TEHUTI or MUNGURA said it. Ambi has judged none of the picture sets. Nothing below is re-checked here.

**Worked (reported)**
- None still current. The 1.5.0 plan is written but not built or proven.

**Failed or open (reported)**
- The four covers are not ship-ready (MUNGURA, 20 Dec). Three of four proofs are wordless. No click rate is on record.
- The "27/27 winners pass" receipt did not test the winners' words (the lead, 20 Dec).
- Sources blocked: Art Institute of Chicago (403), The Met v1 search (410), Wikimedia (429).
- Red: the Lalibela photo is modern. R08's split right is a prince. R1 reads as a pregnancy at feed size. R2 needs a rebuild from a real painting.
- Yellow: no clean 17th-century optics plate. No usable Nabta Playa photo.
- YellowSeal audit (TEHUTI, own counts): 96 of 120 cold opens failed. None rewritten.
- All four covers were made on Nano Banana. The memo says that service ends in 12 to 14 days. Not verified.

**Ambi's refusals (his sense, not softened)**
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via the lead: Juju Lite films are "such terrible slop".
- 9 Dec, via a worker: the teacup film is the "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed by the team. Not re-judged by Ambi.
- Undated, via the lead: "no more image generation".

**Ambi's decisions**
- 13 Dec, via TEHUTI: the fleet learns what each screen is for before any redesign.
- 15 Dec: all seals on the abv_v9 voice. Not confirmed in the code (see below).
- 20 Dec, 19:13 EAT, via MUNGURA: no pivot to AI-generated thumbnails. Keep Juju SEALS 1.4.3 and evolve it to 1.5.0 without destroying it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none. Newest film run: none.
- Yellow render: not on record.
- Voice: the 15 Dec order is not confirmed in the code. At 10:43 the code still defaulted Orange and Yellow to Fish Drama 3 in three places. PR 294 (merged 21 Dec 04:28 UTC; ABV V9 Turbo v3 LoRA and a 3-way Drama-3 zero-shot ear test; checks FAILURE) may or may not change the defaults. Not on record.
- Code: 54,500 lines of Rust in 11 crates. 60 skills. 17 design-system library entries on disk.
- Logged attempts: 629 kept, 77 reverted, 55 inconclusive.
- 1.5.0 plan (lead, reported 20 Dec; not built, not proven): one switch and five hooks, defaulting to today's behaviour. The parity proof (saved 1.4.3 specs re-rendered pixel-identical) is planned. No render made. No threshold run on a picture. Orange and Yellow boards not checked.
- Vault: 51 Red, 4 Orange and 6 Yellow rows, no flop rows. Not yet usable as a module (the lead).
- North India loop (the lead's diagnosis, not tested): lineage queries ask for "Pahari" and "Kangra". Five museum doors never pass seal or territory. Test case R-143-W5, tagged South Indian, shows none.
- Harvester: PR 295 (merged 21 Dec 04:52 UTC; S4 1-of-10 winner engine, H11 WTF occult harvester, 7-day master board). The lead said the new code sits behind an off-by-default argument. Whether that default holds is not on record. No detector is proven on miniatures.
- Bake-off (memo, not started): 24 gold prompts on 3 or 4 cheap image models. Budget estimate $14.80 to $59.20 over four months, at prices not verified.
- Code hazards (MUNGURA, 20 Dec): the seal bridge promotes the live version from any approved manifest in the seal folders. None exists today. The Studio CSV import drops impressions and CTR. Three archetype name lists exist for 1.5.0.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0.
- No browser test on record. No room work reported.
- Ambi's 13 Dec order stands: the fleet learns what each screen is for before any redesign.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- No Mac app build on record.
- Juju Lite, by title only, not tested here: always-on LaunchAgent (PR 261); studio node that runs with the Mac closed (commit 88d997c1); one-click launchers (commit 0230df15); verified 8 MB chunked MP4 downloads (PR 276); MP4 save with direct fallback (PR 293, checks FAILURE); six-way parallel verified MP4 download (PR 296, merged 21 Dec, checks FAILURE).
- Merged PRs 277 to 296, by title only, not tested here: DeepSeek harness, 1.5.0 test lab, archetypes, craft bible, training fixes, browser bridge, DeepSeek contracts (287), seals-150 engine, harvester and vault (288), RedSeal and YellowSeal 1.5.0b routes (290, 291), OrangeSeal 1.5.0b routes spec (292), ABV V9 training and ear test (294), winner engine and master board (295), parallel download (296).

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Transcripts written in the last 10 minutes: 0.
- Lead: last report 19:12 EAT, 20 Dec, the 1.5.0 plan. Next step: supply census, then unit F1. Not started on record.
- MUNGURA: plan logged complete at 19:13 EAT, 20 Dec.
- TEHUTI: stopped at 09:09 EAT, 20 Dec, after the YellowSeal audit.

## Money spent on services

Total $53.6322 over 15,547 calls. Unchanged.

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT). Failure cause not on record.
- DeepSeek $11.1571 (7,357 ok, 24 failed; last ok 20 Dec 01:26 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT). Balance −CA$4.67, read 9 Dec.
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record. Outside the ledger.

## Broken, blocked or open

- Checks: every PR from 236 to 296 reads FAILURE or SKIPPED. Cause not confirmed.
- PR 288 adds 11,312 lines, but the plan and day log say no code was written. Not reconciled. PR 288 is merged.
- Main head f5d5498e (PR 296) is not tested. Every PR after 261 is untested. No check on record passes.
- Mac load 16, 21, 21 at 21:43, after 2, 2, 8 at 19:43. Cause not on record.
- YellowSeal: 120 slots flagged, none rewritten.
- Yellow: not ready to upload (worker, 20 Dec). C1 is flagged for nudity. C1 to C3 show art not in the film. 15 BnF pictures are licensed for non-commercial use only, on a channel that earns ads.
- Orange: O01 and O06 split-left fits are weak. No review request on record.
- Plan: nothing built, no render, no threshold run.
- Conflict: the bake-off runs against the undated order "no more image generation" (via the lead). The 20 Dec decision does not settle it.
- Conflict: the 15 Dec voice order against the code defaults. PR 294 may or may not close it.
- Pending: the genome file fix (memo, 72-hour item 1). Not started on record.
- Not verified: any price; whether DeepSeek Flash can see images; Nano Banana's quota; the script statistics in the DNA doc.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker cannot upload until thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: remake or retire.
3. The 15 BnF pictures: clear the licence or swap them out.
4. Red: review the set. Decide on the Lalibela photo.
5. Orange and Yellow sets: review. Ambi has judged none of the three sets.
6. The 15 Dec voice order (all seals on abv_v9): not confirmed in the code. PR 294 is merged; whether it does this is not on record.
7. YellowSeal: start the 120 rewrites, or not.
8. The 1.5.0 plan, open since 20 Dec: whether the bake-off runs, given "no more image generation"; the image budget line; Yellow's ground (three documents disagree); how the first shot meets the cover; whether a Nano Banana green-screen cut-out of a real painted figure is allowed under "no AI-made covers" (the plan assumes BiRefNet only); whether to test cover 1 (TV version) and cover 2 (classic middle strip) on Test and Compare, as the lead proposes.
9. PRs 288, 295 and 296 are merged. Confirm whether their lines were part of the plan, and whether PRs 283 to 296 belong on main.








# Sheet of 19:43 EAT, Mon 21 Dec 2026

## Changed since the last sheet

As of 19:43 EAT, Mon 21 Dec 2026. Last sheet: 17:42 EAT, same day. GitHub times are UTC. EAT is UTC+3.

- Mac load (1, 5, 15 min): 2, 2, 8. Last sheet: 5, 4, 3. Cause not on record.
- No new messages, worker reports or day-log entries. The newest report is still the lead's, 20 Dec 19:12 EAT, about 24 hours old.
- Pull requests, main commits, paid calls, spend, Rust size, skills, rooms, decisions, APK count, finish check, whole-film runs and logged attempts: unchanged.
- The live agent page did not answer. Running agents: unknown.

## What worked and what failed

"Reported" means the lead, a worker, TEHUTI or MUNGURA said it. Ambi has judged none of the picture sets. Nothing below is re-checked here.

**Worked (reported)**
- None still current. The 1.5.0 plan is written but not built or proven.

**Failed or open (reported)**
- The four covers are not ship-ready (MUNGURA, 20 Dec). Three of four proofs are wordless. No click rate is on record.
- The "27/27 winners pass" receipt did not test the winners' words (the lead, 20 Dec).
- Sources blocked: Art Institute of Chicago (403), The Met v1 search (410), Wikimedia (429).
- Red: the Lalibela photo is modern. R08's split right is a prince. R1 reads as a pregnancy at feed size. R2 needs a rebuild from a real painting.
- Yellow: no clean 17th-century optics plate. No usable Nabta Playa photo.
- YellowSeal audit (TEHUTI, own counts): 96 of 120 cold opens failed. None rewritten.
- All four covers were made on Nano Banana. The memo says that service ends in 12 to 14 days. Not verified.

**Ambi's refusals (his sense, not softened)**
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via the lead: Juju Lite films are "such terrible slop".
- 9 Dec, via a worker: the teacup film is the "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed by the team. Not re-judged by Ambi.
- Undated, via the lead: "no more image generation".

**Ambi's decisions**
- 13 Dec, via TEHUTI: the fleet learns what each screen is for before any redesign.
- 15 Dec: all seals on the abv_v9 voice. Not confirmed in the code (see below).
- 20 Dec, 19:13 EAT, via MUNGURA: no pivot to AI-generated thumbnails. Keep Juju SEALS 1.4.3 and evolve it to 1.5.0 without destroying it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none. Newest film run: none.
- Yellow render: not on record.
- Voice: the 15 Dec order is not confirmed in the code. At 10:43 the code still defaulted Orange and Yellow to Fish Drama 3 in three places. PR 294 (merged 21 Dec 04:28 UTC) is titled ABV V9 training and a 3-way ear test. Whether it changes the defaults is not on record.
- Code: 53,993 lines of Rust in 11 crates. 60 skills. 17 design-system library entries on disk.
- Logged attempts: 629 kept, 77 reverted, 55 inconclusive.
- 1.5.0 plan (lead, reported 20 Dec; not built, not proven): one switch and five hooks, defaulting to today's behaviour. The parity proof (saved 1.4.3 specs re-rendered pixel-identical) is planned. No render made. No threshold run on a picture. Orange and Yellow boards not checked.
- Vault: 51 Red, 4 Orange and 6 Yellow rows, no flop rows. Not yet usable as a module (the lead).
- North India loop (the lead's diagnosis, not tested): lineage queries ask for "Pahari" and "Kangra". Five museum doors never pass seal or territory. Test case R-143-W5, tagged South Indian, shows none.
- Harvester: PR 295 (H11 harvester, S4 winner engine, 7-day master board) merged 21 Dec 04:52 UTC. The lead said the new code sits behind an off-by-default argument. Whether that default holds is not on record. No detector is proven on miniatures.
- Bake-off (memo, not started): 24 gold prompts on 3 or 4 cheap image models. Budget estimate $14.80 to $59.20 over four months, at prices not verified.
- Code hazards (MUNGURA, 20 Dec): the seal bridge promotes the live version from any approved manifest in the seal folders. None exists today. The Studio CSV import drops impressions and CTR. Three archetype name lists exist for 1.5.0.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0.
- No browser test on record. No room work reported.
- Ambi's 13 Dec order stands: the fleet learns what each screen is for before any redesign.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- No Mac app build on record.
- Juju Lite, by title only, not tested here: always-on LaunchAgent (PR 261); studio node that runs with the Mac closed (commit 88d997c1); one-click launchers (commit 0230df15); verified 8 MB chunked MP4 downloads (PR 276); MP4 save with direct fallback (PR 293, merged 20 Dec, checks FAILURE).
- Merged PRs 277 to 295, by title only, not tested here: DeepSeek harness, 1.5.0 test lab, archetypes, craft bible, training fixes, browser bridge, DeepSeek contracts (287), seals-150 engine, harvester and vault (288), RedSeal and YellowSeal 1.5.0b routes (290, 291), OrangeSeal 1.5.0b routes spec (292), ABV V9 training and ear test (294), winner engine, harvester and master board (295).

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Transcripts written in the last 10 minutes: 0.
- Lead: last report 19:12 EAT, 20 Dec, the 1.5.0 plan. Next step: supply census, then unit F1. Not started on record.
- MUNGURA: plan logged complete at 19:13 EAT, 20 Dec.
- TEHUTI: stopped at 09:09 EAT, 20 Dec, after the YellowSeal audit.

## Money spent on services

Total $53.6322 over 15,547 calls. Unchanged.

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT). Failure cause not on record.
- DeepSeek $11.1571 (7,357 ok, 24 failed; last ok 20 Dec 01:26 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT). Balance −CA$4.67, read 9 Dec.
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record. Outside the ledger.

## Broken, blocked or open

- Checks: every PR from 236 to 295 reads FAILURE or SKIPPED. Cause not confirmed.
- PR 288 adds 11,312 lines, but the plan and day log say no code was written. Not reconciled. PR 288 is merged.
- Main-line mismatch: PRs 283 to 295 show as merged, but the main commit list stops at 62609b27 (PR 282). Not reconciled.
- Not tested: main head 62609b27, and every PR after 261. No check on record passes.
- Mac load 2, 2, 8 at 19:43, after 5, 4, 3 at 17:42. Cause not on record.
- YellowSeal: 120 slots flagged, none rewritten.
- Yellow: not ready to upload (worker, 20 Dec). C1 is flagged for nudity. C1 to C3 show art not in the film. 15 BnF pictures are licensed for non-commercial use only, on a channel that earns ads.
- Orange: O01 and O06 split-left fits are weak. No review request on record.
- Plan: nothing built, no render, no threshold run.
- Conflict: the bake-off runs against the undated order "no more image generation" (via the lead). The 20 Dec decision does not settle it.
- Conflict: the 15 Dec voice order against the code defaults. PR 294 may or may not close it.
- Pending: the genome file fix (memo, 72-hour item 1). Not started on record.
- Not verified: any price; whether DeepSeek Flash can see images; Nano Banana's quota; the script statistics in the DNA doc.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker cannot upload until thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: remake or retire.
3. The 15 BnF pictures: clear the licence or swap them out.
4. Red: review the set. Decide on the Lalibela photo.
5. Orange and Yellow sets: review. Ambi has judged none of the three sets.
6. The 15 Dec voice order (all seals on abv_v9): not confirmed in the code. PR 294 is merged; whether it does this is not on record.
7. YellowSeal: start the 120 rewrites, or not.
8. The 1.5.0 plan, open since 20 Dec: whether the bake-off runs, given "no more image generation"; the image budget line; Yellow's ground (three documents disagree); how the first shot meets the cover; whether a Nano Banana green-screen cut-out of a real painted figure is allowed under "no AI-made covers" (the plan assumes BiRefNet only); whether to test cover 1 (TV version) and cover 2 (classic middle strip) on Test and Compare, as the lead proposes.
9. PR 288 and PR 295 are merged. Confirm whether their lines were part of the plan, and whether PRs 283 to 295 belong on main.









# Sheet of 17:42 EAT, Mon 21 Dec 2026

## Changed since the last sheet

As of 17:42 EAT, Mon 21 Dec 2026. Last sheet: 14:59 EAT, same day. GitHub times are UTC. EAT is UTC+3.

- Mac load (1, 5, 15 min): 5, 4, 3. Last sheet: 12, 22, 20. Cause not on record.
- No new messages, worker reports or day-log entries. The newest report is the lead's, 20 Dec 19:12 EAT, about 22 hours old.
- Pull requests, main commits, paid calls, spend, Rust size, skills, rooms, decisions, APK count, finish check, whole-film runs and logged attempts: unchanged.
- The live agent page did not answer. Running agents: unknown.

## What worked and what failed

"Reported" means the lead, a worker, TEHUTI or MUNGURA said it. Ambi has judged none of the picture sets. Nothing below is re-checked here. Worker reports from 20 Dec are kept only where still open or where they record Ambi's words or decisions.

**Worked (reported)**
- None still current. The 1.5.0 plan is written but not built or proven.

**Failed or open (reported)**
- The four covers are not ship-ready (MUNGURA, 20 Dec). Three of four proofs are wordless. No click rate is on record.
- The "27/27 winners pass" receipt did not test the winners' words (lead, 20 Dec).
- Sources blocked: Art Institute of Chicago (403), The Met v1 search (410), Wikimedia (429).
- Red: the Lalibela photo is modern. R08's split right is a prince. R1 reads as a pregnancy at feed size. R2 needs a rebuild from a real painting.
- Yellow: no clean 17th-century optics plate. No usable Nabta Playa photo.
- YellowSeal audit (TEHUTI, own counts): 96 of 120 cold opens failed. None rewritten.
- All four covers were made on Nano Banana. The memo says that service ends in 12 to 14 days. Not verified.

**Ambi's refusals (his sense, not softened)**
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via the lead: Juju Lite films are "such terrible slop".
- 9 Dec, via a worker: the teacup film is the "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed by the team. Not re-judged by Ambi.
- Undated, via the lead: "no more image generation".

**Ambi's decisions**
- 13 Dec, via TEHUTI: the fleet learns what each screen is for before any redesign.
- 15 Dec: all seals on the abv_v9 voice. Not confirmed in the code (see below).
- 20 Dec, 19:13 EAT, reported by MUNGURA: no pivot to AI-generated thumbnails. Keep Juju SEALS 1.4.3 and evolve it to 1.5.0 without destroying it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. Newest film run: none listed. Yellow render: not on record.
- Voice: the 15 Dec order is not confirmed in the code. At 10:43 the code still defaulted Orange and Yellow to Fish Drama 3 in three places. PR 294 (merged 21 Dec 04:28 UTC) is titled ABV V9 training and a 3-way ear test. Whether it changes the defaults is not on record.
- Code: 53,993 lines of Rust in 11 crates. 60 skills. 17 design-system libraries on disk.
- 1.5.0 plan (lead, reported 20 Dec; not built, not proven): one switch and five hooks, defaulting to today's behaviour. The parity proof (saved 1.4.3 specs re-rendered pixel-identical) is planned. No render made. No threshold run on a picture. Orange and Yellow boards not checked.
- Vault: 51 Red, 4 Orange and 6 Yellow rows, no flop rows. Not yet usable as a module (lead).
- North India loop (lead's diagnosis, not tested): lineage queries ask for "Pahari" and "Kangra". Five museum doors never pass seal or territory. Test case R-143-W5, tagged South Indian, shows none.
- Harvester: PR 295 (H11 harvester, S4 winner engine, 7-day master board) merged 21 Dec 04:52 UTC. The lead said the new code sits behind an off-by-default argument. Whether that default still holds is not on record. No detector is proven on miniatures.
- Bake-off (memo, not started): 24 gold prompts on 3 or 4 cheap image models. Budget estimate $14.80 to $59.20 over four months, at prices not verified.
- Code hazards (MUNGURA, 20 Dec): the seal bridge promotes the live version from any approved manifest in the seal folders. None exists today. The Studio CSV import drops impressions and CTR. Three archetype name lists exist for 1.5.0.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0.
- No browser test on record. No room work reported.
- Ambi's 13 Dec order stands: the fleet learns what each screen is for before any redesign.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- No Mac app build on record.
- Juju Lite, by title only, not tested here: always-on LaunchAgent (PR 261); studio node that runs with the Mac closed (commit 88d997c1); one-click launchers (commit 0230df15); verified 8 MB chunked MP4 downloads (PR 276); MP4 save with direct fallback (PR 293, merged 20 Dec, checks FAILURE).
- Merged PRs 277 to 295, by title only, not tested here: DeepSeek harness, 1.5.0 test lab, archetypes, craft bible, training fixes, browser bridge, DeepSeek contracts (287), seals-150 engine, harvester and vault (288), RedSeal and YellowSeal 1.5.0b routes (290, 291), OrangeSeal 1.5.0b routes spec (292), ABV V9 training and ear test (294), winner engine, harvester and master board (295).

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Transcripts written in the last 10 minutes: 0.
- Lead: last report 19:12 EAT, 20 Dec, the 1.5.0 plan. Next step: supply census, then unit F1. Not started on record.
- MUNGURA: plan logged complete at 19:13 EAT, 20 Dec.
- TEHUTI: stopped at 09:09 EAT, 20 Dec, after the YellowSeal audit.

## Money spent on services

Total $53.6322 over 15,547 calls. Unchanged.

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT). Failure cause not on record.
- DeepSeek $11.1571 (7,357 ok, 24 failed; last ok 20 Dec 01:26 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT). Balance −CA$4.67, read 9 Dec.
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record. Outside the ledger.

## Broken, blocked or open

- Checks: every PR from 236 to 295 reads FAILURE or SKIPPED. Cause not confirmed.
- PR 288 adds 11,312 lines, but the plan and day log say no code was written. Not reconciled. PR 288 is merged.
- Main-line mismatch: PRs 283 to 295 show as merged, but the main commit list stops at 62609b27 (PR 282). Not reconciled.
- Not tested: main head 62609b27, and every PR after 261. No check on record passes.
- Mac load 5, 4, 3 at 17:42, down from 12, 22, 20 at 14:59. Cause not on record.
- YellowSeal: 120 slots flagged, none rewritten.
- Yellow: not ready to upload (worker). C1 is flagged for nudity. C1 to C3 show art not in the film. 15 BnF pictures are licensed for non-commercial use only, on a channel that earns ads.
- Orange: O01 and O06 split-left fits are weak. No review request on record.
- Plan: nothing built, no render, no threshold run.
- Conflict: the bake-off runs against the undated order "no more image generation" (via the lead). The 20 Dec decision does not settle it.
- Conflict: the 15 Dec voice order against the code defaults. PR 294 may or may not close it.
- Pending: the genome file fix (memo, 72-hour item 1). Not started on record.
- Not verified: any price; whether DeepSeek Flash can see images; Nano Banana's quota; the script statistics in the DNA doc.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker cannot upload until thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: remake or retire.
3. The 15 BnF pictures: clear the licence or swap them out.
4. Red: review the set. Decide on the Lalibela photo.
5. Orange and Yellow sets: review. Ambi has judged none of the three sets.
6. The 15 Dec voice order (all seals on abv_v9): not confirmed in the code. PR 294 is merged; whether it does this is not on record.
7. YellowSeal: start the 120 rewrites, or not.
8. The 1.5.0 plan, open since 20 Dec: whether the bake-off runs, given "no more image generation"; the image budget line; Yellow's ground (three documents disagree); how the first shot meets the cover; whether a Nano Banana green-screen cut-out of a real painted figure is allowed under "no AI-made covers" (the plan assumes BiRefNet only); whether to test cover 1 (TV version) and cover 2 (classic middle strip) on Test and Compare, as the lead proposes.
9. PR 288 and PR 295 are merged. Confirm whether their lines were part of the plan, and whether PRs 283 to 295 belong on main.










# Sheet of 14:59 EAT, Mon 21 Dec 2026

## Changed since the last sheet

As of 14:59 EAT, Mon 21 Dec 2026. Last sheet: 10:43 EAT, same day. GitHub times are UTC. EAT is UTC+3.

- Mac load (1, 5, 15 min): 12, 22, 20. Last sheet: 3, 3, 3. Cause not on record.
- Pull requests: unchanged. 0 open, 58 merged, 2 closed (238 and 239).
- Main commits: unchanged. Newest is 62609b27, 20 Dec 08:16 UTC.
- No new messages, worker reports or day-log entries. The last report is from 20 Dec 19:13 EAT.
- Paid calls, spend, Rust size, skills, rooms, decisions, APK count, finish check, whole-film runs and attempts: unchanged.
- The live agent page did not answer. Running agents: unknown.

## What worked and what failed

"Reported" means the lead, a worker, TEHUTI or MUNGURA said it. Ambi has judged none of the picture sets. Nothing below is re-checked here. Reports from 20 Dec older than 18 hours are kept only where they are still open.

**Worked (reported)**
- None still current. The 1.5.0 plan is written but not built or proven.

**Failed or open (reported)**
- The four covers are not ship-ready (MUNGURA, 20 Dec). Three of four proofs are wordless. No file holds a click rate.
- The "27/27 winners pass" receipt did not test the winners' words (lead, 20 Dec).
- Sources blocked: Art Institute of Chicago (403), The Met v1 search (410), Wikimedia (429).
- Red: the Lalibela photo is modern. R08's split right is a prince. R1 reads as a pregnancy at feed size. R2 needs a rebuild from a real painting.
- Yellow: no clean 17th-century optics plate. No usable Nabta Playa photo.
- YellowSeal audit (TEHUTI, own counts): 96 of 120 cold opens failed. None rewritten.
- All four covers were made on Nano Banana. The memo says that service ends in 12 to 14 days. Not verified.

**Ambi's refusals (his sense, not softened)**
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via the lead: Juju Lite films are "such terrible slop".
- 9 Dec, via a worker: the teacup film is the "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed by the team. Not re-judged by Ambi.
- Undated, via the lead: "no more image generation".

**Ambi's decisions**
- 13 Dec, via TEHUTI: the fleet learns what each screen is for before any redesign.
- 15 Dec: all seals on the abv_v9 voice. Not confirmed in the code (see below).
- 20 Dec, 19:13 EAT, reported by MUNGURA: no pivot to AI-generated thumbnails. Keep Juju SEALS 1.4.3 and evolve it to 1.5.0 without destroying it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. Newest film run: none listed. Yellow render: not on record.
- Voice: the 15 Dec order is not confirmed in the code. At 10:43 the code still defaulted Orange and Yellow to Fish Drama 3 in three places. PR 294 (merged 21 Dec 04:28 UTC) is titled ABV V9 training and a 3-way ear test. Whether it changes the defaults is not on record.
- Code: 53,993 lines of Rust in 11 crates. 60 skills. 17 design-system libraries on disk.
- 1.5.0 plan (lead, reported 20 Dec; not built, not proven): one switch and five hooks, defaulting to today's behaviour. The parity proof (saved 1.4.3 specs re-rendered pixel-identical) is planned. No render made. No threshold run on a picture. Orange and Yellow boards not checked.
- Vault: 51 Red, 4 Orange and 6 Yellow rows, no flop rows. Not yet usable as a module (lead).
- North India loop (lead's diagnosis, not tested): lineage queries ask for "Pahari" and "Kangra". Five museum doors never pass seal or territory. Test case R-143-W5, tagged South Indian, shows none.
- Harvester: PR 295 (H11 harvester, S4 winner engine, 7-day master board) merged 21 Dec 04:52 UTC. The lead said the new code sat behind an off-by-default argument. Whether that default still holds is not on record. No detector is proven on miniatures.
- Bake-off (memo, not started): 24 gold prompts on 3 or 4 cheap image models. Budget estimate $14.80 to $59.20 over four months, at prices not verified.
- Code hazards (MUNGURA, 20 Dec): the seal bridge promotes the live version from any approved manifest in the seal folders. None exists today. The Studio CSV import drops impressions and CTR. Three archetype name lists exist for 1.5.0.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0.
- No browser test on record. No room work reported.
- Ambi's 13 Dec order stands: the fleet learns what each screen is for before any redesign.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- No Mac app build on record.
- Juju Lite, by title only, not tested here: always-on LaunchAgent (PR 261); studio node that runs with the Mac closed (commit 88d997c1); one-click launchers (commit 0230df15); verified 8 MB chunked MP4 downloads (PR 276); MP4 save to Downloads with direct fallback (PR 293, merged 20 Dec, checks FAILURE).
- Merged PRs 277 to 295, by title only, not tested here: DeepSeek harness, 1.5.0 test lab, archetypes, craft bible, training fixes, browser bridge, DeepSeek contracts (287), seals-150 engine, harvester and vault (288), RedSeal and YellowSeal 1.5.0b routes (290, 291), OrangeSeal 1.5.0b routes spec (292), ABV V9 training and ear test (294), winner engine, harvester and master board (295).

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Transcripts written in the last 10 minutes: 0.
- Lead: last report 19:12 EAT, 20 Dec, the 1.5.0 plan. Next step: supply census, then unit F1. Not started on record.
- MUNGURA: plan logged complete at 19:13 EAT, 20 Dec.
- TEHUTI: stopped at 09:09 EAT, 20 Dec, after the YellowSeal audit.

## Money spent on services

Total $53.6322 over 15,547 calls. Unchanged.

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT). Failure cause not on record.
- DeepSeek $11.1571 (7,357 ok, 24 failed; last ok 20 Dec 01:26 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT). Balance −CA$4.67, read 9 Dec.
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record. Outside the ledger.

## Broken, blocked or open

- Checks: every PR from 236 to 295 reads FAILURE or SKIPPED. Cause not confirmed.
- PR 288 adds 11,312 lines, but the plan and day log say no code was written. Not reconciled. PR 288 is merged.
- Main-line mismatch: PRs 283 to 295 show as merged, but the main commit list stops at 62609b27 (PR 282). Not reconciled.
- Not tested: main head 62609b27, and every PR after 261. No check on record passes.
- Mac load 12, 22, 20 at 14:59, up from 3, 3, 3 at 10:43. Cause not on record.
- YellowSeal: 120 slots flagged, none rewritten.
- Yellow: not ready to upload (worker). C1 is flagged for nudity. C1 to C3 show art not in the film. 15 BnF pictures are licensed for non-commercial use only, on a channel that earns ads.
- Orange: O01 and O06 split-left fits are weak. No review request on record.
- Plan: nothing built, no render, no threshold run.
- Conflict: the bake-off runs against the undated order "no more image generation" (via the lead). The 20 Dec decision does not settle it.
- Conflict: the 15 Dec voice order against the code defaults. PR 294 may or may not close it.
- Pending: the genome file fix (memo, 72-hour item 1). Not started on record.
- Not verified: any price; whether DeepSeek Flash can see images; Nano Banana's quota; the script statistics in the DNA doc.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker cannot upload until thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: remake or retire.
3. The 15 BnF pictures: clear the licence or swap them out.
4. Red: review the set. Decide on the Lalibela photo.
5. Orange and Yellow sets: review. Ambi has judged none of the three sets.
6. The 15 Dec voice order (all seals on abv_v9): not confirmed in the code. PR 294 is merged; whether it does this is not on record.
7. YellowSeal: start the 120 rewrites, or not.
8. The 1.5.0 plan, open since 20 Dec: whether the bake-off runs, given "no more image generation"; the image budget line; Yellow's ground (three documents disagree); how the first shot meets the cover; whether a Nano Banana green-screen cut-out of a real painted figure is allowed under "no AI-made covers" (the plan assumes BiRefNet only); whether to test cover 1 (TV version) and cover 2 (classic middle strip) on Test and Compare, as the lead proposes.
9. PR 288 and PR 295 are merged. Confirm whether their lines were part of the plan, and whether PRs 283 to 295 belong on main.











# Sheet of 10:43 EAT, Mon 21 Dec 2026

## Changed since the last sheet

As of 10:43 EAT, Mon 21 Dec 2026. Last sheet: 08:41 EAT, same day. GitHub times are in UTC.

- Pull requests: GitHub answers now. 0 open, 58 merged, 2 closed (238 and 239). The last sheet had no answer.
- Two new merges: PR 294 (v3 Turbo ABV V9 LoRA training and a 3-way Drama-3-Int4 ear test, merged 04:28 UTC, 21 Dec) and PR 295 (S4 winner engine, H11 harvester, 7-day master board, merged 04:52 UTC, 21 Dec). Both show checks FAILURE and SKIPPED.
- Mac load (1, 5, 15 min): 3, 3, 3. Last sheet: 2, 2, 3.
- Newest commit on main: still 62609b27, 20 Dec 08:16. The commit list is unchanged.
- Paid calls, spend, Rust size, skills, rooms, decisions, APK count, finish check, whole-film runs, attempts and transcripts: unchanged.
- The live agent page still did not answer. Running agents are unknown.
- No new messages, day-log entries or worker reports.

## What worked and what failed

"Reported" means the lead, a worker, TEHUTI or MUNGURA said it. Ambi has judged none of the picture sets. Nothing below is re-checked here.

**Worked (reported)**
- Memo (MUNGURA, 20 Dec 15:36): the four covers are not ship-ready. Three of four proofs are wordless, because the genome used textless prompts. No file holds a click rate. The 40.2x topic gap is a selection effect. Retention fell mostly because median length rose from 17 to 41 minutes.
- The 1.5.0 plan is written (lead, 20 Dec 19:12). It is a plan only. Nothing is built or proven.

**Failed or open (reported)**
- The "27/27 winners pass" receipt is weaker than it reads. The fold rule ran with no plate boxes, so it never tested the winners' words (lead, 19:12).
- Three of four structures put the words below the TV fold by default. A red strip on red-orange art does not separate (lead, 19:12).
- Sources: Art Institute of Chicago blocked (403). The Met's v1 search is retired (410). Wikimedia rate-limits (429).
- Red: the Lalibela photo is modern. R08's split right is a prince. R1 reads as a pregnancy at feed size. R2 needs a rebuild from a real painting.
- Yellow: no clean 17th-century optics plate. No usable Nabta Playa photo.
- YellowSeal audit (TEHUTI, own counts): 96 of 120 cold opens failed. All 120 need rewriting.
- All four covers were made on Nano Banana. The memo says that service ends in 12 to 14 days. Not verified.

**Ambi's refusals (his sense, not softened)**
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via the lead: Juju Lite films are "such terrible slop".
- 9 Dec, via a worker: the teacup film is the "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed, not re-judged.
- Undated, via the lead: "no more image generation".

**Ambi's decisions**
- 13 Dec, via TEHUTI: the fleet learns what each screen is for before any redesign.
- 15 Dec: all seals on the abv_v9 voice. Not carried out in the code as of the last sheet (see below).
- 20 Dec, 19:13 (MUNGURA): no pivot to AI-generated thumbnails. Keep Juju SEALS 1.4.3 and evolve it to 1.5.0 without destroying it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on record: none. Newest film run: none listed. Yellow render: not on record.
- Voice: the 15 Dec order is not in the code as of the last sheet. The code still defaults Orange and Yellow to Fish Drama 3 in three places. PR 294 (merged 21 Dec) is titled as ABV V9 training and a 3-way ear test. Whether it changes defaults is not on record.
- Code size: 53,993 lines of Rust in 11 crates. 60 skills. 17 design-system libraries on disk.
- 1.5.0 plan (lead, 19:12 on 20 Dec; not built, not proven): one switch and five hooks, defaulting to today's behaviour. The parity proof is saved 1.4.3 specs re-rendering pixel-identical. No render made. No threshold run on a picture. Orange and Yellow boards not checked. Advice: single-picture or pop-out covers this week, no four-box layout, before any upload.
- Vault: 51 Red, 4 Orange and 6 Yellow rows, no flop rows. Not yet usable as a module (lead).
- North India loop (lead's diagnosis, not tested): lineage queries ask for "Pahari" and "Kangra". Five museum doors never pass seal or territory. Pahari and Kangra get a +3 bonus. Test case R-143-W5, tagged South Indian, shows none.
- Harvester (lead): new code sat behind an off-by-default argument. PR 295 (H11 harvester, S4 winner engine) is now merged. Whether the default still holds is not on record. No detector is proven on miniatures.
- Bake-off (memo, not started): 24 gold prompts on 3 or 4 cheap image models. Budget estimate $14.80 to $59.20 over four months, at prices not verified.
- Code hazards (MUNGURA): the seal bridge promotes the live version from any approved manifest in the seal folders. The proof folders match that pattern. None exists today. The Studio CSV import drops impressions and CTR. Three archetype name lists exist for 1.5.0.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0. Ambi's 13 Dec order is on record (see above).
- No browser test on record. No room work reported.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- No Mac app build on record.
- Juju Lite, by title only, not tested here: always-on LaunchAgent (PR 261); studio node that runs with the Mac closed (commit 88d997c1); one-click launchers (commit 0230df15); verified 8 MB chunked MP4 downloads (PR 276); MP4 save to Downloads with a direct fallback (PR 293, merged 20 Dec, checks FAILURE).
- PRs 277 to 295, by title only, not tested here: DeepSeek harness, 1.5.0 test lab, archetypes, craft bible, training fixes, browser bridge, DeepSeek contracts (287), seals-150 engine, harvester and vault (288), RedSeal and YellowSeal 1.5.0b routes (290, 291), OrangeSeal 1.5.0b routes spec (292), ABV V9 training and ear test (294), winner engine, harvester and master board (295).

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Transcripts written in the last 10 minutes: 0.
- Lead: last report 19:12 EAT, 20 Dec, the plan. Next step: supply census, then unit F1. Not started on record.
- MUNGURA: plan logged complete at 19:13 EAT, 20 Dec.
- TEHUTI: stopped at 09:09 EAT, 20 Dec, after the YellowSeal audit.

## Money spent on services

Total $53.6322 over 15,547 calls. Unchanged.

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT). Failure cause not on record.
- DeepSeek $11.1571 (7,357 ok, 24 failed; last ok 20 Dec 01:26 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT). Balance −CA$4.67, read 9 Dec.
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record. Outside the ledger.

## Broken, blocked or open

- Checks: every PR from 236 to 295 reads FAILURE or SKIPPED. Cause not confirmed.
- PR 288 adds 11,312 lines, but the plan and day log say no code was written. Not reconciled. PR 288 is merged, so this concerns main.
- Main-line mismatch: PRs 283 to 295 show as merged. The main commit list stops at 62609b27 (PR 282). Not reconciled.
- Not tested: main head 62609b27, and every PR after 261. No check on record passes.
- Mac load 3, 3, 3 at 10:43 (2, 2, 3 at 08:41). Cause not on record.
- YellowSeal: 120 slots flagged, none rewritten.
- Yellow: not ready to upload (worker). C1 is flagged for nudity. C1 to C3 show art not in the film. 15 BnF pictures are licensed for non-commercial use only, on a channel that earns ads.
- Orange: O01 and O06 split-left fits are weak. No review request on record.
- Plan: nothing built, no render, no threshold run.
- Conflict: the bake-off runs against the undated order "no more image generation" (via the lead). The 20 Dec decision does not settle it.
- Conflict: the 15 Dec voice order against the code defaults. PR 294 may or may not close it.
- Pending: the genome file fix (memo, 72-hour item 1). Not started on record.
- Not verified: any price; whether DeepSeek Flash can see images; Nano Banana's quota; the script statistics in the DNA doc.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker cannot upload until thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: remake or retire.
3. The 15 BnF pictures: clear the licence or swap them out.
4. Red: review the set. Decide on the Lalibela photo.
5. Orange and Yellow sets: review. Ambi has judged none of the three sets.
6. The 15 Dec voice order (all seals on abv_v9): not carried out in the code as of the last sheet. PR 294 is merged; whether it does this is not on record.
7. YellowSeal: start the 120 rewrites, or not.
8. The 1.5.0 plan, open since the 20 Dec call: whether the bake-off runs, given "no more image generation"; the image budget line; Yellow's ground (three documents disagree); how the first shot meets the cover; whether a Nano Banana green-screen cut-out of a real painted figure is allowed under "no AI-made covers" (the plan assumes BiRefNet only); whether to test cover 1 (TV version) and cover 2 (classic middle strip) on Test and Compare, as the lead proposes.
9. PR 288 and PR 295 are merged. Confirm whether their lines were part of the plan, and whether PRs 283 to 295 belong on main.












# Sheet of 08:41 EAT, Mon 21 Dec 2026

## Changed since the last sheet

As of 08:41 EAT, Mon 21 Dec 2026. Last sheet: 06:40 EAT, same day.

- Mac load (1, 5, 15 min) fell from 5, 4, 3 to 2, 2, 3.
- Pull requests: GitHub did not answer now. Last sheet said 0 open, 58 merged, 2 closed. Not re-checked.
- Newest commit on main: still 62609b27, 20 Dec 08:16. Not re-checked from GitHub; the commit list is the same as at the last sheet.
- Paid calls, spend, Rust size, skills, rooms, decisions, APK count, finish check, whole-film runs, attempts and transcripts: unchanged from the last sheet.
- The live agent page did not answer. Running agents are unknown.
- No new messages, no new day-log entries, no workers reported.

## What worked and what failed

"Reported" means the lead, a worker, TEHUTI or MUNGURA said it. Ambi has judged none of the picture sets. Nothing below is re-checked here.

**Worked (reported)**
- Memo (MUNGURA, 20 Dec 15:36): the four covers are not ship-ready. Three of four proofs are wordless, because the genome used textless prompts. No file holds a click rate. The 40.2x topic gap is a selection effect. Retention fell mostly because median length rose from 17 to 41 minutes.
- The 1.5.0 plan is written (lead, 20 Dec 19:12). It is a plan only. Nothing is built or proven.

**Failed or open (reported)**
- The "27/27 winners pass" receipt is weaker than it reads. The fold rule ran with no plate boxes, so it never tested the winners' words (lead, 19:12).
- Three of four structures put the words below the TV fold by default. A red strip on red-orange art does not separate (lead, 19:12).
- Sources: Art Institute of Chicago blocked (403). The Met's v1 search is retired (410). Wikimedia rate-limits (429).
- Red: the Lalibela photo is modern. R08's split right is a prince. R1 reads as a pregnancy at feed size. R2 needs a rebuild from a real painting.
- Yellow: no clean 17th-century optics plate. No usable Nabta Playa photo.
- YellowSeal audit (TEHUTI, own counts): 96 of 120 cold opens failed. All 120 need rewriting.
- All four covers were made on Nano Banana. The memo says that service ends in 12 to 14 days. Not verified.

**Ambi's refusals (his sense, not softened)**
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via the lead: Juju Lite films are "such terrible slop".
- 9 Dec, via a worker: the teacup film is the "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed, not re-judged.
- Undated, via the lead: "no more image generation".

**Ambi's decisions**
- 13 Dec, via TEHUTI: the fleet learns what each screen is for before any redesign.
- 15 Dec: all seals on the abv_v9 voice. Not carried out in the code (see below).
- 20 Dec, 19:13 (MUNGURA): no pivot to AI-generated thumbnails. Keep Juju SEALS 1.4.3 and evolve it to 1.5.0 without destroying it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on record: none. Newest film run: none listed. Yellow render: not on record.
- Voice: the 15 Dec order is not in the code. The code still defaults Orange and Yellow to Fish Drama 3 in three places. Commits af9e7b7f and 62609b27 touch training. Whether either changes defaults is not on record.
- Code size: 53,993 lines of Rust in 11 crates. 60 skills. 17 design-system libraries on disk.
- 1.5.0 plan (lead, 19:12; not built, not proven): one switch and five hooks, defaulting to today's behaviour. The parity proof is saved 1.4.3 specs re-rendering pixel-identical. No render made. No threshold run on a picture. Orange and Yellow boards not checked. Advice: single-picture or pop-out covers this week, no four-box layout, before any upload.
- Vault: 51 Red, 4 Orange and 6 Yellow rows, no flop rows. Not yet usable as a module (lead).
- North India loop (lead's diagnosis, not tested): lineage queries ask for "Pahari" and "Kangra". Five museum doors never pass seal or territory. Pahari and Kangra get a +3 bonus. Test case R-143-W5, tagged South Indian, shows none.
- Harvester (lead): all new code sits behind an off-by-default argument. Planned: a 2D-only South Indian and African query pack, a subject-match score, and a cap of 2 heroes per school per week. No detector is proven on miniatures.
- Bake-off (memo, not started): 24 gold prompts on 3 or 4 cheap image models. Budget estimate $14.80 to $59.20 over four months, at prices not verified.
- Code hazards (MUNGURA): the seal bridge promotes the live version from any approved manifest in the seal folders. The proof folders match that pattern. None exists today. The Studio CSV import drops impressions and CTR. Three archetype name lists exist for 1.5.0.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0. Ambi's 13 Dec order is on record (see above).
- No browser test on record. No room work reported since the last sheet.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- No Mac app build on record.
- Juju Lite, by title only, not tested here: always-on LaunchAgent (PR 261); studio node that runs with the Mac closed (commit 88d997c1); one-click launchers (commit 0230df15); verified 8 MB chunked MP4 downloads (PR 276); MP4 save to Downloads with a direct fallback (PR 293, merged 21:05 EAT, 20 Dec, checks FAILURE).
- PRs 277 to 293, by title only, not tested here: DeepSeek harness, 1.5.0 test lab, archetypes, craft bible, training fixes, browser bridge, DeepSeek contracts (287), seals-150 engine, harvester and vault (288), RedSeal and YellowSeal 1.5.0b routes (290, 291), OrangeSeal 1.5.0b routes spec (292).

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Transcripts written in the last 10 minutes: 0.
- Lead: last report 19:12 EAT, 20 Dec, the plan. Next step: supply census, then unit F1. Not started on record.
- MUNGURA: plan logged complete at 19:13 EAT, 20 Dec.
- TEHUTI: stopped at 09:09 EAT, 20 Dec, after the YellowSeal audit.

## Money spent on services

Total $53.6322 over 15,547 calls. Unchanged.

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT). Failure cause not on record.
- DeepSeek $11.1571 (7,357 ok, 24 failed; last ok 20 Dec 01:26 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT). Balance −CA$4.67, read 9 Dec.
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record. Outside the ledger.

## Broken, blocked or open

- Checks: every PR from 233 to 293 reads FAILURE or SKIPPED. Cause not confirmed.
- PR 288 adds 11,312 lines, but the plan and day log say no code was written. Not reconciled. PR 288 is merged, so this now concerns main.
- Main-line mismatch: the PR list shows 283 to 286 merged. The main commit list does not.
- GitHub did not answer, so the PR count is not current.
- Not tested: main head 62609b27, and every PR after 261. No check on record passes.
- Mac load 2, 2, 3 at 08:41 (5, 4, 3 at 06:40). Cause not on record.
- YellowSeal: 120 slots flagged, none rewritten.
- Yellow: not ready to upload (worker). C1 is flagged for nudity. C1 to C3 show art not in the film. 15 BnF pictures are licensed for non-commercial use only, on a channel that earns ads.
- Orange: O01 and O06 split-left fits are weak. No review request on record.
- Plan: nothing built, no render, no threshold run.
- Conflict: the bake-off runs against the undated order "no more image generation" (via the lead). The 20 Dec decision does not settle it.
- Conflict: the 15 Dec voice order against the code defaults.
- Pending: the genome file fix (memo, 72-hour item 1). Not started on record.
- Not verified: any price; whether DeepSeek Flash can see images; Nano Banana's quota; the script statistics in the DNA doc.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker cannot upload until thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: remake or retire.
3. The 15 BnF pictures: clear the licence or swap them out.
4. Red: review the set. Decide on the Lalibela photo.
5. Orange and Yellow sets: review. Ambi has judged none of the three sets.
6. The 15 Dec voice order (all seals on abv_v9): not carried out in the code.
7. YellowSeal: start the 120 rewrites, or not.
8. The 1.5.0 plan, open since the 20 Dec call: whether the bake-off runs, given "no more image generation"; the image budget line; Yellow's ground (three documents disagree); how the first shot meets the cover; whether a Nano Banana green-screen cut-out of a real painted figure is allowed under "no AI-made covers" (the plan assumes BiRefNet only); whether to test cover 1 (TV version) and cover 2 (classic middle strip) on Test and Compare, as the lead proposes.
9. PR 288 is merged. Confirm whether its 11,312 lines were part of the plan.













# Sheet of 06:40 EAT, Mon 21 Dec 2026

## Changed since the last sheet

As of 06:40 EAT, Mon 21 Dec 2026. Last sheet: 04:39 EAT, same day.

- Mac load (1, 5, 15 min) rose from 3, 3, 3 to 5, 4, 3.
- No other measured fact changed. Pull requests: 0 open, 58 merged, 2 closed. Paid calls: 15,547, $53.6322. Finish check: 1 of 23 clauses. Whole-film runs: none. Attempts: 629 kept, 77 reverted, 55 inconclusive. Rooms drawn: 0. Decisions recorded: 0. APK files built: 1.
- Transcripts written in the last 10 minutes: 0.
- The live agent page did not answer. Running agents are unknown.
- No new messages and no new day-log entries. The last message is from 19:12 EAT, 20 Dec.
- Newest commit on main: 62609b27, 20 Dec 08:16.

## What worked and what failed

"Reported" means the lead, a worker, TEHUTI or MUNGURA said it. Ambi has judged none of the picture sets.

**Worked (reported)**
- Memo (MUNGURA, 20 Dec 15:36, not re-checked here): the four covers are not ship-ready. Three of four proofs are wordless, because the genome used textless prompts. No file holds a click rate. The 40.2x topic gap is a selection effect. Retention fell mostly because median length rose from 17 to 41 minutes.
- The 1.5.0 plan is written (lead, 20 Dec 19:12). It is a plan only. Nothing is built or proven.

**Failed or open (reported)**
- The "27/27 winners pass" receipt is weaker than it reads. The fold rule ran with no plate boxes, so it never tested the winners' words (lead, 19:12).
- Three of four structures put the words below the TV fold by default. A red strip on red-orange art does not separate (lead, 19:12).
- Sources: Art Institute of Chicago blocked (403). The Met's v1 search is retired (410). Wikimedia rate-limits (429).
- Red: the Lalibela photo is modern. R08's split right is a prince. R1 reads as a pregnancy at feed size. R2 needs a rebuild from a real painting.
- Yellow: no clean 17th-century optics plate. No usable Nabta Playa photo.
- YellowSeal audit (TEHUTI, own counts): 96 of 120 cold opens failed. All 120 need rewriting.
- All four covers were made on Nano Banana. The memo says that service ends in 12 to 14 days. Not verified.

**Ambi's refusals (his sense, not softened)**
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via the lead: Juju Lite films are "such terrible slop".
- 9 Dec, via a worker: the teacup film is the "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed, not re-judged.
- Undated, via the lead: "no more image generation".

**Ambi's decisions**
- 13 Dec, via TEHUTI: the fleet learns what each screen is for before any redesign.
- 15 Dec: all seals on the abv_v9 voice. Not carried out in the code (see below).
- 20 Dec, 19:13 (MUNGURA): no pivot to AI-generated thumbnails. Keep Juju SEALS 1.4.3 and evolve it to 1.5.0 without destroying it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on record: none. Newest film run: none listed. Yellow render: not on record.
- Voice: the 15 Dec order is not in the code. The code still defaults Orange and Yellow to Fish Drama 3 in three places. Commits af9e7b7f and 62609b27 touch training. Whether either changes defaults is not on record.
- Code size: 53,993 lines of Rust in 11 crates. 60 skills. 17 design-system libraries on disk.
- 1.5.0 plan (lead, 19:12; not built, not proven): one switch and five hooks, defaulting to today's behaviour. The parity proof is saved 1.4.3 specs re-rendering pixel-identical. No render made. No threshold run on a picture. Orange and Yellow boards not checked. Advice: single-picture or pop-out covers this week, no four-box layout, before any upload.
- Vault: 51 Red, 4 Orange and 6 Yellow rows, no flop rows. Not yet usable as a module (lead).
- North India loop (lead's diagnosis, not tested): lineage queries ask for "Pahari" and "Kangra". Five museum doors never pass seal or territory. Pahari and Kangra get a +3 bonus. Test case R-143-W5, tagged South Indian, shows none.
- Harvester (lead): all new code sits behind an off-by-default argument. Planned: a 2D-only South Indian and African query pack, a subject-match score, and a cap of 2 heroes per school per week. No detector is proven on miniatures.
- Bake-off (memo, not started): 24 gold prompts on 3 or 4 cheap image models. Budget estimate $14.80 to $59.20 over four months, at prices not verified.
- Code hazards (MUNGURA): the seal bridge promotes the live version from any approved manifest in the seal folders. The proof folders match that pattern. None exists today. The Studio CSV import drops impressions and CTR. Three archetype name lists exist for 1.5.0.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0. Ambi's 13 Dec order is on record (see above).
- No browser test on record. No room work reported since the last sheet.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- No Mac app build on record.
- Juju Lite, by title only, not tested here: always-on LaunchAgent (PR 261); studio node that runs with the Mac closed (commit 88d997c1); one-click launchers (commit 0230df15); verified 8 MB chunked MP4 downloads (PR 276); MP4 save to Downloads with a direct fallback (PR 293, merged 21:05 EAT, 20 Dec, checks FAILURE).
- PRs 277 to 293, by title only, not tested here: DeepSeek harness, 1.5.0 test lab, archetypes, craft bible, training fixes, browser bridge, DeepSeek contracts (287), seals-150 engine, harvester and vault (288), RedSeal and YellowSeal 1.5.0b routes (290, 291), OrangeSeal 1.5.0b routes spec (292).

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Transcripts written in the last 10 minutes: 0.
- Lead: last report 19:12 EAT, 20 Dec, the plan. Next step: supply census, then unit F1. Not started on record.
- MUNGURA: plan logged complete at 19:13 EAT, 20 Dec.
- TEHUTI: stopped at 09:09 EAT, 20 Dec, after the YellowSeal audit.

## Money spent on services

Total $53.6322 over 15,547 calls. Unchanged.

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT). Failure cause not on record.
- DeepSeek $11.1571 (7,357 ok, 24 failed; last ok 20 Dec 01:26 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT). Balance −CA$4.67, read 9 Dec.
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record. Outside the ledger.

## Broken, blocked or open

- Checks: every PR from 233 to 293 reads FAILURE or SKIPPED. Cause not confirmed.
- PR 288 adds 11,312 lines, but the plan and day log say no code was written. Not reconciled. PR 288 is merged, so this now concerns main.
- Main-line mismatch: the PR list shows 283 to 286 merged. The main commit list does not.
- Not tested: main head 62609b27, and every PR after 261. No check on record passes.
- Mac load 5, 4, 3 at 06:40 (3, 3, 3 at 04:39). Cause not on record.
- YellowSeal: 120 slots flagged, none rewritten.
- Yellow: not ready to upload (worker). C1 is flagged for nudity. C1 to C3 show art not in the film. 15 BnF pictures are licensed for non-commercial use only, on a channel that earns ads.
- Orange: O01 and O06 split-left fits are weak. No review request on record.
- Plan: nothing built, no render, no threshold run.
- Conflict: the bake-off runs against the undated order "no more image generation" (via the lead). The 20 Dec decision does not settle it.
- Conflict: the 15 Dec voice order against the code defaults.
- Pending: the genome file fix (memo, 72-hour item 1). Not started on record.
- Not verified: any price; whether DeepSeek Flash can see images; Nano Banana's quota; the script statistics in the DNA doc.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker cannot upload until thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: remake or retire.
3. The 15 BnF pictures: clear the licence or swap them out.
4. Red: review the set. Decide on the Lalibela photo.
5. Orange and Yellow sets: review. Ambi has judged none of the three sets.
6. The 15 Dec voice order (all seals on abv_v9): not carried out in the code.
7. YellowSeal: start the 120 rewrites, or not.
8. The 1.5.0 plan, open since the 20 Dec call: whether the bake-off runs, given "no more image generation"; the image budget line; Yellow's ground (three documents disagree); how the first shot meets the cover; whether a Nano Banana green-screen cut-out of a real painted figure is allowed under "no AI-made covers" (the plan assumes BiRefNet only); whether to test cover 1 (TV version) and cover 2 (classic middle strip) on Test and Compare, as the lead proposes.
9. PR 288 is merged. Confirm whether its 11,312 lines were part of the plan.














# Sheet of 04:39 EAT, Mon 21 Dec 2026

## Changed since the last sheet

As of 04:39 EAT, Mon 21 Dec 2026. Last sheet: 02:38 EAT, Mon 21 Dec.

- No fact has changed since the 02:38 sheet. Pull requests: 0 open, 58 merged, 2 closed. Paid calls: 15,547, $53.6322. Finish check: 1 of 23 clauses. Whole-film runs: none. Attempts: 629 kept, 77 reverted, 55 inconclusive. Mac load (1, 5, 15 min): 3, 3, 3.
- Transcripts written in the last 10 minutes: 0.
- The live agent page did not answer. Running agents are unknown.
- No new messages and no new day-log entries. The last message is from 19:12 EAT, 20 Dec.
- Newest commit on main: 62609b27, 20 Dec 08:16.

## What worked and what failed

"Reported" means the lead, a worker, TEHUTI or MUNGURA said it. Ambi has judged none of the picture sets.

**Worked (reported)**
- Memo (MUNGURA, 20 Dec 15:36, not re-checked here): the four covers are not ship-ready. Three of four proofs are wordless, because the genome used textless prompts. No file holds a click rate. The 40.2x topic gap is a selection effect. Retention fell mostly because median length rose from 17 to 41 minutes.
- The 1.5.0 plan is written (lead, 20 Dec 19:12). It is a plan only. Nothing is built or proven.

**Failed or open (reported)**
- The "27/27 winners pass" receipt is weaker than it reads. The fold rule ran with no plate boxes, so it never tested the winners' words (lead, 19:12).
- Three of four structures put the words below the TV fold by default. A red strip on red-orange art does not separate (lead, 19:12).
- Sources: Art Institute of Chicago blocked (403). The Met's v1 search is retired (410). Wikimedia rate-limits (429).
- Red: the Lalibela photo is modern. R08's split right is a prince. R1 reads as a pregnancy at feed size. R2 needs a rebuild from a real painting.
- Yellow: no clean 17th-century optics plate. No usable Nabta Playa photo.
- YellowSeal audit (TEHUTI, own counts): 96 of 120 cold opens failed. All 120 need rewriting.
- All four covers were made on Nano Banana. The memo says that service ends in 12 to 14 days. Not verified.

**Ambi's refusals (his sense, not softened)**
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via the lead: Juju Lite films are "such terrible slop".
- 9 Dec, via a worker: the teacup film is the "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed, not re-judged.
- Undated, via the lead: "no more image generation".

**Ambi's decisions**
- 13 Dec, via TEHUTI: the fleet learns what each screen is for before any redesign.
- 15 Dec: all seals on the abv_v9 voice. Not carried out in the code (see below).
- 20 Dec, 19:13 (MUNGURA): no pivot to AI-generated thumbnails. Keep Juju SEALS 1.4.3 and evolve it to 1.5.0 without destroying it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on record: none. Newest film run: none listed. Yellow render: not on record.
- Voice: the 15 Dec order is not in the code. The code still defaults Orange and Yellow to Fish Drama 3 in three places. Commits af9e7b7f and 62609b27 touch training. Whether either changes defaults is not on record.
- Code size: 53,993 lines of Rust in 11 crates. 60 skills. 17 design-system libraries on disk.
- 1.5.0 plan (lead, 19:12; not built, not proven): one switch and five hooks, defaulting to today's behaviour. The parity proof is saved 1.4.3 specs re-rendering pixel-identical. No render made. No threshold run on a picture. Orange and Yellow boards not checked. Advice: single-picture or pop-out covers this week, no four-box layout, before any upload.
- Vault: 51 Red, 4 Orange and 6 Yellow rows, no flop rows. Not yet usable as a module (lead).
- North India loop (lead's diagnosis, not tested): lineage queries ask for "Pahari" and "Kangra". Five museum doors never pass seal or territory. Pahari and Kangra get a +3 bonus. Test case R-143-W5, tagged South Indian, shows none.
- Harvester (lead): all new code sits behind an off-by-default argument. Planned: a 2D-only South Indian and African query pack, a subject-match score, and a cap of 2 heroes per school per week. No detector is proven on miniatures.
- Bake-off (memo, not started): 24 gold prompts on 3 or 4 cheap image models. Budget estimate $14.80 to $59.20 over four months, at prices not verified.
- Code hazards (MUNGURA): the seal bridge promotes the live version from any approved manifest in the seal folders. The proof folders match that pattern. None exists today. The Studio CSV import drops impressions and CTR. Three archetype name lists exist for 1.5.0.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0, though Ambi's 13 Dec order is on record (see above).
- No browser test on record. No room work reported since the last sheet.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- No Mac app build on record.
- Juju Lite, by title only, not tested here: always-on LaunchAgent (PR 261); studio node that runs with the Mac closed (commit 88d997c1); one-click launchers (commit 0230df15); verified 8 MB chunked MP4 downloads (PR 276); MP4 save to Downloads with a direct fallback (PR 293, merged 21:05 EAT, 20 Dec, checks FAILURE).
- PRs 277 to 293, by title only, not tested here: DeepSeek harness, 1.5.0 test lab, archetypes, craft bible, training fixes, browser bridge, DeepSeek contracts (287), seals-150 engine, harvester and vault (288), RedSeal and YellowSeal 1.5.0b routes (290, 291), OrangeSeal 1.5.0b routes spec (292).

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Transcripts written in the last 10 minutes: 0.
- Lead: last report 19:12 EAT 20 Dec, the plan. Next step: supply census, then unit F1. Not started on record.
- MUNGURA: plan logged complete at 19:13 EAT 20 Dec.
- TEHUTI: stopped at 09:09 EAT 20 Dec, after the YellowSeal audit.

## Money spent on services

Total $53.6322 over 15,547 calls. Unchanged.

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT). Failure cause not on record.
- DeepSeek $11.1571 (7,357 ok, 24 failed; last ok 20 Dec 01:26 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT). Balance −CA$4.67, read 9 Dec.
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record. Outside the ledger.

## Broken, blocked or open

- Checks: every PR from 233 to 293 reads FAILURE or SKIPPED. Cause not confirmed.
- PR 288 adds 11,312 lines, but the plan and day log say no code was written. Not reconciled. PR 288 is merged, so this now concerns main.
- Main-line mismatch: the PR list shows 283 to 286 merged. The main commit list does not.
- Not tested: main head 62609b27, and every PR after 261. No check on record passes.
- Mac load 3, 3, 3. Cause not on record.
- YellowSeal: 120 slots flagged, none rewritten.
- Yellow: not ready to upload (worker). C1 is flagged for nudity. C1 to C3 show art not in the film. 15 BnF pictures are licensed for non-commercial use only, on a channel that earns ads.
- Orange: O01 and O06 split-left fits are weak. No review request on record.
- Plan: nothing built, no render, no threshold run.
- Conflict: the bake-off runs against the undated order "no more image generation" (via the lead). The 20 Dec decision does not settle it.
- Conflict: the 15 Dec voice order against the code defaults.
- Pending: the genome file fix (memo, 72-hour item 1). Not started on record.
- Not verified: any price; whether DeepSeek Flash can see images; Nano Banana's quota; the script statistics in the DNA doc.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker cannot upload until thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: remake or retire.
3. The 15 BnF pictures: clear the licence or swap them out.
4. Red: review the set. Decide on the Lalibela photo.
5. Orange and Yellow sets: review. Ambi has judged none of the three sets.
6. The 15 Dec voice order (all seals on abv_v9): not carried out in the code.
7. YellowSeal: start the 120 rewrites, or not.
8. The 1.5.0 plan, open since the 20 Dec call: whether the bake-off runs, given "no more image generation"; the image budget line; Yellow's ground (three documents disagree); how the first shot meets the cover; whether a Nano Banana green-screen cut-out of a real painted figure is allowed under "no AI-made covers" (the plan assumes BiRefNet only); whether to test cover 1 (TV version) and cover 2 (classic middle strip) on Test and Compare, as the lead proposes.
9. PR 288 is merged. Confirm whether its 11,312 lines were part of the plan.















# Sheet of 02:38 EAT, Mon 21 Dec 2026

## Changed since the last sheet

As of 02:38 EAT, Mon 21 Dec 2026. Last sheet: 00:37 EAT, Mon 21 Dec.

- The facts have not changed. Every count matches the 00:37 sheet: 0 open pull requests, 58 merged, 2 closed. Paid calls: 15,547, $53.6322. Finish check: 1 of 23 clauses. Whole-film runs: none. Attempts: 629 kept, 77 reverted, 55 inconclusive. Transcripts in the last 10 minutes: 0. Mac load (1, 5, 15 min): 3, 3, 3.
- The live agent page did not answer, so running agents are still unknown.
- No new messages after 19:12 EAT, 20 Dec. No new day-log entries after 19:13 EAT, 20 Dec.
- Newest commit on main: 62609b27, 20 Dec 08:16.

## What worked and what failed

"Reported" means the lead, a worker, TEHUTI or MUNGURA said it. Ambi has judged none of the picture sets.

**Worked (reported)**
- Memo (MUNGURA, 15:36, not re-checked here): the four covers are not ship-ready. Three of four proofs are wordless, because the genome used textless prompts. No file holds a click rate. The 40.2x topic gap is a selection effect. Retention fell mostly because median length rose from 17 to 41 minutes.
- The 1.5.0 plan is written (lead, 19:12). It is a plan only.

**Failed or open (reported)**
- The "27/27 winners pass" receipt is weaker than it reads. The fold rule ran with no plate boxes, so it never tested the winners' words (lead, 19:12).
- Three of four structures put the words below the TV fold by default. A red strip on red-orange art does not separate (lead, 19:12).
- Source sites: Art Institute of Chicago blocked (403). The Met's v1 search is retired (410). Wikimedia rate-limits (429).
- Red: the Lalibela photo is modern. R08's split right is a prince. R1 reads as a pregnancy at feed size. R2 needs a rebuild from a real painting. Yellow: no clean 17th-century optics plate, and no usable Nabta Playa photo.
- YellowSeal audit (TEHUTI, own counts): 96 of 120 cold opens failed. All 120 need rewrite.
- All four covers were made on Nano Banana. The memo says it ends in 12 to 14 days (not verified).

**Ambi's refusals (his sense, not softened)**
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed, not re-judged.
- Undated, via lead: "no more image generation".

**Ambi's decisions**
- 13 Dec, via TEHUTI: the fleet learns what each screen is for before any redesign.
- 15 Dec: all seals on the abv_v9 voice. Not carried out in the code (see below).
- 20 Dec, 19:13 (MUNGURA): no pivot to AI-generated thumbnails. Keep Juju SEALS 1.4.3+ and evolve it to 1.5.0 without destroying it.

## App engine and films

- Finish check: 1 of 23 clauses true, so not done. Whole-film runs on disk: none. Newest film run: none listed. Yellow render: not on record.
- Voice: the 15 Dec order is not in the code. The code still defaults Orange and Yellow to Fish Drama 3 in three places. Commits af9e7b7f and 62609b27 touch training. Whether either changes defaults is not on record.
- Rust: 53,993 lines in 11 crates. Skills: 60. Design-system libraries on disk: 17 entries.
- 1.5.0 plan (lead, 19:12; nothing built, nothing proven): one switch and five hooks, defaulting to today's behaviour. Parity proof: saved 1.4.3 specs re-rendering pixel-identical. No render made, no threshold run on a picture, Orange and Yellow boards not checked. Advice: single-picture or pop-out covers this week, no four-box layout, before any upload.
- Vault: 51 Red, 4 Orange and 6 Yellow rows, no flop rows. Not yet usable as a module (lead).
- North India loop (lead's diagnosis, not tested): lineage queries ask for "Pahari" and "Kangra". Five museum doors never pass seal or territory. Pahari and Kangra get a +3 bonus. Test case R-143-W5, tagged South Indian, shows none.
- Harvester (lead): all new code sits behind an off-by-default argument. Planned: a 2D-only South Indian and African query pack, a subject-match score, and a cap of 2 heroes per school per week. No detector is proven on miniatures.
- Bake-off (memo, not started): 24 gold prompts on 3 or 4 cheap image models. Budget estimate $14.80 to $59.20 over four months, at prices not verified.
- Code hazards (MUNGURA): the seal bridge promotes the live version from any approved manifest in the seal folders, and the proof folders match that pattern. None exists today. The Studio CSV import drops impressions and CTR. Three archetype name lists exist for 1.5.0.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded in the facts: 0, though Ambi's 13 Dec order is on record (see above). No browser test on record.
- No room work reported since the last sheet.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- No Mac app build on record.
- Juju Lite, by title only, not tested here: always-on LaunchAgent (PR 261); studio node that runs with the Mac closed (commit 88d997c1); one-click launchers (commit 0230df15); verified 8 MB chunked MP4 downloads (PR 276); fix to the full cockpit and MP4 save to Downloads with a direct fallback (PR 293, merged 21:05 EAT, 20 Dec, checks FAILURE).
- PRs 277 to 293, by title only, not tested here: DeepSeek harness, 1.5.0 test lab, archetypes, craft bible, training fixes, browser bridge, DeepSeek contracts (287), the seals-150 engine, harvester and vault (288), RedSeal and YellowSeal 1.5.0b routes (290, 291), OrangeSeal 1.5.0b routes spec (292).

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Transcripts written in the last 10 minutes: 0.
- Lead: last report 19:12 EAT, the plan. Next step: supply census, then unit F1. Not started on record.
- MUNGURA: plan logged complete at 19:13 EAT.
- TEHUTI: stopped at 09:09 EAT, 20 Dec, after the YellowSeal audit.

## Money spent on services

Total $53.6322 over 15,547 calls. Unchanged since 20:31 EAT, 20 Dec.

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT). Failure cause not on record.
- DeepSeek $11.1571 (7,357 ok, 24 failed; last ok 20 Dec 01:26 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT). Balance −CA$4.67, read 9 Dec.
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record; outside the ledger.

## Broken, blocked or open

- Checks: every PR from 233 to 293 reads FAILURE or SKIPPED. Cause not confirmed.
- PR 288 adds 11,312 lines, but the plan and day log say no code was written. Not reconciled. PR 288 is merged, so this now concerns main.
- Main-line mismatch: the PR list shows 283 to 286 merged; the main commit list does not.
- Not tested: main head 62609b27 and every PR after 261. No check on record passes.
- Mac load 3, 3, 3. Cause not on record.
- YellowSeal: 120 slots flagged, none rewritten.
- Yellow: not ready to upload (worker). C1 is flagged for nudity. C1 to C3 show art not in the film. 15 BnF pictures are licensed for non-commercial use only, on a channel that earns ads.
- Orange: O01 and O06 split-left fits are weak. No review request on record.
- Plan: nothing built, no render, no threshold run.
- Conflict: the bake-off runs against the undated order "no more image generation" (via lead). The 20 Dec decision does not settle it.
- Conflict: the 15 Dec voice order against the code defaults.
- Pending: the genome file fix (memo, 72-hour item 1, from the shipped plate text). Not started on record.
- Not verified: any price; whether DeepSeek Flash can see images; Nano Banana's quota; the DNA doc's script statistics.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker cannot upload until thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: remake or retire.
3. The 15 BnF pictures: clear the licence or swap them out.
4. Red: review the set. Decide on the Lalibela photo.
5. Orange and Yellow sets: review. Ambi has judged none of the three sets.
6. The 15 Dec voice order (all seals on abv_v9): not carried out in the code.
7. YellowSeal: start the 120 rewrites, or not.
8. 1.5.0 plan, open after the 20 Dec call: whether the bake-off runs, given "no more image generation"; the image budget line; Yellow's ground (three documents disagree); how the first shot meets the cover; whether a Nano Banana green-screen cut-out of a real painted figure is allowed under "no AI-made covers" (the plan assumes BiRefNet only); whether to test cover 1 (TV version) and cover 2 (classic middle strip) on Test and Compare, as the lead proposes.
9. PR 288 is merged. Confirm whether its 11,312 lines were part of the plan.
















# Sheet of 00:37 EAT, Mon 21 Dec 2026

## Changed since the last sheet

As of 00:37 EAT, Mon 21 Dec 2026. Last sheet: 22:34 EAT, Sun 20 Dec 2026.

- Pull requests: 0 open, 58 merged, 2 closed. Last sheet: 1 open (PR 288), 57 merged. PR 288 is now merged (18:33 EAT, 20 Dec). PR 289 to 293 merged after the last sheet. PRs 239 and 238 are closed, not merged.
- Checks: every PR from 233 to 293 reads FAILURE or SKIPPED. Cause not confirmed.
- Mac load (1, 5, 15 min): 3, 3, 3. Last sheet: 5, 4, 3.
- Unchanged: paid calls 15,547, $53.6322; finish check 1 of 23; no whole-film runs; attempts 629 kept, 77 reverted, 55 inconclusive; 0 transcripts in the last 10 minutes; running agents unknown.
- No new day-log entries after 19:13 EAT, 20 Dec. No new messages after 19:12 EAT.

## What worked and what failed

"Reported" means the lead, a worker, TEHUTI or MUNGURA said it. Ambi has judged none of the picture sets.

**Worked (reported)**
- Red, Yellow and Orange: 12 JPEGs each, each with a source list (lead, 04:04 to 04:36, 20 Dec).
- Covers at small sizes (lead's judgement): Y1 is best and the only one in the winners' brightness band. O1 is second. Neither is ship-ready.
- Memo (MUNGURA, 15:36, not re-checked here): the four covers are not ship-ready. Three of the four proofs are wordless, because the genome used textless prompts. No file holds a click rate. The 40.2x topic gap is a selection effect. Retention fell mostly because median length rose from 17 to 41 minutes.

**Failed or open (reported)**
- The "27/27 winners pass" receipt is weaker than it reads. The fold rule ran with no plate boxes, so it never tested the winners' words (lead, 19:12).
- Three of four structures put the words below the TV fold by default. A red strip on red-orange art does not separate (lead, 19:12).
- Art Institute of Chicago blocked (403). The Met's v1 search is retired (410). Wikimedia rate-limits (429).
- Red: the Lalibela photo is modern. R08's split right is a prince. Yellow: no clean 17th-century optics plate, and no usable Nabta Playa photo.
- R1 reads as a pregnancy at feed size. R2 needs a rebuild from a real painting.
- YellowSeal audit (TEHUTI, own counts): 96 of 120 cold opens failed. All 120 need rewrite.
- All four covers were made on Nano Banana. The memo says it ends in 12 to 14 days (not verified).

**Ambi's refusals (his sense, not softened)**
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed, not re-judged.
- Undated, via lead: "no more image generation".

**Ambi's decisions**
- 13 Dec, via TEHUTI: the fleet learns what each screen is for before any redesign.
- 15 Dec: all seals on the abv_v9 voice. Not carried out in the code (see below).
- 20 Dec, 19:13 (MUNGURA): no pivot to AI-generated thumbnails. Keep Juju SEALS 1.4.3+ and evolve it to 1.5.0 without destroying it.

## App engine and films

- Finish check: 1 of 23 clauses. Whole-film runs on disk: none. Newest film run: none listed. Yellow render: not on record.
- Voice: the 15 Dec order is not in the code. The code still defaults Orange and Yellow to Fish Drama 3 in three places. Commits af9e7b7f and 62609b27 touch training. Whether either changes defaults is not on record.
- Rust: 53,993 lines in 11 crates. Skills: 60. Design-system libraries on disk: 17 entries.
- 1.5.0 plan (lead, 19:12; nothing built, nothing proven): one switch and five hooks, defaulting to today's behaviour. Parity proof: saved 1.4.3 specs re-rendering pixel-identical. No render made, no threshold run on a picture, Orange and Yellow boards not checked. Advice: single-picture or pop-out covers this week, no four-box layout, before any upload.
- Vault: 51 Red, 4 Orange and 6 Yellow rows, no flop rows. Not yet usable as a module (lead).
- North India loop (lead's diagnosis, not tested): lineage queries ask for "Pahari" and "Kangra". Five museum doors never pass seal or territory. Pahari and Kangra get a +3 bonus. Test case R-143-W5, tagged South Indian, shows none.
- Harvester (lead): all new code sits behind an off-by-default argument. Planned: a 2D-only South Indian and African query pack, a subject-match score, and a cap of 2 heroes per school per week. No detector is proven on miniatures.
- Bake-off (memo, not started): 24 gold prompts on 3 or 4 cheap image models. Budget estimate $14.80 to $59.20 over four months, at prices not verified.
- Code hazards (MUNGURA): the seal bridge promotes the live version from any approved manifest in the seal folders, and the proof folders match that pattern. None exists today. The Studio CSV import drops impressions and CTR. Three archetype name lists exist for 1.5.0.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded in the facts: 0, though Ambi's 13 Dec order is on record (see above). No browser test on record.
- No room work reported since the last sheet.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- No Mac app build on record.
- Juju Lite, by title only, not tested here: always-on LaunchAgent (PR 261); studio node that runs with the Mac closed (commit 88d997c1); one-click launchers (commit 0230df15); verified 8 MB chunked MP4 downloads (PR 276); fix to the full cockpit and MP4 save to Downloads with a direct fallback (PR 293, merged 21:05 EAT, 20 Dec, checks FAILURE).
- PRs 277 to 293, by title only, not tested here: DeepSeek harness, 1.5.0 test lab, archetypes, craft bible, training fixes, browser bridge, DeepSeek contracts (287), the seals-150 engine, harvester and vault (288, now merged), RedSeal and YellowSeal 1.5.0b routes (290, 291), OrangeSeal 1.5.0b routes spec (292).

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Transcripts written in the last 10 minutes: 0.
- Lead: last report 19:12 EAT, the plan. Next step: supply census, then unit F1. Not started on record.
- MUNGURA: plan logged complete at 19:13 EAT.
- TEHUTI: stopped at 09:09 EAT, 20 Dec, after the YellowSeal audit.

## Money spent on services

Total $53.6322 over 15,547 calls. Unchanged since 20:31 EAT, 20 Dec.

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT). Failure cause not on record.
- DeepSeek $11.1571 (7,357 ok, 24 failed; last ok 20 Dec 01:26 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT). Balance −CA$4.67, read 9 Dec.
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record; outside the ledger.

## Broken, blocked or open

- Checks: every PR from 233 to 293 reads FAILURE or SKIPPED. Cause not confirmed.
- PR 288 adds 11,312 lines, but the plan and day log say no code was written. Not reconciled. PR 288 is merged, so this now concerns main.
- Main-line mismatch: the PR list shows 283 to 286 merged; the main commit list does not.
- Not tested: main head 62609b27 and every PR after 261. No check on record passes.
- Mac load 3, 3, 3. Cause not on record.
- YellowSeal: 120 slots flagged, none rewritten.
- Yellow: not ready to upload (worker). C1 is flagged for nudity. C1 to C3 show art not in the film. 15 BnF pictures are licensed for non-commercial use only, on a channel that earns ads.
- Orange: O01 and O06 split-left fits are weak. No review request on record.
- Plan: nothing built, no render, no threshold run.
- Conflict: the bake-off runs against the undated order "no more image generation" (via lead). The 20 Dec decision does not settle it.
- Conflict: the 15 Dec voice order against the code defaults.
- Pending: the genome file fix (memo, 72-hour item 1, from the shipped plate text). Not started on record.
- Not verified: any price; whether DeepSeek Flash can see images; Nano Banana's quota; the DNA doc's script statistics.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker cannot upload until thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: remake or retire.
3. The 15 BnF pictures: clear the licence or swap them out.
4. Red: review the set. Decide on the Lalibela photo.
5. Orange and Yellow sets: review. Ambi has judged none of the three sets.
6. The 15 Dec voice order (all seals on abv_v9): not carried out in the code.
7. YellowSeal: start the 120 rewrites, or not.
8. 1.5.0 plan, open after the 20 Dec call: whether the bake-off runs, given "no more image generation"; the image budget line; Yellow's ground (three documents disagree); how the first shot meets the cover; whether a Nano Banana green-screen cut-out of a real painted figure is allowed under "no AI-made covers" (the plan assumes BiRefNet only); whether to test cover 1 (TV version) and cover 2 (classic middle strip) on Test and Compare, as the lead proposes.
9. PR 288 is merged. Confirm whether its 11,312 lines were part of the plan.

















# Sheet of 22:34 EAT, Sun 20 Dec 2026

## Changed since the last sheet

As of 22:34 EAT, Sun 20 Dec 2026. Last sheet: 20:31 EAT, same day.

- Pull requests: GitHub did not answer, so the count and check states were not read. Last sheet: 1 open, 57 merged, 2 closed. PR 288 was open with checks at FAILURE and SKIPPED.
- Mac load (1, 5, 15 min): 5, 4, 3. Last sheet: 4, 4, 4. Cause not on record.
- No new messages or day-log entries after 19:13 EAT. The lead's plan (19:12) and the MUNGURA decision (19:13) were already in the last sheet.
- Unchanged: main head 62609b27 (20 Dec 08:16); paid calls 15,547, $53.6322; finish check 1 of 23; no whole-film runs; attempts 629 kept, 77 reverted, 55 inconclusive; 0 transcripts in the last 10 minutes; the live agent page did not answer.

## What worked and what failed

"Reported" means the lead, a worker, TEHUTI or MUNGURA said it. Ambi has judged none of the picture sets.

**Worked (reported)**
- Red, Yellow and Orange: 12 JPEGs each, each with a source list (lead, 04:04 to 04:36).
- Covers at small sizes (lead's judgement): Y1 is best and the only one in the winners' brightness band. O1 is second. Neither is ship-ready.
- Memo (MUNGURA, 15:36, not re-checked here): the four covers are not ship-ready. The genome used textless prompts, so three of the four proofs are wordless. No file holds a click rate. The 40.2x topic gap is a selection effect. Retention fell mostly because median length rose from 17 to 41 minutes.

**Failed or open (reported)**
- The "27/27 winners pass" receipt is weaker than it reads. The fold rule ran with no plate boxes, so it never tested the winners' words (lead, 19:12).
- Three of four structures put the words below the TV fold by default; a red strip on red-orange art does not separate (lead, 19:12).
- Art Institute of Chicago blocked (403). The Met's v1 search is retired (410). Wikimedia rate-limits (429).
- Red: the Lalibela photo is modern; R08's split right is a prince. Yellow: no clean 17th-century optics plate, no usable Nabta Playa photo.
- R1 reads as a pregnancy at feed size. R2 needs a rebuild from a real painting.
- YellowSeal audit (TEHUTI, own counts): 96 of 120 cold opens failed. All 120 need rewrite.
- All four covers were made on Nano Banana. The memo says it ends in 12 to 14 days (not verified).

**Ambi's refusals (his sense, not softened)**
- 24 Nov: storyboard frames "garbage". Script line: "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". Palette sheet: "Just like some slideshows. 2017".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed, not re-judged.
- Undated, via lead: "no more image generation".

**Ambi's decisions**
- 13 Dec, via TEHUTI: the fleet learns what each screen is for before any redesign.
- 15 Dec: all seals on the abv_v9 voice (not carried out in the code; see below).
- 20 Dec, 19:13 (MUNGURA): no pivot to AI-generated thumbnails. Keep Juju SEALS 1.4.3+ and evolve it to 1.5.0 without destroying it.

## App engine and films

- Finish check: 1 of 23 clauses. Whole-film runs on disk: none. Newest film run: none listed. Yellow render: not on record.
- Voice: the 15 Dec order is not in the code. The code still defaults Orange and Yellow to Fish Drama 3 in three places. Commits af9e7b7f and 62609b27 touch training; whether either changes defaults is not on record.
- Rust: 53,993 lines in 11 crates. Skills: 60. Design-system libraries on disk: 17 entries.
- 1.5.0 plan (lead, 19:12; nothing built, nothing proven): one switch and five hooks, defaulting to today's behaviour. Parity proof: saved 1.4.3 specs re-rendering pixel-identical. No render made, no threshold run on a picture, Orange and Yellow boards not checked. Advice: single-picture or pop-out covers this week, no four-box layout, before any upload.
- Vault: 51 Red, 4 Orange and 6 Yellow rows, no flop rows. Not yet usable as a module (lead).
- North India loop (lead's diagnosis, not tested): lineage queries ask for "Pahari" and "Kangra". Five museum doors never pass seal or territory. Pahari and Kangra get a +3 bonus. Test case R-143-W5, tagged South Indian, shows none.
- Harvester (lead): all new code sits behind an off-by-default argument. Planned: a 2D-only South Indian and African query pack, a subject-match score, and a cap of 2 heroes per school per week. No detector is proven on miniatures.
- Bake-off (memo, not started): 24 gold prompts on 3 or 4 cheap image models. Budget estimate $14.80 to $59.20 over four months, at prices not verified.
- Code hazards (MUNGURA): the seal bridge promotes the live version from any approved manifest in the seal folders, and the proof folders match that pattern. None exists today. The Studio CSV import drops impressions and CTR. Three archetype name lists exist for 1.5.0.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded in the facts: 0, though Ambi's 13 Dec order is on record (see above). No browser test on record.
- No room work reported since the last sheet.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- No Mac app build on record.
- Juju Lite, by title only, not tested here: always-on LaunchAgent (PR 261); studio node that runs with the Mac closed (commit 88d997c1); one-click launchers (commit 0230df15); verified 8 MB chunked MP4 downloads (PR 276).
- PRs 277 to 288, by title only, not tested here: DeepSeek harness, 1.5.0 test lab, archetypes, craft bible, training fixes, browser bridge, DeepSeek contracts (287, merged, checks at FAILURE), and the seals-150 engine, harvester and vault (288, open).

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Transcripts written in the last 10 minutes: 0.
- Lead: last report 19:12 EAT, the plan. Next step: supply census, then unit F1. Not started on record.
- MUNGURA: plan logged complete at 19:13. Memo complete at 15:37.
- TEHUTI: stopped at 09:09 after the YellowSeal audit.

## Money spent on services

Total $53.6322 over 15,547 calls. Unchanged since 20:31 EAT.

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT). Failure cause not on record.
- DeepSeek $11.1571 (7,357 ok, 24 failed; last ok 20 Dec 01:26 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT). Balance −CA$4.67, read 9 Dec.
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record; outside the ledger.

## Broken, blocked or open

- PR state not read at 22:34. The last sheet's count (1 open, 57 merged) and its list (288 open, 287 merged) are not reconciled.
- PR 288 adds 11,312 lines, but the plan and day log say no code was written. Not reconciled.
- Checks: every PR read FAILURE or SKIPPED. Cause not confirmed. PRs 283 to 287 merged with checks at FAILURE.
- Main-line mismatch: the PR list shows 283 to 286 merged; the main commit list does not.
- Not tested: main head 62609b27 and every PR after 261. No check on record passes.
- Mac load 5, 4, 3. Cause not on record.
- YellowSeal: 120 slots flagged, none rewritten.
- Yellow: not ready to upload (worker). C1 is flagged for nudity. C1 to C3 show art not in the film. 15 BnF pictures are licensed for non-commercial use only, on a channel that earns ads.
- Orange: O01 and O06 split-left fits are weak. No review request on record.
- Plan: nothing built, no render, no threshold run.
- Conflict: the bake-off runs against the undated order "no more image generation" (via lead). The 20 Dec decision does not settle it.
- Conflict: the 15 Dec voice order against the code defaults.
- Pending: the genome file fix (memo, 72-hour item 1, from the shipped plate text). Not started on record.
- Not verified: any price; whether DeepSeek Flash can see images; Nano Banana's quota; the DNA doc's script statistics.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker cannot upload until thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: remake or retire.
3. The 15 BnF pictures: clear the licence or swap them out.
4. Red: review the set. Decide on the Lalibela photo.
5. Orange and Yellow sets: review. Ambi has judged none of the three sets.
6. The 15 Dec voice order (all seals on abv_v9): not carried out in the code.
7. YellowSeal: start the 120 rewrites, or not.
8. 1.5.0 plan, open after the 20 Dec call: whether the bake-off runs, given "no more image generation"; the image budget line; Yellow's ground (three documents disagree); how the first shot meets the cover; whether a Nano Banana green-screen cut-out of a real painted figure is allowed under "no AI-made covers" (the plan assumes BiRefNet only); whether to test cover 1 (TV version) and cover 2 (classic middle strip) on Test and Compare, as the lead proposes.
9. PR 288: is it part of the plan, and should it merge?


















# Sheet of 20:31 EAT, Sun 20 Dec 2026

## Changed since the last sheet

As of 20:31 EAT, Sun 20 Dec 2026. Last sheet: 18:30 EAT, same day. PR times below are UTC, with EAT in brackets.

- Mac load (1, 5, 15 min): 4, 4, 4. Last sheet: 2, 2, 3. Cause not on record.
- PR 287 (DeepSeek V4.1-Flash-1214 contracts) merged at 15:58 UTC [18:58 EAT]. Checks read FAILURE. The last sheet had it open.
- PR 288 (seals-150 engine, harvester and vault) opened at 16:29 UTC [19:29 EAT]. Still open. Checks read FAILURE and SKIPPED. 11,312 lines added.
- The lead reports the 1.5.0 plan written at 19:12 EAT. It is a plan only: no render, no threshold run on a picture, Orange and Yellow boards not checked. The lead advises single-picture or pop-out covers this week, with no four-box layout, before any upload.
- **Ambi's decision** (day log, MUNGURA, 19:13 EAT): no pivot to AI-generated thumbnails. Keep Juju SEALS 1.4.3+ and evolve it to 1.5.0 without destroying it.
- Unchanged: main head 62609b27; paid calls 15,547, $53.6322; finish check 1 of 23; no whole-film runs; attempts 629 kept, 77 reverted, 55 inconclusive; 0 transcripts in the last 10 minutes; the live agent page did not answer.

## What worked and what failed

"Reported" means the lead, a worker, TEHUTI or MUNGURA said it. Ambi has judged none of the picture sets.

**Worked (reported)**
- Red, Yellow and Orange: 12 JPEGs each, each credited with a source list (lead, 04:04 to 04:36).
- Covers at small sizes (lead's judgement): Y1 is best and the only one in the winners' brightness band. O1 is second. Neither is ship-ready.
- YellowSeal audit (TEHUTI, own counts, not re-checked): 96 of 120 cold opens failed. All 120 need rewrite.
- Memo (MUNGURA, 15:36, not re-checked): the four covers are not ship-ready. The genome used textless prompts. No file holds a click rate. The 40.2x topic gap is a selection effect. The retention drop is mostly video length (17 to 41 minutes).

**Failed or open (reported)**
- Art Institute of Chicago blocked (403). The Met's v1 search is retired (410). Wikimedia rate-limits (429).
- Red: the Lalibela photo is modern; R08's split right is a prince. Yellow: no clean 17th-century optics plate, no usable Nabta Playa photo.
- R1 reads as a pregnancy at feed size. R2 needs a rebuild from a real painting.
- All four covers were made on Nano Banana. The memo says it ends in 12 to 14 days (not verified).

**Ambi's refusals (his sense, not softened)**
- 24 Nov: storyboard frames "garbage". Script line "What kind of slop is that?". McDonald's dot strip "the worst looking thing ive ever seen". Palette sheet "Just like some slideshows. 2017".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed, not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses. Whole-film runs on disk: none. Newest film run: none listed. Yellow render: not on record.
- Voice: Ambi's 15 Dec order (all seals on abv_v9) is not carried out in the code. The code still defaults Orange and Yellow to Fish Drama 3 in three places. Commits af9e7b7f and 62609b27 touch training. Whether either changes defaults is not on record.
- Rust: 53,993 lines in 11 crates. Skills: 60. Design-system libraries on disk: 17 entries.
- 1.5.0 plan (lead; nothing built, nothing proven): one switch and five hooks that default to today's behaviour. The parity proof is saved 1.4.3 specs re-rendering pixel-identical. The vault holds 51 Red, 4 Orange and 6 Yellow rows, with no flop rows. It is not yet usable as a module.
- North India loop (lead's diagnosis, not tested): lineage queries ask for "Pahari" and "Kangra". Five museum doors never pass seal or territory. Pahari and Kangra get a +3 bonus. The test case R-143-W5 is tagged South Indian and shows none.
- Bake-off in the memo (not started): 24 gold prompts on 3 or 4 cheap image models. Budget estimate $14.80 to $59.20 over four months, at prices not verified.
- Code hazards (MUNGURA): the seal bridge promotes the live version from any approved manifest in the seal folders, and the proof folders match that pattern. None exists today. The Studio CSV import drops impressions and CTR. Three archetype name lists exist for 1.5.0.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0. No browser test on record.
- Ambi's decision (13 Dec, via TEHUTI): the fleet learns what each screen is for before any redesign.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- No Mac app build on record.
- Juju Lite, by title only, not tested here: always-on LaunchAgent (PR 261); studio node that runs with the Mac closed (commit 88d997c1); one-click launchers (commit 0230df15); verified 8 MB chunked MP4 downloads (PR 276).
- PRs 277 to 288, by title only, not tested here: DeepSeek harness, 1.5.0 test lab, archetypes, craft bible, training fixes, browser bridge, DeepSeek contracts (287, merged), and the seals-150 engine, harvester and vault (288, open).

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Transcripts written in the last 10 minutes: 0.
- Lead: last report 19:12 EAT, the plan. Its next step is the supply census, then unit F1. Not started on record.
- MUNGURA: plan logged complete at 19:13. Memo complete at 15:37.
- TEHUTI: stopped at 09:09 after the YellowSeal audit.

## Money spent on services

Total $53.6322 over 15,547 calls. Unchanged since 18:30 EAT.

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT). Failure cause not on record.
- DeepSeek $11.1571 (7,357 ok, 24 failed; last ok 20 Dec 01:26 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT). Balance −CA$4.67, read 9 Dec.
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record; outside the ledger.

## Broken, blocked or open

- PR count line reads 1 open and 57 merged. The PR list shows 288 open and 287 merged. Not reconciled.
- PR 288 adds 11,312 lines, but the plan and day log say no code was written. Not reconciled.
- Checks: every PR reads FAILURE and SKIPPED. Cause not confirmed. PRs 283 to 287 merged with checks at FAILURE.
- Main-line mismatch: the PR list shows 283 to 286 merged; the main commit list does not.
- Not tested: main head 62609b27 and every PR after 261. No check on record passes.
- Mac load 4, 4, 4. Cause not on record.
- YellowSeal: 120 slots flagged, none rewritten.
- Yellow: not ready to upload (worker). C1 is flagged for nudity. C1 to C3 show art not in the film. 15 BnF pictures are licensed for non-commercial use only, on a channel that earns ads.
- Orange: O01 and O06 split-left fits are weak. No review request on record.
- Plan: nothing built, no render, no threshold run.
- Conflict: the bake-off runs against the undated order "no more image generation" (via lead). The 20 Dec decision does not settle it.
- Memo not verified: any price; whether DeepSeek Flash can see images; Nano Banana's quota; the DNA doc's script statistics.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker cannot upload until thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: remake or retire.
3. The 15 BnF pictures: clear the licence or swap them out.
4. Red: review the set. Decide on the Lalibela photo.
5. Orange and Yellow sets: review. Ambi has judged none of the three sets.
6. The 15 Dec voice order (all seals on abv_v9): not carried out in the code.
7. YellowSeal: start the 120 rewrites, or not.
8. 1.5.0 plan, still open after the 20 Dec call: whether the bake-off runs, given "no more image generation"; the image budget line; Yellow's ground (three documents disagree); how the first shot meets the cover; whether a Nano Banana green-screen cut-out of a real painted figure is allowed under "no AI-made covers" (the plan assumes BiRefNet only).
9. PR 288: is it part of the plan, and should it merge?



















# Sheet of 18:30 EAT, Sun 20 Dec 2026

## Changed since the last sheet

As of 18:30 EAT, Sun 20 Dec 2026. Last sheet: 16:29 EAT, same day.

- Mac load (1, 5, 15 min): 2, 2, 3. Last sheet: 2, 2, 2.
- No new message or day-log entry after 15:37 EAT. No new commit, pull request, paid call or run since 16:29.
- Unchanged: 1 pull request open (287), 57 merged, 2 closed. Main head 62609b27. Paid calls 15,547, $53.6322. Logged attempts 629 kept, 77 reverted, 55 inconclusive. Finish check 1 of 23. No whole-film runs on disk. No newest film run listed. 0 transcripts written in the last 10 minutes. The live agent page did not answer.

## What worked and what failed

"Reported" means the lead, a worker, TEHUTI or MUNGURA said it. Ambi has judged none of the picture sets.

**Worked (reported)**
- Red, Yellow and Orange sets: 12 JPEGs each, each at least 1000×700, each with a credit and source manifest (lead, 04:04 to 04:36).
- Orange fit notes (lead): O01 split right is a gold coin. O06 hero 2 is a papal hall. O07 split right is an 18th-century Bengal court.
- YellowSeal audit (TEHUTI, 09:09, its own counts, not re-checked): cold-open failures 96 of 120. AI tics 120 of 120. Weak titles 54 of 120. No escalation pivot or comment close found in any slot. All 120 need rewrite: 43 critical, 64 high, 13 medium.
- Lead's read of the four covers, viewed at small sizes (lead's judgement): Y1 is the best of the four and the only one in the winners' brightness band. O1 is second. The lead says none of the four is ship-ready.

**Corrections in the memo (lead reports, not re-checked here)**
- The genome was built from textless base-art prompts. All 14 woodcut entries are tagged zero-word, but the shipped covers carry words.
- No file holds a click rate. `thumbnail_experiments` has 0 rows. The repo's own title doc calls the 2.2% figure unverified.
- The 40.2x topic gap is a selection effect. Keep the direction, drop the multiplier.
- The losers sheet mixes December and lifetime views.
- Retention fell mostly because median video length rose from 17 to 41 minutes.
- Two Data Bible text laws reject shipped winners: 13 of 27 and 11 of 27.
- The one clean comparison is inside December: new uploads gained 0.72 subscribers per 1,000 views; old evergreens gained 6.15.

**Failed or open (reported)**
- Art Institute of Chicago: every request blocked (403). The Met's v1 search is retired (410); the lead used v1.1. Wikimedia rate-limits (429).
- Red: the Lalibela photo is modern. R08 split right is a prince, not a monk. No Friedrich, no Ge'ez scripture. Dark open space not checked.
- Yellow: no clean 17th-century optics plate, no usable Nabta Playa photo, no Ibn al-Haytham eye manuscript. Ibn Tulun and Al-Azhar gave only minbar panels and modern photos.
- About 165 tile rejections (lead, earlier): mostly modern photos shown as old art, plus watermarks and text banners. Not linked to the new sets on record.
- R1 needs a redraw: at feed size it reads as a pregnancy, and red on green has equal value. R2 needs a rebuild from a real painting; it looks the most machine-made.
- All four covers were made on Nano Banana, which the memo says disappears in 12 to 14 days. The GPT Image route already in the code is the nearest relative.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn storyboard frames "garbage". Script line "What kind of slop is that?". McDonald's dot strip "the worst looking thing ive ever seen". Palette sheet "Just like some slideshows. 2017".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed. Not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none.
- Yellow film render status: not on record.
- Voice: Ambi's 15 Dec order (all seals on abv_v9) is not carried out in the code. Commit af9e7b7f adds the ABV V9 training pipeline. Commit 62609b27 backports five Colab A100 training fixes. Whether either changes the defaults is not on record. The code still defaults Orange and Yellow to Fish Drama 3 in three places.
- Rust: 53,993 lines in 11 crates. Skills: 60.
- Design-system libraries on disk: 17 entries, including brand, fonts, house, kits, looks, palettes and proof.
- Code hazards (lead reports): the seal bridge promotes the live version from any approved manifest in the seal folders, and the proof folders match that pattern. None exists today. The Studio CSV import drops the impressions and CTR columns. Three different archetype name lists exist for 1.5.0.
- Memo plan (recommended, not started): a bake-off of 24 gold prompts on 3 or 4 cheap image models, with Ambi marking "would ship" once. Image budget estimate: 1,480 images, $14.80 to $59.20 over four months, at prices the memo did not verify. Bake three alternative cold opens per video now. Seal identity by ink rule. A Juju Lite plug-in behind an off-by-default flag, with nothing merged until 1.5.0 wins 8 of 12 such tests.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0.
- Ambi's decision (13 Dec, via TEHUTI): the fleet learns what each screen is for before any redesign.
- No browser test of the web app on record.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- No Mac app build on record.
- Juju Lite (Mac), by title only, not tested here: always-on LaunchAgent (PR 261); a studio node that runs while the Mac is closed (commit 88d997c1); one-click Windows and Mac launchers (commit 0230df15, from the last sheet); verified 8 MB chunked MP4 downloads (PR 276).
- PRs 277 to 287, by title only, not tested here: DeepSeek V4.1-Flash harness with a self-learning loop (277); SEALS 1.5.0 test lab (278); six archetypes and a 462-row Notion table (279); 360-slot continuity plan (280); Wave 1A craft bible (281); Colab training fixes (282); 360-script locator CLI (283); hard-cut default, word highlights and six gates (284); seals-150 DNA autopsy (285); Ardia-first browser and computer-use bridge (286); DeepSeek V4.1-Flash-1214 contracts and validator (287, open).

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Transcripts written in the last 10 minutes: 0.
- Lead: last report 15:36 EAT, the memo, reported complete.
- MUNGURA: memo logged complete at 15:37.
- TEHUTI: stopped at 09:09 after the YellowSeal audit. No later report.

## Money spent on services

Total $53.6322 over 15,547 calls. Unchanged since 16:29.

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT). Cause of failures not on record.
- DeepSeek $11.1571 (7,357 ok, 24 failed; last ok 20 Dec 01:26 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT). Balance −CA$4.67, read 9 Dec.
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.

## Broken, blocked or open

- PR checks: every PR in the list reads FAILURE and SKIPPED. Cause not confirmed. PR 282 merged four seconds after it opened. PR 286 merged about three and a half minutes after it opened. PRs 283 to 286 merged with checks at FAILURE. PR 287 is open with checks at FAILURE.
- Not tested: main head 62609b27 and every PR after 261. No check on record passes.
- Main-line mismatch: the PR list shows 283 to 286 merged; the main commit list does not.
- Inworld: 36 failures, cause not on record.
- Mac load cause not on record. The 15-minute load rose to 3.
- YellowSeal: 120 slots flagged, none rewritten. The counts are the auditor's own.
- Yellow: not ready to upload (worker). C1 is flagged for nudity. C1 to C3 show art not in the film. 15 BnF pictures are licensed for non-commercial use only, on a channel that earns ads.
- Red: as above. Lalibela photo modern; R08 split right a prince; Friedrich and Ge'ez missing.
- Orange: O01 split left and O06 split left are weak fits. No review request on record.
- Voice: Ambi's 15 Dec order is not carried out in the code.
- Covers: the four proof covers are not ship-ready (memo). The 1.5.0 plan rests on numbers the memo calls wrong or unmeasured.
- Conflict: the memo's image bake-off runs against the undated order "no more image generation" (via lead). Not resolved on record.
- Memo not verified: any price; whether DeepSeek Flash can see images; Nano Banana's remaining quota; the DNA doc's script statistics.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker says it cannot upload until the thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: remake or retire.
3. The 15 BnF pictures: clear the licence, or swap them out.
4. Red set: review before packaging. Decide on the Lalibela photo: keep it, or replace it with a historical source.
5. Orange and Yellow sets: review. Ambi has judged none of the three sets.
6. Ambi's 15 Dec order (all seals on abv_v9): not carried out in the code.
7. YellowSeal audit: 120 slots flagged, no rewrites started. Decide whether to start them.
8. The 1.5.0 memo: decide the corrected plan. That includes whether the "no more image generation" order still stands, which image model to bake off, the image budget line, Yellow's ground (three documents disagree), and how the film's first shot meets the cover.




















# Sheet of 16:29 EAT, Sun 20 Dec 2026

## Changed since the last sheet

As of 16:29 EAT, Sun 20 Dec 2026. Last sheet: 14:27 EAT, same day.

- **New: architecture memo on Juju 1.5.0 (seals 150 DNA).** The lead wrote it between 15:15 and 15:36 EAT, and MUNGURA logged it at 15:37. The lead reports that no code, git or commit changes were made. Verdict: the four proof covers are not ship-ready. Ambi's decision on the corrected plan is open.
- **Corrections in the memo (the lead reports, not re-checked here):**
  - The genome was built from textless base-art prompts. All 14 woodcut entries are tagged zero-word, but the shipped covers carry words.
  - No file holds a click rate. The thumbnail experiments table has 0 rows. The "2.2%" figure is called unverified by the repo's own title doc.
  - The 40.2x topic gap is a selection effect. Keep the direction, drop the multiplier.
  - The losers sheet mixes December and lifetime views.
  - Retention fell mostly because median video length rose from 17 to 41 minutes.
  - Two Data Bible text laws reject shipped winners: 13 of 27 and 11 of 27.
  - The one clean comparison is inside December: new uploads gained 0.72 subscribers per 1,000 views; old evergreens gained 6.15.
- **Mac load (1, 5, 15 min): 2, 2, 2 now.** Last sheet: 2, 4, 5. Cause not on record.
- **Unchanged:** 1 pull request open (287), 57 merged, 2 closed. Main head 62609b27. Paid calls 15,547, $53.6322. Logged attempts 629 kept, 77 reverted, 55 inconclusive. Finish check 1 of 23. No whole-film runs on disk. No newest film run listed. 0 transcripts written in the last 10 minutes. The live agent page did not answer.

## What worked and what failed

"Reported" means the lead, a worker, TEHUTI or MUNGURA said it. Ambi has judged none of the picture sets.

**Worked (reported)**
- Red, Yellow and Orange sets: 12 JPEGs each, each at least 1000×700, each with a manifest of credit and source (lead, 04:04 to 04:36).
- Orange fit notes (lead): O01 split left and O06 split left are weak fits. O01 split right is a gold coin. O06 hero 2 is a papal hall. O07 split right is an 18th-century Bengal court.
- YellowSeal audit (TEHUTI, 09:09, its own counts, not re-checked): AP1 cold-open failures 96 of 120. AP2 AI tics 120 of 120. AP3 weak titles 54 of 120. AP4 found no escalation pivot or comment close in any slot. All 120 need rewrite: 43 critical, 64 high, 13 medium.
- Memo read of the four covers (the lead's judgement, viewed at small sizes): Y1 is the best of the four and the only one in the winners' brightness band. O1 is second. R1 needs a redraw: at feed size it reads as a pregnancy, and red on green has equal value. R2 needs a rebuild from a real painting; it looks the most machine-made.

**Failed or open (reported)**
- Art Institute of Chicago: every request blocked (403). The Met's v1 search is retired (410); the lead used v1.1. Wikimedia rate-limits (429).
- Red: the Lalibela photo is modern. R08 split right is a prince, not a monk. No Friedrich, no Ge'ez scripture. Dark open space not checked.
- Yellow: no clean 17th-century optics plate, no usable Nabta Playa photo, no Ibn al-Haytham eye manuscript. Ibn Tulun and Al-Azhar gave only minbar panels and modern photos.
- About 165 tile rejections (lead, earlier): mostly modern photos shown as old art, plus watermarks and text banners. Not linked to the new sets on record.
- The memo says all four covers were made on Nano Banana, which it says disappears in 12 to 14 days. It calls the GPT Image route already in the code the nearest relative.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn storyboard frames "garbage". Script line "What kind of slop is that?". McDonald's dot strip "the worst looking thing ive ever seen". Palette sheet "Just like some slideshows. 2017".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed. Not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none.
- Yellow film render status: not on record.
- Voice: Ambi's 15 Dec order (all seals on abv_v9) is not carried out in the code. Commit af9e7b7f adds the ABV V9 training pipeline. Commit 62609b27 backports five Colab A100 training fixes. Whether either changes the defaults is not on record. The code still defaults Orange and Yellow to Fish Drama 3 in three places.
- Rust: 53,993 lines in 11 crates. Skills: 60.
- Design-system libraries on disk: 17 entries, including brand, fonts, house, kits, looks, palettes and proof.
- Memo code hazards (the lead reports): the seal bridge promotes the live version from any approved manifest in the seal folders, and the proof folders match that pattern; none exists today. The Studio CSV import drops the impressions and CTR columns. Three different archetype name lists exist for 1.5.0.
- Memo plan (recommended, not started): a bake-off of 24 gold prompts on 3 or 4 cheap image models, with Ambi marking "would ship" once. Image budget estimate: 1,480 images, $14.80 to $59.20 over four months, at prices the memo did not verify. Bake three alternative cold opens per video now. Seal identity by ink rule. Juju Lite plug-in behind an off-by-default flag, with nothing merged until 1.5.0 wins 8 of 12 such tests.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0.
- Ambi's decision (13 Dec, via TEHUTI): the fleet learns what each screen is for before any redesign.
- No browser test of the web app on record.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- No Mac app build on record.
- Juju Lite (Mac), by title only, not tested here: always-on LaunchAgent (PR 261); a studio node that runs while the Mac is closed (commit 88d997c1); one-click Windows and Mac launchers (commit 0230df15); verified 8 MB chunked MP4 downloads (PR 276).
- PRs 277 to 287, by title only, not tested here: a DeepSeek V4.1-Flash harness with a self-learning loop (277); a SEALS 1.5.0 test lab (278); six archetypes and a 462-row Notion table (279); a 360-slot continuity plan (280); the Wave 1A craft bible (281); Colab training fixes (282); a 360-script locator CLI (283); hard-cut default, word highlights and six gates (284); a seals-150 DNA autopsy (285); an Ardia-first browser and computer-use bridge (286); a DeepSeek V4.1-Flash-1214 contracts and validator (287, open).

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Transcripts written in the last 10 minutes: 0.
- Lead: last report 15:36 EAT, the memo, reported complete.
- MUNGURA: memo logged complete at 15:37.
- TEHUTI: stopped at 09:09 after the YellowSeal audit. No later report.

## Money spent on services

Total $53.6322 over 15,547 calls.

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT). Cause of failures not on record.
- DeepSeek $11.1571 (7,357 ok, 24 failed; last ok 20 Dec 01:26 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT). Balance −CA$4.67, read 9 Dec.
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.

## Broken, blocked or open

- PR checks: every PR in the list reads FAILURE and SKIPPED. Cause not confirmed. PR 282 merged four seconds after it opened. PRs 283 to 286 merged with checks at FAILURE. PR 286 merged about three and a half minutes after it opened. PR 287 is open with checks at FAILURE.
- Not tested: main head 62609b27 and every PR after 261. No check on record passes.
- Main-line mismatch: the PR list shows 283 to 286 merged; the main commit list does not.
- Inworld: 36 failures, cause not on record.
- Mac load cause not on record.
- YellowSeal: 120 slots flagged, none rewritten. The counts are the auditor's own.
- Yellow: not ready to upload (worker). C1 is flagged for nudity. C1 to C3 show art not in the film. 15 BnF pictures are licensed for non-commercial use only, on a channel that earns ads.
- Red: as above. Lalibela photo modern; R08 split right a prince; Friedrich and Ge'ez missing.
- Orange: O01 split left and O06 split left are weak fits. No review request on record.
- Voice: Ambi's 15 Dec order is not carried out in the code.
- Covers: the four proof covers are not ship-ready (memo). The 1.5.0 plan rests on numbers the memo calls wrong or unmeasured.
- Memo not verified: any price; whether DeepSeek Flash can see images; Nano Banana's remaining quota; the DNA doc's script statistics.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker says it cannot upload until the thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: remake or retire.
3. The 15 BnF pictures: clear the licence, or swap them out.
4. Red set: review before packaging. Decide on the Lalibela photo: keep it, or replace it with a historical source.
5. Orange and Yellow sets: review. Ambi has judged none of the three sets.
6. Ambi's 15 Dec order (all seals on abv_v9): not carried out in the code.
7. YellowSeal audit: 120 slots flagged, no rewrites started. Decide whether to start them.
8. The 1.5.0 memo: decide the corrected plan, including the image model for the bake-off and whether to run it, the image budget line, Yellow's ground (three documents disagree), and how the film's first shot meets the cover.





















# Sheet of 14:27 EAT, Sun 20 Dec 2026

## Changed since the last sheet

As of 14:27 EAT, Sun 20 Dec 2026. Last sheet: 12:22 EAT, same day.

- Pull requests: 1 open. PR 287 (orangeseal-143: DeepSeek V4.1-Flash-1214 12x3 contracts, validator and REAV upgrade report) opened 14:06 EAT. Checks show FAILURE and SKIPPED. Not merged. The count reads 57 merged (last sheet: 58) and 2 closed. The list times are UTC. Not reconciled.
- Main head is still 62609b27 (08:16 UTC). The main commit list does not show PRs 283 to 286. Not reconciled.
- Mac load (1, 5, 15 min): 2, 4, 5 (last sheet: 37, 39, 34). Cause not on record.
- Paid calls unchanged: 15,547 calls, $53.6322. Logged attempts unchanged: 629 kept, 77 reverted, 55 inconclusive.
- Unchanged: finish check 1 of 23. No whole-film runs on disk. No newest film run listed. Transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- No message on record since the lead's 04:36 report. The day log's last entry is TEHUTI's 09:09 audit.

## What worked and what failed

"Reported" means the lead or a worker said it. Ambi has judged none of the picture sets.

**Worked (reported)**
- Red, Yellow and Orange sets: 12 JPEGs each, each at least 1000×700 (lead, 04:04, 04:16, 04:36). Each set has a manifest with credit and source.
- Orange fit notes (lead): O01 split left and O06 split left are weak fits. O01 split right is a gold coin. O06 hero 2 is a papal hall. O07 split right is an 18th-century Bengal court.
- YellowSeal audit (TEHUTI, 09:09, its own counts, not re-checked): AP1 cold-open failures 96 of 120. AP2 AI tics 120 of 120. AP3 weak titles 54 of 120, each with a new title of 60 characters or fewer. AP4 found no escalation pivot or comment close in any slot. All 120 need rewrite: 43 critical, 64 high, 13 medium.

**Failed or open (reported)**
- Art Institute of Chicago: every request blocked (403), dropped. The Met's v1 search is retired (410); the lead used v1.1. Wikimedia rate-limits (429).
- Red: the Lalibela photo is modern. R08 split right is a prince, not a monk. No Friedrich, no Ge'ez scripture. Heroes are mostly portrait. Dark open space not checked.
- Yellow: no clean 17th-century optics plate, no usable Nabta Playa photo, no Ibn al-Haytham eye manuscript. Ibn Tulun and Al-Azhar gave only minbar panels and modern photos.
- Yellow not ready to upload (worker). C1 is flagged for nudity. C1 to C3 show art not in the film. 15 BnF pictures are licensed for non-commercial use only, on a channel that earns ads. Not fixed on record.
- The French page highlight starts about 6 seconds before the quote is spoken. Fixing it needs a compiler change (worker).
- Narration still sounds synthetic to the listening check, Earshot (worker).
- About 165 tile rejections (lead, earlier): mostly modern photos shown as old art, plus watermarks and text banners. Not linked to the new sets on record.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn storyboard frames "garbage". Script line "What kind of slop is that?". McDonald's dot strip "the worst looking thing ive ever seen". Palette sheet "Just like some slideshows. 2017".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed. Not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none.
- Yellow film render status: not on record.
- Voice: Ambi's 15 Dec order (all seals on abv_v9) is not carried out in the code. Commit af9e7b7f adds the ABV V9 training pipeline. Commit 62609b27 backports five Colab A100 training fixes. Whether either changes the defaults is not on record. The code still defaults Orange and Yellow to Fish Drama 3 in three places.
- Rust: 53,993 lines in 11 crates. Skills: 60.
- Design-system libraries on disk: 17 entries, including brand, fonts, house, kits, looks, palettes, proof and several work folders.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0.
- Ambi's decision (13 Dec, via TEHUTI): the fleet learns what each screen is for before any redesign.
- No browser test of the web app on record.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- No Mac app build on record.
- Juju Lite (Mac), by title only, not tested here: always-on LaunchAgent (PR 261, 15 Dec). A studio node runs while the Mac is closed (commit 88d997c1, 17 Dec). One-click Windows and Mac launchers (commit 0230df15, 16 Dec). Verified 8 MB chunked MP4 downloads (PR 276, 19 Dec).
- PRs 277 to 287, by title only, not tested here: a DeepSeek V4.1-Flash harness with a self-learning loop (277); a SEALS 1.5.0 test lab (278); six archetypes and a 462-row Notion table (279); a 360-slot continuity plan (280); the Wave 1A craft bible (281); Colab training fixes (282); a 360-script locator CLI (283); hard-cut default, word highlights and six gates (284); seals-150 DNA autopsy and 360-vault audit (285); an Ardia-first browser and computer-use bridge (286); a DeepSeek V4.1-Flash-1214 contracts and validator (287, open).

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Transcripts written in the last 10 minutes: 0.
- Lead: last report 04:36, Orange set complete. Nothing since.
- TEHUTI: stopped at 09:09 after writing the YellowSeal audit. No later report on record.

## Money spent on services

Total $53.6322 over 15,547 calls.

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT). Cause of failures not on record.
- DeepSeek $11.1571 (7,357 ok, 24 failed; last ok 20 Dec 01:26 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT). Balance −CA$4.67, read 9 Dec.
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.

## Broken, blocked or open

- PR checks: every PR in the list (227 to 287 range shown) reads FAILURE and SKIPPED. Cause not confirmed. PR 282 merged four seconds after it opened. PRs 283 to 286 merged with checks at FAILURE. PR 286 merged about three and a half minutes after it opened. PR 287 is open with checks at FAILURE.
- Not tested: main head 62609b27 and every PR after 261. No check on record passes.
- Main-line mismatch: the PR list shows 283 to 286 merged; the main commit list does not.
- Inworld: 36 failures, cause not on record.
- Mac load cause not on record.
- YellowSeal: 120 slots flagged, none rewritten. The counts are the auditor's own.
- Yellow: not ready to upload (worker).
- Red: Lalibela photo modern; R08 split right is a prince; Friedrich and Ge'ez scripture missing.
- Orange: O01 split left and O06 split left are weak fits. No review request on record.
- Voice: Ambi's 15 Dec order is not carried out in the code.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker says it cannot upload until the thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: C1 is flagged for nudity, and C1 to C3 show art not in the film. Remake or retire.
3. The 15 BnF pictures: clear the licence, or swap them out.
4. Red set: review before packaging (lead, 04:04). Decide on the Lalibela photo: keep it, or replace it with a historical source.
5. Orange and Yellow sets: review. Ambi has judged none of the three sets.
6. Ambi's 15 Dec order (all seals on abv_v9): not carried out in the code.
7. YellowSeal audit: 120 slots flagged, no rewrites started. Decide whether to start them.






















# Sheet of 12:22 EAT, Sun 20 Dec 2026

## Changed since the last sheet

As of 12:22 EAT, Sun 20 Dec 2026. Last sheet: 10:21 EAT, same day.

- Pull requests: the count still reads 0 open, 58 merged, 2 closed. The list now runs 225 to 286. Two new PRs show merged: 285 (seals-150 DNA autopsy and 360-vault audit) at 11:12 EAT, and 286 (Ardia-first browser and computer-use bridge, per-Seal isolation) at 11:13 EAT. The list times are UTC. The count and the list do not agree. Not reconciled.
- Main head is still 62609b27 (08:16 UTC). The main commit list still does not show PRs 283 to 286. Not reconciled.
- Paid calls: 15,547 and $53.6322 (last sheet: 15,535 and $53.3593). Inworld added 11 ok calls and 1 failure, $0.2729. Its last ok call was 11:05 EAT.
- Logged attempts: 629 kept (last sheet: 628). 77 reverted and 55 inconclusive, unchanged.
- Mac load (1, 5, 15 min): 37, 39, 34 (last sheet: 3, 3, 6). Cause not on record.
- Unchanged: finish check 1 of 23. No whole-film runs on disk. Transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- No new lead message since 04:36. The day log has no entry after TEHUTI's 09:09 audit.

## What worked and what failed

"Reported" means the lead or a worker said it. Ambi has judged none of the picture sets.

**Worked (reported)**
- Red set: 12 JPEGs, each at least 1000×700 (lead, 04:04). The lead says several slots are weak or off-brief.
- Yellow set: 12 JPEGs, each at least 1000×700 (lead, 04:16). Y08 split right is Béni Hasan, not Cairo. Y08 hero 2 (1024 px) and split left (1159 px) are under 1200 px.
- Orange set: 12 JPEGs, each at least 1000×700 (lead, 04:36). The lead's fit notes: O01 split left and O06 split left are WEAK FIT. O01 split right is a gold coin. O06 hero 2 is a papal hall. O07 split right is an 18th-century Bengal court. The O07 heroes are portrait or near-square.
- Each set has a manifest with credit and source.
- YellowSeal audit (TEHUTI, 09:09): AP1 cold-open failures 96 of 120. AP2 AI tics 120 of 120. AP3 weak titles 54 of 120, each with a new title of 60 characters or fewer. AP4 found no escalation pivot or comment close in any slot, so all 120 need rewrite (43 critical, 64 high, 13 medium). These are the agent's own counts. Not re-checked.

**Failed or open (reported)**
- Art Institute of Chicago: every request blocked (403), dropped. The Met's v1 search is retired (410); the lead used v1.1. Wikimedia rate-limits (429).
- Red: the Lalibela photo is modern. R08 split right is a prince, not a monk. No Friedrich, no Ge'ez scripture. Heroes are mostly portrait. Dark open space not checked.
- Yellow: no clean 17th-century optics plate, no usable Nabta Playa photo, no Ibn al-Haytham eye manuscript. Ibn Tulun and Al-Azhar gave only minbar panels and modern photos.
- Yellow not ready to upload (worker). C1 is flagged for nudity. C1 to C3 show art not in the film. 15 BnF pictures are licensed for non-commercial use only, on a channel that earns ads. Not fixed on record.
- The French page highlight starts about 6 seconds before the quote is spoken. Fixing it needs a compiler change (worker).
- Narration still sounds synthetic to the listening check, Earshot (worker).
- About 165 tile rejections (lead, earlier): mostly modern photos shown as old art, plus watermarks and text banners. Not linked to the new sets on record.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn storyboard frames "garbage". Script line "What kind of slop is that?". McDonald's dot strip "the worst looking thing ive ever seen". Palette sheet "Just like some slideshows. 2017".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed. Not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none. No newest film run listed. The 25 Nov pages report one-minute films, but no such run is on disk now, so they are not counted here.
- Yellow film render status: not on record.
- Picture sets on disk, per the lead: Red, Yellow and Orange, 12 each, each with a manifest.
- Voice: Ambi's 15 Dec order (all seals on abv_v9) is not carried out in the code. Commit af9e7b7f adds the ABV V9 training pipeline. Commit 62609b27 backports five Colab A100 training fixes. Whether either changes the defaults is not on record. The code still defaults Orange and Yellow to Fish Drama 3 in three places.
- Rust: 53,993 lines in 11 crates. Skills: 60.
- Design-system libraries on disk: 17 entries, including brand, fonts, house, kits, looks, palettes and proof.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0.
- Ambi's decision (13 Dec, via TEHUTI): the fleet learns what each screen is for before any redesign.
- No browser test of the web app on record.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- Juju Lite (Mac): always-on LaunchAgent (PR 261, 15 Dec). A studio node runs while the Mac is closed (commit 88d997c1, 17 Dec). One-click Windows and Mac launchers (commit 0230df15, 16 Dec). Verified 8 MB chunked MP4 downloads (PR 276, 19 Dec). All by title only, not tested here.
- PRs 277 to 286, by title only, not tested here: a DeepSeek V4.1-Flash harness with a self-learning loop (277); a SEALS 1.5.0 test lab (278); six archetypes and a 462-row Notion table (279); a 360-slot continuity plan (280); the Wave 1A craft bible (281); Colab training fixes (282); a perpetual 360-script locator CLI (283); hard-cut default, word highlights, six DeepSeek-proof gates and a motion audit (284); seals-150 DNA autopsy, 3-seal split and 360-vault audit (285); an Ardia-first browser and computer-use bridge with per-Seal isolation (286).
- No Mac app build on record.

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Transcripts written in the last 10 minutes: 0. Mac load: 37, 39, 34. The cause is not on record.
- Lead: last message 04:36, Orange set complete. Nothing since.
- TEHUTI: its session logged a stop at 09:09 after writing the YellowSeal audit. No later report on record.

## Money spent on services

Total $53.6322 over 15,547 calls.

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT). Cause of failures not on record.
- DeepSeek $11.1571 (7,357 ok, 24 failed; last ok 20 Dec 01:26 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT). Balance −CA$4.67, read 9 Dec.
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger. No pause status on record.

## Broken, blocked or open

- PR checks: every PR in the list (225 to 286) shows FAILURE and SKIPPED. Cause not confirmed. PR 282 merged four seconds after it opened. PRs 283 to 286 merged with checks at FAILURE. PR 286 merged about three and a half minutes after it opened.
- Not tested: main head 62609b27 and every PR after 261. No check on record passes.
- Main-line mismatch: the PR list shows 283 to 286 merged; the main commit list does not. The count still reads 58 merged.
- Inworld: 36 failures, cause not on record.
- Mac load 37, 39, 34: cause not on record.
- YellowSeal: 120 slots flagged, none rewritten. The counts are the auditor's own.
- Yellow: not ready to upload (worker).
- Red: Lalibela photo modern; R08 split right is a prince; Friedrich and Ge'ez scripture missing.
- Orange: O01 split left and O06 split left are weak fits. No review request on record.
- Voice: Ambi's 15 Dec order is not carried out in the code. Whether the new commits change the defaults is not on record.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker says it cannot upload until the thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: C1 is flagged for nudity, and C1 to C3 show art not in the film. Remake or retire.
3. The 15 BnF pictures: clear the licence, or swap them out.
4. Red set: review before packaging (lead, 04:04). Decide on the Lalibela photo: keep it, or replace it with a historical source.
5. Orange and Yellow sets: review. Ambi has judged none of the three sets.
6. Ambi's 15 Dec order (all seals on abv_v9): not carried out in the code.
7. YellowSeal audit: 120 slots flagged, no rewrites started. Decide whether to start them.























# Sheet of 10:21 EAT, Sun 20 Dec 2026

## Changed since the last sheet

As of 10:21 EAT, Sun 20 Dec 2026. Last sheet: 08:19 EAT, same day.

- Pull requests: 0 open, 58 merged, 2 closed. The count is unchanged. The list now runs 225 to 284. 223 and 224 dropped out, and 283 and 284 came in.
- PR 283 (perpetual 360-script locator CLI) shows merged at 09:46 EAT. PR 284 (hard-cut default, accessible word highlights, 6 DeepSeek-proof gates, motion audit) shows merged at 09:51 EAT. The list times are UTC. The main commit list does not show either PR. Its head is still 62609b27 (08:16). Not reconciled.
- TEHUTI wrote a YellowSeal audit of all 120 scripts at 09:09 EAT (day log). Ambi asked for it. It flags every slot. No rewrites started.
- Paid calls: 15,535 and $53.3593 (last sheet: 15,516 and $52.8834). Inworld added 19 ok calls and $0.4759. Its last ok call was 09:58 EAT.
- Mac load (1, 5, 15 min): 3, 3, 6. The last sheet had 2, 2, 3.
- No new lead message since 04:36. No worker report except TEHUTI's.
- Unchanged: finish check 1 of 23. No whole-film runs on disk. Transcripts written in the last 10 minutes: 0. Logged attempts: 628 kept, 77 reverted, 55 inconclusive. The live agent page did not answer.

## What worked and what failed

"Reported" means the lead or a worker said it. Ambi has judged none of the picture sets.

**Worked (reported)**
- Red set: 12 JPEGs, each at least 1000×700 (lead, 04:04). The lead says several slots are weak or off-brief.
- Yellow set: 12 JPEGs, each at least 1000×700 (lead, 04:16). Y08 split right is Béni Hasan, not Cairo. Y08 hero 2 (1024 px) and split left (1159 px) are under 1200 px.
- Orange set: 12 JPEGs, each at least 1000×700 (lead, 04:36). O01 split left and O06 split left are marked WEAK FIT. O01 split right is a gold coin. O06 hero 2 is a papal hall. O07 split right is an 18th-century Bengal court. The O07 heroes are portrait or near-square.
- Each set has a manifest with credit and source.
- YellowSeal audit (TEHUTI, 09:09): AP1 cold-open failures 96 of 120. AP2 AI tics 120 of 120. AP3 weak titles 54 of 120, each with a new title of 60 characters or fewer. AP4 found no escalation pivot or comment close in any slot, so all 120 need rewrite (43 critical, 64 high, 13 medium). These are the agent's own counts. Not re-checked.

**Failed or open (reported)**
- Art Institute of Chicago: every request blocked (403), dropped. The Met's v1 search is retired (410); the lead used v1.1. Wikimedia rate-limits (429).
- Red: the Lalibela photo is modern. R08 split right is a prince, not a monk. No Friedrich, no Ge'ez scripture. Heroes are mostly portrait. Dark open space not checked.
- Yellow: no clean 17th-century optics plate, no usable Nabta Playa photo, no Ibn al-Haytham eye manuscript. Ibn Tulun and Al-Azhar gave only minbar panels and modern photos.
- Yellow not ready to upload (worker). C1 is flagged for nudity. C1 to C3 show art not in the film. 15 BnF pictures are licensed for non-commercial use only, on a channel that earns ads. Not fixed on record.
- The French page highlight starts about 6 seconds before the quote is spoken. Fixing it needs a compiler change (worker).
- Narration still sounds synthetic to the listening check, Earshot (worker).
- About 165 tile rejections (lead, earlier): mostly modern photos shown as old art, plus watermarks and text banners. Not linked to the new sets on record.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn storyboard frames "garbage". Script line "What kind of slop is that?". McDonald's dot strip "the worst looking thing ive ever seen". Palette sheet "Just like some slideshows. 2017".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed. Not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none. No newest film run listed. The 25 Nov pages report one-minute films, but no such run is on disk now, so they are not counted here.
- Yellow film render status: not on record.
- Picture sets on disk, per the lead: Red, Yellow and Orange, 12 each, each with a manifest.
- Voice: Ambi's 15 Dec order (all seals on abv_v9) is not carried out in the code. Commit af9e7b7f adds the ABV V9 training pipeline. Commit 62609b27 backports five Colab A100 training fixes. Whether either changes the defaults is not on record. The code still defaults Orange and Yellow to Fish Drama 3 in three places.
- Rust: 53,993 lines in 11 crates. Skills: 60.
- Design-system libraries on disk: 17 entries, including brand, fonts, house, kits, looks, palettes and proof.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0.
- Ambi's decision (13 Dec, via TEHUTI): the fleet learns what each screen is for before any redesign.
- No browser test of the web app on record.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- Juju Lite (Mac): always-on LaunchAgent (PR 261, 15 Dec). A studio node runs while the Mac is closed (commit 88d997c1, 17 Dec). One-click Windows and Mac launchers (commit 0230df15, 16 Dec). Verified 8 MB chunked MP4 downloads (PR 276, 19 Dec). All by title only, not tested here.
- PRs 277 to 284, by title only, not tested here: a DeepSeek V4.1-Flash harness with a self-learning loop (277); a SEALS 1.5.0 test lab (278); six archetypes and a 462-row Notion table (279); a 360-slot continuity plan (280); the Wave 1A craft bible (281); Colab training fixes (282); a perpetual 360-script locator CLI (283); hard-cut default, word highlights, six DeepSeek-proof gates and a motion audit (284).
- No Mac app build on record.

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Transcripts written in the last 10 minutes: 0. Mac load: 3, 3, 6.
- Lead: last message 04:36, Orange set complete. Nothing since.
- TEHUTI: its session logged a stop at 09:09 after writing the YellowSeal audit. No later report on record.

## Money spent on services

Total $53.3593 over 15,535 calls.

- Inworld $17.1055 (2,275 ok, 35 failed; last ok 20 Dec 09:58 EAT). Cause of failures not on record.
- DeepSeek $11.1571 (7,357 ok, 24 failed; last ok 20 Dec 01:26 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT). Balance −CA$4.67, read 9 Dec.
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger. No pause status on record.

## Broken, blocked or open

- PR checks: every PR in the list (225 to 284) shows FAILURE and SKIPPED. Cause not confirmed. PR 282 merged four seconds after it opened. PRs 283 and 284 merged with checks at FAILURE.
- Not tested: main head 62609b27 and every PR after 261. No check on record passes.
- Main-line mismatch: the PR list shows 283 and 284 merged; the main commit list does not.
- Inworld: 35 failures, cause not on record.
- YellowSeal: 120 slots flagged, none rewritten. The counts are the auditor's own.
- Yellow: not ready to upload (worker).
- Red: Lalibela photo modern; R08 split right is a prince; Friedrich and Ge'ez scripture missing.
- Orange: O01 split left and O06 split left are weak fits. No review request on record.
- Voice: Ambi's 15 Dec order is not carried out in the code. Whether the new commits change the defaults is not on record.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker says it cannot upload until the thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: C1 is flagged for nudity, and C1 to C3 show art not in the film. Remake or retire.
3. The 15 BnF pictures: clear the licence, or swap them out.
4. Red set: review before packaging (lead, 04:04). Decide on the Lalibela photo: keep it, or replace it with a historical source.
5. Orange and Yellow sets: review. Ambi has judged none of the three sets.
6. Ambi's 15 Dec order (all seals on abv_v9): not carried out in the code.
7. YellowSeal audit: 120 slots flagged, no rewrites started. Decide whether to start them.
























# Sheet of 08:19 EAT, Sun 20 Dec 2026

## Changed since the last sheet

As of 08:19 EAT, Sun 20 Dec 2026. Last sheet: 06:18 EAT, same day.

- Pull requests: 0 open, 58 merged, 2 closed. The last sheet had 1 open and 57 merged.
- PR 281 (Wave 1A craft bible and OrangeSeal-only gates) was open at 06:18. It merged at 06:32.
- PR 282 (backport of five live Colab A100 training fixes) merged at 08:16, four seconds after it opened.
- The merged count does not match the list, which shows 282 merged too. Not reconciled.
- Main head is now 62609b27 (08:16). The last sheet's 1a10bf7d is superseded.
- Mac load (1, 5, 15 min): 2, 2, 3. The last sheet had 4, 6, 12.
- No new message from the lead since 04:36. No worker report on record.
- Unchanged: paid calls 15,516, $52.8834. Finish check 1 of 23. No whole-film runs on disk. Transcripts written in the last 10 minutes: 0. Logged attempts 628 kept, 77 reverted, 55 inconclusive. The live agent page did not answer.

## What worked and what failed

"Reported" means the lead or a worker said it. Ambi has judged none of the picture sets.

**Worked (reported)**
- **Red set:** 12 JPEGs, each at least 1000×700 (lead, 04:04). The lead says several slots are weak or off-brief.
- **Yellow set:** 12 JPEGs, each at least 1000×700 (lead, 04:16). Y04 hero 2 is an object photo, not an optics plate. Y08 split right is Béni Hasan in Middle Egypt, not Cairo. Y08 hero 2 (1024 px) and split left (1159 px) are under 1200 px.
- **Orange set:** 12 JPEGs, each at least 1000×700 (lead, 04:36). Weak fits: O01 split left and O06 split left. O01 split right is a gold coin. O06 hero 2 is a papal hall, not a senate. O07 split right is an 18th-century Bengal court, not an Abbasid caliph. The O07 heroes are portrait or near-square.
- Each set has a manifest with credit and source.

**Failed or open (reported)**
- Art Institute of Chicago: every request blocked (403). Dropped (lead). The Met's v1 search is retired (410); the lead used v1.1. Wikimedia rate limits (429).
- Red: the Lalibela photo is modern. R08 split right is a prince, not a monk. No Friedrich, no Ge'ez scripture. Heroes are mostly portrait. Dark open space not checked.
- Yellow: no clean 17th-century optics plate. No usable Nabta Playa photo. No Ibn al-Haytham eye manuscript. Ibn Tulun and Al-Azhar gave only minbar panels and modern photos.
- Yellow not ready to upload (worker). C1 is flagged for nudity. C1 to C3 show art not in the film. 15 BnF pictures are licensed for non-commercial use only, on a channel that earns ads. Not fixed on record.
- The French page highlight starts about 6 seconds before the quote is spoken. Fixing it needs a compiler change (worker).
- Narration still sounds synthetic to the listening check, Earshot (worker).
- About 165 tile rejections (lead, earlier): mostly modern photos shown as old art, plus watermarks and text banners. Not linked to the new sets on record.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn storyboard frames "garbage". Script line "What kind of slop is that?". McDonald's dot strip "the worst looking thing ive ever seen". Palette sheet "Just like some slideshows. 2017".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed. Not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none. No newest film run listed.
- Render status of the Yellow film: not on record in this sheet.
- Picture sets on disk per the lead: Red, Yellow and Orange, 12 each, each with a manifest.
- Voice: Ambi's 15 Dec order (all seals on abv_v9) is not carried out in the code. Commit af9e7b7f adds the ABV V9 training pipeline. Commit 62609b27 backports five Colab A100 training fixes. Whether either changes the defaults is not on record. The code still defaults Orange and Yellow to Fish Drama 3 in three places.
- Rust: 53,993 lines in 11 crates. Skills: 60.
- Design-system libraries on disk: 17 entries, including brand, fonts, house, kits, looks, palettes, proof and proto.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0.
- Ambi's decision (13 Dec, via TEHUTI): the fleet learns what each screen is for before any redesign.
- No browser test of the web app is on record.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- Juju Lite (Mac) runs as an always-on LaunchAgent (PR 261, 15 Dec). A studio node runs while the Mac is closed (commit 88d997c1, 17 Dec). One-click Windows and Mac launchers (commit 0230df15, 16 Dec). Verified 8 MB chunked MP4 downloads (PR 276, 19 Dec). All by title only. Not tested here.
- PRs 277 to 282, by title only, not tested here: a DeepSeek V4.1-Flash harness with a self-learning loop; a SEALS 1.5.0 test lab; six archetypes and a 462-row Notion table; a 360-slot continuity plan; a Colab A100 queue packager (280); the Wave 1A craft bible (281); the Colab training fixes (282).
- No Mac app build on record.

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Transcripts written in the last 10 minutes: 0. Mac load is 2, 2, 3.
- Lead: last message 04:36, Orange set complete. Nothing since.
- Worker: no report on record.

## Money spent on services

Total $52.8834 over 15,516 calls. Unchanged.

- Inworld $16.6296 (2,256 ok, 35 failed; last ok 20 Dec 01:58 EAT). Cause of failures not on record.
- DeepSeek $11.1571 (7,357 ok, 24 failed; last ok 20 Dec 01:26 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT). Balance −CA$4.67, read 9 Dec.
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger. No pause status on record.

## Broken, blocked or open

- PR checks: every PR in the list (223 to 282) shows FAILURE and SKIPPED. Cause not confirmed. PR 282 merged four seconds after it opened, with its checks at FAILURE.
- Not tested: main head 62609b27 and every PR after 261. No check on record passes.
- Inworld: 35 failures. Cause not on record.
- Yellow: not ready to upload (worker), for the reasons above.
- Red: Lalibela photo modern; R08 split right is a prince; Friedrich and Ge'ez scripture missing.
- Orange: O01 split left and O06 split left are weak fits. No review request on record.
- Voice: Ambi's 15 Dec order is not carried out in the code. Whether the new commits change the defaults is not on record.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker says it cannot upload until the thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: C1 is flagged for nudity, and C1 to C3 show art not in the film. Remake or retire.
3. The 15 BnF pictures: clear the licence, or swap them out.
4. Red set: review before packaging (lead, 04:04). Decide on the Lalibela photo: keep it, or replace it with a historical source.
5. Orange and Yellow sets: review. Ambi has judged none of the three sets.
6. Ambi's 15 Dec order (all seals on abv_v9): not carried out in the code.

























# Sheet of 06:18 EAT, Sun 20 Dec 2026

## Changed since the last sheet

As of 06:18 EAT, Sun 20 Dec 2026. Last sheet: 04:16 EAT, same day.

- GitHub answers again. Pull requests: 1 open, 57 merged, 2 closed. The last sheet had 58 merged, and the cause of the drop is not on record.
- PR 281 is open. It opened 03:17 with the title "Wave 1A 144-frame REAV Craft Bible (Laws 11–13) & OrangeSeal-Only Gates" (+715, −17). Its check is FAILURE.
- PR 280 is merged. Its checks are now on record as FAILURE and SKIPPED. The last sheet had none.
- Main head is still 1a10bf7d.
- The lead's newest message is 04:36, not 04:16. It reports the Orange picture set complete. The two slots that were empty at 04:13 are filled.
- Mac load (1, 5, 15 min): 4, 6, 12. The last sheet had 4, 4, 3.
- Unchanged: paid calls 15,516, $52.8834. Finish check 1 of 23. No whole-film runs on disk. Transcripts written in the last 10 minutes: 0. Logged attempts: 628 kept, 77 reverted, 55 inconclusive. The live agent page did not answer.

## What worked and what failed

"Reported" means the lead or a worker said it. Ambi has judged none of the picture sets.

**Worked (reported)**
- **Red set:** 12 JPEGs, each at least 1000×700 by the lead's size check (04:04). The lead says several slots are weak or off-brief.
- **Yellow set:** 12 JPEGs, all at least 1000×700 (04:16). The lead flags Y04 hero 2 as an object photo, not an optics plate. Y08 split right is Béni Hasan in Middle Egypt, not Cairo. Y08 hero 2 (1024 px wide) and split left (1159 px) are under 1200 px.
- **Orange set:** 12 JPEGs, all at least 1000×700 (04:36). The lead flags O01 split left and O06 split left as weak fits. O01 split right is a gold coin. O06 hero 2 is a papal hall, not a senate. O07 split right is an 18th-century Bengal court, not an Abbasid caliph. The O07 heroes are portrait or near-square.
- **Yellow render (worker, 19 Dec 03:59):** the worker reports both automatic checks pass before and after the render, with 0 black flashes and 0 frozen moments. Not confirmed on disk.

**Failed or open**
- Art Institute of Chicago: every request blocked (403). Dropped (lead).
- Met v1 search retired (410). The lead used v1.1.
- Wikimedia rate limits (429). One Cleveland download was cut short and retried (lead).
- Red gaps (lead): the Lalibela photo is modern. R08 split right is a prince, not a monk. No Friedrich, no Ge'ez scripture. Heroes are mostly portrait. Dark open space not checked.
- Yellow gaps (lead): no clean 17th-century optics plate. No usable Nabta Playa photo. No Ibn al-Haytham eye manuscript. Ibn Tulun and Al-Azhar gave only minbar panels and modern photos.
- Yellow not ready to upload (worker). C1 is flagged for nudity. C1 to C3 show art not in the film. 15 French national library (BnF) pictures are licensed for non-commercial use only, on a channel that earns ads. Not fixed on record.
- The French page highlight starts about 6 s before the quote is spoken. Fixing it needs a compiler change (worker).
- Narration still sounds synthetic to the listening check, Earshot (worker).
- Voice was sped up 4% for chapters 1 to 6 before the Yellow render (worker).
- About 165 tile rejections (lead, earlier): mostly modern photos shown as old art, plus watermarks and text banners. The new sets are not linked to these on record.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn storyboard frames "garbage". Script line "What kind of slop is that?". McDonald's dot strip "the worst looking thing ive ever seen". Palette sheet "Just like some slideshows. 2017".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed. Not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none. No newest film run listed.
- Yellow render reported done 03:59 on 19 Dec (worker). Not confirmed on disk. The lead calls the build W4, the worker W5.
- Beat count: 133 (lead) against 153 (worker, 16 Dec). Not reconciled.
- The lead's last report on the Acts 1 to 2 swapper was 04:12 on 19 Dec. Its state is unknown.
- Picture sets on disk per the lead: Red 12, Yellow 12, Orange 12. Each has a manifest with credit and source.
- Rust: 53,993 lines in 11 crates. Skills: 60.
- Design-system libraries on disk: 17 entries, including brand, fonts, house, kits, looks, palettes, proof and proto.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0.
- Ambi's decision (13 Dec, via TEHUTI): the fleet learns what each screen is for before any redesign.
- Juju Lite 1.4.3 PRs 261 to 276 merged 15 to 19 Dec, by title only. Not tested in a browser here. They cover an always-on studio node that runs while the Mac is closed, a private tunnel and relay, a file-leak fix, a YouTube Guide with 27 screenshots and 6 GIFs, a scroll-reset fix, and verified 8 MB chunked MP4 downloads.
- PRs 277 to 280, by title only: a DeepSeek V4.1-Flash harness with a self-learning loop and FLAC auto-archive; a SEALS 1.5.0 CTR test lab; six SEALS 1.5.0 archetypes and a 462-row Notion table; a 360-slot continuity plan.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- Mac: Juju Lite runs as an always-on LaunchAgent (PR 261, 15 Dec). One-click Windows and Mac launchers (commit 0230df15, 16 Dec). Zero-zip Windows setup (PR 264). Studio Direct Vault MP4 download (PR 263). All by title only.
- No Mac app build on record.

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Transcripts written in the last 10 minutes: 0. Mac load is 4, 6, 12.
- The lead: work from 03:19 to 04:36 on 20 Dec on picture sourcing for Red, Yellow and Orange. No message since 04:36.
- Worker: no report since the Yellow render (03:59, 19 Dec).

## Money spent on services

Total $52.8834 over 15,516 calls. Unchanged.

- Inworld $16.6296 (2,256 ok, 35 failed; last ok 20 Dec 01:58 EAT). Cause of failures not on record.
- DeepSeek $11.1571 (7,357 ok, 24 failed; last ok 20 Dec 01:26 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT). Balance −CA$4.67, read 9 Dec.
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger. No pause status on record.

## Broken, blocked or open

- PRs: PR 281 shows check FAILURE. PRs 222 to 280 show FAILURE and SKIPPED. Cause not confirmed.
- Not tested: main head 1a10bf7d and every PR after 261. No check on record passes.
- Inworld: 35 failures. Cause not on record.
- Mac load rose on the 15-minute figure to 12. The cause of that rise and of 0 transcripts is not on record.
- Yellow: not ready to upload (C1 nudity flag, C1 to C3 thumbnails, 15 BnF pictures). Render not confirmed on disk.
- Red: Lalibela photo modern, one figure a prince, two requested subjects missing.
- Orange: two weak fits (O01 split left, O06 split left). No review request on record.
- Voice: the code still defaults Orange and Yellow to Fish Drama 3 in three places. Ambi's 15 Dec order (all seals on abv_v9) is not carried out in the code. Commit af9e7b7f adds the training pipeline. Whether it changes these defaults is not on record.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker says it cannot upload until the thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: C1 is flagged for nudity, and C1 to C3 show art not in the film. Remake or retire.
3. The 15 BnF pictures: clear the licence, or swap them out.
4. Red set: review before packaging (lead, 04:04). Decide on the Lalibela photo: keep it, or replace it with a historical source.
5. Ambi's 15 Dec order (all seals on abv_v9): not carried out in the code.


























# Sheet of 04:16 EAT, Sun 20 Dec 2026

## Changed since the last sheet

As of 04:16 EAT, Sun 20 Dec 2026. Last sheet: 02:14 EAT, same day.

- One new commit on main: 1a10bf7d (20 Dec 03:07), PR 280, "360-slot continuity plan, SEALS 1.5.0 dedup validator, and Colab A100 queue packager". Main head is now 1a10bf7d. It was 5392560b. Checks not on record. Not tested.
- GitHub did not answer, so the PR count is unknown now. Last known (02:14): 0 open, 58 merged, 2 closed.
- The lead reports work from 03:19 to 04:16 on picture sourcing for three title sets: Red, Yellow and Orange. Red and Yellow are complete per the lead. Orange is partly done. Details below.
- Mac load (1, 5, 15 min): 4, 4, 3. It was 5, 8, 11.
- Paid calls: 15,516, $52.8834. Unchanged.
- Unchanged: agent transcripts written in the last 10 minutes: 0. Finish check 1 of 23. No whole-film runs on disk. Logged attempts 628 kept, 77 reverted, 55 inconclusive. The live agent page did not answer.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked (reported)**
- Red picture set: 12 JPEGs, each at least 1000×700 by the lead's size check. The lead says several slots are weak or off-brief and asked for review before packaging.
- Yellow picture set: 12 JPEGs, all past the same size check. The lead flags: Y04 hero 2 is an object photo, not an optics plate. Y08 split right is Middle Egypt, not Cairo. Y08 hero 2 and split left are under 1200 px wide.
- Orange: O07 picks made (lead). O07 split right is Mughal-style, not a caliph. O06 split left is a carved seal, not a bamboo slip.
- Yellow render, worker (19 Dec 03:59): both automatic checks pass before and after the render. 0 black flashes, 0 frozen moments. Not confirmed on disk.

**Failed or open**
- Art Institute of Chicago: every request blocked (403, Cloudflare). Dropped (lead).
- Met v1 search retired (410). v1.1 used (lead).
- Wikimedia rate limits (429). One Cleveland download cut short (lead).
- Orange: O01 split left and O06 split right were empty at 04:13. A re-run with retries is planned. Not reported done.
- Red gaps (lead): the Lalibela photo is modern. The R08 split right figure is a prince, not a monk. No Friedrich and no Ge'ez scripture. Heroes are mostly portrait, not landscape. Dark open space not checked.
- Yellow gaps (lead): no clean 17th-century optics plate. No usable Nabta Playa photo. Ibn al-Haytham's eye manuscript not found. Ibn Tulun and Al-Azhar gave only minbar panels and modern photos.
- Yellow not ready to upload (worker). C1 flagged for nudity. C1 to C3 show art not in the film. 15 French national library (BnF) pictures are licensed for non-commercial use only, on a channel that earns ads. Not fixed on record.
- The French page highlight starts about 6 s before the quote is spoken. Fixing it needs a compiler change (worker).
- Narration still sounds synthetic to the listening check, Earshot (worker).
- Voice was sped up 4% for chapters 1 to 6 before the Yellow render (worker).
- About 165 tile rejections (lead): mostly modern photographs shown as old art, plus watermarks and text banners. The new sets are not linked to these on record.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn storyboard frames "garbage". Script line "What kind of slop is that?". McDonald's dot strip "the worst looking thing ive ever seen". Palette sheet "Just like some slideshows. 2017".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed. Not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none. Newest film run: none listed.
- Yellow render reported done 03:59 on 19 Dec (worker). Not confirmed on disk. Build named W4 by the lead and W5 by the worker.
- Beat count: 133 (lead) against 153 (worker, 16 Dec). Not reconciled.
- The lead's last report before today was 04:12 on 19 Dec, when the Acts 1 to 2 swapper was running. Its state is unknown.
- Picture sets on disk per the lead: Red 12, Yellow 12, Orange partial. Each has a manifest with credit and source.
- Rust: 53,993 lines in 11 crates. Skills: 60.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0.
- Ambi's decision (13 Dec, via TEHUTI): the fleet learns what each screen is for before any redesign.
- Juju Lite 1.4.3 PRs 261 to 276 merged 15 to 19 Dec, by title only, not tested in a browser here. They cover a studio node that runs while the Mac is closed, a private tunnel and relay, a file-leak fix, a YouTube Guide with 27 screenshots and 6 GIFs, a scroll-reset fix, and verified 8 MB chunked MP4 downloads.
- PRs 277 to 280, by title only: a DeepSeek V4.1-Flash harness with a self-learning loop and FLAC auto-archive; a SEALS 1.5.0 CTR test lab; six SEALS 1.5.0 archetypes and a 462-row Notion table; and the 360-slot continuity plan.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- Mac: Juju Lite runs as an always-on LaunchAgent (PR 261, 15 Dec). One-click Windows and Mac launchers (commit 0230df15, 16 Dec). Zero-zip Windows setup (PR 264). Studio Direct Vault MP4 download (PR 263). All by title only.
- No Mac app build on record.

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Agent transcripts written in the last 10 minutes: 0. Mac load is 4, 4, 3.
- The lead reports work from 03:19 to 04:16 on 20 Dec, its newest message at 04:16.
- Worker: no report on record since the Yellow render (03:59, 19 Dec).

## Money spent on services

Total $52.8834 over 15,516 calls. Unchanged since 02:14.

- Inworld $16.6296 (2,256 ok, 35 failed; last ok 20 Dec 01:58 EAT). Cause of failures not on record.
- DeepSeek $11.1571 (7,357 ok, 24 failed; last ok 20 Dec 01:26 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT; balance −CA$4.67, read 9 Dec).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger. No pause status on record.

## Broken, blocked or open

- PRs: GitHub did not answer. Last known: every PR, including 277 to 279, showed checks FAILURE and SKIPPED. Cause not confirmed. No checks on record for PR 280.
- Not tested: main head 1a10bf7d and every PR after 261. No check on record passes.
- Inworld: 35 failures. Cause not on record.
- Mac load is falling. The cause of the earlier rise and of 0 transcripts is not on record.
- Yellow: not ready to upload (C1 nudity flag, C1 to C3 thumbnails, 15 BnF pictures). Render not confirmed on disk.
- Orange picture set incomplete: two slots empty at 04:13.
- Red set: Lalibela photo modern, one figure a prince, two requested subjects missing.
- Voice: the code still defaults Orange and Yellow to Fish Drama 3 in three places. Ambi's 15 Dec order (all seals on abv_v9) is not carried out in the code. Commit af9e7b7f adds the training pipeline; whether it changes these defaults is not on record.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker says it cannot upload until the thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: C1 is flagged for nudity, and C1 to C3 show art not in the film. Remake or retire.
3. The 15 BnF pictures: clear the licence, or swap them out.
4. Red picture set: review before packaging (lead, 04:04). Decide on the Lalibela photo: keep it, or replace it with a historical source.
5. Ambi's 15 Dec order (all seals on abv_v9): not carried out in the code.



























# Sheet of 02:14 EAT, Sun 20 Dec 2026

## Changed since the last sheet

As of 02:14 EAT, Sun 20 Dec 2026. Last sheet: 00:13 EAT, same day.

- Four commits on main since the last sheet, newest first: 5392560b (01:53), 2fde3893 (01:49), af9e7b7f (01:36), a7ed99a6 (01:30). Main head is now 5392560b. It was 37d5523f.
- PR 277 (DeepSeek V4.1-Flash harness, a self-learning loop, FLAC auto-archive), PR 278 (SEALS 1.5.0 CTR test lab), and PR 279 (six SEALS 1.5.0 archetypes and a 462-row Notion table) are merged.
- Commit af9e7b7f has no PR number. It adds the ABV V9 voice training pipeline and a resumable batch voicer for 90 scripts. Whether it changes the Fish Drama 3 defaults is not on record.
- Paid calls: 15,516, $52.8834. It was 15,413 and $50.9953: 103 calls and $1.8881 more.
- Mac load (1, 5, 15 min): 5, 8, 11. It was 2, 2, 3.
- Agent transcripts written in the last 10 minutes: 0.
- Unchanged: 0 PRs open, 58 merged, 2 closed. Finish check 1 of 23. No whole-film runs on disk. The live agent page did not answer.
- Messages, worker reports and day log: none.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked (reported)**
- Yellow render, worker: both automatic checks pass before and after the render. 0 black flashes, 0 frozen moments.
- Juju Lite 1.4.3 PRs carry fix titles. Judged by titles only, not tested here.

**Failed or open**
- Yellow is not ready to upload (worker). C1 is flagged for nudity. C1 to C3 show art that does not appear in the film. 15 French national library (BnF) pictures are licensed for non-commercial use only, on a channel that earns ads. Not fixed on record.
- French page: the highlight starts about 6 s before the quote is spoken. Fixing it needs a compiler change (worker).
- Narration still sounds synthetic to the listening check, Earshot (worker).
- Voice was sped up 4% for chapters 1 to 6 before the Yellow render (worker).
- About 165 tile rejections (lead): mostly modern photographs shown as old art, plus watermarks and text banners. No re-sourcing on record.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn storyboard frames "garbage". Script line "What kind of slop is that?". McDonald's dot strip "the worst looking thing ive ever seen". Palette sheet "Just like some slideshows. 2017".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed. Not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none. Newest film run: none listed.
- Yellow: render reported done 03:59 on 19 Dec (worker). Not confirmed on disk. Build named W4 by the lead and W5 by the worker.
- Beat count: 133 (lead) against 153 (worker, 16 Dec). Not reconciled.
- Last lead report: 04:12 on 19 Dec. The Acts 1 to 2 swapper was running then. Its state is unknown.
- Rust: 53,993 lines in 11 crates. Skills: 60.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0.
- Ambi's decision (13 Dec, via TEHUTI): the fleet learns what each screen is for before any redesign.
- Juju Lite 1.4.3 PRs 261 to 276 merged 15 to 19 Dec, by title only, not tested in a browser here. They cover a studio node that runs while the Mac is closed, a private tunnel and relay that keep the studio address fixed, a file-leak fix, a YouTube Guide with 27 screenshots and 6 GIFs, a scroll-reset fix, and verified 8 MB chunked MP4 downloads.
- New on 20 Dec, by title only: PRs 277 to 279 (AI harness, SEALS 1.5.0 archetypes).

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- Mac: Juju Lite runs as an always-on LaunchAgent (PR 261, 15 Dec). One-click Windows and Mac launchers (commit 0230df15, 16 Dec). Zero-zip Windows setup (PR 264). Studio Direct Vault MP4 download (PR 263). All by title only.
- No Mac app build on record.

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Agent transcripts written in the last 10 minutes: 0. Mac load is 5, 8, 11. Cause not on record.
- Logged attempts: 628 kept, 77 reverted, 55 inconclusive.
- Worker: no report on record since the Yellow render was reported done (03:59, 19 Dec).
- Lead: no report on record since 04:12, 19 Dec.

## Money spent on services

Total $52.8834 over 15,516 calls. Last sheet: $50.9953 over 15,413.

- Inworld $16.6296 (2,256 ok, 35 failed; last ok 20 Dec 01:58 EAT). It was $14.7437. Most of the rise.
- DeepSeek $11.1571 (7,357 ok, 24 failed; last ok 20 Dec 01:26 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT; balance −CA$4.67, read 9 Dec).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger. No pause status on record.

## Broken, blocked or open

- Every PR, including 277 to 279, shows checks FAILURE and SKIPPED. Cause not confirmed.
- Not tested: main head 5392560b and every PR after 261. No check on record passes.
- Inworld failures rose from 15 to 35 since the last sheet. Cause not on record.
- Mac load is rising while no transcripts are written and the running agents are unknown.
- Yellow: not ready to upload (C1 nudity flag, C1 to C3 thumbnails, 15 BnF pictures). Render not confirmed on disk.
- Voice: the code still defaults Orange and Yellow to Fish Drama 3 in three places. Ambi's 15 Dec order (all seals on abv_v9) is not carried out in the code.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker says it cannot upload until the thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: C1 is flagged for nudity, and C1 to C3 show art not in the film. Remake or retire.
3. The 15 BnF pictures: clear the licence, or swap them out.
4. Ambi's 15 Dec order (all seals on abv_v9): not carried out in the code.




























# Sheet of 00:13 EAT, Sun 20 Dec 2026

## Changed since the last sheet

As of 00:13 EAT, Sun 20 Dec 2026. Last sheet: 22:12 EAT, Sat 19 Dec. No new messages, worker reports or day-log entries since then. The day log is still empty.

- **Mac load (1, 5, 15 min):** 2, 2, 3. It was 3, 3, 3. This is the only fact that changed.
- **Main head** is still 37d5523f (19 Dec 15:48). No new commits.
- **Pull requests:** 0 open, 58 merged, 2 closed (238 and 239). Every PR still shows checks FAILURE and SKIPPED.
- **Paid calls:** 15,413, $50.9953. Unchanged.
- **Agent transcripts written in the last 10 minutes:** 0. Unchanged.
- **Finish check:** 1 of 23 clauses true. Not done. Unchanged.
- **Whole-film runs on disk:** none.
- **Live agent page:** did not answer. Running agents are unknown.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked (reported)**
- Yellow film, worker: both automatic checks pass before and after the render. 0 black flashes, 0 frozen moments. The first 35 s show 8 bright Japanese prints. Every window and book-page switch is a hard cut.
- Cutouts, worker, by eye on all 48 grid frames: each is a real portrait of a pre-1929 person the narration names.
- Overseer, judged by the lead: 54 new crops, 46 kept, 8 rejected. The Zhuangzi waterfall painting is out, because its rights cannot be proven. The Carus Laozi plate stays at 58 s. The Acts 3 to 4 re-crop is done.
- Juju Lite 1.4.3 PRs carry fix titles. Judged by titles only; not tested here.

**Failed or open**
- Yellow is not ready to upload (worker). C1 is flagged for nudity. C1 to C3 show art that does not appear in the film.
- 15 French national library (BnF) pictures are licensed for non-commercial use only, on a channel that earns ads. Not fixed on record.
- French page: the highlight starts about 6 s before the quote is spoken. Fixing it needs a compiler change (worker).
- The narration still sounds synthetic to the listening check, Earshot (worker).
- Voice was sped up 4% for chapters 1 to 6 before the Yellow render, so it is not untouched (worker).
- About 165 tile rejections (lead): mostly modern photographs shown as old art, plus watermarks and text banners. No re-sourcing on record.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn storyboard frames "garbage". Script line "What kind of slop is that?". McDonald's dot strip "the worst looking thing ive ever seen". Palette sheet "Just like some slideshows. 2017".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Whole-film runs on disk: none. Newest film run: none listed.
- No lead report on record since 04:12 on 19 Dec. The Acts 1 to 2 swapper was then still running. Its state is unknown.
- Two New York postcards from 1941 and 1944 (Newberry Library) cover the Goddard lines in chapter 7. The worker says each item's rights allow commercial use. There is no portrait of Goddard.
- Rulings made by the worker and lead, not Ambi: no Goddard portrait; the Fludd scene is his own engraved picture, with no cutout; a sunburst plate replaces the spectrum plate.
- Design-system libraries on disk: brand, camera motion, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes, proof, proto, and several work folders.

## Web app and rooms

- Rooms drawn: 0.
- Ambi's decision (13 Dec, via TEHUTI): the fleet learns what each screen is for before any redesign.
- Juju Lite 1.4.3 changes, judged by titles only, not tested in a browser here:
  - a studio node that works while the Mac is closed (PR 273, 17 Dec);
  - a permanent private tunnel (PR 272), and a relay that keeps the studio address fixed (PRs 269, 270);
  - a fix for a file leak that took the studio offline (PR 271);
  - a YouTube Guide with 27 screenshots and 6 walkthrough GIFs (PR 274, 18 Dec);
  - a scroll-reset fix (PR 275);
  - verified 8 MB chunked MP4 downloads with a byte-count guard (PR 276, 19 Dec).

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- Mac: Juju Lite as an always-on LaunchAgent (PR 261, 15 Dec). One-click Windows and Mac launchers (commit 0230df15, 16 Dec). Zero-zip Windows setup (PR 264, 16 Dec). Studio Direct Vault MP4 download and Upload Kit (PR 263, 16 Dec). All by title only.
- No Mac app build on record.

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Agent transcripts written in the last 10 minutes: 0. Mac load is 2, 2, 3.
- Logged attempts in the record: 628 kept, 77 reverted, 55 inconclusive.
- Worker: no report on record since the Yellow render was reported done (03:59, 19 Dec). Sample grids and the post-render gate are not on disk.
- Lead: no report on record since 04:12, 19 Dec.

## Money spent on services

Total $50.9953 over 15,413 calls. Unchanged.

- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok; last ok 9 Dec 10:35 EAT; balance −CA$4.67, read 9 Dec).
- Inworld $14.7437 (2,191 ok; last ok 15 Dec 20:32 EAT).
- WaveSpeed $0.288 (6 ok; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- No pause status on record.

## Broken, blocked or open

- Every PR shows checks FAILURE and SKIPPED. Cause not confirmed.
- Yellow: not ready to upload (C1 nudity flag, C1 to C3 thumbnails, 15 BnF pictures). Render not confirmed on disk. Build named W4 by the lead and W5 by the worker.
- Beat count: 133 (lead) against 153 (worker, 16 Dec). Not reconciled.
- Voice: the code still defaults Orange and Yellow to Fish Drama 3 in three places. Ambi's 15 Dec order (all seals on abv_v9) is not carried out in the code.
- Not tested: main head 37d5523f and the PRs after 261. No check on record passes.
- Running agents: unknown, because the live agent page did not answer.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker says it cannot upload until the thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: the worker flags C1 for nudity, and C1 to C3 show art not in the film. Remake or retire.
3. The 15 BnF pictures: clear the licence, or swap them out.
4. Ambi's 15 Dec order (all seals on abv_v9): not carried out in the code.





























# Sheet of 22:12 EAT, Sat 19 Dec 2026

## Changed since the last sheet

As of 22:12 EAT, Sat 19 Dec 2026. Last sheet: 20:11 EAT, same day. No new messages, worker reports or day-log entries since then. The day log is empty.

- **Main head** is still 37d5523f (19 Dec 15:48). No new commits.
- **Pull requests:** 0 open, 58 merged, 2 closed (238 and 239). Unchanged. Every PR still shows checks FAILURE and SKIPPED.
- **Paid calls:** 15,413, $50.9953. Unchanged.
- **Mac load (1, 5, 15 min):** 3, 3, 3. Unchanged.
- **Agent transcripts written in the last 10 minutes:** 0. Unchanged.
- **Finish check:** 1 of 23 clauses true. Not done. Unchanged.
- **Whole-film runs on disk:** none. Newest film runs: none listed.
- **Live agent page:** did not answer. Running agents are unknown.

Nothing in the facts changed between 20:11 and 22:12.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked (reported)**
- Yellow film, worker: both automatic checks pass before and after the render. 0 black flashes, 0 frozen moments. The first 35 s show 8 bright Japanese prints. Every window and book-page switch is a hard cut.
- Cutouts, worker, by eye on all 48 grid frames: each is a real portrait of a pre-1929 person the narration names.
- Overseer, judged by the lead: 54 new crops, 46 kept, 8 rejected. The Zhuangzi waterfall painting is out, because its rights cannot be proven. The Carus Laozi plate stays at 58 s. The Acts 3 to 4 re-crop is done.
- Juju Lite 1.4.3 PRs carry fix titles. Judged by titles only; not tested here.

**Failed or open**
- Yellow is not ready to upload (worker, 02:50). C1 is flagged for nudity. C1 to C3 show art that does not appear in the film.
- 15 French national library (BnF) pictures are licensed for non-commercial use only, on a channel that earns ads. Not fixed on record.
- French page: the highlight starts about 6 s before the quote is spoken. Fixing it needs a compiler change (worker).
- The narration still sounds synthetic to the listening check, Earshot (worker).
- Voice was sped up 4% for chapters 1 to 6 before the Yellow render, so it is not untouched (worker).
- About 165 tile rejections (lead, earlier): mostly modern photographs shown as old art, plus watermarks and text banners. No re-sourcing on record.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn storyboard frames "garbage". Script line "What kind of slop is that?". McDonald's dot strip "the worst looking thing ive ever seen". Palette sheet "Just like some slideshows. 2017".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Whole-film runs on disk: none.
- The Acts 1 to 2 swapper was still running at 04:12, the last lead report on record. Nothing later.
- Two New York postcards from 1941 and 1944 (Newberry Library) cover the Goddard lines in chapter 7. The worker says each item's rights allow commercial use. There is no portrait of Goddard.
- Rulings made by the worker and lead, not Ambi: no Goddard portrait; the Fludd scene is his own engraved picture, with no cutout; a sunburst plate replaces the spectrum plate.
- Design-system libraries on disk: brand, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes, proof, proto, and several work folders.

## Web app and rooms

- Rooms drawn: 0.
- Ambi's decision (13 Dec, via TEHUTI): the fleet learns what each screen is for before any redesign.
- Juju Lite 1.4.3 changes, judged by titles only, not tested in a browser here:
  - a studio node that works while the Mac is closed (PR 273, 17 Dec);
  - a permanent private tunnel (PR 272), and a relay that keeps the studio address fixed (PRs 269, 270);
  - a fix for a file leak that took the studio offline (PR 271);
  - a YouTube Guide with 27 screenshots and 6 walkthrough GIFs (PR 274, 18 Dec);
  - a scroll-reset fix (PR 275);
  - verified 8 MB chunked MP4 downloads with a byte-count guard (PR 276, 19 Dec).

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- Mac: Juju Lite as an always-on LaunchAgent (PR 261, 15 Dec). One-click Windows and Mac launchers (commit 0230df15, 16 Dec). Zero-zip Windows setup (PR 264, 16 Dec). Studio Direct Vault MP4 download and Upload Kit (PR 263, 16 Dec). All by title only.
- No Mac app build on record.

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Agent transcripts written in the last 10 minutes: 0. Mac load is 3, 3, 3.
- Worker: reported the Yellow render done at 03:59. Sample grids and the post-render gate were next. Neither is on disk.
- Lead: waiting on the Acts 1 to 2 swapper (04:12). Then one overseer pass, a final build and a render. None is on disk. No later report.

## Money spent on services

Total $50.9953 over 15,413 calls. Unchanged.

- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok; last ok 9 Dec 10:35 EAT; balance −CA$4.67, read 9 Dec).
- Inworld $14.7437 (2,191 ok; last ok 15 Dec 20:32 EAT).
- WaveSpeed $0.288 (6 ok; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- No pause status on record.

## Broken, blocked or open

- Every PR shows checks FAILURE and SKIPPED. Cause not confirmed.
- Yellow: not ready to upload (C1 nudity flag, C1 to C3 thumbnails, 15 BnF pictures). Render not confirmed on disk. Build named W4 by the lead and W5 by the worker.
- Beat count: 133 (lead) against 153 (worker, 16 Dec). Not reconciled.
- Voice: the code still defaults Orange and Yellow to Fish Drama 3 in three places. Ambi's 15 Dec order (all seals on abv_v9) is not carried out in the code.
- Not tested: main head 37d5523f and the PRs after 261. No check on record passes.
- Running agents: unknown, because the live agent page did not answer.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker says it cannot upload until the thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: the worker flags C1 for nudity, and C1 to C3 show art not in the film. Remake or retire.
3. The 15 BnF pictures: clear the licence, or swap them out.
4. Ambi's 15 Dec order (all seals on abv_v9): not carried out in the code.






























# Sheet of 20:11 EAT, Sat 19 Dec 2026

## Changed since the last sheet

As of 20:11 EAT, Sat 19 Dec 2026. Last sheet: 18:10 EAT, Sat 19 Dec 2026. No new messages, worker reports or day-log entries since then.

- **Main head** is still 37d5523f (19 Dec 15:48). No new commits.
- **Pull requests:** 0 open, 58 merged, 2 closed (238 and 239). Unchanged.
- **Checks:** every PR in the list still shows FAILURE and SKIPPED. No merged PR has a passing check on record.
- **Mac load (1, 5, 15 min):** 3, 3, 3 (was 2, 2, 2).
- **Agent transcripts written in the last 10 minutes:** 0. Unchanged.
- **Unchanged:** Rust 53,993 lines in 11 crates; finish check 1 of 23; whole-film runs on disk: none; rooms drawn: 0; APK built: 1; skills 60; decisions recorded: 0; logged attempts 628 kept, 77 reverted, 55 inconclusive; paid ledger $50.9953 over 15,413 calls.
- **Yellow film:** no render on disk. The 24:08 render the worker reported at 03:59 is not confirmed. The build name (W4 by the lead, W5 by the worker) and the beat count (133 by the lead, 153 by the worker) are still not reconciled.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked (reported)**
- Yellow film, worker: both automatic checks pass before and after the render. 0 black flashes, 0 frozen moments. The first 35 s show 8 bright Japanese prints. Every window and book-page switch is a hard cut.
- Cutouts, worker, by eye on all 48 grid frames: each is a real portrait of a pre-1929 person the narration names.
- Overseer, judged by the lead: 54 new crops, 46 kept, 8 rejected. The Zhuangzi waterfall painting is out, because its rights cannot be proven. The Carus Laozi plate stays at 58 s. The Acts 3 to 4 re-crop is done.
- Juju Lite 1.4.3 PRs carry fix titles. Judged by titles only; not tested here.

**Failed or open**
- Yellow is not ready to upload (worker, 02:50). The worker flags C1 for nudity. C1 to C3 show art that does not appear in the film. 15 French national library (BnF) pictures are licensed for non-commercial use only, on a channel that earns ads. Not fixed on record.
- French page: the highlight starts about 6 s before the quote is spoken. Fixing it needs a compiler change (worker).
- The narration still sounds synthetic to the listening check, Earshot (worker).
- Voice was sped up 4% for chapters 1 to 6 before the Yellow render, so it is not untouched (worker).
- About 165 tile rejections (lead, earlier): mostly modern photographs shown as old art, plus watermarks and text banners. No re-sourcing on record.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. Whole-film runs on disk: none.
- The Acts 1 to 2 swapper was still running at 04:12, the last lead report on record. Nothing later.
- Two New York postcards from 1941 and 1944 (Newberry Library) cover the Goddard lines in chapter 7. The worker says each item's rights allow commercial use. There is no portrait of Goddard.
- Rulings made by the worker and lead, not Ambi: no Goddard portrait; the Fludd scene is his own engraved picture, with no cutout; a sunburst plate replaces the spectrum plate.
- Design-system libraries on disk: brand, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, and several work-* folders.

## Web app and rooms

- Rooms drawn: 0.
- Ambi's decision (13 Dec, via TEHUTI): the fleet learns what each screen is for before any redesign.
- Juju Lite 1.4.3 changes, judged by titles only, not tested in a browser here:
  - a studio node that works while the Mac is closed (PR 273, 17 Dec);
  - a permanent private tunnel (PR 272) and a relay that keeps the studio address fixed (PRs 269, 270);
  - a fix for a file leak that took the studio offline (PR 271);
  - a YouTube Guide with 27 screenshots and 6 walkthrough GIFs (PR 274, 18 Dec);
  - a scroll-reset fix (PR 275);
  - verified 8 MB chunked MP4 downloads with a byte-count guard (PR 276, 19 Dec).

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- Mac: Juju Lite as an always-on LaunchAgent (PR 261, 15 Dec). One-click Windows and Mac launchers (commit 0230df15, 16 Dec). Zero-zip Windows setup (PR 264, 16 Dec). Studio Direct Vault MP4 download and Upload Kit (PR 263, 16 Dec). All by title only.
- No Mac app build on record.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Agent transcripts written in the last 10 minutes: 0. Mac load is 3, 3, 3.
- Worker: reported the Yellow render done at 03:59. Sample grids and the post-render gate were next. Neither is on disk.
- Lead: waiting on the Acts 1 to 2 swapper (04:12). Then one overseer pass, a final build and a render. None is on disk. No later report.

## Money spent on services

Total $50.9953 over 15,413 calls. Unchanged.

- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok; last ok 9 Dec 10:35 EAT; balance −CA$4.67, read 9 Dec).
- Inworld $14.7437 (2,191 ok; last ok 15 Dec 20:32 EAT).
- WaveSpeed $0.288 (6 ok; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- No pause status on record.

## Broken, blocked or open

- Every PR shows checks FAILURE and SKIPPED. Cause not confirmed.
- Yellow: not ready to upload (C1 nudity flag, C1 to C3 thumbnails, 15 BnF pictures). Render not confirmed on disk. Build named W4 by the lead and W5 by the worker.
- Beat count: 133 (lead) against 153 (worker, 16 Dec). Not reconciled.
- Voice: the code still defaults Orange and Yellow to Fish Drama 3 in three places. Ambi's 15 Dec order (all seals on abv_v9) is not carried out in the code.
- Not tested: main head 37d5523f and the PRs after 261. No check on record passes.
- Running agents: unknown, because the live agent page did not answer.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker says it cannot upload until the thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: the worker flags C1 for nudity, and C1 to C3 show art not in the film. Remake or retire.
3. The 15 BnF pictures: clear the licence, or swap them out.
4. Ambi's 15 Dec order (all seals on abv_v9): not carried out in the code.































# Sheet of 18:10 EAT, Sat 19 Dec 2026

## Changed since the last sheet

As of 18:10 EAT, Sat 19 Dec 2026. Last sheet: 16:08 EAT, Sat 19 Dec. No new messages, worker reports or day-log entries since then.

- **Main head** is still 37d5523f (19 Dec 15:48). No new commits.
- **Pull requests:** 0 open, 58 merged, 2 closed (238 and 239). The merge count now matches the PR list: 60 PRs from 217 to 276, minus the 2 closed. The mismatch in the last sheet is resolved.
- **Checks:** every PR in the list still shows FAILURE and SKIPPED. No merged PR has a passing check on record.
- **Mac load (1, 5, 15 min):** 2, 2, 2 (was 7, 6, 5). Agent transcripts written in the last 10 minutes: 0.
- **Unchanged:** Rust 53,993 lines in 11 crates; finish check 1 of 23; whole-film runs on disk: none; rooms drawn: 0; APK built: 1; skills 60; decisions recorded: 0; logged attempts 628 kept, 77 reverted, 55 inconclusive; paid ledger $50.9953 over 15,413 calls.
- **Yellow film:** no render on disk. The 24:08 render the worker reported at 03:59 is not confirmed. The build name (W4 by the lead, W5 by the worker) and the beat count (133 by the lead, 153 by the worker) are still not reconciled.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked (reported)**
- Yellow film, worker: both automatic checks pass before and after the render. 0 black flashes, 0 frozen moments. The first 35 s show 8 bright Japanese prints. Every window and book-page switch is a hard cut.
- Cutouts, worker, by eye on all 48 grid frames: each is a real portrait of a pre-1929 person the narration names.
- Overseer, judged by the lead: 54 new crops, 46 kept, 8 rejected. The Zhuangzi waterfall painting is out, because its rights cannot be proven. The Carus Laozi plate stays at 58 s. The Acts 3 to 4 re-crop is done.
- Juju Lite 1.4.3 PRs carry fix titles. Judged by titles only; not tested here.

**Failed or open**
- Yellow is not ready to upload (worker, 02:50). The worker flags C1 for nudity. C1 to C3 show art that does not appear in the film. 15 French national library (BnF) pictures are licensed for non-commercial use only, on a channel that earns ads. Not fixed on record.
- French page: the highlight starts about 6 s before the quote is spoken. Fixing it needs a compiler change (worker).
- The narration still sounds synthetic to the listening check, Earshot (worker).
- Voice was sped up 4% for chapters 1 to 6 before the Yellow render, so it is not untouched (worker).
- About 165 tile rejections (lead, earlier): mostly modern photographs shown as old art, plus watermarks and text banners. No re-sourcing on record.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. Whole-film runs on disk: none.
- The Acts 1 to 2 swapper was still running at 04:12, the last lead report on record. Nothing later.
- Two New York postcards from 1941 and 1944 (Newberry Library) cover the Goddard lines in chapter 7. The worker says each item's rights allow commercial use. There is no portrait of Goddard.
- Rulings made by the worker and lead, not Ambi: no Goddard portrait; the Fludd scene is his own engraved picture, with no cutout; a sunburst plate replaces the spectrum plate.
- Design-system libraries on disk: brand, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, and several work-* folders.

## Web app and rooms

- Rooms drawn: 0.
- Ambi's decision (13 Dec, via TEHUTI): the fleet learns what each screen is for before any redesign.
- Juju Lite 1.4.3 changes, judged by titles only, not tested in a browser here:
  - a studio node that works while the Mac is closed (PR 273, 17 Dec);
  - a permanent private tunnel (PR 272) and a relay that keeps the studio address fixed (PRs 269, 270);
  - a fix for a file leak that took the studio offline (PR 271);
  - a YouTube Guide with 27 screenshots and 6 walkthrough GIFs (PR 274, 18 Dec);
  - a scroll-reset fix (PR 275);
  - verified 8 MB chunked MP4 downloads with a byte-count guard (PR 276, 19 Dec).

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- Mac: Juju Lite as an always-on LaunchAgent (PR 261, 15 Dec). One-click Windows and Mac launchers (commit 0230df15, 16 Dec). Zero-zip Windows setup (PR 264, 16 Dec). Studio Direct Vault MP4 download and Upload Kit (PR 263, 16 Dec). All by title only.
- No Mac app build on record.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Agent transcripts written in the last 10 minutes: 0. Mac load is 2, 2, 2.
- Worker: reported the Yellow render done at 03:59. Sample grids and the post-render gate were next. Neither is on disk.
- Lead: waiting on the Acts 1 to 2 swapper (04:12). Then one overseer pass, a final build and a render. None is on disk. No later report.

## Money spent on services

Total $50.9953 over 15,413 calls. Unchanged.

- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok; last ok 9 Dec 10:35 EAT; balance −CA$4.67, read 9 Dec).
- Inworld $14.7437 (2,191 ok; last ok 15 Dec 20:32 EAT).
- WaveSpeed $0.288 (6 ok; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- No pause status on record.

## Broken, blocked or open

- Every PR shows checks FAILURE and SKIPPED. Cause not confirmed.
- Yellow: not ready to upload (C1 nudity flag, C1 to C3 thumbnails, 15 BnF pictures). Render not confirmed on disk. Build named W4 by the lead and W5 by the worker.
- Beat count: 133 (lead) against 153 (worker, 16 Dec). Not reconciled.
- Voice: the code still defaults Orange and Yellow to Fish Drama 3 in three places. Ambi's 15 Dec order (all seals on abv_v9) is not carried out in the code.
- Not tested: main head 37d5523f and the PRs after 261. No check on record passes.
- Running agents: unknown, because the live agent page did not answer.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker says it cannot upload until the thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: the worker flags C1 for nudity, and C1 to C3 show art not in the film. Remake or retire.
3. The 15 BnF pictures: clear the licence, or swap them out.
4. Ambi's 15 Dec order (all seals on abv_v9): not carried out in the code.
































# Sheet of 16:08 EAT, Sat 19 Dec 2026

## Changed since the last sheet

As of 16:08 EAT, Sat 19 Dec 2026. Last sheet: 02:37 EAT, Wed 16 Dec. Message times below are EAT with no date given.

- **Main head** is now 37d5523f (19 Dec 15:48). It was 9391f42f. The twelve newest commits are Juju Lite 1.4.3 work, dated 16 to 19 Dec.
- **Pull requests:** 0 open, 58 merged, 2 closed. The PR list shows merges 262 to 276 after the last sheet. The count does not match that list. Not reconciled.
- **Checks:** every PR in the list shows FAILURE and SKIPPED. No merged PR has a passing check on record.
- **Rust:** 53,993 lines in 11 crates (was 53,530 in 10).
- **Yellow film:** the worker reported a 21:35.05 film at 02:50. At 03:59 it reported a render of 24:08, 2.06 GB. The 03:59 report corrects the 21:35 figure. FACTS show no whole-film run on disk, so the render is not confirmed. The lead's last report (04:12) says the build and render are still to come.
- **Build name:** the lead calls it Y-143-W4; the worker calls it Y-143-W5. Not reconciled.
- **Beat count:** the lead reports 133 beats, the worker 153 (16 Dec). Not reconciled.
- **Logged attempts:** 628 kept (was 627), 77 reverted, 55 inconclusive.
- **Mac load (1, 5, 15 min):** 7, 6, 5 (was 46, 32, 29). Agent transcripts written in the last 10 minutes: 0 (was 3).
- **Unchanged:** finish check 1 of 23; whole-film runs on disk: none; rooms drawn: 0; APK built: 1; skills: 60; decisions recorded: 0.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked (reported)**
- Yellow film, worker: both automatic checks pass before and after the render. 0 black flashes, 0 frozen moments. The first 35 s show 8 bright Japanese prints. Every window and book-page switch is a hard cut.
- Cutouts, worker, by eye on all 48 grid frames: each is a real portrait of a pre-1929 person the narration names.
- Juju Lite 1.4.3 PRs carry fix titles, for example PR 271 (studio offline) and PR 274 (guide screenshots). Judged by titles only. Not tested here.

**Failed or open**
- Yellow film is not ready to upload (worker, 02:50). C1 shows a nude figure. C1 to C3 use art that does not appear in the film. 15 French national library (BnF) pictures are licensed for non-commercial use only, on a channel that earns ads. Not fixed on record.
- French page: the highlight starts about 6 s before the quote is spoken. Fixing it needs a compiler change (worker).
- The narration still sounds synthetic to the listening check, Earshot (worker).
- About 165 tile rejections (lead, earlier): mostly modern photographs shown as old art, plus watermarks and text banners. No re-sourcing on record.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. Whole-film runs on disk: none.
- Lead, judged by the lead: overseer judged 54 new crops, 46 kept and 8 rejected. The Zhuangzi waterfall painting is out, because its rights cannot be proven. The Carus Laozi plate stays at 58 s. An Acts 3 to 4 re-crop is done. The Acts 1 to 2 swapper was still running at 04:12.
- Worker: two New York postcards from 1941 and 1944 (Newberry Library) cover the Goddard lines in chapter 7. The worker says each item's rights allow commercial use. There is no portrait of Goddard.
- Rulings made by the worker and lead, not Ambi: no Goddard portrait; the Fludd scene is his own engraved picture, with no cutout; a sunburst plate replaces the spectrum plate.
- Voice: sped up 4% for chapters 1 to 6 before the Yellow render, so the voice is not untouched (worker).

## Web app and rooms

- Rooms drawn: 0.
- Ambi's decision (13 Dec, via TEHUTI): the fleet learns what each screen is for before any redesign.
- Juju Lite 1.4.3 PRs, judged by titles only, not tested in a browser here:
  - a studio node that works while the Mac is closed (PR 273, 17 Dec);
  - a relay that keeps the studio address fixed (PRs 269, 270);
  - a fix for a file leak that took the studio offline (PR 271);
  - a YouTube Guide with 27 screenshots and 6 walkthrough GIFs (PR 274, 18 Dec);
  - a scroll-reset fix (PR 275).

## Mac app and APK

- APK: 1 built. No run on a phone on record.
- Mac: Juju Lite as an always-on LaunchAgent (PR 261, 15 Dec, reported by title). One-click Windows and Mac launchers (commit 0230df15, 16 Dec, reported by title).
- No Mac app build on record.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Transcripts in the last 10 minutes: 0. Mac load is falling (7, 6, 5).
- Worker: reported the Yellow render done at 03:59. Sample grids and the post-render gate are next. Not on disk.
- Lead: waiting on the Acts 1 to 2 swapper (04:12). Then one overseer pass, a final build and a render. Not on disk.

## Money spent on services

Total $50.9953 over 15,413 calls. Unchanged.

- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok; last ok 9 Dec 10:35 EAT; balance −CA$4.67, read 9 Dec).
- Inworld $14.7437 (2,191 ok; last ok 15 Dec 20:32 EAT).
- WaveSpeed $0.288 (6 ok; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- The ledger is over $50. No pause status on record.

## Broken, blocked or open

- Every PR shows checks FAILURE and SKIPPED. Cause not confirmed.
- Yellow: not ready to upload (C1, three thumbnails, 15 BnF pictures). Render not confirmed on disk. Build named W4 by the lead and W5 by the worker.
- Voice: the code still defaults Orange and Yellow to Fish Drama 3 in three places. Ambi's 15 Dec order was all seals on abv_v9. Not fixed on record.
- Not tested: main head 37d5523f and the PRs after 261. No check on record passes.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker says it cannot upload until the thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: C1 is flagged for nudity by the worker. C1 to C3 show art not in the film. Remake or retire.
3. The 15 BnF pictures: clear the licence, or swap them out.
4. Ambi's 15 Dec order (all seals on abv_v9): not carried out in the code.

































# Sheet of 02:37 EAT, Wed 16 Dec 2026

## Changed since the last sheet

As of 02:37 EAT, Wed 16 Dec 2026. Last sheet: 00:35 EAT, same day.

- **Yellow rebuild, render:** the worker reported a render started at 02:07 and about 7 of 135 beats done at 02:09. **Corrected at 02:26: the film is not rendered yet.** The chapter 3 and 4 planner was still filling 19 empty beats.
- **Picture pool:** 254 pictures (worker, 02:25). The Wikimedia block reported at 23:49 is **corrected**: Commons images are reachable again (worker, 01:32).
- **Beat count:** the worker reports 153 beats cast (01:31). The lead reports 133 beats (01:32). Not reconciled.
- **Pre-render gate:** green, all faults 0 (worker, 02:05). Final audio mix at -14.4 LUFS and -1.9 dBTP (worker, 02:07). Reported only.
- **Load (1, 5, 15 min):** 46, 32, 29. Last sheet: 22, 17, 20.
- **Agent transcripts written in last 10 min:** 3. Last sheet: 13.
- **Logged attempts:** 627 kept (last sheet 626), 77 reverted, 55 inconclusive.
- **Unchanged:** 0 PRs open, 58 merged, 2 closed. Spend $50.9953 over 15,413 calls. Main head 9391f42f (15 Dec 22:06). Finish check 1 of 23. Whole-film runs on disk: none. Rooms drawn: 0. APK built: 1. Rust: 53,530 lines in 10 crates. Skills: 60. Decisions recorded: 0. The worker reports `/reframe` as commit ee88b9bfee in the tubeloop repo. Not checked; main is still 9391f42f.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked**
- Yellow rebuild Phase 1: 153 beats with 0 faults, 12 quote pages, paid voice unchanged (correlation 0.9994), voice files hash-locked. Reported (worker, 23:49).
- Hermes quote typeset with an "after Mead" credit. Reported (worker, 23:55).
- Harvest: 117 full-screen and 101 window plates pass the image check (worker, 00:19). Reported only.
- Pre-render gate green (worker, 02:05). Reported only.
- `/reframe` writes its file and produces output. Not tested here. The lead reports 7 of 8 faults were system faults, not picture faults. Reported only.

**Not tested**
- 59217872, 9391f42f, ee88b9bfee: no check on record.
- PRs #248 to #261 and their commits: no passing check on record.
- 0276bdbc (reported): bans the Rubber Band phase vocoder. Not tested.

**Failed or open**
- Private backup blocked by the size guard. Not fixed.
- Code still defaults Orange and Yellow to Fish Drama 3 in three places. Ambi's 15 Dec order: all seals on abv_v9. Not fixed; not handed to the builder.
- About 165 tile rejections (lead): mostly modern photographs shown as old art, plus watermarks and text banners. No re-sourcing on record.
- Five tiles failed two reviewers on cut-out faults. Reported fixed; not verified.
- Thumbnails C1 to C3 are from an earlier batch and show art no longer in the film. The worker flagged C1's top-left figure as nude. Not edited.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none.
- Yellow rebuild, per the worker:
  - Eight cutouts of named people, each identified by the archive's title (00:06).
  - Goddard's 7 beats get pre-1929 New York pictures, no portrait. Captions say the picture does not show him (00:09).
  - Harvest complete (00:37). Pool was 228 approved, then 254 (02:25).
  - Chapter 3 and 4 planner fills 19 empty beats and fixes six cross-chapter rows (02:26).
  - Fludd: no landscape picture free of cooldown, so his scene is his own engraved memory theatre, full-screen, no cutout.
  - The spectrum plate in the opening has black bands the build rejects; a sunburst plate replaces it.
  - Opening pictures: 2 of 8 shots at 00:06. No later count on record.
  - Audio: 27 window clicks, voice sync checked, voice file untouched (02:07).
  - Left after the render: test build and checks, picture check by eye, 48 sample frames, upload pack. The worker estimates the render at 1 to 2 hours.
- Rulings made by the worker, not Ambi: no Goddard portrait; no lecture scene with another lecturer on a Tyndall line; resting-woman paintings kept off sleep lines and out of the opening; one Safavid painting dropped; Fludd and sunburst as above. All are in the rebuild's ruling file.
- 724 pictures held back from the unfinished films. No decision on record.
- Engine: batch crash; defects 19 to 30 logged. Attempt 2 stop unresolved.
- Batch-2 films carried a phase-vocoder warning. Rubber Band ban not tested.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, via TEHUTI): the fleet learns what each screen is for before any redesign. All 145 screens and 159 pop-up states looked at by eye.
- Still local, not pushed: U1 shell kit, U2 Chat, U3 Ideas (not committed), U4 and U5 Videos and Approvals, U6a privacy wall, Builders A and C.
- Stylesheet order: the design sheet loads after responsive on main. The design lint pins the old order. Not decided.
- Shortcuts still show "Behind the curtain" and "Feed".

## Mac app and APK

- One APK built. Nothing has run on a real phone.
- No Mac app build shipped. Which version ships is not on record.
- Always-on macOS LaunchAgent (#261, merged; reported by title). Not tested here.
- Rust: 53,530 lines in 10 crates. Design-system libraries on disk: 17 entries, unchanged.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- Worker: Phase 1 is done. Phase 2a lanes reported done by 00:37. The chapter 3 and 4 planner was running at 02:26. Not confirmed on disk.
- Mac load 46, 32, 29. Three transcripts in the last 10 minutes, all Claude work on this Mac. Cause of the load rise is not on record.

## Money spent on services

Total $50.9953 over 15,413 calls. Unchanged.

- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok; last ok 9 Dec 10:35 EAT; balance −CA$4.67, read 9 Dec).
- Inworld $14.7437 (2,191 ok; last ok 15 Dec 20:32 EAT).
- WaveSpeed $0.288 (6 ok; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- The worker says the pipeline pauses at $50 workspace and $25 channel. The ledger is over $50. Pause status not on record.

## Broken, blocked or open

- PR checks show FAILURE and SKIPPED on every PR. The GitHub account is at its limit, which skips checks. Cause not confirmed.
- Main tests: five failing, last run 13 Dec 14:28, not re-run. Audit 94, below 95.
- Private backup blocked by the size guard. The worker's fix is one exclude line in the private repo's project config. Not applied.
- Voice defaults conflict with the 15 Dec order.
- Live server restart and the 1.4.3 live build: reported only.
- Seven working-tree files modified, uncommitted (reported 12:18).
- T3 sign-in blocked. The 19-picture cut-out order is built, not sent.
- Yellow lost Y-20, Y-11, Y-25, Y-31; Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier). About 165 tiles rejected.
- Rebuild: render not started; 19 beats open in chapters 3 and 4; the Wikimedia block is gone.
- Conflicts: "no more image generation" against the Nano Banana cut-outs; no whole-film runs on disk against films said to be in Approvals; ledger over the $50 pause; Red or Yellow naming, and W4 (lead) against Y-143 (worker); 133 against 153 beats.

## Waiting on Ambi

1. "Send it": the lead asks to hand the voice fix to the builder before Orange launches. Confirm the 15 Dec order (all seals abv_v9).
2. "Fix backup": the worker asks to add one exclude line so private saves run. Not confirmed.
3. The Yellow rebuild's rulings (Goddard, Safavid, Tyndall line, resting women, Fludd, sunburst plate) have no Ambi check on record.
4. Thumbnail C1: flagged for nudity by the worker; C1 to C3 show art no longer in the film. Decide.
5. #238 and #239 closed unmerged: confirm or reopen. Which version ships: no decision on record.
6. Yellow's film in Approvals (none on disk): approve or reject. Say whether the Red and Orange dismissals stand.
7. Y-26 "STILL AWAKE": yes or no. Y-20 "WHO'S IN THERE?": flagged for nudity by a worker (13 Dec). Only Ambi can clear it.
8. Confirm the Y-25 and Y-31 rejections; the fleet's older review still says pass.
9. Y-11 rights page for the 1938 photo; Y-05 "Lovers" copyright decision.
10. Reconnect the T3 sign-in and choose the cutting method. Nano Banana wave 2: allowed, given "no more image generation"?
11. Google balance, voice cap, the $25 channel pause, ledger over $50: no decision on record.
12. Blackout tail: approve a re-encode, or accept the grey tail.
13. Formula migration, live server restart, five failing tests: lead decision.
14. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line. The 724 held-back pictures: no decision.
15. PRs #247 to #261 merged with failing or missing checks: no decision.
16. GitHub account limit that skips checks; pushing the local Wave 2 branches: no decision.
17. Stylesheet order: confirm; change the lint in the same PR if needed. Privacy wall: decide on the open items (details withheld).


































# Sheet of 00:35 EAT, Wed 16 Dec 2026

## Changed since the last sheet

As of 00:35 EAT, Wed 16 Dec 2026. Last sheet: 22:34 EAT, Tue 15 Dec.

- **Main head:** still 9391f42f (22:06). No new commit on main. The worker reports `/reframe` as commit ee88b9bfee in the tubeloop repo. Not checked.
- **PRs:** unchanged. 0 open, 58 merged, 2 closed.
- **Spend:** unchanged at $50.9953 over 15,413 calls. Still over the $50 workspace pause. Whether the pause fired is not on record.
- **Correction:** the last sheet named the lead as the one who saved `/reframe`. The worker reports saving it (21:26 and 21:32), with the wording unchanged.
- **Load (1, 5, 15 min):** 22, 17, 20. Last sheet: 4, 4, 4.
- **Agent transcripts written in last 10 min:** 13. Last sheet: 14.
- **Rebuild:** the last sheet called it Batch-3 W4 and W5 on RedSeal. The worker's messages from 22:28 to 00:23 describe a Yellow Seal rebuild (Y-143). Phase 1 is reported done and Phase 2a is running. The two descriptions are not reconciled.
- **Unchanged:** finish check 1 of 23; no whole-film run on disk; 0 rooms drawn; 1 APK; 53,530 lines of Rust in 10 crates; 60 skills; 626 kept, 77 reverted, 55 inconclusive attempts.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked**
- `/reframe` produces output. The worker checked only that the file was written and the output made. Not tested here.
- The lead reports that 7 of 8 of 15 Dec faults were system faults, not picture faults. Reported only.
- The worker reports Phase 1 done (23:49): 153 beats with 0 faults, 12 quote pages, audio at -14.3 LUFS, paid voice unchanged (correlation 0.9994), voice files hash-locked. Reported only.
- The worker reports 117 full-screen and 101 window plates pass its image check (00:19). Reported only.

**Not tested**
- 59217872, 9391f42f, ee88b9bfee: no check on record.
- PRs #248 to #261 and their commits: no passing check on record.
- 0276bdbc (reported): bans the Rubber Band phase vocoder. Not tested.

**Failed or open**
- Private backup blocked by the size guard. Not fixed.
- Wikimedia blocked image downloads for everyone on this connection (worker, 23:49). Picture pool at about 75% of target.
- Code still sets Orange and Yellow to Fish Drama 3 in three places. Ambi's 15 Dec order: all seals on abv_v9. Not fixed; not handed to the builder.
- About 165 tile rejections (lead): mostly modern photographs shown as old art, plus watermarks and text banners. No re-sourcing on record.
- Five tiles failed two reviewers on cut-out faults. Reported fixed; not verified.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none.
- Yellow Seal rebuild, per the worker:
  - Hermes quote typeset with an "after Mead" credit (23:55).
  - 8 cutouts of named people, each identified by the archive's title (00:06).
  - Goddard's 7 beats get pre-1929 New York pictures, no portrait. Captions say the picture does not show him (00:09).
  - 12 new plates for chapters 4 and 5 (00:19).
  - Still pending at 00:23: Flammarion and spectrum plates (a4); acoustic window stacks (a9, at stack 12).
  - The opening has pictures for 2 of 8 shots (00:06).
  - Not started: panel directors, compile, sync gate, still check, render.
- Rulings made by the worker, not Ambi: no Goddard portrait; no lecture scene with another lecturer on a Tyndall line; resting-woman paintings kept off sleep lines and out of the opening; one Safavid painting dropped.
- 724 pictures held back from the unfinished films. No decision on record.
- Engine: batch crash; defects 19 to 30 logged. Attempt 2 stop unresolved.
- Batch-2 films carried a phase-vocoder warning. Rubber Band ban not tested.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, via TEHUTI): the fleet learns what each screen is for before any redesign. All 145 screens and 159 pop-up states looked at by eye.
- Still local, not pushed: U1 shell kit, U2 Chat, U3 Ideas (not committed), U4 and U5 Videos and Approvals, U6a privacy wall, Builders A and C.
- Stylesheet order: the design sheet loads after responsive on main. The design lint pins the old order. Not decided.
- Shortcuts still show "Behind the curtain" and "Feed".

## Mac app and APK

- One APK built. Nothing has run on a real phone.
- No Mac app build shipped. Which version ships is not on record.
- Always-on macOS LaunchAgent (#261, reported by title). Not tested here.
- Rust: 53,530 lines in 10 crates. Design-system libraries on disk: 17 entries, unchanged.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- Worker reports 12 Phase-1 agents at high effort. Its 22:33 message said medium; its 22:34 message said high, so high is taken as newer. Phase 1 is done.
- Phase 2a: six lanes. At 00:23 the worker reports two still running: a4 (Flammarion and spectrum) and a9 (acoustic window stacks). Not confirmed on disk.
- Mac load 22, 17, 20. Transcripts in the last 10 minutes: 13, all Claude work on this Mac. The cause of the load rise is not on record.

## Money spent on services

Total $50.9953 over 15,413 calls. Unchanged.

- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok; last ok 9 Dec 10:35 EAT; balance −CA$4.67, read 9 Dec).
- Inworld $14.7437 (2,191 ok; last ok 15 Dec 20:32 EAT).
- WaveSpeed $0.288 (6 ok; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- The worker says the pipeline pauses at $50 workspace and $25 channel. The ledger is over $50. Pause status not on record.

## Broken, blocked or open

- PR checks show FAILURE and SKIPPED on every PR. The GitHub account is at its limit, which skips checks. Cause not confirmed.
- Main tests: five failing, last run 13 Dec 14:28, not re-run. Audit 94, below 95.
- Private backup blocked by the size guard. The worker's fix is one exclude line in the private repo's project config. Not applied.
- Voice defaults conflict with the 15 Dec order.
- Live server restart and the 1.4.3 live build: reported only.
- Seven working-tree files modified, uncommitted (reported 12:18).
- T3 sign-in blocked. The 19-picture cut-out order is built, not sent.
- Yellow lost Y-20, Y-11, Y-25, Y-31; Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier). About 165 tiles rejected.
- Rebuild: opening short of pictures; picture pool about 75% of target; Wikimedia blocked.
- Conflicts: "no more image generation" against the Nano Banana cut-outs; no whole-film runs on disk against films said to be in Approvals; ledger over the $50 pause; Red or Yellow naming for the rebuild.

## Waiting on Ambi

1. "Send it": the lead asks to hand the voice fix to the builder before Orange launches. Confirm the 15 Dec order (all seals abv_v9).
2. "Fix backup": the worker asks to add one exclude line so private saves run. Not confirmed.
3. The Yellow rebuild's rulings (Goddard, Safavid, Tyndall line, resting women) have no Ambi check on record.
4. #238 and #239 closed unmerged: confirm or reopen. Which version ships: no decision on record.
5. Yellow's film in Approvals (none on disk): approve or reject. Say whether the Red and Orange dismissals stand.
6. Y-26 "STILL AWAKE": yes or no. Y-20 "WHO'S IN THERE?": flagged for nudity by a worker (13 Dec). Only Ambi can clear it.
7. Confirm the Y-25 and Y-31 rejections; the fleet's older review still says pass.
8. Y-11 rights page for the 1938 photo; Y-05 "Lovers" copyright decision.
9. Reconnect the T3 sign-in and choose the cutting method. Nano Banana wave 2: allowed, given "no more image generation"?
10. Google balance, voice cap, the $25 channel pause, ledger over $50: no decision on record.
11. Blackout tail: approve a re-encode, or accept the grey tail.
12. Formula migration, live server restart, five failing tests: lead decision.
13. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
14. PRs #247 to #261 and commits through 9391f42f merged with failing or missing checks: no decision.
15. GitHub account limit that skips checks; pushing the local Wave 2 branches: no decision.
16. Stylesheet order: confirm; change the lint in the same PR if needed.
17. Privacy wall: decide on the open items (details withheld).



































# Sheet of 22:34 EAT, Tue 15 Dec 2026

## Changed since the last sheet

As of 22:34 EAT, Tue 15 Dec 2026. Last sheet: 20:31 EAT, same day.

- **Main head:** 9391f42f (22:06, docs). Last sheet: b5d29579 (18:45, PR #261). Two commits since, on main, with no PR number on record: 59217872 (21:58, YellowSeal 1.4.3 Batch-1 canon and sync gates) and 9391f42f (22:06, master map and Batch-3 canon).
- **PRs:** no new PRs. 0 open, 58 merged, 2 closed. The count now matches the PR list.
- **Spend:** $50.9953 over 15,413 calls (last sheet: $50.8911 over 15,408). The whole rise is Inworld. The total is over the $50 workspace pause the worker states. Whether the pause fired is not on record.
- **Skill:** the lead saved `/reframe`, the skill Ambi asked for, with his wording unchanged. The lead reports commit ee88b9bfee in the tubeloop repo. Not in the main list here; not checked.
- **Private backup:** did not run. It tried to add 2,993 MB against a 150 MB guard and saved nothing (lead, 21:34).
- **RedSeal rebuild:** the worker reports a rebuild of Batch-3 W4 and W5 started at 22:28 to 22:33. Red is untouched.
- **Load (1, 5, 15 min):** 4, 4, 4. Last sheet: 4, 4, 6.
- **Agent transcripts written in last 10 min:** 14. Last sheet: 0.
- **Unchanged:** finish check 1 of 23; no whole-film run on disk; 0 rooms drawn; 1 APK; 53,530 lines of Rust in 10 crates; 60 skills; 626 kept, 77 reverted, 55 inconclusive attempts.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked**
- The lead reports `/reframe` works. The lead checked only that the file was written and the output produced. Not tested here.
- The lead reports the lead's analysis: 7 of 8 of today's faults were system faults, not picture faults. Reported only.
- Reported by the lead (12:18): 820efb5a ships Juju Lite 1.4.3. Receipt says 75 of 75 pytest and 16 screenshots. Not judged by Ambi. Not tested here.

**Not tested**
- 59217872, 9391f42f, ee88b9bfee: no check on record.
- PRs #248 to #261 and commits d324a57c, 56be492e, 2a1f3ac9, b3a1e4a0, b84bcc50, 0276bdbc, 820efb5a, 3620b294, e8c8d099, 7b6016be, f9c40b24, 8ad7bfa4, b5d29579. No passing check on record.
- 0276bdbc (reported): bans the Rubber Band phase vocoder. Not tested.

**Failed or open**
- Private backup blocked by the size guard. Not fixed.
- Code still sets Orange and Yellow to Fish Drama 3 in three places. The lead quotes Ambi's 15 Dec order: all seals on abv_v9. Not fixed; not handed to the builder (lead, 21:31).
- About 165 tile rejections (lead): mostly modern photographs shown as old art, plus watermarks and text banners. No re-sourcing on record.
- Five tiles failed two reviewers on cut-out faults. Reported fixed; not verified.
- Privacy wall: open items remain; details withheld.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none. Newest film run: none listed.
- Worker (22:31 to 22:33): wrote a shared shot skeleton and contract for the rebuild; copied the W5 build scripts as a template; locked paid voice files by hash. Reports 8 beats fit 0 to 60 s. Not judged.
- 724 pictures held back from the unfinished films. No decision on record.
- Engine: batch crash; defects 19 to 30 logged. Attempt 2 stop unresolved.
- Batch-2 films carried a phase-vocoder warning. The Rubber Band ban is not tested.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, via TEHUTI): the fleet learns what each screen is for before any redesign. All 145 screens and 159 pop-up states were looked at by eye.
- Still local, not pushed: U1 shell kit, U2 Chat, U3 Ideas (not committed), U4 and U5 Videos and Approvals, U6a privacy wall, Builders A and C.
- Stylesheet order: the design sheet loads after responsive on main. The design lint pins the old order. Not decided.
- Shortcuts still show "Behind the curtain" and "Feed".

## Mac app and APK

- One APK built. Nothing has run on a real phone.
- No Mac app build shipped. Which version ships is not on record.
- Always-on macOS LaunchAgent (#261, reported by title). Not tested here.
- Rust: 53,530 lines in 10 crates. Design-system libraries on disk: 17 entries, unchanged.

## Agents running now

- The live agent page did not answer. No agent is confirmed running.
- Transcripts written in the last 10 minutes: 14, all Claude work on this Mac.
- Worker (22:33): reports spawning 12 Phase-1 agents for the RedSeal rebuild, Opus at medium effort. Not confirmed on disk.

## Money spent on services

Total $50.9953 over 15,413 calls.

- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok; last ok 9 Dec 10:35 EAT; balance −CA$4.67, read 9 Dec).
- Inworld $14.7437 (2,191 ok; last ok 15 Dec 20:32 EAT).
- WaveSpeed $0.288 (6 ok; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- Caps: the worker says the pipeline pauses at $50 workspace and $25 channel. The ledger is over $50. Pause status not on record.

## Broken, blocked or open

- PR checks show FAILURE and SKIPPED on every PR. The GitHub account is at its limit, which skips checks. Cause not confirmed.
- Main tests: five failing, last run 13 Dec 14:28, not re-run. Audit 94, below 95.
- Private backup blocked by the size guard. Voice defaults conflict with the 15 Dec order.
- Live server restart and the 1.4.3 live build: reported only.
- Seven working-tree files modified, uncommitted (reported 12:18).
- Blocked: T3 sign-in. The 19-picture cut-out order is built, not sent.
- Yellow lost Y-20, Y-11, Y-25, Y-31; Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier). About 165 tiles rejected.
- Conflicts: "no more image generation" against the Nano Banana cut-outs; no whole-film runs on disk against films said to be in Approvals; ledger over the $50 pause.

## Waiting on Ambi

1. "Send it": the lead asks to hand the voice fix to the builder before Orange launches. Confirm the 15 Dec order (all seals abv_v9).
2. "Fix backup": the lead asks to add one exclude line to the private repo's config so private saves run.
3. #238 and #239 closed unmerged: confirm or reopen. Which version ships: no decision on record.
4. Yellow's film in Approvals (none on disk): approve or reject. Say whether the Red and Orange dismissals stand.
5. Y-26 "STILL AWAKE": yes or no. Y-20 "WHO'S IN THERE?": flagged for nudity by a worker (13 Dec). Only Ambi can clear it.
6. Confirm the Y-25 and Y-31 rejections; the fleet's older review still says pass.
7. Y-11 rights page for the 1938 photo; Y-05 "Lovers" copyright decision.
8. Reconnect the T3 sign-in and choose the cutting method. Nano Banana wave 2: allowed, given "no more image generation"?
9. Google balance, voice cap, the $25 channel pause, ledger over $50: no decision on record.
10. Blackout tail: approve a re-encode, or accept the grey tail.
11. Formula migration, live server restart, five failing tests: lead decision.
12. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
13. PRs #247 to #261 and commits through 9391f42f merged with failing or missing checks: no decision.
14. GitHub account limit that skips checks; pushing the local Wave 2 branches: no decision.
15. Stylesheet order: confirm; change the lint in the same PR if needed.
16. Privacy wall: decide on the open items (details withheld).




































# Sheet of 20:31 EAT, Tue 15 Dec 2026

## Changed since the last sheet

As of 20:31 EAT, Tue 15 Dec 2026. Last sheet: 15:15 EAT, same day.

- **Main head:** b5d29579 (18:45, PR #261). Last sheet: 3620b294 (13:01, PR #256).
- **Merged since the last sheet:** #257 to #261. All show checks FAILURE and SKIPPED. Titles only, not judged, not tested here: approvals title and auto-sync, YellowSeal routing, Batch-3 cutout gates; persistent cover swap and YouTube visibility states; strict multi-channel isolation and Joint Channels; a database migration fix; an always-on macOS LaunchAgent with self-healing boot.
- **PR count:** still 0 open, 58 merged, 2 closed (#238, #239). The PR list now shows #257 to #261 as merged, so the count is not reconciled with the list.
- **Spend:** $50.8911 over 15,408 calls (last sheet: $48.5779 over 15,277). The whole rise is Inworld. The total is now above the $50 workspace pause the worker states. Whether the pause fired is not on record.
- **Mac load (1, 5, 15 min):** 4, 4, 6. Last sheet: 13, 8, 7.
- **Messages, workers and day log:** none in this batch.
- **Unchanged:** finish check 1 of 23; no whole-film run on disk; 0 rooms drawn; 0 decisions; 1 APK; 53,530 lines of Rust in 10 crates; 60 skills; 626 attempts kept, 77 reverted, 55 inconclusive; 0 agent transcripts written in the last 10 minutes; the live agent page did not answer.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked**
- Reported by the lead (day log, 12:18): 820efb5a ships five Studio OS pillars as Juju Lite 1.4.3. The receipt says 75 of 75 pytest and 16 screenshots. Not judged by Ambi. Not tested here.

**Not tested**
- PRs #248 to #261 and commits d324a57c, 56be492e, 2a1f3ac9, b3a1e4a0, b84bcc50, 0276bdbc, 820efb5a, 3620b294, e8c8d099, 7b6016be, f9c40b24, 8ad7bfa4, b5d29579. No passing check on record.
- 0276bdbc (reported): bans the Rubber Band phase vocoder and guards flat cut-outs. Not tested.
- RedSeal batch-3 (R-143-W1, W4, W5): reported running at 12:16. No final file confirmed.

**Failed or open**
- About 165 tile rejections (lead): mostly modern photographs shown as old art, plus watermarks and text banners. No re-sourcing on record.
- Five tiles failed two reviewers on cut-out faults. Reported fixed; not verified.
- Privacy wall: open items remain; details withheld.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none. Newest film runs: none listed. Films said to be in Approvals: none on disk.
- The 25 Nov hand-written pages report two one-minute films from `juju make` and a Mughal film. None is in the current facts. Not reconciled.
- 724 pictures held back from the unfinished films. No decision on record.
- Engine: batch crash; defects 19 to 30 logged. Attempt 2 stop unresolved.
- Batch-2 films carried a phase-vocoder warning. The Rubber Band ban is not tested.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign. All 145 screens and 159 pop-up states were looked at by eye; errors went to units.
- Still local, not pushed: U1 shell kit, U2 Chat, U3 Ideas (not committed), U4 and U5 Videos and Approvals, U6a privacy wall, Builders A and C. U6b is on main.
- Stylesheet order: the design sheet loads after responsive on main. The design lint pins the old order (TEHUTI, 14 Dec 07:30). Not decided.
- Shortcuts still show "Behind the curtain" and "Feed". Watch-row probe written, not run.
- Juju Lite 1.4.3 (reported by commit titles): Cmd+K palette, launch drawer, auto-scheduler, cover swap, multi-channel isolation. Not judged; not tested here.

## Mac app and APK

- One APK built. Nothing has run on a real phone.
- No Mac app build shipped. Which version ships is not on record.
- Always-on macOS LaunchAgent (#261, reported by title). Not tested here.
- Rust: 53,530 lines in 10 crates. Design-system libraries on disk: 17 entries, unchanged.

## Agents running now

- Unknown. The live agent page did not answer.
- No agent is confirmed running. Agent transcripts written in the last 10 minutes: 0.
- The lead reported (12:16) that RedSeal batch-3 workers were running. Not confirmed on disk.

## Money spent on services

Total $50.8911 over 15,408 calls. Ledger as of 20:31 EAT:

- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok; last ok 9 Dec 10:35 EAT; balance −CA$4.67, read 9 Dec).
- Inworld $14.6395 (2,186 ok; last ok 15 Dec 20:31 EAT).
- WaveSpeed $0.288 (6 ok; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- Caps: the worker says the pipeline pauses at $50 workspace and $25 channel. The ledger total is over $50. Pause status is not on record.

## Broken, blocked or open

- PR checks show FAILURE and SKIPPED on every PR. The GitHub account is at its limit, which skips checks. Cause not confirmed.
- Main tests: five failing, last run 13 Dec 14:28, not re-run. Audit 94, below 95.
- Live server restart and the 1.4.3 live build: reported only. The lead says the receipt's checks are its own claims, not re-run here.
- Seven working-tree files modified and uncommitted (reported 12:18).
- Blocked: T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow lost Y-20, Y-11, Y-25 and Y-31; Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report). About 165 tiles rejected; no re-sourcing on record.
- Conflicts: "no more image generation" against the Nano Banana cut-outs; the local-cutter rejection (lead, 12 Dec) against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.
- Ledger total is over the stated $50 pause. Not reconciled.

## Waiting on Ambi

1. #238 and #239 closed unmerged: confirm or reopen. Which version ships: no decision on record.
2. Yellow's film in Approvals (none on disk): approve or reject. Say whether the Red and Orange dismissals stand.
3. Y-26 "STILL AWAKE": yes or no.
4. Y-20 "WHO'S IN THERE?": flagged for nudity by a worker (13 Dec 01:56). Only Ambi can clear it.
5. Confirm the Y-25 and Y-31 rejections; the fleet's older review still says pass.
6. Y-11 rights page for the 1938 photo; Y-05 "Lovers" copyright decision.
7. Reconnect the T3 sign-in. Choose the cutting method; none approved.
8. Nano Banana wave 2: allowed, given "no more image generation"?
9. Google balance, voice cap, and the $25 channel pause; ledger now over $50: no decision on record.
10. Blackout tail: approve a re-encode, or accept the grey tail.
11. Formula migration, live server restart, five failing tests: lead decision.
12. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
13. PRs #247 to #261 and commits d324a57c through b5d29579 were merged with failing or missing checks: no decision on record.
14. GitHub account limit that skips checks: no decision.
15. Pushing the local Wave 2 branches: no decision.
16. Stylesheet order (on main): confirm; change the lint in the same PR if needed.
17. Privacy wall: decide on the open items (details withheld).





































# Sheet of 15:15 EAT, Tue 15 Dec 2026

## Changed since the last sheet

As of 15:15 EAT, Tue 15 Dec 2026. Last sheet: 13:15 EAT, same day.

- **Mac load (1, 5, 15 min):** 13, 8, 7. Last sheet: 3, 4, 7. The load went up.
- **Merged count reconciled:** the last sheet said the merged count (58) and the PR list disagreed. Counted from the PR list now: 60 PRs, 58 merged, 2 closed (#238, #239). The 58 includes #255 and #256.
- **No new messages or day-log entries** after the 12:18 EAT entry.
- **Unchanged:** main head 3620b294 (15 Dec 13:01, PR #256); 0 open PRs; checks show FAILURE and SKIPPED on every PR; Inworld 2,055 ok, last ok 15 Dec 10:30 EAT; total spend $48.5779 over 15,277 calls; finish check 1 of 23 clauses; no whole-film run on disk; 0 rooms drawn; 0 decisions; 1 APK; 53,530 lines of Rust in 10 crates; 60 skills; 626 attempts kept, 77 reverted, 55 inconclusive; 0 agent transcripts written in the last 10 minutes; the live agent page did not answer.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked**
- Reported by the lead (day log, 12:18): 820efb5a ships five Studio OS pillars on one 1.4.3 version. The receipt says 75/75 pytest and 16 screenshots. Not judged by Ambi. Not tested here.

**Not tested**
- PRs #248 to #256 and commits d324a57c, 56be492e, 2a1f3ac9, b3a1e4a0, b84bcc50, 0276bdbc, 820efb5a, 3620b294. No passing check is on record; checks show FAILURE and SKIPPED.
- 0276bdbc (reported, 09:27): bans the Rubber Band phase vocoder and guards flat cut-outs. Not tested.
- RedSeal batch-3 (R-143-W1, W4, W5): reported running at 12:16. No final file confirmed.

**Failed or open**
- About 165 tile rejections (lead): mostly modern photographs shown as old art, plus watermarks and text banners. No re-sourcing on record.
- Five tiles failed two reviewers on cut-out faults. Reported fixed; not verified.
- Privacy wall: open items remain; details withheld.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none. Newest film runs: none listed. Films said to be in Approvals: none on disk.
- 724 pictures held back from the unfinished films. No decision on record.
- Engine: batch crash; defects 19 to 30 logged. Attempt 2 stop unresolved.
- Batch-2 films carried a phase-vocoder warning. The Rubber Band ban is not tested.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign. All 145 screens and 159 pop-up states were looked at by eye; errors went to units.
- Still local, not pushed: U1 shell kit, U2 Chat, U3 Ideas (not committed), U4 and U5 Videos and Approvals, U6a privacy wall, Builders A and C. U6b is on main.
- Stylesheet order: the design sheet loads after responsive on main. The design lint pins the old order (TEHUTI, 14 Dec 07:30). Not decided.
- Shortcuts still show "Behind the curtain" and "Feed". Watch-row probe written, not run.
- Juju Lite 1.4.3 (820efb5a, reported): Cmd+K palette, launch drawer, auto-scheduler, mobile parity. Not judged; not tested here.

## Mac app and APK

- One APK built. Nothing has run on a real phone.
- No Mac app build shipped. Which version ships is not on record.
- Rust: 53,530 lines in 10 crates.
- Design-system libraries on disk: 17 entries, unchanged.

## Agents running now

- Unknown. The live agent page did not answer.
- No agent is confirmed running. Agent transcripts written in the last 10 minutes: 0.
- Lead reports (12:16) that RedSeal batch-3 workers were running. Not confirmed on disk.

## Money spent on services

Total $48.5779 over 15,277 calls. Ledger totals, as of 15:15 EAT:

- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok; last ok 9 Dec 10:35 EAT; balance −CA$4.67, read 9 Dec).
- Inworld $12.3263 (2,055 ok; last ok 15 Dec 10:30 EAT).
- WaveSpeed $0.288 (6 ok; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- Caps: the worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled with the ledger.

## Broken, blocked or open

- PR checks show FAILURE and SKIPPED on every PR. The GitHub account is at its limit, which skips checks. Cause not confirmed.
- Main tests: five failing, last run 13 Dec 14:28, not re-run. Audit 94, below 95.
- Live server restart and the 1.4.3 live build: reported only. The lead says the receipt's checks are its own claims, not re-run here.
- Seven working-tree files modified and uncommitted (reported 12:18).
- Blocked: T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow lost Y-20, Y-11, Y-25 and Y-31; Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report). About 165 tiles rejected; no re-sourcing on record.
- Conflicts: "no more image generation" against the Nano Banana cut-outs; the local-cutter rejection (lead, 12 Dec) against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. #238 and #239 closed unmerged: confirm or reopen. Which version ships: no decision on record.
2. Yellow's film in Approvals (none on disk): approve or reject. Say whether the Red and Orange dismissals stand.
3. Y-26 "STILL AWAKE": yes or no.
4. Y-20 "WHO'S IN THERE?": flagged for nudity by a worker (13 Dec 01:56). Only Ambi can clear it.
5. Confirm the Y-25 and Y-31 rejections; the fleet's older review still says pass.
6. Y-11 rights page for the 1938 photo; Y-05 "Lovers" copyright decision.
7. Reconnect the T3 sign-in. Choose the cutting method; none approved.
8. Nano Banana wave 2: allowed, given "no more image generation"?
9. Google balance, voice cap, and the $25 channel pause: no decision on record.
10. Blackout tail: approve a re-encode, or accept the grey tail.
11. Formula migration, live server restart, five failing tests: lead decision.
12. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
13. PRs #247 to #256 and commits d324a57c through 3620b294 were merged with failing or missing checks: no decision on record.
14. GitHub account limit that skips checks: no decision.
15. Pushing the local Wave 2 branches: no decision.
16. Stylesheet order (on main): confirm; change the lint in the same PR if needed.
17. Privacy wall: decide on the open items (details withheld).






































# Sheet of 13:15 EAT, Tue 15 Dec 2026

## Changed since the last sheet

As of 13:15 EAT, Tue 15 Dec 2026. Last sheet: 11:09 EAT, same day.

- **Main head moved** to 3620b294 (15 Dec 13:01). Commits since the last sheet: 820efb5a (12:08, PR #255, Juju Lite 1.4.3 Autonomous Studio OS, +19487/-920) and 3620b294 (13:01, PR #256, live swarm visibility). The lead wrote the messages. The day log says 820efb5a had 75/75 pytest in its receipt; that is the child's report, not re-verified. Not tested by this sheet.
- **PRs:** 256 and 255 merged today, plus 254 (05:25). Last sheet: 58 merged, 0 open, 2 closed. Now: 0 open, 58 merged, 2 closed in FACTS. The FACTS list shows 256 and 255 as MERGED, so the merged count in FACTS (58) and the PR list do not agree. Not reconciled. Every PR shows FAILURE and SKIPPED checks.
- **Mac load (1, 5, 15 min):** 3, 4, 7. Last sheet: 57, 66, 78. The load has fallen.
- **Inworld:** 2,055 ok, last ok 15 Dec 10:30 EAT. Unchanged since the last sheet. Total spend $48.5779 over 15,277 calls, unchanged.
- **Finish check:** 1 of 23 clauses true. Last sheet: not read.
- **Unchanged:** no whole-film run on disk; 0 rooms drawn; 0 decisions; 1 APK; 53,530 lines of Rust in 10 crates; 60 skills; 626 attempts kept, 77 reverted, 55 inconclusive; 0 agent transcripts written in the last 10 minutes; the live agent page did not answer.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked**
- Reported by the lead (day log, 12:18): 820efb5a ships five Studio OS pillars on one 1.4.3 version file. Receipt says 75/75 pytest and 16 screenshots. Not judged by Ambi. Not verified here.

**Not tested**
- PRs #248 to #256 and commits d324a57c, 56be492e, 2a1f3ac9, b3a1e4a0, b84bcc50, 0276bdbc, 820efb5a, 3620b294. No passing check is on record for any of them. Checks show FAILURE and SKIPPED.
- RedSeal batch-3 (R-143-W1, W4, W5): reported still running at 12:16. No final file confirmed.

**Failed or open**
- About 165 lead tile rejections: mostly modern photographs shown as old art, plus watermarks and text banners.
- Five tiles failed two reviewers on cut-out faults. Reported fixed; not verified.
- Privacy wall: open items remain; details withheld.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none. Films said to be in Approvals: none on disk.
- 724 pictures held back from the unfinished films. No decision on record.
- Engine: batch crash; defects 19 to 30 logged. Attempt 2 stop unresolved.
- RedSeal batch-3 is rendering (reported). Batch-2 films carried a phase-vocoder warning; 0276bdbc bans the Rubber Band vocoder (not tested).

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign. All 145 screens and 159 pop-up states were looked at by eye; errors went to units.
- Still local, not pushed: U1 shell kit, U2 Chat, U3 Ideas (not committed), U4 and U5 Videos and Approvals, U6a privacy wall, Builders A and C. U6b is on main.
- Stylesheet order: the design sheet loads after responsive on main. The design lint pins the old order (TEHUTI, 14 Dec 07:30). Not decided.
- Shortcuts still show "Behind the curtain" and "Feed". Watch-row probe written, not run.
- Juju Lite 1.4.3 (820efb5a, reported): Cmd+K palette, launch drawer, auto-scheduler, mobile parity. Not judged; not tested here.

## Mac app and APK

- One APK built. Nothing has run on a real phone.
- No Mac app build shipped. Which version ships is not on record.
- Rust: 53,530 lines in 10 crates.
- Design-system libraries on disk: 17 entries, unchanged.

## Agents running now

- Unknown. The live agent page did not answer, at this sheet or the last seven.
- No agent is confirmed running. Agent transcripts written in the last 10 minutes: 0.
- Lead reports (12:16) that RedSeal batch-3 workers were running. Not confirmed on disk.

## Money spent on services

Total $48.5779 over 15,277 calls. Ledger totals, as of 13:15 EAT:

- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok; last ok 9 Dec 10:35 EAT; balance −CA$4.67, read 9 Dec).
- Inworld $12.3263 (2,055 ok; last ok 15 Dec 10:30 EAT).
- WaveSpeed $0.288 (6 ok; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- Caps: the worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled with the ledger.

## Broken, blocked or open

- PR checks show FAILURE and SKIPPED on every PR. The GitHub account is at its limit, which skips checks. Cause not confirmed.
- Merged count disagrees: FACTS says 58 merged; the PR list shows 256 and 255 merged today. Not reconciled.
- Main tests: five failing, last run 13 Dec 14:28, not re-run. Audit 94, below 95.
- Live server restart and the 1.4.3 live build: reported only. The lead said the receipt's checks were the sender's own claims.
- Seven juju working-tree files modified and uncommitted (`.agents/skills/*`, `runs/decision.tsv`, `runs/meter/*`), reported 12:18.
- Blocked: T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow lost Y-20, Y-11, Y-25 and Y-31; Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report). About 165 tiles rejected; no re-sourcing on record.
- Conflicts: "no more image generation" against the Nano Banana cut-outs; the local-cutter rejection (lead, 12 Dec) against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. #238 and #239 closed unmerged: confirm or reopen. Which version ships: no decision on record.
2. Yellow's film in Approvals (none on disk): approve or reject. Say whether the Red and Orange dismissals stand.
3. Y-26 "STILL AWAKE": yes or no.
4. Y-20 "WHO'S IN THERE?": flagged for nudity by a worker (13 Dec 01:56). Only Ambi can clear it.
5. Confirm the Y-25 and Y-31 rejections; the fleet's older review still says pass.
6. Y-11 rights page for the 1938 photo; Y-05 "Lovers" copyright decision.
7. Reconnect the T3 sign-in. Choose the cutting method; none approved.
8. Nano Banana wave 2: allowed, given "no more image generation"?
9. Google balance, voice cap, and the $25 channel pause: no decision on record.
10. Blackout tail: approve a re-encode, or accept the grey tail.
11. Formula migration, live server restart, five failing tests: lead decision.
12. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
13. PRs #247 to #256 and commits d324a57c through 3620b294 were merged with failing or missing checks: no decision on record.
14. GitHub account limit that skips checks: no decision.
15. Pushing the local Wave 2 branches: no decision.
16. Stylesheet order (daf130d9 is on main): confirm; change the lint in the same PR if needed.
17. Privacy wall: decide on the open items (details withheld).







































# Sheet of 11:09 EAT, Tue 15 Dec 2026

## Changed since the last sheet

As of 11:09 EAT, Tue 15 Dec 2026. Last sheet: 09:07 EAT, same day.

- **Main head moved** to 0276bdbc (15 Dec 09:27 EAT). The commit message says it bans the Rubber Band phase vocoder, adds a flat-card cutout guard and adds six-template folio diversity. The lead wrote the message. Not tested. No checks on record.
- **Mac load (1, 5, 15 min):** 57, 66, 78. Last sheet: 2, 2, 2. Cause not on record.
- **Inworld:** 2,055 ok (was 1,984), last ok 15 Dec 10:30 EAT (was 04:42). Total spend $48.5779 over 15,277 calls (was $47.0286 over 15,205).
- **Finish check:** not read this time. Last sheet: 1 of 23.
- **Pull requests:** unchanged. 58 merged, 0 open, 2 closed. No new PR. Checks still show FAILURE and SKIPPED on every PR.
- **Unchanged:** no whole-film run on disk; 0 rooms drawn; 0 decisions; 1 APK; 53,530 lines of Rust; 60 skills; 626 attempts kept, 77 reverted, 55 inconclusive; 0 agent transcripts written in the last 10 minutes; the live agent page did not answer.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked**
- Nothing in the last 18 hours is marked worked.

**Not tested**
- PRs #248 to #254. Commits d324a57c, 56be492e, 2a1f3ac9, b3a1e4a0, b84bcc50 and 0276bdbc. No test result is on record.

**Failed or open**
- About 165 lead tile rejections: mostly modern photographs shown as old art, plus watermarks and text banners.
- Five tiles failed two reviewers on cut-out faults. Reported fixed; not verified.
- Privacy wall: open items remain; details withheld.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: last read 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none. Films said to be in Approvals: none on disk.
- 724 pictures held back from the unfinished films. No decision on record.
- Engine: batch crash; defects 19 to 30 logged. Attempt 2 stop unresolved.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign. All 145 screens and 159 pop-up states were looked at by eye; errors went to units.
- Still local, not pushed: U1 shell kit, U2 Chat, U3 Ideas (not committed), U4 and U5 Videos and Approvals, U6a privacy wall, Builders A and C. U6b is on main.
- Stylesheet order: the design sheet loads after responsive on main. The design lint pins the old order (TEHUTI, 14 Dec 07:30). Not decided.
- Shortcuts still show "Behind the curtain" and "Feed". Watch-row probe written, not run.

## Mac app and APK

- One APK built. Nothing has run on a real phone.
- No Mac app build shipped. Which version ships is not on record.
- Rust: 53,530 lines in 10 crates.
- Design-system libraries on disk: 17 entries, unchanged.

## Agents running now

- Unknown. The live agent page did not answer at 23:01, 01:03, 03:04, 05:05, 07:07, 09:07 or 11:09.
- No agent is confirmed running. Agent transcripts written in the last 10 minutes: 0.

## Money spent on services

Total $48.5779 over 15,277 calls. Ledger totals, as of 11:09 EAT:

- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok; last ok 9 Dec 10:35 EAT; balance −CA$4.67, read 9 Dec).
- Inworld $12.3263 (2,055 ok; last ok 15 Dec 10:30 EAT).
- WaveSpeed $0.288 (6 ok; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- Caps: the worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled with the ledger.

## Broken, blocked or open

- PR checks show FAILURE and SKIPPED on every PR. The GitHub account is at its limit, which skips checks. Cause not confirmed.
- Mac load 15-minute average: 78. Cause not on record.
- Blocked: T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow lost Y-20, Y-11, Y-25 and Y-31; Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- Main tests: five failing, last run 13 Dec 14:28, not re-run. Audit 94, below 95.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report). About 165 tiles rejected; no re-sourcing on record.
- Conflicts: "no more image generation" against the Nano Banana cut-outs; the local-cutter rejection (lead, 12 Dec) against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. #238 and #239 closed unmerged: confirm or reopen. Which version ships: no decision on record.
2. Yellow's film in Approvals (none on disk): approve or reject. Say whether the Red and Orange dismissals stand.
3. Y-26 "STILL AWAKE": yes or no.
4. Y-20 "WHO'S IN THERE?": flagged for nudity by a worker (13 Dec 01:56). Only Ambi can clear it.
5. Confirm the Y-25 and Y-31 rejections; the fleet's older review still says pass.
6. Y-11 rights page for the 1938 photo; Y-05 "Lovers" copyright decision.
7. Reconnect the T3 sign-in. Choose the cutting method; none approved.
8. Nano Banana wave 2: allowed, given "no more image generation"?
9. Google balance, voice cap, and the $25 channel pause: no decision on record.
10. Blackout tail: approve a re-encode, or accept the grey tail.
11. Formula migration, live server restart, five failing tests: lead decision.
12. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
13. PRs #247 to #254 and commits d324a57c, 56be492e, 2a1f3ac9, b3a1e4a0, b84bcc50 and 0276bdbc were merged with failing or missing checks: no decision on record.
14. GitHub account limit that skips checks: no decision.
15. Pushing the local Wave 2 branches: no decision.
16. Stylesheet order (daf130d9 is on main): confirm; change the lint in the same PR if needed.
17. Privacy wall: decide on the open items (details withheld).








































# Sheet of 09:07 EAT, Tue 15 Dec 2026

## Changed since the last sheet

As of 09:07 EAT, Tue 15 Dec 2026. Last sheet: 07:07 EAT, same day.

- Mac load (1, 5, 15 min): 2, 2, 2. Last sheet: 3, 5, 4.
- Main head is still b84bcc50 (15 Dec 05:25 EAT). No new commit is listed.
- PR count now matches the list: 58 merged, 0 open, 2 closed. #254 is one of the 58. The conflict at 07:07 is cleared. #254's checks still show FAILURE and SKIPPED.
- No new message, worker report or day-log entry. No new film run.
- Unchanged: 15,205 paid calls for $47.0286; Inworld last ok 15 Dec 04:42 EAT; Rust 53,530 lines; finish check 1 of 23; no whole-film run on disk; 60 skills; 0 rooms drawn; 0 decisions; 1 APK file; 626 attempts kept, 77 reverted, 55 inconclusive; 0 agent transcripts written in the last 10 minutes.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked**
- Nothing in the last 18 hours is marked worked.

**Not tested**
- PRs #248 to #254 and commits d324a57c, 56be492e, 2a1f3ac9, b3a1e4a0 and b84bcc50. This covers the cadence V2 to V6, the cutout guard and the slop guard. No test result is on record.

**Failed or open**
- About 165 lead tile rejections: mostly modern photographs shown as old art, plus watermarks and text banners.
- Five tiles failed two reviewers on cut-out faults. Said fixed; not verified.
- Privacy wall: open items remain; details withheld.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none. Films said to be in Approvals: none on disk.
- 724 pictures held back from the unfinished films. No decision on record.
- Engine: batch crash; defects 19 to 30 logged. Attempt 2 stop unresolved.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign. All 145 screens and 159 pop-up states were looked at by eye; errors went to units.
- Still local, not pushed: U1 shell kit, U2 Chat, U3 Ideas (not committed), U4/U5 Videos and Approvals, U6a privacy wall, Builders A and C. U6b is on main.
- Stylesheet order: the design sheet loads after responsive on main. The design lint pins the old order (TEHUTI, 14 Dec 07:30). Not decided.
- Shortcuts still show "Behind the curtain" and "Feed". Watch-row probe written, not run.

## Mac app and APK

- One APK built. Nothing has run on a real phone.
- No Mac app build shipped. Which version ships is not on record.
- Rust: 53,530 lines in 10 crates. Design-system libraries on disk: 17 entries, unchanged.

## Agents running now

- Unknown. The live agent page did not answer at 23:01, 01:03, 03:04, 05:05, 07:07 or 09:07.
- No agent is confirmed running. Agent transcripts written in the last 10 minutes: 0.

## Money spent on services

Total $47.0286 over 15,205 calls. Unchanged since 07:07.

- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT). OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT). Google $11.7224 (170 ok; last ok 9 Dec 10:35 EAT; balance −CA$4.67, read 9 Dec).
- Inworld $10.777 (1,984 ok; last ok 15 Dec 04:42 EAT). WaveSpeed $0.288 (6 ok; last ok 25 Nov 11:24 EAT). Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- Caps: the worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled with the ledger.

## Broken, blocked or open

- PR checks show FAILURE and SKIPPED on every PR, including #254. The GitHub account is at its limit, which skips checks. Cause not confirmed. Checks for 56be492e, 2a1f3ac9, b3a1e4a0 and b84bcc50: not on record.
- Mac load 15-minute average: 2 now, 4 at 07:07. Cause not on record.
- Blocked: T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow lost Y-20, Y-11, Y-25 and Y-31; Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- Main tests: five failing, last run 13 Dec 14:28, not re-run. Audit 94, below 95.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report). About 165 tiles rejected; no re-sourcing on record.
- Conflicts: "no more image generation" against the Nano Banana cut-outs; the local-cutter rejection (lead, 12 Dec) against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. #238 and #239 closed unmerged: confirm or reopen. Which version ships: no decision on record.
2. Yellow's film in Approvals (none on disk): approve or reject. Say whether the Red and Orange dismissals stand.
3. Y-26 "STILL AWAKE": yes or no.
4. Y-20 "WHO'S IN THERE?": flagged for nudity by a worker (13 Dec 01:56). Only Ambi can clear it.
5. Confirm the Y-25 and Y-31 rejections; the fleet's older review still says pass.
6. Y-11 rights page for the 1938 photo; Y-05 "Lovers" copyright decision.
7. Reconnect the T3 sign-in. Choose the cutting method; none approved.
8. Nano Banana wave 2: allowed, given "no more image generation"?
9. Google balance, voice cap, and the $25 channel pause: no decision on record.
10. Blackout tail: approve a re-encode, or accept the grey tail.
11. Formula migration, live server restart, five failing tests: lead decision.
12. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
13. #247 to #254 were merged with failing checks, as were commits d324a57c, 56be492e, 2a1f3ac9, b3a1e4a0 and b84bcc50: no decision on record.
14. GitHub account limit that skips checks: no decision.
15. Pushing the local Wave 2 branches: no decision.
16. Stylesheet order (daf130d9 is on main): confirm; change the lint in the same PR if needed.
17. Privacy wall: decide on the open items (details withheld).









































# Sheet of 07:07 EAT, Tue 15 Dec 2026

## Changed since the last sheet

As of 07:07 EAT, Tue 15 Dec 2026. Last sheet: 05:05 EAT, same day.

- Main head is now b84bcc50 (15 Dec 05:25 EAT), PR #254, "Juju Lite 1.4.3 Cinema OS". The last sheet's head, b3a1e4a0 (03:46 EAT), is one commit back.
- PR #254 is listed as merged. Its checks show FAILURE and SKIPPED. Not tested.
- Conflict: the PR count still says 58 merged and 0 open. The PR list shows #254 as merged. Not reconciled.
- Mac load (1, 5, 15 min): 3, 5, 4. Last sheet: 2, 3, 5.
- No new message, worker report or day-log entry.
- Unchanged: paid calls 15,205 for $47.0286; Inworld last ok 15 Dec 04:42 EAT; Rust 53,530 lines; finish check 1 of 23; no whole-film run on disk; skills 60; rooms drawn 0; decisions 0; APK files 1; logged attempts 626 kept, 77 reverted, 55 inconclusive.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked (reported)**
- PR #247: QA 39 of 39, pytest 76 of 76 (MUNGURA, 14 Dec 12:22). Read from a receipt, not re-run.

**Not tested (titles only)**
- PRs #248 to #254 and commits d324a57c, 56be492e, 2a1f3ac9, b3a1e4a0 and b84bcc50. Includes the cadence V2 to V6, the cutout guard and the slop guard. No test result on record.

**Failed or open**
- About 165 lead tile rejections: mostly modern photographs shown as old art, plus watermarks and text banners.
- Five tiles failed two reviewers on cut-out faults. Said fixed; not verified.
- Privacy wall: open items remain; details withheld.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- 12 Dec, via lead: local-cutter batch rejected; Y-25 and Y-31 rejected at midnight.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. The lead reports three 20½-minute films in Approvals (13 Dec, 06:50). None are on disk.
- Red and Orange dismissed (MUNGURA, 13 Dec 11:45). No reason on record. Yellow pending.
- Batch 2: title-bar credits not rendered; Red and Yellow end on one frozen second. Fixing means re-encoding.
- 724 pictures held back from the unfinished films. No decision on record.
- Engine: batch crash; defects 19 to 30 logged. Attempt 2 stop unresolved.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign. All 145 screens and 159 pop-up states were looked at by eye; errors went to units.
- Wave 2: U6b reached main through #241 (14 Dec 04:51), claimed by title.
- Still local, not pushed: U1 shell kit, U2 Chat, U3 Ideas (not committed), U4/U5 Videos and Approvals, U6a privacy wall, Builders A and C. Not on main: not on record.
- Stylesheet order: the design sheet loads after responsive on main. The design lint pins the old order (TEHUTI, 14 Dec 07:30). Not decided.
- Shortcuts still show "Behind the curtain" and "Feed". Watch-row probe written, not run.

## Mac app and APK

- One APK built. Nothing has run on a real phone.
- PR 217 (one-scan pairing) merged 13 Dec. Claimed by title; not tested.
- No Mac app build shipped. PR 233 claims one version source reading 1.4.3. PR 239 closed unmerged. Which version ships is not on record.
- Rust: 53,530 lines in 10 crates. Design-system libraries on disk: 17 entries, unchanged.

## Agents running now

- Unknown. The live agent page did not answer at 23:01, 01:03, 03:04, 05:05 or 07:07. Agent transcripts written in the last 10 minutes: 0.
- Last known: MUNGURA 14 Dec 12:22. TEHUTI 14 Dec 07:31 (Builder C). Lead's newest message 14 Dec 06:18.
- Worker stopped thumbnail work 13 Dec 01:56. T3 sign-in lost 13 Dec 01:43. Blocked.

## Money spent on services

Total $47.0286 over 15,205 calls. Unchanged since 05:05.

- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT). OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT). Google $11.7224 (170 ok; last ok 9 Dec 10:35 EAT; balance −CA$4.67, read 9 Dec).
- Inworld $10.777 (1,984 ok; last ok 15 Dec 04:42 EAT). WaveSpeed $0.288 (6 ok; last ok 25 Nov 11:24 EAT). Unsettled $0.7183 (24 failed). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- Caps: the worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled with the ledger.

## Broken, blocked or open

- PR checks show FAILURE and SKIPPED on every PR, now including #254. The GitHub account is at its limit, which skips checks. Cause not confirmed. Checks for 56be492e, 2a1f3ac9, b3a1e4a0 and b84bcc50: not on record.
- Mac load 15-minute average was 5 at 05:05 and is 4 now. Cause not on record.
- MUNGURA's local clone at c601aa0d has a dirty working tree (14 Dec 12:22). Not on record since.
- Blocked: T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow lost Y-20, Y-11, Y-25 and Y-31; Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- Main tests: five failed on clean main (13 Dec 14:28), not re-run. Audit 94, below 95.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report). About 165 tiles rejected; no re-sourcing on record.
- Conflicts: "no more image generation" against the Nano Banana cut-outs; the local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals; 58 merged in the count against #254 merged in the list.

## Waiting on Ambi

1. #238 and #239 closed unmerged: confirm or reopen.
2. Yellow's film in Approvals (none on disk): approve or reject. Say whether the Red and Orange dismissals stand.
3. Y-26 "STILL AWAKE": yes or no.
4. Y-20 "WHO'S IN THERE?": flagged for nudity by a worker (13 Dec 01:56). Only Ambi can clear it.
5. Confirm the Y-25 and Y-31 rejections; the fleet's older review still says pass.
6. Y-11 rights page for the 1938 photo; Y-05 "Lovers" copyright decision.
7. Reconnect the T3 sign-in. Choose the cutting method; none approved.
8. Nano Banana wave 2: allowed, given "no more image generation"?
9. Google balance, voice cap, and the $25 channel pause: no decision on record.
10. Blackout tail: approve a re-encode, or accept the grey tail.
11. Formula migration, live server restart, five failing tests: lead decision.
12. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
13. Merging with failing checks on #247 to #254, d324a57c, 56be492e, 2a1f3ac9, b3a1e4a0 and b84bcc50: no decision on record.
14. GitHub account limit that skips checks: no decision.
15. Pushing the local Wave 2 branches: no decision.
16. Stylesheet order (daf130d9 is on main): confirm; change the lint in the same PR if needed.
17. Privacy wall: decide on the open items (details withheld).










































# Sheet of 05:05 EAT, Tue 15 Dec 2026

## Changed since the last sheet

As of 05:05 EAT, Tue 15 Dec 2026. Last sheet: 03:04 EAT, Tue 15 Dec.

- Main head is now b3a1e4a0 (15 Dec 03:46), titled "V6 REAV Hardening". Correction: the last sheet named 56be492e as head. The commit list shows 2a1f3ac9 (14 Dec 22:01, V5, PR #253) and b3a1e4a0 above it.
- Paid calls: 15,205 (was 15,079). Total $47.0286 (was $44.5136).
- Inworld: 1,984 ok (was 1,881), last ok 15 Dec 04:42 EAT. Unsettled: $0.7183, 24 failed (was $0.1365, 9 failed).
- Rust: 53,530 lines (was 53,267). Mac load 2, 3, 5 (was 2, 2, 1).
- No new message, worker report or day-log entry.
- Unchanged: 0 PRs open, 58 merged, 2 closed. Finish check 1 of 23. No whole-film run on disk. Skills 60. Rooms drawn 0. Decisions 0. APK files 1. Logged attempts 626 kept, 77 reverted, 55 inconclusive.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked (reported)**
- PR #247: QA 39 of 39, pytest 76 of 76 (MUNGURA, 14 Dec 12:22). Read from a receipt, not re-run.

**Not tested (titles only)**
- PRs #248 to #253, and commits d324a57c, 56be492e, 2a1f3ac9 and b3a1e4a0. Includes the cadence V2 to V6 and the cutout and slop guards. No test result on record.

**Failed or open**
- About 165 lead tile rejections: mostly modern photographs shown as old art, plus watermarks and text banners.
- Five tiles failed two reviewers on cut-out faults. Said fixed; not verified.
- Privacy wall: open items remain; details withheld.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- 12 Dec, via lead: local-cutter batch rejected; Y-25 and Y-31 rejected at midnight.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. The lead reports three 20½-minute films in Approvals (13 Dec, 06:50). None are on disk.
- Red and Orange dismissed (MUNGURA, 13 Dec 11:45). No reason on record. Yellow pending.
- Batch 2: title-bar credits not rendered; Red and Yellow end on one frozen second. Fixing means re-encoding.
- 724 pictures held back from the unfinished films. No decision on record.
- Engine: batch crash; defects 19 to 30 logged. Attempt 2 stop unresolved.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign. All 145 screens and 159 pop-up states were looked at by eye; errors went to units.
- Wave 2: U6b reached main through #241 (14 Dec 04:51), claimed by title.
- Still local, not pushed: U1 shell kit, U2 Chat, U3 Ideas (not committed), U4/U5 Videos and Approvals, U6a privacy wall, Builders A and C. Not on main: not on record.
- Stylesheet order: the design sheet loads after responsive on main. The design lint pins the old order (TEHUTI, 14 Dec 07:30). Not decided.
- Shortcuts still show "Behind the curtain" and "Feed". Watch-row probe written, not run.

## Mac app and APK

- One APK built. Nothing has run on a real phone.
- PR 217 (one-scan pairing) merged 13 Dec. Claimed by title; not tested.
- No Mac app build shipped. PR 233 claims one version source reading 1.4.3. PR 239 closed unmerged. Which version ships is not on record.
- Rust: 53,530 lines in 10 crates. Design-system libraries on disk: 17 entries, unchanged.

## Agents running now

- Unknown. The agent page did not answer at 23:01, 01:03, 03:04 or 05:05. Agent transcripts written in the last 10 minutes: 0.
- Last known: MUNGURA 14 Dec 12:22. TEHUTI 14 Dec 07:31 (Builder C). Lead's newest message 14 Dec 06:18.
- Worker stopped thumbnail work 13 Dec 01:56. T3 sign-in lost 13 Dec 01:43. Blocked.

## Money spent on services

Total $47.0286 over 15,205 calls (was $44.5136 over 15,079 at 03:04).

- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT). OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT). Google $11.7224 (170 ok; last ok 9 Dec 10:35 EAT; balance −CA$4.67, read 9 Dec).
- Inworld $10.777, up $1.93 since 03:04. WaveSpeed $0.288 (6 ok; last ok 25 Nov 11:24 EAT). Unsettled $0.7183. Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- Caps: the worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled with the ledger.

## Broken, blocked or open

- Every PR shows checks FAILURE and SKIPPED, including #253. The GitHub account is at its limit, which skips checks. Cause not confirmed. Checks for 56be492e, 2a1f3ac9 and b3a1e4a0: not on record.
- Mac load 15-minute average rose to 5. Cause not on record.
- MUNGURA's local clone at c601aa0d has a dirty working tree (14 Dec 12:22). Not on record since.
- Blocked: T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow lost Y-20, Y-11, Y-25 and Y-31; Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- Main tests: five failed on clean main (13 Dec 14:28), not re-run. Audit 94, below 95.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report). About 165 tiles rejected; no re-sourcing on record.
- Conflicts: "no more image generation" against the Nano Banana cut-outs; the local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. #238 and #239 closed unmerged: confirm or reopen.
2. Yellow's film in Approvals (none on disk): approve or reject. Say whether the Red and Orange dismissals stand.
3. Y-26 "STILL AWAKE": yes or no.
4. Y-20 "WHO'S IN THERE?": flagged for nudity by a worker (13 Dec 01:56). Only Ambi can clear it.
5. Confirm the Y-25 and Y-31 rejections; the fleet's older review still says pass.
6. Y-11 rights page for the 1938 photo; Y-05 "Lovers" copyright decision.
7. Reconnect the T3 sign-in. Choose the cutting method; none approved.
8. Nano Banana wave 2: allowed, given "no more image generation"?
9. Google balance, voice cap, and the $25 channel pause: no decision on record.
10. Blackout tail: approve a re-encode, or accept the grey tail.
11. Formula migration, live server restart, five failing tests: lead decision.
12. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
13. Merging with failing checks on #247 to #253, d324a57c, 56be492e, 2a1f3ac9 and b3a1e4a0: no decision on record.
14. GitHub account limit that skips checks: no decision.
15. Pushing the local Wave 2 branches: no decision.
16. Stylesheet order (daf130d9 is on main): confirm; change the lint in the same PR if needed.
17. Privacy wall: decide on the open items (details withheld).











































# Sheet of 03:04 EAT, Tue 15 Dec 2026

## Changed since the last sheet

As of 03:04 EAT, Tue 15 Dec 2026. Last sheet: 01:03 EAT, Tue 15 Dec.

- Mac load is 2, 2, 1 (was 2, 1, 1). Cause not on record.
- No new message, worker report or day-log entry. The day log reads none.
- No new commit. Main head is still 56be492e (14 Dec 20:06).
- PR list unchanged: 0 open, 58 merged, 2 closed.
- Unchanged: spend, logged attempts, finish check, film runs, skills, decisions, rooms, APK count, Rust line count, design libraries.
- Agent transcripts written in the last 10 minutes: 0. The agent page did not answer, so running agents are unknown.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked (reported)**
- PR #247: QA 39 of 39, pytest 76 of 76 (MUNGURA, 14 Dec 12:22). Read from a receipt, not re-run.
- PRs #248 to #253, d324a57c and 56be492e: titles only. Not tested.

**Failed or open**
- Privacy wall: 39 client errors against 36 at base. Unexplained. TEHUTI still calls it complete; its sweep covered 31 of 36 templates. Open items remain; details withheld.
- About 165 lead tile rejections: mostly modern photographs shown as old art, plus watermarks and text banners.
- Five tiles failed two reviewers on cut-out faults. Said fixed; not verified.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- 12 Dec, via lead: local-cutter batch rejected; Y-25 and Y-31 rejected at midnight.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. No newest film run is listed.
- The lead reports three 20½-minute films in Approvals (13 Dec, 06:50). None are on disk.
- Red and Orange dismissed (MUNGURA, 13 Dec 11:45). No reason on record. Yellow pending.
- Batch 2: title-bar credits not rendered; Red and Yellow end on one frozen second. Fixing means re-encoding.
- 724 pictures held back from the unfinished films. No decision on record.
- Main claims, by title only, not tested on a film: Seals 1.4.3 engine; calm Cold Open with 100% vision gate (#246); Turbo Conveyor (#249); word-clock foundation (#250); cadence V2/V3 (#252); cadence V5 (#253).
- Logged attempts: 626 kept, 77 reverted, 55 inconclusive. Skills: 60. Decisions: 0.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign. All 145 screens and 159 pop-up states were looked at by eye; errors went to units.
- Wave 2: U6b reached main through #241 (14 Dec 04:51). Claimed by title.
- Still local, not pushed: U1 shell kit, U2 Chat, U3 Ideas (not committed), U4/U5 Videos and Approvals, U6a privacy wall, Builders A and C. Whether any is on main: not on record.
- Stylesheet order: the design sheet loads after responsive on main. The design lint pins the old order (TEHUTI, 14 Dec 07:30). Not decided.
- Shortcuts still show "Behind the curtain" and "Feed". Juju Lite shelf: 15 tiles live; the harvester enforces a 50% European cap (PR 187).
- Watch-row probe: written, not run. Whether the live server runs the newest code: not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone.
- PR 217 (one-scan pairing) merged 13 Dec. Claimed by title; not tested.
- No Mac app build shipped. PR 233 claims one version source reading 1.4.3. PR 239 closed unmerged. Which version ships is not on record.
- Rust: 53,267 lines in 10 crates. Design-system libraries on disk: 17 entries, unchanged.

## Agents running now

- Unknown. The agent page did not answer at 23:01, 01:03 or 03:04.
- Last known: MUNGURA 14 Dec 12:22. TEHUTI 14 Dec 07:31 (Builder C). Lead's newest message 14 Dec 06:18.
- Worker stopped thumbnail work 13 Dec 01:56. T3 sign-in lost 13 Dec 01:43. Blocked.

## Money spent on services

Total $44.5136 over 15,079 calls. Unchanged since 16:53 and at 03:04.

- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT). OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT). Google $11.7224 (170 ok; last ok 9 Dec 10:35 EAT; balance −CA$4.67, read 9 Dec). Inworld $8.8437 (1,881 ok; last ok 14 Dec 01:08 EAT).
- WaveSpeed $0.288 (6 ok; last ok 25 Nov 11:24 EAT). Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- Caps: the worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled with the ledger.

## Broken, blocked or open

- Every PR shows checks FAILURE and SKIPPED, including #253. The GitHub account is at its limit, which skips checks. Cause not confirmed. Checks for 56be492e: not on record.
- MUNGURA's local clone at c601aa0d has a dirty working tree (14 Dec 12:22). Not on record since.
- Blocked: T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow lost Y-20, Y-11, Y-25 and Y-31; Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- Engine: batch crash; defects 19 to 30 logged. Attempt 2 stop unresolved.
- Main tests: five failed on clean main (13 Dec 14:28), not re-run. Audit 94, below 95.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- About 165 tiles rejected; no re-sourcing on record.
- Conflicts: "no more image generation" against the Nano Banana cut-outs; the local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. #238 and #239 closed unmerged: confirm or reopen.
2. Yellow's film in Approvals (none on disk): approve or reject. Say whether the Red and Orange dismissals stand.
3. Y-26 "STILL AWAKE": yes or no.
4. Y-20 "WHO'S IN THERE?": flagged for nudity by a worker (13 Dec 01:56). Only Ambi can clear it.
5. Confirm the Y-25 and Y-31 rejections; the fleet's older review still says pass.
6. Y-11 rights page for the 1938 photo; Y-05 "Lovers" copyright decision.
7. Reconnect the T3 sign-in. Choose the cutting method; none approved.
8. Nano Banana wave 2: allowed, given "no more image generation"?
9. Google balance and voice cap: no decision on record.
10. Blackout tail: approve a re-encode, or accept the grey tail.
11. Formula migration, live server restart, five failing tests: lead decision.
12. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
13. Merging with failing checks on #247 to #253, d324a57c and 56be492e: no decision on record.
14. GitHub account limit that skips checks: no decision.
15. Pushing the local Wave 2 branches: no decision.
16. Stylesheet order (daf130d9 is on main): confirm; change the lint in the same PR if needed.
17. Privacy wall: decide on the open items (details withheld).












































# Sheet of 01:03 EAT, Tue 15 Dec 2026

## Changed since the last sheet

As of 01:03 EAT, Tue 15 Dec 2026. Last sheet: 23:01 EAT, Mon 14 Dec.

- Mac load fell to 2, 1, 1 (was 23, 15, 13 at 23:01). Cause not on record.
- No new message, worker report or day-log entry. The day log reads none.
- No new commit. Main head is still 56be492e (20:06, 14 Dec).
- PR list unchanged: 0 open, 58 merged, 2 closed. PR #253 still shows checks FAILURE and SKIPPED. Claimed by title only. Not tested.
- Unchanged: spend, logged attempts, finish check, film count, skills, rooms, decisions, APK count, Rust line count, design libraries.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked (reported)**
- PR #247: QA 39 of 39, pytest 76 of 76 (MUNGURA, 12:22). Read from a receipt, not re-run.
- Privacy wall: 42 of 42 privacy tests (TEHUTI, 07:06). Not in the main commit list.
- Videos and Approvals: 55 targeted tests pass; 0 console errors on 6 screens (TEHUTI, 07:27).
- PRs #248 to #253, d324a57c and 56be492e: titles only. Not tested.

**Failed or open**
- Privacy wall: 39 client errors against 36 at base. Unexplained. TEHUTI still calls it complete. Its id-route sweep covered 31 of 36 templates. Open items remain; details withheld.
- Lead's tile rejections (about 165): mostly modern photographs shown as old art, plus watermarks and text banners.
- Five tiles failed two reviewers on cut-out faults. Said fixed; not verified.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- 12 Dec, via lead: local-cutter batch rejected; Y-25 and Y-31 rejected at midnight.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. No newest film run is listed.
- The lead reports three 20½-minute films in Approvals (13 Dec, 06:50). None are on disk.
- Red and Orange dismissed (MUNGURA, 13 Dec, 11:45). No reason on record. Yellow pending.
- Batch 2: title-bar credits not rendered; Red and Yellow end on one frozen second. Fixing means re-encoding.
- 724 pictures held back from the unfinished films. No decision on record.
- Main claims, by title only, not tested on a film: Seals 1.4.3 engine, calm Cold Open with 100% vision gate (#246), Turbo Conveyor (#249), word-clock foundation (#250), cadence V2/V3 (#252), cadence V5 (#253).
- Logged attempts: 626 kept, 77 reverted, 55 inconclusive. Skills: 60. Decisions: 0.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign. All 145 screens and 159 pop-up states were looked at by eye; errors went to units (02:36).
- Wave 2: U6b reached main through #241 (07:51). Claimed by titles.
- Still local, not pushed: U1 shell kit, U2 Chat, U3 Ideas (not committed), U4/U5 Videos and Approvals, U6a privacy wall, Builders A and C. Whether any is on main: not on record.
- Stylesheet order: daf130d9 loads the design sheet after responsive. The design lint pins the old order (TEHUTI, 07:30). Not decided.
- Shortcuts still show "Behind the curtain" and "Feed". Juju Lite shelf: 15 tiles live; the harvester enforces a 50% European cap (PR 187).
- Watch-row probe: written, not run. Whether the live server runs the newest code: not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone.
- PR 217 (one-scan pairing) merged 13 Dec. Claimed by title; not tested.
- No Mac app build shipped. PR 233 claims one version source reading 1.4.3. PR 239 was closed unmerged. Which version ships is not on record.
- Rust: 53,267 lines in 10 crates. Design-system libraries on disk: 17 entries, unchanged.

## Agents running now

- The agent page did not answer at 23:01 or at 01:03. Running agents are unknown. Agent transcripts written in the last 10 minutes: 0.
- MUNGURA: last entry 12:22, 14 Dec. TEHUTI: last report 07:31, 14 Dec (Builder C). Lead: newest message 06:18, 14 Dec.
- Worker: stopped thumbnail work 01:56, 13 Dec. T3 sign-in lost 01:43. Blocked.

## Money spent on services

Total $44.5136 over 15,079 calls. Unchanged since 16:53, and at 01:03.

- DeepSeek $11.1549 (7,340 ok; last 11 Dec 23:50 EAT). OpenRouter $12.368 (5,574 ok; last 28 Nov 18:45 EAT). Google $11.7224 (170 ok; last 09 Dec 10:35 EAT; balance −CA$4.67, read 09 Dec). Inworld $8.8437 (1,881 ok; last 14 Dec 01:08 EAT).
- WaveSpeed $0.288 (6 ok). Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- Caps: the worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled with the ledger.

## Broken, blocked or open

- Every PR in the list shows checks FAILURE and SKIPPED, including #253. The GitHub account is at its limit, which skips checks. Cause not confirmed. Checks for 56be492e: not on record.
- MUNGURA's local clone: c601aa0d with a dirty working tree (12:22). Not on record since.
- Blocked: the T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow lost Y-20, Y-11, Y-25 and Y-31; Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- Engine: batch crash; defects 19 to 30 logged. Attempt 2 stop unresolved.
- Main tests: five failed on clean main (13 Dec, 14:28), not re-run. Audit 94, below 95.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- About 165 tiles rejected; no re-sourcing on record.
- Conflicts: "no more image generation" against the Nano Banana cut-outs; the local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. #238 and #239 closed unmerged: confirm or reopen.
2. Yellow's film in Approvals (none on disk): approve or reject. Say whether the Red and Orange dismissals stand.
3. Y-26 "STILL AWAKE": yes or no.
4. Y-20 "WHO'S IN THERE?": a worker flagged it for nudity (01:56, 13 Dec). Only Ambi can clear it.
5. Confirm the Y-25 and Y-31 rejections; the fleet's older review still says pass.
6. Y-11 rights page for the 1938 photo; Y-05 "Lovers" copyright decision.
7. Reconnect the T3 sign-in. Choose the cutting method; none approved.
8. Nano Banana wave 2: allowed, given "no more image generation"?
9. Google balance and voice cap: no decision on record.
10. Blackout tail: approve a re-encode, or accept the grey tail.
11. Formula migration, live server restart, five failing tests (lead decision).
12. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
13. Merging with failing checks on #247 to #253, d324a57c and 56be492e: no decision on record.
14. GitHub account limit that skips checks: no decision.
15. Pushing the local Wave 2 branches: no decision.
16. Stylesheet order (daf130d9 is on main): confirm; change the lint in the same PR if needed.
17. Privacy wall: decide on the open items (details withheld).













































# Sheet of 23:01 EAT, Mon 14 Dec 2026

## Changed since the last sheet

As of 23:01 EAT, Mon 14 Dec 2026. Last sheet: 20:59 EAT, same day.

- PR #253, "JUJU SEAL CADENCE V5 (1.4.3+)", is in the PR list. Opened 22:00 EAT, merged 22:01 EAT. Checks FAILURE and SKIPPED. Claimed by title only. Not tested. It has no commit in the commit list. The PR count still reads 58 merged, so the count and the list are not reconciled.
- Main head is still 56be492e (20:06). No new commit since the last sheet.
- Mac load: 23, 15, 13 at 23:01 (was 4, 4, 5 at 20:59). Cause not on record.
- No new message, worker report or day-log entry. The day log reads none.
- Unchanged: spend, logged attempts, finish check, film count, skills, rooms, decisions, APK count, Rust line count, design libraries.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked (reported)**
- PR #247: QA 39 of 39, pytest 76 of 76 (MUNGURA, 12:22). Read from a receipt, not re-run.
- Privacy wall: 42 of 42 privacy tests (TEHUTI, 07:06). Not in the main commit list.
- Videos and Approvals: 55 targeted tests pass; 0 console errors on 6 screens (TEHUTI, 07:27).
- PRs #248 to #253, d324a57c and 56be492e: titles only. Not tested.

**Failed or open**
- Privacy wall: 39 client errors against 36 at base. Unexplained. TEHUTI still calls it complete. Its id-route sweep covered 31 of 36 templates. Open security items remain; details withheld.
- Lead's tile rejections (about 165): mostly modern photographs shown as old art, plus watermarks and text banners.
- Five tiles failed two reviewers on cut-out faults. Said fixed; not verified.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- 12 Dec, via lead: local-cutter batch rejected; Y-25 and Y-31 rejected at midnight.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. No newest film run is listed.
- The lead reports three 20½-minute films in Approvals (13 Dec, 06:50). None are on disk.
- Red and Orange dismissed (MUNGURA, 13 Dec, 11:45). No reason on record. Yellow pending.
- Batch 2: title-bar credits not rendered; Red and Yellow end on one frozen second. Fixing means re-encoding.
- 724 pictures held back from the unfinished films. No decision on record.
- Main claims, by title only, not tested on a film: Seals 1.4.3 engine, calm Cold Open with 100% vision gate (#246), Turbo Conveyor (#249), word-clock foundation (#250), cadence V2/V3 (#252), cadence V5 (#253).
- Logged attempts: 626 kept, 77 reverted, 55 inconclusive. Skills: 60. Decisions: 0.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign. All 145 screens and 159 pop-up states were looked at by eye; errors went to units (02:36).
- Wave 2: U6b reached main through #241 (07:51). Claimed by titles.
- Still local, not pushed: U1 shell kit, U2 Chat, U3 Ideas (not committed), U4/U5 Videos and Approvals, U6a privacy wall, Builders A and C. Whether any is on main: not on record.
- Stylesheet order: daf130d9 loads the design sheet after responsive. The design lint pins the old order (TEHUTI, 07:30). Not decided.
- Shortcuts still show "Behind the curtain" and "Feed". Juju Lite shelf: 15 tiles live; the harvester enforces a 50% European cap (PR 187).
- Watch-row probe: written, not run. Whether the live server runs the newest code: not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone.
- PR 217 (one-scan pairing) merged 13 Dec. Claimed by title; not tested.
- No Mac app build shipped. PR 233 claims one version source reading 1.4.3. PR 239 was closed unmerged. Which version ships is not on record.
- Rust: 53,267 lines in 10 crates. Design-system libraries on disk: 17 entries, unchanged.

## Agents running now

- The agent page did not answer at 23:01. Running agents are unknown. Agent transcripts written in the last 10 minutes: 0.
- MUNGURA: last entry 12:22, 14 Dec. TEHUTI: last report 07:31, 14 Dec (Builder C). Lead: newest message 06:18, 14 Dec.
- Worker: stopped thumbnail work 01:56, 13 Dec. T3 sign-in lost 01:43. Blocked.

## Money spent on services

Total $44.5136 over 15,079 calls. Unchanged since 16:53, and still at 23:01.

- DeepSeek $11.1549 (7,340 ok; last 11 Dec 23:50 EAT). OpenRouter $12.368 (5,574 ok; last 28 Nov 18:45 EAT). Google $11.7224 (170 ok; last 09 Dec 10:35 EAT; balance −CA$4.67, read 09 Dec). Inworld $8.8437 (1,881 ok; last 14 Dec 01:08 EAT).
- WaveSpeed $0.288 (6 ok). Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- Caps: the worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled with the ledger.

## Broken, blocked or open

- Every PR in the list shows checks FAILURE and SKIPPED, including #253. The GitHub account is at its limit, which skips checks. Cause not confirmed. Checks for 56be492e: not on record.
- MUNGURA's local clone: c601aa0d with a dirty working tree (12:22). Not on record since.
- Blocked: the T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow lost Y-20, Y-11, Y-25 and Y-31; Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- Engine: batch crash; defects 19 to 30 logged. Attempt 2 stop unresolved.
- Main tests: five failed on clean main (13 Dec, 14:28), not re-run. Audit 94, below 95.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- About 165 tiles rejected; no re-sourcing on record.
- Conflicts: "no more image generation" against the Nano Banana cut-outs; the local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. #238 and #239 closed unmerged: confirm or reopen.
2. Yellow's film in Approvals (none on disk): approve or reject. Say whether the Red and Orange dismissals stand.
3. Y-26 "STILL AWAKE": yes or no.
4. Y-20 "WHO'S IN THERE?": a worker flagged it for nudity (01:56, 13 Dec). Only Ambi can clear it.
5. Confirm the Y-25 and Y-31 rejections; the fleet's older review still says pass.
6. Y-11 rights page for the 1938 photo; Y-05 "Lovers" copyright decision.
7. Reconnect the T3 sign-in. Choose the cutting method; none approved.
8. Nano Banana wave 2: allowed, given "no more image generation"?
9. Google balance and voice cap: no decision on record.
10. Blackout tail: approve a re-encode, or accept the grey tail.
11. Formula migration, live server restart, five failing tests (lead decision).
12. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
13. Merging with failing checks on #247 to #253, d324a57c and 56be492e: no decision on record.
14. GitHub account limit that skips checks: no decision.
15. Pushing the local Wave 2 branches: no decision.
16. Stylesheet order (daf130d9 is on main): confirm; change the lint in the same PR if needed.
17. Privacy wall: decide on the open items (details withheld).














































# Sheet of 20:59 EAT, Mon 14 Dec 2026

## Changed since the last sheet

As of 20:59 EAT, Mon 14 Dec 2026. Last sheet: 18:55 EAT, same day.

- Main head is now 56be492e (20:06). The last sheet had d324a57c (18:12). Subject: "fix(harvester): kill raw refill spoken-word pot queries, disambiguate Friedrich Max Muller & ban factory nameplates/cookware". No PR number. Claimed by title only. Not tested.
- PR list unchanged: 0 open, 58 merged, 2 closed. The new commit is not in the PR list. Not reconciled.
- Mac load: 4, 4, 5 at 20:59 (was 16, 15, 15 at 18:55). Cause not on record.
- No new message, worker report or day-log entry. The day log reads none.
- Unchanged: spend, logged attempts, finish check, film count, skills, rooms, decisions, APK count, Rust line count, design libraries.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked (reported)**
- PR #247: QA 39 of 39, pytest 76 of 76 (MUNGURA, 12:22). Read from a receipt, not re-run.
- Privacy wall: 42 of 42 privacy tests (TEHUTI, 07:06). Not in the main commit list.
- Videos and Approvals: 55 targeted tests pass; 0 console errors on 6 screens (TEHUTI, 07:27).
- PRs #248 to #252, d324a57c and 56be492e: titles only. Not tested.

**Failed or open**
- Privacy wall: 39 client errors against 36 at base. Unexplained. TEHUTI still calls it complete. Its id-route sweep covered 31 of 36 templates. Open security items remain; details withheld.
- Lead's tile rejections (about 165): mostly modern photographs shown as old art, plus watermarks and text banners.
- Five tiles failed two reviewers on cut-out faults. Said fixed; not verified.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- 12 Dec, via lead: local-cutter batch rejected; Y-25 and Y-31 rejected at midnight.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. No newest film run is listed.
- The lead reports three 20½-minute films in Approvals (13 Dec, 06:50). None are on disk.
- Red and Orange dismissed (MUNGURA, 13 Dec, 11:45). No reason on record. Yellow pending.
- Batch 2: title-bar credits not rendered; Red and Yellow end on one frozen second. Fixing means re-encoding.
- 724 pictures held back from the unfinished films. No decision on record.
- Main claims: Seals 1.4.3 engine, calm Cold Open with 100% vision gate (#246), Turbo Conveyor (#249), word-clock foundation (#250), cadence V2/V3 (#252). Claimed by titles; not tested on a film.
- Logged attempts: 626 kept, 77 reverted, 55 inconclusive. Skills: 60. Decisions: 0.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign. All 145 screens and 159 pop-up states were looked at by eye; errors went to units (02:36).
- Wave 2: U6b reached main through #241 (07:51). Claimed by titles.
- Still local, not pushed: U1 shell kit, U2 Chat, U3 Ideas (not committed), U4/U5 Videos and Approvals, U6a privacy wall, Builders A and C. Whether any is on main: not on record.
- Stylesheet order: daf130d9 loads the design sheet after responsive. The design lint pins the old order (TEHUTI, 07:30). Not decided.
- Shortcuts still show "Behind the curtain" and "Feed". Juju Lite shelf: 15 tiles live; the harvester enforces a 50% European cap (PR 187).
- Watch-row probe: written, not run. Whether the live server runs the newest code: not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone.
- PR 217 (one-scan pairing) merged 13 Dec. Claimed by title; not tested.
- No Mac app build shipped. PR 233 claims one version source reading 1.4.3. PR 239 was closed unmerged. Which version ships is not on record.

## Agents running now

- The agent page did not answer at 20:59. Running agents are unknown. Agent transcripts written in the last 10 minutes: 0.
- MUNGURA: last entry 12:22, 14 Dec. TEHUTI: last report 07:31, 14 Dec (Builder C). Lead: newest message 06:18, 14 Dec.
- Worker: stopped thumbnail work 01:56, 13 Dec. T3 sign-in lost 01:43. Blocked.

## Money spent on services

Total $44.5136 over 15,079 calls. Unchanged since 16:53, and still at 20:59.

- DeepSeek $11.1549 (7,340 ok; last 11 Dec 23:50 EAT). OpenRouter $12.368 (5,574 ok; last 28 Nov 18:45 EAT). Google $11.7224 (170 ok; last 09 Dec 10:35 EAT; balance −CA$4.67, read 09 Dec). Inworld $8.8437 (1,881 ok; last 14 Dec 01:08 EAT).
- WaveSpeed $0.288 (6 ok). Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- Caps: the worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled with the ledger.

## Broken, blocked or open

- Every PR shows checks FAILURE and SKIPPED, #247 to #252 included. The GitHub account is at its limit, which skips checks. Cause not confirmed. Checks for 56be492e are not on record.
- MUNGURA's local clone: c601aa0d with a dirty working tree (12:22). Not on record since.
- Blocked: the T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow lost Y-20, Y-11, Y-25 and Y-31; Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- Engine: batch crash; defects 19 to 30 logged. Attempt 2 stop unresolved.
- Main tests: five failed on clean main (13 Dec, 14:28), not re-run. Audit 94, below 95.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- About 165 tiles rejected; no re-sourcing on record.
- Conflicts: "no more image generation" against the Nano Banana cut-outs; the local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. #238 and #239 closed unmerged: confirm or reopen.
2. Yellow's film in Approvals (none on disk): approve or reject. Say whether the Red and Orange dismissals stand.
3. Y-26 "STILL AWAKE": yes or no.
4. Y-20 "WHO'S IN THERE?": a worker flagged it for nudity (01:56, 13 Dec). Only Ambi can clear it.
5. Confirm the Y-25 and Y-31 rejections; the fleet's older review still says pass.
6. Y-11 rights page for the 1938 photo; Y-05 "Lovers" copyright decision.
7. Reconnect the T3 sign-in. Choose the cutting method; none approved.
8. Nano Banana wave 2: allowed, given "no more image generation"?
9. Google balance and voice cap: no decision on record.
10. Blackout tail: approve a re-encode, or accept the grey tail.
11. Formula migration, live server restart, five failing tests (lead decision).
12. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
13. Merging with failing checks on #247 to #252 and d324a57c, and now 56be492e: no decision on record.
14. GitHub account limit that skips checks: no decision.
15. Pushing the local Wave 2 branches: no decision.
16. Stylesheet order (daf130d9 is on main): confirm; change the lint in the same PR if needed.
17. Privacy wall: decide on the open items (details withheld).















































# Sheet of 18:55 EAT, Mon 14 Dec 2026

## Changed since the last sheet

As of 18:55 EAT, Mon 14 Dec 2026. Last sheet: 16:53 EAT, same day.

- Main head is now d324a57c (18:12). The last sheet had b8f87040 (15:22).
- New on main: #252 (8d9ddc4c, 17:32 EAT). Title: cinema cadence V2/V3, search craft, 12x3 crew. Also d324a57c (18:12), with no PR number in the list. Title: search craft V4, 6-facet broadening. Both claimed by title only. Not tested.
- PR list shows 0 open, 58 merged, 2 closed. The list now includes #252 as merged. Not reconciled.
- Mac load at 18:55: 16, 15, 15 (was 4, 5, 5). Cause not on record.
- Rust: 53,267 lines in 10 crates (was 52,448).
- Unchanged: spend, logged attempts, finish check, film count, skills, rooms, decisions, APK count, agent page.
- No new message or worker report. Newest day-log entry: MUNGURA, 12:22.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked (reported)**
- PR #247: QA 39 of 39, pytest 76 of 76 (MUNGURA, 12:22). Read from a receipt, not re-run.
- Privacy wall: 42 of 42 privacy tests (TEHUTI, 07:06). Not in the main commit list.
- Videos and Approvals: 55 targeted tests pass; 0 console errors on 6 screens (TEHUTI, 07:27).
- PRs #248 to #252 and d324a57c: titles only. Not tested.

**Failed or open**
- Privacy wall: 39 client errors against 36 at base. Unexplained. TEHUTI still calls it complete. Its id-route sweep covered 31 of 36 templates. Open security items remain; details withheld.
- Lead's tile rejections (about 165): mostly modern photographs shown as old art, plus watermarks and text banners.
- Five tiles failed two reviewers on cut-out faults. Said fixed; not verified.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- 12 Dec, via lead: local-cutter batch rejected; Y-25 and Y-31 rejected at midnight.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. The lead reports three 20½-minute films in Approvals (13 Dec, 06:50). None are on disk. No film run is listed as newest.
- Red and Orange dismissed (MUNGURA, 13 Dec, 11:45). No reason on record. Yellow pending.
- Batch 2: title-bar credits not rendered; Red and Yellow end on one frozen second. Fixing means re-encoding.
- 724 pictures held back from the unfinished films. No decision on record.
- Main claims: Seals 1.4.3 engine, calm Cold Open with 100% vision gate (#246), Turbo Conveyor (#249), word-clock foundation (#250), cadence V2/V3 (#252). Claimed by titles; not tested on a film.
- Logged attempts: 626 kept, 77 reverted, 55 inconclusive. Skills: 60. Decisions: 0.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign. All 145 screens and 159 pop-up states were looked at by eye; errors went to units (02:36).
- Wave 2: U6b reached main through #241 (07:51). Claimed by titles.
- Still local, not pushed: U1 shell kit, U2 Chat, U3 Ideas (not committed), U4/U5 Videos and Approvals, U6a privacy wall, Builders A and C. Whether any is on main: not on record.
- Stylesheet order: daf130d9 loads the design sheet after responsive. The design lint pins the old order (TEHUTI, 07:30). Not decided.
- Shortcuts still show "Behind the curtain" and "Feed". Juju Lite shelf: 15 tiles live; the harvester enforces a 50% European cap (PR 187).
- Watch-row probe: written, not run. Whether the live server runs the newest code: not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone.
- PR 217 (one-scan pairing) merged 13 Dec. Claimed by title; not tested.
- No Mac app build shipped. PR 233 claims one version source reading 1.4.3. PR 239 was closed unmerged. Which version ships is not on record.

## Agents running now

- The agent page did not answer at 18:55. Running agents are unknown. Agent transcripts written in the last 10 minutes: 0.
- MUNGURA: last entry 12:22, 14 Dec. TEHUTI: last report 07:31, 14 Dec (Builder C). Lead: newest message 06:18, 14 Dec.
- Worker: stopped thumbnail work 01:56, 13 Dec. T3 sign-in lost 01:43. Blocked.

## Money spent on services

Total $44.5136 over 15,079 calls. Unchanged since 16:53.
- DeepSeek $11.1549 (7,340 ok; last 11 Dec 23:50 EAT). OpenRouter $12.368 (5,574 ok; last 28 Nov 18:45 EAT). Google $11.7224 (170 ok; last 09 Dec 10:35 EAT; balance −CA$4.67, read 09 Dec). Inworld $8.8437 (1,881 ok; last 14 Dec 01:08 EAT).
- WaveSpeed $0.288 (6 ok). Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- Caps: the worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled with the ledger.

## Broken, blocked or open

- Every PR shows checks FAILURE and SKIPPED, #247 to #252 included. The GitHub account is at its limit, which skips checks. Cause not confirmed.
- MUNGURA's local clone: c601aa0d with a dirty working tree (12:22). Not on record since.
- Blocked: the T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow lost Y-20, Y-11, Y-25, Y-31; Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- Engine: batch crash; defects 19 to 30 logged. Attempt 2 stop unresolved.
- Main tests: five failed on clean main (13 Dec, 14:28), not re-run. Audit 94, below 95.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- About 165 tiles rejected; no re-sourcing on record.
- Conflicts: "no more image generation" against the Nano Banana cut-outs; the local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. #238 and #239 closed unmerged: confirm or reopen.
2. Yellow's film in Approvals (none on disk): approve or reject. Say whether the Red and Orange dismissals stand.
3. Y-26 "STILL AWAKE": yes or no.
4. Y-20 "WHO'S IN THERE?": a worker flagged it for nudity (01:56, 13 Dec). Only Ambi can clear it.
5. Confirm the Y-25 and Y-31 rejections; the fleet's older review still says pass.
6. Y-11 rights page for the 1938 photo; Y-05 "Lovers" copyright decision.
7. Reconnect the T3 sign-in. Choose the cutting method; none approved.
8. Nano Banana wave 2: allowed, given "no more image generation"?
9. Google balance and voice cap: no decision on record.
10. Blackout tail: approve a re-encode, or accept the grey tail.
11. Formula migration, live server restart, five failing tests (lead decision).
12. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
13. Merging with failing checks on #247 to #252 and d324a57c: no decision on record.
14. GitHub account limit that skips checks: no decision.
15. Pushing the local Wave 2 branches: no decision.
16. Stylesheet order (daf130d9 is on main): confirm; change the lint in the same PR if needed.
17. Privacy wall: decide on the open items (details withheld).
















































# Sheet of 16:53 EAT, Mon 14 Dec 2026

## Changed since the last sheet

As of 16:53 EAT, Mon 14 Dec 2026. Last sheet: 14:51 EAT, same day.

- Main head is now b8f87040 (15:22). The last sheet had 9ac1bcf6 (13:35).
- New on main: #249 (45e50d20, 13:44), #250 (c015a502, 15:14), #251 (b8f87040, 15:22). #249 now appears on the commit list.
- PR list times are UTC. #247 merged 08:44 UTC, which is 11:44 EAT and matches the commit list. #248 and #249 are 13:35 and 13:44 EAT. The last sheet's 10:35 and 10:44 were UTC. The 12:22 in the last sheet is a log entry, not a merge time.
- PR count line unchanged: 0 open, 58 merged, 2 closed. The PR list shows #250 and #251 merged. Not reconciled.
- Mac load at 16:53: 4, 5, 5 (was 2, 4, 4).
- Rust: 52,448 lines in 10 crates (was 52,346).
- Unchanged: spend, logged attempts, finish check, film count, rooms, decisions.
- No new message or worker report. Newest day-log entry: MUNGURA, 12:22.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked (reported)**
- PR #247: QA 39 of 39, pytest 76 of 76 (MUNGURA, 12:22). Read from a receipt, not re-run.
- Privacy wall: 42 of 42 privacy tests (TEHUTI, 07:06). Not in the main commit list.
- Videos and Approvals: 55 targeted tests pass; 0 console errors on 6 screens (TEHUTI, 07:27).
- PRs #248 to #251: titles only. Checks FAILURE and SKIPPED. Not tested.

**Failed or open**
- Privacy wall: 39 client errors against 36 at base. Unexplained. TEHUTI still calls it complete. Its id-route sweep covered 31 of 36 templates (correction, 06:58). One open security item, details withheld.
- Lead's tile rejections (about 165): mostly modern photographs shown as old art, plus watermarks and text banners.
- Five tiles failed two reviewers on cut-out faults. Said fixed; not verified.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- 12 Dec, via lead: local-cutter batch rejected; Y-25 and Y-31 rejected at midnight.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. The lead reports three 20½-minute films in Approvals (13 Dec, 06:50). None are on disk.
- Red and Orange dismissed (MUNGURA, 13 Dec, 11:45). No reason on record. Yellow pending.
- Batch 2: title-bar credits not rendered; Red and Yellow end on one frozen second. Fixing means re-encoding.
- 724 pictures held back from the unfinished films. No decision on record.
- Main claims the Seals 1.4.3 engine, the calm Cold Open with 100% vision gate (#246), the Turbo Conveyor (#249) and the word-clock foundation (#250). Claimed by titles; not tested on a film.
- Logged attempts: 626 kept, 77 reverted, 55 inconclusive. Skills: 60. Decisions: 0.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign. All 145 screens and 159 pop-up states were looked at by eye; errors went to units (02:36).
- Wave 2: U6b reached main through #241 (07:51). Main commits from 07:36 to 07:48 touch Channels, Ideas and stylesheet order. Claimed by titles.
- Still local, not pushed: U1 shell kit, U2 Chat, U3 Ideas (not committed), U4/U5 Videos and Approvals, U6a privacy wall, Builders A and C. Whether any is on main: not on record.
- Stylesheet order: daf130d9 loads the design sheet after responsive. The design lint pins the old order (TEHUTI, 07:30). Not decided.
- Shortcuts still show "Behind the curtain" and "Feed". Juju Lite shelf: 15 tiles live; the harvester enforces a 50% European cap (PR 187).
- Watch-row probe: written, not run. Whether the live server runs the newest code: not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone.
- PR 217 (one-scan pairing) merged 13 Dec. Claimed by title; not tested.
- No Mac app build shipped. PR 233 claims one version source reading 1.4.3. PR 239 was closed unmerged. Which version ships is not on record.

## Agents running now

- The agent page did not answer at 16:53. Running agents are unknown. Agent transcripts written in the last 10 minutes: 0.
- MUNGURA: last entry 12:22, 14 Dec. TEHUTI: last report 07:31, 14 Dec (Builder C). Lead: newest message 06:18, 14 Dec.
- Worker: stopped thumbnail work 01:56, 13 Dec. T3 sign-in lost 01:43. Blocked.

## Money spent on services

Total $44.5136 over 15,079 calls. Unchanged since 14:51.
- DeepSeek $11.1549 (7,340 ok; last 11 Dec 23:50 EAT). OpenRouter $12.368 (5,574 ok; last 28 Nov 18:45 EAT). Google $11.7224 (170 ok; last 09 Dec 10:35 EAT; balance −CA$4.67, read 09 Dec). Inworld $8.8437 (1,881 ok; last 14 Dec 01:08 EAT).
- WaveSpeed $0.288 (6 ok). Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- Caps: the worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled with the ledger.

## Broken, blocked or open

- Every PR shows checks FAILURE and SKIPPED, #247 to #251 included. The GitHub account is at its limit, which skips checks. Cause not confirmed.
- MUNGURA's local clone: c601aa0d with a dirty working tree (12:22). Not on record since.
- Blocked: the T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow lost Y-20, Y-11, Y-25, Y-31; Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- Engine: batch crash; defects 19 to 30 logged. Attempt 2 stop unresolved.
- Main tests: five failed on clean main (13 Dec, 14:28), not re-run. Audit 94, below 95.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- About 165 tiles rejected; no re-sourcing on record.
- Conflicts: "no more image generation" against the Nano Banana cut-outs; the local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. #238 and #239 closed unmerged: confirm or reopen.
2. Yellow's film in Approvals (none on disk): approve or reject. Say whether the Red and Orange dismissals stand.
3. Y-26 "STILL AWAKE": yes or no.
4. Y-20 "WHO'S IN THERE?": a worker flagged it for nudity (01:56, 13 Dec). Only Ambi can clear it.
5. Confirm the Y-25 and Y-31 rejections; the fleet's older review still says pass.
6. Y-11 rights page for the 1938 photo; Y-05 "Lovers" copyright decision.
7. Reconnect the T3 sign-in. Choose the cutting method; none approved.
8. Nano Banana wave 2: allowed, given "no more image generation"?
9. Google balance and voice cap: no decision on record.
10. Blackout tail: approve a re-encode, or accept the grey tail.
11. Formula migration, live server restart, five failing tests (lead decision).
12. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
13. Merging with failing checks on #247 to #251: no decision on record.
14. GitHub account limit that skips checks: no decision.
15. Pushing the local Wave 2 branches: no decision.
16. Stylesheet order (daf130d9 is on main): confirm; change the lint in the same PR if needed.
17. Privacy wall: decide on the open items (details withheld).

















































# Sheet of 14:51 EAT, Mon 14 Dec 2026

## Changed since the last sheet

As of 14:51 EAT, Mon 14 Dec 2026. Last sheet: 12:50 EAT, same day.

- Main head is now 9ac1bcf6 (13:35), per the commit list. The last sheet had c601aa0d.
- PR #248 (shared cross-seal Image Cooldown Ledger) and PR #249 (Dual-Lane Pinterest/Wellcome, 80% Turbo Cinema Conveyor) show merged on the PR list at 10:35 and 10:44. The last sheet did not name them. #249 is missing from the commit list. Not reconciled.
- PR #247 merge time now has three values: 08:44 (PR list), 11:44 (commit list), 12:22 (MUNGURA). Not reconciled.
- PR count unchanged: 0 open, 58 merged, 2 closed.
- Mac load at 14:51: 2, 4, 4 (was 3, 9, 12).
- Unchanged: spend, logged attempts, finish check, film count.
- No new message or worker report. Newest day-log entry: MUNGURA, 12:22.

## What worked and what failed

Judged by whoever is named. "Reported" means not judged by Ambi.

**Worked (reported)**
- PR #247: QA 39 of 39, pytest 76 of 76 (MUNGURA, 12:22). Read from a receipt, not re-run.
- PRs #248 and #249: titles only. Checks FAILURE and SKIPPED. Not tested.
- Privacy wall at 9f48b238: 42 of 42 privacy tests (TEHUTI, 07:06). Not in the main commit list.
- Videos and Approvals: 55 targeted tests pass; 0 console errors on 6 screens (TEHUTI, 07:27).

**Failed or open**
- Privacy wall: 39 client errors against 36 at base. Unexplained. TEHUTI still calls it complete. Its id-route sweep covered 31 of 36 templates (correction, 06:58).
- Two write routes unfixed. One security item open. Details withheld.
- Attempt 2 stopped before render with 0 masters (lead, 06:50, 13 Dec).
- Lead's tile rejections (about 165): mostly modern photographs shown as old art, plus watermarks and text banners.
- Five tiles failed two reviewers on cut-out faults. Said fixed; not verified.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed 22:09; not re-judged.
- 12 Dec, via lead: local-cutter batch rejected; Y-25 and Y-31 rejected at midnight.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. The lead reported three 20½-minute films in Approvals (06:50, 13 Dec). None are on disk.
- Red and Orange dismissed (MUNGURA, 11:45, 13 Dec), no reason on record. Yellow pending.
- Attempt 1 took 8 h 36 min for three films. Attempt 2 ran 2 h 03 min and made 0 masters.
- Batch 2: title-bar credits not rendered; Red and Yellow end on one frozen second. Fixing means re-encoding.
- 724 pictures held back from the unfinished films. No decision on record.
- Main claims the Seals 1.4.3 engine, the calm Cold Open with 100% vision gate (PR #246) and the Turbo Conveyor (PR #249). Claimed by titles; not tested on a film.
- Logged attempts: 626 kept, 77 reverted, 55 inconclusive. Rust: 52,346 lines in 10 crates. Skills: 60. Decisions: 0.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign. All 145 screens and 159 pop-up states were looked at by eye; errors went to units (02:36).
- Wave 2: U6b reached main through #241 (07:51). Main commits from 07:36 to 07:48 touch Channels, Ideas and stylesheet order. Claimed by titles.
- Still local, not pushed: U1 shell kit, U2 Chat, U3 Ideas (not committed), U4/U5 Videos and Approvals, U6a privacy wall, Builders A and C. Whether any is on main: not on record.
- Stylesheet order: daf130d9 loads the design sheet after responsive. The design lint pins the old order (TEHUTI, 07:30). Not decided.
- Shortcuts still show "Behind the curtain" and "Feed". Juju Lite shelf: 15 tiles live; the harvester enforces a 50% European cap (PR 187).
- Watch-row probe: written, not run. Whether the live server runs the newest code: not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone.
- PR 217 (one-scan pairing) merged 13 Dec. Claimed by title; not tested.
- No Mac app build shipped. PR 233 claims one version source reading 1.4.3. PR 239 was closed unmerged. Which version ships is not on record.

## Agents running now

- The agent page did not answer at 14:51. Running agents are unknown. Agent transcripts written in the last 10 minutes: 0.
- MUNGURA: last entry 12:22, 14 Dec. TEHUTI: last report 07:31, 14 Dec (Builder C).
- Lead: newest message 06:18, 14 Dec.
- Worker: stopped thumbnail work 01:56, 13 Dec. T3 sign-in lost 01:43. Blocked.
- Gemini fleet took the thumbnail thread 00:56, 13 Dec. Status not on record.

## Money spent on services

Total $44.5136 over 15,079 calls. Unchanged since 12:50.
- DeepSeek $11.1549 (7,340 ok; last 11 Dec 23:50 EAT). OpenRouter $12.368 (5,574 ok; last 28 Nov 18:45 EAT). Google $11.7224 (170 ok; last 09 Dec 10:35 EAT; balance −CA$4.67, read 09 Dec). Inworld $8.8437 (1,881 ok; last 14 Dec 01:08 EAT).
- WaveSpeed $0.288 (6 ok). Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger.
- Caps: the worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled with the ledger.

## Broken, blocked or open

- Every PR shows checks FAILURE and SKIPPED, #247 to #249 included. The GitHub account is at its limit, which skips checks. Cause not confirmed.
- #249 is merged on the PR list but absent from the main commit list.
- MUNGURA's local clone: c601aa0d with a dirty working tree (12:22). Not on record since.
- Blocked: the T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow lost Y-20, Y-11, Y-25, Y-31; Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- Engine: batch crash; defects 19 to 30 logged. Attempt 2 stop unresolved.
- Privacy wall: unexplained 39 against 36 errors; two write routes unfixed.
- Main tests: five failed on clean main (13 Dec, 14:28), not re-run. Audit 94, below 95.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- About 165 tiles rejected; no re-sourcing on record.
- Conflicts: "no more image generation" against the Nano Banana cut-outs; the local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. #238 and #239 closed unmerged: confirm or reopen.
2. Yellow's film in Approvals (none on disk): approve or reject. Say whether the Red and Orange dismissals stand.
3. Y-26 "STILL AWAKE": yes or no.
4. Y-20 "WHO'S IN THERE?": a worker flagged it for nudity (01:56, 13 Dec). Only Ambi can clear it.
5. Confirm the Y-25 and Y-31 rejections; the fleet's older review still says pass.
6. Y-11 rights page for the 1938 photo; Y-05 "Lovers" copyright decision.
7. Reconnect the T3 sign-in. Choose the cutting method; none approved.
8. Nano Banana wave 2: allowed, given "no more image generation"?
9. Google balance and voice cap: no decision on record.
10. Blackout tail: approve a re-encode, or accept the grey tail.
11. Formula migration, live server restart, five failing tests (lead decision).
12. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
13. Merging with failing checks on #247, #248, #249 and other recent PRs: no decision on record.
14. GitHub account limit that skips checks: no decision.
15. Pushing the local Wave 2 branches: no decision.
16. Stylesheet order (daf130d9 is on main): confirm; change the lint in the same PR if needed.
17. Privacy wall: fix or accept the two write routes and the open security item.
18. Which merge time for #247 is right: 08:44, 11:44 or 12:22.


















































# Sheet of 12:50 EAT, Mon 14 Dec 2026

## Changed since the last sheet

As of 12:50 EAT, Mon 14 Dec 2026. Last sheet: 10:49 EAT, same day.

- Pull requests: 0 open, 58 merged, 2 closed. Count unchanged.
- PR #247, "Living Harness 2.0", appears on the GitHub list as merged at 08:44. Checks show FAILURE and SKIPPED. MUNGURA reports it merged as 4641f8a1 at 12:22, with QA 39 of 39 and pytest 76 of 76, read from a receipt and not re-run. The two merge times do not match. Not reconciled.
- MUNGURA: the local clone is still on c601aa0d with a dirty working tree.
- Reports now on record, all older than the last sheet and not in it. Each is on a local branch, not pushed:
  - Ideas as one ranked gallery (W2-U3): click proof done, nothing committed (TEHUTI, 06:06).
  - Chat redesign at 2a2226f4: 14 purpose tests green (TEHUTI, 06:58).
  - Privacy wall (W2-U6a) at 9f48b238: reported complete, exit check TRUE (TEHUTI, 07:06). Correction at 06:58: the 05:12 id-route sweep covered 31 of 36 templates, not 36.
  - Videos and Approvals: 55 targeted tests pass (TEHUTI, 07:27).
  - Shell and Chat, Builder A: committed (TEHUTI, 07:30).
- Mac load at 12:50: 3, 9, 12 (was 3, 6, 10).
- Unchanged: spend, logged attempts (626 kept, 77 reverted, 55 inconclusive), finish check, film count.

## What worked and what failed

Judged by whoever is named.

**Worked (reported, not judged by Ambi)**
- PR #247: QA 39 of 39, pytest 76 of 76 (MUNGURA, 12:22). Not re-run.
- Privacy wall at 9f48b238: 42 of 42 privacy tests, law lint 8 of 8 (TEHUTI, 07:06). Not on main; push status not on record.
- Videos and Approvals: 55 targeted tests pass; 6 screens show 0 console errors (TEHUTI, 07:27).
- Visual shell: 88 tests green; screenshots viewed by the builder (TEHUTI, 07:30).
- Older: Attempt 1 films stitched at readiness 100 (lead's checks). Voice 405 lines reused, $0.00 (lead). Control inventory 1,407 controls (TEHUTI).

**Failed or open**
- Privacy wall: 39 client errors against 36 at base. The +3 is not explained on record. TEHUTI still reports the wall complete.
- Privacy wall: two write routes listed to the lead, not fixed. Details withheld.
- Attempt 2 stopped before render with 0 masters (lead, 06:50, 13 Dec). Unresolved.
- Lead's tile rejections, 06:06 to 06:18 (read as 14 Dec): about 165 tiles. Most were modern photographs shown as old art, plus watermarks and text banners. Lead's judgement.
- Yellow's 35 picture flags: loose matches, one dark face (lead).
- Five tiles failed two reviewers on cut-out faults. Said fixed; not verified.
- Two failing tests sit in other builders' Ideas and Chat files. Three neighbour chat tests fail at base too (TEHUTI).

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed at 22:09. Not re-judged.
- 12 Dec, via lead: local-cutter batch rejected. Y-25 and Y-31 rejected at midnight.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. The lead reported three 20½-minute films in Approvals (06:50, 13 Dec). None are on disk. Red and Orange were dismissed (MUNGURA, 11:45, 13 Dec), no reason on record. Yellow is pending.
- Attempt 1 took 8 h 36 min for three films. Attempt 2 ran 2 h 03 min and made 0 masters. No frozen-frame, flash, loudness or black-frame result exists for it.
- Batch 2: title-bar credits not rendered. Red and Yellow end with one frozen second. Fixing means re-encoding.
- The three unfinished films hold 724 pictures back. No decision on record.
- Main claims the Seals 1.4.3 engine, full-colour foundation, newer-pack priority, cinema master docs, and the calm Cold Open with 100% vision gate (PR #246). Claimed by titles; not tested on a film.
- Rust: 52,346 lines in 10 crates. Skills: 60. Decisions: 0.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign. All 145 screens and 159 pop-up states were looked at by eye; every error was given to a unit (02:36).
- Wave 2: U6b reached main through #241 (07:51). Still local, not pushed: U1 shell kit (05:00), U2 Chat (06:58), U3 Ideas (not committed), U4/U5 Videos and Approvals (07:27), U6a privacy wall (07:06), Builders A and C (07:30, 07:31). Whether any of these is on main beyond U6b: not on record.
- Stylesheet order: commit daf130d9 says the design sheet loads after responsive. The design lint pins the old order. Not decided.
- Shortcuts sheet still shows "Behind the curtain" and "Feed" on the live side. The local U1 branch replaces both with one Activity drawer.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).
- Watch-row probe: written, not run.
- Whether the live server runs the newest code is not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- PR 217 (one-scan pairing) merged 13 Dec. Claimed by title; not tested.
- PR 229 merged with checks failing.
- No Mac app build shipped.
- Version unclear. PR 233 claims one source reading 1.4.3. PR 239 (one version number again) was closed unmerged. Which version ships is not on record.

## Agents running now

- The live agent page did not answer at 12:50. Running agents are unknown.
- No agent transcript written in the last 10 minutes (12:50).
- MUNGURA: last entry 12:22 on 14 Dec (PR #247). Before that, 11:45 on 13 Dec, on approvals.
- TEHUTI: last report 07:31 (Builder C, head 91baa8dc).
- Lead: newest message 06:18 (tile rejections). Attempt 2 stop reported 06:50, 13 Dec.
- Worker: stopped thumbnail work 01:56 on 13 Dec. T3 sign-in lost 01:43. Blocked.
- Gemini fleet: took the thumbnail thread 00:56 on 13 Dec. Status not on record.

## Money spent on services

Total $44.5136 over 15,079 calls. Unchanged since 10:49.
- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $8.8437 (1,881 ok; last ok 14 Dec 01:08 EAT).
- WaveSpeed $0.288 (6 ok; last ok 25 Nov 11:24 EAT). Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.
- Caps: the worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled with the ledger.

## Broken, blocked or open

- Every PR listed shows checks FAILURE and SKIPPED, #247 included. The GitHub account is at its limit, which skips checks. Cause not confirmed.
- Main head in the commit list: c601aa0d (09:09). MUNGURA's 4641f8a1 is not in that list.
- Blocked: the worker's T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow holds lost: Y-20, Y-11, Y-25, Y-31. Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- Engine: batch crash and defects 19 to 30 logged. Attempt 2 stop unresolved.
- Privacy wall: 39 against 36 client errors, unexplained. Two write routes unfixed. One security item open (details withheld).
- Main tests: five failed on clean main (13 Dec, 14:28). Not re-run. Audit 94, below 95.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Picture pool: about 165 tiles rejected 06:06 to 06:18. No re-sourcing on record.
- Wave 2 branches are local and not pushed. No decision on record.
- Open conflicts: "no more image generation" against the Nano Banana cut-outs; the local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. #238 and #239 are closed unmerged. Confirm the closure or reopen them.
2. Yellow's film in Approvals: approve or reject. Say whether the Red and Orange dismissals stand.
3. Y-26 "STILL AWAKE": yes or no.
4. Y-20 "WHO'S IN THERE?": a worker flagged it for nudity (01:56, 13 Dec). Only Ambi can clear it.
5. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
6. Y-11: open the rights page for the 1938 photo. Y-05 "Lovers": copyright decision for the pack.
7. Reconnect the T3 sign-in.
8. Choose the cutting method. None approved.
9. Nano Banana wave 2: allowed, given "no more image generation"?
10. Google balance and voice cap: no decision on record.
11. Blackout tail: approve a re-encode, or accept the grey tail.
12. Formula migration, live server restart and the five failing tests (lead decision).
13. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
14. Merging with failing checks on every recent PR, #247 included: no decision on record.
15. GitHub account limit that skips checks: no decision on record.
16. Pushing the local Wave 2 branches: no decision on record.
17. Stylesheet order: confirm, and change the lint in the same PR if needed.
18. Privacy wall: fix or accept the two write routes and the open security item.
19. Which merge time for #247 is right: 08:44 on GitHub or 12:22 in MUNGURA's entry.



















































# Sheet of 10:49 EAT, Mon 14 Dec 2026

## Changed since the last sheet

As of 10:49 EAT, Mon 14 Dec 2026. Last sheet: 08:46 EAT, same day.

- GitHub answers now. Pull requests: 0 open, 58 merged, 2 closed. The last sheet had no count.
- Merged to main since 08:46: #243 (08:49, Director chat, Dog Pound delete, 90s upload pack), #244 (09:06, Wave 2 super harness), #245 (09:09, three 1.4.3 cinema master docs), #246 (10:40, calm Cold Open, 100% vision gate). #242 (08:23, spoken-sync, dedup, Spiritual Ear) also reached main after the last sheet's commit list. Titles only. Not tested.
- #238 and #239 are closed, not merged. The last sheet called them blocked. Who closed them, and why, is not on record.
- Main head: c601aa0d (09:09). Last sheet: d37a10c9 (07:51).
- Corrected: main commit daf130d9 (07:36) is titled as loading design_system_2026.css after the responsive sheets. The 07:30 report said the opposite. Not checked in a run.
- Mac load 3, 6, 10 (was 24, 43, 35). No agent transcript written in the last 10 minutes.
- Unchanged: spend, logged attempts, finish check, film count.

## What worked and what failed

Judged by whoever is named.

**Worked (reported, not judged by Ambi)**
- Privacy wall at 9f48b238: TEHUTI reports 42 of 42 privacy tests pass; 8 new tests fail on base and pass after. Law lint 8 of 8. Not on main; push status not on record.
- Shell kit: one waiting count, equal to Approvals on 2 channels (TEHUTI, 05:00).
- Videos and Approvals: 55 targeted tests pass; 6 screens show 0 console errors (TEHUTI, 07:27).
- Visual shell: 88 tests green; screenshots viewed by the builder (TEHUTI, 07:30).
- Older: Attempt 1 films stitched at readiness 100 (lead's checks). Voice 405 lines reused, $0.00 (lead). Control inventory 1,407 controls (TEHUTI).

**Failed or open**
- Privacy wall walk: 39 client errors against 36 at base. The +3 is unexplained. No later result.
- One security item on the privacy wall is open and not fixed. Details are held out of this sheet.
- Attempt 2 stopped before render with 0 masters (lead, 06:50, 13 Dec). Unresolved.
- Lead's tile rejections, 06:06 to 06:18 (read as 14 Dec): about 165 tiles. Most were modern photographs shown as old art, plus watermarks and text banners. Lead's judgement.
- Yellow's 35 picture flags: loose matches, one dark face (lead).
- Five tiles failed two reviewers on cut-out faults. Said fixed; not verified.
- Two failing tests sit in other builders' Ideas and Chat files. Three neighbour chat tests fail at base too (TEHUTI).

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed at 22:09. Not re-judged.
- 12 Dec, via lead: local-cutter batch rejected. Y-25 and Y-31 rejected at midnight.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. The lead reported three 20½-minute films in Approvals (06:50, 13 Dec). None are on disk. Red and Orange were dismissed (MUNGURA, 11:45, 13 Dec), no reason on record. Yellow is pending.
- Attempt 1 took 8 h 36 min for three films. Attempt 2 ran 2 h 03 min and made 0 masters. No frozen-frame, flash, loudness or black-frame result exists for it.
- Batch 2: title-bar credits not rendered. Red and Yellow end with one frozen second. Fixing means re-encoding.
- The three unfinished films hold 724 pictures back from future films. No decision on record.
- Main claims the Seals 1.4.3 engine, full-colour foundation, newer-pack priority, cinema master docs, calm Cold Open and 100% vision gate. Claimed by titles; not tested on a film.
- Rust: 52,346 lines in 10 crates. Skills: 60. Decisions: 0.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign. All 145 screens and 159 pop-up states were looked at by eye; every error was given to a unit (02:36).
- Wave 2: U6b Numbers and Settings reached main through #241 (07:51). U1, U2, U3, U4/U5, U6a and Builders A and C are committed locally, not pushed. Whether the U3 Ideas gallery is on main is not on record.
- Batch 2 (review dialogs, admin screens): no start on record.
- Shortcuts sheet still shows "Behind the curtain" and "Feed". That file is outside U1's scope.
- "Polish check" is banned. Renamed to "look check" and checked live (04:28).
- Watch-row probe: written, not run.
- Whether the live server runs the newest code is not on record.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- PR 217 (one-scan pairing) merged 13 Dec. Claimed by title; not tested.
- PR 229 merged with checks failing.
- No Mac app build shipped.
- Version unclear. PR 233 claims one source reading 1.4.3. PR 239 (one version number again) was closed unmerged. Which version ships is not on record.

## Agents running now

- The live agent page did not answer at 10:49. Running agents are unknown.
- TEHUTI: last report 07:30 (Builder C, head 91baa8dc). No later report.
- Lead: newest message 06:18 (tile rejections). Attempt 2 stop reported 06:50 on 13 Dec.
- Worker: stopped thumbnail work 01:56 on 13 Dec. T3 sign-in lost 01:43. Blocked.
- Gemini fleet: took the thumbnail thread 00:56 on 13 Dec. Status not on record.
- MUNGURA: last entry 11:45 on 13 Dec, on approvals.

## Money spent on services

Total $44.5136 over 15,079 calls. Unchanged since 08:46.
- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $8.8437 (1,881 ok; last ok 14 Dec 01:08 EAT).
- WaveSpeed $0.288 (6 ok; last ok 25 Nov 11:24 EAT). Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.
- Caps: the worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled with the ledger.

## Broken, blocked or open

- Every PR listed shows checks FAILURE and SKIPPED. The GitHub account is at its limit, which skips checks. Cause not confirmed.
- Blocked: the worker's T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow holds lost: Y-20, Y-11, Y-25, Y-31. Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- Engine: batch crash and defects 19 to 30 logged. Attempt 2 stop unresolved.
- Privacy wall: 39 against 36 client errors; the +3 is unexplained. One security item open (see below).
- Main tests: five failed on clean main (13 Dec, 14:28). Not re-run. Audit 94, below 95.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Picture pool: about 165 tiles rejected 06:06 to 06:18. No re-sourcing on record.
- Wave 2 branches are local and not pushed. No decision on record.
- Open conflicts: "no more image generation" against the Nano Banana cut-outs; the local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. #238 and #239 are closed unmerged. Confirm the closure or reopen them.
2. Yellow's film in Approvals: approve or reject. Say whether the Red and Orange dismissals stand.
3. Y-26 "STILL AWAKE": yes or no.
4. Y-20 "WHO'S IN THERE?": a worker flagged it for nudity (01:56, 13 Dec). Only Ambi can clear it.
5. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
6. Y-11: open the rights page for the 1938 photo. Y-05 "Lovers": copyright decision for the pack.
7. Reconnect the T3 sign-in.
8. Choose the cutting method. None approved.
9. Nano Banana wave 2: allowed, given "no more image generation"?
10. Google balance and voice cap: no decision on record.
11. Blackout tail: approve a re-encode, or accept the grey tail.
12. Formula migration, live server restart and the five failing tests (lead decision).
13. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
14. Merging with failing checks on every recent PR: no decision on record.
15. GitHub account limit that skips checks: no decision on record.
16. Pushing the local Wave 2 branches: no decision on record.
17. Stylesheet order: main commit daf130d9 says the sheet loads after responsive; the lint pins the old order. Confirm, and change the lint in the same PR if needed.
18. One security item on the privacy wall: fix or accept.




















































# Sheet of 08:46 EAT, Mon 14 Dec 2026

## Changed since the last sheet

As of 08:46 EAT, Mon 14 Dec 2026. Last sheet: 06:39 EAT, same day.

- Pull requests: GitHub did not answer, so the count is unknown. The last sheet said 2 open, 58 merged. Main commits since then: #241 merged at 07:51 (design system, 50 keywords), and commits up to d37a10c9. The head at 06:39 was 1a391fc0, which is not in this list.
- Spend is unchanged: $44.5136 over 15,079 calls.
- Logged attempts: 626 kept, 77 reverted, 55 inconclusive (was 625 kept, 54 inconclusive).
- Mac load 24, 43, 35 (was 70, 50, 39).
- Finish check: 1 of 23 clauses true, so not done (was not read).
- Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer, so running agents are unknown.
- Privacy wall (U6a): final at 9f48b238, exit predicate TRUE (07:06). Two write routes still open: POST /api/channels and POST /api/reav/{id}/pilot. Not pushed.
- W2-U1 shell kit: committed locally on w2/U1-shell-kit (81d55cd0, 8bf73f58). Not pushed.
- W2-U2 Chat: committed locally on w2/U2-chat (2a2226f4). Not pushed. Reported 06:58.
- W2-U3 Ideas: reported as a gallery at 06:06. Later, a commit series on main (ea9d47c9 to d37a10c9, 07:22 to 07:51) carries Juju Lite work. Which of these is the Ideas gallery is not on record.
- Videos and Approvals redesign (W2-U4/U5): committed locally on w2/visual-videos-approvals (35065273, 6028efac). Not pushed. Reported 07:27.
- Visual shell and chat (Builder A): committed on w2/visual-shell-chat (cb412615, d4ff0023). Not pushed. Reported 07:30. Stylesheet load order left to Ambi.
- Numbers, Studio and Settings (Builder C): head 91baa8dc on w2/visual-numbers-studio-settings, not pushed. Reported 07:30.
- Correction, 06:58 (U6a): the id-route sweep covered 31 of 36 templates, not 36.

## What worked and what failed

Judged by whoever is named.

**Worked**
- Privacy wall at 9f48b238: TEHUTI reports 42 of 42 privacy tests pass, 8 new tests fail on base and pass after. Law lint 8 of 8. Not judged by Ambi.
- Shell kit: TEHUTI reports the rail badge and Activity read one waiting count, equal to Approvals on 2 channels. Exit predicate TRUE (05:00).
- Videos and Approvals: TEHUTI reports 55 targeted tests pass, and 6 screens on a scratch server show 0 console errors (07:27).
- Visual shell: TEHUTI reports 88 tests green and before/after screenshots viewed (07:30). Viewed by the builder, not Ambi.
- Older, still standing: Attempt 1 films stitched at readiness 100 (lead's own checks). Voice: 405 lines reused, $0.00 (lead). Control inventory: 1,407 controls (TEHUTI).

**Failed or open**
- Privacy wall UI walk: 39 client errors against 36 at base. The +3 is not explained (05:08). No later result on record.
- Two write routes unguarded: POST /api/channels (a creator can add a channel) and POST /api/reav/{id}/pilot (no viewer check). Listed, not fixed (07:06).
- Attempt 2 stopped before render with 0 masters (lead, 06:50, 13 Dec). Unresolved.
- Lead's tile rejections (06:06 to 06:18, undated, read as 14 Dec): about 165 tiles, most as modern photographs shown as historical art, plus watermarks and text banners. Lead's judgement, not Ambi's.
- Yellow's 35 picture flags (lead): loose matches, wrong work or era, one dark face.
- Five tiles failed two reviewers on cut-out faults. Said fixed; not verified.
- Two failing tests belong to other builders' Ideas and Chat files (TEHUTI, 07:27). Three neighbour chat tests fail at base too (TEHUTI, 07:27 and 07:30).

**Ambi's refusals** (his sense, not softened)
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed at 22:09. Not re-judged.
- 12 Dec, via lead: local-cutter batch rejected. Y-25 and Y-31 rejected at midnight.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. The lead reported three 20½-minute films in Approvals (06:50, 13 Dec). None are on disk. Red and Orange were dismissed (MUNGURA, 11:45, 13 Dec), no reason on record. Yellow is pending.
- Attempt 1 took 8 h 36 min for three films. Attempt 2 ran 2 h 03 min and made 0 masters. No frozen-frame, flash, loudness or black-frame result exists for it.
- Batch 2: title-bar credits not rendered. Red and Yellow end with one frozen second. Fixing means re-encoding.
- The three unfinished films hold 724 pictures back from future films. No decision on record.
- Main claims the Seals 1.4.3 engine (PR 237), the full-colour foundation and newer-pack priority (PR 240). Not tested on a film.
- Rust: 52,346 lines in 10 crates. Skills: 60. Decisions: 0.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign. The purpose atlas followed it. All 145 screens and 159 pop-up states were looked at by eye, and every error was given to a unit (02:36).
- Wave 2 status: U1 shell kit, U2 Chat, U3 Ideas, U4/U5 Videos and Approvals, U6a privacy wall, and Builder A and C visual passes are all committed locally, none pushed. U6b Numbers and Settings reached main through #241 at 07:51.
- Main head d37a10c9 (07:51). Batch 2 (review dialogs, admin screens) has no start on record.
- Shortcuts sheet still shows "Behind the curtain" and "Feed". That file is outside U1's scope.
- "Polish check" is banned. Renamed to "look check" and checked live (04:28).
- Watch-row probe (acceptance line 5): written, not run.
- Stylesheet order: design_system_2026.css still loads after responsive.css. The design lint pins that order (scripts/juju_ui_design_lint.py). Ambi to decide.
- Whether the live server runs the newest code is not on record.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- PR 217 (one-scan pairing) merged 13 Dec. Claimed by title; not tested.
- PR 229 merged with checks failing.
- No Mac app build shipped.
- Version unclear. PR 233 claims one source reading 1.4.3. Open PR 239 claims one version number again. Which ships is not on record.

## Agents running now

- The live agent page did not answer at 08:46. Running agents are unknown.
- TEHUTI: last reports 07:30 (Builder A and C). No later report. Status of U3 Ideas gallery not on record after 06:06.
- Privacy-wall walks: final photo walks reported done (06:58). No deep-walk result on record.
- Lead: newest message 06:18 (tile rejections). Attempt 2 stop reported 06:50 on 13 Dec.
- Worker: stopped thumbnail work 01:56 on 13 Dec. T3 sign-in lost 01:43. Blocked.
- Gemini fleet: took the thumbnail thread 00:56 on 13 Dec. Status not on record.
- MUNGURA: last entry 11:45 on 13 Dec, on approvals.

## Money spent on services

Total $44.5136 over 15,079 calls. Unchanged since 06:39.
- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $8.8437 (1,881 ok; last ok 14 Dec 01:08 EAT).
- WaveSpeed $0.288 (6 ok; last ok 25 Nov 11:24 EAT). Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.
- Caps: the worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled with the ledger.

## Broken, blocked or open

- Blocked: #238 and #239 cannot merge. Both have two clean reviews. GitHub checks are skipped because the account is at its limit. Cause not confirmed. GitHub did not answer at 08:46, so current PR state is unknown.
- Every PR listed shows checks FAILURE and SKIPPED (last sheet).
- Blocked: the worker's T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow holds lost: Y-20, Y-11, Y-25, Y-31. Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- Engine: batch crash and defects 19 to 30 logged. Attempt 2 stop unresolved.
- Privacy wall: 39 client errors against 36 at base. The +3 is unexplained. Two write routes unguarded (see above).
- Main tests: five failed on clean main (13 Dec, 14:28). Not re-run. Audit 94, below 95.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Picture pool: about 165 tiles rejected in the 06:06 to 06:18 window. No re-sourcing on record.
- Wave 2 commits are local and not pushed. No decision on record.
- Open conflicts: "no more image generation" against the Nano Banana cut-outs; the local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. #238 (privacy fix) and #239 (version): merge or refuse. Checks cannot run.
2. Yellow's film in Approvals: approve or reject. Say whether the Red and Orange dismissals stand.
3. Y-26 "STILL AWAKE": yes or no.
4. Y-20 "WHO'S IN THERE?": a worker flagged it for nudity (01:56, 13 Dec). Only Ambi can clear it.
5. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
6. Y-11: open the rights page for the 1938 photo. Y-05 "Lovers": copyright decision for the pack.
7. Reconnect the T3 sign-in, then pick t3-code.
8. Choose the cutting method. None approved.
9. Nano Banana wave 2: allowed, given "no more image generation"?
10. Google balance and voice cap: no decision on record.
11. Blackout tail: approve a re-encode, or accept the grey tail.
12. Formula migration, live server restart and the five failing tests (lead decision).
13. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
14. Merging with failing checks on every recent PR: no decision on record.
15. GitHub account limit that skips checks: no decision on record.
16. Pushing the local Wave 2 branches (U1, U2, U4/U5, U6a, Builder A and C): no decision on record.
17. Stylesheet load order (design_system_2026.css after responsive.css): the lint pins the old order. Decide, and change the lint in the same PR if needed.
18. Two unguarded write routes (POST /api/channels, POST /api/reav/{id}/pilot): fix or accept.





















































# Sheet of 06:39 EAT, Mon 14 Dec 2026

## Changed since the last sheet

As of 06:39 EAT, Mon 14 Dec 2026. Last sheet: 04:37 EAT, same day.

- Main is unchanged: head 1a391fc0. Pull requests: 2 open, 58 merged, 0 closed.
- Spend is unchanged: $44.5136 over 15,079 calls.
- Logged attempts: 625 kept, 77 reverted, 54 inconclusive (was 618 kept, 52 inconclusive).
- Mac load 70, 50, 39 (was 12, 8, 8). Cause not on record.
- Finish check: not read (was 1 of 23).
- Lead, 06:06 to 06:18 EAT, 32 messages: picture tiles rejected as modern photographs, watermarks or text banners. About 165 tiles in all, by count. The messages carry no date; read as 14 Dec.
- Privacy wall: the 76 client errors at 04:06 are corrected. At 05:08 the deep walk showed 39 against 36 at base. Privacy tests are 42 of 42 (was 34).
- Undated note after 05:08: privacy wall at head 9f48b238. Door-7 desk guard red proof passes there. Photo walks and test sets were still running.
- W2-U1 shell kit committed locally (branch w2/U1-shell-kit, not pushed). Exit predicate printed TRUE (05:00).
- W2-U3 Ideas rebuilt as one ranked gallery (06:06). Click proof done. Tests and phone check pending. Nothing committed.

## What worked and what failed

Judged by whoever is named.

**Worked**
- Privacy wall: TEHUTI reports 42 of 42 privacy tests pass. The 8 new tests fail on base and pass after. Full studio set: 128 pass, same one timeout as base. Law lint 8 of 8 (05:08). Not judged by Ambi.
- Shell kit: TEHUTI reports the rail badge and Activity read one waiting count, equal to Approvals on 2 channels. Inventory diff exit 0, no lost handlers.
- Ideas gallery: TEHUTI reports each Make Film carries pick C2 and the own-recording path. Batch bar shows "2 selected" (06:06).
- Older, still standing: Attempt 1 films stitched at readiness 100 (lead's own checks). Voice: 405 lines reused, $0.00 (lead). Control inventory: 1,407 controls (TEHUTI).

**Failed or open**
- Deep UI walk: 39 client errors against 36 at base. The +3 is not explained. A second base walk was running to measure noise. No result on record.
- Attempt 2 stopped before render with 0 masters (lead, 06:50, 13 Dec). Unresolved.
- Yellow's 35 picture flags (lead): loose matches, wrong work or era, one dark face.
- Five tiles failed two reviewers on cut-out faults. Said fixed; not verified.
- Lead's tile rejections (06:06 to 06:18): most are modern photographs shown as historical art. Lead's judgement, not Ambi's.

**Ambi's refusals** (his sense, not softened)
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed at 22:09. Not re-judged.
- 12 Dec, via lead: local-cutter batch rejected. Y-25 and Y-31 rejected at midnight.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: not read. Not done.
- Whole-film runs on disk: none. The lead reported three 20½-minute films in Approvals (06:50, 13 Dec). None are on disk. Red and Orange were dismissed (MUNGURA, 11:45, 13 Dec), no reason on record. Yellow is pending.
- Attempt 1 took 8 h 36 min for three films. Attempt 2 ran 2 h 03 min and made 0 masters. No frozen-frame, flash, loudness or black-frame result exists for it.
- Batch 2: title-bar credits not rendered. Red and Yellow end with one frozen second. Fixing means re-encoding.
- The three unfinished films hold 724 pictures back from future films. No decision on record.
- Main claims the Seals 1.4.3 engine (PR 237), the full-colour foundation and newer-pack priority (PR 240). Not tested on a film.
- Rust: 52,346 lines in 10 crates. Skills: 60. Decisions: 0.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign. The purpose atlas followed it. All 145 screens and 159 pop-up states were looked at by eye, and every error was given to a unit (02:36).
- Wave 1 (e0eb0d9e) is committed on a feature branch, not merged.
- Wave 2: U1 shell kit committed locally, not pushed. U6a privacy wall at 9f48b238 (undated note). U3 Ideas: click proof done, not committed.
- Batch 2 (Chat, Videos, review dialogs, admin screens): no start on record.
- Shortcuts sheet still shows "Behind the curtain" and "Feed". That file is outside U1's scope.
- "Polish check" is banned. Renamed to "look check" and checked live (04:28).
- Watch-row probe (acceptance line 5): written, not run.
- Whether the live server runs the newest code is not on record.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- PR 217 (one-scan pairing) merged 13 Dec. Claimed by title; not tested.
- PR 229 merged with checks failing.
- No Mac app build shipped.
- Version unclear. PR 233 claims one source reading 1.4.3. Open PR 239 claims one version number again. Which ships is not on record.

## Agents running now

- The live agent page did not answer at 06:39. Running agents are unknown beyond the entries below.
- TEHUTI: W2-U3 Ideas builder. Last report 06:06 on 14 Dec, in progress. Tests and phone check pending.
- Privacy-wall walks and test sets: running at the undated note's head. No result on record.
- Lead: newest message 06:18 (tile rejections). Attempt 2 stop reported 06:50 on 13 Dec.
- Worker: stopped thumbnail work 01:56 on 13 Dec. T3 sign-in lost 01:43. Blocked.
- Gemini fleet: took the thumbnail thread 00:56 on 13 Dec. Status not on record.
- MUNGURA: last entry 11:45 on 13 Dec, on approvals.

## Money spent on services

Total $44.5136 over 15,079 calls. Unchanged since 04:37.
- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $8.8437 (1,881 ok; last ok 14 Dec 01:08 EAT).
- WaveSpeed $0.288 (last ok 25 Nov). Unsettled $0.1365 (9 failed). Lead-test $0.00.
- Nano Banana: no billing record, outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.
- Caps: the worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled with the ledger.

## Broken, blocked or open

- Blocked: #238 and #239 cannot merge. Both have two clean reviews. GitHub checks are skipped because the account is at its limit. Cause not confirmed.
- Every PR listed shows checks FAILURE and SKIPPED.
- Blocked: the worker's T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow holds lost: Y-20, Y-11, Y-25, Y-31. Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- Engine: batch crash and defects 19 to 30 logged. Attempt 2 stop unresolved.
- Privacy wall: 39 client errors against 36 at base. The +3 is unexplained.
- Main tests: five failed on clean main (13 Dec, 14:28). Not re-run. Audit 94, below 95.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Picture pool: about 165 tiles rejected in the 06:06 to 06:18 window. No re-sourcing on record.
- Wave 2 commits are local and not pushed. No decision on record.
- Open conflicts: "no more image generation" against the Nano Banana cut-outs; the local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. #238 (privacy fix) and #239 (version): merge or refuse. Checks cannot run.
2. Yellow's film in Approvals: approve or reject. Say whether the Red and Orange dismissals stand.
3. Y-26 "STILL AWAKE": yes or no.
4. Y-20 "WHO'S IN THERE?": a worker flagged it for nudity (01:56, 13 Dec). Only Ambi can clear it.
5. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
6. Y-11: open the rights page for the 1938 photo. Y-05 "Lovers": copyright decision for the pack.
7. Reconnect the T3 sign-in, then pick t3-code.
8. Choose the cutting method. None approved.
9. Nano Banana wave 2: allowed, given "no more image generation"?
10. Google balance and voice cap: no decision on record.
11. Blackout tail: approve a re-encode, or accept the grey tail.
12. Formula migration, live server restart and the five failing tests (lead decision).
13. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
14. Merging with failing checks on every recent PR: no decision on record.
15. GitHub account limit that skips checks: no decision on record.
16. Pushing the local Wave 2 branches: no decision on record.






















































# Sheet of 04:37 EAT, Mon 14 Dec 2026

## Changed since the last sheet

As of 04:37 EAT, Mon 14 Dec 2026. Last sheet: 02:35 EAT, same day.

- Main is unchanged: head 1a391fc0. Pull requests: 2 open, 58 merged, 0 closed.
- Spend is unchanged: $44.5136 over 15,079 calls.
- Logged attempts: 618 kept, 77 reverted, 52 inconclusive (was 601 kept).
- Mac load 12, 8, 8 (was 16, 11, 7). Transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Purpose atlas is done. TEHUTI says all 145 screens and 159 pop-up states were looked at by eye, and every error was given to a unit (02:36).
- Wave 2 started (02:36). Two builders run in their own app copies, not on main: the shared screen kit (U1) and the server privacy wall (U6a).
- U1 (03:03): one shared UI kit file, Feed and Behind-the-curtain merged into one Activity drawer, 18 removals logged with reasons. The deep walk was still running.
- U6a (04:06 and 04:28): TEHUTI reports two new leak paths closed, saving scrubbed settings blocked, and 8 new tests. It says all 34 privacy tests pass at head 564fed8c. Final photo walks and two test sets were still running at 04:28.
- Activity wording: "polish check" is banned. Renamed to "look check" and checked in a live probe (04:28).
- #238 (privacy fix) and #239 (one version number) each have two clean reviews. Neither can merge. GitHub checks show skipped because the AmbessaTrades account is at its limit or its spending limit is too low (TEHUTI, 02:36).
- No new lead or worker message. Lead's newest: 06:50 on 13 Dec. Worker's newest: 01:56 on 13 Dec.

## What worked and what failed

Judged by whoever is named.

**Worked**
- Privacy wall: TEHUTI reports 34 of 34 privacy tests pass. The 8 new tests fail on the base and pass after. Not judged by Ambi.
- Activity drawer: inventory diff exits 0, no lost handlers. Studio tests 86 pass, 1 known timing failure. Two old pins on the merged Feed badge and pills fail, as expected (TEHUTI).
- Older, still standing: Attempt 1 films stitched at readiness 100 (lead's own checks). Voice: 405 lines reused, $0.00 (lead). Control inventory: 1,407 controls (TEHUTI).

**Failed or open**
- Deep UI walk at 04:06: 76 client errors against 36 at base. The screen audit: 7 against 9. The error lists were still being compared. No final count on record.
- Attempt 2 stopped before render with 0 masters (lead, 06:50, 13 Dec). Unresolved.
- Yellow's 35 picture flags (lead): loose matches, wrong work or era, one dark face.
- Five tiles failed two reviewers on cut-out faults. Said fixed; not verified.
- Web UI audit (TEHUTI, 00:02): 69 console errors, 46 stale-copy hits. Not fixed on record.

**Ambi's refusals** (his sense, not softened)
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed at 22:09. Not re-judged.
- 12 Dec, via lead: local-cutter batch rejected. Y-25 and Y-31 rejected at midnight.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. The lead reported three 20½-minute films in Approvals (06:50, 13 Dec). None are on disk. Red and Orange were dismissed (MUNGURA, 11:45, 13 Dec), no reason on record. Yellow is pending.
- Attempt 1 took 8 h 36 min for three films. Attempt 2 ran 2 h 03 min and made 0 masters. No frozen-frame, flash, loudness or black-frame result exists for it.
- Batch 2: title-bar credits not rendered. Red and Yellow end with one frozen second. Fixing means re-encoding.
- The three unfinished films hold 724 pictures back from future films. No decision on record.
- Main claims the Seals 1.4.3 engine, the full-colour foundation (PR 237) and newer-pack priority (PR 240). Not tested on a film.
- Rust: 52,346 lines in 10 crates. Skills: 60.

## Web app and rooms

- Rooms drawn: 0. Re-photo of the 145 screens: not done.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign. The atlas followed it.
- Design wave 1 (e0eb0d9e) is committed on a feature branch, not merged. Wave 2 builds from 2999bbe7.
- Batch 2 (Chat, Ideas, Videos, review dialogs, admin screens) waits on U1. No start on record.
- Shortcuts sheet still shows "Behind the curtain" and "Feed". That file is outside U1's scope.
- Watch-row probe (acceptance line 5): written, not run.
- Whether the live server runs the newest code is not on record. A restart waits on the lead.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- PR 217 (one-scan pairing) merged 13 Dec. Claimed by title; not tested.
- PR 229 merged with checks failing.
- No Mac app build shipped.
- Version unclear. PR 233 claims one source reading 1.4.3. PR 239 (open, two clean reviews) claims one version number again. Which ships is not on record.

## Agents running now

- The live agent page did not answer. Running agents: unknown beyond the entries below.
- TEHUTI: final photo walks and two test sets for the privacy wall, at 564fed8c, still running at 04:28. LOOKED.md and report not written. U1's deep walk and clean base test run: no final report.
- Lead: last report 06:50 on 13 Dec. Attempt 2 stopped. No later report.
- Worker: stopped thumbnail work 01:56 on 13 Dec. T3 sign-in lost 01:43. Blocked.
- Gemini fleet: took the thumbnail thread 00:56 on 13 Dec. Status not on record.
- MUNGURA: last entry 11:45 on 13 Dec, on approvals.

## Money spent on services

Total $44.5136 over 15,079 calls. No change since 02:35.
- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $8.8437 (1,881 ok; last ok 14 Dec 01:08 EAT).
- WaveSpeed $0.288. Unsettled $0.1365 (9 failed). Lead-test $0.00.
- Nano Banana: no billing record, outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.
- Caps: the worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled with the ledger.

## Broken, blocked or open

- Blocked: #238 and #239 cannot merge (GitHub checks skipped, account at limit). Cause not confirmed.
- Blocked: the worker's T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow holds lost in the newest yellow file: Y-20, Y-11, Y-25, Y-31. Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- Engine: batch crash and defects 19 to 30 logged. Attempt 2 stop unresolved.
- Privacy wall: 76 client errors at 04:06 against 36 at base. Not reconciled.
- Main tests: five failed on clean main (TEHUTI, 13 Dec, 14:28). Not re-run. Audit 94, below 95.
- Every PR listed shows checks FAILURE and SKIPPED.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Open conflicts: "no more image generation" against the Nano Banana cut-outs; the local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. #238 (privacy fix) and #239 (version): merge or refuse. Both have two clean reviews. Checks cannot run.
2. Yellow's film in Approvals: approve or reject. Say whether the Red and Orange dismissals stand.
3. Y-26 "STILL AWAKE": yes or no.
4. Y-20 "WHO'S IN THERE?": a worker flagged it as showing genitals (01:56, 13 Dec). Only Ambi can clear it.
5. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
6. Y-11: open the rights page for the 1938 photo. Y-05 "Lovers": copyright decision for the pack.
7. Reconnect the T3 sign-in, then pick t3-code.
8. Choose the cutting method. None approved.
9. Nano Banana wave 2: allowed, or not, given "no more image generation"?
10. Google balance and voice cap: no decision on record.
11. Blackout tail: approve a re-encode, or accept the grey tail.
12. Formula migration, live server restart and the five failing tests (lead decision).
13. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
14. Merging with failing checks on every recent PR: no decision on record.
15. GitHub account limit that skips checks: no decision on record.























































# Sheet of 02:35 EAT, Mon 14 Dec 2026

## Changed since the last sheet

As of 02:35 EAT, Mon 14 Dec 2026. Last sheet: 00:34 EAT, Mon 14 Dec.

- Main head is now 1a391fc0 (00:39, merge of PR 237). The last sheet had eb9a42ac. PR 237 (unified 1.4.3+ foundation, full-colour revival, layered pacing) is claimed by title. Not tested.
- PR 240 merged (newer 1.4.3 packs take priority; a 7-day RedSeal multi-pack test). Claimed by title. Not tested.
- Still open: PR 238 (no title) and PR 239 (claims the app flips to 1.3.6). Checks FAILURE on both.
- Pull requests: 2 open, 58 merged, 0 closed. The last sheet said 60 merged. No reason on record.
- Spend: $44.5136 over 15,079 calls. The last sheet had $43.4605 over 14,779. Change +$1.0531, +300 calls, all Inworld.
- Rust: 52,346 lines in 10 crates (was 51,939).
- Mac load 16, 11, 7 (was 5, 8, 7). Transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- TEHUTI (00:02): wave 1 of the Juju Lite design committed as e0eb0d9e on a feature branch, not merged. Purpose atlas launched. No card in the material yet.
- Unchanged: finish check 1 of 23; rooms drawn 0; APK files 1; whole-film runs on disk none; decisions 0; skills 60; attempts 601 kept, 77 reverted, 52 inconclusive.
- No new lead or worker message. Lead's newest: 06:50 on 13 Dec. Worker's newest: 01:56 on 13 Dec.

## What worked and what failed

Judged by whoever is named.

**Worked**
- Attempt 1 films stitched at readiness 100, no picture reused across films (lead's own checks). No outside viewer has watched one.
- Fix round 1 (lead): all 8 empty picture slots hold pictures the lead checked against their lines. Not judged by Ambi.
- Voice: 405 lines reused from saved recordings, $0.00 (lead).
- Control inventory (TEHUTI): 1,407 controls, 972 buttons, 892 tied to handlers. Its checker caught planted faults.
- Fonts and tokens (TEHUTI): lints pass; sign-in renders in the new fonts, 0 console errors.

**Failed or open**
- Attempt 2 stopped before render with 0 masters (lead, 06:50). The picture check flagged 43 Red, 35 Yellow, 18 Orange. The lead says 86 of 96 bad pictures sit in slots it never touched.
- Yellow's 35 flags (lead): loose matches and metaphors, wrong work or era, off-register, one dark face.
- Engine defects 19 to 30 logged. Fixes in PRs 197 to 201 are not verified by any render.
- Five tiles failed two reviewers on cut-out faults. Said to be fixed; not verified.
- Web UI audit (TEHUTI): 69 console errors, 46 stale-copy hits. Not fixed.

**Ambi's refusals** (his sense, not softened)
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed at 22:09. Not re-judged.
- 12 Dec, via lead: local-cutter batch rejected. Y-25 and Y-31 rejected at midnight.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. The lead reported three 20½-minute films in Approvals (06:50, 13 Dec). None are on disk. Red and Orange were dismissed (MUNGURA, 11:45, 13 Dec); no reason on record. Yellow is pending.
- Attempt 1 took 8 h 36 min for three films. Attempt 2 ran 2 h 03 min and made 0 masters. No frozen-frame, flash, loudness or black-frame result exists for it.
- Batch 2: title-bar credits not rendered. Red and Yellow end with one frozen second in the fade. Fixing means re-encoding.
- The three unfinished films block 724 pictures from future films. No decision on record.
- Main claims the Seals 1.4.3 engine, Platinum grade, chroma-key cut-outs, unskippable titles, the full-colour foundation (PR 237) and newer-pack priority (PR 240). Not tested on a film.

## Web app and rooms

- Rooms drawn: 0. Whether the live server runs the newest code is not on record. A restart waits on the lead.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).
- Merged PRs 221 to 240: claimed by title and commit, not tested.
- Design wave 1 is committed, not merged. No signed-in screen of the new skin has been looked at by eye.
- Purpose atlas (TEHUTI): 13 screen areas, each with a reader and a checker, then a synthesis. Launched 00:02. Wave 2 redesign waits on it.
- Ambi's decision (13 Dec, about 23:40, via TEHUTI): the fleet learns what each screen is for before any redesign.
- Test test_ui_text_economy_126 was red while files were uncommitted (TEHUTI). Not re-run since the commit.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- PR 217 (one-scan pairing, setup fix) merged 13 Dec. Claimed by title; not tested.
- PR 229 (per-login assets, mobile and desktop UI) merged with checks failing.
- No Mac app build shipped.
- Version still unclear. PR 233 claims one source reading 1.4.3. PR 239 (open) says the app flips to 1.3.6. Which one ships is not on record.

## Agents running now

- The live agent page did not answer. Running agents: unknown.
- TEHUTI: atlas launched 00:02. No result recorded. Its 37-suite pytest run (23:44, 13 Dec) has no result on record.
- Lead: last report 06:50 on 13 Dec, Attempt 2 stopped. No later report.
- Worker: stopped all thumbnail work at 01:56 on 13 Dec. T3 sign-in lost at 01:43. Blocked.
- Gemini fleet: took the thumbnail thread at 00:56 on 13 Dec. Status not on record.
- MUNGURA: last entry 11:45 on 13 Dec, on approvals.

## Money spent on services

Total $44.5136 over 15,079 calls. Up $1.0531 since the last sheet, all Inworld.
- DeepSeek $11.1549 (7,340 ok; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $8.8437 (1,881 ok; last ok 14 Dec 01:08 EAT).
- WaveSpeed $0.288. Unsettled $0.1365 (9 failed). Lead-test $0.00.
- Nano Banana: no billing record, outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.
- Caps: the lead's last read was $42.7546 of $45.00. The ledger now reads $44.5136. The worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled.

## Broken, blocked or open

- Blocked: the worker's T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow holds lost in the newest yellow file: Y-20, Y-11, Y-25, Y-31. Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Nothing approved or published since Red and Orange were dismissed.
- Engine: batch crash and defects 19 to 30 logged. The Attempt 2 stop is unresolved.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Main tests: five failed on clean main (TEHUTI, 14:28, 13 Dec). Main has moved; not re-run. Audit score 94, below 95 (TEHUTI, 15:54, 13 Dec).
- Every PR in the list shows checks FAILURE and SKIPPED, including 237 and 240.
- Open conflicts: "no more image generation" against the Nano Banana cut-outs; the local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. Yellow's film in Approvals: approve or reject. Say whether the Red and Orange dismissals stand.
2. Y-26 "STILL AWAKE": yes or no.
3. Y-20 "WHO'S IN THERE?": a worker flagged it as showing genitals (01:56, 13 Dec). Only Ambi can clear it.
4. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
5. Y-11: open the rights page for the 1938 photo; never read. Y-05 "Lovers": copyright decision for the pack.
6. Reconnect the T3 sign-in, then pick t3-code.
7. Choose the cutting method. Look at one tile beside an approved one. None approved.
8. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
9. Google balance and voice cap: no decision on record.
10. Blackout tail: approve a re-encode, or accept the grey tail.
11. Formula migration, live server restart, and the five failing tests (lead decision).
12. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
13. Merging with failing checks on every recent PR (229 to 240): no decision on record.
























































# Sheet of 00:34 EAT, Mon 14 Dec 2026

## Changed since the last sheet

As of 00:34 EAT, Mon 14 Dec 2026. Last sheet: 22:32 EAT, Sun 13 Dec.

- Main head is now eb9a42ac (23:25 EAT, PR 236). The last sheet had 4b81d381.
- Merged since the last sheet: PR 234 (chat unblocker, Film Mode default off), PR 235 (taste overhaul, mobile Videos), PR 236 (100x visual overhaul). Claimed by title. Not tested. Every PR still shows checks FAILURE and SKIPPED.
- Pull requests: 0 open, 60 merged, 0 closed. The list now runs PR 177 to 236.
- Spend: $43.4605 over 14,779 calls. The last sheet had $43.3520 over 14,743. Change +$0.1085, +36 calls, all Inworld.
- Mac load 5, 8, 7 (was 3, 3, 4). Transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Unchanged: finish check 1 of 23; rooms drawn 0; APK files 1; whole-film runs on disk none; decisions 0; Rust 51,939 lines in 10 crates; 60 skills.
- New from TEHUTI's log: Juju Lite design wave 1 committed on a feature branch, not merged. Ambi asked (13 Dec, about 23:40) that the fleet learn what each screen is for before any redesign.
- No new lead or worker message. Lead's newest is 06:50 on 13 Dec. Worker's newest is 01:56 on 13 Dec.

## What worked and what failed

Judged by whoever is named.

**Worked**
- Attempt 1 films stitched at readiness 100, no picture reused across films. Judged by the lead's own checks. No outside viewer has watched one.
- Fix round 1 (lead): all 8 empty picture slots hold pictures the lead checked against their lines. Not judged by Ambi.
- Voice: 405 lines reused from saved recordings, $0.00 (lead).
- Control inventory (TEHUTI): 1,407 controls, 972 buttons, 892 tied to their handlers. Its checker caught planted faults.

**Failed or open**
- Attempt 2 stopped before render with 0 masters (lead, 06:50). The picture check flagged 43 Red, 35 Yellow, 18 Orange. The lead says 86 of 96 bad pictures sit in slots it never touched. The three films share 31.
- Yellow's 35 flags (lead, 06:40): loose matches and metaphors, wrong work or era, off-register, one dark face.
- Engine defects 19 to 30 logged. Fixes in PRs 197 to 201 are not verified by any render.
- Five tiles failed two reviewers on cut-out faults. The tool is said to be fixed; not verified. A half-man, half-woman figure failed a third try; both readers see a goddess.
- Four pilot preview files were overwritten at 01:09 on 13 Dec. Not recovered.
- Web UI audit (TEHUTI, 00:02): 69 console errors and 46 stale-copy hits. Not fixed.

**Ambi's refusals** (his sense, not softened)
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed at 22:09. Not re-judged.
- 12 Dec, via lead: local-cutter batch rejected. Midnight: Y-25 and Y-31 rejected.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. The lead reported three 20½-minute films in Approvals (06:50 on 13 Dec). None are on disk. Red and Orange were dismissed (MUNGURA, 11:45 on 13 Dec). Yellow is pending.
- Attempt 1 took 8 h 36 min for three films. Attempt 2 ran 2 h 03 min and made 0 masters. Not a speedup. It never passed the picture check. No frozen-frame, flash, loudness or black-frame result exists for it.
- Batch 2: title-bar credits not rendered. Red and Yellow end with one frozen second in the fade. Fixing means re-encoding.
- The three unfinished films block 724 pictures from future films. No decision on record. Formula id migration not done.
- Main commits claim the Seals 1.4.3 engine, Platinum grade, chroma-key cut-outs and unskippable titles. Not tested on a film.

## Web app and rooms

- Rooms drawn: 0. Whether the live server runs the newest code is not on record. A restart waits on the lead.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).
- Merged PRs 221 to 236: claimed by title and commit, not tested.
- Design wave 1 (TEHUTI, claimed): fonts route, tokens, sound, lint gate. On a feature branch, not merged. No signed-in screen of the new skin has been looked at.
- Purpose atlas (TEHUTI): 13 screen areas, each with a reader and a checker, then a synthesis. Launched 00:02. No cards reported. The wave 2 redesign waits on them.
- Test test_ui_text_economy_126 is red while files are uncommitted (TEHUTI).

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- PR 217 (one-scan pairing, setup fix) merged 13 Dec. Claimed by title; not tested.
- PR 229 (per-login assets, mobile and desktop UI) merged with checks failing.
- No Mac app build shipped.
- Version still unclear. PR 233 claims one source reading 1.4.3. Earlier PRs said 1.4.0 to 1.4.2. Which one ships is not on record.

## Agents running now

- The live agent page did not answer. Running agents: unknown. TEHUTI's atlas run is logged as started, but no transcript in the last 10 minutes confirms it.
- TEHUTI: wave 1 committed at 00:02. Its 37-suite pytest run was still going at its 23:44 entry; no result recorded.
- Lead: last report 06:50 on 13 Dec, Attempt 2 stopped. No later report.
- Worker: stopped all thumbnail work at 01:56 on 13 Dec. Its T3 sign-in was lost at 01:43. Blocked.
- Gemini fleet: took the thumbnail thread at 00:56 on 13 Dec. Status not on record.
- MUNGURA: 11:45 entry on approvals. No later action on record.

## Money spent on services

Total $43.4605 over 14,779 calls. Up $0.1085 since the last sheet, all Inworld.
- DeepSeek $11.1549 (7,340 ok, 23 failed; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $7.7906 (1,581 ok, 6 failed; last ok 13 Dec 23:42 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov). Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.
- Caps: the lead's last read was $42.7546 of $45.00. The ledger now reads $43.4605. The worker says the pipeline pauses at $50 workspace and $25 channel. Not reconciled.

## Broken, blocked or open

- Blocked: the worker's T3 sign-in. The 19-picture cut-out order is built and not sent.
- Yellow holds lost in the newest yellow file: Y-20, Y-11, Y-25, Y-31. Y-26 pending. R-06 and six orange cut-outs moved aside, not restored.
- Approvals: Red and Orange dismissed. No reason recorded; who dismissed them is not on record. Yellow pending. Nothing approved or published since.
- Engine: batch crash and defects 19 to 30 logged. The Attempt 2 stop is unresolved.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Main tests: five failed on clean main (TEHUTI, 14:28 on 13 Dec). Main has moved; not re-run. Audit score 94, below 95 (TEHUTI, 15:54).
- Open conflicts: "no more image generation" against the Nano Banana cut-outs; the 12 Dec local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. Yellow's film in Approvals: approve or reject. Say whether the Red and Orange dismissals stand.
2. Y-26 "STILL AWAKE": yes or no.
3. Y-20 "WHO'S IN THERE?": a worker flagged an image as showing genitals (01:56 on 13 Dec). Only Ambi can clear it.
4. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
5. Y-11: open the rights page for the 1938 photo; never read. Y-05 "Lovers": copyright decision for the pack.
6. Reconnect the T3 sign-in, then pick t3-code.
7. Choose the cutting method. Look at one tile beside an approved one. None approved.
8. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
9. Google balance and voice cap: no decision on record.
10. Blackout tail: approve a re-encode, or accept the grey tail.
11. Formula migration, live server restart, and the five failing tests (lead decision).
12. The 31 shared and 96 bad pictures: restart the picture audit, or stop the batch line.
13. Merging with failing checks on every PR: no decision on record.

























































# Sheet of 22:32 EAT, Sun 13 Dec 2026

## Changed since the last sheet

As of 22:32 EAT, Sun 13 Dec 2026. Last sheet: 20:31 EAT, same day.

- Main head is now 4b81d381 (22:31 EAT, merge of PR 233). The last sheet had 2e2a1d7c.
- PR 229 (Studio Assets Vault, per-login assets, mobile and desktop UI) is merged. The last sheet had it open with checks failing.
- Merged since the last sheet: PRs 230 (continuity zooms, vision jury, 0:00 to 2:00 gate), 231 (cohesion audit fix), 232 (Seals 1.4.3 packaging engine, T1 to T4 templates), 233 (one dynamic version source, 1.4.3).
- Commit titles claim that critic blockers N1, N2, B1 to B8 and R6 are fixed. Claimed by title. Not tested.
- Pull requests: 0 open, 60 merged, 0 closed. The count now matches the list (PRs 174 to 233). The last sheet's count did not.
- Every PR still shows checks FAILURE and SKIPPED.
- Spend: $43.3520 over 14,743 calls. The last sheet had $42.7546 over 14,659. The change is +$0.5974 and +84 calls, all Inworld.
- Attempt log: 601 kept, up from 600. 77 reverted and 52 inconclusive, unchanged.
- Mac load 3, 3, 4 (was 2, 2, 3). Transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Unchanged: finish check 1 of 23; rooms drawn 0; APK files 1; whole-film runs on disk: none; newest film runs: none listed; decisions 0; Rust 51,939 lines in 10 crates; 60 skills.
- No new lead, worker or day-log message in this material. Lead's newest is 06:50. Worker's newest is 01:56. Newest day-log entry is MUNGURA, 11:45 EAT.

## What worked and what failed

Judged by whoever is named.

**Worked**
- Attempt 1 films stitched at readiness 100, with no picture reused across films. Judged by the lead's own checks. No outside viewer has watched one.
- Fix round 1 (lead, 06:06): all 8 empty picture slots hold pictures the lead checked against their lines. Not judged by Ambi.
- Stitch in full mode (lead, 06:33 to 06:39): readiness 100, 0 fallback picks. Readiness is the engine's own score, not a judgment of the films.
- Voice: all 405 lines reused from saved recordings, $0.00 (lead).
- Merged PRs 229 to 233: claimed by title and commit. Not tested.

**Failed or open**
- Attempt 2 stopped before render with 0 masters (lead, 06:50). The picture check flagged 43 in Red, 35 in Yellow, 18 in Orange. The lead reports 86 of 96 bad pictures sit in slots it never touched. The three films share 31 pictures.
- Yellow's 35 flags (lead, 06:40): 12 loose web matches, 7 loose metaphors, 6 wrong work by the right artist, 3 wrong era, 3 no overlap, 3 off-register, 1 dark face.
- Engine defects 19 to 30 logged. Fixes in PRs 197 to 201 are not verified by any render.
- Five tiles failed two reviewers on cut-out faults. Worker says the tool is fixed. Not verified.
- A half-man, half-woman figure failed a third try. Both readers see a goddess.
- Four pilot preview files were overwritten at 01:09. Not recovered.

**Ambi's refusals** (his sense, not softened)
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. TEHUTI marked it fixed at 22:09. Not re-judged.
- 12 Dec, via lead: local-cutter batch rejected.
- Midnight 12 Dec, via lead: Y-25 and Y-31 rejected.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. The lead reported three 20½-minute films in Approvals (06:50). None are on disk. Red and Orange were dismissed in Juju Lite (MUNGURA, 11:45 EAT). Yellow is pending.
- Attempt 1 took 8 h 36 min for three films. Attempt 2 ran 2 h 03 min and made 0 masters. That is not a speedup.
- Attempt 2 never passed the picture check. No frozen-frame, flash, loudness or black-frame result exists for it.
- Voice cost $0.00 because every recording was reused. The real Inworld balance was not checked.
- Batch 2 films: title-bar credits not rendered. Red and Yellow each end with one frozen second inside the fade to black. Fixing means re-encoding.
- Formula id migration not done.
- The three unfinished films block 724 pictures from future films. No decision on record.
- Main commits claim the Seals 1.4.3 collage engine, Platinum grade, chroma-key cut-outs and unskippable titles. None is tested on a film.

## Web app and rooms

- Merged, claimed by title and commit, not tested: PRs 221 to 233. Every one shows checks FAILURE and SKIPPED.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).
- Thumbnail concept briefs wired (PR 196). Claimed; not tested.
- Rooms drawn: 0. Whether the live server runs the newest code is not on record. A server restart waits on the lead's decision.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- PR 217 (one-scan phone pairing, setup fix) merged 13 Dec. Claimed by title; not tested.
- PR 229 (per-login assets, mobile and desktop UI) merged with checks failing. Not tested.
- No Mac app build shipped.
- Version is still unclear. PR 233 claims one dynamic source reading 1.4.3. Earlier PRs said 1.4.0, 1.4.1, 1.4.2 and 1.4.3+. Which one ships is not on record.

## Agents running now

- The live agent page did not answer. Running agents: unknown.
- Mac load 3, 3, 4. Transcripts in the last 10 minutes: 0.
- Lead: last report 06:50, Attempt 2 stopped. No later report.
- Worker: stopped all thumbnail work at 01:56. No report since. Its T3 connection lost its sign-in at 01:43. Blocked.
- Gemini fleet: took the thumbnail thread at 00:56. Status not on record.
- TEHUTI: last log entry 06:40 said Attempt 2 was in progress. The lead's 06:50 stop supersedes it.
- MUNGURA: 11:45 EAT entry on approvals. No later action on record.

## Money spent on services

Total $43.3520 over 14,743 calls. Up $0.5974 from the last sheet, all Inworld.
- DeepSeek $11.1549 (7,340 ok, 23 failed; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $7.6821 (1,545 ok, 6 failed; last ok 13 Dec 22:25 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record on file, outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.
- Caps: the lead's last read was $42.7546 of $45.00. The ledger now says $43.3520. The worker says the pipeline pauses at $50 workspace and $25 channel caps. Not reconciled. No setting changes them.

## Broken, blocked or open

- Blocked: the worker's T3 sign-in is lost. The 19-picture cut-out order is built and not sent.
- Yellow holds lost in the fleet's newest yellow file: Y-20, Y-11, Y-25, Y-31. Y-26 pending.
- Moved aside, not restored: R-06 and six orange cut-outs.
- Engine: batch crash and defects 19 to 30 logged. The Attempt 2 stop is unresolved.
- Approvals: Red and Orange dismissed (MUNGURA, 11:45 EAT). No reason recorded, and who dismissed them is not on record. Yellow still pending. No approval or publish today.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Main tests: five fail on clean main (TEHUTI, 14:28). Main has moved since; not re-run. Audit score 94, below 95 (TEHUTI, 15:54).
- Conflicts open: "no more image generation" against the Nano Banana cut-outs; the 12 Dec local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. Yellow's film in Approvals (about 20 minutes, per the lead; not on disk). Approve or reject. Say whether the Red and Orange dismissals stand.
2. Yes or no on Y-26 "STILL AWAKE".
3. A word on Y-20 "WHO'S IN THERE?". A reviewer flagged an image in it as showing genitals (worker, 01:56). Only Ambi can clear it.
4. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
5. Y-11: open the rights page for the 1938 photo. It was never read.
6. Y-05 "Lovers": copyright decision for the pack.
7. Reconnect the T3 connection, then pick t3-code.
8. Give the swarm coordinator the handoff line the worker posted at 01:56.
9. Choose the cutting method. Look at one tile beside an approved one before any batch goes live. None is approved.
10. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
11. Google balance and voice cap: no decision on record.
12. Blackout tail: approve a re-encode, or accept the grey tail.
13. Formula migration go-ahead, live server restart, and the five failing tests (lead decision).
14. The 31 shared pictures and 96 bad pictures: restart the picture audit, or stop the batch line.
15. PR 229 and the rest merged with checks failing on every PR. No decision on record for merging with failing checks.


























































# Sheet of 20:31 EAT, Sun 13 Dec 2026

## Changed since the last sheet

As of 20:31 EAT, Sun 13 Dec 2026. Last sheet: 18:30 EAT, same day.

- Main head is now 2e2a1d7c (19:22 EAT, merge of PR 228). The last sheet had a9262caa (17:59 EAT).
- PR 227 (Ch1 to Ch2 continuity handoff) merged at 18:38 EAT. The last sheet had it open.
- PR 228 (universal Settings vision bridge, high effort defaults, K2 cache-poison defense) merged at 19:22 EAT.
- Commits 0036374a, 13d00f93, 6b2b63ce and 06914ee7 landed on main from 18:31 to 19:17 EAT. They claim to resolve Critic blockers B1 to B6 and Round-2. Claimed by commit title. Not tested.
- Open: PR 229 (Studio Assets Vault 1.4.3+: per-login loose assets, bot tools, verbal wiring, mobile and desktop UI), opened 19:48 EAT, +5,457 and −34 lines. Checks FAILURE and SKIPPED.
- Pull requests: the count says 1 open, 59 merged, 0 closed. That is the same as the last sheet. The PR list shows 227 and 228 merged since then, so the count does not match the list. Not explained. Every PR still shows checks FAILURE and SKIPPED.
- Mac load 2, 2, 3 (was 4, 4, 4). Transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Unchanged: spend $42.7546 over 14,659 calls; finish check 1 of 23; rooms drawn 0; APK files 1; whole-film runs on disk: none; newest film runs: none listed; decisions 0; Rust 51,939 lines in 10 crates; logged attempts 600 kept, 77 reverted, 52 inconclusive.
- No new lead, worker or day-log message. Lead's newest is 06:50. Worker's newest is 01:56. Newest day-log entry is MUNGURA, 11:45 EAT.
- Not on record: any render, or any approval or publish by Ambi.

## What worked and what failed

Judged by whoever is named.

**Worked**
- Attempt 1 films stitched at readiness 100, with no picture reused across films (501 checked). Judged by the lead's own checks. No outside viewer has watched one.
- Fix round 1 (lead, 06:06): all 8 empty picture slots hold pictures the lead checked against their lines. Not judged by Ambi.
- Stitch in full mode (lead, 06:33 to 06:39): readiness 100, 0 fallback picks. Readiness is the engine's own score, not a judgment of the films.
- Voice: all 405 lines reused from saved recordings, $0.00 (lead).
- Refused-ring tile passed both reviewers and the phone-size read (lead, 01:46). Not published.
- Juju Lite shelf: 15 tiles live (worker, 01:56).
- PRs 227 and 228 merged. Claimed by title and commit. Not tested.

**Failed or open**
- Attempt 2 (Launch 4) stopped before render with 0 masters (lead, 06:50). Picture check flagged 43 in Red, 35 in Yellow, 18 in Orange. The lead reports 86 of 96 bad pictures sit in slots it never touched. The three films share 31 pictures.
- Yellow's 35 flags (lead, 06:40): 12 loose web matches, 7 loose metaphors, 6 wrong work by the right artist, 3 wrong era, 3 no overlap, 3 off-register, 1 dark face.
- Engine defects 19 to 30 logged. Fixes in PRs 197 to 201 are not verified by any render.
- Five tiles failed two reviewers on cut-out faults. Worker says the tool is fixed. Not verified.
- Half-man, half-woman figure failed a third try. Both readers see a goddess.
- Y-20 "WHO'S IN THERE?": a reviewer found line-drawn genitals at full size (worker, 01:56).
- Y-11: the rights page for the 1938 photo was never read.
- At 01:41 a swap moved red tile R-06 and six orange cut-outs aside. Not restored.
- Four pilot preview files were overwritten at 01:09. Not recovered.
- Main tests: five fail on clean main (TEHUTI, 14:28). Main has moved since; not re-run. Audit score 94, below 95 (TEHUTI, 15:54).

**Ambi's refusals** (his sense, not softened)
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. TEHUTI marked it fixed at 22:09. Not re-judged.
- 12 Dec, via lead: local-cutter batch rejected.
- Midnight 12 Dec, via lead: Y-25 and Y-31 rejected.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. The lead reported three 20½-minute films in Approvals (06:50). None are on disk. Red and Orange were dismissed in Juju Lite (MUNGURA, 11:45 EAT). Yellow is pending.
- Attempt 1 took 8 h 36 min for three films. Attempt 2 ran 2 h 03 min and made 0 masters (lead). That is not a speedup.
- Attempt 2 never got past the picture check. No frozen-frame, flash, loudness or black-frame result exists for it.
- Voice cost $0.00 because every recording was reused. The real Inworld balance was not checked.
- Batch 2 films: title-bar credits not rendered. Red and Yellow each end with one frozen second inside the fade to black. Fixing means re-encoding.
- Formula id migration not done.
- The three unfinished films block 724 pictures from future films. Sent by the lead; no decision on record.
- Main commits claim a new spoken-line prompt, a 2-font lock and a continuity handoff. None is tested on a film.

## Web app and rooms

- Merged, claimed by title and commit, not tested: PR 221 mobile screens; PR 222 melanated depiction policy and DNA sync; PR 223 Seals continuity and 2-font lock; PR 224 update icon and live model picker; PR 225 interior lock, word highlight and texture; PR 226 prompt upgrade; PR 227 continuity handoff; PR 228 vision bridge and effort defaults.
- Earlier merges, PRs 213 to 220, are still claimed by title only. Not re-tested.
- Open: PR 229 (per-login assets, mobile and desktop UI). Checks FAILURE and SKIPPED.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).
- Thumbnail concept briefs wired (PR 196). Claimed; not tested.
- Rooms drawn: 0. Whether the live server runs the newest code is not on record. A server restart waits on the lead's decision.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- PR 217 (one-scan phone pairing, setup fix) merged 13 Dec. Claimed by title; not tested.
- PR 229 claims mobile and desktop UI. Checks failing. Not tested.
- No Mac app build shipped.
- Version is still unclear. main VERSION read 1.4.0 (earlier report). PRs 193 to 212 say 1.4.1. PR 217 says APK v1.4.2. PRs 223 to 225 say 1.4.3. PR 229 says 1.4.3+. Which one ships is not on record.

## Agents running now

- The live agent page did not answer. Running agents: unknown.
- Mac load 2, 2, 3. Transcripts in the last 10 minutes: 0.
- Lead: last report 06:50, Attempt 2 stopped. No later report.
- Worker: stopped all thumbnail work at 01:56. No report since.
- Worker's T3 connection lost its sign-in at 01:43. Blocked.
- Gemini fleet: took the thumbnail thread at 00:56. Status not on record.
- TEHUTI: last day-log entry 06:40 said Attempt 2 was in progress. The lead's 06:50 stop supersedes it.
- MUNGURA: 11:45 EAT entry on approvals. No later action on record.

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged.
- DeepSeek $11.1549 (7,340 ok, 23 failed; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $7.0847 (1,461 ok, 6 failed; last ok 12 Dec 16:39 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record on file; outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.
- Caps: the lead reads the meter as $42.7546 of $45.00. The worker says the pipeline pauses at $50 workspace and $25 channel caps. Not reconciled. No setting changes them.

## Broken, blocked or open

- Blocked: the worker's T3 connection lost its sign-in (01:43). The 19-picture cut-out order is built and not sent.
- Yellow holds lost in the fleet's newest yellow file: Y-20, Y-11, Y-25, Y-31 (worker, 01:56). Y-26 pending.
- Moved aside, not restored: R-06 and six orange cut-outs.
- Engine: batch crash and defects 19 to 30 logged. The Attempt 2 stop is unresolved.
- Critic blockers B1 to B6 on main are claimed closed by commits. Not tested.
- Approvals: Red and Orange dismissed in Juju Lite (MUNGURA, 11:45 EAT). No reason recorded. Who dismissed them is not on record. Their Attempt 2 rows stay in Editing, flagged. Yellow still pending. No approval or publish today.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Conflicts open: "no more image generation" against the Nano Banana cut-outs; the 12 Dec local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. Yellow's film in Approvals (about 20 minutes, per the lead; not on disk). Approve or reject. Red and Orange were dismissed, not approved. Say whether that stands.
2. Yes or no on Y-26 "STILL AWAKE" (lead, worker, 00:55).
3. A word on Y-20 "WHO'S IN THERE?" (only Ambi can clear it).
4. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
5. Y-11: open the rights page for the 1938 photo.
6. Y-05 "Lovers": copyright decision for the pack.
7. Reconnect the T3 connection, then pick t3-code.
8. Give the swarm coordinator the handoff line the worker posted at 01:56.
9. Choose the cutting method. Look at one tile beside an approved one before any batch goes live. None is approved.
10. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
11. Google balance and voice cap: no decision on record.
12. Blackout tail: approve a re-encode, or accept the grey tail.
13. Formula migration go-ahead, live server restart, and the five failing tests (lead decision).
14. The 31 shared pictures and 96 bad pictures: restart the picture audit, or stop the batch line.
15. PR 229: no decision on record. Checks failing.



























































# Sheet of 18:30 EAT, Sun 13 Dec 2026

## Changed since the last sheet

As of 18:30 EAT, Sun 13 Dec 2026. Last sheet: 16:29 EAT, same day.

- Main head is now a9262caa (13 Dec 17:59 EAT, merge of PR 226). The last sheet had 9361369e (16:27 EAT).
- Merged to main since 16:29 EAT: PRs 221 to 226. They cover mobile Calendar and Ideas, a melanated depiction policy, Seals continuity, a Juju Lite 1.4.3 update icon and model picker, a 2-font lock, and a prompt upgrade. Claimed by title and commit. Not tested. Two commits claim the Critic blockers are closed. Not tested.
- Open: PR 227 (Ch1 to Ch2 continuity handoff), opened 18:20 EAT. Checks FAILURE and SKIPPED.
- Pull requests: 1 open, 59 merged, 0 closed. The last sheet said 0 open and 60 merged. The merged count fell by one. Not explained. Every PR still shows checks FAILURE and SKIPPED.
- Rust: 51,939 lines in 10 crates (was 49,651).
- Logged attempts: 600 kept (was 598), 77 reverted, 52 inconclusive.
- Mac load 4, 4, 4 (was 2, 4, 10). Transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Unchanged: spend $42.7546 over 14,659 calls; finish check 1 of 23; rooms drawn 0; APK files 1; whole-film runs on disk: none; newest film runs: none listed; decisions: 0.
- No new lead, worker or day-log message. Lead's newest is 06:50. Worker's newest is 01:56. Newest day-log entry is MUNGURA, 11:45 EAT.
- Not on record since then: any render, or any approval or publish by Ambi.

## What worked and what failed

Judged by whoever is named.

**Worked**
- Attempt 1 films stitched at readiness 100, with no picture reused across films (501 checked). Judged by the lead's own checks. No outside viewer has watched one. Two of the three were dismissed (see below).
- Fix round 1 (lead, 06:06): all 8 empty picture slots hold pictures the lead checked against their lines. Not judged by Ambi.
- Stitch in full mode (lead, 06:33 to 06:39): readiness 100, 0 fallback picks. Readiness is the engine's own score, not a judgment of the films.
- Voice: all 405 lines reused from saved recordings, $0.00 (lead).
- Refused-ring tile passed both reviewers and the phone-size read (lead, 01:46). Not published.
- Juju Lite shelf: 15 tiles live (worker, 01:56).

**Failed or open**
- Attempt 2 (Launch 4) stopped before render with 0 masters (lead, 06:50). Picture check flagged 43 in Red, 35 in Yellow, 18 in Orange. The lead reports 86 of 96 bad pictures sit in slots it never touched. The three films share 31 pictures.
- Yellow's 35 flags (lead, 06:40): 12 loose web matches, 7 loose metaphors, 6 wrong work by the right artist, 3 wrong era, 3 no overlap, 3 off-register, 1 dark face.
- Engine defects 19 to 30 logged. Fixes in PRs 197 to 201 are not verified by any render.
- Five tiles failed two reviewers on cut-out faults. Worker says the tool is fixed. Not verified.
- Half-man, half-woman figure failed a third try. Both readers see a goddess.
- Y-20 "WHO'S IN THERE?": a reviewer found line-drawn genitals at full size (worker, 01:56).
- Y-11: the rights page for the 1938 photo was never read.
- At 01:41 a swap moved red tile R-06 and six orange cut-outs aside. Not restored.
- Four pilot preview files were overwritten at 01:09. Not recovered.
- Main tests: five fail on clean main (TEHUTI, 14:28). Main has moved since; not re-run. Audit score 94, below 95 (TEHUTI, 15:54).

**Ambi's refusals** (his sense, not softened)
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. TEHUTI marked it fixed at 22:09. Not re-judged.
- 12 Dec, via lead: local-cutter batch rejected.
- Midnight 12 Dec, via lead: Y-25 and Y-31 rejected.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: none. The lead reported three 20½-minute films in Approvals (06:50). Not on disk. Two were dismissed in Juju Lite (MUNGURA, 11:45 EAT). Yellow is pending.
- Attempt 1 took 8 h 36 min for three films. Attempt 2 ran 2 h 03 min and made 0 masters (lead). That is not a speedup.
- Attempt 2 never got past the picture check. No frozen-frame, flash, loudness or black-frame result exists for it.
- Voice cost $0.00 because every recording was reused. The real Inworld balance was not checked.
- Batch 2 films: title-bar credits not rendered. Red and Yellow each end with one frozen second inside the fade to black. Fixing means re-encoding.
- Formula id migration not done.
- The three unfinished films block 724 pictures from future films. Sent by the lead; no decision on record.
- Main commits claim a new spoken-line prompt and a 2-font lock. Neither is tested on a film.

## Web app and rooms

- Merged since 16:29 EAT, claimed by title and commit, not tested: PR 221 mobile screens; PR 222 melanated depiction policy and DNA sync; PR 223 Seals continuity and 2-font lock; PR 224 update icon and live model picker; PR 225 interior lock, word highlight and texture; PR 226 prompt upgrade.
- Open: PR 227 (continuity handoff). Checks FAILURE and SKIPPED.
- Earlier merges, PRs 213 to 220, are still claimed by title only. Not re-tested.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).
- Thumbnail concept briefs wired (PR 196). Claimed; not tested.
- Rooms drawn: 0. Whether the live server runs the newest code is not on record. A server restart waits on the lead's decision.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- PR 217 (one-scan phone pairing, setup fix) merged 13 Dec. Claimed by title; not tested.
- No Mac app build shipped.
- Version is still unclear. main VERSION read 1.4.0 (earlier report). PRs 193 to 212 say 1.4.1. PR 217 says APK v1.4.2. PRs 223 to 225 say 1.4.3. Which one ships is not on record.

## Agents running now

- The live agent page did not answer. Running agents: unknown.
- Mac load 4, 4, 4. Transcripts in the last 10 minutes: 0.
- Lead: last report 06:50, Attempt 2 stopped. No later report.
- Worker: stopped all thumbnail work at 01:56. No report since.
- Worker's T3 connection lost its sign-in at 01:43. Blocked.
- Gemini fleet: took the thumbnail thread at 00:56. Status not on record.
- TEHUTI: last day-log entry 06:40 said Attempt 2 was in progress. The lead's 06:50 stop supersedes it.
- MUNGURA: 11:45 EAT entry on approvals. No later action on record.

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged.
- DeepSeek $11.1549 (7,340 ok, 23 failed; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $7.0847 (1,461 ok, 6 failed; last ok 12 Dec 16:39 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record on file; outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.
- Caps: the lead reads the meter as $42.7546 of $45.00. The worker says the pipeline pauses at $50 workspace and $25 channel caps. Not reconciled. No setting changes them.

## Broken, blocked or open

- Blocked: the worker's T3 connection lost its sign-in (01:43). The 19-picture cut-out order is built and not sent.
- Yellow holds lost in the fleet's newest yellow file: Y-20, Y-11, Y-25, Y-31 (worker, 01:56). Y-26 pending.
- Moved aside, not restored: R-06 and six orange cut-outs.
- Engine: batch crash and defects 19 to 30 logged. The Attempt 2 stop is unresolved.
- Approvals: Red and Orange dismissed in Juju Lite (MUNGURA, 11:45 EAT). No reason recorded. Who dismissed them is not on record. Their Attempt 2 rows stay in Editing, flagged. Yellow still pending. No approval or publish today.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Conflicts open: "no more image generation" against the Nano Banana cut-outs; the 12 Dec local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. Yellow's film in Approvals (about 20 minutes, per the lead; not on disk). Approve or reject. Red and Orange were dismissed, not approved. Say whether that stands.
2. Yes or no on Y-26 "STILL AWAKE" (lead, worker, 00:55).
3. A word on Y-20 "WHO'S IN THERE?" (only Ambi can clear it).
4. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
5. Y-11: open the rights page for the 1938 photo.
6. Y-05 "Lovers": copyright decision for the pack.
7. Reconnect the T3 connection, then pick t3-code.
8. Give the swarm coordinator the handoff line the worker posted at 01:56.
9. Choose the cutting method. Look at one tile beside an approved one before any batch goes live. None is approved.
10. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
11. Google balance and voice cap: no decision on record.
12. Blackout tail: approve a re-encode, or accept the grey tail.
13. Formula migration go-ahead, live server restart, and the five failing tests (lead decision).
14. The 31 shared pictures and 96 bad pictures: restart the picture audit, or stop the batch line.




























































# Sheet of 16:29 EAT, Sun 13 Dec 2026

## Changed since the last sheet

As of 16:29 EAT, Sun 13 Dec 2026. Last sheet: 14:28 EAT, same day.

- Main head is now 9361369e (13 Dec 16:27 EAT, PR #220). The last sheet had 6810b5eb (PR #211).
- Pull requests: 0 open, 60 merged (was 3 open, 57 merged). PRs 213, 214 and 215 now show as merged. Every merged PR still shows checks FAILURE and SKIPPED.
- Mac load 2, 4, 10 (was 11, 10, 11). Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Logged attempts: 598 kept (was 597), 77 reverted, 52 inconclusive.
- Unchanged: spend $42.7546 over 14,659 calls; finish check 1 of 23; Rust 49,651 lines in 10 crates; rooms drawn 0; APK files 1; whole-film runs on disk: none; newest film runs: none listed; decisions: 0.
- No new lead or worker message. The lead's newest is 06:50. The worker's newest is 01:56.
- Newest day-log entry: MUNGURA, 11:45 EAT. Two Attempt 1 films (Red, Orange) were dismissed in Juju Lite at 08:45Z. No reason recorded. Yellow still pending.
- Not on record since 06:50 (lead) or 11:45 (MUNGURA): any render, or any approval or publish by Ambi.

## What worked and what failed

Judged by whoever is named.

**Worked**
- Attempt 1 films stitched at readiness 100, with no picture reused across films (501 checked). Judged by the lead's own checks. No outside viewer has watched one.
- Fix round 1 (lead, 06:06): all 8 empty picture slots hold pictures the lead checked against their lines. Not judged by Ambi.
- Stitch in full mode (lead, 06:33 to 06:39): readiness 100, 0 fallback picks. Readiness is the engine's own score, not a judgment of the films.
- Voice: all 405 lines reused from saved recordings, $0.00 (lead).
- Refused-ring tile passed both reviewers and the phone-size read (lead, 01:46). Not published.
- Juju Lite shelf: 15 tiles live (worker, 01:56).

**Failed or open**
- Attempt 2 (Launch 4) stopped before render with 0 masters (lead, 06:50). Picture check flagged 43 in Red, 35 in Yellow, 18 in Orange. The lead reports 86 of 96 bad pictures sit in slots it never touched. The three films share 31 pictures. The rule is zero.
- Yellow's 35 flags (lead, 06:40): 12 loose web matches, 7 loose metaphors, 6 wrong work by the right artist, 3 wrong era, 3 no overlap, 3 off-register, 1 dark face.
- Engine defects 19 to 30 logged. Fixes in PRs 197 to 201 are not verified by any render.
- Five tiles failed two reviewers on cut-out faults. Worker says the tool is fixed. Not verified.
- Half-man, half-woman figure failed a third try. Both readers see a goddess.
- Y-20 "WHO'S IN THERE?": a reviewer found line-drawn genitals at full size (worker, 01:56).
- Y-11: the rights page for the 1938 photo was never read.
- At 01:41 a swap moved red tile R-06 and six orange cut-outs aside. Not restored.
- Four pilot preview files were overwritten at 01:09. Not recovered.
- Main tests: five fail on clean main (TEHUTI, 14:28). Main has moved since; not re-run. Audit score 94, below 95 (TEHUTI, 15:54).

**Ambi's refusals** (his sense, not softened)
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. TEHUTI marked it fixed at 22:09. Not re-judged.
- 12 Dec, via lead: local-cutter batch rejected.
- Midnight 12 Dec, via lead: Y-25 and Y-31 rejected.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none. The lead reported three 20½-minute films in Approvals (06:50). Not reconciled with disk. Two were dismissed in Juju Lite (MUNGURA, 11:45 EAT). Yellow is pending.
- Attempt 1 took 8 h 36 min for three films. Attempt 2 ran 2 h 03 min and made 0 masters (lead). That is not a speedup.
- Attempt 2 never got past the picture check. No frozen-frame, flash, loudness or black-frame result exists for it.
- Voice cost $0.00 because every recording was reused. The real Inworld balance was not checked.
- Batch 2 films: title-bar credits not rendered. Red and Yellow each end with one frozen second inside the fade to black. Fixing means re-encoding.
- The pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker).
- Formula id migration not done.
- The three unfinished films block 724 pictures from future films. Sent by the lead; no decision on record.

## Web app and rooms

- Since the last sheet, PRs 213 to 220 merged. They cover Channel DNA wiring, the Compound Brain backend, Channel DNA in the script engine, Visual Cinema, the phone APK, a studio cleanup, a 150-film Monte Carlo proof suite, and an Engine C forge. Claimed by title and commit. Not re-tested here. All show checks FAILURE and SKIPPED.
- Commit 9361369e claims PR 2 Critic blockers are closed. Claimed by commit; not tested.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).
- PR 196 wires thumbnail concept briefs into Ideas, Make Film, Link Video and Scriptwriter. Claimed by commit; not tested.
- Rooms drawn: 0. Whether the live server runs the newest code is not on record. A server restart waits on the lead's decision.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- PR 217 (one-scan phone pairing, setup fix) merged 13 Dec. Claimed by title; not tested.
- No Mac app build shipped.
- Version: main VERSION reads 1.4.0 (earlier report). PRs 193 to 212 say "Overlord 1.4.1". PR 217's title says "APK v1.4.2". Which one ships is not on record.

## Agents running now

- The live agent page did not answer. Running agents: unknown.
- Mac load 2, 4, 10. Transcripts in the last 10 minutes: 0.
- Lead: last report 06:50, Attempt 2 stopped. No later report.
- Worker: stopped all thumbnail work at 01:56. No report since.
- Worker's T3 connection lost its sign-in at 01:43. Blocked.
- Gemini fleet: took the thumbnail thread at 00:56. Status not on record.
- TEHUTI: last day-log entry 06:40, which says Attempt 2 is in progress. The lead's 06:50 stop supersedes it.
- MUNGURA: 11:45 EAT entry on approvals. No later action on record.

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged.
- DeepSeek $11.1549 (7,340 ok, 23 failed; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $7.0847 (1,461 ok, 6 failed; last ok 12 Dec 16:39 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Cap: the lead reads the meter as $42.7546 of $45.00.
- Nano Banana: no billing record on file; outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.

## Broken, blocked or open

- Blocked: the worker's T3 connection lost its sign-in (01:43). The 19-picture cut-out order is built and not sent.
- Yellow holds lost in the fleet's newest yellow file: Y-20, Y-11, Y-25, Y-31 (worker, 01:56). Y-26 pending.
- Moved aside, not restored: R-06 and six orange cut-outs.
- Engine: batch crash and defects 19 to 30 logged. The Attempt 2 stop is unresolved.
- Approvals: Red and Orange dismissed without a recorded reason (MUNGURA, 11:45 EAT). Who dismissed them is not on record. Their Attempt 2 rows stay in Editing, flagged for attention. No approval or publish today.
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Conflicts open: "no more image generation" against the Nano Banana cut-outs; the 12 Dec local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. Watch Yellow's film in Approvals (about 20 minutes, per the lead; not on disk). Then approve or reject. Red and Orange were dismissed, not approved. Say whether that stands.
2. Yes or no on Y-26 "STILL AWAKE" (lead, worker, 00:55).
3. A word on Y-20 "WHO'S IN THERE?" (only Ambi can clear it).
4. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
5. Y-11: open the rights page for the 1938 photo.
6. Magritte "Lovers" (Y-05): copyright decision for the pack.
7. Reconnect the T3 connection in the lead's chat, then pick t3-code.
8. Give the swarm coordinator the handoff line the worker posted at 01:56.
9. Choose the cutting method. Look at one tile beside an approved one before any batch goes live. None is approved.
10. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
11. Google balance and voice cap: no decision on record.
12. Blackout tail: approve a re-encode, or accept the grey tail.
13. Formula migration go-ahead, live server restart, and the five failing tests (lead decision).
14. The 31 shared pictures and the 96 bad pictures: whether to restart the picture audit or stop the batch line.





























































# Sheet of 14:28 EAT, Sun 13 Dec 2026

## Changed since the last sheet

As of 14:28 EAT, Sun 13 Dec 2026. Last sheet: 12:27 EAT, same day.

- Newest message is the lead's at 06:50: Attempt 2 (Launch 4) stopped before render with 0 masters. Picture check flagged 43 in Red, 35 in Yellow, 18 in Orange. Lead reports 86 of 96 bad pictures sit in slots it never touched. Lead reports three 20½-minute films for Attempt 1 waiting in Approvals. Not reconciled with disk: no whole-film runs on disk.
- Day log MUNGURA, 11:45 EAT (newest log entry): Red and Orange Attempt 1 films were dismissed in Juju Lite from a local session at 08:45Z. No reason recorded. Yellow still pending. No approval or publish today. Recorded as seen, not explained.
- Main head is 6810b5eb (13 Dec 14:18, PR #211). Merged PRs now 57 by the 14:28 facts; the open PRs are 213, 214, 215, all with checks FAILURE and SKIPPED. Every merged PR still shows checks FAILURE and SKIPPED.
- Mac load: 11, 10, 11 (was 3, 3, 4). Agent transcripts written in the last 10 minutes: 0. Live agent page did not answer.
- Unchanged: spend $42.7546; finish check 1 of 23; logged attempts 597 kept, 77 reverted, 52 inconclusive; Rust 49,651 lines in 10 crates; rooms drawn 0; APK files 1; whole-film runs on disk: none.
- Not on record since 06:50 (lead) or 11:45 (MUNGURA): any render, any approval by Ambi.

## What worked and what failed

Judged by whoever is named.

**Worked**
- Attempt 1 films were stitched at readiness 100 with no picture reused across films (501 checked). Judged by the lead's own checks. No outside viewer has watched one.
- Fix round 1 (lead, 06:06): all 8 empty picture slots hold pictures the lead checked against their lines. Not judged by Ambi.
- Stitch in full mode (lead, 06:33 to 06:39): readiness 100, 0 fallback picks. Readiness is the engine's own score, not a judgment of the films.
- Voice: all 405 lines reused from saved recordings, $0.00 (lead).
- Refused-ring tile passed both reviewers and the phone-size read (lead, 01:46). Not published.
- Juju Lite shelf: 15 tiles live (worker, 01:56).

**Failed or open**
- Attempt 2 (Launch 4) stopped before render (lead, 06:50). Picture check flagged 43 in Red, 35 in Yellow, 18 in Orange. The three films share 31 pictures; the rule is zero.
- Yellow's 35 flags (lead, 06:40): 12 loose web matches, 7 loose metaphors, 6 wrong work by the right artist, 3 wrong era, 3 no overlap, 3 off-register, 1 dark face.
- Engine defects 19 to 30 logged. Fixes in PRs 197 to 201 are not verified by any render.
- Five tiles failed two reviewers on cut-out faults. Worker says the tool is fixed. Not verified.
- Half-man, half-woman figure failed a third try. Both readers see a goddess.
- Y-20 "WHO'S IN THERE?": a reviewer found line-drawn genitals at full size (worker, 01:56).
- Y-11: the rights page for the 1938 photo was never read.
- At 01:41 a swap moved red tile R-06 and six orange cut-outs aside. Not restored.
- The image tool paints or invents paint in about 4 in 10 cut-outs (TEHUTI, 19:24). Judged, not measured.
- Round 3 (TEHUTI, 20:28): R-14, O-17 and Y-15 failed. None went live.
- Four pilot preview files were overwritten at 01:09. Not recovered.
- Attempt 1 films: two dismissed in Juju Lite at 08:45Z (MUNGURA, 11:45 EAT). No reason recorded. Not explained.

**Ambi's refusals** (his sense, not softened)
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. TEHUTI marked it fixed at 22:09. Not re-judged.
- 12 Dec, via lead: local-cutter batch rejected.
- Midnight 12 Dec, via lead: Y-25 and Y-31 rejected.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none. Lead reports three 20½-minute films in Approvals. Not reconciled. Two of the three were dismissed in Juju Lite (MUNGURA, 11:45 EAT); Yellow is pending.
- Attempt 1 took 8 h 36 min for three films. Attempt 2 ran 2 h 03 min and made 0 masters (lead). That is not a speedup.
- Attempt 2 never got past the picture check. No frozen-frame, flash, loudness or black-frame result exists for it.
- Voice cost $0.00 because every recording was reused. The real Inworld balance was not checked.
- Batch 2 films: title-bar credits not rendered. Red and Yellow each end with one frozen second inside the fade to black. Fixing means re-encoding.
- The pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker).
- Formula id migration not done.

## Web app and rooms

- On main: PRs 158 to 196 merged, plus 197 to 212 merged since. Not re-tested here.
- PRs 213, 214, 215 open: Channel DNA wiring, Compound Brain backend, Channel DNA in script engine. Checks FAILURE and SKIPPED.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).
- PR 196 wires thumbnail concept briefs into Ideas, Make Film, Link Video and Scriptwriter. Claimed by commit; not tested.
- Known gaps (TEHUTI, 17:57): no live catalog route; packaging ignores chosen_slot; Settings says "Open 4-Step Setup"; header says "Formula 1.3".
- Packaging reply puts the film folder inside its video field (TEHUTI, 17:32).
- Rooms drawn: 0. Whether the live server runs the newest code: not on record. A server restart waits on the lead's decision.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- No Mac app build shipped.
- Version: main VERSION reads 1.4.0 (earlier report). PRs 193 to 212 say "Overlord 1.4.1". Which one ships is not on record. Some screens show 1.3.x (TEHUTI, 17:57).

## Agents running now

- The live agent page did not answer. Running agents: unknown.
- Mac load 11, 10, 11. Transcripts in the last 10 minutes: 0.
- Lead: last report 06:50, Attempt 2 stopped. No later report.
- Worker: stopped all thumbnail work at 01:56. No report since.
- Worker's T3 connection lost its sign-in at 01:43. Blocked.
- Gemini fleet: took the thumbnail thread at 00:56. Status not on record.
- TEHUTI: last day-log entry 06:40, which says Attempt 2 is in progress. The lead's 06:50 stop supersedes it.
- MUNGURA: 11:45 EAT entry on approvals. No later action on record.

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged.
- DeepSeek $11.1549 (7,340 ok, 23 failed; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $7.0847 (1,461 ok, 6 failed; last ok 12 Dec 16:39 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Cap: the lead reads the meter as $42.7546 of $45.00.
- Nano Banana: no API key on record; billing unknown; outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.

## Broken, blocked or open

- Blocked: the worker's T3 connection lost its sign-in (01:43). The 19-picture cut-out order is built and not sent.
- Yellow holds lost in the fleet's newest yellow file: Y-20, Y-11, Y-25, Y-31 (worker, 01:56). Y-26 pending.
- Moved aside, not restored: R-06 and six orange cut-outs.
- Seals: none approved (manifest ambi_approved false, TEHUTI, 19:24). Held: Y-05 Magritte (copyright), R-16, R-07 (nudity), R-24 (invented snake), R-29, R-08. Y-12 was live at 19:26 with a quarter of its figure past the scan edge. Status not on record.
- Engine: batch crash and defects 19 to 30 logged. The Attempt 2 stop is unresolved.
- Open with the Overlord: the three unfinished films block 724 pictures from future films. Sent by the lead; no decision on record.
- Approvals: Red and Orange dismissed without a recorded reason (MUNGURA, 11:45 EAT). Who dismissed them is not on record.
- Main tests: five fail on clean main (TEHUTI, 14:28). Audit score 94, below 95 (TEHUTI, 15:54).
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Conflicts open: "no more image generation" against the Nano Banana cut-outs; the 12 Dec local-cutter rejection against "whatever tools"; no whole-film runs on disk against films said to be in Approvals.

## Waiting on Ambi

1. Watch Yellow's film in Approvals, about 20 minutes. Then approve or reject. Red and Orange were dismissed, not approved; say whether that stands.
2. Yes or no on Y-26 "STILL AWAKE" (lead, worker, 00:55).
3. A word on Y-20 "WHO'S IN THERE?" (only Ambi can clear it).
4. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
5. Y-11: open the rights page for the 1938 photo.
6. Reconnect the T3 connection in the lead's chat, then pick t3-code.
7. Give the swarm coordinator the handoff line the worker posted at 01:56.
8. Choose the cutting method. Look at one tile beside an approved one before any batch goes live. None is approved yet.
9. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
10. Google balance and voice cap: no decision on record.
11. Blackout tail: approve a re-encode, or accept the grey tail.
12. Magritte "Lovers" (Y-05): copyright decision for the pack.
13. Formula migration go-ahead, live server restart, and the five failing tests (lead decision).
14. The 31 shared pictures and the 96 bad pictures: whether to restart the picture audit or stop the batch line.






























































# Sheet of 12:27 EAT, Sun 13 Dec 2026

## Changed since the last sheet

As of 12:27 EAT, Sun 13 Dec 2026. Last sheet: 10:26 EAT, same day.

- The newest message is the lead's, at 06:50. It stopped Launch 4 before render with 0 masters. The TEHUTI day-log entry (06:40) said the render was open. The lead's 06:50 stop supersedes it.
- Main head is a7ee8efd (13 Dec 07:46, PR #201). Merged PRs run 142 to 201, which is 60. Every merged PR still shows checks FAILURE and SKIPPED.
- Mac load: 3, 3, 4 (was 12, 12, 11). Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Unchanged: spend $42.7546; finish check 1 of 23; logged attempts 596 kept, 77 reverted, 52 inconclusive; Rust 46,131 lines in 10 crates; rooms drawn 0; APK files 1; whole-film runs on disk: none.
- Not on record since 06:50: any new message, any render, any approval.

## What worked and what failed

Judged by whoever is named.

**Worked**
- Fix round 1 (lead, 06:06): all 8 empty picture slots hold pictures the lead checked against their lines. Not judged by Ambi.
- Stitch in full mode (lead, 06:33 to 06:39): readiness 100, 0 fallback picks. Readiness is the engine's own score, not a judgment of the films.
- Voice: all 405 lines reused from saved recordings, $0.00 (lead).
- Attempt 1's three films, about 20½ minutes each, with no picture reused across films (501 checked). Judged by the lead's and worker's own checks. No outside viewer has watched one. Waiting in Approvals, per the lead. Not reconciled with the disk count (see below).
- Refused-ring tile passed both reviewers and the phone-size read (lead, 01:46). Not published.
- Juju Lite shelf: 15 tiles live (worker, 01:56).

**Failed or open**
- Launch 4 stopped before render (lead, 06:50). The picture check flagged 43 pictures in Red, 35 in Yellow and 18 in Orange as not matching their lines. The three films share 31 pictures; the rule is zero. The lead says 86 of the 96 bad pictures sit in slots it never touched.
- Yellow's 35 flags (lead, 06:40): 12 loose web matches, 7 loose metaphors, 6 wrong work by the right artist, 3 wrong era, 3 no overlap, 3 off-register, 1 dark face. Red and Orange: counts only.
- Engine defects 19 to 30 logged. Fixes in PRs 197 to 201 are not verified by any render.
- Five tiles failed two reviewers on cut-out faults. The worker says the tool is fixed. Not verified.
- Half-man, half-woman figure failed a third try. Both readers see a goddess.
- Y-20 "WHO'S IN THERE?": a reviewer found line-drawn genitals at full size (worker, 01:56).
- Y-11: the rights page for the 1938 photo was never read.
- At 01:41 a swap moved red tile R-06 and six orange cut-outs aside. Not restored.
- The image tool paints or invents paint in about 4 in 10 cut-outs (TEHUTI, 19:24). Judged, not measured.
- Round 3 (TEHUTI, 20:28): R-14, O-17 and Y-15 failed. None went live.
- Four pilot preview files were overwritten at 01:09. Not recovered.

**Ambi's refusals** (his sense, not softened)
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. TEHUTI marked it fixed at 22:09. Not re-judged.
- 12 Dec, via lead: local-cutter batch rejected.
- Midnight 12 Dec, via lead: Y-25 and Y-31 rejected.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none (FACTS). The lead reports three 20½-minute films waiting in Approvals. Not reconciled.
- Attempt 1 took 8 h 36 min for three films. Launch 4 ran 2 h 03 min and made 0 masters (lead). That is not a speedup.
- Launch 4 never got past the picture check. No frozen-frame, flash, loudness or black-frame result exists for it.
- Voice cost $0.00 because every recording was reused. The real Inworld balance was not checked.
- Batch 2 films: title-bar credits not rendered. Red and Yellow each end with one frozen second inside the fade to black. Fixing means re-encoding.
- The pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker).
- Formula id migration not done.

## Web app and rooms

- On main: PRs 158 to 196 merged. Not re-tested here. PRs 197 to 201 touch the film engine and batch code, not the rooms.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).
- PR 196 wires thumbnail concept briefs into Ideas, Make Film, Link Video and Scriptwriter. Claimed by commit; not tested.
- Known gaps (TEHUTI, 17:57): no live catalog route; packaging ignores chosen_slot; Settings says "Open 4-Step Setup"; header says "Formula 1.3".
- Packaging reply puts the film folder inside its video field (TEHUTI, 17:32).
- Rooms drawn: 0. Whether the live server runs the newest code: not on record. A server restart waits on the lead's decision.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- No Mac app build shipped.
- Version: main VERSION reads 1.4.0 (earlier report). PRs 193 to 201 say "Overlord 1.4.1". Which one ships is not on record. Some screens show 1.3.x (TEHUTI, 17:57).

## Agents running now

- The live agent page did not answer. Running agents: unknown.
- Mac load 3, 3, 4. Transcripts in the last 10 minutes: 0.
- Lead: last report 06:50, launch 4 stopped. Its stated next step is to watch Red's film in Approvals. No later report.
- Worker: stopped all thumbnail work at 01:56. No report since.
- Worker's T3 connection lost its sign-in at 01:43. Blocked.
- Gemini fleet: took the thumbnail thread at 00:56. Status not on record. Three image-agent processes with a local cutter were running at 01:49.
- TEHUTI: last day-log entry 06:40, which says launch 4 is in progress. The lead's 06:50 stop supersedes it.

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged.
- DeepSeek $11.1549 (7,340 ok, 23 failed; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $7.0847 (1,461 ok, 6 failed; last ok 12 Dec 16:39 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Cap: the lead reads the meter as $42.7546 of $45.00.
- Nano Banana: no API key on record; billing unknown; outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.

## Broken, blocked or open

- Blocked: the worker's T3 connection lost its sign-in (01:43). The 19-picture cut-out order is built and not sent.
- Yellow holds lost in the fleet's newest yellow file: Y-20, Y-11, Y-25, Y-31 (worker, 01:56). Y-26 pending.
- Moved aside, not restored: R-06 and six orange cut-outs.
- Seals: none approved (manifest ambi_approved false, TEHUTI, 19:24). Held: Y-05 Magritte (copyright), R-16, R-07 (nudity), R-24 (invented snake), R-29, R-08. Y-12 was live at 19:26 with a quarter of its figure past the scan edge. Status not on record.
- Engine: batch crash and defects 19 to 30 logged. The launch 4 stop is unresolved.
- Open with the Overlord: the three unfinished films block 724 pictures from future films. Sent by the lead; no decision on record.
- Main tests: five fail on clean main (TEHUTI, 14:28). Audit score 94, below 95 (TEHUTI, 15:54).
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Conflicts open: "no more image generation" against the Nano Banana cut-outs; the 12 Dec local-cutter rejection against "whatever tools"; no whole-film runs on disk against three films said to be in Approvals.

## Waiting on Ambi

1. Watch Red's film in Approvals, about 20 minutes (lead, 06:50). Then approve or reject Attempt 1's Red, Yellow and Orange.
2. Yes or no on Y-26 "STILL AWAKE" (lead, worker, 00:55).
3. A word on Y-20 "WHO'S IN THERE?" (only Ambi can clear it).
4. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
5. Y-11: open the rights page for the 1938 photo.
6. Reconnect the T3 connection in the lead's chat, then pick t3-code.
7. Give the swarm coordinator the handoff line the worker posted at 01:56.
8. Choose the cutting method. Look at one tile beside an approved one before any batch goes live. None is approved yet.
9. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
10. Google balance and voice cap: no decision on record.
11. Blackout tail: approve a re-encode, or accept the grey tail.
12. Magritte "Lovers" (Y-05): copyright decision for the pack.
13. Formula migration go-ahead, live server restart, and the five failing tests (lead decision).































































# Sheet of 10:26 EAT, Sun 13 Dec 2026

## Changed since the last sheet

As of 10:26 EAT, Sun 13 Dec 2026. Last sheet: 08:25 EAT, same day.

- Nothing new is on record since 08:25. The newest message is the lead's, at 06:50. The newest day-log entry is TEHUTI's, at 06:40. It still says the render was open. The lead's 06:50 stop replaces that.
- Main head is still a7ee8efd. The list of merged PRs runs from 142 to 201, which is 60. That matches the FACTS count, so the earlier count conflict is settled. Every merged PR still shows checks FAILURE and SKIPPED.
- Mac load: 12, 12, 11 (was 15, 14, 14). Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Launch 4 is still stopped at 06:50 with 0 masters (lead).
- Unchanged: spend $42.7546; finish check 1 of 23; logged attempts 596 kept, 77 reverted, 52 inconclusive; Rust 46,131 lines in 10 crates; rooms drawn 0; APK files 1; whole-film runs on disk: none.

## What worked and what failed

Judged by whoever is named.

**Worked**
- Fix round 1 (lead, 06:06): all 8 empty picture slots hold pictures the lead checked against their lines. Not judged by Ambi.
- Stitch in full mode (lead, 06:33 to 06:39): readiness 100, 0 fallback picks. Readiness is the engine's own score, not a judgment of the films.
- Voice: all 405 lines reused from saved recordings, $0.00 (lead).
- Attempt 1's three films, about 20½ minutes each, with no picture reused across films (501 checked). Judged by the lead's and worker's own checks. No outside viewer has watched one. Waiting in Approvals.
- Refused-ring tile passed both reviewers and the phone-size read (lead, 01:46). Not published.
- Juju Lite shelf: 15 tiles live (worker, 01:56).

**Failed or open**
- Launch 4 stopped before render (lead, 06:50). The picture check flagged 43 pictures in Red, 35 in Yellow and 18 in Orange as not matching their lines. The three films share 31 pictures; the rule is zero. The lead says 86 of the 96 bad pictures sit in slots it never touched.
- Yellow's 35 flags (lead, 06:40): 12 loose web matches, 7 loose metaphors, 6 wrong work by the right artist, 3 wrong era, 3 no overlap, 3 off-register, 1 dark face. Red and Orange: counts only.
- Engine defects 19 to 30 logged. Fixes in PRs 197 to 201 are not verified by any render.
- Five tiles failed two reviewers on cut-out faults. The worker says the tool is fixed. Not verified.
- Half-man, half-woman figure failed a third try. Both readers see a goddess.
- Y-20 "WHO'S IN THERE?": a reviewer found line-drawn genitals at full size (worker, 01:56).
- Y-11: the rights page for the 1938 photo was never read.
- At 01:41 a swap moved red tile R-06 and six orange cut-outs aside. Not restored.
- The image tool paints or invents paint in about 4 in 10 cut-outs (TEHUTI, 19:24). Judged, not measured.
- Round 3 (TEHUTI, 20:28): R-14, O-17 and Y-15 failed. None went live.
- Four pilot preview files were overwritten at 01:09. Not recovered.

**Ambi's refusals** (his sense, not softened)
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?". Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. TEHUTI marked it fixed at 22:09. Not re-judged.
- 12 Dec, via lead: local-cutter batch rejected.
- Midnight 12 Dec, via lead: Y-25 and Y-31 rejected.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none (FACTS). The lead reports three 20½-minute films waiting in Approvals. Not reconciled.
- Attempt 1 took 8 h 36 min for three films. Launch 4 ran 2 h 03 min and made 0 masters (lead). That is not a speedup.
- Launch 4 never got past the picture check. No frozen-frame, flash, loudness or black-frame result exists for it.
- Voice cost $0.00 because every recording was reused. The real Inworld balance was not checked.
- Batch 2 films: title-bar credits not rendered. Red and Yellow each end with one frozen second inside the fade to black. Fixing means re-encoding.
- The pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker).
- Formula id migration not done.

## Web app and rooms

- On main: PRs 158 to 196 merged. Not re-tested here. PRs 197 to 201 touch the film engine and batch code, not the rooms.
- Juju Lite shelf: 15 tiles live. The harvester enforces a 50% European cap (PR 187).
- PR 196 wires thumbnail concept briefs into Ideas, Make Film, Link Video and Scriptwriter. Claimed by commit; not tested.
- Known gaps (TEHUTI, 17:57): no live catalog route; packaging ignores chosen_slot; Settings says "Open 4-Step Setup"; header says "Formula 1.3".
- Packaging reply puts the film folder inside its video field (TEHUTI, 17:32).
- Rooms drawn: 0. Whether the live server runs the newest code: not on record. A server restart waits on the lead's decision.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Not tested on a device.
- No Mac app build shipped.
- Version: main VERSION reads 1.4.0 (earlier report). PRs 193 to 201 say "Overlord 1.4.1". Which one ships is not on record. Some screens show 1.3.x (TEHUTI, 17:57).

## Agents running now

- The live agent page did not answer. Running agents: unknown.
- Mac load 12, 12, 11. Transcripts in the last 10 minutes: 0.
- Lead: last report 06:50, launch 4 stopped. Its stated next step is to watch Red's film in Approvals. No later report.
- Worker: stopped all thumbnail work at 01:56. No report since.
- Worker's T3 connection lost its sign-in at 01:43. Blocked.
- Gemini fleet: took the thumbnail thread at 00:56. Status not on record. Three image-agent processes with a local cutter were running at 01:49.
- TEHUTI: last day-log entry 06:40, which says launch 4 is in progress. The lead's 06:50 stop supersedes it.

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged.
- DeepSeek $11.1549 (7,340 ok, 23 failed; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $7.0847 (1,461 ok, 6 failed; last ok 12 Dec 16:39 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Cap: the lead reads the meter as $42.7546 of $45.00.
- Nano Banana: no API key on record; billing unknown; outside the ledger. Wave 2 ran on it from 20:51 on 12 Dec.

## Broken, blocked or open

- Blocked: the worker's T3 connection lost its sign-in (01:43). The 19-picture cut-out order is built and not sent.
- Yellow holds lost in the fleet's newest yellow file: Y-20, Y-11, Y-25, Y-31 (worker, 01:56). Y-26 pending.
- Moved aside, not restored: R-06 and six orange cut-outs.
- Seals: none approved (manifest ambi_approved false, TEHUTI, 19:24). Held: Y-05 Magritte (copyright), R-16, R-07 (nudity), R-24 (invented snake), R-29, R-08. Y-12 was live at 19:26 with a quarter of its figure past the scan edge. Status not on record.
- Engine: batch crash and defects 19 to 30 logged. The launch 4 stop is unresolved.
- Open with the Overlord: the three unfinished films block 724 pictures from future films. Sent by the lead; no decision on record.
- Main tests: five fail on clean main (TEHUTI, 14:28). Audit score 94, below 95 (TEHUTI, 15:54).
- RedSeal quotes: 5 of 6 do not match the named edition (lead, earlier report).
- Conflicts open: "no more image generation" against the Nano Banana cut-outs; the 12 Dec local-cutter rejection against "whatever tools"; no whole-film runs on disk against three films said to be in Approvals.

## Waiting on Ambi

1. Watch Red's film in Approvals, about 20 minutes (lead, 06:50). Then approve or reject Attempt 1's Red, Yellow and Orange.
2. Yes or no on Y-26 "STILL AWAKE" (lead, worker, 00:55).
3. A word on Y-20 "WHO'S IN THERE?" (only Ambi can clear it).
4. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
5. Y-11: open the rights page for the 1938 photo.
6. Reconnect the T3 connection in the lead's chat, then pick t3-code.
7. Give the swarm coordinator the handoff line the worker posted at 01:56.
8. Choose the cutting method. Look at one tile beside an approved one before any batch goes live. None is approved yet.
9. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
10. Google balance and voice cap: no decision on record.
11. Blackout tail: approve a re-encode, or accept the grey tail.
12. Magritte "Lovers" (Y-05): copyright decision for the pack.
13. Formula migration go-ahead, live server restart, and the five failing tests (lead decision).
































































# Sheet of 08:25 EAT, Sun 13 Dec 2026

## Changed since the last sheet

As of 08:25 EAT, Sun 13 Dec 2026. Last sheet: 06:22 EAT, same day.

- **Main:** head a7ee8efd (was 7b282fcf). Commits show PR 201 merged at 07:46 EAT. Its message claims a pick and audit fit, a cross-film claim ledger, dHash 24, and a failed-film index release (defects 24 to 33). A follow-up commit at 07:34 claims six blockers closed. Not tested here. All merged PRs still show checks FAILURE and SKIPPED.
- **PR count:** FACTS still reads 60 merged, 0 open. The PR list includes #201 as merged. Not reconciled.
- **Launch 4 stopped (lead, 06:50).** This replaces "running since 06:18." Nothing rendered. The lead made 0 masters. The engine's picture check flagged 43 pictures in Red, 35 in Yellow and 18 in Orange as not matching their lines. The three films share 31 pictures; the rule is zero. The lead says 86 of the 96 bad pictures sit in slots it never touched. Run time 2 h 03 min. Voice $0.00.
- **Blocked film pictures:** the lead reports the three unfinished films block 724 pictures from future films. It sent this to the Overlord and changed nothing.
- **Mac load:** 15, 14, 14 (was 9, 7, 5). Agent transcripts in the last 10 minutes: 0. The live agent page did not answer.
- **Unchanged:** spend total, finish check (1 of 23), logged attempts (596 kept, 77 reverted, 52 inconclusive), Rust (46,131 lines in 10 crates), rooms drawn (0), APK files (1).
- **Newest messages:** lead 06:50. Worker 01:56. No new message from Ambi on record.

## What worked and what failed

Judged by whoever is named.

**Worked:**
- Fix round 1 (lead, 06:06): all 8 empty picture slots hold pictures the lead checked against their lines. Not judged by Ambi.
- Stitch in full mode (lead, 06:33 to 06:39): Red 141 shots, Yellow 144, Orange 141, readiness 100, 0 fallback picks. Readiness is the engine's own score.
- Voice cache: all 405 lines reused, $0.00 (lead).
- Attempt 1's three 20½-minute films at -14.2 LUFS, no picture reused across films (501 checked). Judged by the worker's and lead's own checks. No outside viewer has watched one. Waiting in Approvals.
- Refused-ring tile passed both reviewers and the phone-size read (lead, 01:46). Not published.
- Shelf: 15 tiles live (worker, 01:56).

**Failed or open:**
- Launch 4 stopped before render (lead, 06:50). See Changed.
- Yellow picture audit (lead, 06:40): 35 flags. 12 loose web matches, 7 loose metaphors, 6 wrong work by the right artist, 3 wrong era, 3 no overlap, 3 off-register, 1 dark face.
- Red and Orange audit results: not on record beyond the counts above.
- Engine defects 19 to 30 logged. Fixes in PRs 197 to 201 are not verified by a render.
- Five tiles failed the two-reviewer check on cut-out faults. The worker says the tool is fixed. Not verified.
- Half-man, half-woman figure failed a third try. Both readers see a goddess.
- Y-20 "WHO'S IN THERE?": a reviewer found line-drawn genitals at full size (worker, 01:56). Only Ambi can clear it.
- Y-11: rights page for the 1938 photo never read.
- At 01:41 the worker swapped pictures on 19 rows. That moved one red tile (R-06) and six orange cut-outs aside. Not restored.
- Image tool repaints or invents paint in about 4 in 10 cut-outs (TEHUTI, 19:24). Judged, not measured.
- Round 3 (TEHUTI, 20:28): R-14, O-17 and Y-15 failed. None went live.
- Four pilot preview files overwritten at 01:09. Not recovered.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?" Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow, Orange. Fixed 22:09.
- 12 Dec, via lead: local-cutter batch rejected.
- Midnight 12 Dec, via lead: Y-25 and Y-31 rejected.
- Undated, via lead: "no more image generation". Wave 2 ran on Nano Banana from 20:51. No record that Ambi allowed it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none (FACTS). This conflicts with the lead and worker, who report three 20½-minute films waiting in Approvals. Not reconciled.
- Launch 4 gates were never run past the picture audit. No frozen-frame, flash, loudness or black-frame result exists.
- Locked titles (TEHUTI, 16:20): RED "Worst Enemy… Alone"; ORANGE "Size You Up…"; YELLOW "Never Seen Your Own Face".
- Batch 2 films: title-bar credits not rendered. Red and Yellow each end with one frozen second inside the fade to black. Fixing means re-encoding.
- Attempt 2 elapsed 2 h 03 min with no output. Attempt 1 took 8 h 36 min for three films (lead, 06:50).
- Pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker).
- Formula id migration not done.

## Web app and rooms

- On main: PRs 158 to 196 merged. Not re-tested here. PRs 197 to 201 touch the film engine and batch code, not the rooms.
- Juju Lite shelf: 15 tiles live. Harvester enforces a 50% European cap (PR 187).
- PR 196 wires thumbnail concept briefs into Ideas, Make Film, Link Video and Scriptwriter. Claimed by commit; not tested.
- Known gaps (TEHUTI, 17:57): no live catalog route; packaging ignores chosen_slot; Settings says "Open 4-Step Setup"; header says "Formula 1.3".
- Packaging reply puts the film folder inside its video field (TEHUTI, 17:32).
- Whether the live server runs the newest code: not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Emulator run (lead, 24 Nov): 19 checks passed, 3 failed. Paused.
- No Mac app build shipped.
- Version: main VERSION is 1.4.0 (earlier report). PRs 193 to 201 say "Overlord 1.4.1". Which ships is not on record. Some screens show 1.3.x (TEHUTI, 17:57).

## Agents running now

- Live agent page did not answer. Running agents: unknown.
- Mac load 15, 14, 14. Transcripts in the last 10 minutes: 0.
- Lead: launch 4 stopped at 06:50. Its stated next step is to watch Red's film in Approvals. No later report.
- Worker: stopped all thumbnail work at 01:56. No report since.
- Gemini fleet: took the thumbnail thread at 00:56 (worker). Status not on record. Three image-agent processes with a local cutter were running at 01:49.

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged.
- DeepSeek $11.1549 (7,340 ok, 23 failed; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $7.0847 (1,461 ok, 6 failed; last ok 12 Dec 16:39 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Cap: the lead reads the meter as $42.7546 of $45.00. Earlier note: voice cap $41.44 of $45, raised from $40 with no recorded reason (TEHUTI, 16:20).
- Nano Banana: no API key on record; billing unknown; outside the ledger. Wave 2 ran on it.

## Broken, blocked or open

- **Blocked:** the worker's T3 connection lost its sign-in (01:43). The 19-picture cut-out order is built and not sent.
- **Yellow holds lost** in the fleet's newest yellow file: Y-20, Y-11, Y-25, Y-31 (worker, 01:56). Y-26 still pending.
- **Moved aside, not restored:** R-06 and six orange cut-outs.
- **Seals:** none approved (manifest ambi_approved false, TEHUTI, 19:24). Held: Y-05 Magritte (copyright), R-16, R-07 (nudity), R-24 (invented snake), R-29, R-08. Y-12 was live at 19:26 with a quarter of its figure past the scan edge. Status not on record.
- **Engine:** batch crash and defects 19 to 30 logged. The lead's 06:50 stop is unresolved; the Overlord has the 724-picture block question.
- **Main tests:** five fail on clean main (TEHUTI, 14:28). Audit score 94, below 95 (TEHUTI, 15:54).
- **RedSeal quotes:** 5 of 6 do not match the named edition (lead, earlier report).
- **Conflicts:** "no more image generation" against Nano Banana cut-outs; the 12 Dec local-cutter rejection against "whatever tools"; no whole-film runs on disk against three films said to be in Approvals; PR count 60 against PR 201 merged.

## Waiting on Ambi

1. Yes or no on Y-26 "STILL AWAKE" (lead, worker, 00:55).
2. A word on Y-20 "WHO'S IN THERE?" (only Ambi can clear it).
3. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
4. Y-11: open the rights page for the 1938 photo.
5. Reconnect the T3 connection in the lead's chat, then pick t3-code.
6. Give the swarm coordinator the handoff line the worker posted at 01:56.
7. Choose the cutting method. Look at one tile beside an approved one before any batch goes live.
8. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
9. Approve or reject Attempt 1's Red, Yellow and Orange in Approvals. Watch one in full.
10. Google balance and voice cap: no decision on record.
11. Blackout tail: approve a re-encode, or accept the grey tail.
12. Magritte "Lovers" (Y-05): copyright decision for the pack.
13. Formula migration go-ahead, live server restart, and the five failing tests (lead decision).

































































# Sheet of 06:22 EAT, Sun 13 Dec 2026

## Changed since the last sheet

As of 06:22 EAT, Sun 13 Dec 2026. Last sheet: 04:21 EAT, same day.

- **Main:** head 7b282fcf (was f661b3b6). The commit list shows PRs 197 to 200 merged between 04:30 and 05:45 EAT. Their messages claim: a cut-flash scanner hang fixed (197), cut-flash fade ramps calibrated (198), batch code takes the fingerprint ledger and the pinned renderer (199), and a harvest load race closed with wider re-search for empty slots (200). Not tested here. All merged PRs still show checks FAILURE and SKIPPED.
- **PR count:** FACTS still reads 60 merged, 0 open. That does not match the commit list. Not reconciled.
- **Rust:** unchanged, 46,131 lines in 10 crates.
- **Mac load:** 9, 7, 5 (was 3, 3, 2). Agent transcripts in the last 10 minutes: 0. The live agent page did not answer.
- **Batch 2 re-run (lead):** three new films (Red, Yellow, Orange). Launched four times, 04:54 to 06:18 EAT. Launches 1 and 3 stopped. Launch 2 stopped at 05:33 with 8 empty picture slots. Launch 4 started 06:18 and is running. Nothing rendered yet. The lead planned not to overwrite the three films awaiting approval.
- **Voice:** $0.00 spent. All 405 voice lines came from the saved cache (lead, 04:58).
- **Unchanged:** spend total, finish check (1 of 23), whole-film runs on disk (none), logged attempts (596 kept, 77 reverted, 52 inconclusive).
- **Newest messages:** lead 06:18, worker 01:56. No new message from Ambi on record.

## What worked and what failed

**Worked** (judged by whoever is named):
- Voice cache: 135 of 135, 136 of 136 and 134 of 134 lines hit (lead, 04:58).
- All 8 empty picture slots refilled with pictures the lead checked against their lines (lead, 06:06). Not judged by Ambi.
- Dry check: a failed film did not hang the others, and the clock file was written (lead, 04:53). The film step was stubbed.
- Red's cut-out fault traced: the stitch default "check" mode had no folder to read. Full mode is the fix (lead, 06:18). Not yet proven by a render.
- Batch 2 films from before: three 20½-minute films at -14.2 LUFS, no picture reused across films (501 checked). Judged by the worker's own checks. No outside viewer has watched one.
- Refused-ring tile passed both reviewers and the phone-size read (lead, 01:46). Not published.
- Coffin tile Y-26 "STILL AWAKE" passes both checks with its words whole (worker, 00:55). Held for Ambi.
- Wave 2: 60 of 64 cut-outs back (TEHUTI, 23:23). Not reviewed.

**Failed or open:**
- Batch route crash: it passes a setting the film step does not accept (lead, 04:43). Engine defects 19 to 30 are logged in the defects file.
- Re-search pass 1b filled slots with pictures that did not fit their lines (interior photos under a playing-card line). Logged as defects 24 to 27 (lead, 05:58).
- Launch 3 stopped at Yellow: shot ch4_s20 had no usable picture left (lead, 06:08).
- Five tiles failed the two-reviewer check on cut-out faults. The cut-out tool ate thin parts. Worker says fixed in the tool.
- Half-man, half-woman figure failed a third try. Both readers see a goddess.
- Y-20 "WHO'S IN THERE?": a reviewer found line-drawn genitals at full size (worker, 01:56). Only Ambi can clear it.
- Y-11: rights page for the 1938 photo never read.
- At 01:41 the worker swapped pictures on 19 rows. That moved one red tile (R-06) and six orange cut-outs aside. Not restored.
- Image tool repaints or invents paint in about 4 in 10 cut-outs (TEHUTI, 19:24). Judged, not measured.
- Round 3 (TEHUTI, 20:28): R-14, O-17 and Y-15 failed. None went live.
- Batch 3 did not run (worker, 00:51).
- Four pilot preview files were overwritten at 01:09 by a test click. Not recovered.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?" Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow, Orange. Fixed 22:09.
- 12 Dec, via lead: local-cutter batch rejected.
- Midnight 12 Dec, via lead: Y-25 and Y-31 rejected.
- Undated, via lead: "no more image generation". Wave 2 ran on Nano Banana from 20:51. No record that Ambi allowed it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none (FACTS, 06:22).
- Batch 2 re-run gates, as the lead set them: picture audit and cross-film duplicate check before render; after render, frozen-frame, flash, loudness, black-frame brightness and a still per shot checked by eye. No gate result reported yet.
- Usable pictures before launch 3: Orange 867, Red 874, Yellow 904 (lead, 06:07).
- Batch 2 films: title-bar credits not rendered (22:09). Line-fit pass not on record. Red and Yellow each end with one frozen second inside the planned fade to black. Fixing means re-encoding.
- Locked titles (TEHUTI, 16:20): RED "Worst Enemy… Alone"; ORANGE "Size You Up…"; YELLOW "Never Seen Your Own Face".
- Timing: about 8 h 36 min from start to clean films (worker). Lead's re-run: 1 h 36 min elapsed at 06:18, nothing rendered.
- Pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker).
- Formula id migration not done.

## Web app and rooms

- On main: PRs 158 to 196 merged (last sheet). Not re-tested here. PRs 197 to 200 touch the film engine and batch code, not the rooms.
- Juju Lite shelf: 15 tiles live (lead, 01:56). Harvester enforces a 50% European cap (PR 187).
- PR 196 wires thumbnail concept briefs into Ideas, Make Film, Link Video and Scriptwriter. Claimed by commit; not tested.
- Known gaps (TEHUTI, 17:57): no live catalog route; packaging ignores chosen_slot; Settings says "Open 4-Step Setup"; header says "Formula 1.3".
- Packaging reply puts the film folder inside its video field (TEHUTI, 17:32).
- Whether the live server runs the newest code: not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Emulator run (lead, 24 Nov): 19 checks passed, 3 failed. Paused.
- No Mac app build shipped.
- Version: main VERSION is 1.4.0 (earlier report). PRs 193 to 195 say "Overlord 1.4.1". Which one ships is not on record. Some screens still show 1.3.x (TEHUTI, 17:57).

## Agents running now

- Live agent page did not answer. Running agents: unknown.
- Mac load 9, 7, 5. Transcripts in the last 10 minutes: 0.
- Lead: launch 4 running since 06:18. No report after that.
- Worker: stopped all thumbnail work at 01:56.
- Gemini fleet: took the thumbnail thread at 00:56 (worker). Status not on record. Three image-agent processes with a local cutter were running at 01:49.
- Batch 2 workers: finished (00:51).

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged.
- DeepSeek $11.1549 (7,340 ok, 23 failed; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $7.0847 (1,461 ok, 6 failed; last ok 12 Dec 16:39 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Cap: the lead reads the meter as $42.7546 of $45.00. Earlier note: voice cap $41.44 of $45, raised from $40 with no recorded reason (TEHUTI, 16:20).
- Nano Banana: plan route, no API key, billing unknown, outside the ledger. Wave 2 ran on it.

## Broken, blocked or open

- **Blocked:** the worker's T3 connection lost its sign-in (01:43). The 19-picture cut-out order is built and not sent.
- **Yellow holds lost** in the fleet's newest yellow file: Y-20, Y-11, Y-25, Y-31 (worker, 01:56). Y-26 still pending.
- **Moved aside, not restored:** R-06 and six orange cut-outs.
- **Seals:** none approved (manifest ambi_approved false, TEHUTI, 19:24). Held: Y-05 Magritte (copyright), R-16, R-07 (nudity), R-24 (invented snake), R-29, R-08. Y-12 was live at 19:26 with a quarter of its figure past the scan edge. Status not on record.
- **Main tests:** five fail on clean main (TEHUTI, 14:28). Audit score 94, below 95 (TEHUTI, 15:54).
- **RedSeal quotes:** 5 of 6 do not match the named edition (lead, earlier report).
- **Conflicts:** "no more image generation" against Nano Banana cut-outs; the 12 Dec local-cutter rejection against "whatever tools".
- **Engine:** the batch route crash and defects 19 to 30 are logged. Fixes in PRs 199 and 200 are not verified by a render.

## Waiting on Ambi

1. Yes or no on Y-26 "STILL AWAKE" (lead, worker, 00:55).
2. A word on Y-20 "WHO'S IN THERE?" (only Ambi can clear it).
3. Confirm the Y-25 and Y-31 rejections. The fleet's older review still says pass.
4. Y-11: open the rights page for the 1938 photo.
5. Reconnect T3: type /mcp in the lead's chat, then pick t3-code.
6. Give the swarm coordinator the handoff line the worker posted at 01:56.
7. Choose the cutting method. Look at one tile beside an approved one before any batch goes live.
8. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
9. Approve or reject Red, Yellow and Orange in Juju Lite. Watch one in full.
10. Google balance and voice cap: no decision on record.
11. Blackout tail: approve a re-encode, or accept the grey tail.
12. Magritte "Lovers" (Y-05): copyright decision for the pack.
13. Formula migration go-ahead, live server restart, and the five failing tests (lead decision).


































































# Sheet of 04:21 EAT, Sun 13 Dec 2026

## Changed since the last sheet

As of 04:21 EAT, Sun 13 Dec 2026. Last sheet: 02:19 EAT, same day.

- **Main:** PRs 192 to 196 merged between 02:52 and 04:14 EAT. Total merged 60, open 0, closed 0. Head f661b3b6, was e02b8fb6. Not tested here. All merged PRs still show checks FAILURE and SKIPPED. Cause not on record.
- **PR 196:** the commit message says it closed four critic blockers (cross-seal privacy, stale disk brief, C2 slot fidelity, fail-loud validation). Claimed by the commit; not tested here.
- **Rust:** 46,131 lines in 10 crates (was 46,031).
- **Mac load:** 3, 3, 2 (was 3, 4, 7). Agent transcripts in the last 10 minutes: 0.
- **Unchanged:** spend ($42.7546, 14,659 calls), finish check (1 of 23), whole-film runs on disk (none), logged attempts (596 kept, 77 reverted, 52 inconclusive), live agent page (did not answer).
- **No newer lead message** than 01:56, and no newer worker message than 00:51.

## What worked and what failed

**Worked** (judged by whoever is named):
- Batch 2 films: three 20½-minute films at -14.2 LUFS, no picture reused across films (501 checked). Judged by the worker's own checks. No outside viewer has watched one.
- Round 7: the refused-ring tile passed both reviewers and the phone-size read (lead, 01:46). Not published.
- Cold read: 7 of 9 recut non-European tiles read at phone size (lead, 00:55).
- Coffin tile Y-26 "STILL AWAKE" passes both checks with its words whole (lead, 00:55). Held for Ambi.
- Wave 2: 60 of 64 cut-outs back (TEHUTI, 23:23). Not reviewed.

**Failed or open:**
- Five tiles failed the two-reviewer check on cut-out faults. The cut-out tool ate thin parts. Lead says fixed in the tool.
- The half-man, half-woman figure failed a third try. Both readers see a goddess.
- Y-20 "WHO'S IN THERE?": a reviewer found an explicit fault at full size. Only Ambi can clear it (lead, 01:56).
- Y-11: the rights page for its 1938 photo was never read.
- At 01:41 the lead swapped pictures on 19 rows. That moved one red tile (R-06) and six orange cut-outs aside. Not moved back.
- The image tool repaints or invents paint in about 4 in 10 cut-outs (TEHUTI, 19:24). Judged, not measured.
- Round 3 (TEHUTI, 20:28): R-14, O-17 and Y-15 failed. None went live.
- Batch 3 did not run. Label, caption and background faults sit in main code (worker, 00:51).
- Four pilot preview files were overwritten at 01:09 by a test click. Not recovered.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line "What kind of slop is that?" Dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow, Orange. Fixed 22:09.
- 12 Dec: local-cutter batch rejected (per lead). Lead also reports a 00:56 message as "whatever tools"; text not on record.
- Midnight: Y-25 and Y-31 rejected (per lead).
- Undated, via lead: "no more image generation". Wave 2 ran on Nano Banana from 20:51. No record that Ambi allowed it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Batch 2 is registered in Juju Lite, waiting for Ambi's approval. Title-bar credits not rendered (last on record 22:09). Line-fit pass not on record.
- Red and Yellow each end with one frozen second inside the planned fade to black. Fixing means re-encoding.
- Timing: about 8 h 36 min from start to clean films (worker).
- Locked titles (TEHUTI, 16:20): RED "Worst Enemy… Alone"; ORANGE "Size You Up…"; YELLOW "Never Seen Your Own Face".
- Pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker).
- Formula id migration not done.
- PR 194 (03:25 EAT) adds a 3-film batch runner and a cut-flash scanner. Claimed by commit; not tested.

## Web app and rooms

- On main: PRs 158 to 196 merged. Not re-tested here.
- Juju Lite shelf: 15 live tiles (lead, 01:56). Harvester enforces a 50% European cap (PR 187).
- PR 196 wires thumbnail concept briefs into Ideas, Make Film, Link Video and Scriptwriter. Claimed by commit; not tested.
- Known gaps (TEHUTI, 17:57): no live catalog route; packaging ignores chosen_slot; Settings says "Open 4-Step Setup"; header says "Formula 1.3".
- Packaging reply puts the film folder inside its video field (TEHUTI, 17:32).
- Chat seal regex forces RedSeal on any channel (MUNGURA, 10:24).
- YouTube feed returned 503 three times (MUNGURA, 10:50).
- Whether the live server runs the newest code is not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Emulator run (lead, 24 Nov): 19 checks passed, 3 failed. Paused.
- No Mac app build shipped.
- Version: main VERSION is 1.4.0 (earlier report). PRs 193 to 195 commit messages say "Overlord 1.4.1". Which one ships is not on record. Some screens still show 1.3.x (TEHUTI, 17:57).
- Main tree dirty (MUNGURA, 12:18).

## Agents running now

- Live agent page did not answer. Running agents: unknown.
- Transcripts in the last 10 minutes: 0. Mac load 3, 3, 2.
- Lead: stopped all thumbnail work at 01:56. Fleet status not on record. Three image-agent processes with a local cutter were running at 01:49.
- Wave 2 (TEHUTI, 23:23): Red 23 of 23, Orange 20 of 21, Yellow 17 of 20. Not reviewed. Nothing published.
- Batch 2 workers: last message 00:51. Finished.

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged.
- DeepSeek $11.1549 (7,340 ok, 23 failed; last ok 11 Dec 23:50 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 09 Dec 10:35 EAT). Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld $7.0847 (1,461 ok, 6 failed; last ok 12 Dec 16:39 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.1365 (9 failed). Lead-test $0.00 (3 failed).
- Voice cap $41.44 of $45. Raised from $40 with no recorded reason (TEHUTI, 16:20).
- Nano Banana: plan route, no API key, billing unknown, outside the ledger. Wave 2 ran on it.

## Broken, blocked or open

- **Blocked:** the lead's T3 connection lost its sign-in (01:43). No newer report. The 19-picture cut-out order is built and not sent.
- **Yellow holds lost** in the fleet's newest yellow file: Y-20, Y-11, Y-25, Y-31 (lead, 01:56). Y-26 still pending.
- **Moved aside, not restored:** R-06 and six orange cut-outs.
- **Seals:** none approved (manifest ambi_approved false, TEHUTI, 19:24). Held: Y-05 Magritte (copyright), R-16, R-07 (nudity), R-24 (invented snake), R-29, R-08. Y-12 was live at 19:26 with a quarter of its figure painted past the scan's edge; status not on record.
- **Five main tests fail** on clean main (TEHUTI, 14:28). Audit score 94, below 95 (TEHUTI, 15:54).
- **Formula:** masters 131, 133, 142 have no step rows or approvals (MUNGURA, 10:24). Red and Orange fail the direct_v2 gate on a leftover Dossier card (TEHUTI, 11:36). Not on record as fixed.
- **RedSeal quotes:** 5 of 6 do not match the named edition (lead, earlier report).
- **Conflicts:** "no more image generation" against Nano Banana cut-outs; the 12 Dec local-cutter rejection against "whatever tools".

## Waiting on Ambi

1. Yes or no on Y-26 "STILL AWAKE" (lead, 00:55).
2. A word on Y-20 "WHO'S IN THERE?" (only Ambi can clear it).
3. Confirm the Y-25 and Y-31 rejections; the fleet's older review still says pass.
4. Y-11: open the rights page for the 1938 photo.
5. Reconnect T3: type /mcp in the lead's chat, pick t3-code.
6. Give the swarm coordinator the handoff line the lead posted at 01:56.
7. Choose the cutting method. Look at one tile beside an approved one before any batch goes live.
8. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
9. Approve or reject Red, Yellow and Orange in Juju Lite. Watch one in full.
10. Google balance and voice cap ($41.44 of $45): no decision on record.
11. Blackout tail: approve a re-encode, or accept the grey tail.
12. Magritte "Lovers" (Y-05): copyright decision for the pack.
13. Formula migration go-ahead, live server restart, and the five failing tests (lead decision).



































































# Sheet of 02:19 EAT, Sun 13 Dec 2026

## Changed since the last sheet

As of 02:19 EAT, Sun 13 Dec 2026. Last sheet: 00:18 EAT, same day.

- **Main:** 60 merged, 0 open, 0 closed. The count did not change, but the PR list now names #187 to #191 as merged (00:39 to 01:57 EAT). Head is e02b8fb6, was d0651801. Not tested here. All merged PRs still show checks FAILURE and SKIPPED. Cause not on record.
- **Spend:** unchanged. 14,659 calls, $42.7546.
- **Mac load** now 3, 4, 7 (was 25, 40, 31). Agent transcripts in the last 10 minutes: 0 (was 17). Logged attempts unchanged: 596 kept, 77 reverted, 52 inconclusive.
- **Rust:** 46,031 lines in 10 crates (was 45,945).
- **Whole-film runs on disk:** none now (was 4 DONE, 4 FAILED, 24 HOLD). Cause not on record.
- **Corrected: live Seal count.** The lead reports 13 live at 00:55, then 15 at 01:00. At 01:56 the lead reports 15, last written 00:59. The 30 and 21 counts no longer stand.
- **Corrected: Orange fixes.** The last sheet had two open. The worker reports both done: the Hall of Mirrors picture replaced, and the Memling portrait head-cropped. Re-stitched and rendered (00:45 to 00:51).
- **Batch 2 films:** Red, Yellow and Orange re-rendered and registered at 00:45. Waiting for Ambi's approval.
- **Lead (01:43):** the T3 connection lost its sign-in. The image-worker launch was refused, and the retry was refused too.
- **Lead (01:56):** stopped all thumbnail work. Two agents had written into one folder for about 45 minutes, because the lead did not see Ambi's 00:56 message handing the thread to the Gemini fleet (lead's words).

## What worked and what failed

**Worked** (judged by whoever is named):
- Batch 2 films: each 20½ minutes, -14.2 LUFS, no picture used in more than one film (501 checked). Judged by the worker's own checks. No outside viewer has watched one. Voice cost $1.32 for all three.
- Round 7: the refused-ring tile passed both reviewers and the phone-size read (lead, 01:46). Not published.
- Cold read: 7 of 9 recut non-European tiles read at phone size (lead, 00:55). The cat tile: both readers said "this is about me".
- The coffin tile Y-26 "STILL AWAKE" passes both checks with its words whole (lead, 00:55). Held for Ambi.
- Publish tool now has a mix cap and a cold-read rule (lead, 00:09). Result not on record.

**Failed or open:**
- Five tiles failed the two-reviewer check on cut-out faults (lead, 00:55). Cause: the cut-out tool ate thin parts. Lead says fixed in the tool.
- The half-man, half-woman figure failed a third try (both readers see a goddess). The demon in the monk's robe is murky at phone size.
- Y-20 "WHO'S IN THERE?": a reviewer found an explicit fault at full size. Held. Only Ambi can clear it (lead, 01:56).
- Y-25 and Y-31: Ambi rejected both at midnight. The older review still says pass, so nothing stops them (lead).
- Y-11 "almost him.": the rights page for its 1938 photo was never read (lead).
- At 01:41 the lead swapped pictures on 19 rows. That moved one finished red tile (R-06) and six orange cut-outs aside. Not moved back.
- The image tool repaints or invents paint in about 4 in 10 cut-outs (TEHUTI, 19:24). Judged, not measured.
- Batch 3 did not run. The label, caption and background faults sit in main code (worker, 00:51).

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line: "What kind of slop is that?" Dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow, Orange. Fixed 22:09.
- 12 Dec: local-cutter batch rejected (per lead). The lead also reports Ambi's 00:56 message as "whatever tools". The text is not on record.
- Undated, via lead: "no more image generation". Wave 2 ran on Nano Banana from 20:51. No record that Ambi allowed it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Batch 2 is registered. Still open: title-bar credits not rendered (last on record 22:09). Line-fit pass not on record.
- Red and Yellow each end with one frozen second inside the planned fade to black. Same as Day 1. Fixing means re-encoding.
- Timing: 8 h 36 min from start to clean films, about Day 1's 8 hours (worker). The first finish at 4 h 07 min still had errors.
- Batch 2 titles locked (TEHUTI, 16:20): RED "Worst Enemy… Alone", ORANGE "Size You Up…", YELLOW "Never Seen Your Own Face".
- Pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker).
- Formula id migration not done.

## Web app and rooms

- On main: PRs 158 to 191 merged. Not re-tested here.
- Juju Lite shelf: 15 live tiles (lead, 01:56). Harvester enforces a 50% European cap (PR 187).
- Known gaps (TEHUTI, 17:57): no live catalog route; packaging ignores chosen_slot; Settings says "Open 4-Step Setup"; header says "Formula 1.3".
- The long-dash file-name fault is fixed on main (PR 186). Pack files now use plain hyphens.
- Whether the live server runs the newest code is not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Emulator run (lead, 24 Nov): 19 checks passed, 3 failed. Paused.
- Cross-city link: three devices paired live (11 Dec 19:22).
- No Mac app build shipped.
- Version: main VERSION 1.4.0. Some screens still show 1.3.x (TEHUTI, 17:57).
- Main tree dirty per MUNGURA (12:18).

## Agents running now

- The live agent page did not answer. Running agents: unknown.
- Transcripts in the last 10 minutes: 0. Mac load 3, 4, 7.
- Lead: stopped all thumbnail work at 01:56. Fleet status not on record. Three image-agent processes with a local cutter were running at 01:49.
- Wave 2 (TEHUTI, 23:23): 60 of 64 cut-outs back. Red 23 of 23, Orange 20 of 21, Yellow 17 of 20 at that time. Not reviewed. Nothing published.
- Batch 2 workers: last message 00:51. Finished.

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged.
- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov 18:45.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35. Balance −CA$4.67, read 09 Dec, not re-read.
- Inworld: $7.0847, 1,461 ok, 6 failed. Last ok 12 Dec 16:39.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov 11:24.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap $41.44 of $45. Raised from $40 with no recorded reason (TEHUTI, 16:20).
- Nano Banana: plan route, no API key, billing unknown. Outside the ledger. Wave 2 ran on it from 20:51.

## Broken, blocked or open

- **Blocked:** the lead's T3 connection lost sign-in (01:43). The 19-picture cut-out order is built and not sent.
- **Yellow holds lost** in the fleet's newest yellow file: Y-20, Y-11, Y-25, Y-31 (lead, 01:56). Y-26 still pending.
- **Restored work:** R-06 and six orange cut-outs moved aside at 01:41. Not restored.
- **Seals:** no Seal has an approved flag. Manifest says ambi_approved false (TEHUTI, 19:24). Held: Y-05 Magritte (copyright), R-16, R-07 (nudity), R-24 (invented snake), R-29, R-08. Y-12 was live at 19:26 with about a quarter of its figure painted past the scan's edge. Status after the reset not on record.
- **Five main tests fail** on clean main 8011d75d (TEHUTI, 14:28). Audit score 94, below 95 (TEHUTI, 15:54).
- **Formula:** masters 131, 133, 142 have 0 step rows and 0 approvals (MUNGURA, 10:24). Red and Orange masters fail the direct_v2 gate on a leftover Dossier card (TEHUTI, 11:36). Neither is on record as fixed.
- **Other faults on record, none on record as fixed:** chat seal regex forces RedSeal on any channel (MUNGURA, 10:24); packaging reply carries the film folder inside its video field (TEHUTI, 17:32); RedSeal quotes: 5 of 6 do not match the named edition (lead, per last sheet); YouTube feed returned 503 three times (MUNGURA, 10:50).
- **Lost files:** four pilot preview files overwritten at 01:09 by a test click; bench video overwritten 15:08 on 11 Dec. Neither recovered.
- **Conflicts:** "no more image generation" against the Nano Banana cut-outs; "Why Talking Too Much Quietly Ruins Your Life" (last sheet) against the locked Red title "Worst Enemy… Alone" (TEHUTI, 16:20); a 12 Dec local-cutter rejection against "whatever tools" (00:56, via lead).

## Waiting on Ambi

1. Yes or no on Y-26 "STILL AWAKE" (lead, 00:55).
2. A word on Y-20 "WHO'S IN THERE?" (only Ambi can clear it).
3. Reconnect the T3 connection: type /mcp in the lead's chat, pick t3-code.
4. Give the swarm coordinator the handoff line the lead named (01:56).
5. Choose the cutting method: the fleet uses a local cutter. Look at one tile beside an approved one before any batch goes live.
6. Decide whether Nano Banana wave 2 may be used, given "no more image generation".
7. Approve or reject Red, Yellow and Orange in Juju Lite. Watch one in full. No outside viewer has.
8. Google balance and voice cap ($41.44 of $45): no decision on record.
9. Blackout tail: approve a re-encode, or accept the grey tail.
10. Magritte "Lovers" (Y-05): copyright decision for the published pack.
11. Formula migration go-ahead; restart the live server if the newest code is needed; five failing tests (lead decision).




































































# Sheet of 00:18 EAT, Sun 13 Dec 2026

## Changed since the last sheet

As of 00:18 EAT, Sun 13 Dec 2026. Last sheet: 22:17 EAT, Sat 12 Dec.

- **Main unchanged:** 60 merged PRs, 0 open, 0 closed. Head d0651801. Not tested here. All merged PRs still show checks FAILURE and SKIPPED. Cause not on record.
- **Spend unchanged:** 14,659 calls, $42.7546.
- **Mac load** now 25, 40, 31 (was 4, 8, 16). Agent transcripts written in the last 10 minutes: 17 (was 3). Logged attempts: 596 kept, 77 reverted, 52 inconclusive.
- **Corrected: live Seal count.** The last sheet said 21 live. The lead reports 31 (23:59) and then 30 (00:03), against 78 wanted. Two rows were pulled: "look again." and "ALREADY CHOSEN". The lead then pulled "STILL AWAKE", which Ambi sent.
- **Corrected: first 21 Seal tiles.** The lead reports (00:04) that most fail a second look, because the image editor redrew faces. The round-2 pass from 19:24 no longer stands.
- **Lead (00:03):** the lead counts old European paintings in the pack: Yellow 26 of 29, Orange 25 of 30, Red mixed. The lead says the ideas were lazy and not tested.
- **Lead (00:07 to 00:09):** a cold read started. Fresh readers see only phone-size tiles, no titles, and say what video they expect. A mix cap and the cold-read rule were added to the publish tool. Being tested. Results not on record.
- **Lead (00:18):** ten workers are hunting new pictures outside European painting for 36 weak rows.
- **Seals wave 2 (TEHUTI, 23:23):** 60 of 64 cut-outs back and laid into tiles. Red 23 of 23 saved (4 weak). Orange and Yellow had 3 and 3 missing at that time. Nothing published. Not reviewed.
- **Batch 2 Orange (workers, 00:09 and 00:10):** two fixes remain. The Memling portrait at ch2_s13 is cut at the chest; a head-and-shoulders crop is to be made. A fourth Hall of Mirrors picture at ch3_s01 is to move. Both wait for the current re-stitch.

## What worked and what failed

**Worked:**
- Scan-pixel fix: real paint comes through on three test tiles (lead, 00:06). Judged by the lead only. Not run on the full set.
- Batch 2 films: Red, Yellow and Orange registered at Final QC with thumbnails, title and description (TEHUTI, 21:21). Red re-rendered and re-registered (TEHUTI, 22:09).
- Cross-film audit: 0 duplicate pictures (TEHUTI, 22:09).

**Failed or open:**
- Most of the first 21 Seal tiles fail a second look (lead, 00:04). Cause: the editor redrew faces.
- Y-15, R-14 and O-17 failed fresh review at 20:28 (TEHUTI). Not reported fixed.
- Image tool repaints or invents paint in about 4 of 10 cut-outs (worker, 19:26; TEHUTI, 19:24).
- Five tests fail on clean main 8011d75d (TEHUTI, 14:28). Audit score 94, below 95 (TEHUTI, 15:54).
- Chat seal regex forces RedSeal on any channel (MUNGURA, 10:24). Not on record as fixed.
- Formula masters 131, 133, 142: 0 step rows, 0 approvals (MUNGURA, 10:24). Not on record as fixed.
- Red and Orange Formula masters fail the direct_v2 gate on a leftover Dossier card (TEHUTI, 11:36). Not on record as fixed.
- Packaging reply carries the film folder inside its video field (TEHUTI, 17:32). Not on record as fixed.
- YouTube public feed returned 503 three times (MUNGURA, 10:50).

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line: "What kind of slop is that?" Dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI (22:09): pictures did not match the spoken line in Red, Yellow and Orange.
- 12 Dec, via lead (00:03): two rows pulled after Ambi's catch. The exact message is not on record. The lead says the white-museum lean is right.
- Undated, via lead: "Understood: no more image generation". Wave 2 ran on Nano Banana from 20:51. No record that Ambi allowed it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25. DONE: strip-japan, 60 s, 0.008751 US.
- Batch 2 (Red, Yellow, Orange): registered at Final QC. Orange still has two fixes open (00:09). Line-fit pass started 22:11 (lead). Not measured. Title-bar credits not rendered. Rule: plain ASCII, 2 to 3 words, no "of" (lead, 22:01).
- Batch 2 titles locked (TEHUTI, 16:20): RED "Worst Enemy… Alone", ORANGE "Size You Up…", YELLOW "Never Seen Your Own Face".
- Pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker, 01:08).
- Formula id migration not done (worker, 23:01 on 11 Dec).

## Web app and rooms

- On main: PRs 158 to 186. Merged, not re-tested here.
- Juju Lite 1.4.0 lanes are pushed, not merged: V140 live models, craft cards, packaging fold-in, UI closer, backend closer, guide and test pins (TEHUTI, 15:49 to 17:57).
- Known gaps: no live catalog route; packaging ignores chosen_slot; Settings says "Open 4-Step Setup" and the header says "Formula 1.3" (TEHUTI, 17:57).
- Seals in the app: the lead reports 30 live (00:03). Most of the first 21 fail a second look (00:04).
- Whether the live server runs the newest merged code is not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Android emulator (lead, 24 Nov): 19 checks passed, 3 failed, then paused.
- Cross-city link: three devices paired live (11 Dec 19:22).
- No Mac app build shipped.
- Version: main VERSION 1.4.0 (commit 9122d00a). Some screens still show 1.3.x (TEHUTI, 17:57).
- Main tree dirty per MUNGURA (12:18).

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- 17 transcripts written in the last 10 minutes. This does not name the agents.
- Last messages: lead 00:18 (ten picture workers); workers 00:10 (Orange fixes); TEHUTI 23:23 (wave 2 layout running).

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged since 20:14.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $7.0847, 1,461 ok, 6 failed. Last ok 12 Dec 16:39.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap: $41.44 of $45. Cap raised from $40 to $45 with no recorded reason (TEHUTI, 16:20).
- Nano Banana: plan route, no API key, billing unknown. Not in the ledger. Wave 2 ran on it from 20:51, so its spend is outside the $42.7546 total.

## Broken, blocked or open

- Four pilot preview files overwritten at 01:09 by a test click. Not recovered.
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Five main tests fail; audit score 94.
- No approved flag on any Seal. Manifest still says ambi_approved false (TEHUTI, 19:24).
- Seals: most of the first 21 fail a second look (lead, 00:04). Wave 2 is cut but not reviewed or published. Y-12 is live with about a quarter of its figure painted past the scan's edge (lead, 19:26). Held: Y-05 Magritte (copyright), R-16, R-07 (nudity), R-24 (invented snake), R-29, R-08.
- Seal file names: long dash broke the media route (400). Now a plain hyphen (TEHUTI, 19:24).
- Batch 2: Orange fixes, stitch, still checks and line-fit pass still open. Title-bar credits not rendered.
- Conflict: "no more image generation" against the Nano Banana cut-outs (above).
- RedSeal quotes: 5 of 6 do not match the named book edition (lead, per last sheet).
- Blackout tails: encoder rounds the last second up. Fixing means re-encoding.
- Title generator ignores the idea it is given. Craft check module missing from this checkout (lead, per last sheet).

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go.
2. Post the Red film, title "Why Talking Too Much Quietly Ruins Your Life", thumbnail STAY QUIET.
3. Confirm the OrangeSeal and YellowSeal channel links.
4. Decide whether wave 2 (Nano Banana, run from 20:51) may be used, given "no more image generation".
5. Decide whether the Magritte "Lovers" tile goes into the published pack.
6. Decide Pinterest picture rights for the pizza thumbnails.
7. Blackout tail: approve a re-encode, or accept the grey tail.
8. Watch one batch 2 film in full. No outside viewer has.
9. Google balance and voice cap ($41.44 of $45): no decision on record.
10. Formula migration: go-ahead to move run folders and change database ids.
11. Restart the live server, if the newest code is needed.
12. Five failing main tests: move SKILL detail to references, or raise the threshold (lead decision).
13. Y-12: pull from the live pack, or keep (lead asks, 19:26).





































































# Sheet of 22:17 EAT, Sat 12 Dec 2026

## Changed since the last sheet

As of 22:17 EAT, Sat 12 Dec 2026. Last sheet: 20:14 EAT, same day.

- **Main has 60 merged PRs, 0 open, 0 closed.** Unchanged. Newest merges: PR 185 (15:21 UTC) and PR 186 (16:29 UTC). All merged PRs show checks FAILURE and SKIPPED. Cause not on record. PR 177 still has no title.
- **Main head is d0651801** (merge of PR 186). Not tested here.
- **Mac load** 4, 8, 16 at 22:17. It was 38, 30, 23 at 20:14.
- **Agent transcripts written in the last 10 minutes:** 3 at 22:17. The live agent page did not answer, so running agents are unknown.
- **Paid spend:** 14,659 calls, $42.7546. Unchanged since 20:14.
- **Batch 2 films (TEHUTI, 21:21 and 22:09; lead 22:11):** Red, Yellow and Orange were built and registered in Juju Lite at Final QC. The 22:09 entry says Red was re-rendered and re-registered. Orange and Yellow window swaps and re-renders were still pending at 22:09. The lead says all window swaps are in and every film is at readiness 100 (22:11). Line-fit agents were started at 22:11 for the three films. Corrected: the 20:14 sheet said batch 3 was waiting on the bars; no batch 3 entry is on record.
- **Seals 1.3.8 wave (worker, 20:52):** three workers started at 20:51 to cut 64 pictures (Red 23, Orange 21, Yellow 20). No worker has reported back on record. The 20:14 sheet said 21 tiles live; the last record is still 21 live (TEHUTI, 19:24; worker 20:52).

## What worked and what failed

**Worked** (judge named):
- Batch 2 films built with 1080p renders and registered at Final QC with thumbnails, title and description (TEHUTI, 21:21). Each plays from the app. Judged by TEHUTI.
- Red master rebuilt (1234.86 s, 1080p30, verify passed) and re-registered (TEHUTI, 22:09). Red's ch5_s12 and ch6_s10 read readiness 100, 0 defects.
- Cross-film audit (batch_audit.json): 0 duplicate pictures across the three films (TEHUTI, 22:09).
- Nine title flags checked at full size; confirmed as real works with no watermarks (TEHUTI, 22:09).
- Red first measure: -14.2 LUFS, all 6 black breaths at luma 0 (TEHUTI, 21:21). This was the first render; the Red re-render result is not on record.
- Paint-restore on Y-15 and O-17 (worker, 19:21). Speckle fixed (worker, 19:31; TEHUTI, 20:28).
- Seals 1.3.8 round-2 review (TEHUTI, 19:24): 21 tiles pass against their source scan.
- Juju Lite 1.4.0 closer backend (TEHUTI, 17:32): 367 tests pass over 14 files; law lint 8/8; zero paid calls. Not merged.

**Failed or open:**
- Lead: first swaps used a chapter-wide label, which caused Ambi's catch. Corrected at 22:06 by the lead: the cause was the chapter-wide label, not only the picture. Corrected at 22:22? No: credits must be plain ASCII, 2–3 words, no "of" (lead, 22:01).
- Y-15 "STRANGER", R-14 "SPAT OUT" and O-17 "then wait." failed fresh review at 20:28 (TEHUTI). The 19:31 worker report said O-17 is dropped. Not reported fixed.
- Red and orange Formula masters fail the direct_v2 gate on a leftover Dossier card (TEHUTI, 11:36). Not on record as fixed.
- Five tests fail on clean main 8011d75d (TEHUTI, 14:28). Not reported fixed. The audit score 94 is below 95 (TEHUTI, 15:54).
- Image tool repaints or invents paint in about 4 of 10 cut-outs (worker, 19:26; TEHUTI, 19:24).
- Chat seal regex forces RedSeal on any channel (MUNGURA, 10:24). Not on record as fixed.
- Formula masters 131, 133, 142: 0 step rows, 0 approvals (MUNGURA, 10:24). Not on record as fixed.
- Packaging reply carries the film folder inside its video field (TEHUTI, 17:32). Not on record as fixed.
- YouTube public feed returned 503 three times (MUNGURA, 10:50).

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line: "What kind of slop is that?" Dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI (22:09): Ambi caught pictures that did not match the spoken line in Red, Yellow and Orange. The lead named the chapter-wide label as the cause (22:06).
- Undated, via lead: "Understood: no more image generation". The worker's cut-outs use Nano Banana. No record that Ambi allowed it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. Unchanged.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Unchanged. Newest HOLD: ottoman12f, 25 Nov 11:25. DONE: strip-japan, 60 s, 0.008751 US.
- Batch 2 films (TEHUTI 21:21 and 22:09; lead 22:11): Red, Yellow and Orange registered at Final QC with thumbnails, title and description. Red re-rendered and re-registered. Yellow and Orange window swaps finished per the lead (22:11): every film at readiness 100. Line-fit pass for each film started at 22:11 (lead). Not measured yet.
- Title-bar credits: drafted, not rendered (TEHUTI, 22:09). Lead rule: plain ASCII, 2–3 words, no "of" (22:01).
- Batch 2 titles locked (TEHUTI 16:20): RED "Worst Enemy… Alone", ORANGE "Size You Up…", YELLOW "Never Seen Your Own Face". Scripts 3,291 to 3,350 words, 140 to 143 shots. Voice done 20:35 to 20:47.
- Pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker, 01:08).
- Formula id migration not done (worker, 23:01 on 11 Dec).

## Web app and rooms

- On main: PRs 158 to 186. Merged, not re-tested here.
- Juju Lite 1.4.0 lanes on branches, not merged: V140 live models (a9a06719, TEHUTI 15:49), craft cards (9e15cdda, 15:54), video pick and Thumbnail Designer folded into Packaging (69b6672b, 16:15), UI closer (859b6b67, 17:07), backend closer (ee446530, 17:32), guide and test pins (3ef1cffb, 17:57). All "pushed, no PR" (TEHUTI).
- Known gaps in those lanes: no live catalog route; packaging route ignores chosen_slot (covers trade places as bytes); resolve_active_llm still swaps DeepSeek ids (TEHUTI 15:49); Settings button still says "Open 4-Step Setup" and header says "Formula 1.3" (TEHUTI 17:57). Not stated fixed.
- Packaging route, not reconciled: PR 175 says it is on main; TEHUTI (14:28) says it lives on an unpushed branch. Route status after PR 185 not on record.
- Demo comments hidden in Approvals. Live rows stay until someone runs `--clean-demo-comments`.
- Whether the live server runs the newest merged code is not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Android emulator (lead, 24 Nov): 19 checks passed, 3 failed, then paused.
- Cross-city link: three devices paired live (11 Dec 19:22).
- No Mac app build shipped.
- Version: main VERSION 1.4.0 per commit 9122d00a and PR 183. Some screens still show 1.3.x (TEHUTI, 17:57).
- Main tree dirty per MUNGURA (12:18).

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Transcripts in the last 10 minutes: 3 at 22:17. This does not name the agents.
- Last messages: lead 22:11 (line-fit agents starting for Red, Yellow, Orange). Worker 20:52 (three cut-out workers started at 20:51; no report back). TEHUTI 22:09 (window swaps and Orange re-render still running at last check).

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged since 20:14.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $7.0847, 1,461 ok, 6 failed. Last ok 12 Dec 16:39. Batch 2 voice used $1.32 of the $2.00 batch cap (TEHUTI 16:59).
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap: $41.44 of $45. The cap file was raised from $40 to $45 with no recorded reason (TEHUTI 16:20).
- Nano Banana: plan route, no API key, billing unknown. Not in the ledger. Quota 429 until about 20:50 (TEHUTI 18:56, 19:24). Whether the quota reopened is not on record.

## Broken, blocked or open

- Four pilot preview files overwritten at 01:09 by a test click. Not recovered.
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Five main tests fail on clean main 8011d75d. Audit score 94 below 95.
- No approved flag on any Seal on disk; manifest still says ambi_approved false (TEHUTI, 19:24).
- Seals 1.3.8: 21 live. Y-12 live with about a quarter of its figure painted past the scan's edge (lead 19:26). Y-05 Magritte held (copyright). Other held rows: R-16, R-07 (nudity), R-24 (invented snake), R-29, R-08.
- Seals file names: long dash broke the media route (400). Now plain hyphen (TEHUTI 19:24).
- Batch 2: Yellow and Orange window swaps, re-renders, stitch, still checks and line-fit pass still to finish (lead 22:11; TEHUTI 22:09). Title-bar credits not rendered.
- Worker: "no more image generation" conflicts with the Nano Banana cut-outs (above).
- Worker: Magritte "Lovers" is held out of the published pack. Yellow tiles also use works still in copyright.
- RedSeal quotes: 5 of 6 do not match the named book edition (lead, 00:21).
- Blackout tails: encoder rounds the last second up. Fixing means re-encoding.
- Title generator ignores the idea it is given. Craft check module missing from this checkout (lead, 00:21).

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go.
2. Post the Red Seal film, title "Why Talking Too Much Quietly Ruins Your Life", thumbnail STAY QUIET (lead asked at 15:51 and 15:55).
3. Confirm the OrangeSeal and YellowSeal channel links.
4. Decide whether the 64-picture second cut-out wave continues, given your "no more image generation". The wave was launched at 20:51 (worker 20:52).
5. Decide whether the Magritte "Lovers" tile goes into the published pack.
6. Decide Pinterest picture rights for the pizza thumbnails.
7. Blackout tail: approve a re-encode, or accept the grey tail.
8. Watch one batch 2 film in full. No outside viewer has.
9. Google balance: no top-up or spend decision on record. Voice cap $41.44 of $45.
10. Formula migration: go-ahead to move run folders and change database ids.
11. Restart the live server, if the newest code is needed.
12. Five failing main tests: move SKILL detail to references, or raise the threshold (lead decision).
13. Y-12 pull from the live pack, or keep (lead asks, 19:26).






































































# Sheet of 20:14 EAT, Sat 12 Dec 2026

## Changed since the last sheet

As of 20:14 EAT, Sat 12 Dec 2026. Last sheet: 18:11 EAT, same day.

- **Main has 60 merged PRs, 0 open, 0 closed.** Unchanged. The newest merges are PRs 185 (15:21 UTC) and 186 (16:29 UTC). Every merged PR shows checks FAILURE and SKIPPED. Cause not on record. PR 177 still has no title in the list.
- **Main head is d0651801** (merge of PR 186, 19:29 EAT). Commit c8f9f9b3 says seals 1.3.8 em-dash SVG headers and a registered_fg fix. Commit 3f01bebf says juju-lite 1.4.0 distinct upload-pack slots and Formula 1.4 pill. Not tested here.
- **Mac load** 38, 30, 23 at 20:14. It was 9, 8, 7 at 18:11.
- **Agent transcripts written in the last 10 minutes:** 0 at 20:14.
- **Paid spend:** 14,659 calls, $42.7546. Unchanged since 18:11. No new paid ledger rows on record.
- **Batch 2 films (lead, worker, 19:57):** Red is rendered, measured and registered at Final QC. Orange and Yellow are in 1080p render. The worker says batch 3 starts only if every bar passes and the meter keeps at least $1.60 headroom.
- **Seals 1.3.8 tiles (lead, TEHUTI, 19:26):** 21 tiles live in Juju Lite (red 6, orange 7, yellow 8). Second cut-out wave of 64 waits for the Nano Banana quota, which the lead expects to reopen around 20:45 to 20:50.
- **Corrected at 19:31 (lead):** three tiles fixed without the image tool were all failed by fresh reviewers. None went live. The lead says the live count is still 21.

## What worked and what failed

**Worked** (judge named):
- Red batch 2 film rendered and measured (worker, 19:57): loudness -14.2 LUFS, all 6 black breaths at luma 0. One flat second at the end, left as is. Registered at Final QC.
- Orange passed the frame check after its last fixes (worker, 19:55). One junk cut-out, a coffee-cup logo, was replaced by La Tour's own picture.
- Yellow passed the frame check (worker, 19:56), including the Parmigianino hand crop.
- Paint-restore on two failed rows, Y-15 and O-17 (lead, 19:21). Real canvas back, no seams. Later the lead fixed gritty put-back paint (19:31).
- Seals 1.3.8 round-2 review (TEHUTI, 19:24): 21 tiles pass against their source scan. Four dropped for named faults.
- Live Seals list (TEHUTI, 19:24): 21 rows and 42 of 42 picture links return 200. The Seals screen itself was not opened in a browser.

**Failed or open:**
- Batch 2 harvests: the picture cache returned pictures other slots already used. Patched by TEHUTI at 18:04 for one film. Not stated as fixed for all.
- Five tests fail on clean main 8011d75d (TEHUTI, 14:28): bench_master 30 s limit, and four P5 size and word checks. Not reported fixed.
- Audit score 94, below the bar of 95 (TEHUTI, 15:54). Still red as last reported.
- Image tool repaints or invents paint in about 4 of 10 cut-outs (lead, 19:26; TEHUTI, 19:24: about 40%). New prompts forbid it. Not measured beyond reviewers.
- Y-15 "STRANGER" and R-14 "SPAT OUT" and O-17 "then wait." failed fresh review at 19:31. O-17 is dropped; Y-15 and R-14 are on the next re-cut or review list.
- Worker: Red's last second is flat, inside the planned closing black.
- Chat seal regex forces RedSeal on any channel (MUNGURA, 10:24). Not on record as fixed.
- Formula masters 131, 133, 142: 0 step rows, 0 approvals (MUNGURA, 10:24). Not on record as fixed.
- Red and orange Formula masters fail the direct_v2 gate on a leftover Dossier card (TEHUTI, 11:36). Not on record as fixed.
- YouTube public feed returned 503 three times (MUNGURA, 10:50).
- Blackout tails and closing black: see Broken section.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line: "What kind of slop is that?" Dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation". The worker's cut-outs use Nano Banana. No record that Ambi allowed it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. Unchanged.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Unchanged. Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. DONE: strip-japan, 60 s, 0.008751 US.
- Batch 2 (worker 19:57; lead 19:18): Red is rendered, measured and registered at Final QC with 3 thumbnails, title and description. Orange and Yellow in 1080p render, two renders at once (the limit). No stitch of Orange or Yellow yet. Not measured yet.
- Batch 2 titles locked (TEHUTI 16:20): RED "Worst Enemy… Alone", ORANGE "Size You Up…", YELLOW "Never Seen Your Own Face". Scripts 3,291 to 3,350 words, 140 to 143 shots, gate craft 100. Voice done 20:35 to 20:47 (Inworld, per TEHUTI 16:59).
- Earlier pizza masters (lead, 00:21, 12 Dec): motion check, RedSeal pass; OrangeSeal and YellowSeal one flag each. No outside viewer has watched a full master.
- Pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker, 01:08).
- Formula id migration not done (worker, 23:01 on 11 Dec).

## Web app and rooms

- On main: PRs 158 to 186. Merged, not re-tested here.
- PR 185 (main 3f01bebf): distinct C1/C2/C3 upload-pack slots, clean markdown SEO tags, Formula 1.4 pill. PR 186 (c8f9f9b3): em-dash SVG headers, registered_fg fix. Not tested here.
- **Packaging route, not reconciled:** PR 175 says it is on main. TEHUTI (14:28) says it was added in unpushed b11b0ec3. TEHUTI (17:07) says the route ignores chosen_slot, so covers trade places as bytes. The status of this after PR 185 is not on record.
- Bend and refresh contracts: fixed on b11b0ec3, not on main.
- Model routes: live model route built per 17:32. resolve_active_llm still swaps DeepSeek ids (15:49). Neon setting sends an id not on the live list. Not stated fixed.
- Tour: 7 stops. Settings button still says "Open 4-Step Setup" (the card has 2 steps). Settings header says "Formula 1.3" (TEHUTI, 17:57). Not stated fixed.
- Demo comments hidden in Approvals. Live rows stay until someone runs `--clean-demo-comments`.
- Still open: Ideas Seal title list empty on a worktree copy only; YouTube link mocked; Settings Account theme wrote the shared profile (02:14).
- Whether the live server runs the newest merged code is not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Android emulator (lead, 24 Nov): 19 checks passed, 3 failed, then paused.
- Phone List edit path proven in a scratch walk at 390 wide (TEHUTI, 13:57).
- Cross-city link: three devices paired live (11 Dec 19:22). A quick link changes on restart.
- No Mac app build shipped.
- Version: main VERSION 1.4.0 per commit 9122d00a and PR 183. Some screens still show 1.3.x (TEHUTI, 17:57).
- Main tree dirty per MUNGURA (12:18): style-sampling SKILL.md, runs/decision.tsv, runs/meter/cap.json, runs/meter/ledger.jsonl.

## Agents running now

- The live agent page did not answer at 20:14. Running agents are unknown.
- Last messages: worker 19:57 (Orange and Yellow renders running). Lead 19:31 (wave of 64 waiting for quota, starts around 20:45). TEHUTI 19:24 (second cut-out wave prepared, waits for quota reset).
- Transcripts in the last 10 minutes: 0. This does not prove nothing runs.

## Money spent on services

Total $42.7546 over 14,659 calls. Unchanged since 18:11.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $7.0847, 1,461 ok, 6 failed. Last ok 12 Dec 16:39. Batch 2 voice used $1.32 of the $2.00 batch cap (TEHUTI 16:59).
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap: $41.44 of $45. The cap file was raised from $40 to $45 with no recorded reason (TEHUTI 16:20).
- Nano Banana: plan route, no API key, billing unknown. Not in the ledger, so its spend is not counted. Quota 429 until about 20:50 (TEHUTI 18:56, 19:24).
- Worker's batch 3 rule: starts only if the meter leaves at least $1.60 headroom (worker 19:57).

## Broken, blocked or open

- Four pilot preview files overwritten at 01:09 by a test click. Not recovered.
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Five main tests fail (above). Audit score 94 below 95.
- Packaging route conflict (above). Packaging reply carries the film folder inside its video field (TEHUTI, 17:32).
- No approved flag on any Seal on disk, so all read False (TEHUTI, 17:32). Manifest still says ambi_approved false (TEHUTI, 19:24).
- Seals 1.3.8: 21 live. Y-12 live with about a quarter of its figure painted past the scan's edge (lead 19:26). Y-05 Magritte held (copyright). Other held rows: R-16, R-07 (nudity), R-24 (invented snake), R-29, R-08.
- Seals file names: long dash broke the media route (400). Now plain hyphen (TEHUTI 19:24). Route fix for old names not on record.
- Batch 2: Red's last second flat. Yellow and Orange renders running. Stitch, still checks, renders and Orange fact checks not done.
- Worker: "no more image generation" conflicts with the Nano Banana cut-outs (above).
- Worker: Magritte "Lovers" is held out of the published pack. Yellow tiles also use works still in copyright.
- RedSeal quotes: 5 of 6 do not match the named book edition (lead, 00:21).
- Blackout tails: encoder rounds the last second up. Fixing means re-encoding.
- Pinterest picture rights proven only for one painting.
- Title generator ignores the idea it is given. Craft check module missing from this checkout (lead, 00:21).

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go. The lead notes its scripts were hand-written by an agent.
2. Post the Red Seal film, title "Why Talking Too Much Quietly Ruins Your Life", thumbnail STAY QUIET (lead asked at 15:51 and 15:55).
3. Confirm the OrangeSeal and YellowSeal channel links.
4. Decide whether the 64-picture second cut-out wave continues, given your "no more image generation" (lead 19:26 asks for the go-ahead; quota reopens about 20:50).
5. Decide whether the Magritte "Lovers" tile goes into the published pack.
6. Decide Pinterest picture rights for the pizza thumbnails.
7. Yellow parade: keep or replace the repeated figure.
8. Blackout tail: approve a re-encode, or accept the grey tail.
9. Watch one pizza master in full. No outside viewer has.
10. Google balance: no top-up or spend decision on record. Voice cap $41.44 of $45.
11. Formula migration: go-ahead to move run folders and change database ids.
12. Restart the live server, if the newest code is needed.
13. Break-even formula (month cost per day): Ambi decides, per MUNGURA.
14. Five failing main tests: move SKILL detail to references, or raise the threshold (lead decision).
15. Y-12 pull from the live pack, or keep (lead asks, 19:26).







































































# Sheet of 18:11 EAT, Sat 12 Dec 2026

## Changed since the last sheet

As of 18:11 EAT, Sat 12 Dec 2026. Last sheet: 16:10 EAT, same day.

- **Main has 60 merged PRs, 0 open, 0 closed.** The count now matches the PR list. PRs 177 to 184 merged since 16:10. Every merged PR shows checks FAILURE and SKIPPED. Cause not on record. PR 177 has no title in the list.
- **V140 branches are now on main** as PRs 179 to 184: live model list, layered prompts, pick-a-video packaging, launch UI, launch backend, tour and tips. Commit 9122d00a says VERSION 1.4.0 on main.
- **Not on main:** commit b11b0ec3 (FD5 glue: packaging route, thumbnail cache busting, bend and refresh). It is local and not pushed.
- **New: batch 2 film benchmark.** Three films (RedSeal, OrangeSeal, YellowSeal) are in Juju's chapter swarm. Scripts passed the gate. Voice is done. At 18:04 the lead reports Red in the chapter pods, with Yellow and Orange still rerunning harvests. Nothing is stitched or rendered.
- **New: thumbnail rebuild by worker.** 12 test cut-outs done. 78 more running across nine workers at 18:07. 11 of 90 cut at 18:02.
- **Mac load** 9, 8, 7 at 18:11. It was 10, 7, 8 at 16:10.
- **Agent transcripts written in the last 10 minutes:** 0 at 18:11. It was 3 at 16:10.
- **Unchanged:** finish check (1 of 23), film run counts.

## What worked and what failed

**Worked** (judge named):
- Live OpenRouter and DeepSeek model list (TEHUTI, 15:49): 378 chat models read in 0.55 s. 65 tests, 3 planted faults caught. Merged as PR 179. The DeepSeek list was tested with a mock only.
- Layered prompts (TEHUTI, 15:54): supervisor bundle 3329 B against a 3330 cap, down from 5893. Merged as PR 180.
- Launch backend (TEHUTI, 17:32): 367 tests pass over 14 files. Polish bench 97.5. Zero paid calls. Merged as PR 183.
- Welcome tour (TEHUTI, 17:57): 7 of 7 stops in view at 1440 and 390 wide on a private copy, 0 px overflow. Merged as PR 184.
- Five old test pins: commit a82a33e5 (17:42) says they now match the new behaviour.

**Failed or open:**
- Five tests fail on clean main 8011d75d (TEHUTI, 14:28): bench_master 30 s limit, and four P5 size and word checks. Not reported fixed.
- Audit score 94, below the bar of 95 (TEHUTI, 15:54). Still red on main as last reported.
- Lead's thumbnail batch of three was rejected at 15:50. The worker is now rebuilding the whole set.
- Worker (18:07): test tiles held after code placement. Worker's own judgement: 7 of 10 at Ambi's approved level. "you lost." and THERE'S MORE need a new cut. The Creation of Adam tile shows nudity. All go to a fix round.
- Batch 2 harvests: the picture cache kept returning pictures other slots already used. Patch tool fixed one slot (lead, 18:04).
- Chat seal regex forces RedSeal on any channel (MUNGURA, 10:24). Not on record as fixed.
- Formula masters 131, 133, 142: 0 step rows, 0 approvals (MUNGURA, 10:24). Not on record as fixed.
- Red and orange Formula masters fail the direct_v2 gate on a leftover Dossier card (TEHUTI, 11:36). Not on record as fixed.
- YouTube public feed returned 503 three times (MUNGURA, 10:50).

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line: "What kind of slop is that?" Dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation". The worker's 90 cut-outs use Nano Banana. No record that Ambi allowed it.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. DONE: strip-japan, 60 s, 0.008751 US.
- Batch 2 (lead 16:19; TEHUTI 16:59 and 18:04): title packs locked as RED "Worst Enemy… Alone", ORANGE "Size You Up…", YELLOW "Never Seen Your Own Face". Scripts 3,291 to 3,350 words, 140 to 143 shots, gate craft 100. Voice done: Red 20:35, Yellow 20:44, Orange 20:47. Cold harvest took 62 to 72 minutes per film. Red is in pods. No stitch, render, or still check yet.
- Earlier pizza masters (lead, 00:21, 12 Dec): RedSeal, OrangeSeal, YellowSeal. Motion check: RedSeal pass; OrangeSeal and YellowSeal one flag each. No outside viewer has watched a full master.
- Known flaws (lead): blackout tails not pure black; slight overlaps; chapter headers drift; YellowSeal parade shows one figure twice.
- Pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker, 01:08).
- Formula id migration not done (worker, 23:01 on 11 Dec).

## Web app and rooms

- On main: PRs 158 to 184. Numbers board, Edit box, breakouts, Colab pill, and the 1-tap cover switch are merged. Not re-tested here.
- **Packaging route, not reconciled:** PR 175 says it is on main. TEHUTI (14:28) says it was added in unpushed b11b0ec3. TEHUTI (17:07) says the route ignores chosen_slot, so covers trade places as bytes.
- Bend and refresh contracts: fixed on b11b0ec3, not on main.
- Model routes: TEHUTI (17:07) said agent PATCH refuses non-catalog models and the catalog ignores include_legacy. Not stated fixed. Live model route built per 17:32. resolve_active_llm still swaps DeepSeek ids (15:49). Neon setting sends an id not on the live list.
- Tour: 7 stops. Settings button still says "Open 4-Step Setup" (the card has 2 steps). Settings header says "Formula 1.3" (TEHUTI, 17:57). Users who finished the old tour see the new one only through Replay Welcome Tour.
- Demo comments hidden in Approvals. Live rows stay until someone runs `--clean-demo-comments`.
- Still open: Ideas Seal title list empty on a worktree copy only; YouTube link mocked; Settings Account theme wrote the shared profile (02:14).
- Whether the live server runs the newest merged code is not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Android emulator (lead, 24 Nov): 19 checks passed, 3 failed, then paused.
- Phone List edit path proven in a scratch walk at 390 wide (TEHUTI, 13:57): the row menu's "Edit title & thumbnail" opens the sheet.
- Cross-city link: three devices paired live (11 Dec 19:22). A quick link changes on restart.
- No Mac app build shipped.
- Version: main VERSION 1.4.0 per commit 9122d00a and PR 183. Some screens still show 1.3.x (TEHUTI, 17:57).
- Main tree dirty per MUNGURA (12:18): style-sampling SKILL.md, runs/decision.tsv, runs/meter/cap.json, runs/meter/ledger.jsonl.

## Agents running now

- The live agent page did not answer at 18:11. Running agents are unknown.
- Last messages: lead 18:04 (Red re-locking voice before pods; Yellow 148 of 159; Orange 121 of 157). Worker 18:07 (78 cut-outs running). TEHUTI 18:04 (Red in pods).
- Transcripts in the last 10 minutes: 0. This does not prove nothing runs.

## Money spent on services

Total $42.7546 over 14,659 calls. It was $41.4358 over 14,250 at 16:10.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $7.0847, 1,461 ok, 6 failed. Last ok 12 Dec 16:39. Up $1.32 from batch 2 voice (lead: $2.00 batch limit).
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap: $41.44 of $45 on the last sheet. The cap file was raised from $40 to $45 with no recorded reason (lead, 16:12).
- Nano Banana: plan route, no API key, billing unknown. Not in the ledger, so its spend is not counted.

## Broken, blocked or open

- Four pilot preview files overwritten at 01:09 by a test click. Not recovered.
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Five main tests fail (above). Audit score 94 below 95.
- Packaging route conflict (above). Packaging reply carries the film folder inside its video field (TEHUTI, 17:32).
- No approved flag on any Seal on disk, so all read False (TEHUTI, 17:32).
- Plate-echo rule relaxed for digit plates: a threshold change for the lead to decide (17:32). A saved medium effort is re-tiered once.
- Craft cards: no live caller passes them yet (15:54). Live model picker built against routes not yet walked in a browser (17:07).
- FD5 glue b11b0ec3: unpushed; zero failures not proven.
- Batch 2: Yellow and Orange harvests still rerunning. Pods, stitch, still checks, renders, and Orange fact checks not done.
- Worker: "no more image generation" conflicts with the Nano Banana cut-outs (above).
- Worker: Magritte "Lovers" is held out of the published pack. Yellow tiles also use works still in copyright.
- RedSeal quotes: 5 of 6 do not match the named book edition (lead, 00:21).
- Blackout tails: encoder rounds the last second up. Fixing means re-encoding.
- Pinterest picture rights proven only for one painting.
- Title generator ignores the idea it is given. Craft check module missing from this checkout (lead, 00:21).

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go. The lead notes its scripts were hand-written by an agent.
2. Post the Red Seal film, title "Why Talking Too Much Quietly Ruins Your Life", thumbnail STAY QUIET (lead asked at 15:51 and 15:55).
3. Confirm the OrangeSeal and YellowSeal channel links.
4. Decide whether the 90 cut-outs continue, given your "no more image generation".
5. Decide whether the Magritte "Lovers" tile goes into the published pack.
6. Decide Pinterest picture rights for the pizza thumbnails.
7. Yellow parade: keep or replace the repeated figure.
8. Blackout tail: approve a re-encode, or accept the grey tail.
9. Watch one pizza master in full. No outside viewer has.
10. Google balance: no top-up or spend decision on record. Voice cap $41.44 of $45.
11. Formula migration: go-ahead to move run folders and change database ids.
12. Restart the live server, if the newest code is needed.
13. Break-even formula (month cost per day): Ambi decides, per MUNGURA.
14. FD5 glue b11b0ec3: push and PR decision not on record.
15. Five failing main tests: move SKILL detail to references, or raise the threshold (lead decision).








































































# Sheet of 16:10 EAT, Sat 12 Dec 2026

## Changed since the last sheet

As of 16:10 EAT, Sat 12 Dec 2026. Last sheet: 14:09 EAT, same day.

- **Main has 3 more merges since the last sheet: PRs 176, and the 14:09 merges 172 to 175 were already on the last sheet.** PR 176 (feat seals-1.3.6, smart placement and BiRefNet layer separation) merged at 11:16 UTC (14:16 EAT). Its checks show FAILURE. The PR list and FACTS say 60 merged, 0 open, so the count is not reconciled with the PR list.
- **New branch, not on main:** feat/jlr-140-live-openrouter-and-universal-models, head a9a06719, pushed (TEHUTI, 15:49). Adds live OpenRouter and DeepSeek model list. No picker or server route yet.
- **New branch, not on main:** feat/jlr-140-poteto-linear-jstack-layered-prompts, head 9e15cdda, pushed (TEHUTI, 15:54). Stage-scoped craft cards. No live caller passes them yet.
- **Mac load** 10, 7, 8 at 16:10. It was 3, 4, 4 at 14:09.
- **Agent transcripts written in the last 10 minutes:** 3 at 16:10. The live agent page did not answer.
- **Unchanged:** finish check (1 of 23), spend totals, film run counts.

## What worked and what failed

**Worked** (judge named):
- Live model list (TEHUTI, 15:49, claude-fable-5-2 lane): real OpenRouter list read, 378 chat models in 0.55 s. 65 tests pass, 3 planted faults caught, law lint 8 of 8. Not on main.
- Layered prompts (TEHUTI, 15:54): supervisor bundle now 3329 B against a 3330 cap, down from 5893. 36 tests pass, 3 planted faults caught. Not on main.
- Packaging route and thumbnail cache busting (TEHUTI, 14:28, committed locally as b11b0ec3, pushed later per FACTS? not on record): a scratch server showed save 200 and new thumbnail link after re-upload. Full suite zero-failure not proven.

**Failed or not met:**
- Five tests fail on clean main 8011d75d (TEHUTI, 14:28): bench_master 30 s limit, and four P5 size and word checks after PR 171.
- Supervisor prompt on main was 5893 B against a 3330 cap (TEHUTI, 15:54). Fixed on branch only.
- Audit score 94, below bar 95 (TEHUTI, 15:54). Still red on main.
- Chat seal regex forces RedSeal on any channel (MUNGURA, 10:24). Not on record as fixed.
- Formula masters 131, 133, 142: 0 step rows, 0 approvals (MUNGURA, 10:24). Not on record as fixed.
- Red and orange Formula masters fail the direct_v2 gate on a leftover Dossier card (TEHUTI, 11:36). Not on record as fixed.
- YouTube public feed returned 503 three times (MUNGURA, 10:50).
- Lead (15:38 to 15:55): the 1.3.5 thumbnail batch was rejected. The new batch of three tiles (STOP IT, WEIGHED, SELF-TRAP) was rejected by the lead. Lead says the cause was a local cutter with automatic word placement. Lead reports the fix is Nano Banana cutting with hand-picked layout. Nano Banana test running, no result yet (lead, 15:47). This is a lead report, not checked here.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line: "What kind of slop is that?" Dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. DONE: strip-japan, 60 s, 0.008751 US.
- Lead (15:38 to 15:55): three launch films are attached with thumbnails and titles in Juju Lite. Red film: "Why Talking Too Much Quietly Ruins Your Life", pick STAY QUIET. Orange and yellow films have thumbnails too. Lead reports these are on the film in Juju Lite. Not checked here.
- Pizza masters (lead, 00:21, 12 Dec): RedSeal, OrangeSeal, YellowSeal. Motion check: RedSeal pass; OrangeSeal and YellowSeal one flag each. No outside viewer has watched a full master.
- Known flaws (lead): blackout tails not pure black; slight overlaps; chapter headers drift; YellowSeal parade shows William James twice.
- Pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker, 01:08).
- Formula id migration not done (worker, 23:01 on 11 Dec).

## Web app and rooms

- On main: PRs 158 to 176. PR 172 to 175 merged at 11:09 UTC (14:09 EAT). PR 176 merged 11:16 UTC (14:16 EAT).
- Numbers board: 7, 28 and 90-day windows; break-even line is month cost per day (FC5, merged). Per-film ROI never fills: per-film revenue is not measured server-side (TEHUTI, 12:48). Server builder wiring per PR 169; not re-tested.
- Edit box (FD4, merged PR 175): title, thumbnail and date from List, Board, Calendar and Steps. Packaging route and seals reload: route on main per PR 175 description; not re-tested here.
- Breakouts (FD2, merged PR 173): bend and refresh routes built on branch (TEHUTI, 14:28). Not re-tested on main.
- Colab pill and standalone check (FD3, FD1, merged PRs 174 and 172): reported built; not re-tested here.
- Still open: Ideas Seal title list empty on a worktree copy only; YouTube link not tried on the real site (mocked); Settings Account theme wrote the shared profile (02:14).
- Live server: whether it runs the newest merged code is not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Android emulator (lead, 24 Nov): 19 checks passed, 3 failed, then paused.
- Cross-city link: three devices paired live (11 Dec 19:22). A quick link changes on restart. None is named on record.
- No Mac app build shipped. PR 39's claim is not verified.
- Version: VERSION file said 1.3.6. PR 175 and FD lanes say 1.3.7 or 1.3.8. New branch lanes say 1.4.0. Not reconciled.
- Main tree dirty per MUNGURA (12:18): juju-motion/skills/style-sampling/SKILL.md, runs/decision.tsv, runs/meter/cap.json, runs/meter/ledger.jsonl.

## Agents running now

- The live agent page did not answer at 16:10. Running agents are unknown. This is not proof that nothing runs.
- Transcripts written in the last 10 minutes: 3.
- Mac load at 16:10: 10, 7, 8.
- Last messages on record: lead 15:55; TEHUTI 15:54 (V140 layered prompts), 15:49 (V140 live models); TEHUTI 14:28 (FD5 glue, committed, unpushed).

## Money spent on services

Total $41.4358 over 14,250 calls. Unchanged since 14:09 and FACTS at 16:10.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap: $41.44 of $45.
- Nano Banana test (lead, 15:47): plan route, no API key, billing unknown. Not in the ledger.

## Broken, blocked or open

- Four pilot preview files overwritten at 01:09 by a test click. Not recovered.
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Five tests fail on main 8011d75d: bench_master timeout; four P5 size and word checks. Lead decision needed on SKILL detail (TEHUTI, 14:28).
- Numbers: `/api/numbers` wiring and sw.js precache not confirmed. Per-film ROI never fills. Server sends series fields the client does not read.
- Break-even formula: judged by MUNGURA; Ambi decides.
- Demo comments: live rows stay until someone runs `--clean-demo-comments`.
- Live server routes: not re-checked against main at 16:10.
- Version mismatch across backend, screens and new branches.
- RedSeal quotes: 5 of 6 do not match the named book edition (lead, 00:21). Not fixed.
- Blackout tails: encoder rounds the last second up. Fixing means re-encoding.
- Pinterest picture rights proven only for the Gérôme painting.
- Title generator ignores the idea it is given. Craft check module missing from this checkout (lead, 00:21).
- Lead: thumbnail batch rejected at 15:50. Nano Banana cut test pending. Fix path not proven.
- Craft cards and live model picker not yet called by any live path (TEHUTI, 15:49, 15:54).
- PR 176 checks show FAILURE on the PR list. Cause not on record.

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go. The lead notes its scripts were hand-written by an agent, not made by Juju.
2. Post the Red Seal film with title "Why Talking Too Much Quietly Ruins Your Life" and thumbnail STAY QUIET. Lead asked for this at 15:51 and 15:55.
3. Confirm the OrangeSeal and YellowSeal channel links.
4. Decide Pinterest picture rights for the Pizza thumbnails.
5. Yellow parade: keep or replace the second William James figure.
6. Blackout tail: approve a re-encode job, or accept the grey tail.
7. Watch one Pizza master in full. No outside viewer has.
8. Google balance: no top-up or spend decision on record. Voice cap $41.44 of $45.
9. Formula migration: go-ahead to move run folders and change database ids.
10. Restart the live server, if the newest code is needed.
11. Break-even formula (month cost per day): Ambi decides, per MUNGURA.
12. Branches V140 live models and layered prompts: whether they go to main. No decision on record.
13. Branch FD5 glue (b11b0ec3): push and PR decision not on record.
14. Five failing main tests: move SKILL detail to references, or raise the threshold. Lead decision on record as needed.









































































# Sheet of 14:09 EAT, Sat 12 Dec 2026

## Changed since the last sheet

As of 14:09 EAT, Sat 12 Dec 2026. Last sheet: 12:07 EAT, same day.

- **Main has 10 more merges.** PRs 165 to 172 are merged (the lead's merge at 12:07 to 12:08 for 165 to 168; 169 to 172 after that, per the PR list). The PR list shows 172 merged at 11:09 UTC. The day log does not match these times. Not reconciled.
- **Count not reconciled.** FACTS still read 60 merged, 0 open. The PR list shows more. The mismatch is not explained.
- **Branches pushed, no PR, not merged (per day log):** FD1 (14:08, head 0e005818), FD2 (13:42), FD3 (13:34), FD4 (13:50, corrected 13:57). FC6 gauntlet (13:56) reports 9 flaws fixed. Whether any of these reached main is not on record beyond PR 172.
- **Numbers board (FC2, FC5):** merged in PR 168 and 170. The 12:48 correction says per-film ROI never fills. Server does not yet call the payload builder (FC4B wired it per PR 169; not re-tested).
- **Break-even line:** the old line was wrong on main. FC5 (MUNGURA read, TEHUTI fix) changed it to month cost per day. Judged by MUNGURA; Ambi decides the formula.
- **Mac load** 3, 4, 4 at 14:09. It was 14, 8, 5 at 12:07.
- **Unchanged:** finish check (1 of 23), spend, film run counts, Pizza masters.

## What worked and what failed

**Worked** (judge named):
- FC5 (TEHUTI, 12:43, corrected 12:48): 66 passed across 5 test files; law lint 8 of 8; 9 planted faults caught.
- FC2 (TEHUTI, 12:06): 780 passed, 7 skipped; live probe on scratch copy 87 of 91 (4 misses are the shell health ping outside Numbers).
- FD4 (TEHUTI, 13:57): phone List edit path clicked on a scratch copy at 390x844; 0 page errors. Wider suites 212 passed, 1 skipped. Measured.
- FD2 (TEHUTI, 13:42): scratch walks at 1440x900 and 390x844, 0 CSP errors; 21 tests pass.
- FD1 (TEHUTI, 14:08): on a copy of live DB, the old code showed 23 items needing attention; new code shows 0 broken. Standalone check 40 ms cold, 3 ms warm. 382 passed in wide run.
- FD3 (TEHUTI, 13:34): branch only; no test result on record in the entry.

**Failed or not met:**
- Formula masters 131, 133 and 142 (MUNGURA, 10:24): 0 step rows, 0 approvals. Scenes and Formula writer use different manifest names.
- Chat seal hint: a regex matches "a lot" and forces RedSeal and abv_v9 on any channel (MUNGURA, measured, 10:24).
- Clear Test Videos dismisses approvals across all users (MUNGURA).
- Red and orange Formula masters fail the direct_v2 gate on a leftover Dossier card (TEHUTI, 11:36).
- P5 scriptwriter bundle is 4520 against a 4112 cap. Same on main (TEHUTI).
- Pre-existing failures on main: 4 tests (p4 seat-line, 3 in fish_drama3_colab), per FD1 at 4f7ffb05. The p4 test also fails at 4f7ffb05 because of a ".py" in bot spec thumbnails_titles from PR 171 (TEHUTI, 13:42).
- 75 of 131 RedSeal timeline tiles are named placeholders (TEHUTI, FC3).
- YouTube public feed returned 503 three times (MUNGURA, 10:50).
- Not re-tested from earlier: Computer Files, Video Steps Scenes and Vault 500s; skill discovery 400 (FD1 later changes skip a malformed SKILL.md, not re-tested); about 90 Ideas SVG links 403.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line: "What kind of slop is that?" Dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. DONE: strip-japan, 60 s, 0.008751 US.
- FC4A (TEHUTI, 11:36, merged in PR 167 per PR list): one entry point runs swarm, Seal Desk render, QC, then steps and one pending video approval. A dry run costs $0. FinishedMasterError answers 400, not 409, until FC4B reads the status code (MUNGURA 12:18; FC4B wired per PR 169, not re-tested).
- Pizza masters (lead, 00:21, 12 Dec): RedSeal, OrangeSeal, YellowSeal. 1080p30, H.264, AAC 48 kHz, −14.2 LUFS, real abv_v9 voice, timed to words. Motion check: RedSeal pass; OrangeSeal and YellowSeal one flag each, called boundary effects by the lead.
- Pizza packs (lead, 00:21): 9 thumbnails, 3 strips, 3 upload packs. All 15 stored picture links return 200 (Measured). Air gap passes all 9 thumbnails (Measured). The lead said RedSeal was ready for the Library of Tehuti "tonight". No upload on record.
- Known flaws (lead): blackout tails not pure black; slight overlaps in three shots; chapter headers drift off the top edge; YellowSeal parade shows William James twice.
- No outside viewer has watched a full master.
- Pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker, 01:08).
- Formula id migration not done (worker, 23:01 on 11 Dec).

## Web app and rooms

- On main (PR list): 158 to 172. PR 172 (merged 11:09 UTC) adds calm curtain fix, outlier bending, weekly refresh, zero-paste Colab auto-register and live Seals reload.
- Numbers board: 7, 28 and 90-day windows; break-even line is month cost per day (FC5); profit calendar, monthly rollup, first-day ranking list. Per-film ROI never fills: per-film revenue is not measured server-side (TEHUTI, 12:48).
- Numbers still needs: sw.js precache and version bump (TEHUTI, 12:06). Server builder wiring per PR 169; not re-tested.
- Edit box (FD4): title, thumbnail and date from List, Board, Calendar and Steps. Saves title and date only if the server route is missing; it says so. Route `POST /api/videos/{id}/packaging` and `/api/seals/reload` are not on main as of 13:50 (TEHUTI). Glue for the lead in runs/juju-lite/fd4_walk_20261212/glue_server.py. A CLI-attached thumbnail shows stale in an open app until reload.
- Breakouts (FD2): real thumbnails; "Bend for <channel>" falls back to own concepts while `/api/ideas/bend-outlier` and `/api/ideas/refresh-outliers` do not exist on main. Assumed response shapes, not confirmed.
- Colab pill and standalone check (FD3, FD1): pushed; no buttons for bend, refresh or reload yet (FD1, 14:08).
- Live server answers 200 (lead, 01:26, earlier). Whether it runs the newest merged code is not on record.
- Still open from earlier: Ideas Seal title list empty on a worktree copy only; YouTube link not tried on the real site (mocked); Still-QA toggle not wired; Settings Account theme wrote the shared profile (02:14).
- Autopilot tick: FC3 said it still ran the old step pipeline; FC4B reports real Autopilot wired (PR 169), not re-tested.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Android emulator (lead, 24 Nov): 19 checks passed, 3 failed, then paused.
- Cross-city link: three devices paired live (11 Dec 19:22). A quick link changes on restart. A named link keeps its address once set. None is set on record.
- No Mac app build shipped. PR 39's claim is not verified.
- Version: the VERSION file says 1.3.6. PR titles and FD1 say 1.3.7 (PR 169 includes a 1.3.7 bump). Backend and law lint reported 1.2.6 (worker, 04:26). No later version check on record.
- Main tree is dirty per MUNGURA (12:18): juju-motion/skills/style-sampling/SKILL.md, runs/decision.tsv, runs/meter/cap.json, runs/meter/ledger.jsonl.

## Agents running now

- The live agent page did not answer at 14:09. Running agents are unknown. This is not proof that nothing runs.
- Transcripts written in the last 10 minutes: 0.
- Mac load at 14:09: 3, 4, 4.
- Last messages on record: TEHUTI 14:08 (FD1), 13:57 (FD4), 13:56 (FC6), MUNGURA 12:25. 

## Money spent on services

Total $41.4358 over 14,250 calls. Unchanged since 10:05 and FACTS at 14:09.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap: $41.44 of $45.
- Meter (MUNGURA, 10:24): $41.44 all time; 3.5% tied to a film, 0% to a channel. Ledger and meter may double count. Not probed.

## Broken, blocked or open

- Four pilot preview files overwritten at 01:09 by a test click. Not recovered.
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Missing server routes: `POST /api/videos/{id}/packaging`, `/api/seals/reload`, `/api/ideas/bend-outlier`, `/api/ideas/refresh-outliers`. Not on main as of the day log.
- Numbers: `/api/numbers` wiring and sw.js precache not confirmed. Per-film ROI never fills. Server sends series fields the client does not read.
- Break-even formula: judged by MUNGURA; Ambi decides.
- Demo comments: live rows stay until someone runs `--clean-demo-comments`.
- P2 guard: test_mobile_remote_css_untouched_by_this_lane fails any branch that edits the mobile remote stylesheet. PR 161 merged. Lead's decision not on record.
- Pytest: no full-main result on record. FD1 and FD4 wide runs are branch figures.
- Version mismatch: backend and law lint 1.2.6; some screens 1.3.6.
- RedSeal quotes: 5 of 6 do not match the named book edition (lead, 00:21). Not fixed.
- Blackout tails: encoder rounds the last second up. Fixing it means re-encoding.
- Pinterest picture rights proven only for the Gérôme painting.
- Title generator ignores the idea it is given. Craft check module missing from this checkout (lead, 00:21).
- Autopilot and Formula migration: status not re-tested after PR 169.
- Chat seal regex forces RedSeal on any channel (MUNGURA, measured, 10:24). Not on record as fixed.
- Numbers: needs one real YouTube Studio export as importer fixture; spend ledger vs meter not checked.

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go. The lead notes its scripts were hand-written by an agent, not made by Juju.
2. Look at the 3 title options in the app. Sign-in needed; the lead did not see them.
3. Confirm the OrangeSeal and YellowSeal channel links.
4. Decide Pinterest picture rights for the Pizza thumbnails.
5. Yellow parade: keep or replace the second William James figure.
6. Blackout tail: approve a re-encode job, or accept the grey tail.
7. Watch one Pizza master in full. No outside viewer has.
8. Google balance: no top-up or spend decision on record. Voice cap $41.44 of $45.
9. Formula migration: go-ahead to move run folders and change database ids.
10. Restart the live server, if the newest code is needed.
11. Break-even formula (month cost per day): Ambi decides, per MUNGURA.
12. Ambi's 09:50 polish ask: P1 to P5 built and merged. No reply on record.
13. One real YouTube Studio export for the Numbers importer.
14. Whether FD1 to FD4 branches go to main: PR decisions not on record.










































































# Sheet of 12:07 EAT, Sat 12 Dec 2026

## Changed since the last sheet

As of 12:07 EAT, Sat 12 Dec 2026. Last sheet: 10:05 EAT, same day.

- **PRs 159 to 164 merged to main** at 10:43 to 10:57 EAT (PR list). They are the Seals 1.3.5 doctrine and the P1 to P5 polish lanes. Day-log entries still say "no PR, lead merges" for P2 to P5. The PR list is the newer record.
- **Count not reconciled.** FACTS still read 60 merged, 0 open. The PR list adds six merges. The mismatch is not explained.
- **Numbers money board (FC2):** on branch, not merged. 12:06 entry: full suite 780 passed, 7 skipped. Live probe 87 of 91; the 4 misses are the shell health ping outside Numbers. 0 changes in 10-second idle windows.
- **Formula film lane (FC4A):** on branch, not merged. Corrected at 11:36 (see Web app).
- **Formula masters audit (MUNGURA, 10:24):** three masters were stitched outside the app.
- **Mac load** 14, 8, 5 at 12:07. It was 10, 10, 9 at 10:05. Cause not on record.
- **Ambi's 09:50 polish ask:** P2 to P5 answer it on branches and main. No reply from Ambi on record.
- **Corrections:** the P3 entry at 10:37 said not pushed; the 10:44 entry says pushed. The FC4A entry said not clicked; the 11:36 correction says clicked on a scratch copy, 21 of 21.
- **Unchanged:** finish check (1 of 23), spend, film run counts, Pizza masters.

## What worked and what failed

**Worked** (judge named):
- P2 (worker, 10:20): new test file 36 of 36 at 10:00. Full branch suite 681 passed, 7 skipped, 1 failed.
- P4 (worker, 10:08): full suite 652 passed. One failure was a mid-run edit race; that file passes 11 of 11.
- P5 (worker, 10:55): law lint 8 of 8, skill linter 8 of 8, 163 passed across 6 suites. Markdown audit 20 to 100 (worker's own count).
- FC4A correction (worker, 11:36): scratch click walk 21 of 21.
- FC2 (worker, 12:06): money board shows "Not in yet" for revenue, RPM and profit. Nothing is made up.
- Gold gauntlet, PR 152 (worker, scratch copy): 254 of 254 browser checks, 563 of 563 pytest.

**Failed or not met:**
- Formula masters 131, 133 and 142 (MUNGURA, 10:24): 0 step rows, 0 approvals. The scenes reader and the Formula writer use different manifest names, so scenes read an empty beat plan.
- Chat seal hint: a regex matches "a lot" and forces RedSeal and abv_v9 on any channel (MUNGURA, measured).
- Clear Test Videos dismisses approvals across all users (MUNGURA).
- Red and orange Formula masters fail the direct_v2 gate on a leftover Dossier card (worker, 11:36).
- P5 scriptwriter bundle is 4520 against a 4112 cap. Same on main (worker).
- Pins check exit 1 and a jstack fixture failure were already on main before P5 (worker).
- 75 of 131 RedSeal timeline tiles are named placeholders; backend frame image missing (worker, FC3, time not on record).
- YouTube public feed returned 503 three times (MUNGURA).
- From last sheet, not re-tested: Computer Files, Video Steps Scenes and Vault return 500; skill discovery 400; about 90 Ideas SVG links 403. PR 144 says fixed. Search "Memory" filter searches everything. Feed shows only settings changes. Scorecard test failed at base (02:15).

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line: "What kind of slop is that?" Dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov, stopped at Pictures and form. DONE: strip-japan, 60 s, 0.008751 US.
- FC4A (worker, 11:36, branch, not merged): one entry point runs swarm, Seal Desk render, QC, then steps and one pending video approval. A dry run costs $0. Finished masters open read-only; edits are refused. The server answers 400 until FC4B reads the 409 status. FC4B must wire the server. Brew formula default is off.
- Pizza masters (lead, 00:21, 12 Dec): RedSeal 22:23, OrangeSeal 22:48, YellowSeal 22:35 (corrected times). 1080p30, H.264, AAC 48 kHz, −14.2 LUFS, real abv_v9 voice, timed to words. Motion check: RedSeal pass; OrangeSeal and YellowSeal one flag each, called boundary effects by the lead.
- Pizza packs (lead, 00:21): 9 thumbnails, 3 strips, 3 upload packs. All 15 stored picture links return 200 (Measured). Air gap passes all 9 thumbnails (Measured). The lead looked at each at full and phone size. He said RedSeal was ready for the Library of Tehuti "tonight". No upload on record.
- Known flaws (lead): blackout tails not pure black; slight overlaps in three shots; chapter headers drift off the top edge; YellowSeal parade shows William James twice.
- No outside viewer has watched a full master.
- Pipeline pauses at the $50 workspace and $25 channel caps. No setting changes them (worker, 01:08).
- Formula id migration not done (worker, 23:01 on 11 Dec).

## Web app and rooms

- Merged on main earlier: 462-row LOT archive; three-hub studio; one 7-stage Formula bar; guided 21-minute film picker; cross-city remote page; Settings at 8 items. PR 158: Vault counts packs; seals catalog limited to the viewer's own channels; Settings fails closed while loading. No test result reported.
- Merged 10:43 to 10:57 (PR 159 to 164): curtain telemetry API and polish bench (P1); Emil motion, Behind the Curtain drawer, shortcuts (P2); tappable 7-stage previews, 1-tap upload pack, 3-up lightbox (P3); one studio voice for 27 bots and 9 teams, curtain peek, next-move chips (P4); craft polisher for prompts and skills (P5).
- Not merged: FC2 Numbers money board. It reads the server's numbers shape and shows 7, 28 and 90-day windows. Server totals show only when the window matches. Still needed: precache and version bump in the service worker; the numbers endpoint is not yet wired to the Panoptics builder.
- Not merged: FC4A. Shows the "Make a 21-minute film about this?" chip, a Colab card, and the orchestrator path (see App engine).
- Still open from last sheet: Ideas Seal title list empty on a worktree copy only (live passes, worker 00:08). YouTube link not tried on the real site (mocked). Still-QA toggle not wired. Settings Account theme wrote the shared profile (worker, 02:14). Settings pill reads "Formula 1.3".
- Autopilot tick still runs the old step pipeline. The server swaps a new channel's Inworld pick to Colab (worker FC3, time not on record).
- Live server answers 200 (lead, 01:26). Whether it runs the newest merged code is not on record.

## Mac app and APK

- One APK built. Nothing has run on a real phone. Android emulator (lead, 24 Nov): 19 checks passed, 3 failed, then paused.
- Cross-city link: three devices paired live (11 Dec 19:22). A quick link changes on restart. A named link keeps its address once set. None is set on record.
- No Mac app build shipped. PR 39's claim is not verified. Release lock closed. No single build with both suites green is on record.
- Version: the VERSION file says 1.3.6. P1 to P5 PR titles say 1.3.7. Backend and law lint still report 1.2.6 (worker, 04:26). No version change for the 1.3.7 migration is on record.

## Agents running now

- The live agent page did not answer at 12:07. Running agents are unknown. This is not proof that nothing runs.
- Transcripts written in the last 10 minutes: 0.
- Mac load at 12:07: 14, 8, 5.
- Last messages on record: TEHUTI 12:06 (FC2), TEHUTI 11:36 (FC4A), MUNGURA 10:24. Lead's last report 01:36 (overnight).
- Gemini is not signed in on this Mac. Chapter pods fall back to Claude Code (last sheet, 08:03).

## Money spent on services

Total $41.4358 over 14,250 calls. Unchanged since 10:05.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46. Pizza voice $1.43.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap: $41.44 of $45.
- Meter (MUNGURA, 10:24): $41.44 all time; 3.5% tied to a film, 0% to a channel. Ledger and meter may double count. Not probed.

## Broken, blocked or open

- Four pilot preview files overwritten at 01:09 by a test click. Not recovered.
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Eight P0 defects from the 01:37 audit: Numbers loops and pairing fixed on branch; Ideas CSP fixed on branch. The 500s, 400 and 403 are claimed fixed in PR 144, not re-tested.
- P2 guard: test_mobile_remote_css_untouched_by_this_lane fails any branch that edits the mobile remote stylesheet. PR 161 merged. The lead's decision on the guard is not on record.
- Pytest: no full-main result on record. Branch figures above only.
- Version mismatch: backend and law lint say 1.2.6; some screens say 1.3.6.
- RedSeal quotes: 5 of 6 do not match the named book edition (lead, 00:21). Not fixed. Third RedSeal hardlink not located. Nothing deleted.
- Blackout tails: the encoder rounds the last second up. Fixing it means re-encoding.
- Pinterest picture rights proven only for the Gérôme painting.
- Title generator ignores the idea it is given. The craft check module required by the worker rules is missing from this checkout (lead, 00:21).
- Formula migration not done. Still-QA toggle not wired.
- Autopilot runs the old pipeline. Scenes reader and Formula writer disagree on manifest name. Chat seal regex forces RedSeal on any channel.
- Numbers: needs one real YouTube Studio export as importer fixture; needs server lanes C1 and C2 for payload and import; spend ledger vs meter not checked.

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go. The lead notes its scripts were hand-written by an agent, not made by Juju.
2. Look at the 3 title options in the app. Sign-in needed; the lead did not see them.
3. Confirm the OrangeSeal and YellowSeal channel links.
4. Decide Pinterest picture rights for the Pizza thumbnails.
5. Yellow parade: keep or replace the second William James figure.
6. Blackout tail: approve a re-encode job, or accept the grey tail.
7. Watch one Pizza master in full. No outside viewer has.
8. Google balance: no top-up or spend decision on record. Voice cap $41.44 of $45.
9. Formula migration: go-ahead to move run folders and change database ids.
10. Restart the live server, if the newest code is needed.
11. Ambi's 09:50 polish ask: P2 to P5 built and merged. No reply on record.
13. One real YouTube Studio export for the Numbers importer.











































































# Sheet of 10:05 EAT, Sat 12 Dec 2026

## Changed since the last sheet

As of 10:05 EAT, Sat 12 Dec 2026. Last sheet: 08:03 EAT, same day.

- **No PR change.** 60 merged, 0 open, 0 closed. Newest on main is still PR 158 (merged 06:34).
- **Branch P4, no PR** (worker TEHUTI, 09:50): one studio voice for the 27 bots, 0.8.1 wording cleared, chat curtain and next-move chips added. It adds a 1.3.7 database migration. Worker's checks: law lint 8 of 8; a copy of the live database changed only label fields; desktop and phone screen walk, no console errors. The full pytest suite was still running at the end. The commit command was issued, but its output was not shown. Whether it was pushed is not on record.
- **Branch P2, no PR** (worker TEHUTI, 10:00): Behind the Curtain drawer, press feedback and keyboard shortcuts. Two commits pushed to feat/jlr-137-p2-emil-design-eng-shell-and-curtain. Worker's checks: its new test file 36 of 36; 3 of 3 planted faults caught; law lint 8 of 8; live click walk at desktop and phone size, 23 checks passed. Full branch suite not run.
- **Ambi's ask, quoted by the worker (09:50):** "Polish. The full Suite. Of buttons features. Map wording how the Bots speak... How they bring it all together?" No reply on record.
- **Mac load** at 10:05: 10, 10, 9. Was 2, 2, 1 at 08:03. Cause not on record.
- **Unchanged:** paid calls and spend, film runs, finish check, PR list.
- **Corrections:** none in this period.

## What worked and what failed

**Worked** (judge named):
- Grill: 300 of 300 browser checks, scratch copy (worker, 05:51).
- Gold gauntlet, PR 152: 254 of 254 browser checks, 563 of 563 pytest, 2 skipped (worker, scratch copy).
- Numbers idle: 0 redraws in 10 seconds. Voice cache clear: one request. Pairing: one request per call (worker, scratch, 02:21; branch, not merged).
- Ideas CSP errors: 0, down from 309 (worker, scratch, 02:15; branch, not merged).
- Mobile overflow: 0 on the 4 main tabs (lead, 01:34, older HEAD).
- Pizza masters: 0 compile errors, readiness 100 of 100 (lead, 22:16 on 11 Dec).
- P2 and P4 checks above (worker, both branches, not merged).

**Failed or not met:**
- Render speed target of 5 times: measured 1.4 to 1.6 times (worker, 20:44 on 11 Dec). PR 154's title claims 74% less render time. That is the author's claim, not re-measured here.
- Computer Files, Video Steps Scenes and Vault return 500. Skill discovery returns 400. About 90 Ideas SVG links return 403 (lead, 01:34, older HEAD). PR 144 says it fixed them. No later test on record.
- Search "Memory" filter silently searches everything (lead, 01:00).
- Feed shows only settings changes, not renders, approvals or failures (lead, 01:00). PR 147 claims a Studio Pulse feed. Not re-checked.
- `test_scorecard_uses_only_sourced_numbers` failed at base (worker, 02:15). Not shown fixed.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line: "What kind of slop is that?" Dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. DONE: strip-japan (60 s, 0.008751 US).
- Pizza masters (lead, 00:21, 12 Dec): RedSeal 22:23, OrangeSeal 22:48, YellowSeal 22:35 (corrected times). 1080p30, H.264, AAC 48 kHz, −14.2 LUFS, real abv_v9 voice, timed to words. Motion check: RedSeal pass; OrangeSeal and YellowSeal one flag each, called boundary effects by the lead.
- Pizza packs (lead, 00:21): 9 thumbnails, 3 strips, 3 upload packs. All 15 stored picture links return 200 on the live app (Measured). Air gap passes for all 9 thumbnails against 5,250 pictures (Measured). The lead looked at each one at full and phone size. Said RedSeal was ready for the Library of Tehuti "tonight". No upload on record.
- Known flaws (lead): blackout tails not pure black; slight overlaps in three shots; chapter headers drift off the top edge; YellowSeal's parade shows William James twice.
- No outside viewer has watched a full master.
- The pipeline still pauses at the $50 workspace and $25 channel caps. No setting changes them (worker, 01:08).
- Formula id migration not done (worker, 23:01 on 11 Dec). The 01:06 "Formula migration" changed seat text and chapter pods only.

## Web app and rooms

- Merged on main: 462-row LOT archive in List, Calendar, Board and Steps (read-only); three-hub studio; one 7-stage Formula bar; guided 21-minute film picker; cross-city remote page; Settings at 8 items.
- PR 158 (merged): Vault counts packs, not folder versions. Seals catalog and Vault show only a non-admin viewer's own channels and Seals. Settings Channels fails closed while loading. Service worker at gold-5. No test result reported.
- Branch P2 and P4 (not merged): Behind the Curtain drawer, press feedback, keyboard shortcuts, chat curtain, next-move chips, one studio voice for 27 bots.
- Pushed, no PR: W2-2 (02:21), W2-3 (02:15), W2-4 (02:14), and lanes R2, R3, R4 and P3. The Mac memory chip stays hidden until the health check reports memory.
- Still open:
  - Ideas Seal title list is empty on a worktree copy only. Live passes (worker, 00:08).
  - YouTube link not tried on the real YouTube site (mocked).
  - Still-QA toggle not wired. Turning it off would mark films render-ready with no QA.
  - Settings Account theme buttons wrote the shared profile (worker, 02:14). PR 152's title says "per-user theme". Not re-checked.
  - Settings pill reads "Formula 1.3". The version shows only in its tooltip.
- Live server answers 200 (lead, 01:26) and serves the new picture route (lead, 00:20). Whether it runs the newest merged code is not on record.

## Mac app and APK

- One APK file built. Nothing has run on a real phone. Android emulator run (lead, 24 Nov): 19 checks passed, 3 failed, then paused.
- Cross-city link: three devices paired live (11 Dec 19:22). A quick link changes on restart. A named link keeps its address once set. None is set on record.
- No Mac app build shipped. PR 39's claim is not verified.
- Release lock stays closed. No single build with both suites green is on record.
- Version: the VERSION file says 1.3.6. Backend and law lint still report 1.2.6 (worker, 04:26). Branch P4 adds a 1.3.7 migration. No version change for it is on record.

## Agents running now

- The live agent page did not answer at 10:05. Running agents are unknown. This is not proof that nothing runs.
- Mac load rose to 10, 10, 9. Transcripts written in the last 10 minutes: 0.
- Last messages: worker TEHUTI, 10:00 (P2) and 09:50 (P4). Both say full suite still pending. Lead, 01:36 (overnight report).
- Gemini is not signed in on this Mac. Chapter pods fall back to Claude Code.

## Money spent on services

Total $41.4358 over 14,250 calls. Unchanged since 08:03.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46. Pizza voice $1.43.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap: $41.44 of $45.

## Broken, blocked or open

- Four pilot preview files overwritten at 01:09 by a test click. Not recovered (worker and lead, 01:36).
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Eight P0 defects from the 01:37 audit: Numbers loops and pairing fixed on branch (02:21). Ideas CSP fixed on branch (02:15). The 500s, 400 and 403 are claimed fixed in PR 144, not re-tested.
- P2 and P4 branches: full suites not run. P4's push is not confirmed.
- Version mismatch: backend and law lint say 1.2.6. Some screens say 1.3.6.
- RedSeal quotes: 5 of 6 do not match the book edition named (lead, 00:21). Not fixed.
- Third RedSeal hardlink not located. Nothing deleted.
- Blackout tails: the encoder rounds the last second up. Fixing it means re-encoding, which the brief ruled out.
- Pinterest picture rights: licence proven only for the Gérôme painting.
- Title generator ignores the idea it is given. The file `craft_check.py`, required by the worker rules, is missing from this checkout (lead, 00:21).
- Still-QA toggle not wired. Formula id migration not done.
- Full pytest result not confirmed. Last reported: 672 passed (05:51), with 10 tests also red on main.

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go. The lead notes its scripts were hand-written by an agent, not made by Juju.
2. Look at the 3 title options in the app. Sign-in needed; the lead did not see them.
3. Confirm the OrangeSeal and YellowSeal channel links.
4. Decide Pinterest picture rights for the Pizza thumbnails.
5. Yellow parade: keep or replace the second William James figure.
6. Blackout tail: approve a re-encode job, or accept the grey tail.
7. Watch one Pizza master in full. No outside viewer has.
8. Google balance: no top-up or spend decision on record. Voice cap $41.44 of $45.
9. Formula migration: go-ahead to move run folders and change database ids.
10. Restart the live server, if the newest code is needed.
11. Ambi's 09:50 polish ask has no reply on record. The P2 and P4 branches have no merge decision.












































































# Sheet of 08:03 EAT, Sat 12 Dec 2026

## Changed since the last sheet

As of 08:03 EAT, Sat 12 Dec 2026. Last sheet: 06:01 EAT, same day.

- **PR 158 merged** at 06:34 EAT (worker TEHUTI, W6 final: privacy and cleanup). It is the newest on main. Its entry gives no test result.
- **PR 157 merged** at 05:53 EAT: the W5 grill branch, 7 screen flaws fixed. The last sheet said it was not merged. Corrected.
- **PR count** still reads 60 merged, 0 open, 0 closed. The list now ends at PR 158. Every PR still shows FAILURE and SKIPPED checks.
- **Pizza masters, corrected times** (lead, 00:21): RedSeal 22:23, OrangeSeal 22:48, YellowSeal 22:35. The last sheet had OrangeSeal 22:49 and YellowSeal 22:36.
- **Pizza packs** (lead, 00:21): 9 thumbnails, 3 strips, 3 upload packs, 5 titles each, 3 thumbnails each. All 15 stored picture links return 200 on the live app (Measured). Air gap passes for all 9 thumbnails against 5,250 pictures (Measured). The lead eyed each one at full and phone size (Judged). The lead said RedSeal was ready for the Library of Tehuti "tonight". No upload is on record.
- **Overnight audit** (lead, 01:36; worker, 01:37): 8 P0, 12 P1 and 15 P2 defects reported. Read-only. Nothing in the audit itself was fixed.
- **Late worker pushes** (02:10 to 02:21): Numbers and pairing loops stopped on a scratch copy. These follow-ups have no PR on record.

## What worked and what failed

**Worked** (judge named):
- Grill: 300 of 300 browser checks, scratch copy (worker, 05:51).
- Gold gauntlet, PR 152: 254 of 254 browser checks and 563 of 563 pytest, 2 skipped (worker, scratch copy).
- Numbers idle: 0 redraws in 10 seconds. Voice cache clear: one request. Pairing: one request per call (worker, scratch copy, 02:21).
- Ideas CSP errors: 0, down from 309 (worker, scratch copy, 02:15).
- Mobile overflow: 0 on the 4 main tabs (lead, 01:34, at older HEAD).
- Pizza masters: 0 compile errors, readiness 100 of 100 (lead, 22:16 on 11 Dec).

**Failed or not met:**
- Render speed target of 5 times: measured 1.4 to 1.6 times (worker, 20:44 on 11 Dec). Newer PR titles claim more (PR 154 claims 74% less render time). These are the authors' claims, not re-measured here.
- Computer Files, Video Steps Scenes and Vault return 500. Skill discovery returns 400. About 90 Ideas SVG links return 403. All re-proven by the lead at an older HEAD (01:34). PR 144 says it fixed them. No later test on record.
- Search "Memory" filter silently searches everything (lead, 01:00).
- Feed shows only settings changes, not renders, approvals or failures (lead, 01:00). PR 147 claims a Studio Pulse feed. Not re-checked.
- `test_scorecard_uses_only_sourced_numbers` failed at base (worker, 02:15). Not shown fixed.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". Script line: "What kind of slop is that?" Dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD is ottoman12f, 25 Nov 11:25, stopped at Pictures and form. DONE: strip-japan (60 s, 0.008751 US).
- Pizza masters (lead, 11 Dec): 1080p30, H.264, AAC 48 kHz, −14.2 LUFS, real abv_v9 voice, timed to words. Motion check: RedSeal pass. OrangeSeal and YellowSeal one flag each, which the lead calls boundary effects.
- Known flaws (lead): blackout tails are not pure black. Slight overlaps in three shots. Chapter headers drift off the top edge. YellowSeal's parade shows William James twice.
- No outside viewer has watched a full master.
- The pipeline still pauses at the $50 workspace and $25 channel caps. No setting changes them (worker, 01:08).
- Formula id migration not done (worker, 23:01 on 11 Dec). The 01:06 "Formula migration" changed seat text and chapter pods, not run folders or ids.

## Web app and rooms

- Merged on main: the 462-row LOT archive in List, Calendar, Board and Steps (read-only); three-hub studio; one 7-stage Formula bar; guided 21-minute film picker; cross-city remote page; Settings at 8 items.
- W6 (PR 158): Vault counts packs, not folder versions. Seals catalog and Vault show only a non-admin viewer's own channels and Seals. Settings Channels fails closed while loading. Service worker at gold-5. No test result reported.
- Pushed, no PR on record: W2-2 (02:21), W2-3 (02:15), W2-4 (02:14), and lanes R2, R3, R4 and P3. The Mac memory chip stays hidden until the health check reports memory.
- Still open:
  - Ideas Seal title list is empty on a worktree copy only. Live passes (worker, 00:08).
  - The YouTube link has not been tried on the real YouTube site (mocked).
  - Still-QA toggle not wired. Turning it off would mark films render-ready with no QA.
  - Settings Account theme buttons wrote the shared profile (worker, 02:14). PR 152's title says "per-user theme". Not re-checked.
  - The Settings pill reads "Formula 1.3". The version shows only in its tooltip.
- The live server answers 200 (lead, 01:26) and serves the new picture route (lead, 00:20). Whether it runs the newest merged code is not on record.

## Mac app and APK

- One APK file built. Nothing has run on a real phone. An Android emulator run (lead, 24 Nov) passed 19 checks and failed 3, then paused.
- Cross-city link: three devices paired live (11 Dec 19:22). A quick link changes on restart. A named link keeps its address once set. None is set on record.
- No Mac app build shipped. PR 39's claim is not verified.
- Release lock stays closed. No single build with both suites green is on record.
- Version: a single VERSION file says 1.3.6. The backend and law lint still report 1.2.6 (worker, 04:26).

## Agents running now

- The live agent page did not answer at 08:03. Running agents are unknown. This is not proof that nothing runs.
- Transcripts written in the last 10 minutes: 0. Mac load (1, 5, 15 min): 2, 2, 1.
- Last messages: lead, 01:36 (overnight report). Worker TEHUTI, W6 entry, merged as PR 158 at 06:34 EAT.
- Gemini is not signed in on this Mac. Chapter pods fall back to Claude Code.

## Money spent on services

Total $41.4358 over 14,250 calls. Unchanged since the last sheet.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46. Pizza voice $1.43.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap: $41.44 of $45.

## Broken, blocked or open

- Four pilot preview files overwritten at 01:09 by a test click. Not recovered (worker and lead, 01:36).
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Eight P0 defects from the 01:37 audit: Numbers loops and pairing fixed on scratch (02:21). Ideas CSP errors fixed on scratch (02:15). The 500s, 400 and 403 are claimed fixed in PR 144 and not re-tested.
- Version mismatch: backend and law lint say 1.2.6. Some screens say 1.3.6.
- RedSeal quotes: 5 of 6 do not match the book edition named (lead, 00:21). Not fixed.
- Third RedSeal hardlink not located. Nothing deleted.
- Blackout tails: the encoder rounds the last second up. Fixing it means re-encoding, which the brief ruled out.
- Pinterest picture rights: licence proven only for the Gérôme painting.
- Title generator ignores the idea it is given. The file `craft_check.py` required by the worker rules is missing from this checkout (lead, 00:21).
- Still-QA toggle not wired. Formula id migration not done.
- Full pytest result not confirmed. Last reported: 672 passed (05:51), with 10 tests also red on main.

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go. The lead notes its scripts were hand-written by an agent, not made by Juju.
2. Look at the 3 title options in the app. Sign-in needed; the lead did not see them.
3. Confirm the OrangeSeal and YellowSeal channel links.
4. Decide Pinterest picture rights for the Pizza thumbnails.
5. Yellow parade: keep or replace the second William James figure.
6. Blackout tail: approve a re-encode job, or accept the grey tail.
7. Watch one Pizza master in full. No outside viewer has.
8. Google balance: no top-up or spend decision on record. Voice cap $41.44 of $45.
9. Formula migration: go-ahead to move run folders and change database ids.
10. Restart the live server, if the newest code is needed.













































































# Sheet of 06:01 EAT, Sat 12 Dec 2026

## Changed since the last sheet

As of 06:01 EAT, Sat 12 Dec 2026. Last sheet: 04:01 EAT, same day.

- **PRs 151 to 157 merged** since the last sheet. Newest is PR 157, merged 05:53 EAT. The PR list shows 0 open, 60 merged, 0 closed. Every PR still shows FAILURE and SKIPPED checks. PR titles claim speed gains (for example "-61.5%" on the bootstrap and "68-74% faster" renders). These are the authors' claims. Nothing here re-measured them.
- **Juju Lite version:** one VERSION file now says 1.3.6 (worker, 04:26). The backend still reports 1.2.6.
- **Final live-browser grill (lane W5):** the worker reports 300 of 300 browser checks passing, with 0 console, HTTP or page errors, on a scratch copy. The 05:52 entry says **7 screen flaws fixed**. It is newer than the 05:51 entry, which said 6, so 7 is the count. Branch pushed. No PR.
- **Full pytest:** the 05:51 entry reports 672 passed. It also says 10 failing tests were red on main too. The final full run was still going, so this is unverified.
- Unchanged: finish check 1 of 23. Money $41.4358 over 14,250 calls. Rooms drawn 0. Decisions 0. APK files 1. Logged attempts 594 kept, 77 reverted, 52 inconclusive. Film runs: 4 DONE, 4 FAILED, 24 HOLD.
- Rust code: 45,945 lines in 10 crates (was 41,348).

## What worked and what failed

**Worked** (judge named):
- Grill: 300 of 300 browser checks (worker, scratch copy, 05:51).
- Gold gauntlet, merged as PR 152: 254 of 254 browser checks and 563 of 563 pytest, 2 skipped (worker, scratch copy).
- Numbers redraws: 0 in 10 seconds idle. A voice cache clear gives one request. Pairing gives one request per call (worker, scratch copy, 02:21).
- Ideas CSP errors: 0 on desktop and phone, down from 309 (worker, 02:15).
- Packaging links: 15 of 15 return OK on the live app (worker, 00:21 12 Dec).
- Pizza masters: 0 compile errors, readiness 100 of 100 (lead, 22:16 11 Dec).

**Failed or not met:**
- Render speed target of 5 times: measured 1.4 to 1.6 times (TEHUTI, 20:44 11 Dec). The newer PR titles claim more. Not re-measured here.
- Computer Files, Video Steps Scenes and Vault returned 500 (worker, 01:34, before later fixes). The gauntlet reports no 4xx or 5xx, but it does not name these routes. Each is unconfirmed.
- Skill discovery returned 400 on one bad skill file (01:34). About 90 SVG links in Ideas returned 403 (01:10). Fixes not confirmed.
- `test_scorecard_uses_only_sourced_numbers` failed at base (02:15). Not shown fixed. The gauntlet worker reports `test_ui_text_economy_126` at 7 of 7 on HEAD.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage". "What kind of slop is that?" The dot strip: "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak". A screen "a mess". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs: newest HOLD is ottoman12f, 25 Nov 11:25. DONE: strip-japan (60 s, 0.008751 US).
- Pizza masters (lead, 11 Dec): RedSeal 22:23, OrangeSeal 22:49, YellowSeal 22:36. 1080p30, H.264, AAC 48 kHz, −14.2 LUFS, real abv_v9 voice, timed to words. Motion check: RedSeal pass. OrangeSeal and YellowSeal each one flag, which the lead calls boundary effects.
- Known flaws (lead): blackout tails are not pure black. Slight overlaps in three shots. Chapter headers drift off the top edge. YellowSeal's parade shows William James twice.
- No outside viewer has watched a full master.
- Packaging (worker, 00:21 12 Dec): an upload pack exists for each film, each with 3 title and thumbnail options. Upload is Ambi's call.
- The pipeline still pauses at the $50 workspace and $25 channel caps. No setting changes them (TEHUTI, 01:08).
- Formula id migration not done (TEHUTI, 23:01 11 Dec).

## Web app and rooms

- Juju Lite has: the 462 LOT archive in List, Calendar, Board and Steps (read-only); a three-hub studio; one 7-stage Formula bar; a guided 21-minute film picker; the cross-city remote page; Settings at 8 items.
- New: the W5 grill fixed 7 screen flaws on its branch. It is not merged. The 05:51 entry names Ideas, Computer, Settings, modals and responsive styling.
- Still open:
  - Ideas Seal title list is empty on the worktree copy only. Live passes.
  - The YouTube link has not been tried on real youtube.com (mocked).
  - Still-QA toggle not wired. Turning it off would mark films render-ready with no QA.
  - Some routes need a live server restart. No restart on record.
  - Settings Account theme buttons still write the shared profile (worker, 02:14).
  - The Settings pill reads "Formula 1.3". The version shows only in its tooltip.
- The grill ran on a scratch copy only. The live app is not re-tested on record.

## Mac app and APK

- One APK file built. Nothing has run on a real phone. An Android emulator run (lead, 24 Nov) passed 19 checks and failed 3, then paused.
- Cross-city link: three devices paired live (11 Dec 19:22). A quick link changes on every restart. A named link keeps its address once set. None is set on record.
- No Mac app build named or shipped. PR 39's claim is not verified.
- Release lock stays closed. No single build with both suites green is on record.

## Agents running now

- The live agent page did not answer at 06:01. Running agents are unknown. This is not proof that nothing runs.
- Transcripts written in the last 10 minutes: 0. Mac load: 2, 2, 2.
- Last messages: worker TEHUTI, 05:52 12 Dec (grill, branch pushed). Lead, 22:16 11 Dec (Pizza masters).
- Gemini is not signed in on this Mac. Chapter pods fall back to Claude Code.

## Money spent on services

Total $41.4358 over 14,250 calls. Unchanged since the last sheet.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46. Pizza voice $1.43.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Voice cap: $41.44 of $45.

## Broken, blocked or open

- Four pilot preview files overwritten at 01:09. Not recovered (worker, 01:36).
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Eight P0 defects from the audit (01:37). Fixes for the Numbers loops, pairing and Settings are reported in main. Not all eight re-checked on record.
- Version mismatch: the backend and law lint say 1.2.6. The screen says 1.3.6 in places.
- Live server restart needed.
- RedSeal quote wording does not match its book edition in 5 of 6 quotes (worker).
- Third RedSeal hardlink not located. Nothing deleted.
- Blackout tails: the encoder rounds the last second up. Fixing it means re-encoding, which the brief ruled out.
- Pinterest picture rights: licence proven only for the Gérôme painting.
- Still-QA toggle not wired. Formula id migration not done.
- Grill branch pushed with no PR. Final full pytest result not confirmed.

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go. The worker reports the scripts were hand-written by an agent, not made by Juju.
2. Confirm the OrangeSeal and YellowSeal channel links.
3. Decide Pinterest picture rights for the Pizza thumbnails.
4. Yellow parade: keep or replace the second William James figure.
5. Blackout tail: approve a re-encode job, or accept the grey tail.
6. Restart the live server.
7. Google balance: no top-up or spend decision on record. Voice cap at $41.44 of $45.
8. Formula migration: go-ahead to move run folders and change database ids.
9. Watch one Pizza master in full. No outside viewer has.














































































# Sheet of 04:01 EAT, Sat 12 Dec 2026

## Changed since the last sheet

As of 04:01 EAT, Sat 12 Dec 2026. Last sheet: 01:59 EAT, Sat 12 Dec.

- **Juju Lite merges, now PRs 135 to 150.** PRs 144 to 150 are new since the last sheet and all merged. Newest is PR 150, merged 03:42 EAT (no-vanity intros). Also new: PR 148 (Formula museum harvester and BiRefNet cropper, Seals 1.3.5) and PR 149 (divider-free blueprints, Seals 1.3.5). PRs 144 to 147 are the Wave 2 backend, Numbers and Settings, Ideas/Approvals/Computer, and Pulse/Search lanes. Every PR still shows FAILURE and SKIPPED checks.
- **Pull requests:** 0 open, 60 merged, 0 closed. The merged count did not change from the FACTS list, so the 10 new PRs listed in messages are not reflected in the count. The commit list and PR list are the newer source.
- **Wave 2 fixes in main** (lead log, 02:10 to 02:31): Numbers and pairing loops stopped (commit 241f6ca6 and PR 145). Settings cut from 15 to 8 items. Studio Pulse feed and archive search added. Ideas CSP errors removed (PR 146). These are reported by the worker; not re-measured here.
- **Still open from the last sheet:** the four pilot preview files overwritten at 01:09 are not recovered.
- **Unchanged:** finish check 1 of 23. Money $41.4358 over 14,250 calls. Rooms drawn 0. Decisions 0. APK files 1.

## What worked and what failed

**Worked** (judge named):
- Numbers redraws: 0 in 10 seconds idle; voice cache clear gives one request (worker, scratch :4897, 02:21).
- Pairing: 1 request per pair call, not 382 (worker, 02:21).
- Ideas CSP errors: 0 on desktop and phone, down from 309 (worker, scratch :4899, 02:15).
- Strict mobile overflow on the four main tabs: 0 (worker, 01:34).
- Law lint 8 of 8 on the latest commits (lead and worker logs).
- Pulse feed, Search fix, Computer memory line: reported done by the worker (02:14, 02:15). The Computer Pi chip is hidden until the server adds a memory field (worker, 02:15).

**Failed:**
- Computer Files 500; Video Steps Scenes 500; Vault 500 (worker, 01:34, before the 02:31 fix; not re-tested on record).
- Skill discovery 400 on one bad skill file (worker, 01:34; fix not confirmed).
- About 90 SVG links in Ideas refused 403 (worker, 01:10; fix not confirmed).
- Test `test_ui_text_economy_126` and `test_scorecard_uses_only_sourced_numbers` were failing at base (worker, 02:10 and 02:15). Not shown fixed.
- Rendering speed on the renderer: byte-identical 1.4 to 1.6 times faster. Target 5 times not met (TEHUTI, 20:44 11 Dec).

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage"; "What kind of slop is that?"; the dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak"; a screen "a mess"; agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25. DONE: strip-japan (60 s, 0.008751 US).
- Pizza masters (lead, 11 Dec): RedSeal 22:23, OrangeSeal 22:49, YellowSeal 22:36. 1080p30, H.264, AAC 48 kHz, −14.2 LUFS, voiced with abv_v9, timed to words.
- Known flaws (lead): blackout tails not pure black; slight overlaps in RedSeal ch6_s03, OrangeSeal ch4_s08 and YellowSeal ch4_s22; chapter headers drift off the top edge; YellowSeal's parade shows William James twice.
- No outside viewer has watched a full master. Several web-scanned stand-ins have no proven licence.
- Pipeline still pauses at the $50 workspace and $25 channel caps, with no setting to change them (TEHUTI, 01:08).
- Formula id migration not done. The coordinator must move the run folder and database ids after V2 (TEHUTI, 23:01 11 Dec).

## Web app and rooms

- Juju Lite now has: the 462 LOT archive in List, Calendar, Board and Steps (read-only, with a month and year jumper); a three-hub studio with a Studio Director front door; one 7-stage Formula bar in Steps; a guided 21-minute film picker; the cross-city remote page with per-device pairing; Settings at 8 items.
- Still open: Ideas Seal title list empty on a worktree server only (vault check fails there; live server passes). The YouTube link has not been tried on real youtube.com (mocked).
- Still-QA toggle not wired. Turning it off would mark films render-ready with no QA.
- Live server restart needed for some routes. No restart on record.
- The Settings Account theme buttons still write the shared profile (worker, 02:14).

## Mac app and APK

- One APK file built. Nothing has run on a real phone.
- Cross-city link: three devices paired live (11 Dec 19:22). A quick link changes address on every restart. A named link keeps it only when set. Not set on record.
- No Mac app build named or shipped. PR 39's claim is not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Transcripts written in the last 10 minutes: 0.
- Last messages: worker 02:21 12 Dec (Numbers follow-up); lead 03:42 12 Dec (PR 150 merged).
- Gemini is not signed in on this Mac, so chapter pods fall back to Claude Code.

## Money spent on services

Total $41.4358 over 14,250 calls. Unchanged since the last sheet.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46. Pizza voice $1.43.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.

## Broken, blocked or open

- Eight P0 defects from the audit (01:37). Wave 2 fixes reported in main for the loops and Settings; not all eight confirmed.
- Four pilot preview files overwritten 01:09; not recovered.
- RedSeal quote wording mismatched in 5 of 6.
- Pinterest picture rights: licence proven only for the Gérôme painting.
- Live server restart needed.
- Blackout tails: encoder rounds the last second up. Fixing it means re-encoding, which the brief ruled out.
- Formula migration not done.
- Still-QA toggle not wired.
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Third RedSeal hardlink not located. Nothing deleted.
- Lane branches with no PR: W3 final gauntlet (fixes committed, push and full suite pending, worker 04:xx).

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti: go or no-go. The worker reports the scripts were hand-written by an agent, not made by Juju.
2. Confirm the OrangeSeal and YellowSeal channel links.
3. Decide on Pinterest picture rights for the Pizza thumbnails.
4. Yellow parade: keep or replace the second William James figure.
5. Blackout tail: approve a re-encode job, or accept the grey tail.
6. Restart the live server.
7. Google balance: no top-up or spend decision on record. Voice cap: $41.44 of $45.
8. Formula migration: go-ahead to move run folders and change database ids.
9. Watch one Pizza master in full. No outside viewer has.















































































# Sheet of 01:59 EAT, Sat 12 Dec 2026

## Changed since the last sheet

As of 01:59 EAT, Sat 12 Dec 2026. Last sheet: 23:57 EAT, Fri 11 Dec.

- **Juju Lite merges:** PRs 134 to 143 are merged. Newest is PR 143, merged 01:54 EAT. Included: the 462-row Notion archive in List (PR 135), the real Formula 1.2.6 brain (PR 138), past LOT videos on Calendar and Board (PR 139), monthly budget removed (PR 140), and the gold pass on Ideas, Approvals and Computer Remote (PRs 141, 142). Day-log entries from 00:08 to 01:18 said "pushed, no PR". The PR list supersedes them.
- **Pizza packaging** (worker, 00:21): three upload packs, nine thumbnails, three title strips. All 15 stored picture links return OK on the running app. The worker says RedSeal is ready for the Library of Tehuti tonight. Whether to upload is Ambi's call.
- **Dogfood audit** (worker, 01:37, read-only): 35 defects, 8 P0, 12 P1, 15 P2. Measured on a scratch copy at an earlier commit. Main has moved since, so line numbers need a re-check.
- **Mistake:** a sweep click on the 60-second pilot overwrote four preview files in the RedSeal pilot folder at 01:09. The originals are not recovered. Disclosed by the worker.
- **UX blueprint** written (worker, 01:00). No unit from it is built on record.
- **Unchanged:** finish check 1 of 23. Money $41.4358 over 14,250 calls. Rooms drawn 0. Decisions 0. APK files 1. Every listed PR still shows FAILURE and SKIPPED checks. Cause not on record.

## What worked and what failed

**Worked** (judge named):
- None of the nine Pizza thumbnails matches any of 5,250 pictures used or gathered (worker, checked by file and near-identical match). The two closest were looked at by the worker and are clearly different.
- Notion archive: 462 rows in List on a scratch copy, at 1440 and 390 widths. 116 tests pass on seven suites, 58 on others (TEHUTI, 00:08). Not tested against real youtube.com; mocked.
- Past LOT videos: May 2024 shows past videos on a scratch copy. 76 tests pass (TEHUTI, 01:13).
- Gold pass: 71 gates pass, law lint 8 of 8 (TEHUTI, 01:18). Escape closes the Ideas lightbox. The earlier audit had found it did not.
- Strict mobile overflow on the four main tabs: 0 (worker, 01:34).

**Failed:**
- Numbers redraws about 225 times a second while idle. Pairing requests loop: 382 failed in 5 seconds (worker, scratch copy).
- Computer Files 500. Video Steps Scenes 500. Vault 500. Skill discovery 400, because one bad skill file breaks the list. About 90 SVG links in Ideas refused (403). Ideas image retries cause 309 console errors per open.
- RedSeal: 5 of 6 on-screen quotes do not match the wording of the book edition named (worker).
- Feed shows only settings changes. Search's "Memory" filter silently searches everything.

**Ambi's refusals** (his sense, not softened):
- 24 Nov: code-drawn frames "garbage"; "What kind of slop is that?"; the dot strip "the worst looking thing ive ever seen".
- 6 Dec: a one-minute depiction "very weak"; a screen "a mess"; agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- Undated, via lead: "Understood: no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25. DONE: strip-japan (60 s, 0.008751 US).
- Pizza masters (lead, 11 Dec): 1080p30, H.264, AAC 48 kHz. RedSeal 22:23, OrangeSeal 22:49, YellowSeal 22:36. Loudness −14.2 LUFS. Voiced with abv_v9, timed to words.
- Known flaws (lead): blackout tails not pure black; slight overlaps in RedSeal ch6_s03, OrangeSeal ch4_s08 and YellowSeal ch4_s22; chapter headers drift off the top edge; YellowSeal's parade shows William James twice.
- No outside viewer has watched a full master. Several web-scanned stand-ins have no proven licence.
- Pipeline still pauses at the $50 workspace and $25 channel caps, with no setting to change them (TEHUTI, 01:08).
- Renderer: 1.4 to 1.6 times faster, byte-identical output. Target 5 times not met. Harvest not faster (TEHUTI, 20:44 11 Dec).
- Formula id migration not done. The coordinator must move the run folder and database ids after V2.

## Web app and rooms

- Juju Lite now has: the 462 LOT archive in List, Calendar, Board and Steps (read-only); a three-hub studio with a Studio Director front door; one 7-stage Formula bar in Steps; a guided 21-minute film picker; the cross-city remote page with per-device pairing.
- Still wrong: the Numbers loop; Computer Files and Steps Scenes 500s; monthly-budget wording still live (audit, earlier commit); a hard-coded "16GB guard" line on Computer with no real reading; phone tap targets under 36 px; "Run next step" offered on a finished film with no step rows.
- Blueprint proposes cutting Settings from 15 items to 8. Not built.
- Still-QA toggle not wired. Turning it off would mark films render-ready with no QA.
- Live server restart needed for the timeline route and remote link. No restart on record.
- Worker could not see the three packaging options in the app; sign-in needed.

## Mac app and APK

- One APK file built. Nothing has run on a real phone.
- Cross-city link: three devices paired live (SW4, 11 Dec 19:22). A quick link changes address on every restart. A named link keeps it only when set. Not set on record.
- No Mac app build named or shipped. PR 39's claim is not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Transcripts written in the last 10 minutes: 0.
- Last messages: lead 22:16 11 Dec. Worker 01:36 12 Dec.
- Auto-logs for the 00:03 and 01:06 lanes said work was still pending. No later entry closes them.
- Gemini is not signed in on this Mac, so chapter pods fall back to Claude Code.

## Money spent on services

Total $41.4358 over 14,250 calls. Unchanged since the last sheet.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. No top-up on record.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46. Pizza voice $1.43.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.

## Broken, blocked or open

- Eight P0 defects from the audit: nothing fixed. Numbers and pairing loops first, per the worker's order.
- Four pilot preview files overwritten; not recovered.
- RedSeal quote wording mismatched in 5 of 6.
- Pinterest picture rights: licence proven only for the Gérôme painting.
- Live server restart needed.
- Blackout tails: encoder rounds the last second up. Fixing it means re-encoding, which the brief ruled out.
- Formula migration not done.
- Still-QA toggle not wired.
- Bench video overwritten 15:08 on 11 Dec. Not restored on record.
- Third RedSeal hardlink not located. Nothing deleted.

## Waiting on Ambi

1. Upload RedSeal to the Library of Tehuti tonight: go or no-go. The worker reports the scripts were hand-written by an agent, not made by Juju.
2. Confirm the OrangeSeal and YellowSeal channel links.
3. Decide on Pinterest picture rights for the Pizza thumbnails.
4. Yellow parade: keep or replace the second William James figure.
5. Blackout tail: approve a re-encode job, or accept the grey tail.
6. Restart the live server.
7. Google balance: no top-up or spend decision on record. Voice cap: $41.44 of $45.
8. Formula migration: go-ahead to move run folders and change database ids.
9. Wave 2 go-ahead on the dogfood fixes.
10. Watch one Pizza master in full. No outside viewer has.
















































































# Sheet of 23:57 EAT, Fri 11 Dec 2026

## Changed since the last sheet

As of 23:57 EAT, Fri 11 Dec 2026. Last sheet: 21:53 EAT.

- **Pizza masters finished.** The lead reports the RedSeal re-render with the ch6_s09 fix is done and holds (22:09). All three films are voiced with the real abv_v9 voice and timed to the words (22:16). Lengths: RedSeal 22:23, OrangeSeal 22:49, YellowSeal 22:36. Loudness is −14.2 LUFS (lead, 22:16). This corrects the worker's −16.0 (18:24).
- **Motion QA done** (lead, 22:05): no real freezes, two flags at planned blackouts. The lead reports the listening and sync checks done (22:16).
- **Voice spend** for the three films: $1.43 (lead).
- **Stage prober** reads the real masters 7 of 7 verified (M4, 23:19), up from 6 of 7 (23:05).
- **Seal packaging:** a bare "new <seal> video" opens three title and thumbnail cards first (M4).
- **Notion archive:** 462 rows and 379 thumbnails exported and verified (worker, 23:14).
- **Seal art:** cut-outs for the new Seals are done. A worker is writing the compositor (23:54). Not finished.
- **Pull requests:** 60 merged, 0 open, 0 closed. Newest merged is PR 133 at 23:21. Every PR still shows FAILURE and SKIPPED checks. Cause not on record.
- **Mac load** (1, 5, 15 min): 6, 4, 4 (was 41, 39, 34).
- **Money:** ledger $41.4358 over 14,250 calls (was $41.4145 over 14,197).
- **Unchanged:** finish check 1 of 23. Rooms drawn 0. Decisions 0. APK files 1.

## What worked and what failed

**Worked** (judge named):
- Pizza audio sits within 23–50 ms of the timing file; speech-to-text hears 98.2–98.7% of the script (lead, 22:16).
- Final renders: 0 stalls (lead), on a pinned binary copy.
- Cross-city remote link: three devices paired live; signing one out left the others in (SW4, 19:22).
- Renderer frames are byte-identical to base (S1, SW1). Speed 1.4–1.6x (SW1), 1.69x end to end (S1).
- Still-QA: 131 beats to 23 sheets in 9.2 s (S1).
- Tests: 226 pass, 5 skipped (SW5, 21:23).

**Failed or open:**
- 5x speed target not met. Cold harvest about 15 min a film (estimate). Harvest did not get faster (SW1). Under 2 hours for three films is not shown.
- Renderer deadlock hung the PR 122 binary (worker, 18:24). The fix is in PR 125 (S1). No later re-check on record.
- Folio pictures fail strict checks: 0 of 66 verified quotes (SW2).
- Swarm director was tested on simulated messy DeepSeek output only (SW2).

**Ambi's refusals (his sense, not softened):**
- 24 Nov: code-drawn frames "garbage"; "What kind of slop is that?"; the dot strip "the worst looking thing ive ever seen"; the palette sheet "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "very weak"; screen "a mess"; agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen". "None of this is the 4phy system".
- Undated, via lead: "Understood: no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. The record does not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD ottoman12f (25 Nov 11:25). Newest FAILED proof12c (25 Nov 09:47). DONE strip-japan (60 s, 0.008751 US).
- Pizza masters: 1080p30, H.264, AAC 48 kHz. Known flaws: blackout tails not pure black; mild overlaps in RedSeal ch6_s03, OrangeSeal ch4_s08 and YellowSeal ch4_s22; chapter headers drift off the top edge (lead).
- Stand-ins for Pizza include an ostracon, a Met scroll, a painted portrait, a Tuscan farmhouse, a lithograph and a Hiroshige print. Several web scans have no proven licence.
- Formula ids follow vid_<seal>_20m in code. Run folder and database ids are not migrated (SW5).
- Notion data: 33 rows have no LOT number; #0001 appears on two entries; 12 titles say "LOM VID".
- No outside viewer has judged a full master. Frames were judged only by their writers.

## Web app and rooms

- Rooms drawn: 0.
- Juju Lite: eight brain screens folded into three hubs (SW3, 19:52). Checked at 1440 and 390 pixel widths only.
- One 7-stage Formula bar in Steps (M3, 23:01). Launch 21m keeps 21 minutes (SW3, 20:20; SW5 says make-videos keeps target_minutes).
- Web cards for Seal packaging are not wired (M4).
- Still-QA toggle not wired. Turning it off would mark films render-ready with no QA (SW5).
- Live server needs a restart for the timeline route and the remote link. No restart on record.

## Mac app and APK

- One APK file built. Nothing has run on a real phone.
- No Mac app build is named or shipped.
- PR 39 claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- Remote quick link changes address on every restart. A named link keeps its address only with a token. Not set on record.
- Rust: 41,348 lines in 10 crates. Skills: 60.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Transcripts written in the last 10 minutes: 0.
- Lead: last message 22:16. Worker: last message 23:54.
- Sub-agents S1–S3, V1, SW1–SW5, M3, M4, N1 and F3 each reported pushed work and stopped. Not running on record.
- Gemini is not signed in on this Mac, so chapter pods fall back to Claude Code (M4).

## Money spent on services

Total $41.4358 over 14,250 calls.

- DeepSeek: $11.1549, 7,340 ok, 23 failed. Last ok 11 Dec 23:50.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec. Balance −CA$4.67, read 09 Dec, not re-read. API voice and images blocked until above $0. No top-up on record.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46. Pizza voice $1.43.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.

## Broken, blocked or open

- Live server restart needed (timeline route, remote link).
- Blackout tails: the last second is not pure black. Encoder rounds up; RedSeal mean is 1.2 of 255 (lead). Fixing it means re-encoding, which the brief ruled out.
- Yellow parade shows one figure twice (lead).
- Renderer: 5x target not met. Harvest not faster.
- Formula migration not done.
- A third RedSeal hardlink not located. Nothing deleted (lead).
- Bench video overwritten at 15:08 by a `--help` run. Not restored on record.
- Repeats: 16 swapped, 8 kept on purpose. Haremhab and Scribe clash not named settled.
- DeepSeek answers (23:50). One older source said it was retired; the fact wins.

## Waiting on Ambi

1. Yellow parade: keep or replace the second William James figure (lead).
2. Blackout tail: approve a separate re-encode job, or accept the grey tail.
3. Restart the live server.
4. Pissarro: Yellow keeps two different Pissarro paintings of one boulevard. Ambi's call.
5. Google balance: no top-up or spend decision on record.
6. Voice cap: ledger at $41.44 of $45. Raise before any new voice run.
7. Formula migration: go-ahead to move the run folder and change database ids (SW5).
8. Watch one Pizza master in full. No outside viewer on record has.

















































































# Sheet of 21:53 EAT, Fri 11 Dec 2026

## Changed since the last sheet

As of 21:53 EAT, Fri 11 Dec 2026. Last sheet: 19:49 EAT.

- **Pizza masters re-rendered.** RedSeal's 1080p render was restarted at 21:30 after a crop fault on ch6_s09 (the wide scroll covered the lamp cut-out). The lead says RedSeal is re-rendering (about 27 minutes). No finish on record. The lead also reports ch5_s05 had the same fault, already fixed.
- **OrangeSeal and YellowSeal are rendered and verified by the lead.** Sync checked by eye (lead, 20:54 and 21:21). OrangeSeal's blackout tail was flagged at 20:30 for a grey cast; the lead reports that this check was on RedSeal only.
- **Grey tail on RedSeal.** The lead found the last second of the blackout at luma about 5, not 0. The re-render at 21:30 may or may not address it. Not on record as fixed.
- **Voice spend.** Lead reports $1.43 for all three films (RedSeal $0.47, OrangeSeal $0.49, YellowSeal $0.00 rerun from cache plus the original $0.47). The main ledger is at $41.41 of a $45 cap (lead, 20:00).
- **YellowSeal parade.** The lead reports all five figures now stand upright (20:12). At 21:22 the lead reports four figures at mid-shot, with the fifth opening later.
- **Motion QA and listening check.** Queued at 21:25. Not on record as done.
- **Pull requests:** 60 merged at last sheet; now 72 PRs in the list, 60 to 131 merged after that. 0 open, 0 closed. Every PR still shows FAILURE and SKIPPED checks. Cause not on record.
- **Money:** $41.4145 over 14,197 calls (unchanged since last sheet). Inworld unchanged at $5.7659, last ok 11 Dec 19:46.
- **Rust:** 41,348 lines in 10 crates (was 40,521).
- **Mac load** (1, 5, 15 min): 41, 39, 34 (was 21, 25, 27).
- **Logged attempts:** 586 kept, 77 reverted, 52 inconclusive (was 582 kept).
- **Unchanged:** finish check 1 of 23. Whole-film runs 4 DONE, 4 FAILED, 24 HOLD. Rooms drawn 0. Decisions 0. APK files 1.
- **Correction to the last sheet:** the last sheet said Pizza films use the 1080p render with "a 31-min attempt that hung". That is from the worker's report and stands.

## What worked and what failed

**Worked (measured or judged by the named writer):**
- Pizza masters rendered at 1080p30 by the worker (18:24). Probe checks and range requests passed then.
- Voice and retime for all three Pizza films (lead, 19:45 to 20:12). Voice caller dry run cost $0.47 / $0.49 / $0.47 (V1, 18:27). Real voice cost is on record for RedSeal and OrangeSeal only.
- Sync held on OrangeSeal and YellowSeal by eye (lead, 20:54 and 21:21).
- Renderer hang fix claimed by S1 (17:34); the lead's render ran in a background job and did not stall (not stated as proven).
- Still QA: 131 beats to 23 sheets in 9.2 s (S1, 17:34).
- Cross-city remote link: 3 devices paired on a real Cloudflare address; logging one out left the others in (SW4, 19:22).
- Juju Lite readiness: Pizza films score 100 on the scorer (S3, 16:49; worker reports the old 61/69/74 were a counting fault).

**Failed or open:**
- PR #122 renderer deadlock: still reported by the worker (18:24). The lead's RedSeal and YellowSeal renders ran past a 30-minute background limit, which stopped RedSeal at 94% (20:00). Restarted with a 2-hour limit.
- Renderer speed target 5 times not met: 2.19 times raster, 1.69 times end to end (S1). Another lane (SW1) reports 1.4 to 1.6 times, bit-exact, with the harvest not faster (20:44).
- Cold harvest about 15 minutes a film (estimate, S2). Under 2 hours for three films not shown.
- Blackout tail on RedSeal not black: luma about 5 (lead, 20:29). Not on record as fixed.
- RedSeal ch6_s09 wide scroll covering the lamp cut-out (lead, 21:28). Re-render in progress.

**Ambi's refusals and verdicts (his sense, not softened):**
- 24 Nov: code-drawn storyboard frames "garbage". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". 36-palette sheet: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "very weak". Screen clutter "a mess". Agent spend "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen". "None of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- **Finish check:** 1 of 23 clauses true, so not done. The facts do not name the clause.
- **Whole-film runs, unchanged:** newest HOLD is ottoman12f (11:25). Newest FAILED is proof12c (09:47). strip-japan is DONE (60 s, 0.008751 US, 08:34).
- **Pizza films (21 minutes, 1080p30):**
  - RedSeal: re-render started 21:30, about 27 minutes. Not finished on record. Grey tail and ch6_s09 fix pending in it.
  - OrangeSeal: rendered 20:53, sync checked by eye 20:54.
  - YellowSeal: rendered by 21:21, sync checked by eye 21:21. Parade shows four figures at mid-shot (lead, 21:22).
- **Voice:** all three voiced and retimed (lead, 20:12). Quote fixes checked by eye on OrangeSeal only (19:45).
- **Stand-ins:** an Egyptian ostracon for the stone; a Met scroll, not the Tao Te Ching; a painted portrait for Castiglione; a Tuscan farmhouse; a Roberts Abu Simbel lithograph for the parade hero; a Hiroshige rain print replaced for the umbrella. Several web scans have no proven licence.
- **Pissarro:** Yellow keeps two different Pissarro paintings of one boulevard. Ambi's call.
- **Reviews:** frames are judged only by their writers. No outside review on record.

## Web app and rooms

- **Rooms drawn:** 0. Studio tests: 144 pass (V1, 18:27); 132 pass (SW4, 19:22). SW5 reports 226 passed, 5 skipped (20:44 entry, 21:23).
- **Juju Lite:** LAN video with seeking; cross-city link with per-device QR pairing (SW4). Calendar, Steps, Ideas launch buttons and agent menu checked at two widths by SW3 (20:20). The final full test run was not on record at the last sheet; SW5 reports 226 passed.
- **Launch 21m** on idea cards posts through the API and keeps its length (SW3, 20:20). Make-videos path was fixed by SW5 (21:23).
- **Live server (port 4800):** started 10 Dec. Lacks the timeline route until restarted. Worker and SW4 both said it must restart. No restart on record.
- **Still QA toggle:** not wired. Turning it off would mark films render-ready with no QA (SW5, 21:23).
- **Stage column:** raw "edit" on the Pizza rows (S3). Set to "Final QC" by the worker at 18:12.
- **Formula rename:** the temporary long-form name was retired by SW5 (21:23). Ids are `vid_<seal>_20m`; the run folder is to be migrated by the coordinator. Not on record as migrated.

## Mac app and APK

- One APK file built. No shipped build on record. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- Every listed PR shows FAILURE and SKIPPED checks. Cause not on record.
- Claims in PRs 62 to 131 and their commits: not tested.
- Nothing has run on a real phone.
- Rust: 41,348 lines in 10 crates. Skills: 60.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: last message 21:30 EAT. RedSeal re-render running (about 27 minutes from 21:30). Motion QA running on all three films (21:30).
- Worker (Tehuti): last message 18:24 in the messages on record.
- Sub-agents S1, S2, S3, V1, SW1, SW2, SW3, SW4, SW5: each reports pushed work and stopped. Not running on record.
- The fact count shows zero agent transcripts written in the last 10 minutes. The lead's messages show work to 21:30. The two do not agree.

## Money spent on services

Total $41.4145 over 14,197 calls (unchanged since last sheet).

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46. Voice for RedSeal $0.47, OrangeSeal $0.49. YellowSeal voice $0.47, rerun from cache $0.00 (lead).
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Google balance: −CA$4.67, read 09 Dec, not re-read. API voice and images blocked until above $0. No top-up on record.
- Main ledger: $41.41 of a $45 cap (lead, 20:00). Voice spend for all three films $1.43 (lead, 20:00).

## Broken, blocked or open

- Renderer deadlock: PR #122 binary hangs on a lock (worker, 18:24). Lead reports 30-minute background limit stopped RedSeal at 94% (20:00).
- RedSeal blackout tail not pure black: luma about 5 in the last second (lead, 20:29). Not on record as fixed.
- RedSeal ch6_s09 wide-scroll fault: re-render in progress (lead, 21:30).
- Live server: restart needed for the timeline route and the remote link.
- Bench video overwritten at 15:08 by a `--help` run. Not restored on record.
- Repeats: 16 swapped; 8 kept on purpose. Haremhab and Scribe clash from the 13:23 hash check is not named as settled.
- Quotes: checked by eye on OrangeSeal only (19:45). Red and Yellow quotes not on record as looked at in a still.
- End-of-film motion flag on each master: the worker reads it as a rounding edge, not fixed.
- Audio beds were not heard by anyone; measured and ear-checked only (ear score 90).
- Render sizes: masters at -16 LUFS; YouTube plays at -14.
- Remote link: quick mode changes address on restart. Final full test run not on record as passed.
- Lead reports motion QA and a listening check queued (21:25). Not on record as done.
- Pizza RedSeal master file not registered as a deliverable (SW3, 20:20).
- Not checked live: DeepSeek status (one source says retired). VPN provider (plan and PR 82 name different ones).

## Waiting on Ambi

1. **Restart the live server (port 4800).** Needed for the app to open the timelines and for the remote link.
2. **Google balance:** no top-up or spend decision on record.
3. **Voice cap:** main ledger at $41.41 of $45. Raise it further before any new voice run.
4. **Pissarro:** Yellow keeps two different Pissarro paintings of one boulevard. Left as his call.
5. **Watch the Pizza masters.** No viewer on record has judged a full master by eye outside the writers.
6. **Formula migration:** the coordinator needs a go-ahead to move `runs/pizza-20m` to `runs/longform-20m` and change the DB ids (SW5, 21:23).


















































































# Sheet of 19:49 EAT, Fri 11 Dec 2026

## Changed since the last sheet

As of 19:49 EAT, Fri 11 Dec 2026. Last sheet: 17:46 EAT.

- **Three Pizza masters rendered at 1080p30** (worker, 18:24). RedSeal 21:08.6, OrangeSeal 21:00.6, YellowSeal 20:54.7. Each file probes as 1920x1080, 30 fps, H.264 with AAC. Set to "Final QC" in the database. The worker checked them by eye (judged by the worker only).
- **Orange render stall fixed by workaround.** The PR #122 binary hangs on a lock. The worker rendered in resumable segments and recovered 2 stalls. The real fix is claimed by sub-agent S1 (17:34); not proven in a clean run.
- **Voice added to Pizza films** (worker, 19:26 to 19:45, through the purse). RedSeal voiced for $0.47, 124 calls OK. OrangeSeal voiced for $0.49, 22:49 long, readiness 100 (worker). YellowSeal voicing was in mixing at 19:45. Not confirmed done.
- **Fixes applied by the worker:** RedSeal pottery shard no longer half behind the woodcut (ch5_s05). OrangeSeal quote contrast darkened on four quote shots. Yellow umbrella cut-out fix was being planned at 19:31; not confirmed.
- **RedSeal 1080p render restarted at 19:31** with a pinned binary copy. About halfway at 19:45. Not finished.
- **Remote access built** (TEHUTI, 19:16 and 19:22, SW4). A cross-city link through Cloudflare, with one QR per device. Live test on a scratch server: 3 devices paired. A quick link changes its address on restart; only a named link keeps it. The final full test run was still going at 19:16; not on record.
- **Under-2-hour pipeline and still QA** (S2 17:28, S1 17:34). Still QA: 9.2 s for 131 beats. Renderer 2.19 times faster on raster. The 5 times target is not met.
- **Direct voice caller and retimer** (V1, 18:27). Dry run on the three films: $0.47, $0.49, $0.47. Not run live by V1. The main ledger is at $39.98 of a $40 cap, so a real run needs the $45 cap.
- **Juju Lite readiness** (S3, 16:49). Pizza films score 100 and "ready". The worker reports the old 61, 69, 74 were a counting fault.
- **Pull requests:** PRs 126 and 127 merged (15:30 and 16:43). PR 127 is the newest merged. PR list shows 0 open, 60 merged as at last sheet; the list now includes 123 to 127 merged after that. Every PR still shows FAILURE and SKIPPED checks. Cause not on record.
- **Money:** $41.4145 over 14,197 calls (was $39.9821 over 13,810). Inworld added 387 OK calls, last 11 Dec 19:46. Its total is $5.7659 (was $4.3336).
- **Rust:** 40,521 lines in 10 crates (was 38,453).
- **Mac load** (1, 5, 15 min): 21, 25, 27 (was 28, 44, 49).
- **Unchanged:** finish check 1 of 23. Whole-film runs 4 DONE, 4 FAILED, 24 HOLD. Rooms drawn 0. Decisions 0. APK files 1. Logged attempts 582 kept, 77 reverted, 52 inconclusive.

## What worked and what failed

**Worked (measured by the writer named):**
- Three 21-minute Pizza masters rendered at 1080p30, checked by the worker's eye. Motion check: every freeze is a planned blackout. One end-of-film flag on each, which the worker reads as a rounding edge (worker, 18:24).
- LAN check: health reachable, timeline 200, range requests 206 in 3.5 to 4.4 ms (worker, 18:24).
- Quote contrast on OrangeSeal: four quotes read clearly after the veil fix (worker, 19:45, by eye).
- Cross-city remote link: 3 devices paired on a real Cloudflare address; logging one out left the others in (SW4, 19:22).
- Still QA: 131 beats to 23 sheets in 9.2 s (S1, 17:34).

**Failed or open:**
- PR #122 renderer deadlocks on a background-image lock. The stack dumps show ffmpeg idle (worker, 18:24).
- Renderer speed target 5 times not met: 2.19 times raster, 1.69 times end to end (S1).
- Cold harvest about 15 minutes a film (estimate, S2). Under 2 hours for three films not shown.
- Voice caller V1 made no paid call. Its dry run is not a live proof.

**Ambi's refusals and verdicts (his sense, not softened):**
- 24 Nov: code-drawn storyboard frames "garbage". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". 36-palette sheet: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "very weak". Screen clutter "a mess". Agent spend "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen". "None of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- **Finish check:** 1 of 23 clauses true, so not done. The facts do not name the clause.
- **Whole-film runs, unchanged:** newest HOLD is ottoman12f (11:25). Newest FAILED is proof12c (09:47). strip-japan is DONE (60 s, 0.008751 US, 08:34).
- **Pizza films:** three 21-minute masters exist at 1080p30. RedSeal and OrangeSeal have voice (OrangeSeal per worker; RedSeal's mix step was running at 19:26). YellowSeal voice was in mixing at 19:45. The RedSeal 1080p render restarted at 19:31 and was about halfway at 19:45.
- **Stand-ins:** an Egyptian ostracon for the stone; a Met scroll, not the Tao Te Ching; a painted portrait for Castiglione; a Tuscan farmhouse; a Roberts Abu Simbel lithograph for the parade hero. Yellow's umbrella cut-out is from a Hiroshige rain print; a replacement was being sought. Several web scans have no proven licence.
- **Pissarro:** Yellow keeps two different Pissarro paintings of one boulevard. Ambi's call.
- **Reviews:** frames are judged only by their writers. No outside review on record.

## Web app and rooms

- **Rooms drawn:** 0. No web suite run since 5 Dec. Studio tests: 144 pass (V1, 18:27); 132 pass (SW4, 19:22).
- **Juju Lite:** LAN video with seeking; cross-city link with per-device QR pairing (SW4, TEHUTI 19:16). The final full test run was not on record at session end.
- **Live server (port 4800):** started 10 Dec. Lacks the timeline route until restarted. The worker and SW4 both say it must restart. No restart on record.
- **Stage column:** raw "edit" on the Pizza rows (S3). Set to "Final QC" by the worker at 18:12.

## Mac app and APK

- One APK file built. No shipped build on record. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- Every listed PR shows FAILURE and SKIPPED checks. Cause not on record.
- Claims in PRs 62 to 127 and their commits: not tested.
- Nothing has run on a real phone.
- Rust: 40,521 lines in 10 crates. Skills: 60. Still QA is not in the main binary yet; pods must rebuild after F3.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Worker (Tehuti): last message 19:45, OrangeSeal done, YellowSeal voicing in mixing, RedSeal render about halfway.
- Sub-agents S1, S2, S3, V1 and SW4: each reports pushed work and stopped. Not running on record.
- Lead: last message 12:00 EAT. Its 12:00 message is the only lead entry on record.
- The fact count shows zero agent transcripts written in the last 10 minutes. The messages show work to 19:45. The two do not agree.

## Money spent on services

Total $41.4145 over 14,197 calls (was $39.9821 over 13,810).

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec.
- Inworld: $5.7659, 1,056 ok, 2 failed. Last ok 11 Dec 19:46. Voice for RedSeal $0.47 and OrangeSeal $0.49 (worker).
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Google balance: −CA$4.67, read 09 Dec, not re-read. API voice and images blocked until above $0. No top-up on record.
- Main ledger: $39.98 of a $40 cap at 18:27 (V1). A real voice run needs the $45 cap.

## Broken, blocked or open

- Renderer deadlock: PR #122 binary hangs on a lock. Workaround in place; the real fix is claimed by S1 and not proven.
- RedSeal 1080p render: running from 19:31; not finished on record.
- YellowSeal voice mix and umbrella fix: not confirmed.
- Live server: restart needed for the timeline route and the remote link.
- Bench video overwritten at 15:08 by a `--help` run. Not restored on record.
- Repeats: 16 swapped; 8 kept on purpose. A Haremhab and Scribe clash from the 13:23 hash check is not named as settled.
- Quotes: checked by eye on OrangeSeal only (19:45). Red and Yellow quotes not on record as looked at in a still.
- End-of-film motion flag on each master: the worker reads it as a rounding edge, not fixed.
- Audio beds were not heard by anyone; measured and ear-checked only (ear score 90).
- Render sizes: masters at -16 LUFS; YouTube plays at -14.
- Remote link: quick mode changes address on restart. Final full test run not on record.
- Pull requests for branches from 16:49 to 19:22: PRs 123 to 127 merged; none for the V1 branch (lead to open).
- Not checked live: DeepSeek status (one source says retired). VPN provider (plan and PR 82 name different ones).

## Waiting on Ambi

1. **Restart the live server (port 4800).** Needed for F3 and the app to open the timelines and for the remote link.
2. **Google balance:** no top-up or spend decision on record.
3. **Voice cap:** the main ledger is at $39.98 of $40. A real voice run needs the cap raised to $45.
4. **Pissarro:** Yellow keeps two different Pissarro paintings of one boulevard (ch2_p32 and ch5_s04). Left as his call.
5. **Watch the Pizza masters.** No viewer on record has judged a full master by eye.



















































































# Sheet of 17:46 EAT, Fri 11 Dec 2026

## Changed since the last sheet

As of 17:46 EAT, Fri 11 Dec 2026. Last sheet: 15:44 EAT.

- **Orange master rendered.** The worker reports a 53.3-minute render with one stall recovered (17:25). A lock hang at shot ch3_s25 at 16:59 killed a run; the watchdog dropped the half-written segment and resumed. Motion check and contact sheets were starting at 17:25. No result on record.
- **Yellow render started** at 17:27, 5 of 142 shots done (worker). No result yet.
- **RedSeal:** a motion check was still running at 16:33 (worker). The 15:17 hang is not reported as cleared.
- **Readiness:** the worker's 16:49 scorer change moves Red, Orange and Yellow from 61, 69 and 74 to 100, "ready" (worker). The earlier "not ready" flag is superseded. Whether any render step reads this score is not on record.
- **Cleanout tool added** (worker, 16:49). On a copy of the database: 8 clutter rows archived, 3 films kept. The live database was not written. Running it live is the coordinator's call after the renders.
- **Three branches pushed, no pull request on record:** cleanout and readiness (16:49); under-2-hour harvest and stitch (17:28); renderer speed and still QA (17:34). Each branch's worker reports its own tests passing. None has run its full live path.
- **Renderer speed:** 2.19 times faster on raster, 1.69 times end to end (17:34, sub-agent S1). The 5 times target is not met.
- **Pull requests:** PRs 123 to 125 merged 13:50 to 14:36. PR 125 is the newest merged PR. PR list shows 0 open, 60 merged.
- **Mac load** (1, 5, 15 min): 28, 44, 49. Was 2, 3, 5.
- **Logged attempts:** 582 kept, 77 reverted, 52 inconclusive. Was 581, 76, 52.
- **Unchanged:** finish check 1 of 23. Whole-film runs 4 DONE, 4 FAILED, 24 HOLD. Rooms drawn 0. Decisions 0. APK files 1. 13,810 paid calls, $39.9821.

## What worked and what failed

**Worked (measured by the writer named):**
- Three Pizza masters compile at 1080p30 with 0 errors: Red 131 shots, 21:08.61; Orange 133 shots, 21:00.56; Yellow 142 shots, 20:54.69 (worker, 15:09).
- Text-free shots: Red 87.2%, Orange 83.8%, Yellow 85.0%. Small credit lines may count as text, so these may be low (worker).
- 16 repeated pictures across chapters were swapped and each was checked as a 16:9 frame. 8 deliberate repeats are kept and marked for review (worker, 15:09; corrected from 9).
- Juju Lite, Tehuti, 08:47 to 09:28: a 236 MB 1080p film seeks in 8.5 ms. A warm harvest rerun serves 6 of 6 from cache in 0.69 ms.
- Orange master finished rendering (17:25). Its quality is not judged on record.

**Failed or open:**
- RedSeal 1080p render hung at 119 MB from 15:17. Motion check started by 16:33. No clearance recorded.
- Orange render hit the lock hang at 16:59. The sub-agent S1 lock fix was logged at 17:34, after that hang. The fix is not proven by a clean run.
- Renderer speed target not met (above).
- Quote placement was checked by position only. No frame has been looked at.

**Ambi's refusals and verdicts (his sense, not softened):**
- 24 Nov: code-drawn storyboard frames "garbage". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". 36-palette sheet: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "very weak". Screen clutter "a mess". Agent spend "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen". "None of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- **Finish check:** 1 of 23 clauses true, so not done. The facts do not name the clause.
- **Whole-film runs, unchanged:** newest HOLD is ottoman12f (11:25, stopped at Pictures and form). Newest FAILED is proof12c (09:47, stopped at Render and mix). strip-japan is DONE (60 s, 0.008751 US, 08:34).
- **Pizza films:** three masters exist. Orange has a 1080p render (17:25). Red's render status is unclear (above). Yellow is rendering (17:27).
- **Voice:** none in any render. Timing is a 178 wpm dry run.
- **Stand-ins:** an Egyptian ostracon for the stone; a Met scroll, not the Tao Te Ching; a painted portrait for Castiglione; a Tuscan farmhouse. Several web scans have no proven licence. Three replaced Orange sources are still marked used.
- **Pipeline:** the under-2-hour harvest and stitch were checked on the Pizza films only in check mode. Never run live: anchor and cutout slots, a whole-film harvest, real BiRefNet mattes (sub-agent S2, 17:28). Cold harvest is about 15 minutes a film (estimate). Under 2 hours for three films is not shown.
- **Reviews:** frames are judged only by their writers. No outside review on record.

## Web app and rooms

- **Rooms drawn:** 0. No web suite run since 5 Dec. Studio tests 64 of 65 (08:52).
- **Juju Lite:** LAN video with seeking, six-candidate picker, QA sheets and a host option. The Mac side was checked. A second laptop has not been tested.
- **Ambi's stated goal:** watch on two laptops. The LAN check was written at 15:14 and is not run on record.
- **Approvals banner:** shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface. Not fixed on record.

## Mac app and APK

- One APK file built. No shipped build on record. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- Every listed PR shows FAILURE and SKIPPED checks. Cause not on record.
- Claims in PRs 62 to 125 and their commits: not tested.
- Nothing has run on a real phone.
- Rust: 38,453 lines in 10 crates. Skills: 60. The still-QA speed work is not in the main binary yet; pods must rebuild after the render.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Worker (Tehuti): last message 17:27, Yellow render running. Orange motion check running.
- Sub-agents S1, S2 and S3: last logs 16:49, 17:28 and 17:34. Each reports pushed work and stopped. Not running on record.
- Lead: last message 12:00 EAT.
- The fact count shows zero agent transcripts written in the last 10 minutes. The messages show work to 17:27. The two do not agree.

## Money spent on services

Total $39.9821 over 13,810 calls. Unchanged.

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Google balance: −CA$4.67, read 09 Dec, not re-read. API voice and images are blocked until it is above $0. No top-up on record.
- No paid call is on record for the Pizza masters or beds.

## Broken, blocked or open

- RedSeal 1080p render: hang at 119 MB since 15:17. No recovery on record.
- No 1080p MP4 is confirmed for any seal. Orange is the only finished master render on record.
- Live server: the worker says it must restart before the timeline route works. No restart on record.
- No voice in any film.
- Renderer stalls: the lock hang recurred at 16:59.
- Bench video overwritten at 15:08 by a `--help` run. Not restored on record.
- Repeats: 16 swapped; no re-scan on record. A Haremhab and Scribe clash from the 13:23 hash check is not named as settled.
- Quotes: no frame check.
- Readiness 100: worker's claim. Not checked against a render.
- Stage column shows a raw "edit" for the Pizza rows (sub-agent S3).
- Pull requests for the three 16:49 to 17:34 branches: none on record.
- Rust draws faint dust on empty beats (09:28). Open.
- Not checked live: DeepSeek status (one source says retired). VPN provider (plan and PR 82 name different ones).

## Waiting on Ambi

1. **Pissarro:** Yellow keeps two different Pissarro paintings of one Paris boulevard (ch2_p32 and ch5_s04). The worker kept both and left it as Ambi's call (15:09).
2. **Audio beds:** nobody has heard them. Measured only, and the ear tool scores them 90 with a note on the -16 LUFS target (worker, 15:09).
3. **Google balance:** no top-up or spend decision on record.

# Juju now

As of 08:12 EAT, Tue 22 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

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

## Counted by code

- Pull requests: 0 open, 58 merged, 2 closed
- Paid calls in the test ledger: 16528, $54.9726 in all {deepseek: 11.8918, openrouter: 12.726, google: 11.7224, inworld: 17.3784, unsettled: 0.966, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7698 ok, 111 refused or failed, last ok 22 Dec 07:39 EAT; openrouter 6048 ok, 120 refused or failed, last ok 22 Dec 03:06 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 2286 ok, 36 refused or failed, last ok 20 Dec 11:05 EAT; unsettled 0 ok, 32 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 54,500 lines in 11 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: none
- Newest film runs: 
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 16
- Logged attempts: 641 kept, 81 reverted, 55 inconclusive
- Mac load (1, 5, 15 min): [27, 27, 34]
- The live agent page did not answer, so running agents are unknown

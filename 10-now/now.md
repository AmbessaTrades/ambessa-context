# Juju now

As of 13:24 EAT, Wed 23 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 13:24 EAT, Wed 23 Dec 2026. Last sheet: 11:14 EAT.

- **Juju Lite 1.5.4 is live** since 12:36 on the Mac and the web address (TEHUTI, 12:49). Titles and covers asked for in the chat now come in the new look. A wish for a title no longer starts a film.
- **PR 302 (1.5.4) is merged** at 12:35, per the PR list. The count line still reads 1 open, 59 merged, 0 closed, so it lags.
- **PR 301, "Four new channels,"** is open, with checks reading FAILURE. No message says who opened it.
- **Film check:** 1 of 23 clauses true. The last sheet had not read it. Not done.
- **Lead (12:18):** cleared his own old work folders. The Mac has 26 GB free. The new Red film was never drawn. Its script and 317 pictures are still on the Mac. He runs nothing and starts nothing until Ambi names the next step.
- **Film engine rebuilt** from today's code in 1.5.4. A missing picture now stops the film and names the picture. It no longer draws a hole (TEHUTI, 12:55, reported).
- **Chat reply time** fell from 44 s to 6 to 11 s (TEHUTI, 12:55, reported).
- **Mac load:** 62, 55, 37 (was 194, 131, 79). Zero transcripts in the last 10 minutes, unchanged.
- **Spend:** unchanged, $54.9726 over 16,528 calls.

## What worked and what failed

"Reported" means the lead, a worker, MUNGURA or TEHUTI said it. "Measured" means a test or count named in the material.

**Worked (reported)**
- 1.5.2, 1.5.3 and 1.5.4 are live. The live app was looked at as both users, on three sizes: no errors, no broken pictures (TEHUTI, 10:20 and 12:49).
- Privacy test 46 of 46. Landing check: 24 test files, nothing newly red (TEHUTI, 12:49).
- Full film-check run on the films branch: 1,261 green (TEHUTI, 12:25). These are checks, not a finished film.
- Eye review of the test frames: 32 refused, down from 55 (TEHUTI, 12:25).
- Chat titles and covers took 3 to 11 s each on a practice copy (TEHUTI, 12:55).
- The five covers Ambi approved lead Ideas in 1.5.3 (TEHUTI, 10:24).

**Failed or not proven**
- Orange stopped at 155 lines when one line found no fitting picture (TEHUTI, 12:25). Repaired. Not finished.
- Idea step: blind readers 73% and 57% against an 80% bar. Switched off (TEHUTI, 08:07).
- Title study on Ambi's 337 films: titles with 2 to 5 loud words hit 27 in 100. Blind readers could not tell hits from flops (33 of 100 pairs) (TEHUTI, 08:31).
- Cover guard caught 4 of 13 refused pictures. It is a tripwire, not a gate (TEHUTI, 08:46).
- Sweep of 35 wide test files: 782 passed, 75 red in 20 files the land check had skipped. No baseline recorded, so whether any red is new is not proven (MUNGURA, 12:33).
- Studio review, read in code and not run: a restart could mark a rendering film as failed. Bracketed place names such as "Myanmar (Burma)" may be refused (TEHUTI, 08:34).

**Refused by Ambi, in his sense**
- 6 Dec: a one-minute depiction "very weak."
- 8 Dec: Juju Lite films "such terrible slop."
- 9 Dec: the teacup film "the worst video I've ever seen."
- 12 Dec: pictures did not match the spoken line.
- 20 Dec: no AI-generated thumbnails.
- 22 Dec: covers "ugly" and "sit dark on dark"; screens "stupid artefact stuff and goofy."

**Ambi's decisions**
- "Just ship" (1.5.3). "Finish it and ship quick" (relayed 12:25). "Stop it all" (10:07).

## App engine and films

- No whole film is on disk. Finish check: 1 of 23 clauses true. No run is listed as newest.
- The film road has been in main since 1.5.3 (10:13). The engine was rebuilt from today's code in 1.5.4. The engine before it was from 15 Dec and drew a hole where a picture was missing.
- **Orange** (test film O-143-W1): at 12:25 it had a picture for nearly every line. Its session ended during the final search and sound step. Not shipped.
- **Red:** the lead reports the new Red film was never drawn (12:18). The 09:31 report of Red still searching is older.
- **Yellow:** last report (09:31) is still searching for pictures. Nothing newer.
- The films chat expected the first full film from the new film maker at 13:15 to 13:45. Not confirmed.
- Maps and body pictures: 8 of each, drawn by code (08:27).
- Speed: 166 tests pass. Not measured on a whole film.
- Five older film tests were red at 20:03 on 22 Dec. No fix reported.
- Yellow pack: 15 of 120 pictures come from a national library under commercial-use terms. Not cleared.

## Web app and rooms

- Rooms drawn: 0. Decisions: 0.
- Chat wishes for titles and covers answer in the new look (1.5.4).
- The Ideation Lead may still show older titles beside its answer (TEHUTI, 09:49). Not rechecked.
- The "New titles & covers" button still uses the old look (TEHUTI, 10:24). Not rechecked.
- Five approved covers lead Ideas. Nine covers are not judged and not in the app. 46 films have no cover (08:31).
- Look: on a practice copy the whole app uses one letter family and one scale (22 Dec, 21:03). It goes live only after Ambi sees old beside new. No report since.
- Videos room: three faults at 20:08 on 22 Dec (finished-state, "goes out" label, first-visit counts). No fix reported.
- The 09:43 review left one fault in the app's data open. Details are withheld by rule. Repair proposed, not applied, not tested.
- Make Film, covers and the app are not public.

## Mac app and APK

- Juju Lite 1.5.4 is live on the Mac and the web address (TEHUTI, 12:49). 1.5.3 was live from 10:14.
- APK: 1 built. No run on a phone. Not tested.
- Phone link: a Mac connection shows in the Claude phone app as "Mac - AUH" (worker, 08:39). Chats run inside T3 do not show there (measured, 08:38). The worker reports the link runs without permission prompts.
- Claude Duet cannot reach the lead until Ambi opens it and allows messages (worker, 09:05).
- The worker installed the wrong app (Duet Display) and moved it to the Trash.
- GitHub checks read FAILURE on PRs 299 to 302. The cause is not verified.
- The backup job has failed since 10 Dec.
- Unfinished branches, none live: v153/always-on, v153/channels, v152/speed-2 (TEHUTI, 10:20).

## Agents running now

- 0 transcripts written in the last 10 minutes. The live agent page did not answer, so running agents are unknown.
- Lead: nothing running (12:18).
- Ambi's "stop it all" (10:07) stopped the builder lane. The builder lane closed at 10:20. The films lane closed at 09:31. The covers lane closed at 08:31.
- The Orange session ended mid-search (12:25). No new session reported.
- Cloud Orchestrator: the worker said it would send Duet a status when its current step is done (09:05). No status reported since.
- Claude sign-in ran out during runs (09:31). Renewal not reported.
- Weekly Claude allowance is low. It resets 26 Dec, about 15:00 EAT (last sheet).

## Money spent on services

Total $54.9726 over 16,528 calls. Unchanged since the last sheet.

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT).
- DeepSeek $11.8918 (7,698 ok, 111 failed; last ok 22 Dec 07:39 EAT).
- OpenRouter $12.726 (6,048 ok, 120 failed; last ok 22 Dec 03:06 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.966 (32 failed, none ok). Lead-test $0.00 (3 failed).
- The shared meter at the 55 USD cap refused a call on 22 Dec at 08:30. Not reported fixed.
- Stripe needs Ambi's own sign-in. Not created.

## Broken, blocked or open

- No whole film. Orange, Red and Yellow are not finished.
- The first full film from the new film maker is not confirmed.
- Nine covers are unjudged. 46 films have no cover. The guard is only a tripwire.
- 75 red tests in skipped files. No baseline.
- Studio review: restart and bracketed-place findings open.
- One app-data fault open. Repair not applied.
- PR 301 is open and failing.
- Rule conflict: "no more image generation" against the 20 Dec thumbnail decision and the covers.
- Wikimedia: Ambi has not said whether Juju may give the public channel page.
- Public page: a private news line reached a chat that feeds the page (worker, 08:39). The worker moved that chat to the private list (09:17). Not checked on the page.
- Ideation Lead old titles and the old "New titles & covers" button: not rechecked.

## Waiting on Ambi

1. Say where to go next. The lead starts nothing until you do (12:18).
2. Judge the nine unjudged covers. Yes or no on new pictures.
3. Rule on "no more image generation" against the thumbnail decision.
4. Yes or no: keep private plans off the public page (worker, 08:52).
5. Renew the Claude sign-in (`claude auth login`).
6. Open Claude Duet, send the connect message, then tap "Always allow messages."
7. Judge the test films once drawn, Orange first.
8. Decide the backup job, the Stripe sign-in, the Yellow licence, and whether Wikimedia gets the page.
9. Say "back" if 1.5.4 is wrong. Otherwise nothing is asked.
10. Empty the Trash of the wrong app (Duet Display).

## Counted by code

- Pull requests: 1 open, 59 merged, 0 closed
- Paid calls in the test ledger: 16528, $54.9726 in all {deepseek: 11.8918, openrouter: 12.726, google: 11.7224, inworld: 17.3784, unsettled: 0.966, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7698 ok, 111 refused or failed, last ok 22 Dec 07:39 EAT; openrouter 6048 ok, 120 refused or failed, last ok 22 Dec 03:06 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 2286 ok, 36 refused or failed, last ok 20 Dec 11:05 EAT; unsettled 0 ok, 32 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 55,746 lines in 12 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: none
- Newest film runs: 
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 661 kept, 84 reverted, 56 inconclusive
- Mac load (1, 5, 15 min): [62, 55, 37]
- The live agent page did not answer, so running agents are unknown

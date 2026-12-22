# Juju now

As of 20:37 EAT, Tue 22 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 20:37 EAT, Tue 22 Dec 2026. Last sheet: 16:27 EAT, same day. Times EAT.

- **Facts (20:37):** paid calls 16,528, spend $54.9726. Unchanged since 16:27. Pull requests: 0 open, 59 merged, 1 closed (was 58 merged, 2 closed). Main head now 997abc47e (19:44). Finish check 1 of 23. Whole-film runs on disk: none. Rooms drawn: 0. Decisions: 0.
- **Mac load (20:37):** 72, 67, 55 (was 14, 12, 11). Transcripts written in last 10 minutes: 18 (was 0). The live agent page did not answer. Running agents unknown.
- **Juju Lite 1.5.0:** merged to main as PR #297 at 18:54 (merge commit 065a8d54e). Not live. Ambi's own yes is still needed to go live. Two reviewers (Neon, Sonnet) report CLEAN on head a9eda1068. GitHub checks did not run (account billing). Testing was local.
- **Juju Lite 1.5.1 (title maker):** merged to main as PR #298 at 16:44 UTC. Not wired into the app. Ideas room is next. Two reviewers report CLEAN on 80309e71c (TEHUTI, 19:45). A person must read every title. The filter is a test list, not every wording.
- **Ambi's two open questions (TEHUTI, 19:10 and 19:45):** yes or no on 1.5.0 go-live; yes or no on the new Videos room.
- **Title filter (TEHUTI, 19:10 and 19:50):** refuses 87 harmful test lines, passes 36 harmless ones. Ambi's title "Die While Awake Tonight & Nothing Can Ever Control You Again" is now refused. Ambi should check that wording.
- **Juju's eye (TEHUTI, 19:25 and 19:30):** a program now opens each found picture before a film may use it. Committed on v150/films (566d9d5e7), not pushed. Too strict: 22 of 64 good frames refused in a blind read. Some wrong pictures still pass.
- **Film plan step (TEHUTI, 20:03):** cinema_plan.py built and committed on v150/films with 32 tests passing. No full film rendered. Five older tests still red.
- **Films:** the lead's order is three full films (Red, Orange, Yellow) by Juju's own path, no Inworld. No finished film yet. Orange was still searching for pictures at 20:34. Yellow not started.
- **Covers (TEHUTI, 18:51, 20:06):** m2 covers 5 to 7 lettered and judged strong by the writer. m3 covers 1 to 9 drawn, not vision-checked. Drawings 10 to 12 queued or unknown. Dress pass not confirmed. Delivery was due 21:00.
- **Videos room review (TEHUTI, 20:08):** three faults found in the room on branch v150/room-videos-A at 5ab8e53e2. No code changed. Fix not done.
- **Corrected:** the 16:27 sheet said the title-voice faults were open. Those are now closed in 1.5.1 per TEHUTI at 19:45 and 19:50 (two reviewers CLEAN). The filter is still a test list only.
- **Dropped:** the 15:18 withdrawal of the 1.5.0 yes, now superseded by the 18:54 merge. The 16:21 fault list for 1.5.0 is superseded by the 18:42 and 18:54 repairs, which were reviewed clean.

## What worked and what failed

"Reported" means the lead, a worker, TEHUTI or a reviewer said it. Ambi has judged nothing new in these sheets except the items below.

**Worked (reported)**
- Juju Lite 1.5.0 merged to main (PR #297). Reviews by Neon and Sonnet CLEAN on a9eda1068. Six planted faults caught. Real shelf on a copy 6 of 6 films, 18 of 18 covers (TEHUTI, 18:54).
- Juju Lite 1.5.1 title maker merged (PR #298). 26 tests pass. 70 of 70 planted faults caught. 87 harmful lines refused, 36 harmless pass (TEHUTI, 19:50).
- Film plan step: 32 tests pass. Cuts land a median 0.40 s before their line on a 15-cut sample (TEHUTI, 20:03).
- Shelf-sync faults fixed on the web shelf; the studio now records which film is current (TEHUTI, 18:41).
- Seeing check of found pictures: 60 offline tests pass. Planted bad pictures refused by Sonnet and Haiku (TEHUTI, 19:25).
- Films lead repaired the film road: finder uses pictures already on the table; checker refuses vague picks (TEHUTI, 19:30).

**Failed or refused**
- 22 Dec 15:18, Ambi: Juju Lite 1.5.0 is a downgrade. (Superseded by the 18:54 merge; the go-live question is still open with Ambi.)
- Earlier refusals on record (his sense, not softened): 6 Dec a one-minute depiction "very weak"; 8 Dec Juju Lite films "such terrible slop"; 9 Dec the teacup film "the worst video I've ever seen"; 12 Dec pictures did not match the spoken line; "no more image generation" (undated); 20 Dec no AI-generated thumbnails; 22 Dec last night's covers "ugly" and the screens "stupid artefact stuff and goofy". Ambi rated the tiger painting 7 of 10 (TEHUTI, 18:51).
- Ambi on the cover look (reported, 20:06): red and orange covers "sit dark on dark", shapes look cut out, letters squeezed, colours do not pop.
- Old approver passed all 547 found pictures unseen. A 2020 EU-leaders press photo ran under a line about cotton (TEHUTI, 19:30). Replaced by the seeing check.
- Seeing check too strict: 22 of 64 good frames refused. Some bad pictures still pass (a wrong studio for Hilma af Klint, a Max Müller page, a mural) (TEHUTI, 19:30).
- Red film kept only 5 of 8 "shows", under the bar (TEHUTI, 19:30).
- Title filter: harmful titles were slipping (for example "Fear Not, KILL YOURSELF") until the clause-boundary fix (TEHUTI, 19:50). Fixed per two readers.
- Videos room: "Finished" shows on films with a step still running; "goes out" shows with no date; first-visit counts disagree with the server (TEHUTI, 20:08). Not fixed.
- Game of sorts in the shelf: an old film could come back to the shelf if clearing ran early (TEHUTI, 18:25). Repaired; the archive button now clears the film it sees (18:54, 19:10).
- A gh call with an empty number overwrote the text of PR #297 for about ten minutes; restored (TEHUTI, 19:45).

## App engine and films

- Whole-film runs on disk: none. Finish check 1 of 23.
- Three full films ordered by Ambi (Red R-143-W1, Orange O-143-W1, Yellow Y-143-W1), by Juju's own path, no Inworld, in the locked look. Status at 20:34: none finished. Orange was still searching for pictures. Yellow not started.
- Film plan step built (cinema_plan.py, committed on v150/films, 32 tests pass). No full film rendered. Motion not measured.
- Five older tests newly red; one traced to another helper's half-saved edit; rest unresolved (TEHUTI, 20:03).
- Seeing check on found pictures committed on v150/films (566d9d5e7), not pushed (TEHUTI, 19:25).
- Title maker merged (1.5.1). Not wired into the Ideas room yet.
- Bank of turn-around lines and craft words for the three channels (TEHUTI, 18:32): 90 lines, 15 ways of making more, 25 craft words. Candidates only. Nothing wired into the app.
- Wikimedia contact: Ambi has not said whether Juju may give Wikimedia the public channel page as its contact (200 queries a minute instead of 10). Open.

## Web app and rooms

- Facts count 0 rooms drawn and 0 decisions.
- Videos room on branch v150/room-videos-A (5ab8e53e2). Ambi must say yes or no to it (TEHUTI, 19:10, 19:45). Three faults found at 20:08; repairs not done.
- Ideas room: title maker is not wired in yet.
- Ideas cover switches still sit on cards (TEHUTI, 14:23). Not reported fixed.
- Make Film, covers and the app are not public.

## Mac app and APK

- Juju Lite 1.5.0: merged to main (PR #297, 18:54). Not live. Go-live needs Ambi's yes. Restart would happen once; 1.4.3 can be restored (TEHUTI, 19:50).
- Juju Lite 1.5.1 title maker merged to main (PR #298). Not wired into the app.
- APK: 1 built. No run on a phone. Not tested.
- No Mac app build on record.
- Checks: GitHub checks fail on account billing. Every pull request from 236 to 298 reads FAILURE or SKIPPED. Local testing used instead.
- Backup: all code is saved to private GitHub (TEHUTI, 15:18). Pushes of unpushed branches started at 14:23; result not confirmed.
- Juju Lite 1.5.1 title filter refuses "Die While Awake Tonight & Nothing Can Ever Control You Again" (TEHUTI, 19:10).

## Agents running now

- Count unknown. 18 transcripts written in the last 10 minutes at 20:37. The live agent page did not answer.
- Films lead: Orange film searching for pictures (20:34). Yellow not started.
- Covers chat: m3 covers 10 to 12 queued; dress pass not confirmed; vision check of m3 renders not done (20:06).
- Videos room fixer: repairs for three faults not reported as started (20:08).
- Title maker wiring: not started; Ideas room is next (19:45).
- Seeing check: committed, not pushed; too strict, pending tuning (19:30).

## Money spent on services

Total $54.9726 over 16,528 calls. Unchanged since 16:27.

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT).
- DeepSeek $11.8918 (7,698 ok, 111 failed; last ok 22 Dec 07:39 EAT).
- OpenRouter $12.726 (6,048 ok, 120 failed; last ok 22 Dec 03:06 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT).
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.966 (32 failed, none ok). Lead-test $0.00 (3 failed).
- Shared money meter refused a call at 08:30: 54.97 of 55 USD used. Stops the cheap writer for every lane. Not reported fixed.
- Stripe needs Ambi's own sign-in; not created.

## Broken, blocked or open

- Juju Lite 1.5.0 merged but not live. Go-live waits on Ambi.
- Juju Lite 1.5.1 title maker: not wired into the app. A person reads every title.
- Title filter: a test list, not every wording. Ambi's own title is refused; he should check the wording.
- Videos room: three faults open (finished-state, goes-out label, first-visit counts), no fix applied.
- Seeing check: too strict (22 of 64 good refused), some bad pictures pass.
- No whole film on disk. No finished one of Red, Orange or Yellow. No phone run. No live Make Film run.
- Covers m3: 1 to 9 drawn, not vision-checked; 10 to 12 not confirmed; dress pass not confirmed; the 21:00 delivery was not reported done.
- Shared money meter at the 55 USD cap: cheap writer stopped for all lanes.
- Pull request checks failing; GitHub payments blocking runs.
- Five older film tests red.
- Backup job failed since 10 Dec. Open with Ambi.
- Licence: the Yellow film's upload pack says 15 of 120 pictures come from a national library with commercial-use conditions. Not cleared.
- Rule conflict: "no more image generation" against the 20 Dec thumbnail decision and the covers.

## Waiting on Ambi

1. Yes or no: go live with Juju Lite 1.5.0 (merged, app restarts once; 1.4.3 can be restored) (TEHUTI, 19:10, 19:50).
2. Yes or no: is the new Videos room the one (TEHUTI, 19:10, 19:45).
3. Check the wording of his title "Die While Awake Tonight & Nothing Can Ever Control You Again"; the filter now refuses it (TEHUTI, 19:10).
4. Cover look: judge m2 verdicts and m3 when drawn; yes or no on the flat black body with blue line; his choice of number (20:06, 16:25).
5. Yes or no on the Orange and Yellow covers. Yellow is not posted. Orange is not approved.
6. Whether Juju may give Wikimedia the public channel page as its contact (20:34).
7. Choose one price idea. No page is built until he says yes (08:12).
8. Confirm the 20K a month offer target and the 20 to 30 dollar monthly target with DeepSeek V4.1 Flash as runner. Not decided.
9. Record or confirm the voice choice. The Drama 3 test on his A100 is not reported done.
10. Rule on "no more image generation" against the thumbnail decision and the picture plan.
11. Decide on the backup job.
12. Watch and judge the three full films once drawn.
13. Stripe sign-in.

## Counted by code

- Pull requests: 0 open, 59 merged, 1 closed
- Paid calls in the test ledger: 16528, $54.9726 in all {deepseek: 11.8918, openrouter: 12.726, google: 11.7224, inworld: 17.3784, unsettled: 0.966, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7698 ok, 111 refused or failed, last ok 22 Dec 07:39 EAT; openrouter 6048 ok, 120 refused or failed, last ok 22 Dec 03:06 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 2286 ok, 36 refused or failed, last ok 20 Dec 11:05 EAT; unsettled 0 ok, 32 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 54,500 lines in 11 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: none
- Newest film runs: 
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 18
- Logged attempts: 648 kept, 83 reverted, 56 inconclusive
- Mac load (1, 5, 15 min): [72, 67, 55]
- The live agent page did not answer, so running agents are unknown

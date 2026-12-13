# Juju now

As of 00:34 EAT, Mon 14 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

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

## Counted by code

- Pull requests: 0 open, 60 merged, 0 closed
- Paid calls in the test ledger: 14779, $43.4605 in all {deepseek: 11.1549, openrouter: 12.368, google: 11.7224, inworld: 7.7906, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7340 ok, 23 refused or failed, last ok 11 Dec 23:50 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 1581 ok, 6 refused or failed, last ok 13 Dec 23:42 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 51,939 lines in 10 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: none
- Newest film runs: 
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 601 kept, 77 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [5, 8, 7]
- The live agent page did not answer, so running agents are unknown

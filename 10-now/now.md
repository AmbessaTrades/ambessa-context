# Juju now

As of 16:29 EAT, Sun 13 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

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

## Counted by code

- Pull requests: 0 open, 60 merged, 0 closed
- Paid calls in the test ledger: 14659, $42.7546 in all {deepseek: 11.1549, openrouter: 12.368, google: 11.7224, inworld: 7.0847, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7340 ok, 23 refused or failed, last ok 11 Dec 23:50 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 1461 ok, 6 refused or failed, last ok 12 Dec 16:39 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 49,651 lines in 10 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: none
- Newest film runs: 
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 598 kept, 77 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [2, 4, 10]
- The live agent page did not answer, so running agents are unknown

# Juju now

As of 14:28 EAT, Sun 13 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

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

## Counted by code

- Pull requests: 3 open, 57 merged, 0 closed
- Paid calls in the test ledger: 14659, $42.7546 in all {deepseek: 11.1549, openrouter: 12.368, google: 11.7224, inworld: 7.0847, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7340 ok, 23 refused or failed, last ok 11 Dec 23:50 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 1461 ok, 6 refused or failed, last ok 12 Dec 16:39 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 49,651 lines in 10 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: none
- Newest film runs: 
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 597 kept, 77 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [11, 10, 11]
- The live agent page did not answer, so running agents are unknown

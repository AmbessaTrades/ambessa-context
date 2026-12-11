# Juju now

As of 21:53 EAT, Fri 11 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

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

## Counted by code

- Pull requests: 0 open, 60 merged, 0 closed
- Paid calls in the test ledger: 14197, $41.4145 in all {deepseek: 11.1336, openrouter: 12.368, google: 11.7224, inworld: 5.7659, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7287 ok, 23 refused or failed, last ok 29 Nov 02:25 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 1056 ok, 2 refused or failed, last ok 11 Dec 19:46 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 41,348 lines in 10 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 586 kept, 77 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [41, 39, 34]
- The live agent page did not answer, so running agents are unknown

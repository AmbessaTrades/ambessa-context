# Every sheet, newest first

The last 84 two-hour sheets. Older ones are in the git history of this file.

---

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



# Sheet of 15:44 EAT, Fri 11 Dec 2026

## Changed since the last sheet

As of 15:44 EAT, Fri 11 Dec 2026. Last sheet: 13:42 EAT, 11 Dec.

- **Three 21-minute timelines:** Red 131 shots, 21:08.61. Orange 133 shots, 21:00.56. Yellow 142 shots, 20:54.69. Each compiles at 1080p30 with zero errors (worker, 15:09).
- **Correction:** the worker's "zero duplicates" on Red (13:37) was wrong. A crop-proof scan found 16 repeated pictures across chapters. All 16 were swapped and checked by eye (worker, 15:09).
- **Audio beds:** built for each seal. Measured at -16.0 LUFS, peaks -1.9 to -2.1 dBTP, exact length. A 2.75 s gap was cut. Nobody has listened. The worker's ear tool scores them 90. The worker says the -16 is 2 LU off its -14 film target, by design.
- **RedSeal 1080p render: hung.** Started 15:12 on the build from PR 122. The file stopped at 119 MB at 15:17. The renderer used 0% CPU for 26 minutes (worker, 15:43). The worker is inspecting it.
- **Bench video overwritten by accident.** A `--help` run wrote a 24-second bench render over a benchmark file (worker, 15:08). Not restored on record.
- **Juju Lite merges:** PRs 118 to 122 merged 08:55 to 13:48 EAT. They cover Range streaming, LAN host, the 6-candidate picker, the direct compiler and a long-render stderr deadlock fix (PR 122).
- **Mac load** (1, 5, 15 min): 2, 3, 5. Was 9, 9, 8.
- **Unchanged:** 0 PRs open, 60 merged. Finish check 1 of 23. Whole-film runs 4 DONE, 4 FAILED, 24 HOLD. Rooms drawn 0. Decisions 0. APK files 1. 13,810 paid calls, $39.9821.

## What worked and what failed

**Worked (measured by the writer named):**
- Shots with no words: Red 87.2%, Orange 83.8%, Yellow 85.0% (worker). Small credit lines may count as text, so these may be low.
- 8 deliberate repeats are kept and marked for review (worker; corrected from 9).
- Juju Lite, Tehuti, 08:47 to 09:28: a 236 MB 1080p film seeks in 8.5 ms. A warm harvest rerun serves 6 of 6 from cache in 0.69 ms. The breath frame goes from 18,037 bright pixels to 2.

**Failed or open:**
- RedSeal 1080p render hung (above). Earlier stalls: one-piece render stalled twice (worker, 13:21); an Orange chunk stalled and recovered in 8 s (Tehuti, 12:25).
- Readiness scores 61, 69 and 74 read "not ready". The worker says an old check counts shots as missing, and the render does not check the score. Whether it blocks render is not confirmed.
- Quote placement was checked by position only. No frame has been looked at.

**Ambi's refusals and verdicts (his sense, not softened):**
- 24 Nov: code-drawn storyboard frames "garbage". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". 36-palette sheet: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "very weak". Screen clutter "a mess". Agent spend "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen". "None of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in FACTS.

## App engine and films

- **Finish check:** 1 of 23 clauses true, so not done. FACTS do not name the clause.
- **Whole-film runs, unchanged:** newest HOLD is ottoman12f (11:25, stopped at Pictures and form). Newest FAILED is proof12c (09:47, stopped at Render and mix). strip-japan is DONE (60 s, 0.008751 US, 08:34).
- **Pizza films:** three timelines exist. No MP4 of any seal is on record. Orange and Yellow renders have not started on record.
- **Earlier RedSeal work (lead, 12:00):** chapters 5 to 7 are 35 beats over 415.5 s. Judged from two 720p samples. 19 of the 35 beats were never rendered. No later render covers them.
- **OrangeSeal chapters 1 and 2:** three 720p preview parts, 0 motion faults. Judged by eye by the worker (13:20). Three replaced sources are still marked used.
- **Voice:** none in any render. Timing is a 178 wpm dry run.
- **Stand-ins:** an Egyptian ostracon for the stone; a Met scroll, not the Tao Te Ching; a painted portrait for Castiglione; a Tuscan farmhouse. Several web scans have no proven licence.
- **Reviews:** frames judged only by their writers. No outside review on record.

## Web app and rooms

- **Rooms drawn:** 0. No web suite run since 5 Dec. Studio tests 64 of 65 (08:52). Full run not on record.
- **Juju Lite:** LAN video with seeking, six-candidate picker, QA sheets and a host option. The Mac side was checked. A second laptop has not been tested.
- **Ambi's stated goal:** watch on two laptops. The worker wrote a LAN check at 15:14. It has not been run on record.
- **Approvals banner:** shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface. Not fixed on record.

## Mac app and APK

- One APK file built. No shipped build on record. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- Every listed PR shows FAILURE and SKIPPED checks. Cause not on record.
- Claims in PRs 62 to 122 and their commits: not tested.
- Nothing has run on a real phone.
- Rust: 38,453 lines in 10 crates. Skills: 60.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Worker: last message 15:43 EAT. Inspecting the hung RedSeal render.
- Tehuti: last day-log entry 15:15 EAT. RedSeal render started; LAN and verify scripts written.
- Lead: last message 12:00 EAT.
- Zero agent transcripts written in the last 10 minutes.

## Money spent on services

Total $39.9821 over 13,810 calls. Unchanged.

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Google balance: −CA$4.67, read 09 Dec 10:39, not re-read. API voice and images are blocked until it is above $0. No top-up on record.
- No paid call is on record for the Pizza masters or beds.

## Broken, blocked or open

- RedSeal 1080p render hung at 119 MB since 15:17. No recovery on record.
- No 1080p MP4 exists for any seal.
- Live server: the worker says it must restart before any render. The timeline route returned Not Found at 14:32. A 14:33 entry says it serves the rows. No restart on record.
- No voice in any film. The Google balance below $0 blocks API voice and images.
- Renderer stalls and time caps. The stall recurred on the patched build.
- Duplicates: 16 swapped after the scan. No re-scan on record. The Haremhab and Scribe clash from the 13:23 hash check is not named in the swap list and is not on record as settled.
- Unlicensed or unproven picture sources (above).
- Quotes: no frame check.
- Bench video overwritten and not restored.
- Rust draws faint dust on empty beats (Tehuti, 09:28). Open.
- Not checked live: DeepSeek status (one source says retired). VPN provider (plan and PR 82 name different ones).

## Waiting on Ambi

1. Which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. A replacement voice for the banned Inworld voice. No listen on record.
4. Google balance: no top-up or spend decision on record.
5. The lead's 10 Dec setup plan: no decision on record.
6. Pissarro: Yellow keeps two different Pissarro paintings of one Paris boulevard. The worker left it as Ambi's call.
7. The Pizza audio beds: nobody has heard them.




# Sheet of 13:42 EAT, Fri 11 Dec 2026

## Changed since the last sheet

As of 13:42 EAT, Fri 11 Dec 2026. Last sheet: 11:37 EAT, 11 Dec.

- **RedSeal full compile:** the worker reports 131 shots, 21:08.61, zero duplicate primaries by path or perceptual hash (13:37). This replaces the 137-shot count on the last sheet.
- **YellowSeal and OrangeSeal:** the worker reports both compile with zero errors (13:40). Compile only. No full render.
- **Duplicate check:** the worker reports a second check (ORB) found repeats that the hash missed. It is running on RedSeal and YellowSeal (13:42). Result not on record.
- **RedSeal chapters 5 to 7:** the lead reports 35 beats over 415.5 s, zero errors (12:00). He judged them from two 720p sample renders. A 5-minute cap cut one render at 186 of 232 s (11:47). The 96-second parade was never rendered end to end.
- **Correction:** the last sheet said the lead re-queued at 360p. The lead's 11:30 message says the renderer has no 480p mode, so he recompiled at 720p.
- **OrangeSeal chapters 1 and 2:** the worker reports 39 shots, 367.64 s, merged, zero errors. Three 720p parts rendered; the motion check found 0 faults. The worker judged the frames by eye (13:20).
- **Renderer:** the worker reports a 51-shot render died in a stall (12:42). A one-piece render stalled twice (13:21). Renders now go in six short pieces with a stall watchdog.
- **OrangeSeal check render, Tehuti (12:25):** one chunk stalled and recovered in 8 seconds. QA sheets were rebuilt and viewed by Tehuti. Two chapter 3 faces were brightened. One chunk re-render is queued and has not landed. The sheets are not rebuilt and the faces are not checked.
- **Mac load** (1, 5, 15 min): 9, 9, 8. Was 47, 37, 30.
- **Unchanged in FACTS:** 0 PRs open, 60 merged. Newest commit on main 09:31, 11 Dec. 4 whole-film runs DONE, 4 FAILED, 24 HOLD; newest is still ottoman12f (11:25). Finish check 1 of 23. Rooms drawn 0. Decisions 0. APK files 1. 13,810 paid calls, $39.9821.

## What worked and what failed

**Worked (measured by the writer named):**
- 4 whole-film runs are DONE on disk. Newest: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Pizza timelines compile with zero errors (worker and lead). That is a compile check, not a finished film.
- Crimson quote highlights seen in the frames (lead, 11:51).

**Reported, no other check on record (Tehuti, 08:47 to 09:28):** a 236 MB 1080p film seeks in 8.5 ms; a warm harvest rerun serves 6 of 6 from cache in 0.69 ms; the blank breath falls from 18,037 bright pixels to 2; tests 101 passed, 1 skipped.

**Failed or open:**
- Renderer stalls with all threads asleep. Caps: 300 s per chapter at 360p, 5 minutes under load. No 480p.
- Duplicate pictures: the Haremhab scribe statue is in RedSeal chapter 4 and chapter 7 (worker). The Seated Scribe cutout is in chapter 1 and chapter 7. The worker's own hash check reported Philosopher, Haremhab and Scribe collisions (13:23). The worker's "zero duplicates" stands only until the ORB result arrives.
- Stand-ins: an Egyptian ostracon for the stone; a Met scroll, not the Tao Te Ching; a painted portrait for Castiglione; a Tuscan farmhouse. Several web scans have no licence proven. Three replaced sources are still marked used.
- The exhale is 2.5 s, not the 6.5 s in the brief (worker, OrangeSeal ch1–2).
- Cut-out brightness was lifted to pass the luma floor. Readings from the lead and worker disagree and are not reconciled.
- Rust draws faint dust on empty beats (Tehuti, 09:28).
- Harvest picture drift: five causes. The fix is recorded for none (lead 17:58, Tehuti 17:57, 10 Dec).

**Ambi's refusals and verdicts (his sense, not softened):**
- 24 Nov: code-drawn storyboard frames "garbage" and "Claude made this". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". 36-palette sheet: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "very weak". Screen clutter "a mess". Agent spend "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen". "None of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in FACTS.

## App engine and films

- **Finish check:** 1 of 23 clauses true, so not done. FACTS do not name the clause.
- **Whole-film runs:** newest HOLD is ottoman12f (11:25, stopped at Pictures and form). Newest FAILED is proof12c (09:47, stopped at Render and mix).
- **Pizza films:** none is in the run list and none has a final file.
  - RedSeal: 131 shots compile (worker, 13:37). Chapters 3 and 4 compile at 51 shots, 477.98 s (worker, 12:42). Chapters 5 to 7 compile at 35 beats (lead, 12:00). 19 of those 35 beats have never been rendered.
  - OrangeSeal: chapters 1 and 2 at 39 shots and chapters 3 and 4 at 53 beats, each compiled. Chapters 1 and 2 have three 720p preview parts. Chapters 3 and 4 have a 360p check render only.
  - YellowSeal: compiles (worker, 13:40). An untimed block reports chapters 5 to 7 as three 720p renders.
- **Scripts (hand-written, not rendered):** RedSeal 137 shots and 3,571 words; YellowSeal 137 and 3,531; OrangeSeal 138 and 3,556 (last sheet).
- **Voice:** none in any render. No voice file exists. Timing is an estimated 178 wpm dry run (worker, 13:20).
- **Reviews:** the frames were judged only by their writers. No outside review is on record.

## Web app and rooms

- **Rooms drawn:** 0. No web suite run since 5 Dec. Studio tests 64 of 65 (08:52); the full run is not on record.
- **Juju Lite (Tehuti, 08:47 to 09:28):** LAN video with seeking, a six-candidate picker, QA sheets, a LAN host option. Tehuti reports the LAN option checked live. Its own message said the launcher was outside its files, then the 09:28 entry reports the host option wired.
- **Ambi's stated goal:** watch on two laptops. Nothing on record shows a second laptop connected. Not tested.
- **Approvals banner:** shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface. Not fixed on record.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- Nothing has run on a real phone. Juju Lite's LAN option was checked on the Mac only.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: last message 12:00 EAT. Chapters 5 to 7 compiled; QA sheets and final checks were in progress.
- Worker: last message 13:42 EAT. The ORB duplicate check on RedSeal and YellowSeal is running. The stitch job from 13:34 has no completion on record.
- Tehuti: last day-log entry 12:25 EAT. A chapter 3 face re-render is queued in the shared render queue. It has not landed.
- Zero agent transcripts written in the last 10 minutes.

## Money spent on services

Total $39.9821 over 13,810 calls. Unchanged.

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec 16:34.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Google account balance: −CA$4.67, read 09 Dec 10:39, not re-read. API voice and images are blocked until it is above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- No voice in any real film. The Google balance below $0 blocks API voice and images.
- No pizza film is rendered in full. The parade was never rendered end to end. 19 beats of RedSeal chapters 5 to 7 are unrendered.
- Renderer stalls and time caps. No 1080p master has been run.
- Duplicate check: the ORB result is pending. The Haremhab and Scribe clashes are not settled.
- Unlicensed or unproven picture sources; stand-ins listed above.
- Harvest picture drift: no fix on record for causes 1, 4 and 5.
- Every listed PR shows FAILURE and SKIPPED checks. Cause not on record.
- Claims in PRs 62 to 121 and their commits: not tested.
- Full studio test result: not on record.
- DeepSeek status: one source says retired, another says default. Not checked live.
- VPN: the plan and PR 82 name different providers. Not on record which ships.

## Waiting on Ambi

1. Which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. A replacement voice for the banned Inworld voice. No listen on record.
4. Google balance: no top-up or spend decision on record.
5. The lead's 10 Dec 11:03 setup plan: no decision on record.





# Sheet of 11:37 EAT, Fri 11 Dec 2026

## Changed since the last sheet

As of 11:37 EAT, Fri 11 Dec 2026. Last sheet: 09:33 EAT, 11 Dec.

- **Pull requests:** 0 open, 60 merged, 0 closed. Unchanged in FACTS. The last sheet named PRs 117 to 121 as merged. FACTS list them as merged at 04:58, 05:55, 06:05, 06:06 and 06:31 UTC on 11 Dec. The last sheet's clock times for those merges are not in FACTS.
- **Code:** 38,114 lines in 10 crates. Skills 60. Unchanged.
- **Unchanged:** 13,810 paid calls, $39.9821. Finish check 1 of 23. Whole-film runs 4 DONE, 4 FAILED, 24 HOLD, none since 25 Nov 11:25. Rooms drawn 0. Decisions 0. APK files 1.
- **Logged attempts:** 581 kept, 76 reverted, 52 inconclusive. Unchanged.
- **Mac load** (1, 5, 15 min): 47, 37, 30. Was 2, 2, 3. Agent transcripts written in the last 10 minutes: 0.
- **Live agent page:** did not answer.
- **Pizza films (lead and worker, 10:34 to 11:38):** Three 20-minute pizza films are being built, RedSeal, YellowSeal and OrangeSeal. Timelines and chapter renders are in progress. Not in the whole-film run list. Lead's compile of 53 shots passes with zero errors (10:44). The worker reports two timelines compiling with zero errors (51 shots, 474.1 s) and a final render finished at 11:38. It also reports the preview render split into three parts after the renderer's 5-minute limit.
- **Lead's 11:09 status:** the full 53-shot render was still in the queue. Lead's 11:16 and 11:30 messages record a time-limited partial pass and a 480p mistake, re-queued at 360p.
- **Worker's 11:31 claim** (Acts 5 to 7 "done", predicate TRUE): claimed, judged by the worker. The worker later reports three more fixes (11:34 to 11:36) and a final render that hit a limit (11:38). Its earlier "done" claim is superseded.
- **Renderer limits (worker):** no 480p mode; 300 s chapter limit at 360p; 5-minute limit under load. No voice in any render.

## What worked and what failed

**Worked (measured):** 4 whole-film runs are DONE on disk. Newest: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.

**Worked (reported by Tehuti, no other check on record):**
- A 236 MB 1080p film seeks in 8.5 ms with correct partial-content replies.
- A warm harvest rerun serves 6 of 6 from cache in 0.69 ms.
- The blank-breath frame drops from 18,037 bright pixels to 2.
- Tests reported: 101 passed, 1 skipped (09:28).
- Juju Lite LAN host option checked live, reachable at 0.0.0.0 (09:28). Its own message said the launcher was outside its files.

**Claimed, not tested:** Rust full-frame cinema, 85 of 86 pass in its worktree; the one failure passes in the real checkout (09:00). A seven-beat real-picture proof was rendered (08:57). The pizza timelines pass the compiler (lead and worker, judged by them).

**Failed or open:**
- Rust still draws faint ambient dust on empty beats (Tehuti, 09:28).
- Harvest picture drift, five causes (lead 17:58 and Tehuti 17:57, 10 Dec). Fix recorded for none of them.
- Plate pages on the three 20-minute scripts were reported wrong (see below).
- Worker's 11:36 review: three fixes found (Chapter 3 overlaps, a reused print, a signature). The 11:38 render hit its limit.
- Lead's Castiglione cut-out measured 65.5 brightness against a 75 floor, lifted to 82.9. The worker says Castiglione is 54, under the 65 floor. Two readings; not reconciled.
- The worker's Act 6 interrupt renders black-and-white.
- The worker's 2.5 s blackout measured near-black (mean 1.8 of 255).

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov: code-drawn storyboard frames "garbage". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". Sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "very weak". Screen clutter: "a mess". Agent spend: "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen". "None of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

**Frame reviews** (reviewers' own judgments, not Ambi's): the pizza chapters were judged by the lead and worker only. No outside review on record.

## App engine and films

- **Finish check:** 1 of 23 clauses true, so not done. The facts do not name the clause.
- **Whole-film runs:** 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix.
- **Pizza 20-minute films** (not in the run list, not rendered to a final file):
  - RedSeal: two timelines, 39 source pictures; the worker reports the preview at 720p and 15 fps in parts.
  - YellowSeal and OrangeSeal: timelines and chapter renders at 360p; a full 720p or 1080p pass is not on record.
- **Scripts** (hand-written reference, no voice, none rendered):
  - RedSeal (worker): 137 shots, 3,571 words.
  - YellowSeal (lead): 137 shots, 3,531 words.
  - OrangeSeal (lead): 138 shots, 3,556 words.
- **Voice:** no voice in any real film. No voice file exists.

## Web app and rooms

- **Rooms drawn:** 0. No web suite run since 5 Dec.
- **Juju Lite** (Tehuti, 08:47 to 09:28): LAN streaming, six-candidate picker, QA sheets, LAN host option. Ambi's stated goal is to watch on two laptops. Nothing on record shows a second laptop connected.
- **Studio tests:** 64 of 65 (08:52). The full run result is not on record.
- **Approvals banner** shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface. Not fixed on record.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- Nothing has run on a real phone.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: last message 11:30 EAT, 11 Dec (RedSeal and OrangeSeal renders, 360p re-queue).
- Worker: last message 11:38 EAT, 11 Dec (final render finished, preview being cut in parts).
- Tehuti: last day-log entry 09:28 EAT, 11 Dec. Named delegates in the log: A1, A2, A3, E1. E1 is in progress with the Rust dust open. Which commit belongs to which delegate is not on record.
- Commits from 06:37 to 09:31 UTC on 11 Dec (PRs 113 to 121) are on main.

## Money spent on services

Total $39.9821 over 13,810 calls. Unchanged.

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec 16:34.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Google account balance: −CA$4.67, read 09 Dec 10:39, not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Google balance below $0: API voice and images blocked.
- No voice in any real film.
- Three 20-minute scripts: plate pages wrong on the last sheet; not rendered in full.
- Pizza films: full-length render not finished; the last full attempt hit a time limit.
- Picture drift: no fix on record for causes 1, 4 and 5.
- Every listed PR shows FAILURE and SKIPPED. Cause not on record.
- Full studio test result: not on record.
- Claims in PRs 62 to 121 and their commits: not tested.
- DeepSeek status: one source says retired, another says default. Not checked live.
- VPN: the plan and PR 82 name different providers. Not on record which ships.

## Waiting on Ambi

1. Which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. A replacement voice for the banned Inworld voice. No listen on record.
4. Google balance: no top-up or spend decision on record.
5. The lead's 10 Dec 11:03 setup plan: no decision on record.






# Sheet of 09:33 EAT, Fri 11 Dec 2026

## Changed since the last sheet

As of 09:33 EAT, Fri 11 Dec 2026. Last sheet: 07:32 EAT.

- **Pull requests:** 0 open, 60 merged, 0 closed. Last sheet: 1 open (116), 59 merged. PR 116 now reads MERGED at 07:32. The earlier OPEN reading is corrected. Merged since 07:32: 117 (07:58), 118 (08:55), 119 and 120 (09:06), 121 (09:31). Every listed PR, 62 to 121, shows FAILURE and SKIPPED checks. No reason is on record.
- **Code:** 38,114 lines in 10 crates, up from 36,521. Skills 60, unchanged.
- **Unchanged:** 13,810 paid calls, $39.9821. Finish check 1 of 23. Whole-film runs 4 DONE, 4 FAILED, 24 HOLD, none since 25 Nov 11:25. Rooms drawn 0. Decisions 0. APK files 1. Logged attempts 581 kept, 76 reverted, 52 inconclusive.
- **New:** three 20-minute scripts were written, RedSeal, YellowSeal and OrangeSeal (lead and worker, 08:45 to 08:53). They are not rendered and not in the run list.
- **New:** Juju Lite gained LAN streaming, a six-candidate picker, QA sheets and a LAN host option (Tehuti, 08:47 to 09:28). Claimed. No one else has tested it.
- **Mac load** (1, 5, 15 min): 2, 2, 3, was 3, 4, 5. Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.

## What worked and what failed

**Worked (measured):** 4 whole-film runs are DONE on disk. Newest: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.

**Worked (reported by Tehuti, no other check on record):** a 236 MB 1080p film seeks in 8.5 ms with correct partial-content replies. A warm harvest rerun serves 6 of 6 from cache in 0.69 ms. The blank-breath frame drops from 18,037 bright pixels to 2. Tests reported: 101 passed, 1 skipped (09:28).

**Claimed, not tested:** Rust full-frame cinema, 85 of 86 pass in its worktree, and the one failure passes in the real checkout (09:00). A seven-beat real-picture proof rendered (08:57). Six-candidate live harvest, 6 of 6 on-topic (09:25). PRs 62 to 121 and their commits, except the measured items above.

**Failed or open:**
- Rust still draws faint ambient dust on empty beats (Tehuti, 09:28).
- Harvest at 08:57 returned museum dishes and coins. The 09:25 run reports on-topic results. The newer result stands.
- None of the book-page plates in the three new scripts shows its quote. The worker lists the wrong pages for five of six RedSeal plates. The lead lists five wrong plates for YellowSeal and all six for OrangeSeal, which it marks unverified. The lead still marks YellowSeal's exit check TRUE in the same message.
- One line in the YellowSeal opening has no source (lead).

**Picture drift** (lead 17:58 and Tehuti 17:57, 10 Dec). Five causes:
1. Storyboard notes copy the narration.
2. Search drops nouns and adds mood words.
3. Two of three sources ignore the query.
4. Rejected pictures still ship (Orange: 6 approved, 10 used).
5. The edit merges three sentences into one stack and uses no book quotes.

No fix for causes 1, 4 or 5 is on record. The harvester PRs claim on-topic results. Not tested against causes 2 and 3.

**Frame reviews** (reviewers' own judgments, not Ambi's), 10 Dec: one stock picture carries many frames in two films. Centre cards fire early or sit over the clock. The street and dinner film has no dinner table and a blank black beat.

**Seal tests** (lead, 10 Dec): orange has zero coherence. Red and yellow drift after 1:00. No re-test on record since PR 116.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov: code-drawn storyboard frames "garbage". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". Sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "very weak". Screen clutter: "a mess". Agent spend: "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen". "None of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- **Finish check:** 1 of 23 clauses true, so not done. The facts do not name the clause.
- **Whole-film runs:** 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix.
- **Seven-beat proof** (Tehuti, 08:57) is not in the run list.
- **Direct compile:** one shot per beat, claimed by Tehuti. Not tested beyond the proof above.
- **Scripts** (hand-written reference files, no voice, none rendered):
  - RedSeal (worker): 137 shots, 3,571 words, average sentence 14.6 words, about 20:25 estimated.
  - YellowSeal (lead): 137 shots, 3,531 words, 12.01 words per sentence.
  - OrangeSeal (lead): 138 shots, 3,556 words, 13.78 words per sentence, 20:50 estimated.
- **Voice:** no voice in any real film. No sound check result on record.

## Web app and rooms

- **Rooms drawn:** 0. The mockups were purged. No web suite run since 5 Dec.
- **Juju Lite** (Tehuti, 08:47 to 09:28): LAN streaming for other laptops on the same Wi-Fi, a six-candidate picker, QA sheets, and a LAN host option. The default is local only. Ambi's stated goal is to watch on two laptops. Nothing on record shows a second laptop connected. A 390 px phone layout check is reported (08:52).
- **Studio tests:** 64 of 65 (08:52). One guard passes after commit. The full run result is not on record.
- **Approvals banner** shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface. Not fixed on record.
- **Not built, as far as on record:** the Guide and Tips switch, and the sign-in lockout.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: last message 08:52, 11 Dec (scripts).
- Worker: last message 08:53, 11 Dec (RedSeal script).
- Tehuti: last day-log entry 09:28, 11 Dec. Delegates named in the log: A1, A2, A3, E1. E1 is in progress, with the Rust dust open. Which commit belongs to which delegate is not on record.
- Commits from 06:37 to 09:31, 11 Dec (PRs 113 to 121) are on main. The day log claims them for Tehuti's delegates.
- Who made the 21:36 and 22:40 commits on 10 Dec is not on record.

## Money spent on services

Total $39.9821 over 13,810 calls. Unchanged.

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec 16:34.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no ledger line.
- Google account balance: −CA$4.67, read 09 Dec 10:39, not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Google balance below $0: API voice and images blocked.
- No voice in any real film.
- Three 20-minute scripts: plate pages wrong, not rendered.
- Picture drift: no fix for causes 1, 4 and 5.
- Seal tests of 10 Dec: PR 116 claims auto-polish. Not tested.
- Every listed PR shows FAILURE and SKIPPED. Cause not on record.
- Full studio test result: not on record.
- Claims in PRs 62 to 121 and their commits: not tested. "10x faster" not measured.
- Design bake-off iteration 1: no result on record.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Sentence limit: 13.8 words in one rule, 18.0 in code.
- VPN: the plan and PR 82 name different providers. Which one ships is not on record.

## Waiting on Ambi

1. Which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. A replacement voice for the banned Inworld voice. ABV v10 (PRs 83, 93): no listen on record.
4. Story Drama 2D: direction on the season engine and the unfinished sound check.
5. Google balance: no top-up or spend decision on record.
6. The lead's 10 Dec 11:03 setup plan: no decision on record.







# Sheet of 07:32 EAT, Fri 11 Dec 2026

## Changed since the last sheet

As of 07:32 EAT, Fri 11 Dec 2026. Last sheet: 05:31 EAT.

- Pull requests: 1 open (116, opened 04:31, checks FAILURE and SKIPPED), 59 merged, 0 closed. Last sheet: 0 open, 60 merged. The merged count fell by one with no close on record. Not reconciled.
- Merged since 05:31: 113 (ignore vendored Chrome and cached plates), 114 (Seal Desk 2.0 cockpit, 7-Act skeleton API), 115 (Wave-1 Three Pillars primitives, Wave-2 7-Act script and director). Each lists a FAILURE check.
- Commit 437d96d4 (07:32, "#116": timeline.v2, local cutout cache, spoken-quote gates, Vision Critic auto-polish) is on main, but PR 116 reads OPEN. Not reconciled.
- Code: 36,521 lines in 10 crates, up from 35,548. Skills: 60.
- Unchanged: 13,810 paid calls, $39.9821. Finish check 1 of 23. Whole-film runs 4 DONE, 4 FAILED, 24 HOLD, none since 25 Nov 11:25. Rooms drawn 0. Decisions 0. APK files 1. Logged attempts 581 kept, 76 reverted, 52 inconclusive.
- Mac load (1, 5, 15 min): 3, 4, 5 (was 1, 1, 1). Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Messages and workers: nothing in this material. Lead's last message on record: 19:45, 10 Dec. Day log: "none". The 17:57 Tehuti entry from the last sheet is still missing. Not reconciled.

## What worked and what failed

**Worked (measured):** 4 whole-film runs are DONE on disk. The newest is strip-japan: 60 s, 0.008751 US, 25 Nov 08:34. No test output in this window shows anything passing.

**Claimed, not tested:** PRs 97 to 116 and their commits. Includes the Wave-1 and Wave-2 engine, cockpit, gates and critic.

**Checks failing:** every PR from 53 to 116 lists a FAILURE check. PR 116 also lists SKIPPED. Not reconciled.

**Picture drift, five causes** (lead 17:58, Tehuti 17:57, 10 Dec):
1. Storyboard notes copy the narration, so nothing asks for a table or a phone.
2. Search drops the nouns and adds mood words.
3. Two of three sources ignore the query. Wikimedia returns meeting rooms.
4. Rejected pictures still ship. Orange had 6 approved and 10 used.
5. The edit merges three sentences into one stack, drops spoken text, and uses no book quotes.

No fix is merged.

**Frame reviews** (the reviewers' own judgments, not Ambi's):
- Lead, 19:42, Amenemope film: three stock photos carry 12 beats. No Egyptian imagery. Folio page shows the wrong text. Centre card fires early on 2 of 3 tiles.
- Lead, 19:44, office-meeting film: one laptop photo on 11 frames. Two centre cards early.
- Lead, 19:45, clock film: one watch picture on 10 of 13 frames. The centre card "It has nothing to do with the clock" sits over the clock.
- Undated, street and dinner film: one street picture on most beats. No dinner table. Beat 19 is a blank black frame.

**Seal tests** (lead, 10 Dec, three 1-minute tests): orange has zero coherence. Red drifts after 1:00. Yellow is the same.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov: code-drawn storyboard frames "garbage". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". Sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "very weak". Screen clutter: "too much on the screen at once", "a mess". Agent spend: "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen". "None of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.
- 10 Dec, the lead's ruling: ban the Inworld voice. Name the release 1.2.6, not v2.

## App engine and films

- Finish check: 1 of 23 clauses true, so not done. The facts do not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix. Other HOLDs stop at Deal and package, Render and mix, Publish kit, or Script and heal.
- The lead's 9 Dec final renders and 10 Dec seal tests are not in the run list. Not reconciled.
- Only 1-minute seal tests are on record. PR 90 claims a 20 to 30 minute stress benchmark. No run is on record.
- No voice in any real film. No sound check has a result. Story Drama 2D stopped on 9 Dec before its sound check.

## Web app and rooms

- Rooms drawn: 0. The purge deleted the mockups. No web suite run since 5 Dec. Browser checks of 6 and 7 Dec not re-run.
- Claimed, not tested: installer progress, Cancel, resume and direct launch (PRs 67 to 70). Juju Lite browser setup (PR 66). Scroll and mobile fixes (PRs 76, 78, 81). Timeline, shot-swap and Seal Desk wiring (PR 111). Seal Desk 2.0 cockpit (PR 114).
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built, as far as on record: the Guide and Tips switch, and the sign-in lockout.
- VPN: the plan and PR 82 name different providers. Which one ships is not on record.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: last message 19:45, 10 Dec. Outputs of its seven-agent picture-drift fleet are not on record.
- Tehuti: last day-log entry 17:57, 10 Dec. Not in this material.
- Workers: nothing in this material.
- Who made the 21:36 and 22:40 commits on 10 Dec, and the 06:37 to 07:32 commits on 11 Dec: not on record.

## Money spent on services

Total: $39.9821 over 13,810 calls. Unchanged.

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec 16:34.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no ledger line. Colab and A100 runs not on record.
- Google account balance: −CA$4.67, read by the lead 09 Dec 10:39. Not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Picture drift: no fix merged. The three new reviews show the same faults.
- Google balance below $0: API voice and images blocked.
- No voice in any real film.
- Seal tests of 10 Dec: no fix on record. PR 116 claims auto-polish. Not tested.
- Every PR from 53 to 116 lists FAILURE. Not reconciled.
- PR 116 reads OPEN while its commit is on main. Merged count 60 to 59. Not reconciled.
- Claims in PRs 63 to 116 and their commits: not tested. Colab: no end-to-end render on record. "10x faster" not measured.
- Harvester: test file exists, never run.
- Inworld: PR 97 ban merged 15:18, 10 Dec. Inworld calls still ran until 16:34 the same day. Not reconciled.
- VPN scope not settled.
- Design bake-off iteration 1: no result on record.
- Python or Rust for the two servers: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflict: sentence limit 13.8 words in one rule, 18.0 in code.

## Waiting on Ambi

1. Which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. Replacement voice for the banned Inworld voice. ABV v10 (PRs 83, 93): no listen on record.
4. Story Drama 2D: direction on the season engine and the unfinished sound check.
5. Google balance: no top-up or spend decision on record.
6. The lead's 11:03 setup plan: no decision on record.








# Sheet of 05:31 EAT, Fri 11 Dec 2026

## Changed since the last sheet

- As of 05:31 EAT, Fri 11 Dec 2026. Last sheet: 03:30 EAT, Fri 11 Dec.
- Nothing new. The facts read at 05:31 match the 03:30 sheet on every line: 0 pull requests open, 60 merged, 0 closed. Newest commit is 1b906745 (10 Dec 22:40, PR 112). 13,810 paid calls, $39.9821 in all. 0 rooms drawn, 0 decisions, 1 APK file. Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. Finish check: 1 of 23 clauses true.
- Mac load (1, 5, 15 min): 1, 1, 1. Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Lead's last message: 19:45 on 10 Dec. Workers: nothing in this material.
- Day log: "none" in this material. The 17:57 Tehuti entry from the last sheet is still not in it. Not reconciled.
- Corrected at 03:30 and still true: the 19:45 clock review is the lead's. The lead also reviewed the Amenemope film (19:42) and the office-meeting film (19:44). The 18-frame street and dinner review has no named author.

## What worked and what failed

**Worked:** no test output in this window shows anything working. One whole-film run is DONE: strip-japan, 60 seconds, 0.008751 US, 25 Nov 08:34. Logged attempts: 581 kept, 76 reverted, 52 inconclusive.

**Claimed, not tested** (PR titles and commits): PRs 97 to 112. These cover the Inworld voice ban, storyboard and director, UX benchmark, coherence oracle, batched harvester, REAV wavelength, repo purge, timeline and shot-swap, Seal Desk engine, and 3-Seal visual rigor. PR 110 claims "123/123 test parity", and its checks list FAILURE. Every PR from 53 to 112 in the facts lists a FAILURE check. The last sheet said 37 to 112. Not reconciled.

**Picture drift, five causes** (lead, 17:58; Tehuti, 17:57):
1. The storyboard notes copy the narration, so nothing asks for a table or a phone.
2. Search drops the nouns and adds mood words.
3. Two of three sources ignore the query. Wikimedia does return meeting rooms.
4. Rejected pictures still ship. Orange had 6 approved and 10 used.
5. The edit merges three sentences into one stack, drops spoken text, and uses no book quotes.

**Frame reviews** (the reviewers' own judgments, not Ambi's):
- Lead, 19:42, Amenemope film: three stock photos carry 12 beats. No Egyptian imagery. The folio page is Ptah-Hotep while the voice credits Amenemope. Centre card fires early on 2 of 3 tiles.
- Lead, 19:44, office-meeting film: one laptop photo on 11 frames. Two centre cards come early. One folio page is from the wrong chapter.
- Lead, 19:45, clock film: one watch picture on 10 of 13 frames. The centre card "It has nothing to do with the clock" sits over the clock. Literal-match scores run 8 to 70.
- Undated, 18 frames, street and dinner film: one street picture on most beats. No dinner table, no listener. Beat 19 is a blank black frame.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov: code-drawn storyboard frames "garbage". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". Sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "is very weak". Screen clutter and sound: "too much on the screen at once", "a mess". Agent spend: "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen". "None of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.
- 10 Dec, via the lead, three 1-minute seal tests: orange has zero coherence. Red drifts after 1:00. Yellow is the same. Ban the Inworld voice. Name the release 1.2.6, not v2.

## App engine and films

- Finish check: 1 of 23 clauses true, so not done. The facts do not name the clause.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov 11:25.
- Newest HOLD: ottoman12f, stopped at Pictures and form. Newest FAILED: proof12c, stopped at Render and mix. Other HOLDs stop at Deal and package, Render and mix, Publish kit, or Script and heal.
- The lead's 9 Dec final renders and 10 Dec seal tests are not in the run list. Not reconciled.
- Only 1-minute seal tests are on record. PR 90 claims a 20 to 30 minute stress benchmark. No run is on record.
- No voice in any real film. No sound check has a result. Story Drama 2D stopped on 9 Dec before its sound check.
- Code: 35,548 lines in 10 crates. 60 skills.

## Web app and rooms

- Rooms drawn: 0. The purge deleted the mockups. No web suite run since 5 Dec. Browser checks of 6 and 7 Dec not re-run.
- Claimed, not tested: installer progress, Cancel, resume and direct launch (PRs 67 to 70). Juju Lite browser setup (PR 66). Scroll and mobile fixes (PRs 76, 78, 81). Timeline, Shot-Swap and Seal Desk wiring (PR 111).
- VPN: the plan and PR 82 name different providers. Which ships is not on record.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built, as far as on record: the Guide and Tips switch, and the sign-in lockout.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: last message 19:45, 10 Dec. Outputs of its seven-agent picture-drift fleet are not on record.
- Tehuti: last day-log entry 17:57, 10 Dec. Not in this material.
- Workers: nothing in this material.
- Who made the 21:36 and 22:40 commits on 10 Dec: not on record.

## Money spent on services

Total: $39.9821 over 13,810 calls. Unchanged.

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec 16:34.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no ledger line. Colab and A100 runs not on record.
- Google account balance: −CA$4.67, read by the lead 09 Dec 10:39. Not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Picture drift: five causes named. No fix merged. The three new reviews show the same faults.
- Google balance below $0: API voice and images blocked.
- No voice in any real film.
- Seal tests of 10 Dec (lead's report): orange has zero coherence. Red and yellow drift after 1:00. No fix on record.
- Every PR from 53 to 112 lists a FAILURE check. Not reconciled.
- Claims in PRs 63 to 112 and their commits: not tested. Colab: no end-to-end render on record. "10x faster" not measured.
- Harvester: test file exists, never run.
- Code, room and decision counts moved after the purge. Not reconciled.
- VPN scope not settled.
- Design bake-off iteration 1: no result on record.
- The 6 Dec hardening work has no review on record.
- Python or Rust for the two servers: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflict: sentence limit 13.8 words in one rule, 18.0 in code.

## Waiting on Ambi

1. Which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. Replacement voice for the banned Inworld voice. ABV v10 (PRs 83, 93): no listen on record.
4. Story Drama 2D: direction on the season engine and the unfinished sound check.
5. Google balance: no top-up or spend decision on record.
6. The lead's 11:03 setup plan: no decision on record.









# Sheet of 03:30 EAT, Fri 11 Dec 2026

## Changed since the last sheet

- As of 03:30 EAT, Fri 11 Dec 2026. Last sheet: 01:28 EAT, Fri 11 Dec.
- Nothing new in the facts. Pull requests: 0 open, 60 merged, 0 closed. Newest commit is still 1b906745 (10 Dec 22:40, PR 112). No new paid call, film run or logged attempt.
- Code unchanged: 35,548 lines in 10 crates, 60 skills, 0 rooms drawn, 0 decisions, 1 APK file.
- Mac load (1, 5, 15 min): 1, 1, 1. Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Correction: the last sheet called the 19:45 clock review a worker's. Its header says **lead**. Two more lead reviews, 19:42 (Amenemope film, 15 frames) and 19:44 (office-meeting film, 14 frames), are now on record. The last sheet's office review was labelled "undated"; it is the lead's 19:44 review.
- New and undated: a review of 18 frames (a street and dinner film). No author is named.
- Lead's last message: 19:45 on 10 Dec, not 17:58.
- Day log: empty in this material. The 17:57 Tehuti entry is not in it. Not reconciled.
- Workers: nothing in this material.

## What worked and what failed

**Worked:** no test output in this window shows anything working.

**Claimed, not tested** (PR titles and commits): PRs 97 to 112 (Inworld voice ban, storyboard and director, UX benchmark, coherence oracle, batched harvester, REAV wavelength, repo purge, timeline and shot-swap, Seal Desk engine, 3-Seal visual rigor). PR 110 claims "123/123 test parity", and its checks list FAILURE. Every PR from 37 to 112 lists a FAILURE check. Not reconciled.

**Picture drift, five causes** (lead, 17:58; Tehuti, 17:57):
1. The storyboard notes copy the narration, so nothing asks for a table or a phone.
2. Search drops the nouns and adds mood words.
3. Two of three sources ignore the query. Wikimedia does return meeting rooms.
4. Rejected pictures still ship: orange had 6 approved and 10 used.
5. The edit merges three sentences into one stack, drops spoken text, and uses no book quotes.

**Frame reviews (the reviewers' own judgments; not Ambi's):**
- Lead, 19:42, Amenemope film, 15 frames: three stock photos carry 12 window beats (monk 6 times, millstone 5, hooded child 4). No Egyptian imagery. The folio page is Ptah-Hotep while the voice credits Amenemope. The centre card fires early on 2 of 3 tiles. Beat 8 and the closing "Breathe" are clean.
- Lead, 19:44, office-meeting film, 14 frames: one stock photo of a woman at a laptop on 11 frames. No window stacking. Two centre cards come early. One folio page is from the wrong chapter.
- Lead, 19:45, clock film, 13 frames: one watch picture on 10 of 13. The centre card "It has nothing to do with the clock" sits over the clock. Title bars name things not in the frame. "Hold still." stays over a new sentence. Literal-match scores run 8 to 70.
- Undated, 18 frames, street and dinner film: one street picture on most beats, no dinner table, no listener. Beat 19 is a blank black frame. One folio page, Ptah-Hotep, is correct for its line.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov: code-drawn storyboard frames "garbage". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". Sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "is very weak". Screen clutter and sound: "too much on the screen at once", "a mess". Agent spend: "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen"; "none of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.
- 10 Dec, via the lead, three 1-minute seal tests: orange has zero coherence. Red drifts after 1:00. Yellow is the same. Ban the Inworld voice. Name the release 1.2.6, not v2.

## App engine and films

- Finish check: 1 of 23 clauses true, so not done. The facts do not name the clause.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov 11:25.
- The one DONE run: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, stopped at Pictures and form. Newest FAILED: proof12c, stopped at Render and mix.
- The lead's 9 Dec final renders and 10 Dec seal tests are not in the run list. Not reconciled.
- Only 1-minute seal tests are on record. PR 90 claims a 20 to 30 minute stress benchmark. No run is on record.
- No voice in any real film. No sound check has a result. Story Drama 2D stopped on 9 Dec before its sound check.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- PR 112 claims OCR, cartoon and watermark gates at no model cost. Not tested.

## Web app and rooms

- Rooms drawn: 0. The purge deleted the mockups. No web suite run since 5 Dec. Browser checks of 6 and 7 Dec not re-run.
- Claimed, not tested: installer progress, Cancel, resume and direct launch (PRs 67 to 70); Juju Lite browser setup (PR 66); scroll and mobile fixes (PRs 76, 78, 81); Timeline, Shot-Swap and Seal Desk wiring (PR 111).
- VPN: the plan names Windscribe. PR 82 names Proton Unlimited VPN. Which ships is not on record.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built, as far as on record: the Guide and Tips switch; the sign-in lockout.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: last message 19:45, 10 Dec. Outputs of its seven-agent picture-drift fleet are not on record.
- Tehuti: last day-log entry 17:57, 10 Dec, not in this material.
- Workers: nothing in this material.
- Who made the 21:36 and 22:40 commits is not on record.

## Money spent on services

Total: $39.9821 over 13,810 calls. Unchanged.

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec 16:34.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no ledger line. Colab and A100 runs not on record.
- Google account balance: −CA$4.67, read by the lead 09 Dec 10:39. Not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Picture drift: five causes named. No fix merged. The three new reviews show the same faults: one picture reused for 10 to 11 beats, centre cards early or stale, title bars that do not match the frame, no Egyptian imagery.
- Google balance below $0: API voice and images blocked.
- No voice in any real film.
- Seal tests of 10 Dec: orange has zero coherence; red and yellow drift after 1:00. No fix on record.
- Every PR from 37 to 112 lists a FAILURE check. Not reconciled.
- Claims in PRs 63 to 112 and their commits: not tested. Colab: no end-to-end render on record. "10x faster" not measured.
- Harvester: test file exists, never run.
- Code, room and decision counts moved after the purge. Not reconciled.
- VPN: two names on record. Scope not settled.
- Design bake-off iteration 1: no result on record.
- The 6 Dec hardening work has no review on record.
- Python or Rust for the two servers: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflict: sentence limit 13.8 words in one rule, 18.0 in code.

## Waiting on Ambi

1. Which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. Replacement voice for the banned Inworld voice. ABV v10 (PRs 83, 93): no listen on record.
4. Story Drama 2D: direction on the season engine and the unfinished sound check.
5. Google balance: no top-up or spend decision on record.
6. The lead's 11:03 setup plan: no decision on record.










# Sheet of 01:28 EAT, Fri 11 Dec 2026

## Changed since the last sheet

- As of 01:28 EAT, Fri 11 Dec 2026. Last sheet: 23:27 EAT, Thu 10 Dec.
- Nothing new in the facts. Pull requests: 0 open, 60 merged, 0 closed. Newest commit is still 1b906745 (10 Dec 22:40, PR 112). No new paid call, film run or logged attempt.
- Code unchanged: 35,548 lines in 10 crates, 60 skills, 0 rooms drawn, 0 decisions, 1 APK file.
- Mac load (1, 5, 15 min): 1, 1, 1. Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Messages: nothing newer than the lead's 17:58 message. Day log: nothing newer than TEHUTI 17:57.
- Newly read: the worker's 19:45 review of 13 frames (a clock film), and an undated worker review of 14 frames (an office-meeting film). Both are reports, not Ambi's verdicts.
- The lead's 17:58 cause list is written out in full below. No fix is on record.

## What worked and what failed

**Worked:** no test output in this window shows anything working.

**Claimed, not tested** (PR titles and commits): PRs 97 to 112 and their commits: the Inworld voice ban; storyboard and director; UX benchmark; coherence oracle; batched harvester; REAV wavelength; repo purge; timeline and shot-swap; Seal Desk engine; 3-Seal visual rigor (#112). PR 110 claims "123/123 test parity", and its checks list FAILURE. Every PR from 37 to 112 lists a FAILURE check. Not reconciled.

**Picture drift, five causes** (lead, 17:58; Tehuti, 17:57, traced to file level):
1. The storyboard notes copy the narration, so nothing asks for a table or a phone.
2. Search drops the nouns and adds mood words, e.g. "picture afternoon film noir monochrome" for a budget-meeting line.
3. Two of three sources ignore the query. Anonymous Pinterest search returns nothing. Flickr returns the same photo for every search. Wikimedia does return meeting rooms.
4. Rejected pictures still ship: orange had 6 approved and 10 used.
5. The edit merges three sentences into one stack, drops the spoken text, and uses no book quotes.

**Worker frame reviews** (the worker's judgments):
- 19:45, clock film, 13 frames: one watch picture on 10 of 13. A centre card contradicts its line ("It has nothing to do with the clock" over the clock). Title bars name things not in the frame. "Hold still." stays on screen over a new sentence. Literal-match scores run 8 to 70.
- Undated, office-meeting film, 14 frames: one stock photo on 11 of 14 beats. No window stacking. Two centre cards come early. One folio page is from the wrong chapter.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov: code-drawn storyboard frames "garbage". Script line "the sun gave nothing": "What kind of slop is that?" McDonald's dot strip: "the worst looking thing ive ever seen". Sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec: one-minute depiction "is very weak". Screen clutter and sound: "too much on the screen at once", "a mess". Agent spend: "useless".
- 8 Dec, via the lead: Juju Lite films "such terrible slop".
- 9 Dec, via the worker: teacup film "worst video I've ever seen"; "none of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.
- 10 Dec, via the lead, three 1-minute seal tests: orange has zero coherence. Red drifts after 1:00 (0:52, 1:13 and 1:25 wrong). Yellow is the same. Ban the Inworld voice. Name the release 1.2.6, not v2.

## App engine and films

- Finish check: 1 of 23 clauses true, so not done. The facts do not name the clause.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov 11:25.
- The one DONE run: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, stopped at Pictures and form. Newest FAILED: proof12c, stopped at Render and mix.
- The lead's 9 Dec final renders and the 10 Dec seal tests are not in the run list. Not reconciled.
- Only 1-minute seal tests are on record. PR 90 claims a 20 to 30 minute stress benchmark. No run is on record.
- No voice in any real film. No sound check has a result. Story Drama 2D stopped on 9 Dec before its sound check.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- PR 112 claims OCR, cartoon and watermark gates at no model cost. Not tested.

## Web app and rooms

- Rooms drawn: 0 (was 25). The purge deletes mockups. No web suite run since 5 Dec. Browser checks of 6 and 7 Dec not re-run.
- Claimed, not tested: installer progress, Cancel, resume and direct launch (PRs 67 to 70); Juju Lite browser setup (PR 66); scroll and mobile fixes (PRs 76, 78, 81); Timeline, Shot-Swap and Seal Desk wiring (PR 111).
- VPN: the plan names Windscribe. PR 82 names Proton Unlimited VPN. Which ships is not on record.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built, as far as on record: the Guide and Tips switch; the sign-in lockout.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: last message 17:58. Seven-agent fleet on picture drift. Outputs not on record.
- Tehuti: day log 17:57, fleet 1 in progress.
- Workers: last frame review 19:45. Reports only.
- Who made the 21:36 and 22:40 commits is not on record.

## Money spent on services

Total: $39.9821 over 13,810 calls. Unchanged.

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec 16:34.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no ledger line. Colab and A100 runs not on record.
- Google account balance: −CA$4.67, read by the lead 09 Dec 10:39. Not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Picture drift: five causes named. No fix merged.
- Google balance below $0: API voice and images blocked.
- No voice in any real film.
- Seal tests of 10 Dec: orange has zero coherence; red and yellow drift after 1:00. No fix on record.
- Clock film (19:45 review): one picture held over most beats; centre cards and title bars mismatch. No fix on record.
- Every PR from 37 to 112 lists a FAILURE check. Not reconciled.
- Claims in PRs 63 to 112 and their commits: not tested. Colab: no end-to-end render on record. "10x faster" not measured.
- Harvester: test file exists, never run.
- Code, room and decision counts moved after the purge. Not reconciled.
- VPN: two names on record. Scope not settled.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Python or Rust for the two servers: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflict: sentence limit 13.8 words in one rule, 18.0 in code.
- Windows first-launch warnings for the browser: no fix on record.
- Setup plan and PRs 71 and 82 may overlap. Not checked.

## Waiting on Ambi

1. Which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. Replacement voice for the banned Inworld voice. ABV v10 (PRs 83, 93): no listen on record.
4. Story Drama 2D: direction on the season engine and the unfinished sound check.
5. Google balance: no top-up or spend decision on record.
6. The lead's 11:03 setup plan: no decision on record.











# Sheet of 23:27 EAT, Thu 10 Dec 2026

## Changed since the last sheet

- As of 23:27 EAT, Thu 10 Dec 2026. Last sheet: 21:26 EAT, same day.
- Commits newer than the last sheet's 21:05: 21:36 (#111, Seal Desk wiring, IIIF harvester, timeline and shot-swap) and 22:40 (#112, 3-Seal visual rigor with OCR, cartoon and watermark gates, readiness and auto-polish). These are commit claims, not tested.
- Pull requests: 0 open, 60 merged, 0 closed. The count is unchanged, but the list runs to PR 112. Not reconciled.
- Code: 35,548 lines in 10 crates, 60 skills, 0 rooms drawn, 0 decisions, 1 APK file. All unchanged.
- Mac load (1, 5, 15 min): 1, 1, 1. Was 10, 5, 4.
- Messages: nothing newer than the lead's 17:58 message and the worker's 19:45 frame review.
- Day log: no entry after TEHUTI 17:57.
- Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Unchanged: paid calls (13,810, $39.9821), finish check (1 of 23), film runs (4 DONE, 4 FAILED, 24 HOLD), logged attempts (581 kept, 76 reverted, 52 inconclusive).

## What worked and what failed

**Worked:** no test output in this window shows anything working.

**Claimed, not tested** (PR titles and commits):
- PRs 97 to 112 and their commits: Jonah voice ban; storyboard and director; UX benchmark; coherence oracle; batched harvester; REAV wavelength; repo purge; timeline and shot-swap; Seal Desk engine; 3-Seal visual rigor (#112).
- PR 110 claims "123/123 test parity". Its checks list FAILURE.

**Failed or weak:**
- Every PR from 37 to 112 lists a FAILURE check. Not reconciled.
- Picture drift, the lead, 17:58: five causes. The storyboard notes copy the narration. Search drops nouns and adds mood words. Two sources ignore the query. Rejected pictures still ship (orange: 6 approved, 10 used). The edit merges sentences and drops spoken text. A seven-agent fleet was started to fix this. No fix is on record.
- Tehuti, 17:57: the same causes, traced to file level. Not finished.
- Worker frame reviews, 16:53 to 19:45: coherence 8 to 72. The 19:45 review (13 frames, film not named) flags one watch image on most frames, a card that contradicts its line, and title bars that do not match the picture. These are the worker's judgments, not Ambi's.
- Day log, 12:14 and 12:21 (MUNGURA): no A100 render receipt; no pytest or harvester run receipt.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec, one-minute depiction: "is very weak".
- 6 Dec, screen clutter and sound: "too much on the screen at once", "a mess".
- 6 Dec, agent spend: "useless".
- 8 Dec, Juju Lite films, via the lead: "such terrible slop".
- 9 Dec, teacup film, via the worker: "worst video I've ever seen"; "none of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.
- 10 Dec, via the lead, on three 1-minute seal tests: orange has zero coherence. Red drifts after 1:00 (0:52, 1:13 and 1:25 wrong). Yellow is the same. Ban the Inworld voice Jonah. Name the release 1.2.6, not v2.

## App engine and films

- Finish check: 1 of 23 clauses true, so not done. The facts do not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov 11:25.
- The one DONE run: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, stopped at Pictures and form. Newest FAILED: proof12c, stopped at Render and mix.
- The lead's 9 Dec final renders and the three 1-minute seal tests are not in the run list. Not reconciled.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- No voice in any real film. No sound check has a result. Story Drama 2D stopped on 9 Dec before its sound check.
- PR 112 claims OCR, cartoon and watermark gates with no model cost. Not tested.

## Web app and rooms

- Rooms drawn: 0 (was 25). The purge deletes mockups. No web suite run since 5 Dec. Browser checks of 6 and 7 Dec not re-run.
- Claimed, not tested: installer progress, Cancel, resume, direct launch (PRs 67 to 70); Juju Lite browser setup (PR 66); scroll and mobile fixes (PRs 76, 78, 81); Timeline and Shot-Swap, and Seal Desk wiring (PR 111).
- VPN: the plan names Windscribe; PR 82 names Proton Unlimited VPN. Which ships is not on record.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built, as far as on record: the Guide and Tips switch; the sign-in lockout.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: last message 17:58. Fleet of seven mapping picture drift. Outputs not on record.
- Tehuti: day log 17:57, fleet 1 in progress.
- Workers: last frame review at 19:45. Reports only.
- Who made the 21:36 and 22:40 commits is not on record.

## Money spent on services

Total: $39.9821 over 13,810 calls. Unchanged since the last sheet.

- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec 16:34.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no ledger line. Colab and A100 runs not on record.
- Google account balance: −CA$4.67, read by the lead 09 Dec 10:39. Not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Picture drift: five causes named. No fix merged.
- Google balance below $0. API voice and images blocked.
- No voice in any real film.
- Seal tests of 10 Dec: orange has zero coherence; red and yellow drift after 1:00. No fix on record.
- Every PR from 37 to 112 lists a FAILURE check. Not reconciled.
- Claims in PRs 63 to 112 and their commits: not tested. Colab: no end-to-end render on record. "10x faster" not measured.
- Harvester: test file exists, never run.
- Worker frame reviews: film not named; flags open.
- Code count, room and decision counts moved after the purge. Not reconciled.
- VPN: two names on record. Scope not settled.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Python or Rust for the two servers: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflict: sentence limit 13.8 words in one rule, 18.0 in code.
- Windows first-launch warnings for the browser: no fix on record.
- Setup plan and PRs 71 and 82 may overlap. Not checked.

## Waiting on Ambi

1. Which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. Replacement voice for Jonah (ban decided 10 Dec). ABV v10 (PRs 83, 93): no listen on record.
4. Story Drama 2D: direction on the season engine and the unfinished sound check.
5. Google balance: no top-up or spend decision on record.
6. The lead's 11:03 setup plan: no decision on record.












# Sheet of 21:26 EAT, Thu 10 Dec 2026

## Changed since the last sheet

- As of 21:26 EAT, Thu 10 Dec 2026. Last sheet: 19:25 EAT, same day.
- Pull requests: 0 open, 60 merged, 0 closed. Last sheet: 1 open (PR 104), 59 merged. PR 104 is now merged, though its checks list FAILURE. PRs 106 to 110 are merged. PR 110 is the newest.
- Commits on main, newest 21:05: a purge of dead code (PRs 107 to 109, by commit message 839,818 + 269,174 + 68.6k lines deleted), a Juju Lite timeline and shot-swap, a harvester wave 2, and a seal desk engine. These are commit claims, not tested.
- Code count: 35,548 lines in 10 crates. Last sheet: 90,002 lines in 18 crates. Rooms drawn: 0 (was 25). Decisions: 0 (was 35). Not reconciled. The purge commits delete mockups, but no record says the decisions moved.
- Mac load (1, 5, 15 min): 10, 5, 4. Was 3, 2, 2.
- Messages: a worker frame review at 19:45 (13 frames, one film, not named). Its flags are the worker's judgments, not Ambi's.
- Day log: no entry after TEHUTI 17:57.
- Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Unchanged: paid calls (13,810, $39.9821), finish check, film runs, logged attempts, APK count (1), design libraries on disk.

## What worked and what failed

**Worked:** no test output in this window shows anything working.

**Claimed, not tested** (PR titles and commits):
- PRs 97 to 110 and the 21:00 to 21:05 commits: Jonah voice ban; 1.2.6 storyboard and director; UX benchmark; coherence oracle; batched harvester; REAV wavelength; repo purge; timeline and shot-swap; seal desk engine; harvester wave 2.
- PR 110 claims "123/123 test parity". Its checks list FAILURE.

**Failed or weak:**
- Every PR from 37 to 110 lists a FAILURE check. Not reconciled.
- Picture drift, the lead, 17:58: five causes. Storyboard notes copy the narration. Search drops nouns and adds mood words. Two sources ignore the query (Pinterest anonymous search returns 0; Flickr returns one photo for every query). Rejected pictures still ship (orange: 6 approved, 10 used). The edit merges sentences and drops spoken text. No fix is on record.
- Tehuti, 17:57: the same causes, traced to file level. Not finished.
- Worker frame reviews, 16:53 to 19:45 (34 frames): coherence 8 to 72. Flags: one stock photo reused up to 11 times; a clock film repeating one watch image; title bars that do not match the picture; centre text one sentence early; a picture that contradicts its line. These are the worker's judgments.
- Day log, 12:14 and 12:21 (MUNGURA): no A100 render receipt; no pytest or harvester run receipt.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec, one-minute depiction: "is very weak".
- 6 Dec, screen clutter and sound: "too much on the screen at once", "a mess".
- 6 Dec, agent spend: "useless".
- 8 Dec, Juju Lite films, via the lead: "such terrible slop".
- 9 Dec, teacup film, via the worker: "worst video I've ever seen"; "none of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.
- 10 Dec, via the lead: three 1-minute seal tests. Orange has zero coherence. Red drifts after 1:00 (0:52, 1:13, 1:25 wrong). Yellow the same. Ban the Inworld voice Jonah. Name the release 1.2.6, not v2.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. The facts do not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov 11:25.
- The one DONE run: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, stopped at Pictures and form. Newest FAILED: proof12c, stopped at Render and mix.
- The lead's 9 Dec final renders and the three 1-minute seal tests are not in the run list. Not reconciled.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- No voice in any real film. No sound check has a result.
- Story Drama 2D: stopped on 9 Dec before its sound check.
- Code: 35,548 lines in 10 crates (after the purge); 60 skills; 17 design-system libraries on disk.

## Web app and rooms

- Room count now reads 0 (was 25). The purge deletes mockups. No web suite run since 5 Dec. Browser checks of 6 and 7 Dec not re-run.
- Claimed, not tested: installer progress, Cancel, resume, direct launch (PRs 67 to 70); Juju Lite browser setup (PR 66); scroll and mobile fixes (76, 78, 81); instant Ideas swap; Timeline and Shot-Swap sub-tab (21:00 commit).
- VPN: the plan names Windscribe; PR 82 names Proton Unlimited VPN. Which ships is not on record.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built, as far as on record: the Guide and Tips switch; the sign-in lockout.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: last message 17:58 (fleet mapping picture drift; no fix shipped).
- Tehuti: day log 17:57, fleet 1 in progress.
- Workers: frame reviews, the last at 19:45. Reports only.

## Money spent on services

Total: $39.9821 over 13,810 calls. Unchanged since the last sheet.
- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec 16:34.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no ledger line. Colab and A100 runs not on record.
- Google account balance: −CA$4.67, read by the lead 09 Dec 10:39. Not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Picture drift: five causes named. No fix merged.
- Google balance below $0. API voice and images blocked.
- No voice in any real film.
- Every PR from 37 to 110 lists a FAILURE check. Not reconciled.
- Claims in PRs 63 to 110 and their commits: not tested. Colab: no end-to-end render on record. "10x faster" not measured.
- Harvester: test file exists, never run.
- Worker frame reviews: the film is not named; flags open.
- Code count and room and decision counts moved after the purge. Not reconciled.
- VPN: two names on record. Scope not settled.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Python or Rust for the two servers: not decided. DeepSeek status: one source says retired, another default. Not checked live.
- Style conflict: sentence limit 13.8 words in one rule, 18.0 in code.
- Windows first-launch warnings for the browser: no fix on record.
- Setup plan and PRs 71 and 82 may overlap. Not checked.

## Waiting on Ambi

1. Which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. Replacement voice for Jonah (ban decided 10 Dec). ABV v10 (PRs 83, 93): no listen on record.
4. Story Drama 2D: direction on the season engine and the unfinished sound check.
5. Google balance: no top-up or spend decision on record.
6. The lead's 11:03 setup plan: no decision on record.













# Sheet of 19:25 EAT, Thu 10 Dec 2026

## Changed since the last sheet

- As of 19:25 EAT, Thu 10 Dec 2026. Last sheet: 17:24 EAT, same day.
- Pull requests: 1 open (104), 59 merged, 0 closed. Last sheet: 0 open, 60 merged, 0 closed. Not reconciled: the count of merged PRs fell by one while the list now shows 105 as merged and 104 open.
- New commits on main since 17:24: 1f894560 (17:03) is older; newer are 1415f61e (18:26) through bffdebaa (19:24). PRs 97 to 103 and 105 are merged. PR 104 is open.
- Mac load (1, 5, 15 min): 3, 2, 2. Was 3, 6, 6.
- Paid calls: 13,810, $39.9821. Unchanged since the last sheet.
- Messages: the lead's 17:58 message (7-agent fleet mapping pictures drift; no fix yet). Worker frame reviews 16:53 to 17:20 (21 frames, coherence 8 to 72). Tehuti's 17:57 day-log entry on the same root causes.
- Day log: TEHUTI 17:57 entry. No entry after it.
- Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Unchanged: finish check, film runs, logged attempts, APK count, rooms, skills, decisions, Google balance.

## What worked and what failed

**Worked:** no test output in this window shows anything working.

**Claimed, not tested** (PR titles and commits):
- PRs 97 to 103, 105: Jonah voice ban; 1.2.6 storyboard and OS director; UX benchmark; coherence oracle and 3-fleet benchmark; subject-faithful harvester and two-stage reviewer; version parity; batched two-stage harvester.
- PR 104 (open): Bygone x Three Pillars REAV wavelength, subtext briefs, ON/OFF cadence, 3-failure-mode oracle.
- Commit bffdebaa: merge of the REAV wavelength branch.

**Failed or weak:**
- Every PR from 37 to 105 lists a FAILURE check. Not reconciled.
- Lead, 17:58: the picture drift has five causes: storyboard notes copy the narration; search drops nouns and adds mood words; two Pinterest and Flickr sources ignore the query; rejected pictures still ship (orange: 6 approved, 10 used); the edit merges sentences and drops spoken text. No fix is in place yet.
- Tehuti, 17:57 (same causes, file-level trace in fleet 1, not finished).
- Worker frame reviews, 16:53 to 20:20 window (17:20 last): 21 frames, coherence 8 to 72. The film is not named. Flags: AI-looking noir portraits, search-query labels shown as title bars, wrong subjects (a matador, a child on a forest path, a pin-up, a bodiless still life), near-black frames with one word "Breathe...", a clock-less illusion film. These are the worker's judgments, not Ambi's.
- Day log, 12:14 (MUNGURA): no A100 run receipt. End-to-end Colab render not evidenced.
- Day log, 12:21 (MUNGURA): no pytest or harvester run receipt. Test file exists, never run.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec, one-minute depiction: "is very weak".
- 6 Dec, screen clutter and sound: "too much on the screen at once", "a mess".
- 6 Dec, agent spend: "useless".
- 8 Dec, Juju Lite films, via the lead: "such terrible slop".
- 9 Dec, teacup film, via the worker: "worst video I've ever seen"; "none of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.
- 10 Dec, via the lead: the three 1-minute seal tests: orange has zero coherence, red drifts after 1:00 (0:52, 1:13, 1:25 wrong), yellow the same; ban the Inworld voice Jonah; name the release 1.2.6, not v2.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. The facts do not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov 11:25.
- The one DONE run: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, stopped at Pictures and form. Newest FAILED: proof12c, stopped at Render and mix.
- The lead's 9 Dec final renders are not in the run list. Not reconciled.
- Three-seal 1-minute tests (orange, red, yellow) on 10 Dec: judged by Ambi as above. Not in the run list.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- No voice in any real film. No sound check has a result.
- Story Drama 2D: stopped on 9 Dec before its sound check.
- Code: 90,002 lines in 18 crates; 60 skills; 35 decisions; 17 design-system libraries on disk.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec. Browser checks of 6 and 7 Dec not re-run after v1.0.1.
- Claimed, not tested: installer progress, Cancel, resume and direct launch (PRs 67 to 70); Juju Lite browser setup (PR 66); scroll and mobile fixes (76, 78, 81); instant Ideas swap (81); 1.2.6 UX benchmark (PR 100).
- PR 71 and PR 82 name items that may overlap the lead's 11:03 setup plan. Not checked.
- VPN: the plan names Windscribe; PR 82 names Proton Unlimited VPN. Which ships is not on record.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built, as far as on record: the Guide and Tips switch; the sign-in lockout.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: the latest message is 17:58: a 7-agent fleet is mapping the drift causes and building a new score. No fix shipped. He says the build fleet follows.
- Tehuti (day log 17:57): fleet 1 workflow wf_5a698b41-319, seven lanes, status in progress.
- Workers: frame reviews, the last at 17:20. Reports only.

## Money spent on services

Total: $39.9821 over 13,810 calls. Unchanged since the last sheet.
- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec 16:34.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no ledger line. Colab and A100 runs not on record.
- Google account balance: −CA$4.67, read by the lead at 10:39 on 09 Dec. Not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Picture drift: five causes named by the lead and Tehuti. No fix merged yet.
- Google balance below $0. API voice and images blocked.
- No voice in any real film.
- Every PR from 37 to 105 lists a FAILURE check. Not reconciled.
- PR 104 open; checks FAILURE. Not merged.
- PR count moved from 60/0/0 to 59/1/0. Not reconciled.
- Claims in PRs 63 to 105 and their commits: not tested. The 10 times vs 73.4 times conflict is open.
- Colab: no end-to-end render on record. The "10x faster" claim is not measured.
- Harvester: test file exists, never run.
- Worker frame reviews: the film is not named. Their flags are open.
- VPN: two names on record (Proton, Windscribe). Scope not settled.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Python or Rust for the two servers: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflict: sentence limit 13.8 words in one rule, 18.0 in code.
- Windows first-launch warnings for the browser: no fix on record.
- Setup plan and PRs 71 and 82 may overlap. Not on record.

## Waiting on Ambi

1. Which upload, which channel, how long, due in 3 hours. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. ABV v10 voice (PRs 83 and 93): no listen on record. Jonah voice ban (10 Dec) is a decision on record; the replacement voice is not.
4. Story Drama 2D: direction on the season engine and the unfinished sound check.
5. Google balance: no top-up or spend decision on record.
6. The lead's 11:03 setup plan: no decision on record.














# Sheet of 17:24 EAT, Thu 10 Dec 2026

## Changed since the last sheet

- As of 17:24 EAT, Thu 10 Dec 2026. Last sheet: 15:23 EAT, same day.
- Pull requests: 0 open, 60 merged, 0 closed. Last sheet: 5 open, 50 merged, 5 closed. Not reconciled.
- Twelve commits on main since 15:03, from cf0d9e06 (15:48) to cb499d77 (17:24, newest). PRs 85 to 96 are merged.
- Rust code: 90,002 lines in 18 crates. Was 89,837.
- Mac load (1, 5, 15 min): 3, 6, 6. Was 4, 4, 6.
- Paid calls: 13,810, $39.9821. Was 13,806 and $39.8984. All of the change is Inworld.
- Messages: five worker frame reviews, 16:53 to 17:20. The lead's latest is still the 11:03 plan. No Ambi decision.
- Day log: no new entries.
- Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Unchanged: finish check, film runs, logged attempts, APK count, rooms, skills, decisions.

## What worked and what failed

**Worked:** no test output in this window shows anything working.

**Claimed, not tested** (PR titles and commits):
- PR 93: Inworld TTS 1.5 Max locked to the LOT channel; Orange and Yellow default to Fish Drama 3 JF-10.
- PRs 94 and 95: Pinterest-first query router, 200-node modern and cinema engine, Flickr black-and-white connector.
- PR 91: three-layer harvester with vetoes and Pinterest clip harvesting.
- PRs 86, 88, 90: zero-black timeline, three-minute proof, 20 to 30 minute stress benchmark.
- PR 87: harvester wire bytes cut 10 times. Commit cf0d9e06 says 73.4 times. Conflict; not measured.
- PR 96: a command-line fix and a test mock fix.

**Failed or weak:**
- Every merged PR from 37 to 96 lists a FAILURE check.
- Day log, 12:14 (MUNGURA): no A100 run receipt. The end-to-end Colab render is not evidenced.
- Day log, 12:21 (MUNGURA): no pytest or harvester run receipt. The test file exists, never run.
- Worker frame reviews, 16:53 to 17:20: 21 frames, coherence 8 to 72 on the worker's scale. The film is not named. The worker flags AI-looking noir portraits, search-query labels shown as title bars, wrong subjects (a matador, a child on a forest path, a pin-up), and near-black frames with one word, "Breathe...". These are the worker's judgments, not Ambi's.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec, one-minute depiction: "is very weak".
- 6 Dec, screen clutter and sound: "too much on the screen at once", "a mess".
- 6 Dec, agent spend: "useless".
- 8 Dec, Juju Lite films, via the lead: "such terrible slop".
- 9 Dec, teacup film, via the worker: "worst video I've ever seen"; "none of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. The facts do not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov 11:25.
- The one DONE run: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, stopped at Pictures and form. Newest FAILED: proof12c, stopped at Render and mix.
- The lead's 9 Dec final renders are not in the run list. Not reconciled.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- No voice in any real film. No sound check has a result.
- Story Drama 2D: stopped on 9 Dec before its sound check. Its season check is the agent's own.
- Code: 90,002 lines in 18 crates; 60 skills; 35 decisions; 17 design-system libraries on disk.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec. Browser checks of 6 and 7 Dec not re-run after v1.0.1.
- Claimed, not tested: installer progress, Cancel, resume and direct launch (PRs 67 to 70); Juju Lite browser setup (PR 66); scroll and mobile fixes (76, 78, 81); instant Ideas swap (81).
- PR 71 (merged 08:09, before the plan) has a title naming the same three items as the lead's 11:03 plan: a four-step playbook, a zero-version guide, a quiet Online dot. PR 82 names "Setup & Apps". Whether they match the plan is not checked.
- VPN: the plan limits it to the Colab app and names Windscribe. PR 82 names Proton Unlimited VPN. Which one ships is not on record.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built, as far as on record: the Guide and Tips switch; the sign-in lockout.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.

## Agents running now

- The live agent page did not answer. Running agents are unknown. This is not proof that nothing runs.
- Lead: the latest message is the 11:03 plan. He says he edited no files.
- Workers: five frame reviews, the last at 17:20. These are reports only.
- Day log: MUNGURA's 12:14 and 12:21 entries both report committed work and both say verification was not run.

## Money spent on services

Total: $39.9821 over 13,810 calls.
- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.3336, 669 ok, 2 failed. Last ok 10 Dec 16:34. Up $0.0837 since the last sheet.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no ledger line. Colab and A100 runs not on record.
- Google account balance: −CA$4.67, read by the lead at 10:39 on 09 Dec. Not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Google balance below $0. API voice and images blocked.
- No voice in any real film.
- Every merged PR from 37 to 96 lists a FAILURE check. Not reconciled.
- PR counts moved from 50/5/5 to 60/0/0. Not reconciled.
- Claims in PRs 63 to 96 and their commits: not tested. The 10 times vs 73.4 times conflict is open.
- Colab: no end-to-end render on record. The "10x faster" claim is not measured.
- Harvester: test file exists, never run.
- Worker frame reviews: the film is not named. Their flags are open.
- VPN: two names on record (Proton, Windscribe). Scope not settled.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Python or Rust for the two servers: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflict: sentence limit 13.8 words in one rule, 18.0 in code.
- Windows first-launch warnings for the browser: no fix on record.
- Setup plan and PRs 71 and 82 may overlap. Not on record.

## Waiting on Ambi

1. What is due in 3 hours: which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. ABV v10 voice (PRs 83 and 93): no listen on record.
4. Story Drama 2D: direction on the season engine and the unfinished sound check.
5. Google balance: no top-up or spend decision on record.
6. The lead's 11:03 setup plan: no decision on record.















# Sheet of 15:23 EAT, Thu 10 Dec 2026

## Changed since the last sheet

- As of 15:23 EAT, Thu 10 Dec 2026. Last sheet: 13:22 EAT, same day.
- Pull requests: 5 open, 50 merged, 5 closed. Same count as the last sheet. The last sheet's 73 to 83 merged list is unchanged in this data.
- Newest commit on main: 7ef3ef51, 10 Dec 15:03, "wave 8 creative messiness OS, OAuth live vision, Pinterest v2, 5x parallel harvester, 11-seat Juju Lite roster & 17.1m ABV v10 pilot". Commit a33bbde1 (13:17) is now second. Commit 9233a9a0 (12:58) and the commits before it are older.
- Commit 7ef3ef51 is the only new commit since the last sheet. Its title says a 17.1 minute ABV v10 pilot. The title is a claim only.
- Rust code: 89,837 lines in 18 crates. It was 89,336 on the last sheet.
- Mac load (1, 5, 15 min): 4, 4, 6. It was 2, 3, 3.
- Paid calls, spend, finish check, film runs, logged attempts, APK count, rooms, skills and decisions: unchanged.
- Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Messages: none after the lead's 11:03 plan. No Ambi decision on it.
- Day log: none new since the last sheet.

## What worked and what failed

**Worked:** no test output in this window shows anything working.

**Claimed, not tested** (PR titles, commits, day log):
- PRs 73 to 82, as before: Colab Python 3.12 venv, uv and protobuf fixes, CUDA link, stale GPU kill, 900 s startup, A100 token limit, live Colab status, voice upload, Ideas and Settings scroll fixes, mobile fixes, Proton Unlimited VPN guide.
- PR 83 and commit a33bbde1: JF-21 upgraded to ABV v10 on a four-wave A100 loop; hiss-free pause wedges. No listen on record.
- Commit 7ef3ef51 (15:03): wave 8 creative messiness OS, OAuth live vision, Pinterest v2, 5x parallel harvester, 11-seat Juju Lite roster, 17.1 minute ABV v10 pilot. No test or run on record.
- Commit 9233a9a0: seal desk wave 7, blink-free maps, anti-furniture harvester, Folio chanting, Drama 3 pause wedges.
- Commit 3d20cf14: wave 6 harvester. Day log: test file exists, never run.
- Still untested from earlier: 21 Fish voice samples; ABV v9 LoRA on H100; live voice playback; live cross-login test; browser installer progress and Cancel (PR 68); Mac and APK builders (PR 39); cross-device Fish sync (PR 64). Notebook "AST-verified" (PR 63) is a parse check only.

**Failed or weak:**
- Every merged PR from 34 to 83 lists a FAILURE check, including all eleven new ones.
- Day log, 12:14 (MUNGURA): no A100 run receipt. The notebook fixes are committed; the end-to-end Colab render is not evidenced from that machine.
- Day log, 12:21 (MUNGURA): no pytest run or harvester run receipt. Four Dec-09 docs remain untracked.
- Spirit-body demo, 20:44 on 9 Dec: the worker judged arms rigid tubes, hands flat paddles, head flat. The lead calls the look "vector", the clean style Ambi rejected. The lead reports a wobble check passed; no output on record.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec, one-minute depiction: "is very weak".
- 6 Dec, screen clutter and sound: "too much on the screen at once", "a mess".
- 6 Dec, agent spend: "useless".
- 8 Dec, Juju Lite films, via the lead: "such terrible slop".
- 9 Dec, teacup film, via the worker: "worst video I've ever seen"; "none of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. The facts do not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov 11:25.
- The one DONE run: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, stopped at Pictures and form. Newest FAILED: proof12c, stopped at Render and mix.
- The lead's 9 Dec final renders are not in the run list. Not reconciled.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- No voice in any real film. No sound check has a result.
- Story Drama 2D: TEHUTI built a puppet studio, a season engine and skill pages. Its season check (9 of 9 planted faults caught) is the agent's own. Its session stopped on 9 Dec before the sound check. Donor ledgers pending.
- Worker's diagnosis, in Ambi's terms (9 Dec): no plan before the picture; pictures not tied to the line; broken bodies from code drawing; stacked text; agents forgetting taught rules.
- Code: 89,837 lines in 18 crates; 60 skills; 35 decisions; 17 design-system libraries on disk.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec. Browser checks of 6 and 7 Dec not re-run after v1.0.1.
- Claimed, not tested: browser installer progress, Cancel, resume and direct launch (PRs 68 to 70); removed "Standalone Browser App" card and network-first cache (PR 67); Juju Lite browser setup (PR 66); scroll and mobile fixes (76, 78, 81); instant Ideas swap (81).
- PR 71 claims a zero-version guide and a quiet Online dot. PR 82 claims the Setup and Apps rename. The lead's 11:03 plan asked for both. Whether they match the plan is not on record.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built, as far as on record: the Guide and Tips switch; the sign-in lockout.
- Lead's 11:03 plan: one setup playbook with four rows (free VPN, Colab GPU, channel browsers, one message); a six-stop guide that opens the same playbook; a status dot with one word. No Ambi decision.
- VPN scope: the plan limits the VPN to the Colab app. The plan names Windscribe; PR 82 names Proton Unlimited VPN. Which one ships, and whether it is scoped as the plan says, is not on record.
- Windows first-launch warnings for the browser: no fix on record.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show a failing check. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown. No transcripts in the last 10 minutes. This is not proof that nothing runs.
- From messages only: the lead's latest is the 11:03 plan; it says he edited no files.
- Day log: MUNGURA's 12:14 and 12:21 entries both report committed work and both say verification was not run.

## Money spent on services

Total: $39.8984 over 13,806 calls. Unchanged.
- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.2499, 666 ok, 1 failed. Last ok 09 Dec 14:11.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no line in the ledger. Colab and A100 runs not on record.
- Google account balance: −CA$4.67, read by the lead at 10:39 on 09 Dec. Not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Google balance below $0. API voice and images blocked.
- No voice in any real film.
- Every merged PR from 34 to 83 lists a FAILURE check. Not reconciled.
- PR count: 50 merged and 5 closed on both sheets. Not reconciled with the earlier 46 and 9.
- Claims in PR titles, commits and day log from PR 63 on, and commit 7ef3ef51: not tested.
- Colab: no end-to-end render on record. The "10x faster" claim is not measured.
- Harvester: test file exists, never run.
- VPN: two names on record (Proton, Windscribe); scope on PR 82 not on record.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python or Rust: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflict: sentence limit 13.8 words in one rule, 18.0 in code.
- Setup plan and PRs 71 and 82 may overlap. Not on record.

## Waiting on Ambi

1. What is due in 3 hours: which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. Spirit-body demo: play the 8-second video and say whether the motion feels right (lead, 19:54, 09 Dec).
4. ABV v10 voice (PR 83, commit 7ef3ef51): no listen on record.
5. Story Drama 2D: direction on the season engine and the unfinished sound check.
6. Google balance: no top-up or spend decision on record.
7. The lead's 11:03 setup plan: no decision on record.
















# Sheet of 13:22 EAT, Thu 10 Dec 2026

## Changed since the last sheet

- As of 13:22 EAT, Thu 10 Dec 2026. Last sheet: 11:19 EAT, same day.
- Pull requests 73 to 83 merged, all since the last sheet. Count now: 5 open, 50 merged, 5 closed. The last sheet read 46 merged and 9 closed. 46 plus 11 would be 57, so the old count was wrong. Not reconciled.
- Newest commit on main: a33bbde1 (10 Dec 13:17). Twelve commits listed from 11:28 to 13:17.
- Rust code: 89,336 lines in 18 crates. It was 87,807.
- Mac load (1, 5, 15 min): 2, 3, 3. It was 3, 14, 18.
- Day log: two entries by MUNGURA, 12:14 and 12:21, on the voice lane and on Juju Lite's browser and harvester work.
- Messages: none after the lead's 11:03 plan. No Ambi decision on it.
- Unchanged: paid calls, spend, finish check, film runs, logged attempts, APK count.
- Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.

## What worked and what failed

**Worked:** no test output in this window shows anything working.

**Claimed, not tested** (PR titles, commits, day log):
- PRs 73 to 82: Colab Python 3.12 venv, uv and protobuf fixes, CUDA link, stale GPU kill, 900 s startup, A100 token limit, live Colab status, voice upload, Ideas and Settings scroll fixes (76, 78, 81), mobile fixes (81), Proton Unlimited VPN guide (82).
- PR 83 and commit a33bbde1: JF-21 upgraded to ABV v10 on a four-wave A100 loop; hiss-free pause wedges. No listen on record.
- Commit 9233a9a0: seal desk wave 7, blink-free maps, anti-furniture harvester, Folio chanting, Drama 3 pause wedges.
- Commit 3d20cf14: wave 6 harvester. Day log: test file exists, never run.
- Still untested from earlier: 21 Fish voice samples; ABV v9 LoRA on H100; live voice playback; live cross-login test; browser installer progress and Cancel (PR 68); Mac and APK builders (PR 39); cross-device Fish sync (PR 64). Notebook "AST-verified" (PR 63) is a parse check only.

**Failed or weak:**
- Every merged PR from 34 to 83 lists a FAILURE check, including all eleven new ones.
- Day log, 12:14: no A100 run receipt. The notebook fixes are committed; the end-to-end Colab render is not evidenced.
- Spirit-body demo, 20:44 on 9 Dec: the worker judged arms rigid tubes, hands flat paddles, head flat. The lead calls the look "vector", the clean style Ambi rejected. The lead reports a wobble check passed; no output on record.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec, one-minute depiction: "is very weak".
- 6 Dec, screen clutter and sound: "too much on the screen at once", "a mess".
- 6 Dec, agent spend: "useless".
- 8 Dec, Juju Lite films, via the lead: "such terrible slop".
- 9 Dec, teacup film, via the worker: "worst video I've ever seen"; "none of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. The facts do not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov 11:25.
- The one DONE run: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, stopped at Pictures and form. Newest FAILED: proof12c, stopped at Render and mix.
- The lead's 9 Dec final renders are not in the run list. Not reconciled.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- No voice in any real film. No sound check has a result.
- Story Drama 2D: TEHUTI built a puppet studio, a season engine and skill pages. Its season check (9 of 9 planted faults caught) is the agent's own. Its session stopped on 9 Dec before the sound check. Donor ledgers pending.
- Worker's diagnosis, in Ambi's terms (9 Dec): no plan before the picture; pictures not tied to the line; broken bodies from code drawing; stacked text; agents forgetting taught rules.
- Code: 89,336 lines in 18 crates; 60 skills; 35 decisions; 17 design-system libraries on disk.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec. Browser checks of 6 and 7 Dec not re-run after v1.0.1.
- Claimed, not tested: browser installer progress, Cancel, resume and direct launch (PRs 68 to 70); removed "Standalone Browser App" card and network-first cache (PR 67); Juju Lite browser setup (PR 66); scroll and mobile fixes (76, 78, 81); instant Ideas swap (81).
- PR 71 claims a zero-version guide and a quiet Online dot. PR 82 claims the Setup and Apps rename. The lead's 11:03 plan asked for both. Whether they match the plan is not on record.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built, as far as on record: the Guide and Tips switch; the sign-in lockout.
- Lead's 11:03 plan: one setup playbook with four rows (free VPN, Colab GPU, channel browsers, one message); a six-stop guide that opens the same playbook; a status dot with one word. No Ambi decision.
- VPN scope: the plan limits the VPN to the Colab app. The plan names Windscribe; PR 82 names Proton Unlimited VPN. Which one ships, and whether it is scoped as the plan says, is not on record.
- Windows first-launch warnings for the browser: no fix on record.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show a failing check. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown. No transcripts in the last 10 minutes. This is not proof that nothing runs.
- From messages only: the lead's latest is the 11:03 plan; it says he edited no files.
- Day log: MUNGURA's 12:14 and 12:21 entries both report committed work and both say verification was not run.

## Money spent on services

Total: $39.8984 over 13,806 calls. Unchanged.
- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.2499, 666 ok, 1 failed. Last ok 09 Dec 14:11.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no line in the ledger. Colab and A100 runs not on record.
- Google account balance: −CA$4.67, read by the lead at 10:39 on 09 Dec. Not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Google balance below $0. API voice and images blocked.
- No voice in any real film.
- Every merged PR from 34 to 83 lists a FAILURE check. Not reconciled.
- PR count: 50 merged and 5 closed now; 46 and 9 on the last sheet. Not reconciled.
- Claims in PR titles, commits and day log from PR 63 on: not tested.
- Colab: no end-to-end render on record. The "10x faster" claim is not measured.
- Harvester: test file exists, never run.
- VPN: two names on record (Proton, Windscribe); scope on PR 82 not on record.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python or Rust: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflict: sentence limit 13.8 words in one rule, 18.0 in code.
- Setup plan and PRs 71 and 82 may overlap. Not on record.

## Waiting on Ambi

1. What is due in 3 hours: which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. Spirit-body demo: play the 8-second video and say whether the motion feels right (lead, 19:54, 09 Dec).
4. ABV v10 voice (PR 83): no listen on record.
5. Story Drama 2D: direction on the season engine and the unfinished sound check.
6. Google balance: no top-up or spend decision on record.
7. The lead's 11:03 setup plan: no decision on record.

















# Sheet of 11:19 EAT, Thu 10 Dec 2026

## Changed since the last sheet

- As of 11:19 EAT, Thu 10 Dec 2026. Last sheet: 09:18 EAT, same day.
- Pull requests 69 to 72 merged (06:30 to 08:15 UTC, 10 Dec). The count stays at 5 open, 46 merged, 9 closed, so it did not rise by four. The list now has 46 merged, so count and list agree.
- Newest commit on main: 9b6e50a3 (10 Dec 11:15), replacing 032523b7. New since the last sheet: 50e8f6cb, c85ac272, 85b24554, 9b6e50a3.
- Rust code: 87,807 lines in 18 crates. It was 85,818.
- Mac load (1, 5, 15 min): 3, 14, 18. It was 35, 22, 16.
- Unchanged: paid calls, spend, finish check, film runs, logged attempts, APK count, and agent transcripts (0 in the last 10 minutes).
- The live agent page did not answer. Running agents are unknown.
- New message: the lead, 11:03, a plan for the setup playbook, the guide and the status dot. The lead says he edited no files. Nothing in the plan is built.
- Day log: none.

## What worked and what failed

**Worked:** no test output in this window shows anything working. Every merged pull request from 34 to 72 lists a FAILURE check.

**Claimed, not tested** (PR titles and commits):
- PR 69: free open-source VPN card, resumable browser downloader, cleaner Apps screen.
- PR 70: direct native browser launch, Spotlight link, top-level Open button.
- PR 71: Colab A100 fix, four-step beginner playbook, zero-version guide, quiet status dot. It merged at 11:09, after the lead's 11:03 note that the guide still showed a version. Whether PR 71 and the lead's plan are the same work is not on record.
- PR 72: hot-patch for a newer vllm and Python 3.13 in the Colab notebook.
- Commit 50e8f6cb: Wave-3 seal-desk reasoning, anti-random-art veto, dark maps.
- Still untested from earlier: 21 Fish voice samples; ABV v9 LoRA on H100; live voice playback; live cross-login test; browser installer progress and Cancel (PR 68); Mac and APK builders (PR 39); Colab routing (PR 65); cross-device Fish sync (PR 64). Notebook "AST-verified" (PR 63) is a parse check only.

**Failed or weak:**
- Spirit-body demo, 20:44 on 09 Dec: the worker judged arms rigid tubes, hands flat paddles, head flat. The lead calls the look "vector", the clean style Ambi rejected. The lead reports a wobble check passed; no output on record.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec, one-minute depiction: "is very weak".
- 6 Dec, screen clutter and sound: "too much on the screen at once", "a mess".
- 6 Dec, agent spend: "useless".
- 8 Dec, Juju Lite films, via the lead: "such terrible slop".
- 9 Dec, teacup film, via the worker: "worst video I've ever seen"; "none of this is the 4phy system".
- Undated, via the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. The facts do not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov 11:25.
- The one DONE run: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, stopped at Pictures and form. Newest FAILED: proof12c, stopped at Render and mix.
- The lead's 09 Dec final renders are not in the run list. Not reconciled.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- No voice in any real film. No sound check has a result.
- Story Drama 2D: TEHUTI built a puppet studio, a 200-episode season engine and skill pages. Its season check (9 of 9 planted faults caught) is the agent's own. Donor ledgers pending. In progress.
- Worker's diagnosis, in Ambi's terms: no plan before the picture; pictures not tied to the line; broken bodies from code drawing; stacked text; agents forgetting taught rules.
- Code: 87,807 lines in 18 crates; 60 skills; 35 decisions; 17 design-system entries on disk.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec. Browser checks of 6 and 7 Dec were not re-run after v1.0.1.
- Claimed, not tested: browser installer with progress, Cancel, resume and direct launch (PRs 68 to 70); removed "Standalone Browser App" card and network-first cache (PR 67); Juju Lite browser setup (PR 66).
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built: the Guide & Tips switch and sign-in lockout.
- Lead's plan, not built: one setup playbook with four rows (free VPN, Colab GPU, channel browsers, one message); a six-stop guide that opens the same playbook; a status dot with one word, "Online" or "Offline", replacing the two floating pills.
- The lead says a whole-machine VPN would route the browser with the LOT login, so the plan limits the VPN to the Colab app. The lead also flags Windows first-launch warnings for the browser and a browser-specific menu path. No fix built.
- No Ambi decision on the 11:03 plan is on record.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show a failing check. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown. No transcripts in the last 10 minutes. This is not proof that nothing runs.
- From messages only: the lead's latest report is the 11:03 plan, and it edited no files. No worker message in this window.
- Earlier, 09 Dec: the lead's spirit-body work ended 19:54. TEHUTI's session stopped before its sound check. The worker's fleet finished by 20:52.

## Money spent on services

Total: $39.8984 over 13,806 calls. Unchanged.
- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.2499, 666 ok, 1 failed. Last ok 09 Dec 14:11.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no line in the ledger. Colab and H100 runs not on record.
- Google account balance: −CA$4.67, read by the lead at 10:39 on 09 Dec. Not re-read. API voice and images blocked until above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Google balance below $0. API voice and images blocked.
- No voice in any real film.
- Merged PRs 34 to 72 each list a FAILURE check. Not reconciled.
- Claims in PR titles and commits from PR 63 on: not tested.
- Colab notebook: no run on record. The "10x faster" claim is not measured.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python or Rust: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflict: sentence limit 13.8 words in one rule, 18.0 in code.
- Setup plan (lead, 11:03) and PR 71 may overlap. Not on record.

## Waiting on Ambi

1. What is due in 3 hours: which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec. No answer on record.
2. The worker's five questions, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. Spirit-body demo: play the 8-second video and say whether the motion feels right (lead, 19:54, 09 Dec).
4. Story Drama 2D: direction on the season engine and the unfinished sound check.
5. Google balance: no top-up or spend decision on record.
6. The lead's 11:03 setup plan: no decision on record.


















# Sheet of 09:18 EAT, Thu 10 Dec 2026

## Changed since the last sheet

- As of 09:18 EAT, Thu 10 Dec 2026. Last sheet: 07:17 EAT, same day.
- Pull requests 64 to 68 merged, between 02:35 and 06:17 UTC on 10 Dec (new pull requests since the last sheet: 55 to 63 were already in the last sheet). Pull requests 55 to 68 are all merged. No new open or closed pull requests are named in FACTS. The count now reads 5 open, 46 merged, 9 closed. The count is the same as the last sheet and does not match the list of merged numbers. Not reconciled.
- Newest commit on main: 032523b7 (10 Dec 09:17), replacing 7901a526. Commits since the last sheet: 5fc27e2f, 28baf9f8, 0256dc8d, f53f2057, 1445c42f, 902d4ffc, 15f5eb93, fa6a3677, e343700c, 7c145b85, 032523b7. Several commit messages say "Merge" or name the seal-desk and browser work.
- Rust code: 85,818 lines in 18 crates. It was 78,676 at the last sheet.
- Mac load (1, 5, 15 min): 35, 22, 16. It was 4, 3, 4.
- Logged attempts, paid calls, spend, finish check, film runs and APK count: unchanged from the last sheet.
- The live agent page did not answer. Running agents are unknown. Transcripts in the last 10 minutes: 0.
- No messages from the lead or workers. No day log entries.

## What worked and what failed

**Worked:** nothing in this window is shown to work by any test output. Every merged pull request since the last sheet lists a FAILURE check.

**Claimed, not tested** (commit messages and pull request titles):
- Camoufox installer with a live progress bar and a Cancel button (PRs 66, 68). Not tested.
- Seal-desk "Wave-2 cinema polish", a 6-sim script adapter, "zero-defect Desktop+Mobile UI" (commit e343700c). Not tested.
- Cross-device Mac and phone Fish sync, Drive fallback, Colab VRAM guard (PR 64). Not tested.
- Colab routing: L4 to one Fish model, A100 and H100 to another (PR 65). Not tested.
- Notebook cells "AST-verified" (PR 63). That is a parse check. No notebook run on record.
- Earlier claims from the last sheet still stand as not tested: 21 Fish voice samples "audited", ABV v9 LoRA "4-round 1800-step" on H100 (PR 61), live voice playback and refresh fix (PRs 59, 60), live cross-login Test button (PR 62).

**Failed or weak, from earlier:**
- Skill test: 7 of 9 pass (11:42, 09 Dec). Two failures, not explained.
- Spirit-body demo: the worker judged at 20:44, 09 Dec, that arms are rigid tubes, hands are flat paddles, head is flat. The lead calls the look "vector", the clean style Ambi rejected. The lead reports a wobble check passed; no output on record.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec, one-minute depiction: "is very weak".
- 6 Dec, screen clutter and sound: "too much on the screen at once" and "a mess".
- 6 Dec, agent spend: "useless".
- 8 Dec, Juju Lite films, reported second-hand by the lead: "such terrible slop".
- 9 Dec, teacup film, reported by the worker: "worst video I've ever seen", and "none of this is the 4phy system".
- Undated, reported by the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. The facts do not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. No run since 25 Nov 11:25.
- The one DONE run named: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, stopped at Pictures and form. Newest FAILED: proof12c, stopped at Render and mix. Of the twelve newest runs, five stopped at Deal and package and three at Render and mix.
- The lead's 09 Dec final renders are not in the run list. Not reconciled.
- No voice in any real film. No sound check has a result.
- Story Drama 2D: TEHUTI built a puppet studio, a 200-episode season engine and skill pages. The season engine check (0 faults, 9 of 9 planted faults caught) is the agent's own check. Donor ledgers pending. In progress.
- Worker's diagnosis, in Ambi's terms: no plan before the picture; pictures not tied to the line; broken bodies from code drawing; stacked text; agents forgetting taught rules.
- Code: 85,818 lines in 18 crates, 60 skills, 35 decisions, 17 design-system libraries on disk.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec. Browser checks on 6 and 7 Dec were not re-run after v1.0.1.
- New since the last sheet: a Camoufox browser installer with progress and Cancel (PR 68), a Juju Lite browser setup (PR 66), and a removed "Standalone Browser App" card with a network-first service worker (PR 67). All claimed, not tested.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built: the six-stop guide tour, the Guide & Tips switch, sign-in lockout.
- PR 60 claims route and scroll now survive a refresh. Not tested.
- PR 58 claims a tightened voice page with 21 voice samples. Not tested.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show a failing check. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown. No transcripts in the last 10 minutes. This is not proof that nothing runs.
- From messages only: the lead's spirit-body work ended 19:54, 09 Dec. TEHUTI's session stopped before its sound check. The worker's fleet finished by 20:52, 09 Dec.

## Money spent on services

Total: $39.8984 over 13,806 calls. Unchanged.
- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.2499, 666 ok, 1 failed. Last ok 09 Dec 14:11.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no line in the ledger. Colab and H100 runs are not on record.
- Google account balance: −CA$4.67, as the lead read it at 10:39 on 09 Dec. API voice and images stay blocked until it is above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Google balance below $0. API voice and images blocked.
- No voice in any real film. The 11:50 listening check, 09 Dec, has no result.
- Pull requests 34 to 68 each list a FAILURE check. Not reconciled.
- Commit-title claims (db2c64ab and the commits after it, including 032523b7): not tested.
- Colab notebook: no run on record. The "10x faster" claim is not measured.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python or Rust: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflicts: sentence limit 13.8 words in one rule, 18.0 in code.
- Mac load rose from 4 to 35 (1 min) since the last sheet. Cause not on record.

## Waiting on Ambi

1. **What is due in 3 hours**: which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec, with no deliverable named. No answer on record.
2. **The worker's five questions**, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. **Spirit-body demo**: play the 8-second video and say whether the motion feels right (lead, 19:54, 09 Dec).
4. **Story Drama 2D**: direction on the season engine and the unfinished sound check.
5. **Google balance**: no top-up or spend decision on record.



















# Sheet of 07:17 EAT, Thu 10 Dec 2026

## Changed since the last sheet

- As of 07:17 EAT, Thu 10 Dec 2026. Last sheet: 05:16 EAT, same day.
- Nine pull requests merged, numbers 55 to 63, between 05:35 and 07:06 EAT. All are voice work or UI fixes. The count now reads 5 open, 46 merged, 9 closed. The count rose by six, not nine. Not reconciled.
- Newest commit on main: 7901a526 (10 Dec 07:06), replacing fa8bad28.
- Mac load (1, 5, 15 min): 4, 3, 4. It was 2, 2, 3.
- No messages from the lead or workers. No day log entries.
- The live agent page did not answer. Running agents are unknown. Transcripts in the last 10 minutes: 0.
- Unchanged: spend ($39.8984 over 13,806 calls), finish check (1 of 23), film runs (4 DONE, 4 FAILED, 24 HOLD), logged attempts (581 kept, 76 reverted, 52 inconclusive), one APK file built.

## What worked and what failed

**Worked:** nothing in this window is shown to work. The nine merged pull requests list their own features. Every one of them lists a FAILURE check (9 of 9). No test output is on record for any of them.

**Claimed, not tested** (pull request titles and commit messages):
- 21 Fish voice samples "audited" by Juju Ear (PR 57).
- An ABV v9 LoRA trainer, "4-round 1800-step" on H100 (PR 61). No training run on record.
- Notebook cells "AST-verified" (PR 63). That is a parse check. No notebook run on record.
- Live voice playback and refresh fix (PRs 59, 60).
- Live cross-login Test button (PR 62).

**Failed or weak, from earlier:**
- Skill test: 7 of 9 pass (11:42, 09 Dec). Two failures, not explained.
- Spirit-body demo: the worker judged at 20:44, 09 Dec, that arms are rigid tubes, hands are flat paddles, head is flat. The lead calls the look "vector", the clean style Ambi rejected. The lead reports a wobble check passed; no output on record.

**Ambi's refusals and verdicts** (his sense, not softened):
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec, one-minute depiction: "is very weak".
- 6 Dec, screen clutter and sound: "too much on the screen at once" and "a mess".
- 6 Dec, agent spend: "useless".
- 8 Dec, Juju Lite films, reported second-hand by the lead: "such terrible slop".
- 9 Dec, teacup film, reported by the worker: "worst video I've ever seen", and "none of this is the 4phy system".
- Undated, reported by the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. The facts do not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. No run since 25 Nov 11:25.
- The one DONE run named: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, stopped at Pictures and form. Newest FAILED: proof12c, stopped at Render and mix. Of the twelve newest runs, five stopped at Deal and package and three at Render and mix.
- The lead's 09 Dec final renders are not in the run list. Not reconciled.
- No voice in any real film. No sound check has a result.
- Story Drama 2D: TEHUTI built a puppet studio, a 200-episode season engine and skill pages. The season engine check (0 faults, 9 of 9 planted faults caught) is the agent's own check. Donor ledgers pending. In progress.
- Worker's diagnosis, in Ambi's terms: no plan before the picture; pictures not tied to the line; broken bodies from code drawing; stacked text; agents forgetting taught rules.
- Code: 78,676 lines in 18 crates, 60 skills, 35 decisions, 17 design-system libraries on disk.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec. Browser checks on 6 and 7 Dec were not re-run after v1.0.1.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built: the six-stop guide tour, the Guide & Tips switch, sign-in lockout.
- PR 60 claims route and scroll now survive a refresh. Not tested.
- PR 58 claims a tightened voice page with 21 voice samples. Not tested.
- PR 54 (merged 09 Dec) names a control plane. Not tested.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show a failing check. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown. No transcripts in the last 10 minutes. This is not proof that nothing runs.
- From messages only: the lead's spirit-body work ended 19:54, 09 Dec. TEHUTI's session stopped before its sound check. The worker's fleet finished by 20:52, 09 Dec.

## Money spent on services

Total: $39.8984 over 13,806 calls. Unchanged.
- DeepSeek: $11.1336, 7,287 ok, 23 failed. Last ok 29 Nov.
- OpenRouter: $12.368, 5,574 ok, 49 failed. Last ok 28 Nov.
- Google: $11.7224, 170 ok, 16 failed. Last ok 09 Dec 10:35.
- Inworld: $4.2499, 666 ok, 1 failed. Last ok 09 Dec 14:11.
- WaveSpeed: $0.288, 6 ok, 2 failed. Last ok 25 Nov.
- Unsettled: $0.1365, 9 failed. Lead-test: $0.00, 3 failed.
- Fish Audio: no line in the ledger. Colab and H100 runs are not on record.
- Google account balance: −CA$4.67, as the lead read it at 10:39 on 09 Dec. API voice and images stay blocked until it is above $0. No top-up on record.
- No spend rule from Ambi since "useless" (6 Dec).

## Broken, blocked or open

- Google balance below $0. API voice and images blocked.
- No voice in any real film. The 11:50 listening check, 09 Dec, has no result.
- Nine merged pull requests, each with a FAILURE check. Not reconciled.
- Earlier pull requests 34 to 54 each list a FAILURE check. Not reconciled.
- Commit-title claims (db2c64ab and the commits after it): not tested.
- Colab notebook: no run on record. The "10x faster" claim is not measured.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python or Rust: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflicts: sentence limit 13.8 words in one rule, 18.0 in code.

## Waiting on Ambi

1. **What is due in 3 hours**: which upload, which channel, how long. The worker's deadline passed 23:52, 09 Dec, with no deliverable named. No answer on record.
2. **The worker's five questions**, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. **Spirit-body demo**: play the 8-second video and say whether the motion feels right (lead, 19:54, 09 Dec).
4. **Story Drama 2D**: direction on the season engine and the unfinished sound check.
5. **Google balance**: no top-up or spend decision on record.




















# Sheet of 05:16 EAT, Thu 10 Dec 2026

## Changed since the last sheet

- As of 05:16 EAT, Thu 10 Dec 2026. Last sheet: 22:57 EAT, Wed 09 Dec.
- No messages from the lead or workers since the last sheet. No day log entries.
- Transcripts written in the last 10 minutes: 0 (same as before). Mac load 2, 2, 3 (was 4, 3, 2).
- The live agent page did not answer again. Running agents are unknown.
- No new commits on main. The newest is fa8bad28, merged 09 Dec 17:14 EAT.
- Unchanged: pull requests (5 open, 40 merged, 9 closed), spend ($39.8984 over 13,806 calls), finish check (1 of 23), film runs (4 DONE, 4 FAILED, 24 HOLD), logged attempts (581 kept, 76 reverted, 52 inconclusive).
- The worker's 3-hour deadline (about 23:52 EAT, 09 Dec) passed with no deliverable named.
- No answer from Ambi is on record.

## What worked and what failed

**Worked** (judged by the agent that reports it; no second reader)
- TEHUTI (log 19:52, 09 Dec): the season engine rolls 200 uploads from 100 stories with 0 faults, and caught 9 of 9 planted faults (agent's check). Two fresh workers built films from the skill alone. A grin fault and a frozen encoder were found and fixed. Films u001 and u004 were checked by eye (agent). The sound check stopped before a result.
- Worker diagnosis (20:52, 09 Dec): 27 readers, then 3 skeptics. The checkers threw out three claims. Diagnosis only; nothing built.

**Failed or weak**
- Spirit-body demo: the lead reports a frame-by-frame wobble check passed. No test output is on record. TEHUTI's 19:52 log said that check had not run. The lead's later message is taken, but still no output. The worker judged the demo at 20:44: arms are rigid tubes, hands are flat paddles, head is flat. The lead calls the look "vector", the clean style Ambi rejected.
- Skill test: 7 of 9 pass (11:42, 09 Dec). Two failures, not explained.
- The lead spent about $3.02 through the API without checking the Google balance (10:39, 09 Dec). He calls it his error.

**Ambi's refusals and verdicts** (his sense, not softened)
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec, one-minute depiction: "is very weak".
- 6 Dec, screen clutter and sound: "too much on the screen at once" and "a mess".
- 6 Dec, agent spend: "useless".
- 8 Dec, Juju Lite films, reported second-hand (10:10): "such terrible slop".
- 9 Dec, teacup film, reported by the worker: "worst video I've ever seen", and "none of this is the 4phy system".
- Undated, reported by the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. The facts do not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. The one DONE run named is strip-japan: 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix. Of the twelve newest runs, five stopped at Deal and package and three at Render and mix.
- The lead's 11:44 final renders (09 Dec) are not in the run list. Not reconciled.
- Story Drama 2D: TEHUTI built a puppet studio, a 200-episode season engine and skill pages, from a request to reverse-engineer a reference channel into a skill-only design system. Donor ledgers pending. In progress.
- Worker's diagnosis, in Ambi's words: no plan before the picture; pictures not tied to the line; broken bodies from code drawing or one-image warp; too much stacked text; agents forgetting taught rules. Sound was rejected on about nine days, a sixth cause. Two quotes may be agent-pasted.
- Code: 78,676 lines in 18 crates, 60 skills, 35 decisions, 17 design-system entries on disk.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec. Browser checks on 6 and 7 Dec at 1440, 390 and 430 px. Not re-run after v1.0.1.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built: the six-stop guide tour, the Guide & Tips switch, sign-in lockout.
- PR 54 (merged 17:14 EAT) and commit db2c64ab name a control plane. Not tested.
- The lead's player (story file in, video out), reported 10:40 on 09 Dec. Not tested.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified. Commit 9193620d names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show a failing check. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Transcripts in the last 10 minutes: 0. This is not proof that nothing runs.
- From messages only: the lead's spirit-body work ended at 19:54 on 09 Dec. TEHUTI's session stopped before its sound check. The worker's 27-agent fleet finished by 20:52.

## Money spent on services

Total: $39.8984 over 13,806 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 170 ok, 16 failed, $11.7224. Last ok 09 Dec 10:35 EAT.
- Inworld: 666 ok, 1 failed, $4.2499. Last ok 09 Dec 14:11 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.
- Google account balance: −CA$4.67, as the lead read it at 10:39 on 09 Dec. API voice and images stay blocked until it is above $0. No top-up on record.
- Juju's own $40 test line: $39.90 used (the ledger total).
- Worker and fleet spend: not on record.
- No spend rule from Ambi since "useless" (6 Dec). The lead's $0 rule is his own (10:37, 09 Dec).

## Broken, blocked or open

- Google balance below $0. API voice and images blocked.
- No voice in any real film. The 11:50 listening check has no result. TEHUTI's sound check on u001 and u004 stopped before a result.
- The worker's 3-hour deadline passed with no deliverable named.
- Spirit-body demo: tube arms and paddle hands, per the worker. Not fixed.
- Merged PRs 34 to 54 each list a FAILURE check. Not reconciled.
- Commit-title claims (db2c64ab and the commits before it): not tested.
- Skill test: 2 of 9 failing (11:42, 09 Dec). Not explained.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python or Rust: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflicts: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another.
- Colab notebook never run (0 cells). The "10x faster" claim is not measured.
- Silence-panic script repeats the same shock study 5 times (worker, 20:41, 09 Dec).
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

1. **What is due in 3 hours**: which upload, which channel, how long. Blocking. No answer on record.
2. **The worker's five questions**, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. **Spirit-body demo**: play the 8-second video and say whether the motion feels right (lead, 19:54, 09 Dec).
4. **Story Drama 2D**: direction on the season engine and the unfinished sound check.
5. **Google balance**: no top-up or spend decision on record.





















# Sheet of 22:57 EAT, Wed 09 Dec 2026

## Changed since the last sheet

- As of 22:57 EAT, Wed 09 Dec 2026. Last sheet: 20:55 EAT, same day.
- Transcripts written in the last 10 minutes: 0 (was 23). Mac load 4, 3, 2 (was 3, 3, 5). The live agent page still did not answer.
- No new messages after the worker's 20:52 report. No new commits on main. The newest is fa8bad28, merged 17:14 EAT.
- Unchanged: pull requests (5 open, 40 merged, 9 closed), spend ($39.8984 over 13,806 calls), finish check (1 of 23), film runs (4 DONE, 4 FAILED, 24 HOLD), logged attempts (581 kept, 76 reverted, 52 inconclusive).
- No answer from Ambi is on record since the last sheet.

## What worked and what failed

**Worked** (judged by the agent that reports it; no second reader)
- TEHUTI (log 19:52): the season engine rolls 200 uploads from 100 stories, 0 faults, and caught 9 of 9 planted faults (agent's check). Two fresh workers built films from the skill alone. A grin fault and a frozen encoder were found and fixed. Films u001 and u004 were checked by eye (agent). The sound check was still running when the session stopped.
- Donor study (reported 08:46): three films, median shot 3.3 to 3.8 s, about 15 cuts a minute, 153 to 166 words a minute, mix about −25 LUFS, no narrator.
- Worker diagnosis (20:52): 27 readers, then 3 skeptics. The checking agents threw out three claims. Diagnosis only; nothing built.

**Failed or weak**
- Spirit-body demo: the lead reports a frame-by-frame wobble check passed. No test output is on record. TEHUTI's 19:52 log said that check had not run. The lead's later message wins, but still no output. The worker judged the demo at 20:44: arms are rigid tubes, hands are flat paddles, head is flat. The lead calls the look "vector", the clean style Ambi rejected. No commit, no paid calls (lead).
- Skill test: 7 of 9 pass (11:42). Two failures, not explained.
- The lead spent about $3.02 through the API without checking the Google balance. He calls it his error (10:39).

**Ambi's refusals and verdicts** (his sense, not softened)
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec, one-minute depiction: "is very weak".
- 6 Dec, screen clutter and sound: "too much on the screen at once" and "a mess".
- 6 Dec, agent spend: "useless".
- 8 Dec, reported second-hand (10:10), Juju Lite films: "such terrible slop".
- 9 Dec, reported by the worker, the teacup film: "worst video I've ever seen", and "none of this is the 4phy system".
- Undated, reported by the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. The facts do not name the clause.
- Whole-film runs: 4 DONE, 4 FAILED, 24 HOLD. The one DONE run named in the facts is strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix. Of the twelve newest runs, five stopped at Deal and package and three at Render and mix.
- The lead's 11:44 final renders are not in the run list. Not reconciled.
- Story Drama 2D: TEHUTI built a puppet studio, a 200-episode season engine and skill pages, from a request to reverse-engineer a reference channel into a skill-only design system. Donor ledgers pending. In progress.
- Worker's diagnosis, in Ambi's own words: no plan before the picture; pictures not tied to the line; broken bodies from code drawing or one-image warp; too much stacked text; agents forgetting taught rules. Sound was rejected on about nine days, a sixth cause. Two quotes may be agent-pasted.
- Code: 78,676 lines in 18 crates, 60 skills, 35 decisions, 17 design-system libraries on disk.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec. Browser checks on 6 and 7 Dec at 1440, 390 and 430 px. Not re-run after v1.0.1.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built: the six-stop guide tour, the Guide & Tips switch, sign-in lockout.
- PR 54 (merged 17:14 EAT) and commit db2c64ab name a control plane. Not tested.
- The lead's player (story file in, video out), reported 10:40. Not tested.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified. Commit 9193620d names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Transcripts in the last 10 minutes: 0. This is not proof that nothing runs.
- From messages only: the lead's spirit-body work ended at 19:54. TEHUTI's session stopped before its sound check. The worker's 27-agent fleet finished by 20:52.
- Ten Gemini workers: the 08:46 log says launched. Not confirmed on the live page. Plan-image probe: status unknown.

## Money spent on services

Total: $39.8984 over 13,806 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 170 ok, 16 failed, $11.7224. Last ok 09 Dec 10:35 EAT.
- Inworld: 666 ok, 1 failed, $4.2499. Last ok 09 Dec 14:11 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.
- Google account balance: −CA$4.67, as the lead read it at 10:39. API voice and images stay blocked until it is above $0. No top-up on record.
- Juju's own $40 test line: $39.90 (the ledger total).
- Worker and fleet spend: not on record.
- No spend rule from Ambi since "useless" (6 Dec). The lead's $0 rule is his own (10:37).

## Broken, blocked or open

- Google balance below $0. API voice and images blocked.
- No voice in any real film. The 11:50 listening check has no result. TEHUTI's sound check on u001 and u004 stopped before a result.
- The worker's 3-hour deadline, counted from 20:52 (about 23:52 EAT): no deliverable named.
- Spirit-body demo: tube arms and paddle hands, per the worker. Not fixed.
- Merged PRs 34 to 54 each list a FAILURE check. Not reconciled.
- Commit-title claims (db2c64ab and the commits before it): not tested.
- Skill test: 2 of 9 failing (11:42). Not explained.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python or Rust: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflicts: sentence limit 13.8 words in one rule and 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another.
- Colab notebook never run (0 cells). The "10x faster" claim is not measured.
- Silence-panic script repeats the same shock study 5 times (worker, 20:41).
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

1. **What is due in 3 hours**: which upload, which channel, how long. Blocking. No answer on record.
2. **The worker's five questions**, no answer on record: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes, with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. **Spirit-body demo**: play the 8-second video and say whether the motion feels right (lead, 19:54).
4. **Story Drama 2D**: direction on the season engine and the unfinished sound check.
5. **Google balance**: no top-up or spend decision on record.






















# Sheet of 20:55 EAT, Wed 09 Dec 2026

## Changed since the last sheet

- As of 20:55 EAT, Wed 09 Dec 2026. Last sheet: 18:53 EAT, same day.
- Transcripts written in the last 10 minutes: 23 (was 0). Mac load 3, 3, 5 (was 4, 7, 8). The live agent page still did not answer.
- Unchanged: pull requests (5 open, 40 merged, 9 closed), spend ($39.8984), finish check (1 of 23), film run counts.
- Lead, 19:39 to 19:54: built an 8-second spirit-body test film from code. Lead reports it passed a frame-by-frame wobble check. TEHUTI's 19:52 log said that check had not run. The later message wins, but no test output is on record. No commit and no paid calls, per the lead.
- TEHUTI log, 19:52: Story Drama 2D puppet studio and skill pages built. Still in progress.
- Worker, 20:38 to 20:52: diagnosis of the film bottleneck, a five-question draft, and a 27-agent read of 347 of Ambi's critiques. The worker's answers to its own questions ("➡️ Yes") are recommendations. No answer from Ambi is on record.

## What worked and what failed

**Worked** (judged by the agent that reports it; no second reader)
- TEHUTI: season engine rolls 200 uploads from 100 stories, 0 faults, caught 9 of 9 planted faults (agent's check). Two fresh workers built films from the skill alone. A grin fault and a frozen encoder were found and fixed. Films u001 and u004 checked by eye (agent). The sound check was still running when the session stopped, and two background tasks were marked stopped.
- Donor study, reported 08:46: three films, median shot 3.3 to 3.8 s, about 15 cuts a minute, 153 to 166 words a minute, mix about −25 LUFS, no narrator.

**Failed or weak**
- Spirit-body demo, judged by the worker (20:44): arms are rigid tubes, hands are flat paddles, head is flat. The lead calls the look "vector", the clean style Ambi rejected.
- Skill test: 7 of 9 pass (11:42). Two failures, not explained.
- The lead spent about $3.02 through the API without checking the Google balance. He calls it his error (10:39).

**Ambi's refusals and verdicts** (his sense, not softened)
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec, one-minute depiction: "is very weak".
- 6 Dec, screen clutter and sound: "too much on the screen at once" and "a mess".
- 6 Dec, agent spend: "useless".
- 8 Dec, reported second-hand (10:10), Juju Lite films: "such terrible slop".
- 9 Dec, reported by the worker: the teacup film, "worst video I've ever seen", and "none of this is the 4phy system".
- Undated, reported by the lead: "Understood: no more image generation". Ambi's own words are not in the facts.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. The facts do not name the clause.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix. Of the twelve newest, five stopped at Deal and package and three at Render and mix.
- The one DONE run named in the facts: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.
- The lead's 11:44 final renders are not in the run list. Not reconciled.
- Story Drama 2D: TEHUTI built it from a request to reverse-engineer a reference channel into a skill-only design system. The 200-episode engine exists. Donor ledgers still pending.
- Worker diagnosis, 20:52: the causes Ambi named himself are no plan before the picture, pictures not tied to the line, broken bodies, too much stacked text, and agents forgetting taught rules. Sound was rejected on about nine days. Two quotes may be agent-pasted. Diagnosis only; nothing built. Three skeptics tried to refute it. Two claims were rejected.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive. Code: 78,676 lines in 18 crates, 60 skills, 35 decisions.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec. Browser QA on 6 and 7 Dec at 1440, 390 and 430 px. Not re-run after v1.0.1.
- The approvals banner shows machinery counters at rest. A reviewer says this breaks Ambi's rule of no scores on the surface.
- Not built: the six-stop guide tour, the Guide & Tips switch, sign-in lockout.
- PR 54 and db2c64ab name a control plane. No web test on record.
- The lead's player (story file in, video out) is reported at 10:40. Not tested.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified. Commit 9193620d names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not run since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Transcripts written in the last 10 minutes: 23.
- From messages only: the lead's spirit-body work ended at 19:54. TEHUTI's session stopped before its sound check. The worker's 27-agent fleet finished by 20:52.
- Ten Gemini workers: the 08:46 log says launched. Not confirmed on the live page.
- Plan-image probe: status unknown.

## Money spent on services

Total: $39.8984 over 13,806 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 170 ok, 16 failed, $11.7224. Last ok 09 Dec 10:35 EAT.
- Inworld: 666 ok, 1 failed, $4.2499. Last ok 09 Dec 14:11 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.
- Google account balance: −CA$4.67, as the lead reads Google's page (10:39). API voice and images stay blocked until it is above $0. No top-up on record.
- Juju's own $40 test line: $39.90.
- Worker and fleet spend: not on record.
- No spend rule from Ambi since "useless" (6 Dec). The lead's $0 rule is his own (10:37).

## Broken, blocked or open

- Google balance below $0. API voice and images blocked.
- No voice in any real film. The 11:50 listening check has no result. TEHUTI's sound check on u001 and u004 stopped before a result.
- No deliverable named for the 3-hour deadline the worker reports (20:52).
- Spirit-body demo: tube arms and paddle hands, per the worker. Not fixed.
- Merged PRs 34 to 54 each list a FAILURE check. Not reconciled.
- Commit-title claims (db2c64ab and the commits before it): not tested.
- Skill test: 2 of 9 failing (11:42). Not explained.
- Design bake-off iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python or Rust: not decided. DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflicts: sentence limit 13.8 words in one rule and 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another.
- Colab notebook: never run (0 cells). The "10x faster" claim is not measured.
- Silence-panic script repeats the Timothy Wilson shock study 5 times (worker, 20:41).
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

1. **What is due in 3 hours**: which upload, which channel, how long. Blocking. No answer on record.
2. **The worker's five drafted questions** have no answer from Ambi: keep 3D paused for this pilot; lift the 8 Dec ban on coded scenes with conditions; use the silence-panic cold open as the pilot voice; hand-direct the pilot as the gold example; no bodies drawn in code.
3. **Spirit-body demo**: play the 8-second video and say whether the motion feels right (lead, 19:54).
4. **Story Drama 2D**: direction on the season engine and the unfinished sound check.
5. **Google balance**: no top-up or spend decision on record. Only Google can say whether images and voice bill from one credit (lead, 10:39).























# Sheet of 18:53 EAT, Wed 09 Dec 2026

## Changed since the last sheet

- This sheet: 18:53 EAT, Wed 09 Dec 2026. Last sheet: 16:52 EAT, same day.
- Pull requests: 5 open (29 to 33), 40 merged (was 39), 9 closed.
- New merge: PR 54, merged 17:14 EAT, titled "feat(juju-veve): decoupled Your-Program film engine + Relay-grade Juju Lite control plane". Its checks list FAILURE, SKIPPED and SUCCESS. Not tested.
- Main has two new commits: db2c64ab (17:08) and merge fa8bad28 (17:14). Titles only. Not tested.
- Finish check: 1 of 23 clauses true (was 2). The facts do not name the clause.
- Mac load now 4, 7, 8 (was 2, 2, 3).
- Ledger unchanged: $39.8984 over 13,806 calls.
- Film run counts unchanged. Zero transcripts written in the last 10 minutes. Live agent page still not answering.
- The lead's last message is still 11:50, about seven hours before this sheet. Nothing after it.
- Day log: none in this run. The 08:46 entry stays as recorded in the last sheet.

## What worked and what failed

**Worked** (judged by the lead; no second reader)
- Fixed frames installed and lined up; feet line identical (10:28).
- Living room redrawn in the figures' inked style (10:30).
- Plan-route images made with no API key, including a redraw from the lead's guide (10:44). One lead test.
- Scene reads right: pointing aims at the correct person (10:47).
- Grin on a shocked line fixed in the test film (11:39).
- Final films checked by eye: grin gone, nobody vanishes between speakers (11:50). The listening check was running at 11:50. No result on record.
- Donor study, reported by MUNGURA (08:46), three donor films: median shot 3.3 to 3.8 s, about 15 cuts a minute, 153 to 166 words a minute, mix about −25 LUFS, no narrator.
- Four film runs are DONE on disk. Only strip-japan is named in the facts: 60 s, 0.008751 US, 25 Nov 08:34. The last sheet called it the only DONE run. That is corrected.

**Failed or weak**
- API image and voice calls blocked by the Google balance. The lead spent about $3.02 through the API without checking the real balance first. He calls it his error (10:39).
- Skill test: 7 of 9 pass (11:42, lead). The lead says the 2 failures are a count in another design system's lane. Not explained.
- Every merged PR from 34 to 54 lists a FAILURE check. Not reconciled.

**Ambi's refusals and verdicts** (his sense, not softened)
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec 08:03, the one-minute depiction: "is very weak".
- 6 Dec 08:44, on screen clutter and sound effects: "too much on the screen at once" and "a mess".
- 6 Dec 21:42, agent spend: "useless".
- 8 Dec, reported second-hand (10:10), Juju Lite films: "such terrible slop".
- Undated, the lead reports (10:37): "Understood: no more image generation". Ambi's own words are not in the facts. The lead then made images through the plan route, a free path.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None newer than 25 Nov 11:25.
- Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix.
- Of the twelve newest runs, five stopped at Deal and package and three at Render and mix.
- The lead's 11:44 final renders are not in the run list. Not reconciled.
- The lead reports a player (story file in, video out) and a script-to-shots compiler (10:40). Not tested.
- The lead's plan (10:47): a free-route batch of seated poses, then a 200-episode engine. Neither is started in the facts.
- Commit titles only, not tested:
  - db2c64ab (17:08): decoupled film engine and control plane.
  - b794358d (16:01): v1.2 VEVE audit, live chat history, verbatim Seals 1.2.1 lock, Complete Video Taste Bible.
  - a5b7ffea: native 15 to 30 minute bot engine across 3 seals.
  - 466cf139: $0 primary-source scroll and book resolver, BiRefNet parallax.
  - 9515dba1: whisper-low music beds.
  - fecd0335: single-image depth warp locked to 0.0.
  - ab08ee85: low-thinking execution CLI.
- Story Drama 2D: the 08:46 day log entry says Ambi ordered it. Donor ledgers are pending.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Code: 78,676 lines in 18 crates, 60 skills, 35 decisions.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec.
- Browser QA ran 6 to 7 Dec at 1440, 390 and 430 px. Not re-run after v1.0.1.
- The approvals banner shows machinery counters at rest. A reviewer reports this breaks Ambi's rule of no scores on the surface.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.
- PR 54 and db2c64ab name a control plane. No web test is on record for them.
- No web or Mac surface for the lead's player is named in the facts.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0) names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not been tested since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Transcripts written in the last 10 minutes: 0.
- Ten Gemini workers: the 08:46 day log (MUNGURA) says launched via T3. Not confirmed on the live page.
- Plan-image probe was set to run in the background (lead, 10:40). Status unknown.
- Mac load 1, 5, 15 minutes: 4, 7, 8. The facts do not tie this load to any agent.

## Money spent on services

Total: $39.8984 over 13,806 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 170 ok, 16 failed, $11.7224. Last ok 09 Dec 10:35 EAT.
- Inworld: 666 ok, 1 failed, $4.2499. Last ok 09 Dec 14:11 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.
- Google account balance: −CA$4.67, as the lead reads Google's page (10:39). API voice and images stay blocked until it is above $0. No top-up on record.
- Juju's own $40 test line is at $39.90. The image runner checks it before each call and hit a limit (10:37). It is not the Google balance.
- The lead's earlier "$79.89 of $95 left" and "$0.11 per 10-minute part" were wrong (corrected 10:39). The $0.11 is an estimate, not a measurement.
- Workers' spend is not on record. No spend rule from Ambi since "useless" (6 Dec). The lead set his own $0 rule at 10:37.

## Broken, blocked or open

- Google balance below $0. API voice and images blocked (lead, 10:39).
- No voice in any real film on record. The 11:50 sound check has no result.
- Finish check: 1 of 23 clauses true.
- The 11:44 final renders are not in the run list.
- Plan-route images: one lead test, checked by no one else.
- Ten-worker launch: the day log says launched; no live confirmation.
- Merged PRs 34 to 54 each list a FAILURE check. Not reconciled.
- Commit-title claims listed above: not tested.
- Skill test: 2 of 9 failing (11:42). Not explained.
- Design bakeoff iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python juju-lite or Rust juju-serve: not decided.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflicts: sentence limit 13.8 words in one rule and 18.0 in code. Reading level "Grade-6" in one file and "10-year-old" in another.
- Map spec not rendered. Juju Bench: six files designed, not started.
- Mac load rising: 4, 7, 8.

## Waiting on Ambi

- No top-up request or spend decision on record since the Google balance went negative. Only the Google account can say whether images and voice bill from one credit (lead, 10:39).
- No spend rule from Ambi since "useless" (6 Dec). The lead's $0 rule is his own.
- Story Drama 2D: the 08:46 day log says Ambi ordered it. No direction on record since.
























# Sheet of 16:52 EAT, Wed 09 Dec 2026

## Changed since the last sheet

- This sheet: 16:52 EAT, Wed 09 Dec 2026. Last sheet: 14:51 EAT, same day.
- Pull requests: 5 open (29 to 33), 39 merged (was 38), 9 closed. New merge: PR 53, merged 16:05 EAT, titled "v1.2 JUJU VEVE audit, live chat history, verbatim Seals 1.2.1 lock & Complete Video Taste Bible". Its checks list FAILURE, SKIPPED and SUCCESS.
- Main has three new commits: b794358d (16:01), dfed8da0 (16:05, docs only), and merge a84393c1 (16:05). Titles only. Not tested.
- Finish check: 2 of 23 clauses true (was 1). The facts do not name the clause.
- Mac load now 2, 2, 3 (was 3, 3, 4).
- Ledger unchanged: $39.8984 over 13,806 calls.
- The day log shows no entries in this run. The 08:46 entry from the last sheet stays as recorded there.
- The lead's last message is still 11:50. Nothing after it.
- Unchanged: film run counts, zero transcripts in the last 10 minutes, live agent page not answering.

## What worked and what failed

**Worked** (judged by the lead; no second reader)
- Fixed frames installed and lined up; feet line identical (10:28).
- Living room redrawn in the figures' inked style (10:30).
- Plan-route images made with no API key, including a redraw from the lead's guide (10:44). One lead test.
- Scene reads right: pointing aims at the correct person (10:47).
- Test film: grin on a shocked line fixed (11:39). Final films checked by eye: grin gone, nobody vanishes between speakers (11:50). The listening check was running at 11:50. No result on record.
- Donor study, reported by MUNGURA (08:46), three donor films: median shot 3.3 to 3.8 s, about 15 cuts a minute, 153 to 166 words a minute, mix about −25 LUFS, no narrator.
- The only DONE film run: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.

**Failed or weak**
- API image and voice calls blocked by the Google balance. The lead spent about $3.02 through the API without checking the real balance first. He calls it his error (10:39).
- Skill test: 7 of 9 pass (11:42, lead). The lead says the 2 failures are a count in another design system's lane. Not explained.
- Every merged PR from 34 to 53 lists a FAILURE check. Not reconciled.

**Ambi's refusals and verdicts** (his sense, not softened)
- 24 Nov, code-drawn storyboard frames: "garbage".
- 24 Nov, script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov, McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov, sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec 08:03, the one-minute depiction: "is very weak".
- 6 Dec 08:44, on screen clutter and sound effects: "too much on the screen at once" and "a mess".
- 6 Dec 21:42, agent spend: "useless".
- 8 Dec, reported second-hand (10:10), Juju Lite films: "such terrible slop".
- Undated, the lead (10:37): "Understood: no more image generation". Ambi's own words are not in the facts. The lead then made images through the plan route, a free path.

## App engine and films

- Finish check: 2 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None newer than 25 Nov 11:25.
- Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix.
- Of the twelve newest runs, five stopped at Deal and package and three at Render and mix.
- The lead's 11:44 final renders are not in the run list. Not reconciled.
- The lead reports a player (story file in, video out) and a script-to-shots compiler (10:40). Not tested.
- The lead's plan (10:47): a free-route batch of seated poses, then a 200-episode engine. Neither is started in the facts.
- Commit titles only, not tested:
  - b794358d: v1.2 VEVE audit, Complete Video Taste Bible, verbatim Seals lock.
  - a5b7ffea: native 15 to 30 minute bot engine across 3 seals.
  - 466cf139: $0 primary-source scroll and book resolver, BiRefNet parallax.
  - 9515dba1: whisper-low music beds.
  - fecd0335: single-image depth warp locked to 0.0.
  - ab08ee85: low-thinking execution CLI.
  - 8f9f8141, 779f584b, c6f2639e, 4189902f: named in the last sheet; not in the current listing.
- Story Drama 2D: the 08:46 day log entry says Ambi ordered it. Donor ledgers are pending.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Code: 78,676 lines in 18 crates, 60 skills, 35 decisions.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec.
- Browser QA ran 6 to 7 Dec at 1440, 390 and 430 px. Not re-run after v1.0.1.
- The approvals banner shows machinery counters at rest. A reviewer reports this breaks Ambi's rule of no scores on the surface.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.
- No web or Mac surface for the lead's player is named in the facts.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0) names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not been tested since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Transcripts written in the last 10 minutes: 0. The lead's last message is 11:50, five hours before this sheet. Not reconciled.
- Ten Gemini workers: the 08:46 day log (MUNGURA) says launched via T3. Not confirmed on the live page.
- Plan-image probe was set to run in the background (lead, 10:40). Status unknown.

## Money spent on services

Total: $39.8984 over 13,806 calls.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 170 ok, 16 failed, $11.7224. Last ok 09 Dec 10:35 EAT.
- Inworld: 666 ok, 1 failed, $4.2499. Last ok 09 Dec 14:11 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.
- Google account balance: −CA$4.67, as the lead reads Google's page (10:39). API voice and images stay blocked until it is above $0. No top-up on record.
- Juju's own $40 test line is at $39.90. The image runner checks it before each call and hit a limit (10:37). It is not the Google balance.
- The lead's earlier "$79.89 of $95 left" and "$0.11 per 10-minute part" were wrong (corrected 10:39). The $0.11 is an estimate, not a measurement.
- Workers' spend is not on record. No spend rule from Ambi since "useless" (6 Dec). The lead set his own $0 rule at 10:37.

## Broken, blocked or open

- Google balance below $0. API voice and images blocked (lead, 10:39).
- No voice in any real film on record. The 11:50 sound check does not say whether it has voice.
- Plan-route images: one lead test, checked by no one else.
- Ten-worker launch: the day log says launched; no live confirmation.
- Merged PRs 34 to 53 each list a FAILURE check. Not reconciled.
- Commit-title claims listed above: not tested.
- Skill test: 2 of 9 failing (11:42). Not explained.
- Design bakeoff iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python juju-lite or Rust juju-serve: not decided.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflicts: sentence limit 13.8 words in one rule and 18.0 in code. Reading level "Grade-6" in one file and "10-year-old" in another.
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

- No top-up request or spend decision on record since the Google balance went negative. Only the Google account can say whether images and voice bill from one credit (lead, 10:39).
- No spend rule from Ambi since "useless" (6 Dec). The lead's $0 rule is his own.
- Story Drama 2D: the 08:46 day log says Ambi ordered it. No direction on record since.

























# Sheet of 14:51 EAT, Wed 09 Dec 2026

## Changed since the last sheet

- This sheet: 14:51 EAT, Wed 09 Dec 2026. Last sheet: 12:50 EAT, same day.
- Main has one new commit: ab08ee85 (14:50), "feat(juju-low): add Low-Thinking Execution OS CLI, zero-@ Channel Manager routing, and 4-harness skill sync". Title only. Not tested.
- The other ten main commits from the last sheet are unchanged.
- Commits f98baad8, fcd8c4b7 and cc5b508f, named in the last sheet, are still not in the listing. Not reconciled.
- Pull requests: unchanged. 5 open (29 to 33), 38 merged, 9 closed. Every merged PR from 34 to 52 still lists a FAILURE check.
- Ledger: $39.8984 over 13,806 calls (was $39.8758 over 13,795). The rise is Inworld: 11 more calls, last ok 09 Dec 14:11 EAT.
- Mac load now 3, 3, 4 (was 3, 5, 5).
- The lead's last message is still 11:50. No later message. Not reconciled with the 14:51 listing.
- New day-log entry (08:46, agent MUNGURA): Story Drama 2D, a second design system. It reports 10 Gemini workers launched via T3, one evidence ledger each. This is the launch claim the last sheet listed as unconfirmed. Ledgers are still pending per the entry.
- Unchanged: film run counts, finish check (1 of 23), zero transcripts in the last 10 minutes, live agent page (no answer).

## What worked and what failed

**Worked** (judged by the lead; no second reader)
- Fixed frames installed and lined up, feet line identical (10:28).
- Living room redrawn in the figures' inked style (10:30).
- Plan-route images made with no API key, including a redraw from the lead's guide (10:44). One lead test.
- Scene reads right: pointing aims at the correct person, mouth steps while eyes hold (10:47).
- Test film: grin on a shocked line fixed (11:39). Final films checked by eye: grin gone, nobody vanishes between speakers (11:50). The listening check on the sound track was running at 11:50. No result on record.
- Donor study (08:46, MUNGURA, three donor films): median shot 3.3 to 3.8 s, about 15 cuts a minute, 153 to 166 words a minute, mix about −25 LUFS, no narrator.
- The only DONE film run on disk: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.

**Failed or weak**
- API image and voice calls blocked by the Google balance. The lead spent about $3.02 through the API without checking the real balance first. He calls it his error (10:39).
- Skill test: 7 of 9 pass (11:42, lead). The 2 failures are a count in another design system's lane, per the lead. Not explained.
- Every merged PR from 34 to 52 lists a FAILURE check. Not reconciled.

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov: code-drawn storyboard frames: "garbage".
- 24 Nov: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov: McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov: sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 6 Dec 21:42: agent spend "useless".
- 8 Dec (reported second-hand, 10:10): the Juju Lite films are "such terrible slop".
- Undated: the lead writes "Understood: no more image generation" (10:37). Ambi's own words are not in the facts. The lead then made images through the plan route, a free path.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None newer than 25 Nov 11:25.
- Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix.
- Of the twelve newest runs, five stopped at Deal and package and three at Render and mix.
- The lead's 11:44 final renders are not in the run list. Not reconciled.
- Lead reports a player (story file in, video out) and a script-to-shots compiler (10:40). Not tested.
- Lead's plan (10:47): a free-route batch of seated poses, then a 200-episode engine. Neither is started in the facts.
- Commit titles only, not tested: 8f9f8141 claims a real 2D engine with an SVG editor and a no-API-key lock. 779f584b claims the Rust 4phy engine as the primary Seal system. c6f2639e claims a taste canvas and a paused gallery. ab08ee85 claims a low-thinking execution CLI.
- Story Drama 2D: the day log says Ambi ordered it. Donor ledgers are pending. The lead's inked-figure set is not linked to it in the facts.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Code: 60 skills, 35 decisions.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec.
- Browser QA ran 6 to 7 Dec at 1440, 390 and 430 px. Not re-run after v1.0.1.
- The approvals banner shows machinery counters at rest. A reviewer reports this breaks Ambi's rule of no scores on the surface.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.
- No web or Mac surface for the lead's player is named in the facts.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0) names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not been tested since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Transcripts written in the last 10 minutes: 0. The lead's last message is 11:50. Not reconciled.
- Ten Gemini workers: the 08:46 day log (MUNGURA) says they were launched via T3. Not confirmed on the live page.
- Plan-image probe was set to run in the background (lead, 10:40). Status unknown.

## Money spent on services

Total: $39.8984 over 13,806 calls.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 170 ok, 16 failed, $11.7224. Last ok 09 Dec 10:35 EAT.
- Inworld: 666 ok, 1 failed, $4.2499. Last ok 09 Dec 14:11 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.
- Google account balance: −CA$4.67, paused, as the lead reads Google's page (10:39). API voice and images stay blocked until it is above $0. No top-up on record.
- Juju's own $40 test line is at $39.90. The image runner checks it before each call and hit a limit (10:37). It is not the Google balance.
- The lead's earlier "$79.89 of $95 left" and "$0.11 per 10-minute part" were wrong (corrected 10:39). The $0.11 is an estimate, not a measurement.
- Workers' spend is not on record. No spend rule from Ambi since "useless" (6 Dec). The lead set his own $0 rule at 10:37.

## Broken, blocked or open

- Google balance below $0. API voice and images blocked (lead, 10:39). No top-up on record.
- No voice in any real film on record. The lead's 10:39 test scene uses on-screen lines. The 11:50 sound check does not say whether it has voice.
- Plan-route images: one lead test, checked by no one else.
- Ten-worker launch: the day log says launched. No live confirmation.
- Merged PRs 34 to 52 each list a FAILURE check. Not reconciled.
- Engine and audio claims in commit titles (bot engine, primary-source scroll resolver, music beds, Seal engine, low-thinking CLI). Not tested.
- Skill test: 2 of 9 failing (11:42). Not yet explained.
- Design bakeoff iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python juju-lite or Rust juju-serve: not decided.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflicts across documents: sentence limit 13.8 words in one rule and 18.0 in code. Reading level "Grade-6" in one file and "10-year-old" in another.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

- No top-up request or spend decision on record since the Google balance went negative. Only the Google account can say whether images and voice bill from one credit (lead, 10:39).
- No spend rule from Ambi since "useless" (6 Dec). The lead's $0 rule is his own.
- Story Drama 2D: the day log says Ambi ordered it. No direction on record since.


























# Sheet of 12:50 EAT, Wed 09 Dec 2026

## Changed since the last sheet

- This sheet: 12:50 EAT, Wed 09 Dec 2026. Last sheet: 10:48 EAT, same day.
- Main has ten new commits, listed newest first: d573343a (12:44, merge of PR 51), a5b7ffea (12:39), 466cf139 (12:37), 9515dba1 (12:32), fecd0335 (12:27), f6b1c36a (12:19, merge of PR 50), a343e790 (12:18, docs), 779f584b (12:02), c6f2639e (12:10), 8f9f8141 (11:39, merge of PR 49). Only titles are known. Not tested.
- The three commits named in the last sheet (f98baad8, fcd8c4b7, cc5b508f) are not in the current listing. Not reconciled.
- Pull requests: 5 open (29 to 33), 38 merged (was 34), 9 closed. New merges: 49, 50, 51, 52. Each lists a FAILURE check. PR 52 has no title.
- Rust: 78,676 lines in 18 crates (was 78,412).
- Ledger unchanged: $39.8758 over 13,795 calls. Last Google call 10:35.
- Mac load now 3, 5, 5 (was 4, 7, 8).
- Lead reports (11:39 to 11:50): a face fault in the test film fixed; the app's skill test at 7 of 9, with the 2 failures in the other design system's lane; final renders running; final films checked by eye, grin gone, nobody vanishing between speakers; a listening check of the sound track running. No second reader.
- Unchanged: film run counts, finish check (1 of 23), transcripts in the last 10 minutes (0), live agent page (no answer).

## What worked and what failed

**Worked** (judged by the lead; no second reader)
- Fixed frames installed and lined up, feet line identical (10:28).
- Living room redrawn in the figures' inked style (10:30).
- Plan-route images made with no API key, including a redraw from the lead's guide (10:44). One lead test.
- Scene reads right: pointing aims at the correct person, mouth steps while eyes hold (10:47).
- Test film: grin on a shocked line fixed (11:39, 11:50).
- Donor study (08:46): median shot 3.3 to 3.8 s, about 15 cuts a minute, 153 to 166 words a minute, mix about −25 LUFS, no narrator.
- The only DONE film run on disk: strip-japan, 60 s, 0.008751 US, 25 Nov 08:34.

**Failed or weak**
- API image and voice calls blocked by the Google balance. The lead spent about $3.02 through the API without checking the real balance first, and calls it his error (10:39).
- Skill test: 2 of 9 failing (11:42).
- Every merged PR from 34 to 52 lists a FAILURE check. Not reconciled.

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov: code-drawn storyboard frames: "garbage".
- 24 Nov: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov: McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov: sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 6 Dec 21:42: agent spend "useless".
- 8 Dec (reported second-hand, 10:10): the Juju Lite films are "such terrible slop".
- Undated: the lead writes "Understood: no more image generation" (10:37). Ambi's own words are not in the facts. The lead then made images through the plan route, a free path.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None newer than 25 Nov 11:25.
- Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix.
- Of the twelve newest runs, five stopped at Deal and package and three at Render and mix.
- The lead's 11:44 final renders are not in the run list. Not reconciled.
- Lead reports a player (story file in, video out) and a script-to-shots compiler (10:40). Not tested.
- Lead's plan (10:47): a free-route batch of seated poses, then a 200-episode engine. Neither is started in the facts.
- Design-system commits: 8f9f8141 claims a real 2D engine with an SVG editor and a no-API-key lock. 779f584b claims the Rust 4phy engine as the primary Seal system. c6f2639e claims a taste canvas and a paused gallery. All titles only, not tested.
- Story Drama 2D (second design system, ordered by Ambi at 08:46): donor ledgers are not in the facts. The lead's inked-figure set is not linked to it in the facts.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Code: 60 skills, 35 decisions.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec.
- Browser QA ran 6 to 7 Dec at 1440, 390 and 430 px. Not re-run after v1.0.1.
- The approvals banner shows machinery counters at rest. A reviewer reports this breaks Ambi's rule of no scores on the surface.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.
- No web or Mac surface for the lead's player is named in the facts.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0) names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not been tested since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer at 12:50. Running agents are unknown.
- Transcripts written in the last 10 minutes: 0. The lead's last message is 11:50. Not reconciled.
- The plan-image probe was set to run in the background (10:40).
- Ten Neon workers were reported launched (lead 08:45; donor-study worker 08:46). The WORKERS section is empty. Not confirmed.

## Money spent on services

Total: $39.8758 over 13,795 calls. Unchanged since 10:48.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 170 ok, 16 failed, $11.7224. Last ok 09 Dec 10:35 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.
- Google account balance: −CA$4.67, paused, as the lead reads Google's page (10:39). API voice and images stay blocked until it is above $0.
- The lead's earlier "$79.89 of $95 left" and "$0.11 per 10-minute part" were wrong (corrected 10:39). The $0.11 is an estimate, not a measurement.
- Juju's own $40 test line is at $39.88. The image runner checks it before each call and hit a limit (10:37). It is not the Google balance.
- The workers' spend is not on record. No spend rule from Ambi since "useless" (6 Dec). The lead set its own $0 rule at 10:37.

## Broken, blocked or open

- Google balance below $0. API voice and images blocked (lead, 10:39). No top-up on record.
- No voice in any real film on record. The lead's 10:39 test scene uses on-screen lines. The 11:50 sound check does not say whether it has voice.
- Plan-route images: one lead test, checked by no one else.
- Ten-worker launch unconfirmed.
- Merged PRs 34 to 52 each list a FAILURE check. Not reconciled.
- Engine and audio claims in the ten new commit titles (bot engine, primary-source scroll resolver, music beds, Seal engine). Not tested.
- Skill test: 2 of 9 failing (11:42). Not yet explained.
- Design bakeoff iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python juju-lite or Rust juju-serve: not decided.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflicts across documents: sentence limit 13.8 words in one rule and 18.0 in code. Reading level "Grade-6" in one file and "10-year-old" in another.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

- No top-up request or spend decision on record since the Google balance went negative. Only the Google account can say whether images and voice bill from one credit (lead, 10:39).
- No spend rule from Ambi since "useless" (6 Dec). The lead's $0 rule is his own.
- Questions from 8 Dec are older than 18 hours and not repeated, so they are dropped.



























# Sheet of 10:48 EAT, Wed 09 Dec 2026

## Changed since the last sheet

- This sheet: 10:48 EAT, Wed 09 Dec 2026. Last sheet: 08:47 EAT, Wed 09 Dec 2026.
- Three commits reached main since the last sheet: f98baad8 (09 Dec 09:01), fcd8c4b7 (09:28) and cc5b508f (09:55). Newest is now cc5b508f (was bc94d6b2, 08 Dec 20:06). Only their titles are known: "10x pure-Rust 4phy engine", "NB3 v3 engine", "preserve Seal light-shock grounds". Not tested.
- Pull request counts did not move (5 open, 34 merged, 9 closed), so none of the three came through a pull request.
- Rust code: 78,412 lines in 18 crates (was 71,832). Growth is 6,580 lines. Size per commit is not in the facts.
- Ledger: $39.8758 over 13,795 calls (was $36.8558 over 13,745). The rise is 50 Google calls and $3.02, matching the lead's image run.
- Correction: the lead's 10:37 voice figures ("$79.89 of $95 left", voice about $0.11 per 10-minute part) were wrong. At 10:39 the lead says the $79.89 came from Juju's own bookkeeping file. Google's page shows −CA$4.67, and API voice and images are blocked until the balance is above $0. The $0.11 figure is an estimate, not a measurement.
- The lead reports (10:39) that all API calls are stopped. The ledger's last Google call is 10:35.
- The lead reports (10:44) images made through the Gemini worker inside T3 with no API key. Only the lead has looked at them.
- Unchanged: film run counts, finish check, Mac load, design-system libraries on disk, transcripts in the last 10 minutes (0), and the live agent page (no answer).

## What worked and what failed

**Worked** (judged by the lead; no second reader)
- Fixed frames installed and lined up, feet line identical (10:28).
- Living room redrawn in the figures' inked style. Kitchen, bedroom, street and shop to follow (10:30).
- Plan-route images made with no API key, including a redraw from the lead's guide (10:44).
- Scene reads correctly: pointing aims at the right person, no crossed arms, mouth steps while eyes hold (10:47).
- Donor study (MUNGURA, 08:46): median shot 3.3 to 3.8 s, about 15 cuts a minute, 153 to 166 words a minute, mix about −25 LUFS, no narrator.

**Failed or weak**
- API image and voice calls are blocked by the Google balance. The lead spent about $3.02 through the API without checking the real balance first and calls it his error (10:39).
- Every merged PR from 34 to 48 lists a FAILURE check. PRs 47 and 48 were merged with that FAILURE listed. Not reconciled.

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov: code-drawn storyboard frames: "garbage".
- 24 Nov: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov: McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov: sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 6 Dec 21:42: agent spend "useless".
- 8 Dec (reported by TEHUTI, 10:10): the Juju Lite films are "such terrible slop".
- Undated: the lead writes "Understood: no more image generation" (10:37). Ambi's own words are not in the facts. The lead then made images through the plan route, a free path.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. The only DONE run is strip-japan: 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix.
- Of the twelve newest runs listed, five stopped at Deal and package and three at Render and mix.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Code: 78,412 lines in 18 crates, 60 skills, 35 decisions.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- The lead reports building a player (story file in, video out) and a script-to-shots compiler (10:40). Not tested. Next, per the lead: a free-route batch of seated poses, then a 200-episode engine (10:47). Neither is started in the facts.
- Story Drama 2D (second design system): donor ledgers are not in the facts. Planned: a skill, a taste canvas, gold stills, and a message to the seals thread. New files only (MUNGURA). The lead's inked-figure set is not linked to this in the facts.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec.
- Juju Lite browser QA ran at 1440 px and at 390 and 430 px (6 to 7 Dec). Not re-run after v1.0.1.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.
- No web or Mac surface for the lead's player is named in the facts.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0) names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not been tested since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- The lead wrote at 10:28, 10:30, 10:37, 10:39, 10:40, 10:44 and 10:47, so it was active at 10:47. Transcripts written in the last 10 minutes: 0. Not reconciled.
- The plan-image probe was set to run in the background (10:40).
- Ten Neon Low workers were reported launched (lead 08:45, MUNGURA 08:46). The WORKERS section is empty. Not confirmed.

## Money spent on services

Total: $39.8758 over 13,795 calls.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT. Unchanged.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT. Unchanged.
- Google: 170 ok, 16 failed, $11.7224. Last ok 09 Dec 10:35 EAT. Up 50 calls and $3.02 since 08:47.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT. Unchanged.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT. Unchanged.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.
- Google account balance: −CA$4.67, paused, as the lead reads Google's page (10:39). The lead says all API calls are stopped.
- Juju's own $40 test line is at $39.88. The lead says the image runner checks it before every call and that it hit a limit (10:37). It is not the Google balance.
- The spend of the ten workers is not on record. No spending rule from Ambi since his "useless" (6 Dec). The lead set its own $0 rule at 10:37.

## Broken, blocked or open

- Google balance below $0. API voice and API images are blocked (lead, 10:39). No top-up is on record.
- No voice in any real film. The lead's test scene will use on-screen lines and no voice (10:39).
- Plan-route images: one lead test. Not checked by anyone else.
- Ten-worker launch unconfirmed: WORKERS is empty, and no transcripts were written in the last 10 minutes.
- Merged PRs 34 to 48 each list a FAILURE check. Not reconciled.
- Three new commits on main, 6,580 lines of growth, no pull request. Engine claims in titles are not tested.
- Design bakeoff iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work on record.
- Two servers, Python juju-lite or Rust juju-serve: not decided.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflicts across documents: sentence limit 13.8 words in one rule and 18.0 in code. Reading level "Grade-6" in one file and "10-year-old" in another.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

- The lead cannot see whether Google bills images and voice from one credit (10:39). Only the Google account can answer that.
- No request to fund the Google balance is on record, and no spend decision is on record since the balance went negative.
- Ambi's order for the second design system (MUNGURA, 08:46) is a decision on record, not a question.
- Questions from 8 Dec are older than 18 hours and not repeated, so they are dropped.




























# Sheet of 08:47 EAT, Wed 09 Dec 2026

## Changed since the last sheet

- This sheet: 08:47 EAT, Wed 09 Dec 2026. Last sheet: 06:46 EAT, Wed 09 Dec 2026.
- Mac load (1, 5, 15 min) is now 4, 7, 8 (was 6, 3, 2).
- Rust code: 71,832 lines in 18 crates (was 71,557). The newest commit on main did not move, so the source of the 275 new lines is not named.
- The lead reports (08:40 to 08:45) that three donor films were decoded (178, 125 and 123 shots) and that ten "Neon Low" workers were launched, one evidence ledger each, for a second design system. MUNGURA's day log (08:46) says the same and names T3. The WORKERS section is empty, so the workers are not confirmed.
- MUNGURA reports that Ambi ordered this second design system from a donor channel. The first one is the science-guy design system.
- Unchanged: newest commit on main is bc94d6b2 (08 Dec 20:06 EAT). Pull requests: 5 open, 34 merged, 9 closed. Ledger: $36.8558 over 13,745 calls. Film runs: 4 DONE, 4 FAILED, 24 HOLD. Finish check: 1 of 23 clauses true. Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- Merged PRs 34 to 48 are on main, titled v1.0.0 to v1.2.1. No PR title names v1.0.5 or v1.1.x. Commit titles on main name v1.1.1 to v1.2.1.
- The lead reports the decode of all three donor films finished (08:44).
- MUNGURA measured the donor (day log, 08:46): median shot 3.3 to 3.8 s, about 15 cuts a minute, 153 to 166 words a minute, mix about -25 LUFS, no narrator. The channel has 36.5K subscribers. Its first video is dated 3 Dec 2026, with 1.56M, 568K and 382K views on its top three.

**Failed or weak**
- Every merged PR from 34 to 48 lists a FAILURE check. PRs 47 and 48 were merged with that FAILURE listed. Which check failed is not named. Not reconciled.

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov (earlier pages): code-drawn storyboard frames: "garbage".
- 24 Nov: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 24 Nov: sheet of 36 palettes: "Just like some slideshows. 2017".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 6 Dec 21:42: agent spend "useless".
- 8 Dec (reported by TEHUTI, 10:10): the Juju Lite films are "such terrible slop".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. The only DONE run is strip-japan: 60 s, 0.008751 US, 25 Nov 08:34.
- Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix.
- Of the twelve newest runs listed, five stopped at Deal and package and three at Render and mix.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Code: 71,832 lines in 18 crates, 60 skills, 35 decisions.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Second design system (Story Drama 2D, a reverse of a three-film body-swap serial): donor ledgers pending. Planned next: a skill, a taste canvas, gold stills, and a message to the seals thread. New files only, per MUNGURA.

## Web app and rooms

- 25 rooms drawn. No web suite run since 5 Dec.
- Juju Lite runs in a browser. Last QA was at 1440 px and at 390 and 430 px (6 to 7 Dec). Not re-run after v1.0.1.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0) names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not been tested since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- The lead (08:45) and MUNGURA's day log (08:46) report ten Neon Low workers out. The WORKERS section is empty.
- The lead is studying the motion strips and scripts, and preparing the skill, the voice cast and the Nano Banana gold stills.
- Agent transcripts written in the last 10 minutes: 0. That does not fit ten workers running. Not reconciled.

## Money spent on services

Total: $36.8558 over 13,745 calls. The ledger has not moved since 10:35 on 8 Dec.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

The spend of the ten workers is not on record. No balance or spending cap is in the facts. No spending rule is on record since Ambi's "useless" (6 Dec).

## Broken, blocked or open

- The ten-worker launch is unconfirmed: WORKERS is empty and no transcripts were written.
- Merged PRs 34 to 48 each list a FAILURE check. Not reconciled.
- Code grew by 275 lines while main did not move. Not reconciled.
- Design bakeoff iteration 1: no result on record.
- Security: no review of the 6 Dec hardening work is on record.
- Two servers, Python juju-lite or Rust juju-serve: not decided.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Style conflicts across documents: sentence limit 13.8 words in one rule and 18.0 in code. Reading level "Grade-6" in one file and "10-year-old" in another.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

- No new question for Ambi is on record. His order for the second design system is a decision, not a question.
- Questions from 8 Dec (the pilot verdict, the 15-minute film rebuild, Inworld against Google voice, the Gemini thread) are older than 18 hours and not repeated, so they are dropped.





























# Sheet of 06:46 EAT, Wed 09 Dec 2026

## Changed since the last sheet

- This sheet: 06:46 EAT, Wed 09 Dec 2026. Last sheet: 04:45 EAT, Wed 09 Dec 2026.
- Mac load (1, 5, 15 min) is now 6, 3, 2 (was 2, 1, 2). This is the only fact that moved.
- Unchanged: newest commit on main is bc94d6b2 (08 Dec 20:06 EAT). Pull requests: 5 open, 34 merged, 9 closed. Ledger: $36.8558 over 13,745 calls. Film runs: 4 DONE, 4 FAILED, 24 HOLD. Finish check: 1 of 23 clauses true. Agent transcripts written in the last 10 minutes: 0.
- No messages, workers or day-log entries on record.
- The live agent page did not answer. Running agents are unknown.
- Design bakeoff iteration 1: no result on record.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- PRs 42 to 46 merged. Their titles name v1.0.0 to v1.0.4. Commit titles on main name v1.1.1 to v1.2.1. The v1.0.5 named in earlier sheets is not in the PR list.
- Line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- 60-second pilot (MUNGURA, 11:01 on 8 Dec): receipt reports all gates passed, 8 of 8 shots reviewed, 0 missing pictures, 0 unplanned freezes, 100% word match. These are gate results only. MUNGURA's eye disagrees on one shot.
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov: code-drawn storyboard frames: "garbage".
- 24 Nov: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 6 Dec 21:42: agent spend "useless".
- 8 Dec (reported by TEHUTI, 10:10): the Juju Lite films are "such terrible slop".

**Failed or weak**
- Three-seat taste vote: close to a coin flip (lead: 17 of 22 win or tie). It cannot hear a robotic but clean voice.
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.
- Swahili coast film, 69 s (lead): same stock beach photo twice; labels "Kilometers Of / Merchant"; a meaningless icon; a route that does not match its line. Its maps are the best part (lead).
- Design bakeoff: 0 of 3 (ended 12:04) and 0 of 2 (ended 12:08). The model lane returned empty replies (MUNGURA, 12:18).
- Regression: scores rise then fall. Root cause not confirmed.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- `juju make` run record: 4 DONE, 4 FAILED, 24 HOLD. The only DONE run is strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix).
- The 15-minute film and the 60-second pilot are not in the `juju make` run record.
- Shot step: the compiler header says "Zero LLM calls", and the pipeline default is off (MUNGURA, code read, 10:09). The pilot used a live model as director (MUNGURA, 11:01). The 15-minute film has not been rebuilt.
- 15-minute film "Why Pure Silence…" (Juju Lite, 15 m 26 s), audited by MUNGURA; TEHUTI agrees: 24 of 199 shots show a "missing picture" marker and only 7 have a real picture. The picture rule gives a warning only, so the film passed. 78 of 199 beats are 3-box diagrams split at commas. Lines with no number get fake "Stage I / II / Peak" bars. Headlines are the first 7 words of a sentence. Chapters 1, 3, 5 and 6 each open at the same kitchen table. Quality checks cover loudness, black frames and word match, not picture. The auditors did not listen to the voices.
- Motion check on the 15-minute film: FAIL (lead, 10:11). 37% of its time shows no motion outside a planned hold. Not re-run. The film shipped as QC-passed without this check.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). The facts do not say whether the 15-minute film came from them.
- Render speed: 4.4 seconds per film second (lead's `juju make`). Not measured against the research document's 1.32 times real time at 720p. Any stage edit re-renders the whole film.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Picture-to-word match: 23 of 60 on the last film. No fix confirmed in any render.
- Code: 71,557 lines in 18 crates. 60 skills. 35 decisions.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run since 5 Dec.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text. The roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0) names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not been tested since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- No messages, workers or day-log entries on record.
- Last logs: MUNGURA 11:01 and 12:18; TEHUTI 10:10. The 12:18 log reports the iteration 1 bakeoff still running and four `claude -p` workers running at that time. Nothing later is on record.
- Commits 211b9f67 (20:05) and bc94d6b2 (20:06) are on main. The facts do not name their authors.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

The ledger has not moved since 10:35 on 8 Dec. The spend of the 11:01 pilot and the 12:04 to 12:18 bakeoff is not on record. No balance or spending cap is in the facts. No spending rule is on record since Ambi's "useless".

## Broken, blocked or open

- Checks: merged PRs 34 to 48 each show a FAILURE check (which one is unknown). PRs 47 and 48 were merged with that FAILURE listed. Not reconciled.
- Merges on main name branches not in the PR list. Not reconciled.
- Design bakeoff: no design system has produced a shot. The model lane returned empty replies, mostly on shot s04. A retry or fallback lane is needed.
- Stick figure: shot s05 in the pilot breaks the no-stick-figure rule. No fix recorded.
- Shot step fix (lead, 10:11; MUNGURA, 11:01): a model plans each shot; a missing picture stops the render; the props list leaves the script prompt; a movement check must pass. The pilot passed its movement and missing-picture gates. The props change is not confirmed.
- Movement: the 15-minute film fails its motion check (37%, lead).
- Taste: the script's hold caps (4.2 s and 16 s) conflict with the reference script's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal. No lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). The cause of the single plate in the Vajra bell scene is inferred.
- Style conflicts across documents: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban two fonts and lock Switzer. Identity files use the banned fonts.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.
- Security: no review of the 6 Dec hardening work is on record.
- Design-system libraries on disk: 17 folders (brand, fonts, house, kits, looks, proof, proto, and work folders).

## Waiting on Ambi

- A human eye verdict on the 60-second pilot, especially shot s05 at 33.3 to 41.6 s (MUNGURA, 11:01). Not given.
- Whether the full 15-minute film is rebuilt the same way. No decision on record.
- The Inworld versus Google voice comparison is unjudged. The auditors did not listen. The lead leaves "Inworld was worse than Google" as Ambi's call (10:11).
- Pasting the pilot brief into the Gemini thread (lead, 10:11). The thread's status is not on record.






























# Sheet of 04:45 EAT, Wed 09 Dec 2026

## Changed since the last sheet

- This sheet: 04:45 EAT, Wed 09 Dec 2026. Last sheet: 02:44 EAT, Wed 09 Dec.
- Mac load (1, 5, 15 min) is now 2, 1, 2 (was 6, 4, 3). This is the only fact that moved.
- Unchanged: newest commit on main is bc94d6b2 (08 Dec 20:06 EAT). Pull requests: 5 open, 34 merged, 9 closed. Ledger: $36.8558 over 13,745 calls. Film runs: 4 DONE, 4 FAILED, 24 HOLD, no new run. Finish check: 1 of 23 clauses true. Agent transcripts written in the last 10 minutes: 0.
- No messages, workers or day-log entries on record.
- The live agent page did not answer. Running agents are unknown.
- Design bakeoff iteration 1: no result on record.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- PRs 42 to 46 merged. Their titles name v1.0.0 to v1.0.4. Commit titles on main name v1.1.1 to v1.2.1. The v1.0.5 named in earlier sheets is not in the PR list.
- Line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- 60-second pilot (MUNGURA, 11:01 on 8 Dec): receipt reports all gates passed, 8 of 8 shots reviewed, 0 missing pictures, 0 unplanned freezes, 100% word match. These are gate results only. MUNGURA's eye disagrees on one shot.
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov: code-drawn storyboard frames: "garbage".
- 24 Nov: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 6 Dec 21:42: agent spend "useless".
- 8 Dec (reported by TEHUTI, 10:10): the Juju Lite films are "such terrible slop".

**Failed or weak**
- Three-seat taste vote: close to a coin flip (lead: 17 of 22 win or tie). It cannot hear a robotic but clean voice.
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.
- Swahili coast film, 69 s (lead): same stock beach photo twice; labels "Kilometers Of / Merchant"; a meaningless icon; a route that does not match its line. Its maps are the best part (lead).
- Design bakeoff: 0 of 3 (ended 12:04) and 0 of 2 (ended 12:08). The model lane returned empty replies (MUNGURA, 12:18).
- Regression: scores rise then fall. Root cause not confirmed.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- `juju make` run record: 4 DONE, 4 FAILED, 24 HOLD. The only DONE run is strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix).
- The 15-minute film and the 60-second pilot are not in the `juju make` run record.
- Shot step: the compiler header says "Zero LLM calls", and the pipeline default is off (MUNGURA, code read, 10:09). The pilot used a live model as director (MUNGURA, 11:01). The 15-minute film has not been rebuilt.
- 15-minute film "Why Pure Silence…" (Juju Lite, 15 m 26 s), audited by MUNGURA; TEHUTI agrees: 24 of 199 shots show a "missing picture" marker and only 7 have a real picture. The picture rule gives a warning only, so the film passed. 78 of 199 beats are 3-box diagrams split at commas. Lines with no number get fake "Stage I / II / Peak" bars. Headlines are the first 7 words of a sentence. Chapters 1, 3, 5 and 6 each open at the same kitchen table. Quality checks cover loudness, black frames and word match, not picture. The auditors did not listen to the voices.
- Motion check on the 15-minute film: FAIL (lead, 10:11). 37% of its time shows no motion outside a planned hold. Not re-run. The film shipped as QC-passed without this check.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). The facts do not say whether the 15-minute film came from them.
- Render speed: 4.4 seconds per film second (lead's `juju make`). Not measured against the research document's 1.32 times real time at 720p. Any stage edit re-renders the whole film.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Picture-to-word match: 23 of 60 on the last film. No fix confirmed in any render.
- Code: 71,557 lines in 18 crates. 60 skills. 35 decisions.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run since 5 Dec.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text. The roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0) names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not been tested since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- No messages, workers or day-log entries on record.
- Last logs: MUNGURA 11:01 and 12:18; TEHUTI 10:10. The 12:18 log reports the iteration 1 bakeoff still running and four `claude -p` workers running at that time. Nothing later is on record.
- Commits 211b9f67 (20:05) and bc94d6b2 (20:06) are on main. The facts do not name their authors.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

The ledger has not moved since 10:35 on 8 Dec. The spend of the 11:01 pilot and the 12:04 to 12:18 bakeoff is not on record. No balance or spending cap is in the facts. No spending rule is on record since Ambi's "useless".

## Broken, blocked or open

- Checks: merged PRs 34 to 48 each show a FAILURE check (which one is unknown). PRs 47 and 48 were merged with that FAILURE listed. Open PRs 29 to 33 show failing checks. Not reconciled.
- Merges on main name branches not in the PR list. Not reconciled.
- Design bakeoff: no design system has produced a shot. The model lane returned empty replies, mostly on shot s04. A retry or fallback lane is needed.
- Stick figure: shot s05 in the pilot breaks the no-stick-figure rule. No fix recorded.
- Shot step fix (lead, 10:11; MUNGURA, 11:01): a model plans each shot; a missing picture stops the render; the props list leaves the script prompt; a movement check must pass. The pilot passed its movement and missing-picture gates. The props change is not confirmed.
- Movement: the 15-minute film fails its motion check (37%, lead).
- Taste: the script's hold caps (4.2 s and 16 s) conflict with the reference script's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal. No lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). The cause of the single plate in the Vajra bell scene is inferred.
- Style conflicts across documents: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban two fonts and lock Switzer. Identity files use the banned fonts.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.
- Security: no review of the 6 Dec hardening work is on record.
- Design-system libraries on disk: 17 items (brand, fonts, house, kits, looks, proof, proto, and several work folders).

## Waiting on Ambi

- A human eye verdict on the 60-second pilot, especially shot s05 at 33.3 to 41.6 s (MUNGURA, 11:01). Not given.
- Whether the full 15-minute film is rebuilt the same way. No decision on record.
- The Inworld versus Google voice comparison is unjudged. The auditors did not listen. The lead leaves "Inworld was worse than Google" as Ambi's call (10:11).
- Pasting the pilot brief into the Gemini thread (lead, 10:11). The thread's status is not on record.































# Sheet of 02:44 EAT, Wed 09 Dec 2026

## Changed since the last sheet

- This sheet: 02:44 EAT, Wed 09 Dec 2026. Last sheet: 00:43 EAT, Wed 09 Dec.
- Mac load (1, 5, 15 min) is now 6, 4, 3 (was 1, 1, 1). This is the only fact that moved.
- Unchanged: no new commits on main (newest is bc94d6b2, 08 Dec 20:06 EAT). Pull requests: 5 open, 34 merged, 9 closed. Ledger: $36.8558 over 13,745 calls. Film runs: 4 DONE, 4 FAILED, 24 HOLD, no new run. Finish check: 1 of 23 clauses true. Agent transcripts written in the last 10 minutes: 0.
- No messages, workers or day-log entries on record.
- The live agent page did not answer. Running agents are unknown.
- Design bakeoff iteration 1: no result on record.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- PRs 42 to 46 merged. Their titles name v1.0.0 to v1.0.4. Commit titles on main name v1.1.1 to v1.2.1. The v1.0.5 named in earlier sheets is not in the PR list.
- Line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- 60-second pilot (MUNGURA, 11:01): receipt reports all gates passed, 8 of 8 shots reviewed, 0 missing pictures, 0 unplanned freezes, 100% word match. These are gate results only. MUNGURA's eye disagrees on one shot.
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov: code-drawn storyboard frames: "garbage".
- 24 Nov: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 6 Dec 21:42: agent spend "useless".
- 8 Dec (reported by TEHUTI, 10:10): the Juju Lite films are "such terrible slop".

**Failed or weak**
- Three-seat taste vote: close to a coin flip (lead: 17 of 22 win or tie). It cannot hear a robotic but clean voice.
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.
- Swahili coast film, 69 s (lead): same stock beach photo twice; labels "Kilometers Of / Merchant"; a meaningless icon; a route that does not match its line. Its maps are the best part (lead).
- Design bakeoff: 0 of 3 (ended 12:04) and 0 of 2 (ended 12:08). The model lane returned empty replies (MUNGURA, 12:18).
- Regression: scores rise then fall. Root cause not confirmed.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- `juju make` run record: 4 DONE, 4 FAILED, 24 HOLD. The only DONE run is strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix).
- The 15-minute film and the 60-second pilot are not in the `juju make` run record.
- Shot step: the compiler header says "Zero LLM calls", and the pipeline default is off (MUNGURA, code read, 10:09). The pilot used a live model as director (MUNGURA, 11:01). The 15-minute film has not been rebuilt.
- 15-minute film "Why Pure Silence…" (Juju Lite, 15 m 26 s), audited by MUNGURA; TEHUTI agrees: 24 of 199 shots show a "missing picture" marker and only 7 have a real picture. The picture rule gives a warning only, so the film passed. 78 of 199 beats are 3-box diagrams split at commas. Lines with no number get fake "Stage I / II / Peak" bars. Headlines are the first 7 words of a sentence. Chapters 1, 3, 5 and 6 each open at the same kitchen table. Quality checks cover loudness, black frames and word match, not picture. The auditors did not listen to the voices.
- Motion check on the 15-minute film: FAIL (lead, 10:11). 37% of its time shows no motion outside a planned hold. Not re-run. The film shipped as QC-passed without this check.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). The facts do not say whether the 15-minute film came from them.
- Render speed: 4.4 seconds per film second (lead's `juju make`). The research document gives 1.32 times real time at 720p; not measured. Any stage edit re-renders the whole film.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Picture-to-word match: 23 of 60 on the last film. No fix confirmed in any render.
- Code: 71,557 lines in 18 crates. 60 skills. 35 decisions.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run since 5 Dec.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text. The roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- One APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0) names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not been tested since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- No messages, workers or day-log entries on record.
- Last logs: MUNGURA 11:01 and 12:18; TEHUTI 10:10. The 12:18 log reports the iteration 1 bakeoff still running and four `claude -p` workers running at that time. Nothing later is on record.
- Commits 211b9f67 (20:05) and bc94d6b2 (20:06) are on main. The facts do not name their authors.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

The ledger has not moved since 10:35 on 8 Dec. The spend of the 11:01 pilot and the 12:04 to 12:18 bakeoff is not on record. No balance or spending cap is in the facts. No spending rule is on record since Ambi's "useless".

## Broken, blocked or open

- Checks: merged PRs 34 to 48 each show a FAILURE check (which one is unknown). PRs 47 and 48 were merged with that FAILURE listed. Open PRs 29 to 33 show failing checks. Not reconciled.
- Merges on main name branches not in the PR list. Not reconciled.
- Design bakeoff: no design system has produced a shot. The model lane returned empty replies, mostly on shot s04. A retry or fallback lane is needed.
- Stick figure: shot s05 in the pilot breaks the no-stick-figure rule. No fix recorded.
- Shot step fix (lead, 10:11; MUNGURA, 11:01): a model plans each shot; a missing picture stops the render; the props list leaves the script prompt; a movement check must pass. The pilot passed its movement and missing-picture gates. The props change is not confirmed.
- Movement: the 15-minute film fails its motion check (37%, lead).
- Taste: the script's hold caps (4.2 s and 16 s) conflict with the reference script's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal. No lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). The cause of the single plate in the Vajra bell scene is inferred.
- Style conflicts across documents: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban two fonts and lock Switzer. Identity files use the banned fonts.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.
- Security: no review of the 6 Dec hardening work is on record.
- Design-system folders on disk: 17 items (brand, fonts, house, kits, looks, proof, proto, and several work folders).

## Waiting on Ambi

- A human eye verdict on the 60-second pilot, especially shot s05 at 33.3 to 41.6 s (MUNGURA, 11:01). Not given.
- Whether the full 15-minute film is rebuilt the same way. No decision on record.
- The Inworld versus Google voice comparison is unjudged. The auditors did not listen. The lead leaves "Inworld was worse than Google" as Ambi's call (10:11).
- Pasting the pilot brief into the Gemini thread (lead, 10:11). The thread's status is not on record.
































# Sheet of 00:43 EAT, Wed 09 Dec 2026

## Changed since the last sheet

- This sheet: 00:43 EAT, Wed 09 Dec 2026. Last sheet: 22:42 EAT, Tue 08 Dec.
- Code size grew: 71,557 lines in 18 crates (was 69,391 in 17).
- Mac load (1, 5, 15 min) is now 1, 1, 1 (was 8, 6, 4).
- Unchanged: no new commits on main (newest is bc94d6b2, 08 Dec 20:06 EAT). Pull requests: 5 open, 34 merged, 9 closed. Ledger: $36.8558 over 13,745 calls, not moved. Film runs: 4 DONE, 4 FAILED, 24 HOLD, no new run. Finish check: 1 of 23 clauses true. Agent transcripts written in the last 10 minutes: 0.
- No messages, workers or day-log entries on record.
- The live agent page did not answer. Running agents are unknown.
- Design bakeoff iteration 1: no result on record.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- PRs 42 to 46 merged. Their titles name v1.0.0 to v1.0.4. Commit titles on main name v1.1.1 to v1.2.1. The v1.0.5 named in the last sheet is not in the PR list.
- Line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- 60-second pilot (MUNGURA, 11:01): receipt reports all gates passed, 8 of 8 shots reviewed, 0 missing pictures, 0 unplanned freezes, 100% word match. These are gate results only. MUNGURA's eye disagrees on one shot (see Waiting on Ambi).
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov: code-drawn storyboard frames: "garbage".
- 24 Nov: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 6 Dec 21:42: agent spend "useless".
- 8 Dec (reported by TEHUTI, 10:10): the Juju Lite films are "such terrible slop".

**Failed or weak**
- Three-seat taste vote: close to a coin flip (lead: 17 of 22 win or tie). It cannot hear a robotic but clean voice.
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.
- Swahili coast film, 69 s (lead): same stock beach photo twice; labels "Kilometers Of / Merchant"; a meaningless icon; a route that does not match its line. Its maps are the best part (lead).
- Design bakeoff: 0 of 3 (ended 12:04) and 0 of 2 (ended 12:08). The model lane returned empty replies (MUNGURA, 12:18).
- Regression: scores rise then fall. Root cause not confirmed.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- `juju make` runs on disk: 4 DONE, 4 FAILED, 24 HOLD. The only DONE run is strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix).
- The 15-minute film and the 60-second pilot are not in the `juju make` run record.
- Shot step: the compiler header says "Zero LLM calls", and the pipeline default is off (MUNGURA, code read, 10:09). The pilot used a live model as director (MUNGURA, 11:01). The 15-minute film has not been rebuilt.
- 15-minute film "Why Pure Silence…" (Juju Lite, 15 m 26 s), audited by MUNGURA; TEHUTI agrees: 24 of 199 shots show a "missing picture" marker and only 7 have a real picture. The picture rule gives a warning only, so the film passed. 78 of 199 beats are 3-box diagrams split at commas. Lines with no number get fake "Stage I / II / Peak" bars. Headlines are the first 7 words of a sentence. Chapters 1, 3, 5 and 6 each open at the same kitchen table. Quality checks cover loudness, black frames and word match, not picture. The auditors did not listen to the voices.
- Motion check on the 15-minute film: FAIL (lead, 10:11). 37% of its time shows no motion outside a planned hold. Not re-run. The film shipped as QC-passed without this check.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). The facts do not say whether the 15-minute film came from them.
- Render speed: 4.4 seconds per film second (lead's `juju make`). The research document gives 1.32 times real time at 720p; not measured. Any stage edit re-renders the whole film.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Picture-to-word match: 23 of 60 on the last film. No fix confirmed in any render.
- Code: 71,557 lines in 18 crates. 60 skills. 35 decisions.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run since 5 Dec.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text. The roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0) names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not been tested since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- No messages, workers or day-log entries on record.
- Last logs: MUNGURA 11:01 and 12:18; TEHUTI 10:10. The 12:18 log reports the iteration 1 bakeoff still running and four `claude -p` workers running at that time. Nothing later is on record.
- Commits 211b9f67 (20:05) and bc94d6b2 (20:06) are on main. The facts do not name their authors.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

The ledger has not moved since 10:35 on 8 Dec. The spend of the 11:01 pilot and the 12:04 to 12:18 bakeoff is not on record. No balance or spending cap is in the facts. No spending rule is on record since Ambi's "useless".

## Broken, blocked or open

- Checks: merged PRs 34 to 48 each show a FAILURE check (which one is unknown). PRs 47 and 48 were merged with that FAILURE listed. Open PRs 29 to 33 show failing checks. Not reconciled.
- Merges on main name branches not in the PR list. Not reconciled.
- Design bakeoff: no design system has produced a shot. The model lane returned empty replies, mostly on shot s04. A retry or fallback lane is needed.
- Stick figure: shot s05 in the pilot breaks the no-stick-figure rule. No fix recorded.
- Shot step fix (lead, 10:11; MUNGURA, 11:01): a model plans each shot; a missing picture stops the render; the props list leaves the script prompt; a movement check must pass. The pilot passed its movement and missing-picture gates. The props change is not confirmed.
- Movement: the 15-minute film fails its motion check (37%, lead).
- Taste: the script's hold caps (4.2 s and 16 s) conflict with the reference script's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal. No lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). The cause of the single plate in the Vajra bell scene is inferred.
- Style conflicts across documents: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban Boska and Ronzino and lock Switzer. Identity files use them.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.
- Security: no review of the 6 Dec hardening work is on record.
- Design-system folders on disk: 17 items (brand, fonts, house, kits, looks, proof, proto, and several work folders).

## Waiting on Ambi

- A human eye verdict on the 60-second pilot, especially shot s05 at 33.3 to 41.6 s (MUNGURA, 11:01). Not given.
- Whether the full 15-minute film is rebuilt the same way. No decision on record.
- The Inworld versus Google voice comparison is unjudged. The auditors did not listen. The lead leaves "Inworld was worse than Google" as Ambi's call (10:11).
- Pasting the pilot brief into the Gemini thread (lead, 10:11). The thread's status is not on record.

































# Sheet of 22:42 EAT, Tue 08 Dec 2026

## Changed since the last sheet

- This sheet: 22:42 EAT, Tue 08 Dec 2026. Last sheet: 20:41 EAT, same day.
- Mac load is now 8, 6, 4 (was 4, 4, 4). The cause is not on record.
- Unchanged: no new commits on main (newest is bc94d6b2, 20:06 EAT). Pull requests: 5 open, 34 merged, 9 closed. Ledger: $36.8558 over 13,745 calls. Film runs: 4 DONE, 4 FAILED, 24 HOLD, no new run. Finish check: 1 of 23 clauses true. Agent transcripts written in the last 10 minutes: 0.
- No messages, workers or day-log entries are on record.
- The live agent page did not answer. Running agents are unknown.
- Design bakeoff iter1: still no result on record.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- PRs 42 to 46 merged. Their titles name v1.0.0 to v1.0.4. Commit titles on main name v1.1.1 to v1.2.1. The last sheet's "v1.0.5" is not in the PR list.
- Line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- 60-second pilot (MUNGURA, 11:01): receipt reports all gates passed, 8 of 8 shots reviewed, 0 missing pictures, 0 unplanned freezes, 100% word match. These are gate results. MUNGURA's eye disagrees on one shot (see below).
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov 13:51: code-drawn storyboard frames: "garbage".
- 24 Nov 20:57: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov 23:17: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 6 Dec 21:42: agent spend "useless".
- 8 Dec (per TEHUTI, 10:10): the Juju Lite films are "such terrible slop".

**Failed or weak**
- Three-seat taste vote: close to a coin flip (lead: 17 of 22 win or tie). It cannot hear a robotic but clean voice.
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.
- Swahili coast film, 69 s (lead): same stock beach photo twice; labels "Kilometers Of / Merchant"; a meaningless icon; a route that does not match its line. Its maps are the best part.
- Design bakeoff: 0 of 3 (ended 12:04) and 0 of 2 (ended 12:08). The model lane returned empty replies (MUNGURA, 12:18).
- Regression: scores rise then fall. Root cause not confirmed.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- `juju make` runs: 4 DONE, 4 FAILED, 24 HOLD. Newest DONE: strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix).
- The 15-minute film and the 60-second pilot are not in the `juju make` run record.
- Shot step: the compiler header says "Zero LLM calls", and the pipeline default is off (MUNGURA, code read, 10:09). The pilot used a live model as director (MUNGURA, 11:01). The 15-minute film has not been rebuilt.
- 15-minute film "Why Pure Silence…" (Juju Lite, 15 m 26 s), audit by MUNGURA; TEHUTI agrees: 24 of 199 shots show a "missing picture" marker; only 7 have a real picture. The picture rule gives a warning only, so the film passed. 78 of 199 beats are 3-box diagrams split at commas. Lines with no number get fake "Stage I / II / Peak" bars. Headlines are the first 7 words of a sentence. Chapters 1, 3, 5 and 6 each open at the same kitchen table. Quality checks cover loudness, black frames and word match, not picture. The auditors did not listen to the voices.
- Motion check on the 15-minute film: FAIL (lead, 10:11). 37% of its time shows no motion outside a planned hold. Not re-run. The film shipped as QC-passed without this check.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). The facts do not say whether the 15-minute film came from them.
- Render speed: 4.4 seconds per film second (lead's `juju make`). The research document gives 1.32 times real time at 720p. Not measured. Any stage edit re-renders the whole film.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Picture-to-word match: 23 of 60 on the last film. No fix confirmed in any render.
- Code: 69,391 lines in 17 crates. 60 skills. 35 decisions.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run since 5 Dec.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text. The roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0) names "native UI fixes". Not verified.
- The release lock stays closed until both suites pass on one build. No record that they pass.
- The phone suite has not been tested since 5 Dec. Nothing has run on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- No messages, workers or day-log entries are on record.
- Last logs: MUNGURA 11:01 and 12:18; TEHUTI 10:10. The 12:18 log reports the iter1 bakeoff still running and four `claude -p` workers running at that time. Nothing later is on record.
- Commits 211b9f67 (20:05) and bc94d6b2 (20:06) are on main. The facts do not name their authors.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

The ledger has not moved since 10:35. The spend of the 11:01 pilot and the 12:04 to 12:18 bakeoff is not on record. No balance or spending cap is in the facts. No spending rule is on record since Ambi's "useless".

## Broken, blocked or open

- Checks: merged PRs 34 to 48 each show a FAILURE check (which one is unknown). PRs 47 and 48 were merged with that FAILURE listed. Open PRs 29 to 33 show failing checks. Not reconciled.
- Merges on main name branches not in the PR list. Not reconciled.
- Design bakeoff: no design system has produced a shot. The model lane returned empty replies, mostly on shot s04. A retry or fallback lane is needed.
- Stick figure: shot s05 in the pilot breaks the no-stick-figure rule. No fix recorded.
- Shot step fix (lead, 10:11; MUNGURA, 11:01): a model plans each shot; a missing picture stops the render; the props list leaves the script prompt; a movement check must pass. The pilot passed its movement and missing-picture gates. The props change is not confirmed.
- Movement: the 15-minute film fails its motion check (37%, lead).
- Taste: the script's hold caps (4.2 s and 16 s) conflict with the reference script's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal. No lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). The cause of the single plate in the Vajra bell scene is inferred.
- Style conflicts across documents: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban Boska and Ronzino and lock Switzer. Identity files use them.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.
- Security: no review of the 6 Dec hardening commit is on record.
- Design-system folders on disk: 17 items, including brand, fonts, foundry-mystic, foundry-winners, house, kits, looks, proof, proto and several work folders.

## Waiting on Ambi

- A human eye verdict on the 60-second pilot, especially shot s05 at 33.3 to 41.6 s (MUNGURA, 11:01). Not given.
- Whether the full 15-minute film is rebuilt the same way. No decision on record.
- The Inworld versus Google voice comparison is unjudged. The auditors did not listen. The lead leaves "Inworld was worse than Google" as Ambi's call (10:11).
- Pasting the pilot brief into the Gemini thread (lead, 10:11). The thread's status is not on record.


































# Sheet of 20:41 EAT, Tue 08 Dec 2026

## Changed since the last sheet

- This sheet: 20:41 EAT, Tue 08 Dec 2026. Last sheet: 18:40 EAT, same day.
- New on main: commit 211b9f67 (20:05), "v1.2.1 Master Craft Lexicon, Studio E-Konte annotations & zero-truncation bots", and merge bc94d6b2 (20:06). Commit titles only. No test or render is on record.
- PR 47 (v1.2.0) is merged, at 18:59 EAT. It was open at the last sheet. Its check list still shows one FAILURE.
- PR 48 (v1.2.1) was opened and merged at 20:06 EAT. Its check list shows one FAILURE.
- Pull requests: 5 open (was 6), 34 merged (was 32), 9 closed.
- Mac load now 4, 4, 4 (was 6, 3, 3).
- Unchanged: ledger $36.8558 over 13,745 calls. Rust 69,391 lines in 17 crates. Film runs 4 DONE, 4 FAILED, 24 HOLD, no new run. Finish check 1 of 23 clauses true. 0 agent transcripts written in the last 10 minutes.
- No messages, workers or day-log entries are on record.
- The live agent page did not answer. Running agents are unknown.
- Design bakeoff iter1: still no result on record.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- PRs 42 to 46 merged. v1.0.5 through v1.2.1 are on main by commit title only.
- Line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- 60-second pilot (MUNGURA, 11:01): receipt reports all gates passed, 8 of 8 shots reviewed, 0 missing pictures, 0 unplanned freezes, 100% word match. These are gate results. MUNGURA's eye disagrees on one shot (see below).
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov 13:51: code-drawn storyboard frames: "garbage".
- 24 Nov 20:57: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov 23:17: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 6 Dec 21:42: agent spend "useless".
- 8 Dec (per TEHUTI, 10:10): the Juju Lite films are "such terrible slop".

**Failed or weak**
- Three-seat taste vote: close to a coin flip (lead: 17 of 22 win or tie). It cannot hear a robotic but clean voice.
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.
- Swahili coast film, 69 s (lead): same stock beach photo twice; labels "Kilometers Of / Merchant"; a meaningless icon; a route that does not match its line. Its maps are the best part.
- Design bakeoff: 0 of 3 (ended 12:04) and 0 of 2 (ended 12:08). Cause: the model lane returned empty replies (MUNGURA, 12:18).
- Regression: scores rise then fall. Root cause not confirmed.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- `juju make` runs: 4 DONE, 4 FAILED, 24 HOLD. Newest DONE: strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix).
- The 15-minute film and the 60-second pilot are not in the `juju make` run record.
- Shot step: the compiler header says "Zero LLM calls", and the pipeline default is off (MUNGURA, code read, 10:09). The 60-second pilot used a live model as director (MUNGURA, 11:01). The 15-minute film has not been rebuilt.
- 60-second pilot: 8 shots, 60.1 s, 854 by 480. Receipt: live model as director and as source, text share 25%, validation and motion checks passed.
- 15-minute film "Why Pure Silence…" (Juju Lite, 15 m 26 s), audit by MUNGURA; TEHUTI agrees: 24 of 199 shots show a green "missing picture" triangle; only 7 have a real picture. The 35% picture rule gives a warning only, so the film passed. 78 of 199 beats are 3-box diagrams split at commas. Lines with no number get fake "Stage I / II / Peak" bars. Headlines are the first 7 words of a sentence. Chapters 1, 3, 5 and 6 each open at the same kitchen table. Quality checks cover loudness, black frames and word match, not picture. The auditors did not listen to the voices.
- Motion check on the 15-minute film: FAIL (lead, 10:11). 37% of its time shows no motion outside a planned hold. Not re-run. The film shipped as QC-passed without this check.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). The facts do not say whether the 15-minute film came from them.
- Render speed: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document). Not measured. Any stage edit re-renders the whole film.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Picture-to-word match: 23 of 60 on the last film. No fix confirmed in any render.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run since 5 Dec.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text. The roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec 10:49) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0, 18:39) names "native UI fixes". Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- Last logs: MUNGURA 11:01 and 12:18; TEHUTI 10:10. The 12:18 log reports the iter1 bakeoff still running and four `claude -p` workers running at that time. Nothing later is on record.
- Commits 211b9f67 (20:05) and bc94d6b2 (20:06) are on main. The facts do not name their authors.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

The ledger has not moved since 10:35. The spend of the 11:01 pilot and the 12:04 to 12:18 bakeoff is not on record. No balance or spending cap is in the facts. No spending rule is on record since Ambi's "useless".

## Broken, blocked or open

- Checks: merged PRs 34 to 48 each show a FAILURE check (which one is unknown). PRs 47 and 48 were merged with that FAILURE listed. Open PRs 29 to 33 show failing checks. Not reconciled.
- Merges on main name branches not in the PR list. Not reconciled.
- Design bakeoff, 0 of 3 and 0 of 2: the model lane returned empty replies, mostly on shot s04. No design system has produced a shot. A retry or fallback lane is needed. iter1's result is not on record.
- Stick figure in the pilot: shot s05 breaks the no-stick-figure rule. No fix recorded.
- Shot step fix (lead, 10:11; MUNGURA, 11:01): a model plans each shot; a missing picture stops the render; the props list leaves the script prompt; a movement check must pass. The pilot passed its movement and missing-picture gates. The props change is not confirmed. The 15-minute film is not rebuilt.
- Movement: the 15-minute film fails its motion check (37%, lead).
- Taste: the script's hold caps (4.2 s and 16 s) conflict with the reference script's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal. No lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). The cause of the single plate in the Vajra bell scene is inferred.
- Style conflicts across docs: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban Boska and Ronzino and lock Switzer. Identity files use them.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.
- Security: no review of the 6 Dec hardening commit is on record.

## Waiting on Ambi

- A human eye verdict on the 60-second pilot, especially shot s05 at 33.3 to 41.6 s (MUNGURA, 11:01). Not given.
- Whether the full 15-minute film is rebuilt the same way. No decision on record.
- The Inworld versus Google voice comparison is unjudged. The auditors did not listen. The lead leaves "Inworld was worse than Google" as Ambi's call (10:11).
- Pasting the pilot brief into the Gemini thread (lead, 10:11). The thread's status is not on record.



































# Sheet of 18:40 EAT, Tue 08 Dec 2026

## Changed since the last sheet

- This sheet: 18:40 EAT, Tue 08 Dec 2026. Last sheet: 16:39 EAT, same day.
- New on main at 18:39 EAT: commit 9193620d, "feat(juju-lite): v1.2.0 2-pass storyboard director, studio e-konte, cinema_primitives, motionqa & native UI fixes." This is by commit title only. No test or render of it is on record.
- Its pull request, PR 47, is still open. Checks: one FAILURE, one IN_PROGRESS, one SUCCESS. It adds 65,370 lines and removes 6,546.
- Pull requests: 6 open (was 5), 32 merged, 9 closed.
- Mac load now 6, 3, 3 (was 2, 3, 3).
- Unchanged: ledger $36.8558 over 13,745 calls. Rust 69,391 lines in 17 crates. Film runs 4 DONE, 4 FAILED, 24 HOLD, with no new run. Finish check 1 of 23 clauses true. 0 agent transcripts written in the last 10 minutes.
- No messages, workers or day-log entries after 12:18 EAT.
- The live agent page did not answer, so running agents are unknown.
- Design bakeoff iter1: still no result on record.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- PRs 42 to 46 (v1.0.0 to v1.0.4) merged. v1.0.5 through v1.2.0 are on main by commit title only. Nothing on record shows a test or render of them.
- Line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- 60-second pilot (MUNGURA, 11:01): receipt reports all gates passed, 8 of 8 shots reviewed, 0 missing pictures, 0 unplanned freezes, 100% word match. These are gate results. MUNGURA's eye disagrees on one shot (see below).
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov 13:51: code-drawn storyboard frames: "garbage".
- 24 Nov 20:57: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov 23:17: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 8 Dec (per TEHUTI, 10:10): the Juju Lite films are "such terrible slop".

**Failed or weak**
- Three-seat taste vote: close to a coin flip (lead: 17 of 22 win or tie). It cannot hear a robotic but clean voice.
- Both held-out proofs failed their own answer sheets (lead, 7 Dec).
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.
- Swahili coast film, 69 s (lead): same stock beach photo twice; labels "Kilometers Of / Merchant"; a meaningless icon; a route that does not match its line. Its maps are the best part.
- Design bakeoff: 0 of 3 (ended 12:04) and 0 of 2 (ended 12:08). Cause: the model lane returned empty replies (MUNGURA, 12:18).

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- `juju make` runs: 4 DONE, 4 FAILED, 24 HOLD. Newest DONE: strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix).
- The 15-minute film and the 60-second pilot are not in the `juju make` run record.
- Shot step: the compiler header says "Zero LLM calls", and the pipeline default is off (MUNGURA, code read, 10:09). The 60-second pilot used a live model as director (MUNGURA, 11:01). The 15-minute film has not been rebuilt.
- 15-minute film "Why Pure Silence…" (Juju Lite, 15 m 26 s), audit by MUNGURA; TEHUTI agrees: 24 of 199 shots show a green "missing picture" triangle; only 7 have a real picture. The 35% picture rule gives a warning only, so the film passed. 78 of 199 beats are 3-box diagrams split at commas. Lines with no number get fake "Stage I / II / Peak" bars. Headlines are the first 7 words of a sentence. Chapters 1, 3, 5 and 6 each open at the same kitchen table. Quality checks cover loudness, black frames and word match, not picture. The auditors did not listen to the voices.
- Motion check on the 15-minute film: FAIL (lead, 10:11). 37% of its time shows no motion outside a planned hold. Not re-run since. The film shipped as QC-passed without this check.
- 60-second pilot (MUNGURA, 11:01): 8 shots, 60.1 s, 854 by 480. Receipt: director live model, source live model, text share 25%, validation and motion checks passed. MUNGURA's eye: shot s05 (33.3 to 41.6 s) is a literal stick figure, which breaks his own "HARD ZERO-STICKMEN" rule. s03 and s06 sit on the same edge. The counting reviewer approved it anyway.
- Reference: 5 Dec 60 s SFE-KING proof: 9 shots, each planned by a model for its line. Ambi called it "an excellent start" (reported by MUNGURA). The 3D work was paused.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document). Not measured. Any stage edit re-renders the whole film.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). The facts do not say whether the 15-minute film came from them.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- Regression: scores rise then fall. Root cause not confirmed. Picture-to-word match: 23 of 60 on the last film. No fix confirmed in any render.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run since 5 Dec.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text. The roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec 10:49) claims native Mac and APK builders. Not verified.
- Commit 9193620d (v1.2.0, 18:39) names "native UI fixes". Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33 and 47 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- Last logs: MUNGURA 11:01 and 12:18; TEHUTI 10:10. The 12:18 log reports the iter1 bakeoff still running and four `claude -p` workers running at that time. Nothing later is on record.
- Commits on main: one new at 18:39 (9193620d). The facts do not name its author.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

The ledger has not moved since 10:35. The spend of the 11:01 pilot and the 12:04 to 12:18 bakeoff is not on record. No balance or spending cap is in the facts. Ambi called agent spend "useless" (6 Dec 21:42). No spending rule is on record since.

## Broken, blocked or open

- Checks: merged PRs 34 to 46 each show a FAILURE check (which one is unknown). Open PRs 29 to 33 and 47 show failing checks.
- PR 47 (v1.2.0): open, failing check, and its commit is already on main. Not reconciled.
- Merges on main name branches not in the PR list. Not reconciled.
- Security: no review of the 6 Dec hardening commit is on record.
- **Design bakeoff, 0 of 3 and 0 of 2** (MUNGURA, 12:18): the model lane returned empty replies, mostly on shot s04. No design system has produced a shot. A retry or fallback lane is needed before any look comparison means anything. iter1's result is not on record.
- **Stick figure in the pilot**: shot s05 breaks the no-stick-figure rule. No fix recorded.
- **Shot step fix** (lead, 10:11; MUNGURA, 11:01): a model plans each shot; a missing picture stops the render; the props list leaves the script prompt; a movement check must pass. The pilot passed its movement and missing-picture gates. The props change is not confirmed. The 15-minute film is not rebuilt.
- Movement: the 15-minute film fails its motion check (37%, lead).
- Taste: the script's hold caps (4.2 s and 16 s) conflict with the reference script's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal. No lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). The cause of the single plate in the Vajra bell scene is inferred.
- Style conflicts across docs: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban Boska and Ronzino and lock Switzer. Identity files use them.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

- A human eye verdict on the 60-second pilot, especially shot s05 at 33.3 to 41.6 s (MUNGURA, 11:01). Not given.
- Whether the full 15-minute film is rebuilt the same way. No decision on record.
- The Inworld versus Google voice comparison is unjudged. The auditors did not listen. The lead leaves "Inworld was worse than Google" as Ambi's call (10:11).
- Pasting the pilot brief into the Gemini thread (lead, 10:11). The 11:01 pilot answers part of it. The thread's own status is not on record.




































# Sheet of 16:39 EAT, Tue 08 Dec 2026

## Changed since the last sheet

- This sheet: 16:39 EAT, Tue 08 Dec 2026. Last sheet: 14:38 EAT, same day.
- Nothing new in the messages or day log after 12:18 EAT. No commits on main since 07:07. No new film run.
- Mac load now 2, 3, 3 (was 1, 1, 1).
- Unchanged: 5 pull requests open, 32 merged, 9 closed. Ledger $36.8558 over 13,745 calls. Rust 69,391 lines in 17 crates. Film runs 4 DONE, 4 FAILED, 24 HOLD. Finish check 1 of 23 clauses true. 0 agent transcripts written in the last 10 minutes.
- The live agent page did not answer. Running agents are unknown.
- Design bakeoff iter1: no result on record after 12:18.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- PRs 42 to 46 (v1.0.0 to v1.0.4) merged. v1.0.5 to v1.1.4 are on main by commit title only. Nothing shows a test or render of them.
- Line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- 60-second pilot (MUNGURA, 11:01): receipt reports all gates passed, 8 of 8 shots reviewed, 0 missing pictures, 0 unplanned freezes, 100% word match. These are gate results. MUNGURA's eye disagrees on one shot (see below).
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov 13:51: code-drawn storyboard frames: "garbage".
- 24 Nov 20:57: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov 23:17: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 8 Dec (per TEHUTI, 10:10): the Juju Lite films are "such terrible slop".

**Failed or weak**
- Three-seat taste vote: close to a coin flip (lead: 17 of 22 win or tie). It cannot hear a robotic but clean voice.
- Both held-out proofs failed their own answer sheets (lead, 7 Dec).
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.
- Swahili coast film, 69 s (lead): same stock beach photo twice; labels "Kilometers Of / Merchant"; a meaningless icon; a route that does not match its line. Its maps are the best part.
- Design bakeoff: 0 of 3 (ended 12:04) and 0 of 2 (ended 12:08). Cause: the model lane returned empty replies (MUNGURA, 12:18).

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- `juju make` runs: 4 DONE, 4 FAILED, 24 HOLD. Newest DONE: strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix).
- The 15-minute film and the 60-second pilot are not in the `juju make` run record.
- Shot step: the compiler header says "Zero LLM calls", and the pipeline default is off (MUNGURA, code read, 10:09). The 60-second pilot used a live model as director (MUNGURA, 11:01). The 15-minute film has not been rebuilt.
- 15-minute film "Why Pure Silence…" (Juju Lite, 15 m 26 s), audit by MUNGURA; TEHUTI agrees: 24 of 199 shots show a green "missing picture" triangle; only 7 have a real picture. The 35% picture rule gives a warning only, so the film passed. 78 of 199 beats are 3-box diagrams split at commas. Lines with no number get fake "Stage I / II / Peak" bars. Headlines are the first 7 words of a sentence. The look rotates in fixed order. Chapters 1, 3, 5 and 6 each open at the same kitchen table. Quality checks cover loudness, black frames and word match, not picture. The auditors did not listen to the voices.
- Motion check on the 15-minute film: FAIL (lead, 10:11). 341 s of 926 s (37%) show no motion outside a planned hold. Not re-run since. The film shipped as QC-passed without this check.
- 60-second pilot (MUNGURA, 11:01): 8 shots, 60.1 s, 854 by 480. Receipt: director live model, source live model, text share 25%, validation and motion checks passed. MUNGURA's eye: shot s05 (33.3 to 41.6 s) is a literal stick figure, which breaks his own "HARD ZERO-STICKMEN" rule. s03 and s06 sit on the same edge. The counting reviewer approved it anyway.
- Reference: 5 Dec 60 s SFE-KING proof: 9 shots, each planned by a model for its line, with a real papyrus, a scribe statue and a 3D monk. Ambi called it "an excellent start" (reported by MUNGURA). The 3D work was paused. The potion engine is not wired into Juju Lite.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document). A 32.5-minute film at 720p: about 50 minutes (lead). Not measured. Any stage edit re-renders the whole film.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Regression: scores rise then fall. Root cause not confirmed.
- Picture-to-word match: 23 of 60 on the last film. Fix not confirmed in any render.
- Research document: 13 candidate changes, none decided.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). The facts do not say whether the 15-minute film came from them.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- On disk: 60 skills, 25 rooms drawn, 35 decisions, 17 design-system entries.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run since 5 Dec.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text. The roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec 10:49) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed.
- Last logs: MUNGURA 11:01 and 12:18; TEHUTI 10:10. The 12:18 log reports the iter1 bakeoff still running and four `claude -p` workers running at that time. Nothing later is on record.
- Commits on main: none since 07:07. The facts do not name their authors.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

The ledger has not moved since 10:35. The spend of the 11:01 pilot and the 12:04 to 12:18 bakeoff is not on record. No balance or spending cap is in the facts. Ambi called agent spend "useless" (6 Dec 21:42). No spending rule is on record since.

## Broken, blocked or open

- Checks: merged PRs 34 to 46 each show a FAILURE check (which one is unknown). Open PRs 29 to 33 show failing checks.
- Merges on main name branches not in the PR list. Not reconciled.
- Security: no review of the 6 Dec hardening commit is on record.
- **Design bakeoff, 0 of 3 and 0 of 2** (MUNGURA, 12:18): the model lane returned empty replies, mostly on shot s04. No design system has produced a shot. A retry or fallback lane is needed before any look comparison means anything. iter1's result is not on record.
- **Stick figure in the pilot**: shot s05 breaks the no-stick-figure rule. No fix recorded.
- **Shot step fix** (lead, 10:11; MUNGURA, 11:01): a model plans each shot; a missing picture stops the render; the props list leaves the script prompt; a movement check must pass. The pilot passed its movement and missing-picture gates. The props change is not confirmed. The 15-minute film is not rebuilt.
- Movement: the 15-minute film fails its motion check (37%, lead).
- Taste: the script's hold caps (4.2 s and 16 s) conflict with the reference script's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal. No lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). The cause of the single plate in the Vajra bell scene is inferred.
- Style conflicts across docs: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban Boska and Ronzino and lock Switzer. Identity files use them.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

- A human eye verdict on the 60-second pilot, especially shot s05 at 33.3 to 41.6 s (MUNGURA, 11:01). Not given.
- Whether the full 15-minute film is rebuilt the same way. No decision on record.
- The Inworld versus Google voice comparison is unjudged. The auditors did not listen. The lead leaves "Inworld was worse than Google" as Ambi's call (10:11).
- Pasting the pilot brief into the Gemini thread (lead, 10:11). The 11:01 pilot answers part of it. The thread's own status is not on record.





































# Sheet of 14:38 EAT, Tue 08 Dec 2026

## Changed since the last sheet

- This sheet: 14:38 EAT, Tue 08 Dec 2026. Last sheet: 12:37 EAT, same day.
- Main head unchanged: 81a797b0 (07:07). Commits on main have not moved since 07:07.
- Pull requests unchanged: 5 open, 32 merged, 9 closed.
- Ledger unchanged: $36.8558 over 13,745 calls. Rust unchanged: 69,391 lines in 17 crates.
- Film runs unchanged: 4 DONE, 4 FAILED, 24 HOLD. Finish check unchanged: 1 of 23 clauses true.
- Mac load now 1, 1, 1 (was 9, 5, 5). Agent transcripts written in the last 10 minutes: 0.
- The live agent page did not answer. Running agents are unknown.
- Bakeoff status: the 12:18 report (MUNGURA) said iter1 was still running with no result. No later result is on record, so its outcome is not known.
- No new messages or day-log entries after 12:18 EAT.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- v1.0.0 to v1.0.4 merged (PRs 42 to 46). v1.0.5 to v1.1.4 are on main by commit title only. Nothing shows a test or render of them.
- Line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- 60-second pilot (MUNGURA, 11:01): receipt reports all gates passed, 8 of 8 shots reviewed, 0 missing pictures, 0 unplanned freezes, 100% word match. These are gate results. MUNGURA's eye disagrees on one shot (see below).
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov 13:51: code-drawn storyboard frames: "garbage".
- 24 Nov 20:57: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov 23:17: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 8 Dec (per TEHUTI): the Juju Lite films are "such terrible slop".

**Failed or weak**
- Three-seat taste vote: close to a coin flip (lead: 17 of 22 win or tie). It cannot hear a robotic but clean voice.
- Both held-out proofs failed their own keys (lead, 7 Dec).
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.
- Swahili coast film, 69 s (lead): the same stock beach photo twice; labels "Kilometers Of / Merchant"; a meaningless icon; a route that does not match its line. Its maps are the best part.
- Design bakeoff: 0 of 3 (ended 12:04) and 0 of 2 (ended 12:08). Cause: the model lane returned empty replies (MUNGURA, 12:18).

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- `juju make` runs: 4 DONE, 4 FAILED, 24 HOLD. Newest DONE: strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix).
- The 15-minute film and the 60-second pilot are not in the `juju make` run record.
- Shot step: the compiler header says "Zero LLM calls", and the pipeline default is off (MUNGURA, code read, 10:09). The 60-second pilot used a live model as director (MUNGURA, 11:01). The 15-minute film has not been rebuilt.
- 15-minute film "Why Pure Silence…" (Juju Lite, 15 m 26 s), audit by MUNGURA, TEHUTI agrees: 24 of 199 shots show a green "missing picture" triangle; only 7 have a real picture. The 35% picture rule gives a warning only, so the film passed. 78 of 199 beats are 3-box diagrams split at commas. Lines with no number get fake "Stage I / II / Peak" bars. Headlines are the first 7 words of a sentence. The look rotates in fixed order. Chapters 1, 3, 5 and 6 each open at the same kitchen table. Quality checks cover loudness, black frames and word match, not picture. The auditors did not listen to the voices.
- Motion check on the 15-minute film FAILED (lead, 10:11): 341 s of 926 s (37%) show no motion outside a planned hold. Not re-run since.
- 60-second pilot (MUNGURA, 11:01): 8 shots, 60.1 s, 854 by 480. Receipt: director live model, source live model, text share 25%, validation and motion checks passed. MUNGURA's eye: shot s05 (33.3 to 41.6 s) is a literal stick figure. His own rule "HARD ZERO-STICKMEN" forbids that. Shots s03 and s06 sit on the same edge. A counting reviewer approved what its own law rejects.
- Reference: 5 Dec 60 s SFE-KING proof (MUNGURA, lead): 9 shots, each planned by a model for its line, with a real papyrus, a scribe statue and a 3D monk. Ambi called it "an excellent start" (per MUNGURA). The 3D work was paused. The potion engine is not wired into Juju Lite.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document). A 32.5-minute film at 720p: about 50 minutes (lead). Not measured. Any stage edit re-renders the whole film.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Regression: scores rise then fall. Root cause not confirmed.
- Picture-to-word match: 23 of 60 on the last film. Fix not confirmed in any render.
- Research document: 13 candidate changes, none decided.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). The facts do not say whether the 15-minute film came from them.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- On disk: 60 skills, 25 rooms drawn, 35 decisions, 17 design-system entries.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run since 5 Dec.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text.
- Roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec 10:49) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are not confirmed from the record.
- Last logs: MUNGURA 11:01 and 12:18; TEHUTI 10:10. The 12:18 log reports the iter1 bakeoff still running and four `claude -p` workers running at that time. Nothing after 12:18 is on record.
- Commits on main: none since 07:07. The facts do not name their authors.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

The ledger did not move between 10:35 and 14:38. The spend of the 11:01 pilot and the 12:04 to 12:18 bakeoff is not on record. No balance or spending cap is in the facts. Ambi called agent spend "useless" (6 Dec 21:42). No spending rule is on record since.

## Broken, blocked or open

- Checks: merged PRs 34 to 46 each show a FAILURE check (which one is unknown). Open PRs 29 to 33 show failing checks.
- Merges on main name branches not in the PR list. Not reconciled.
- Security: no review of the 6 Dec hardening commit is on record.
- **Design bakeoff, 0 of 3 and 0 of 2** (MUNGURA, 12:18): the model lane returned empty replies, mostly on shot s04 in all three systems. No design system has produced a shot under it. A retry or fallback lane is needed before any look comparison means anything (MUNGURA). iter1 was still running at 12:18; its result is not on record.
- **Stick figure in the 60-second pilot** (MUNGURA, 11:01): shot s05 breaks the no-stick-figure rule. No fix recorded.
- **Shot step fix** (lead, 10:11; MUNGURA, 11:01): a model plans each shot; a missing picture stops the render; the props list leaves the script prompt; a movement check must pass. The pilot passed its movement and missing-picture gates. The props change is not confirmed. The 15-minute film is not rebuilt.
- Movement: the 15-minute film fails its motion check (37%, lead).
- Taste: the 5,500-word script's hold caps (4.2 s and 16 s) conflict with King's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal. No lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). The cause of the single plate in the Vajra bell scene is inferred.
- Style conflicts across docs: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban Boska and Ronzino and lock Switzer. Identity files use them.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

- A human eye verdict on the 60-second pilot, especially shot s05 at 33.3 to 41.6 s (MUNGURA, 11:01). Not given.
- Whether the full 15-minute film is rebuilt the same way. No decision on record.
- The Inworld versus Google voice comparison is unjudged. The auditors did not listen. The lead leaves "Inworld was worse than Google" as Ambi's call (10:11).
- The 10:11 ask to paste the pilot brief into the Gemini thread is answered in part by the 11:01 pilot. The Gemini thread's own status is not on record.
- The asks from 6 and 7 Dec are older than 18 hours and not repeated, so they are dropped. No answer to them is on record.






































# Sheet of 12:37 EAT, Tue 08 Dec 2026

## Changed since the last sheet

- This sheet: 12:37 EAT, Tue 08 Dec 2026. Last sheet: 10:35 EAT, same day.
- Main head unchanged: 81a797b0 (07:07). No new commits.
- Pull requests unchanged: 5 open, 32 merged, 9 closed.
- Ledger unchanged: $36.8558 over 13,745 calls. Rust unchanged: 69,391 lines in 17 crates.
- Film runs unchanged: 4 DONE, 4 FAILED, 24 HOLD. Finish check unchanged: 1 of 23 clauses true.
- Mac load now 9, 5, 5 (was 1, 2, 3). Agent transcripts written in the last 10 minutes: 0.
- New, reported by MUNGURA (11:01): the 15-minute film was rebuilt as a 60-second pilot with a live model in the shot seat. Its gate receipt is clean. His own eye finds a stick figure in one shot. No human verdict yet.
- New, MUNGURA (12:18): a three-design bakeoff ended 0 of 3 at 12:04. A rerun ended 0 of 2 at 12:08. Cause: the model returned empty replies. A new run started at 12:11 and was still running at 12:18.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- v1.0.0 to v1.0.4 merged (PRs 42 to 46). v1.0.5 to v1.1.4 are on main by commit title only. Nothing shows a test or render of them.
- Line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- 60-second pilot (MUNGURA, 11:01): receipt reports all gates passed, 8 of 8 shots reviewed, 0 missing pictures, 0 unplanned freezes, 100% word match. These are gate results. MUNGURA's eye disagrees on one shot (see below).
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov 13:51: code-drawn storyboard frames: "garbage".
- 24 Nov 20:57: script line "the sun gave nothing": "What kind of slop is that?"
- 24 Nov 23:17: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 8 Dec (per TEHUTI): the Juju Lite films are "such terrible slop".

**Failed or weak**
- Three-seat taste vote: close to a coin flip (lead: 17 of 22 win or tie). It cannot hear a robotic but clean voice.
- Both held-out proofs failed their own keys (lead, 7 Dec).
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.
- Swahili coast film, 69 s (lead): the same stock beach photo twice; labels "Kilometers Of / Merchant"; a meaningless icon; a route that does not match its line. Its maps are the best part.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- `juju make` runs: 4 DONE, 4 FAILED, 24 HOLD. Newest DONE: strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix).
- The 15-minute film and the 60-second pilot are not in the `juju make` run record.
- Shot step: the compiler header says "Zero LLM calls", and the pipeline default is off (MUNGURA, code read, 10:09). The 60-second pilot used a live model as director (MUNGURA, 11:01). The 15-minute film has not been rebuilt.
- 15-minute film "Why Pure Silence…" (Juju Lite, 15 m 26 s), audit by MUNGURA, TEHUTI agrees: 24 of 199 shots show a green "missing picture" triangle; only 7 have a real picture. The 35% picture rule gives a warning only, so the film passed. 78 of 199 beats are 3-box diagrams split at commas. Lines with no number get fake "Stage I / II / Peak" bars. Headlines are the first 7 words of a sentence. The look rotates in fixed order. Chapters 1, 3, 5 and 6 each open at the same kitchen table. Quality checks cover loudness, black frames and word match, not picture. The auditors did not listen to the voices.
- Motion check on the 15-minute film FAILED (lead, 10:11): 341 s of 926 s (37%) show no motion outside a planned hold. Not re-run since.
- 60-second pilot (MUNGURA, 11:01): 8 shots, 60.1 s, 854 by 480. Receipt: director live model, source live model, text share 25%, validation and motion checks passed. MUNGURA's eye: shot s05 (33.3 to 41.6 s) is a literal stick figure. His own rule "HARD ZERO-STICKMEN" forbids that. Shots s03 and s06 sit on the same edge. A counting reviewer approved what its own law rejects.
- Reference: 5 Dec 60 s SFE-KING proof (MUNGURA, lead): 9 shots, each planned by a model for its line, with a real papyrus, a scribe statue and a 3D monk. Ambi called it "an excellent start" (per MUNGURA). The 3D work was paused. The potion engine is not wired into Juju Lite.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document). A 32.5-minute film at 720p: about 50 minutes (lead). Not measured. Any stage edit re-renders the whole film.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Regression: scores rise then fall. Root cause not confirmed.
- Picture-to-word match: 23 of 60 on the last film. Fix not confirmed in any render.
- Research document: 13 candidate changes, none decided.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). The facts do not say whether the 15-minute film came from them.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- On disk: 60 skills, 25 rooms drawn, 35 decisions, 17 design-system entries.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run since 5 Dec.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text.
- Roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec 10:49) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer at 12:37. Running agents are not confirmed from the record.
- MUNGURA reports at 12:18: the new bakeoff run is still running, and four `claude -p` workers are running.
- Last logs: MUNGURA 11:01 and 12:18; TEHUTI 10:10, whose motion check was still running when its session ended. The 10:09 and 10:10 audits changed no product code. Code changes since 10:11 are not stated.
- Commits on main: none since 07:07. The facts do not name their authors.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

The ledger did not move between 10:35 and 12:37. The spend of the 11:01 pilot and the 12:04 to 12:18 bakeoff is not on record. No balance or spending cap is in the facts. Ambi called agent spend "useless" (6 Dec 21:42). No spending rule is on record since.

## Broken, blocked or open

- Checks: merged PRs 34 to 46 each show a FAILURE check (which one is unknown). Open PRs 29 to 33 show failing checks.
- Merges on main name branches not in the PR list. Not reconciled.
- Security: no review of the 6 Dec hardening commit is on record.
- **Design bakeoff, 0 of 3 and 0 of 2** (MUNGURA, 12:18): the model lane returned empty replies, mostly on shot s04 in all three systems. No design system has produced a shot under it. A retry or fallback lane is needed before any look comparison means anything (MUNGURA).
- **Stick figure in the 60-second pilot** (MUNGURA, 11:01): shot s05 breaks the no-stick-figure rule. No fix recorded.
- **Shot step fix** (lead, 10:11; MUNGURA, 11:01): a model plans each shot; a missing picture stops the render; the props list leaves the script prompt; a movement check must pass. The pilot passed its movement and missing-picture gates. The props change is not confirmed. The 15-minute film is not rebuilt.
- Movement: the 15-minute film fails its motion check (37%, lead).
- Taste: the 5,500-word script's hold caps (4.2 s and 16 s) conflict with King's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal. No lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). The cause of the single plate in the Vajra bell scene is inferred.
- Style conflicts across docs: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban Boska and Ronzino and lock Switzer. Identity files use them.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

- A human eye verdict on the 60-second pilot, especially shot s05 at 33.3 to 41.6 s (MUNGURA, 11:01). Not given.
- Whether the full 15-minute film is rebuilt the same way. No decision on record.
- The Inworld versus Google voice comparison is unjudged. The auditors did not listen. The lead leaves "Inworld was worse than Google" as Ambi's call (10:11).
- The 10:11 ask to paste the pilot brief into the Gemini thread is answered in part by the 11:01 pilot. The Gemini thread's own status is not on record.
- The asks from 6 and 7 Dec are older than 18 hours and not repeated, so they are dropped. No answer to them is on record.







































# Sheet of 10:35 EAT, Tue 08 Dec 2026

## Changed since the last sheet

- This sheet: 10:35 EAT, Tue 08 Dec 2026. Last sheet: 08:34 EAT, same day.
- Main head unchanged: 81a797b0 (07:07). No new commits since the last sheet.
- Pull requests unchanged: 5 open, 32 merged, 9 closed.
- Ledger unchanged: $36.8558 over 13,745 calls.
- Rust unchanged: 69,391 lines in 17 crates.
- Film runs unchanged: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov.
- Finish check unchanged: 1 of 23 clauses true.
- Mac load now 1, 2, 3 (was 2, 1, 1).
- New: two read-only audits of Juju Lite films, by MUNGURA (10:09) and TEHUTI (10:10). The lead's motion check on the 15-minute film failed (10:11). No code changed. Main finding: the shot step makes no model calls.
- Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- v1.0.0 to v1.0.4 merged (PRs 42 to 46). v1.0.5 to v1.1.4 are on main by commit title only. Nothing shows a test or render of them.
- Script-versus-heard line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).
- Dead-sound cap: the lead reports it held. The long-freeze cap was also reported as held, but the 10:11 motion check below contradicts that for the 15-minute film.

**Ambi's refusals and verdicts** (in his sense, not softened)
- 24 Nov 13:51: code-drawn storyboard frames: "garbage".
- 24 Nov 20:57: script line "the sun gave nothing": "What kind of slop is that?" The judges that praised it are not trusted for taste.
- 24 Nov 23:17: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.
- 8 Dec (per TEHUTI): the Juju Lite films are "such terrible slop".

**Failed or weak**
- Three-seat taste vote: close to a coin flip (17 of 22 win or tie, lead). It cannot hear a robotic but clean voice.
- Both held-out proofs failed their own keys (lead, 7 Dec).
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.
- **15-minute film "Why Pure Silence…"** (Juju Lite, 15 m 26 s; audit by MUNGURA, TEHUTI agrees): 24 of 199 shots show a green "missing picture" triangle. Only 7 shots have a real picture. The 35% rule gives a warning only, so the film passed. 78 of 199 beats are 3-box diagrams split at commas. Lines with no number get fake "Stage I / II / Peak" bars with random heights. Headlines are the first 7 words of a sentence, cut where they stop. The look rotates in fixed order, not by meaning. Chapters 1, 3, 5 and 6 each open at the kitchen table with the phone and the mug. The quality checks cover loudness, black frames and voice-to-word match, not what is on screen. The auditors did not listen to the voices.
- **Motion check FAILED on the same film** (lead, 10:11): 341 s of 926 s (37%) with no motion outside a planned hold. First freeze at 1 s. The film was marked QC-passed without this check.
- **Swahili coast film, 69 s** (lead): the same stock beach photo twice; labels "Kilometers Of / Merchant"; a red-and-blue diamond icon that means nothing; a Delhi to Alexandria route that does not match its line. Its maps are the best part (lead).
- **Reference: the 5 Dec 60 s SFE-KING proof** (MUNGURA, lead): 9 shots, each planned by a model for its line, with a real papyrus, a scribe statue and a 3D monk. Ambi called it "an excellent start" (per MUNGURA). The 3D work was paused after that. The potion engine is not wired into Juju Lite.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- `juju make` runs: 4 DONE, 4 FAILED, 24 HOLD. Newest DONE: strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix).
- The 15-minute Juju Lite film is not in the `juju make` run record.
- Shot step: the compiler's own header says "Zero LLM calls". The pipeline default is off (MUNGURA, code read).
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document).
- A 32.5-minute film at 720p: about 50 minutes (lead). Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Regression: scores rise then fall. Root cause not confirmed; no pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent; not confirmed in any render.
- Research document: 13 candidate changes, none decided.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). The facts do not say whether the audited 15-minute film came from them.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.
- On disk: 60 skills, 25 rooms drawn, 35 decisions, 17 design-system entries.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run since 5 Dec.
- The approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text.
- Roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec 10:49) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Commits up to 07:07 are on main. The facts do not name their authors.
- Last logs: MUNGURA 10:09 and TEHUTI 10:10, both read-only audits asked by Ambi. No product code changed. TEHUTI's log says its motion check was still running when its session ended. The lead's 10:11 result is the one on record.
- The fix sits in the builder lane (a Gemini thread). The lead and MUNGURA both say it has not started.
- Fifteen read-only research cards were written 21:43 to 21:46 on 7 Dec. Per the cards, no product code was changed.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Ambi called agent spend "useless" (6 Dec 21:42). No spending rule is on record since. The lead's pilot estimate: about 2 hours, $0 new voice cost, because the voice is saved.

## Broken, blocked or open

- Checks: merged PRs 34 to 46 each show a FAILURE check (which one is unknown). Open PRs 29 to 33 show failing checks.
- Merges on main name branches not in the PR list. Not reconciled.
- Security: no review of the 6 Dec hardening commit is on record.
- **Shot step (new):** no model plans the shots. Proposed fix (MUNGURA, TEHUTI, lead): a model picks a real picture and writes a viewer's label per shot; a missing picture stops the render; the props list leaves the script prompt; a movement check must pass before anything counts as done. Not started, not tested.
- **Movement (new):** 37% of the 15-minute film has no motion outside planned holds (lead, 10:11).
- Taste: the 5,500-word script's hold caps (4.2 s and 16 s) conflict with King's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal. No lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). Cause of the single plate in the Vajra bell scene is still inferred.
- Style conflicts across docs: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban Boska and Ronzino and lock Switzer. Identity files use them.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

- Paste into the Gemini thread (lead, 10:11): a 60-second pilot where a model plans each shot, missing pictures stop the render, the scriptwriter's prop list leaves the prompt, and the movement check must pass before anything counts as done.
- The Inworld versus Google voice comparison is unjudged. The auditors did not listen. The lead leaves "Inworld was worse than Google" as Ambi's call.
- The asks from 6 and 7 Dec are older than 18 hours and not repeated, so they are dropped. No answer to them is on record.








































# Sheet of 08:34 EAT, Tue 08 Dec 2026

## Changed since the last sheet

- This sheet: 08:34 EAT, Tue 08 Dec 2026. Last sheet: 06:33 EAT, same day.
- Main head is now 81a797b0 (07:07). New since the last sheet: v1.1.3 (06:50, viewer eyebrows, title case, complete headlines, Check 2 and AAC headroom) and v1.1.4 (07:07, autopilot cap of 3 queued per channel, historical city gazetteer for engraved maps). Commit titles only. Not tested.
- Pull requests unchanged: 5 open, 32 merged, 9 closed. Merges on main still name branches not in the PR list. Not reconciled.
- Ledger unchanged: $36.8558 over 13,745 calls.
- Rust unchanged: 69,391 lines in 17 crates.
- Mac load now 2, 1, 1 (was 9, 13, 10).
- Film runs unchanged: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov.
- Finish check unchanged: 1 of 23 clauses true.
- Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer. No messages, worker reports or day-log entries this round.

## What worked and what failed

**Worked** (judged by whoever ran it; no second reader)
- v1.0.0 to v1.0.4 merged (PRs 42 to 46). v1.0.5 to v1.1.4 are on main by commit title only; nothing shows a test or render of them.
- Script-versus-heard line-order check (lead's measure): found 120 of 120 swapped strips, flagged 0 of 120 good ones. It does not judge taste.
- Dead-sound and long-freeze caps: the lead reports they held.
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).
- Kreelux is the only recent live taste source (worker, 7 Dec).

**Ambi's refusals** (in his sense, not softened)
- 24 Nov 13:51: code-drawn storyboard frames: "garbage".
- 24 Nov 20:57: script line "the sun gave nothing": "What kind of slop is that?" The judges that praised it are not trusted for taste.
- 24 Nov 23:17: the McDonald's dot strip: "the worst looking thing ive ever seen".
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.

**Failed or weak**
- Three-seat taste vote: close to a coin flip (17 of 22 win or tie, lead). It cannot hear a robotic but clean voice.
- Both held-out proofs failed their own keys (lead, 7 Dec).
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Not re-tested.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Newest DONE: strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document).
- A 32.5-minute film at 720p: about 50 minutes (lead). Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Regression: scores rise then fall. Root cause not confirmed; no pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent; not confirmed in any render.
- Research document: 13 candidate changes, none decided.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8, v1.1.4). No film from them in the facts.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn. No web suite run recorded since 5 Dec.
- Approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. Compiled prompt box fixed at 358 px over about 4,000 px of text.
- Roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout.

## Mac app and APK

- 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 7 Dec 10:49) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Commits up to 07:07 are on main. The facts do not name their authors.
- Last logs: MUNGURA and TEHUTI at 21:46 on 7 Dec. The lead's last card was 21:45 on 7 Dec. No log after that.
- Fifteen read-only research cards were written 21:43 to 21:46 on 7 Dec. Per the cards, no product code was changed.

## Money spent on services

Total: $36.8558 over 13,745 calls. Unchanged since the last sheet.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Ambi called agent spend "useless" (6 Dec 21:42). No spending rule is on record since.

## Broken, blocked or open

- Checks: merged PRs 34 to 46 each show a FAILURE check (which one is unknown). Open PRs 29 to 33 show failing checks.
- Security: no review of the 6 Dec hardening commit is on record.
- Taste: a 5,500-word script's hold caps (4.2 s and 16 s) conflict with King's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal; no lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate is held across a scene (code read). Cause of the single plate in the Vajra bell scene is still inferred.
- Style conflicts across docs: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Version 0.9.7 against 0.8.
- Font rule: agent rules ban Boska and Ronzino and lock Switzer; identity files use them.
- Background: the direct-director doc bans cream; a world file needs it; v1.1.2 says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Map spec not rendered. Juju Bench: six files designed, not started.

## Waiting on Ambi

- No open ask is in the facts this round.
- The asks from 6 and 7 Dec are older than 18 hours and not repeated, so they are dropped. No answer to them is on record.









































# Sheet of 06:33 EAT, Tue 08 Dec 2026

## Changed since the last sheet

- This sheet: 06:33 EAT, Tue 08 Dec 2026 (facts). Last sheet: 04:31 EAT, same day.
- Main head is now fe431513, a merge of Juju Lite v1.1.2 (06:17). Commits added since the last sheet, newest first: v1.1.2 (06:17), stale preview fix (05:54), v1.1.0 edit schema and balance fix (05:48), v1.0.9 cinema craft (05:34), v1.0.8 pure spoken script engine (05:20). These are commit titles only. Not tested.
- Pull requests unchanged: 5 open, 32 merged, 9 closed. The merges on main name branches that are not in the PR list, which stops at 46. Not reconciled.
- Ledger: $36.8558 over 13,745 calls (was $36.5517 over 13,548). All 197 new calls are Inworld, adding $0.3041.
- Rust: 69,391 lines in 17 crates (was 69,413).
- Mac load (1, 5, 15 min): 9, 13, 10 (was 7, 4, 3).
- Film runs unchanged: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov.
- Finish check unchanged: 1 of 23 clauses true.
- Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer. No messages or worker reports in this round.

## What worked and what failed

**Worked** (judged by the one who ran it; no second reader)
- v1.0.0 to v1.0.4 merged (PRs 42 to 46). v1.0.5 to v1.1.2 are on main by commit title. Nothing shows a test or render of v1.0.5 onward.
- Script-versus-heard line-order check (lead's measure): found 120 of 120 swapped strips and flagged 0 of 120 good ones. It does not judge taste.
- Dead-sound and long-freeze caps: the lead reports they held.
- Juju Lite v1.0.4 live Google voice test: 3.7 minutes of proof (lead's claim).
- Kreelux is the only recent live taste source (worker, 7 Dec).

**Ambi's standing refusals** (in his sense, not softened; profanity removed from quotes)
- 24 Nov 13:51: code-drawn storyboard frames: "garbage".
- 24 Nov 20:57: script line "the sun gave nothing": "What kind of slop is that?" The judges that praised it are not trusted for taste.
- 6 Dec 08:03: the one-minute depiction "is very weak".
- 6 Dec 08:44: "too much on the screen at once" and "a mess", on screen clutter and sound effects.

**Failed or weak**
- Three-seat taste vote: close to a coin flip (17 of 22 win or tie, lead). It cannot hear a robotic but clean voice.
- Both held-out proofs failed their own keys (lead, 7 Dec).
- Judge sources hold one Ambi refusal and three praise rows (lead).
- Storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- 1080p render, voice mode and mic upload return 404. Seen earlier; not re-tested.
- RedSeal: seal routes 404; chat fails. Not re-tested.
- Hades skin resets on sign-in. Not re-tested.
- Mobile at 430 px: Computer and Settings hidden in the bottom bar. Not re-tested.
- Render profile revert: disputed. A worker says confirmed; TEHUTI says not.
- Chat: `/bro` double post (cause read in code, not reproduced). Literal bold markers show raw when bold holds italics (reproduced in node). Agent chats share one thread across channels (cause read, not fixed).

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Newest DONE: strip-japan, 60 s, 0.008751 US (25 Nov 08:34). Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47, stopped at Render and mix.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document).
- A 32.5-minute film at 720p: about 50 minutes (lead). Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- R-N3 90-second 480p test: the lead says it "looks clean" (6 Dec 21:32). No second check.
- Regression: scores rise then fall. Root cause not confirmed; no pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent; not confirmed in any render.
- Research document: 13 candidate changes, none decided.
- 4 films a day at 1080p: blueprint only.
- Autopilot scheduler and 15-minute script engine: on main by title (v1.0.7, v1.0.8). No film from them in the facts.
- Film-harvest skill: 6 of 6 on its own self test, scored by its maker (25 Nov).

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1 to v1.1.2.
- 25 rooms drawn. No web suite run recorded since 5 Dec.
- Approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. Compiled prompt box fixed at 358 px over about 4,000 px of text.
- Roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout. One lead finding from 17:40 is still open.
- Blueprint items not built: scope checks, schema change, per-channel threads, seed fix, isolation test, seal reservations.
- Ideas (both read, 6 Dec): titles claimed by a channel stay in the Available list; the calendar anchors to the oldest video.

## Mac app and APK

- 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33 show failing checks. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Commits up to 06:17 landed on main. The facts do not name the authors.
- Last logs: MUNGURA and TEHUTI at 21:46 on 7 Dec. The lead's last card was 21:45 on 7 Dec. No log after that.
- Fifteen read-only research cards were written 21:43 to 21:46 on 7 Dec. Per the cards, no product code was changed.

## Money spent on services

Total: $36.8558 over 13,745 calls (facts).
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov 02:25 EAT.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov 18:45 EAT.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov 22:22 EAT.
- Inworld: 655 ok, 1 failed, $4.2272. Last ok 08 Dec 05:39 EAT. Up from 458 ok and $3.9231 at 04:31; all of the new spend.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov 11:24 EAT.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. The voice pot balance of $82.64 is one agent's reading of a file, not a fact.

## Broken, blocked or open

- Security: fix commit b22a3661 (6 Dec 18:34) is titled as hardening. The facts do not show it closes the lead's 17:40 findings. No review recorded.
- Checks: merged PRs 37 to 46 each show a FAILURE check (which one is unknown). Open PRs 29 to 33 show failing checks.
- Taste: a 5,500-word script's hold caps (4.2 s and 16 s) conflict with King's 10 to 24 s held scenes (lead).
- Literal versus non-literal cuts: the Blacksite rule is literal; no lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate held across a scene; red fallback colour on focal rings (code read). The cause for the single plate in the Vajra bell scene is still inferred; one query has not been run.
- Style conflicts across docs: sentence limit 13.8 words in one rule, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Label floors 22, 24 and 28 px. Version 0.9.7 against 0.8.
- Font rule: agent rules ban Boska and Ronzino and lock Switzer; identity files use them.
- Background: the direct-director doc bans cream; a world file needs it; the v1.1.2 title says "flat cream plates". Open.
- DeepSeek status: one source says retired, another says default. Not checked live.
- Powers routing for Atticus King, Three Pillars and Science Guy: not in the files read. Three Pillars figures come from one cited file, not re-measured.
- Map spec not rendered. Juju Bench: six files designed, not started.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: not reachable from the voice pipeline (last sheet). Commit 4189902f is titled "glitch-free Google Voice". Not tested.
- Film-to-JSON and blueprint chart: not rendered.

## Waiting on Ambi

1. Watch the R-N3 90-second 480p test once and name the worst thing in it.
2. Decide the lead's proposal (6 Dec 21:47): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. No answer.
3. Say which server runs the app: Python juju-lite or Rust juju-serve. Asked 6 Dec. No answer.
4. Approve or deny the security fixes before the v1.0.0 tag. No review recorded.
5. Decide four architecture points: the taken-title name shown to the other person, the away-from-home link, and Supervisor chat per channel or per person.
6. Choose label names: Channel, Rule and Skill, or the current names.
7. Decide whether the guide tour, Guide & Tips switch and sign-in lockout go into a release.
8. Decide which font rule wins, and whether pure black or cream worlds apply.
9. Decide the Google Voice expiry fallback.
10. Set an agent spending rule. He called agent spend "useless" (6 Dec 21:42); none set since.
11. Give the go-ahead for the map spec's one 10-second 360p render and for the Juju Bench build. No answer.
12. Name the S-tier reference mapping for Atticus King, Three Pillars and Science Guy, or say where it lives. The cards found none.
13. Decide the hold-cap conflict before a 480p test of the 5,500-word script.
14. Decide literal versus non-literal cuts for Blacksite-style scenes.
15. Confirm the merges of v1.0.1 to v1.1.2, given failing checks on PRs 37 to 46, if he wants them kept.










































# Sheet of 04:31 EAT, Tue 08 Dec 2026

## Changed since the last sheet

- This sheet: 04:31 EAT, Tue 08 Dec 2026 (facts). Last sheet: 02:30 EAT, same day.
- Main head is now d9d6a8cc (merge of Juju Lite v1.0.6, 03:47). Before it: d580f32d (v1.0.6, 03:47) and 9bc6e120 (live Claude Code chat brain, a real 1,079-video outliers list, four v1.0.5 engine tools wired, 02:42). These are commit titles only. Not tested.
- Pull requests unchanged: 5 open, 32 merged, 9 closed.
- Ledger unchanged: $36.5517 over 13,548 calls. No new paid calls.
- Finish check unchanged: 1 of 23 clauses true.
- Film runs unchanged: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov.
- Mac load (1, 5, 15 min): 7, 4, 3 (was 2, 3, 3).
- Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Fifteen read-only research cards were written 21:43 to 21:46 on 7 Dec by the lead and two workers. The last sheet dated the worker cards 6 Dec. The day log dates them 7 Dec, so 7 Dec is used. No product code was changed, per the cards.
- The cards find no routing for Atticus King, Three Pillars or Science Guy in the files they read. Three Pillars figures come from one cited file that was not re-measured (the lead).
- The plate-picker cause is read from code. The cause for the single plate in the Vajra bell scene is still inferred. One plate_ledger query has not been run.

## What worked and what failed

**Worked** (judged by the one who ran it; no second reader)
- v1.0.0 to v1.0.4 merged (PRs 42 to 46). v1.0.5 and v1.0.6 are on main. Nothing in the messages shows a test or render of either.
- Script-versus-heard line-order check (lead's measure): found 120 of 120 swapped strips and flagged 0 of 120 good ones. It does not judge taste.
- Dead-sound and long-freeze caps: the lead reports they held.
- Juju Lite v1.0.4 HyperFrames engine and live Google voice test: 3.7 minutes of proof, the lead's claim.
- Kreelux is the only recent live source for taste (worker, 7 Dec). Riley Brown material is mostly archived. No Ambi-dropped links from the last three weeks were found.

**Failed or weak**
- Three-seat taste vote: close to a coin flip (17 of 22 win or tie, largely by which opponent is drawn; lead). It cannot hear a robotic but clean voice.
- Both held-out proofs failed their own keys (lead, 7 Dec).
- The judge sources hold one Ambi refusal ("the sun gave nothing") and three praise rows (lead).
- The storyboard checker returns "0 faults" without checking thoughts, literal-noun share or pauses (worker's code read).
- Videos: 1080p render, voice mode and mic upload return 404. Seen earlier; not re-tested.
- RedSeal: seals route 404; chat fails. Not re-tested.
- Hades skin resets on sign-in. Not re-tested.
- Mobile at 430 px: Computer and Settings hidden in the bottom bar. Not re-tested.
- Render profile revert: disputed. A worker says confirmed; TEHUTI says not.
- Chat: `/bro` double post (cause read in code, not reproduced). Literal `**…**` shows raw when bold holds italics (reproduced in node). Agent chats share one thread across channels (cause read, not fixed).

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Newest DONE: strip-japan, 60 s, 0.008751 US. Newest HOLD: ottoman12f, 25 Nov 11:25, stopped at Pictures and form. Newest FAILED: proof12c, 25 Nov 09:47.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document).
- A 32.5-minute film at 720p: about 50 minutes (lead). Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- R-N3 90-second 480p test: the lead says it "looks clean" (21:32, 6 Dec). No second check.
- Regression: scores rise then fall. Root cause not confirmed. No pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent; not confirmed in any render.
- Research document: 13 candidate changes, none decided.
- Pipeline for 4 films a day at 1080p: blueprint only.
- Harvest: the 20-second film-harvest skill was judged 6 of 6 on its own self test by its maker (25 Nov, older).
- Ambi on the one-minute depiction (6 Dec, 08:03): "is very weak". Ambi on screen clutter and sound effects (6 Dec, 08:44): "too much shit on the screen at once" and "a mess".

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1 to v1.0.6.
- 25 rooms drawn. Web suite: no run recorded since 5 Dec.
- Approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. Compiled prompt box fixed at 358 px over about 4,000 px of text.
- Roundtable button is icon-only at 390 px.
- Not built: six-stop guide tour, Guide & Tips switch, sign-in lockout (the lead's 17:40 finding stands; see Broken).
- Blueprint items not built: scope checks, schema change, per-channel threads, seed fix, isolation test, seal reservations.
- Ideas: titles claimed by a channel stay in the Available list. Calendar anchors to the oldest video (both read, 6 Dec).

## Mac app and APK

- Facts: 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33 all show a failing check. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown.
- Commits at 02:42 and 03:47 show work landed on main. The facts do not name the authors.
- Last logs: MUNGURA and TEHUTI 21:46 on 7 Dec. The lead's last card was 21:45 on 7 Dec. No log after that in the material.

## Money spent on services

Total: $36.5517 over 13,548 calls (facts). No change.
- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov.
- Inworld: 458 ok, 1 failed, $3.9231. Last ok 26 Nov.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. The voice pot balance of $82.64 is one agent's reading of a file, not a fact.

## Broken, blocked or open

- Security: fix commit b22a3661 (6 Dec, 18:34) is titled as hardening. The facts do not show it closes the lead's 17:40 findings. No review recorded.
- Checks on merged PRs 37 to 46: each shows a FAILURE check. Which check is unknown.
- Open PRs 29 to 33: failing checks.
- Taste: a 5,500-word script's hold caps (4.2 s and 16 s) conflict with King's 10 to 24 s held scenes (lead, h02).
- Literal versus non-literal cuts: the Blacksite rule is literal; no lesson supports non-literal cuts (lead).
- Plate picker: zero-score plates are not rejected; ties fall to path order; one plate held across a scene; red fallback colour on focal rings (code read).
- Style conflicts across docs: sentence-length limit 13.8 words in one rule text, 18.0 in code. Reading level "Grade-6" in one file, "10-year-old" in another. Label floors 22, 24 and 28 px. Version 0.9.7 versus 0.8.
- Font rule: agent rules ban Boska and Ronzino and lock Switzer; identity files use them.
- Background rule: the direct-director doc bans cream; a world file needs it.
- DeepSeek status: one source says retired, another says it is the default. Not checked live.
- Powers routing for Atticus King, Three Pillars and Science Guy: not in the files read.
- Map spec: not rendered. Juju Bench: six files designed, not started.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Google Voice: not reachable from the voice pipeline. Expiry fallback needs a decision.
- Film-to-JSON and blueprint chart: not rendered.

## Waiting on Ambi

1. Watch the R-N3 90-second 480p test once and name the worst thing in it.
2. Decide the lead's proposal (6 Dec, 21:47): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. No answer.
3. Say which server runs the app: Python juju-lite or Rust juju-serve. Asked 6 Dec. No answer.
4. Approve or deny the security fixes before the v1.0.0 tag. No review recorded.
5. Decide the four architecture points: the taken-title name shown to the other person, the away-from-home link, and Supervisor chat per channel or per person.
6. Choose label names: Channel, Rule and Skill, or the current names. Not decided.
7. Decide whether the guide tour, Guide & Tips switch and sign-in lockout go into a release.
8. Decide which font rule wins, and whether pure black or cream worlds apply.
9. Decide the Google Voice expiry fallback.
10. Agent spend: called "useless" (21:42, 6 Dec). No spending rule set since.
11. Give the go-ahead for the map spec's one 10-second 360p render, and for the Juju Bench build. No answer.
12. Name the S-tier reference mapping for Atticus King, Three Pillars and Science Guy, or say where it lives. The cards found none.
13. Decide the hold-cap conflict before a 480p test of the 5,500-word script.
14. Decide literal versus non-literal cuts for Blacksite-style scenes.
15. Confirm the merges of v1.0.1 to v1.0.6, given failing checks on PRs 37 to 46, if he wants them.











































# Sheet of 02:30 EAT, Tue 08 Dec 2026

## Changed since the last sheet

- Time of this sheet: 02:30 EAT, Tue 08 Dec 2026 (facts). Last sheet 00:30 EAT, Tue 08 Dec.
- Main head is now bd5ca11f (merge of Juju Lite v1.0.5, 02:12 EAT). Before it: 02be2ccc (feat, v1.0.5, 02:12), 4d9c9f76 (merge of PR 46, v1.0.4, 00:39), 90327175 (feat, v1.0.4, 00:39).
- PR 46 (v1.0.4) merged 21:39 UTC on 7 Dec (facts). Checks: FAILURE, SKIPPED, SUCCESS. The facts do not say which check failed.
- v1.0.5 (02be2ccc, merged): scoped 9-department skills, lexicon, Parakeet QC, REA fork, map-collage and UI overhaul. Nothing in the facts or messages shows a test or a render of it.
- Merged pull requests: 32 (was 31). Open: 5 (PRs 29 to 33). Closed: 9. Unchanged.
- Rust: 69,413 lines in 17 crates. Unchanged.
- Finish check: 1 of 23 clauses true (unchanged). Not done.
- Mac load (1, 5, 15 min): 2, 3, 3 (was 3, 4, 4).
- Agent transcripts written in the last 10 minutes: 0 (facts). The live agent page did not answer, so running agents are unknown.
- Paid ledger, skills (60), rooms (25), decisions (35), APK files (1) unchanged. Ledger: $36.5517 over 13,548 calls. No new paid calls.
- Ambi's words of 6 Dec still stand: the one-minute depiction "is very weak" (08:03); "too much shit on the screen at once" and sound effects "a mess" (08:44); agent spend "useless" (21:42).
- Plate picker and red circle (TEHUTI, 21:46 on 6 Dec): the single-plate cause is still inferred, pending one plate_ledger query. Not run.
- Lead's 17:40 to 17:57 security findings: fix commit b22a3661 (18:34) is titled "v1.0.0 security hardening". The facts do not show that it closes them. Not verified.

## What worked and what failed

**Worked (judged by the one who ran it; no second reader)**
- v1.0.0 to v1.0.4 merged to main (PRs 42 to 46); v1.0.5 is on main as bd5ca11f. Checks not all green; see Broken.
- UX sift (MUNGURA and TEHUTI, 18:36, 7 Dec): six of eight causes read in code. The lead says four of them landed by 20:12. Not reproduced live.
- Architecture blueprint (TEHUTI, 18:49, 7 Dec): read-only.
- Google Voice red-team (MUNGURA, 20:09, corrected 20:12): spec only.
- Taste research cards (read-only, 21:43 to 21:45, 7 Dec): Kreelux is the only recent live source; the free script-vs-heard line-order check found 120 of 120 swapped strips (lead's measure). The three-seat taste vote is close to a coin flip (lead's measure); it cannot see a robotic but clean voice.
- Powers routing map: 5 families, 18 identities. Atticus King, Three Pillars and Science Guy appear in none of the sources.
- Juju Lite v1.0.4 (PR 46) adds a HyperFrames motion engine and a live Google voice test with 3.7 minutes of proof. Measured by the lead's claim only; no second reader.

**Failed or weak**
- Videos: the 1080p render, voice mode and mic upload routes returned 404 on the live server (seen before PR 36). Not re-tested.
- RedSeal ideation chat: FAIL (09:27, 7 Dec). Seals route 404. Not re-tested.
- Hades skin resets to default after sign-in (09:29). Not re-tested.
- Mobile at 430 px: Computer and Settings hidden in the bottom bar (09:27). Not re-tested.
- Render profile revert: worker says confirmed; TEHUTI says not confirmed. Not settled.
- Chat: `/bro` double post (cause read in code, 18:36). Not reproduced.
- Chat: literal `**…**` shows raw when bold text holds italics (state.js:1260, reproduced in node, 20:09).
- Agent chats share one thread across channels (cause read, 18:49). Not fixed in the facts.
- Lead's own taste-vote measure: close to a coin flip; both held-out proofs failed their own keys (21:43, 7 Dec).

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan, 60 s, 0.008751 US. Newest HOLD: ottoman12f, 25 Nov 11:25.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document).
- A 32.5-minute film at 720p: about 50 minutes (lead). Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- R-N3 90-second 480p test: lead says it "looks clean" (21:32, 6 Dec). No second check.
- Regression (TEHUTI, 12:37, 6 Dec): scores rise then fall. Root cause not confirmed. No pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30, 6 Dec. Not confirmed in any render.
- Research document: 13 candidate changes, none decided.
- Wave 5 (PR 40), v1.0.2 VidRush recipe compiler (PR 44), v1.0.3 taste director and semantic plates (PR 45), v1.0.4 HyperFrames engine (PR 46), v1.0.5 skills and QC (main): none tested or rendered in any message.
- Videos pipeline for 4 a day at 1080p: blueprint only (TEHUTI, 20:12); session interrupted before final check.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1 to v1.0.5.
- 25 rooms drawn (facts).
- Web suite: no run recorded since 5 Dec.
- Approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. Compiled prompt box fixed at 358 px over about 4,000 px of text.
- Roundtable button icon-only at 390 px.
- Guide spec (MUNGURA, 17:46): six-stop tour, ten tips, Guide & Tips switch. Not built.
- Sign-in lockout: not built. Nothing limits wrong-password tries (lead, 17:40; TEHUTI, 17:44). Not confirmed as fixed by b22a3661.
- Blueprint (TEHUTI, 18:49): scope checks, schema change, thread resolver, seed fix, isolation test. Not built.
- Ideas: titles claimed by a channel stay in the Available list (read, 20:09).
- Calendar anchors to the oldest video (read, 20:09).

## Mac app and APK

- Facts: 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 10:49 UTC, 7 Dec) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33: all show a failing check; PR 29 mixed. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents unknown. Facts show 0 transcripts written in the last 10 minutes.
- Last logs: MUNGURA and TEHUTI 21:46 (6 Dec; routing map, Riley and Bradley cards, plate autopsy, J-Stack card). No log after 21:46 on 6 Dec in the material.

## Money spent on services

No change since the last sheet. Total $36.5517 over 13,548 calls (facts).

- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov.
- Inworld: 458 ok, 1 failed, $3.9231. Last ok 26 Nov.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger. The voice pot balance of $82.64 is the agent's reading of a file, not a facts-level figure.

## Broken, blocked or open

- Security: the lead's 17:40 to 17:57 findings (browser drives studio; `/media/` serves private files; default passwords; no login lockout; 154 old sessions). Fix commit b22a3661 exists; closure not verified.
- Checks on merged PRs 37 to 46: each shows a FAILURE check. Which check: unknown.
- Open PRs 29 to 33: failing checks.
- Videos: 1080p render, voice mode and mic upload 404. Not re-tested.
- RedSeal: seals route 404; chat fails on thumbnails and titles.
- Hades skin resets on sign-in.
- Mobile bottom bar at 430 px: Computer and Settings not reached.
- Render profile revert: worker and TEHUTI disagree.
- Chat `/bro` double post and doubled Scriptwriter reply: cause read; not reproduced.
- Mark-posted undo still missing (20:09).
- Google Voice: not reachable from the voice pipeline. Expiry fallback (vault inworld versus pot silent captions) needs a decision.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Regression: root cause not confirmed.
- Map spec: not rendered.
- Juju Bench: six files designed. Not started.
- Blueprint items not built: guide tour, Guide & Tips switch, sign-in lockout, per-channel threads, seal reservations, Google Voice wiring.
- Key storage: keys go to the Mac Keychain; the fallback file is scrambled, not encrypted. Copy line marked BLOCKED.
- Font conflict: AGENTS.md bans Boska and Ronzino and locks Switzer; identity files use them. Ambi must decide.
- Background conflict: direct.md bans cream; sfe-king.json needs it. Open.
- Sentence-length limit: 13.8 words in T-017 rule text, 18.0 in code. Reading level: "Grade-6" in AMBI-EAR.md, "10-year-old" in taste.py. Open.
- Label-size floors (22, 24, 28 px) and version strings (0.9.7 vs 0.8) conflict across docs. Open.
- Powers routing for Atticus King, Three Pillars and Science Guy: not in any source.
- Plate picker: zero-score plates not rejected; ties fall to path order; single-plate cause still inferred.
- Film-to-JSON and blueprint Mermaid chart: not rendered.

## Waiting on Ambi

1. How he is. The lead asked at 21:32 on 6 Dec. No answer. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. Asked 02:49 on 6 Dec. No answer.
3. Approve or deny the security fixes before v1.0.0 tag. The fix commit landed at 18:34; no review recorded.
4. Four decisions in the architecture blueprint: taken-title name shown to the other person; away-from-home link; Supervisor chat per channel or per person. Defaults exist; no answer recorded.
5. Choose label names: Channel, Rule and Skill, or the current "Vessels / Wards" and "channels / Rules". Not decided.
6. Decide whether the 6-card tour, Guide & Tips switch and sign-in lockout go into v1.0.0. None recorded.
7. Watch the 90-second R-N3 480p test once and name the worst thing in it.
8. Decide the lead's proposal (21:47, 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. None recorded.
9. Agent spend: called useless (21:42, 6 Dec). No rule set since.
10. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
11. Go-ahead for the Juju Bench build. None recorded.
12. Decide the Google Voice expiry fallback (vault inworld or pot silent captions). None recorded.
13. Font rule: which wins, AGENTS.md (Switzer only) or the identity files.
14. Background rule: pure black (direct.md) or the cream worlds (sfe-king.json).
15. Confirm the v1.0.1 to v1.0.5 merges (PRs 43 to 46 and main bd5ca11f), with failing checks on PRs 37 to 46, if he wants them.












































# Sheet of 00:30 EAT, Tue 08 Dec 2026

## Changed since the last sheet

- Time of this sheet: 00:30 EAT, Tue 08 Dec 2026 (facts). Last sheet 22:29 EAT, Mon 07 Dec.
- Main head is now 0cc37493 (merge of PR 45, v1.0.3, 23:33 EAT). Before it: e73b0ca5 (feat, v1.0.3, 23:32), f59001d9 (merge of PR 44, v1.0.2, 21:19).
- PR 45 merged 20:33 UTC (facts). Checks: FAILURE, SKIPPED, SUCCESS. The facts do not say which check failed.
- Merged pull requests: 31 (was 30). Open: 5 (PRs 29 to 33). Closed: 9. Unchanged.
- Rust: 69,413 lines in 17 crates. Unchanged.
- Finish check: 1 of 23 clauses true (unchanged). Not done.
- Mac load (1, 5, 15 min): 3, 4, 4 (was 2, 3, 4).
- Agent transcripts written in the last 10 minutes: 0 (facts). The live agent page did not answer, so running agents are unknown.
- Paid ledger, skills (60), rooms (25), decisions (35), APK files (1) unchanged. Ledger: $36.5517 over 13,548 calls. No new paid calls.
- v1.0.3 (PR 45, merged): the lead's commit message lists a taste director, semantic plates, steady chapter voice, dual meters and YouTube-to-REAV. Nothing in the facts or messages shows a test or a render of it.
- Lead's 17:40 to 17:57 security findings: the lead lists them as fix-before-v1.0.0. Commit b22a3661 (18:34) is titled "v1.0.0 security hardening". The facts do not show that it closes them. Not verified.
- Plate picker and red circle (TEHUTI, 21:46): one Vajra bell scene drew random plates and a red ring. Causes read in code. The single-plate cause is still inferred, pending one query. The v1.0.3 commit lists "semantic plates" as a fix; not tested.
- Ambi's words of 6 Dec still stand: the one-minute depiction "is very weak" (08:03); "too much shit on the screen at once" and sound effects "a mess" (08:44); agent spend "useless" (21:42).
- Worker card series (21:44 to 21:45, read-only, no product code touched): five research cards on taste sources, JSON recipes, seat prompts, plate picking and links. Summaries under "What worked".

## What worked and what failed

**Worked (judged by the one who ran it; no second reader)**
- v1.0.0, v1.0.1, v1.0.2 and v1.0.3 merged to main (PRs 42, 43, 44, 45). Checks not all green; see Broken.
- Beginner copy pack (TEHUTI, 17:45): 45 cards written and word-checked. Wiring not reported.
- Guide UX spec (MUNGURA, 17:46): written. Not built or run.
- Name and security blueprint (MUNGURA, 17:57): about 40 renames, 8 security steps. Read from tests only; nothing run.
- UX sift (MUNGURA and TEHUTI, 18:36): six of eight causes read in code. Not reproduced live.
- Architecture blueprint (TEHUTI, 18:49): read-only.
- Google Voice red-team (MUNGURA, 20:09, corrected 20:12): spec only.
- Taste research cards (worker, 21:44 to 21:45, read-only):
  - Video JSON recipe: a validator should enforce schema, template blocklist and visual_mix summing to 100. Inferred from docs, not from a captured response.
  - J-Stack seat prompts: prefix sizes measured by calling `kit()`. A background-colour conflict found (direct.md bans cream; sfe-king.json needs it).
  - Science grammar and King gates: numbers recorded; Sciencephile, Veritasium and Lemmino not mined.
  - Plate picking: zero-score plates not rejected; ties fall to path order.
  - Powers routing map: 5 families, 18 identities. S-tier references (Atticus King, Three Pillars, Science Guy) appear in none of the sources.
  - Links search: Kreelux is the only recent live source. Riley Brown, Bradley and Cavill mostly dead ends.
- Mac load fell from 4 to 3 in the last minute reading (facts: 3, 4, 4 now).

**Failed or weak**
- Videos: the 1080p render, voice mode and mic upload routes returned 404 on the live server (seen before PR 36). Not re-tested.
- RedSeal ideation chat: FAIL (09:27). Seals route 404. Not re-tested.
- Hades skin resets to default after sign-in (09:29). Not re-tested.
- Mobile at 430 px: Computer and Settings hidden in the bottom bar (09:27). Not re-tested.
- Settings: seals route 404; Anthropic row repeats text; Codex CLI row shows no status (09:28).
- Render profile revert: worker says confirmed; TEHUTI says not confirmed (09:28). Not settled.
- New Video, Brew from Seal: zero seal rows (MUNGURA, 12:35). Not re-run.
- Chat: `/bro` double post (cause read in code, 18:36). Not reproduced.
- Chat: literal `**…**` shows raw when bold text holds italics (state.js:1260, reproduced in node, 20:09).
- Videos list: Approve button cut off (cause read, 18:36). Not reproduced live.
- Agent chats share one thread across channels (cause read, 18:49). Not fixed in the facts.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan, 60 s, 0.008751 US. Newest HOLD: ottoman12f, 25 Nov 11:25.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document).
- A 32.5-minute film at 720p: about 50 minutes (lead). Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- R-N3 90-second 480p test: lead says it "looks clean" (21:32, 6 Dec). No second check.
- Regression (TEHUTI, 12:37, 6 Dec): scores rise then fall. Root cause not confirmed. No pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30, 6 Dec. Not confirmed in any render.
- Map spec (worker, 19:27, 6 Dec): judged, not rendered.
- Research document: 13 candidate changes, none decided.
- Wave 5 (PR 40) adds a parametric 8-archetype engine. Not tested or rendered in any message.
- v1.0.2 adds a VidRush recipe compiler (PR 44). Not tested or rendered in any message.
- v1.0.3 (PR 45) adds a taste director, semantic plates and a steady chapter voice. Not tested or rendered in any message.
- Videos pipeline for 4 a day at 1080p: blueprint only (TEHUTI, 20:12); session interrupted before final check.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1, v1.0.2 or v1.0.3.
- 25 rooms drawn (facts).
- Web suite: no run recorded since 5 Dec.
- Approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. Compiled prompt box fixed at 358 px over about 4,000 px of text.
- Roundtable button icon-only at 390 px.
- Guide spec (MUNGURA, 17:46): six-stop tour, ten tips, Guide & Tips switch. Not built. Requires `sw.js` cache bump to v3.
- Sign-in lockout: not built. Nothing limits wrong-password tries (lead, 17:40; TEHUTI, 17:44). Not confirmed as fixed by b22a3661.
- Blueprint (TEHUTI, 18:49): scope checks, schema change, thread resolver, seed fix, isolation test. Not built.
- Ideas: titles claimed by a channel stay in the Available list (read, 20:09).
- Calendar anchors to the oldest video (read, 20:09).

## Mac app and APK

- Facts: 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 10:49 UTC) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33: all show a failing check; PR 29 mixed. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents unknown. Facts show 0 transcripts written in the last 10 minutes.
- Last logs: MUNGURA 21:46 (routing map and Riley, Bradley and Cavill cards); TEHUTI 21:46 (plate autopsy and J-Stack card); worker 21:45 (five taste cards).
- TEHUTI v1.0.2 video audit: interrupted 20:12, final state unconfirmed.

## Money spent on services

No change since the last sheet. Total $36.5517 over 13,548 calls (facts).

- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov.
- Inworld: 458 ok, 1 failed, $3.9231. Last ok 26 Nov.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger. The voice pot balance of $82.64 is the agent's reading of a file, not a facts-level figure.

## Broken, blocked or open

- Security: the lead's 17:40 to 17:57 findings (browser drives studio; `/media/` serves private files; default passwords; no login lockout; 154 old sessions). Fix commit b22a3661 exists; closure not verified.
- Checks on merged PRs 37 to 45: each shows a FAILURE check. Which check: unknown.
- Open PRs 29 to 33: failing checks.
- Videos: 1080p render, voice mode and mic upload 404. Not re-tested.
- RedSeal: seals route 404; chat fails on thumbnails and titles.
- New Video, Brew from Seal: zero seal rows (not re-run).
- Hades skin resets on sign-in.
- Mobile bottom bar at 430 px: Computer and Settings not reached.
- Render profile revert: worker and TEHUTI disagree.
- Roundtable button icon-only at 390 px.
- Chat `/bro` double post and doubled Scriptwriter reply: cause read; not reproduced.
- Mark-posted undo still missing (20:09).
- Google Voice: not reachable from the voice pipeline. Expiry fallback (vault inworld versus pot silent captions) needs a decision.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Regression: root cause not confirmed.
- Sound effects: 26 cues placed; code caps at 4.
- Map spec: not rendered.
- Juju Bench: six files designed. Not started.
- Blueprint items not built: guide tour, Guide & Tips switch, sign-in lockout, per-channel threads, seal reservations, Google Voice wiring.
- Key storage: keys go to the Mac Keychain; the fallback file is scrambled, not encrypted. Copy line marked BLOCKED.
- Font conflict: AGENTS.md bans Boska and Ronzino and locks Switzer; identity files use them. Ambi must decide.
- Background conflict: direct.md bans cream; sfe-king.json needs it. Open.
- Label-size floors (22, 24, 28 px) and version strings (0.9.7 vs 0.8) conflict across docs. Open.
- Powers routing for Atticus King, Three Pillars and Science Guy: not in any source.

## Waiting on Ambi

1. How he is. The lead asked at 21:32 on 6 Dec. No answer. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. Asked 02:49 on 6 Dec. No answer.
3. Approve or deny the security fixes before v1.0.0 tag. The fix commit landed at 18:34; no review recorded.
4. Four decisions in the architecture blueprint: taken-title name shown to the other person; away-from-home link; Supervisor chat per channel or per person. Defaults exist; no answer recorded.
5. Choose label names: Channel, Rule and Skill, or the current "Vessels / Wards" and "channels / Rules". Not decided.
6. Decide whether the 6-card tour, Guide & Tips switch and sign-in lockout go into v1.0.0. None recorded.
7. Watch the 90-second R-N3 480p test once and name the worst thing in it.
8. Decide the lead's proposal (21:47, 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. None recorded.
9. Agent spend: called useless (21:42, 6 Dec). No rule set since.
10. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
11. Go-ahead for the Juju Bench build. None recorded.
12. Decide the Google Voice expiry fallback (vault inworld or pot silent captions). None recorded.
13. Font rule: which wins, AGENTS.md (Switzer only) or the identity files. Needed before a cheap model picks fonts.
14. Background rule: pure black (direct.md) or the cream worlds (sfe-king.json).
15. Confirm the v1.0.1, v1.0.2 and v1.0.3 merges (PRs 43, 44, 45), with failing checks on PRs 37 to 45, if he wants them.













































# Sheet of 22:29 EAT, Mon 07 Dec 2026

## Changed since the last sheet

- Time of this sheet: 22:29 EAT, Mon 07 Dec 2026 (facts). Last sheet 20:28 EAT, 7 Dec.
- Main head is f59001d9 (21:19, merge of PR 44, v1.0.2). Before it: aa69a4cd (feat, v1.0.2, 21:19), 83da3e9e (merge of PR 43, v1.0.1, 19:51), 82ceda6e (feat, v1.0.1, 19:50).
- PR 44 merged 18:19 UTC (facts). Checks: FAILURE, SKIPPED, SUCCESS. The facts do not say which check failed.
- Merged pull requests: 30 (was 29). Open: 5 (PRs 29 to 33). Closed: 9. Unchanged.
- Rust: 69,413 lines in 17 crates (was 68,780).
- Finish check: 1 of 23 clauses true (unchanged). Not done.
- Mac load (1, 5, 15 min): 2, 3, 4 (was 5, 5, 5).
- Agent transcripts written in the last 10 minutes: 0 (facts). The live agent page did not answer, so running agents are unknown.
- Paid ledger, skills (60), rooms (25), decisions (35), APK files (1) unchanged. Ledger: $36.5517 over 13,548 calls. No new paid calls.
- Lead's 17:40 to 17:57 security findings: the lead lists them as fix-before-v1.0.0. Commit b22a3661 (18:34) is titled "v1.0.0 security hardening". The facts do not show that it closes them. Not verified.
- Worker 18:36 UX sift (8 bugs): six causes confirmed in code by the worker; two inferred. Not reproduced live. The worker's 20:11 note corrected the D5 modal claim.
- TEHUTI blueprint (18:49): per-channel threads, one ownership check per route, `seal_reservations` table. Written, not built. The Mermaid chart was not rendered.
- MUNGURA Google Voice red-team (20:09, corrected 20:12): the Google Voice channel setting exists and nothing uses it. Voice pot balance $82.64 per the agent's read of a file (not a facts-level figure). Spec only.
- TEHUTI v1.0.2 video audit (20:12): session interrupted by Ambi during final edits. Final state not confirmed.
- Worker card series (21:44 to 21:45, read-only, no product code touched): five research cards on taste sources, JSON recipes, seat prompts, plate picking, and links. Summaries under "What worked".
- Ambi's words of 6 Dec still stand: the one-minute depiction "is very weak" (08:03); "too much shit on the screen at once" and sound effects "a mess" (08:44); agent spend "useless" (21:42).

## What worked and what failed

**Worked (judged by the one who ran it; no second reader)**
- v1.0.0, v1.0.1 and v1.0.2 merged to main (PRs 42, 43, 44). Checks not all green; see Broken.
- Beginner copy pack (TEHUTI, 17:45): 45 cards written and word-checked. Wiring not reported.
- Guide UX spec (MUNGURA, 17:46): written. Not built or run.
- Name and security blueprint (MUNGURA, 17:57): about 40 renames, 8 security steps. Read from tests only; nothing run.
- UX sift (MUNGURA 18:36, TEHUTI 18:36): six of eight causes read in code. Not reproduced live.
- Architecture blueprint (TEHUTI, 18:49): read-only.
- Google Voice red-team (MUNGURA, 20:09, corrected 20:12): spec only.
- Taste research cards (worker, 21:44 to 21:45, read-only):
  - Video JSON recipe: a validator should enforce schema, template blocklist and visual_mix summing to 100. Inferred from docs, not from a captured response.
  - J-Stack seat prompts: prefix sizes measured by calling `kit()`. A background-colour conflict found (direct.md bans cream; sfe-king.json needs it).
  - Science grammar and King gates: numbers recorded; Sciencephile, Veritasium and Lemmino not mined.
  - Plate picking: zero-score plates not rejected; ties fall to path order. Vajra bell cause still inferred.
  - Powers routing map: 5 families, 18 identities. S-tier references (Atticus King, Three Pillars, Science Guy) appear in none of the sources.
  - Links search: Kreelux is the only recent live source. Riley Brown, Bradley and Cavill mostly dead ends.
- Mac load fell from 5 to 2 over the period (facts).

**Failed or weak**
- Videos: the 1080p render, voice mode and mic upload routes returned 404 on the live server (seen before PR 36). Not re-tested.
- RedSeal ideation chat: FAIL (09:27). Seals route 404. Not re-tested.
- Hades skin resets to default after sign-in (09:29). Not re-tested.
- Mobile at 430 px: Computer and Settings hidden in the bottom bar (09:27). Not re-tested.
- Settings: seals route 404; Anthropic row repeats text; Codex CLI row shows no status (09:28).
- Render profile revert: worker says confirmed; TEHUTI says not confirmed (09:28). Not settled.
- New Video, Brew from Seal: zero seal rows (MUNGURA, 12:35). Not re-run.
- Chat: `/bro` double post (cause read in code, 18:36). Not reproduced.
- Chat: literal `**…**` shows raw when bold text holds italics (state.js:1260, reproduced in node, 20:09).
- Videos list: Approve button cut off (cause read, 18:36). Not reproduced live.
- Agent chats share one thread across channels (cause read, 18:49). Not fixed.
- Voice: the Google Voice channel setting is never used (read, 20:09).
- Plate picker and red circle (TEHUTI, 21:46): one Vajra bell scene drew random plates and a red ring. Causes read in code; the single-plate cause is inferred, pending one query.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan, 60 s, 0.008751 US. Newest HOLD: ottoman12f, 25 Nov 11:25.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document).
- A 32.5-minute film at 720p: about 50 minutes (lead). Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- R-N3 90-second 480p test: lead says it "looks clean" (21:32, 6 Dec). No second check.
- Regression (TEHUTI, 12:37, 6 Dec): scores rise then fall. Root cause not confirmed. No pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30, 6 Dec. Not confirmed in any render.
- Map spec (worker, 19:27, 6 Dec): judged, not rendered.
- Research document: 13 candidate changes, none decided.
- Wave 5 (PR 40) adds a parametric 8-archetype engine. Not tested or rendered in any message.
- v1.0.2 adds a VidRush recipe compiler (PR 44). Not tested or rendered in any message.
- Videos pipeline for 4 a day at 1080p: blueprint only (TEHUTI, 20:12); session interrupted before final check.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1 or v1.0.2.
- 25 rooms drawn (facts).
- Web suite: no run recorded since 5 Dec.
- Approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. Compiled prompt box fixed at 358 px over about 4,000 px of text.
- Roundtable button icon-only at 390 px.
- Guide spec (MUNGURA, 17:46): six-stop tour, ten tips, Guide & Tips switch. Not built. Requires `sw.js` cache bump to v3.
- Sign-in lockout: not built. Nothing limits wrong-password tries (lead, 17:40; TEHUTI, 17:44). Not confirmed as fixed by b22a3661.
- Blueprint (TEHUTI, 18:49): `scope.py`, schema change, thread resolver, seed fix, `test_isolation_v101.py`. Not built.
- Ideas: titles claimed by a channel stay in the Available list (read, 20:09).
- Calendar anchors to the oldest video (read, 20:09).

## Mac app and APK

- Facts: 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 13:49) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33: all show a failing check; PR 29 mixed. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents unknown. Facts show 0 transcripts written in the last 10 minutes.
- Last logs: MUNGURA 21:46 (routing map and Riley/Bradley/Cavill cards); TEHUTI 21:46 (plate autopsy and J-Stack card); worker 21:45 (five taste cards).
- TEHUTI v1.0.2 video audit: interrupted 20:12, final state unconfirmed.

## Money spent on services

No change since the last sheet. Total $36.5517 over 13,548 calls (facts).

- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov.
- Inworld: 458 ok, 1 failed, $3.9231. Last ok 26 Nov.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger. The voice pot balance of $82.64 is the agent's reading of a file, not a facts-level figure.

## Broken, blocked or open

- Security: the lead's 17:40 to 17:57 findings (browser drives studio; `/media/` serves private files; default passwords; no login lockout; 154 old sessions). Fix commit b22a3661 exists; closure not verified.
- Checks on merged PRs 37 to 44: each shows a FAILURE check. Which check: unknown.
- Open PRs 29 to 33: failing checks.
- Videos: 1080p render, voice mode and mic upload 404. Not re-tested.
- RedSeal: seals route 404; chat fails on thumbnails and titles.
- New Video, Brew from Seal: zero seal rows (not re-run).
- Hades skin resets on sign-in.
- Mobile bottom bar at 430 px: Computer and Settings not reached.
- Render profile revert: worker and TEHUTI disagree.
- Roundtable button icon-only at 390 px.
- Chat `/bro` double post and doubled Scriptwriter reply: cause read; not reproduced.
- Mark-posted undo still missing (20:09).
- Google Voice: not reachable from the voice pipeline. Expiry fallback (vault inworld versus pot silent captions) needs a decision.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Regression: root cause not confirmed.
- Sound effects: 26 cues placed; code caps at 4.
- Map spec: not rendered.
- Juju Bench: six files designed. Not started.
- Blueprint items not built: guide tour, Guide & Tips switch, sign-in lockout, per-channel threads, `seal_reservations`, `getNextAction` helper, Google Voice wiring.
- Mermaid chart in the architecture blueprint not rendered.
- Key storage: keys go to the Mac Keychain; the fallback file is scrambled, not encrypted. Copy line marked BLOCKED.
- Font conflict: AGENTS.md bans Boska and Ronzino and locks Switzer; identity files use them. Ambi must decide.
- Background conflict: direct.md bans cream; sfe-king.json needs it. Open.
- Label-size floors (22, 24, 28 px) and version strings (0.9.7 vs 0.8) conflict across docs. Open.
- Powers routing for Atticus King, Three Pillars and Science Guy: not in any source.

## Waiting on Ambi

1. How he is. The lead asked at 21:32 on 6 Dec. No answer. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. Asked 02:49 on 6 Dec. No answer.
3. Approve or deny the security fixes before v1.0.0 tag. The fix commit landed at 18:34; no review recorded.
4. Four decisions in the architecture blueprint: taken-title name shown to the other person; away-from-home link; Supervisor chat per channel or per person. Defaults exist; no answer recorded.
5. Choose label names: Channel, Rule and Skill or the current "Vessels / Wards" and "channels / Rules". Not decided.
6. Decide whether the 6-card tour, Guide & Tips switch and sign-in lockout go into v1.0.0. None recorded.
7. Watch the 90-second R-N3 480p test once and name the worst thing in it.
8. Decide the lead's proposal (21:47, 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. None recorded.
9. Agent spend: called useless (21:42, 6 Dec). No rule set since.
10. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
11. Go-ahead for the Juju Bench build. None recorded.
12. Decide the Google Voice expiry fallback (vault inworld or pot silent captions). None recorded.
13. Font rule: which wins, AGENTS.md (Switzer only) or the identity files. Needed before a cheap model picks fonts.
14. Background rule: pure black (direct.md) or the cream worlds (sfe-king.json).
15. Confirm the v1.0.1 and v1.0.2 merges (PRs 43, 44) with failing checks on PRs 37 to 44, if he wants them.














































# Sheet of 20:28 EAT, Mon 07 Dec 2026

## Changed since the last sheet

- Now 08:15 EAT, Wed 25 Nov 2026 is NOT the time of this sheet. This sheet is at 20:28 EAT, Mon 07 Dec 2026 (facts), last sheet 18:27 EAT, 7 Dec.
- Main head is 83da3e9e (19:51, merge of PR 43, v1.0.1). Before it: 82ceda6e (feat, v1.0.1), b22a3661 and 04488ef0 (v1.0.0, merged 18:34 and 18:35).
- PR 43 merged 16:51 (facts). Its checks: CANCELLED, FAILURE, SKIPPED, SUCCESS. The facts do not say which check failed. Commit time (19:50) and merge time (16:51 UTC) are in different clocks; the facts give no reconciliation.
- Merged pull requests: 29 (was 27). Open: 5 (PRs 29 to 33). Closed: 9.
- PRs 42 and 43 merged since the last sheet. PR 42 checks: FAILURE, SKIPPED, SUCCESS. PR 42 merged 15:35 UTC.
- Rust: 68,780 lines in 17 crates (unchanged).
- Finish check: 1 of 23 clauses true (unchanged). Not done.
- Mac load (1, 5, 15 min): 5, 5, 5 (was 3, 3, 3).
- Paid ledger, skills (60), rooms (25), decisions (35), APK files (1) unchanged. Ledger: $36.5517 over 13,548 calls.
- Agent transcripts written in the last 10 minutes: 0 (facts). The live agent page did not answer, so running agents are unknown.
- Lead's 17:40 to 17:57 security audit (live server): any browser page on the Mac can drive the studio; `/media/` serves private files; default passwords active; no login lockout; 154 old sessions. The lead says fix before v1.0.0. A commit titled "v1.0.0 security hardening" (b22a3661, 18:34) exists. The facts do not show whether it closes these holes. Not verified.
- Worker 18:36 UX sift (8 bugs). Six causes confirmed in code by the worker; two inferred (doubled Scriptwriter reply, channel bleed on LOT). Reproduction not reported. The worker's 20:11 note says the D5 modal claim was wrong and corrected.
- Architecture blueprint (TEHUTI, 18:49): per-channel threads, one ownership check per route, `seal_reservations` table. Written, not built. The Mermaid chart was not rendered.
- Google Voice red-team (MUNGURA, 20:09, corrected 20:12): Google Voice channel setting exists, nothing uses it. Voice pot balance $82.64 per the agent (not $95). The 20:12 correction drops the modal-hotkey claim. Spec only.
- Ambi's words of 6 Dec still stand: the one-minute depiction "is very weak" (08:03); "too much shit on the screen at once" and sound effects "a mess" (08:44); agent spend "useless" (21:42).

## What worked and what failed

**Worked (judged by the one who ran it; no second reader)**
- v1.0.0 and v1.0.1 merged to main (PRs 42, 43). Checks not all green; see Broken.
- Beginner copy pack (TEHUTI, 17:45): 45 cards written and word-checked. Wiring not reported.
- Guide UX spec (MUNGURA, 17:46): written. Not built or run.
- Name and security blueprint (MUNGURA, 17:57): about 40 renames, 8 security steps. Reading of tests only; nothing run.
- UX sift (MUNGURA, 18:36): 6 of 8 causes read in code. Not reproduced live.
- Architecture blueprint (TEHUTI, 18:49): 174 lines, read-only.
- Google Voice red-team (MUNGURA, 20:09, corrected 20:12): spec only.

**Failed or weak**
- Videos: the 1080p render, voice mode and mic upload routes returned 404 on the live server (seen before PR 36). Not re-tested.
- RedSeal ideation chat: FAIL (09:27). Seals route 404. Not re-tested.
- Hades skin resets to default after sign-in (09:29). Not re-tested.
- Mobile at 430 px: Computer and Settings hidden in the bottom bar (09:27). Not re-tested.
- Settings: seals route 404; Anthropic row repeats text; Codex CLI row shows no status (09:28).
- Render profile revert: worker says confirmed; TEHUTI says not confirmed (09:28). Not settled.
- New Video, Brew from Seal: zero seal rows (MUNGURA, 12:35). Not re-run.
- Chat: `/bro` double post (cause read in code, 18:36). Not reproduced.
- Chat: literal `**…**` shows raw when bold text holds italics (state.js:1260, reproduced in node, 20:09).
- Videos list: Approve button cut off (cause read, 18:36). Not reproduced live.
- Agent chats share one thread across channels (cause read, 18:49). Not fixed.
- Voice: a Google Voice channel setting is never used (read, 20:09).

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan, 60 s, 0.008751 US. Newest HOLD: ottoman12f, 25 Nov 11:25.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document).
- A 32.5-minute film at 720p: about 50 minutes (lead). Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- R-N3 90-second 480p test: lead says it "looks clean" (21:32, 6 Dec). No second check.
- Regression (TEHUTI, 12:37, 6 Dec): scores rise then fall. Root cause not confirmed. No pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30, 6 Dec. Not confirmed in any render.
- Map spec (worker, 19:27, 6 Dec): judged, not rendered.
- Research document: 13 candidate changes, none decided.
- Wave 5 (PR 40) adds a parametric 8-archetype engine. Not tested or rendered in any message.
- Videos pipeline for 4 a day at 1080p: blueprint only (TEHUTI, 20:12); session interrupted before final check.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec). Not re-run after v1.0.1.
- 25 rooms drawn (facts).
- Web suite: no run recorded since 5 Dec.
- Approvals banner shows machinery counters at rest. TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Agent modal: Lessons and Memory summaries cut mid-word. Compiled prompt box fixed at 358 px over about 4,000 px of text.
- Roundtable button icon-only at 390 px.
- Guide spec (MUNGURA, 17:46): six-stop tour, ten tips, Guide & Tips switch. Not built. Requires `sw.js` cache bump to v3.
- Sign-in lockout: not built. Nothing limits wrong-password tries (lead, 17:40; TEHUTI, 17:44). Not confirmed as fixed by b22a3661.
- Blueprint (TEHUTI, 18:49): `scope.py`, schema change, thread resolver, seed fix, `test_isolation_v101.py`. Not built.
- Ideas: titles claimed by a channel stay in the Available list (read, 20:09).
- Calendar anchors to the oldest video (read, 20:09).

## Mac app and APK

- Facts: 1 APK file built. No record of a shipped build. No Mac app build named.
- PR 39 (merged 13:49) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33: all show a failing check; PR 29 mixed. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents unknown. Facts show 0 transcripts written in the last 10 minutes.
- MUNGURA: last log 20:12 (Google Voice dossier corrected).
- TEHUTI: last log 20:12 (video pipeline audit, interrupted by Ambi during final edits).
- Worker: last message 20:11 (corrected D5 and List chip in the dossier).
- Lead: last message 17:57 (security blueprint).

## Money spent on services

No change since the last sheet. Total $36.5517 over 13,548 calls (facts).

- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov.
- Inworld: 458 ok, 1 failed, $3.9231. Last ok 26 Nov.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger. The voice pot balance of $82.64 is the agent's reading of a file, not a facts-level figure.

## Broken, blocked or open

- Security: the lead's 17:40 to 17:57 findings (browser drives studio; `/media/` serves private files; default passwords; no login lockout; 154 old sessions). Fix commit b22a3661 exists; closure not verified.
- Checks on merged PRs 37 to 43: each shows a FAILURE check. Which check: unknown.
- Open PRs 29 to 33: failing checks.
- Videos: 1080p render, voice mode and mic upload 404. Not re-tested.
- RedSeal: seals route 404; chat fails on thumbnails and titles.
- New Video, Brew from Seal: zero seal rows (not re-run).
- Hades skin resets on sign-in.
- Mobile bottom bar at 430 px: Computer and Settings not reached.
- Render profile revert: worker and TEHUTI disagree.
- Roundtable button icon-only at 390 px.
- Chat `/bro` double post and doubled Scriptwriter reply: cause read; not reproduced.
- Mark-posted undo still missing (20:09).
- Google Voice: not reachable from the voice pipeline. Expiry fallback (vault inworld versus pot silent captions) needs a decision.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Regression: root cause not confirmed.
- Sound effects: 26 cues placed; code caps at 4.
- Map spec: not rendered.
- Juju Bench: six files designed. Not started.
- Blueprint items not built: guide tour, Guide & Tips switch, sign-in lockout, per-channel threads, `seal_reservations`, `getNextAction` helper, Google Voice wiring.
- Mermaid chart in the architecture blueprint not rendered.
- Key storage: keys go to the Mac Keychain; the fallback file is scrambled, not encrypted (`llm_bridge.py:387-417`). Copy line marked BLOCKED.

## Waiting on Ambi

1. How he is. The lead asked at 21:32 on 6 Dec. No answer. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. Asked 02:49 on 6 Dec. No answer.
3. Approve or deny the security fixes before v1.0.0 tag. The fix commit landed at 18:34; no review recorded.
4. Four decisions in the architecture blueprint: taken-title name shown to the other person; away-from-home link; Supervisor chat per channel or per person. Defaults exist; no answer recorded.
5. Choose label names: Channel, Rule and Skill or the current "Vessels / Wards" and "channels / Rules". Not decided.
6. Decide whether the 6-card tour, Guide & Tips switch and sign-in lockout go into v1.0.0. None recorded.
7. Watch the 90-second R-N3 480p test once and name the worst thing in it.
8. Decide the lead's proposal (21:47, 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. None recorded.
9. Agent spend: called useless (21:42, 6 Dec). No rule set since.
10. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
11. Go-ahead for the Juju Bench build. None recorded.
12. Decide the Google Voice expiry fallback (vault inworld or pot silent captions). None recorded.
13. Confirm the v1.0.1 merge (PR 43) with failing checks on PRs 37 to 43, if he wants them.















































# Sheet of 18:27 EAT, Mon 07 Dec 2026

## Changed since the last sheet

- Now 18:27 EAT, Mon 7 Dec 2026 (facts). Last sheet was at 16:27.
- Main head is c03560f0 (16:42): merge of PR 41, Wave 6 (Graphite stack bar, Linear 9-key speed, Grokbot voice law). Its feature commit is ecb5eef0.
- Since the last sheet, PR 41 merged. Its checks show one FAILURE, one SKIPPED, one SUCCESS. The facts do not say which check failed.
- Merged pull requests: 27 (was 26). Open: 5 (PRs 29 to 33, unchanged). Closed: 9.
- Rust: 68,780 lines in 17 crates (unchanged).
- Finish check: 1 of 23 clauses true (unchanged). Not done.
- Mac load (1, 5, 15 min): 3, 3, 3 (was 1, 2, 2).
- Paid ledger, skills (60), rooms (25), decisions (35) and APK files (1) are unchanged. Ledger: $36.5517 over 13,548 calls.
- Agent transcripts written in the last 10 minutes: 0 (facts). The live agent page did not answer, so running agents are unknown.
- Three guide and tips specs were written at 17:43 to 17:57 by MUNGURA and TEHUTI. Those are the copy pack, the guide UX spec and the name and security blueprint. Nothing was built or run (the reports say so).
- Lead's 17:40 to 17:57 security audit (reported on the live server): any browser page on the Mac can drive the studio; `/media/` serves the database, server log and spend ledger; default passwords are active; no login lockout; 154 old sessions never cleaned. The lead says these must be fixed before v1.0.0. Not yet fixed in any message.

## What worked and what failed

**Worked (judged by the one who ran it; no second reader)**
- Wave 3 verify (MUNGURA, 12:35, earlier): 32 of 33 checks pass. Local dictation returned in 1,403 ms. Superseded in part by PR 38 merge; not re-run.
- Pre-launch blueprint (MUNGURA, 15:55): most wanted features already exist in code (Cmd+K, j/k/a/r, optimistic approve, always-gated upload, 9-pip bar). Code read only; nothing run.
- Beginner copy pack (TEHUTI, 17:45): 45 cards written and checked by word counts, against real labels. Not wired.
- Guide UX spec (MUNGURA, 17:46): written, self-reviewed. Not built or run.
- Name and security blueprint (lead, 17:57): about 40 renames and 8 security steps, with a proposed 10-case test file. Reading of tests only; nothing run.

**Failed or weak**
- Videos: the 1080p render, voice mode and mic upload routes returned 404 on the live server (seen before PR 36). Not re-tested.
- RedSeal ideation chat: FAIL (09:27). No thumbnails. Seals route 404. Not re-tested.
- Hades skin resets to default after sign-in (reproduced twice, 09:29). Not re-tested.
- Mobile at 430 px: Computer and Settings hidden in the bottom bar (09:27). No tap route confirmed.
- Settings: seals route 404 on every load; Anthropic row repeats text; Codex CLI row shows no status (09:28).
- Render profile revert: the worker says confirmed; TEHUTI's log says not confirmed (09:28). Not settled.
- New Video, Brew from Seal: zero seal rows (MUNGURA, 12:35). Reported, not re-run.
- Ambi's words of 6 Dec still stand: the one-minute-three-second depiction "is very weak" (08:03); "too much shit on the screen at once" and sound effects "a mess" (08:44); agent spend "useless" (21:42).

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan, 60 s, 0.008751 US. Newest HOLD: ottoman12f, 25 Nov 11:25.
- Render speed not reconciled: 4.4 seconds per film second (lead's `juju make`) against 1.32 times real time at 720p (research document).
- A 32.5-minute film at 720p: about 50 minutes (lead). Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- R-N3 90-second 480p test: lead says it "looks clean" (21:32, 6 Dec). No second check.
- Regression (TEHUTI, 12:37, 6 Dec): scores rise then fall. Root cause not confirmed. No pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30, 6 Dec. Not confirmed in any render.
- Map spec (worker, 19:27, 6 Dec): judged, not rendered.
- Research document: 13 candidate changes, none decided.
- Wave 5 (PR 40) adds a parametric 8-archetype engine. Not tested or rendered in any message.

## Web app and rooms

- Juju Lite runs in a browser. Last QA at 1440 px and 390/430 px (6 to 7 Dec).
- 25 rooms drawn (facts).
- Web suite: no run recorded since 5 Dec.
- Approvals banner shows machinery counters at rest (Beats 100%, cache 100%, Rules 7, Bugs 0). TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Account page shows storage location and hashing method. People page shows a port and renderer cap. Two password forms on one page.
- Agent modal: Lessons and Memory summaries cut mid-word. Compiled prompt box fixed at 358 px over about 4,000 px of text.
- Roundtable button icon-only at 390 px (worker, 09:37).
- Blueprint (MUNGURA, 15:55): add one `getNextAction` helper; next-action logic duplicated across six buttons. Not built.
- Guide spec (MUNGURA, 17:46): six-stop welcome tour, ten tips, a Guide & Tips switch in Settings. Not built. Spec requires a `sw.js` cache bump to v3 before paired phones see it.
- Sign-in lockout: not built. Nothing limits wrong-password tries today (lead, 17:40; TEHUTI, 17:44).

## Mac app and APK

- Facts: 1 APK file built. No record of a shipped build. No Mac app build is named.
- PR 39 (merged 13:49) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33: PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents unknown. Facts show 0 transcripts written in the last 10 minutes.
- Lead: last message 17:57 (security blueprint written).
- Worker: last message 17:46 (guide spec written).
- TEHUTI: last message 17:45 (copy pack written).
- MUNGURA: last message 17:57 (blueprint written); its 17:46 guide spec and 17:57 audit are the last build reports.

## Money spent on services

No change since the last sheet. Total $36.5517 over 13,548 calls (facts).

- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov.
- Inworld: 458 ok, 1 failed, $3.9231. Last ok 26 Nov.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger.

## Broken, blocked or open

- Security (lead, 17:41, live server): any browser page on the Mac can drive the studio; `/media/` serves private files; default passwords still active; no login lockout; 154 old sessions. Fixes proposed in the blueprint, not applied.
- Videos: 1080p render, voice mode and mic upload 404. Not re-tested.
- RedSeal: seals route 404; chat fails on thumbnails and titles.
- New Video, Brew from Seal: zero seal rows (MUNGURA, 12:35; not re-run).
- Hades skin resets on sign-in.
- Mobile bottom bar at 430 px: Computer and Settings not reached.
- Render profile revert: worker and TEHUTI disagree.
- Roundtable button icon-only at 390 px.
- PR 41 check FAILURE; PRs 37 to 40 also show a FAILURE check. Which check: unknown.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Regression: root cause not confirmed.
- Sound effects: 26 cues placed; code caps at 4.
- Map spec: not rendered.
- Juju Bench: six files designed. Not started.
- Blueprint items not built: `getNextAction` helper, `a` key opening the confirm, Shift+K for catch-up, Shift+R for re-render, `voice_lint`, `→ Rule` button, the 6-card tour, the Guide & Tips switch, sign-in lockout.
- Key storage: keys go to the Mac Keychain; fallback file is scrambled, not encrypted (`llm_bridge.py:387-417`). Copy line marked BLOCKED.

## Waiting on Ambi

1. How he is. The lead asked at 21:32 on 6 Dec. No answer. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. Asked at 02:49 on 6 Dec. No answer.
3. Read the Juju Lite QA reports (09:27 to 09:37) and the Wave 3 verifier result, then choose which bugs to fix first. None recorded.
4. Approve the security fixes in the lead's 17:57 blueprint before v1.0.0. None recorded.
5. Choose the label names: Channel, Rule and Skill (worker's pick) or the current "Vessels / Wards" and "channels / Rules". Not decided.
6. Decide whether the 6-card tour, Guide & Tips switch and sign-in lockout go into v1.0.0. None recorded.
7. Watch the 90-second R-N3 480p test once and name the worst thing in it.
8. Decide the lead's proposal (21:47, 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. None recorded.
9. Agent spend: called useless (21:42, 6 Dec). No rule set since.
10. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
11. Go-ahead for the Juju Bench build. None recorded.
12. Confirm Wave 3 to Wave 6 merges to main (PRs 37 to 41, merged 07 Dec) are what he wants, given failing checks on each.
















































# Sheet of 16:27 EAT, Mon 07 Dec 2026

## Changed since the last sheet

- Now 16:27 EAT, Mon 7 Dec 2026 (facts). The last sheet was written at 14:26.
- Head of main is c46ad312, a merge at 15:10 of PR 40 (Wave 5, Rust v0.4.0: parametric 8-archetype engine, scene-cache patching, phone pairing). Commit a3d3b548 is the feature commit.
- Commit messages are claims, not verified. The lead, the worker and TEHUTI have not reported on PR 40.
- Merged pull requests: 26 (was 25). Open: 5 (PRs 29 to 33, unchanged). Closed: 9.
- PR 40 checks: one FAILURE, one SKIPPED, one SUCCESS. Merged at 12:10 UTC (facts). The facts do not say which check failed.
- Rust: 68,780 lines in 17 crates (was 66,045).
- Finish check: 1 of 23 clauses true (was 2 of 23). Not done.
- Mac load (1, 5, 15 min): 1, 2, 2 (was 3, 4, 4).
- Paid ledger, skill count, room count, decision count and APK count are unchanged: $36.5517 over 13,548 calls; 60 skills; 25 rooms; 35 decisions; 1 APK file.
- Agent transcripts written in the last 10 minutes: 0 (facts). The live agent page did not answer, so running agents are unknown.
- MUNGURA's 12:41 Wave 3 verify (32 of 33) and its uncommitted-changes note are superseded by PR 38 and PR 39 merging. Whether the Brew from Seal failure is fixed is not in the facts.
- Ambi's words of 6 Dec still stand (see below).

## What worked and what failed

**Worked (judged by the one who ran the check; no second reader)**
- Numbers tab: PASS with one minor issue (lead, 09:25). Throughput and Agent activity toggles match the API. Agent Utility shows All 26, Shipped 8, Skill 18. Minor: pills show zero and "Loading" until data arrives. TEHUTI logged the same verdict (09:27).
- Login and account (worker, 09:31): typed text stays in focus. Setup download works and reports no secrets.
- Agent modals (worker and TEHUTI, 09:37): run report works for Packaging Strategist, Outlier Scout and Video Editor. PASS with minor issues.
- Team chat (worker and TEHUTI, 09:37): inspector and specialist pills work at 1440 px. PASS with one minor issue at 390 px.
- Approvals (TEHUTI, 09:27): j/k movement and Request changes work. Approve path not tested.
- Composer clears on Enter in three DMs (TEHUTI, 09:28). Sending once is not confirmed.
- Wave 3 verifier (MUNGURA, 12:35): 32 of 33 checks pass. Local dictation returned a line in 1,403 ms. Reported by MUNGURA only.
- Pre-launch blueprint (MUNGURA, 15:55): most of the wanted features already exist in code (Cmd+K, j/k/a/r, optimistic approve, always-gated upload). Code read only; nothing run.

**Failed or weak**
- Videos (worker, 09:28; TEHUTI, 09:29): the 1080p render, voice mode and mic upload routes return 404 on the live server. Seen before PR 36 merged. Not re-tested since.
- RedSeal ideation chat (TEHUTI, 09:27): FAIL. No thumbnails in the reply. Table shows as raw text. A seals route returns 404. Rank 5 numbers changed between turns.
- Hades skin (worker and TEHUTI, 09:29): FAIL. The skin resets to default after sign-in. Reproduced on two logins. Not re-tested.
- Mobile at 430 px (TEHUTI, 09:27): Computer and Settings are hidden in the bottom bar. No tap route confirmed.
- Settings (worker, 09:28): pass with defects. A seals route returns 404 on every load. The Anthropic row repeats its text. The Codex CLI row shows no connection status.
- Render profile test (worker, 09:28): the worker reports the revert to 1080p confirmed. TEHUTI's log says the revert is not confirmed. Not settled.
- Wave 3 verifier (MUNGURA, 12:35): New Video, Brew from Seal shows zero seal rows. Open.
- Ambi's own words, still standing: the one-minute-three-second depiction "is very weak" (08:03, 6 Dec). "Too much shit on the screen at once" and sound effects "a mess" (08:44, 6 Dec). Agent spend "useless" (21:42, 6 Dec).

## App engine and films

- Finish check: 1 of 23 clauses true. Not done. Down from 2 of 23 at the last sheet.
- Film runs: 4 DONE, 4 FAILED, 24 HOLD (facts, unchanged). None since 25 Nov. Newest DONE: strip-japan, 60 s, 0.008751 US. Newest HOLD: ottoman12f, 25 Nov 11:25.
- Render speed is not reconciled. The lead's `juju make` figure is 4.4 seconds per film second. The research document says 1.32 times real time at 720p.
- A 32.5-minute film at 720p: about 50 minutes for the job (lead). 1080p: estimated 45 to 60 minutes. Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- R-N3 90-second 480p test: the lead says it "looks clean" (21:32, 6 Dec). No second check. 92 shots, 71 use a picture, but only 21 different pictures.
- Forget90: 6 real images in 396 shots. 61 of 141 reel-1 shots are filler.
- Regression (TEHUTI, 12:37, 6 Dec): scores rise then fall. Root cause not confirmed. No pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30, 6 Dec. Not confirmed in any render.
- Map spec (worker, 19:27, 6 Dec): 12 starting values for a black-and-white map style, 1920×1080, 24 fps. Judged, not rendered.
- Research document: 13 candidate changes, each with one keep-or-kill test. Nothing decided.
- Wave 5 (PR 40) adds a parametric 8-archetype engine and scene-cache patching. Not tested or rendered in any message.

## Web app and rooms

- Juju Lite runs in a browser, tested at 1440 px and at 390 and 430 px (earlier QA, 6 to 7 Dec).
- 25 rooms drawn (facts).
- Web suite: no run recorded since 5 Dec. Not tested on the current head.
- Approvals banner shows machinery counters at rest (Beats 100%, cache 100%, Rules 7, Bugs 0). TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Account page shows a storage location and a hashing method on screen. People page shows a port and a renderer cap. Two password forms sit on one page.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text.
- Team chat roundtable button is icon-only at 390 px (worker, 09:37).
- Blueprint (MUNGURA, 15:55): add one `getNextAction` helper in approvals.js; the next-action logic is duplicated across six buttons. Three key fixes and a `voice_lint` are proposed. Not built.

## Mac app and APK

- Facts: 1 APK file built. No record of a shipped build. No Mac app build is named.
- PR 39 (10:49 merged, 13:49 merge) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33: PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown. Facts show 0 agent transcripts written in the last 10 minutes.
- Lead: last message 09:25. Numbers verdict done.
- Worker: last message 15:55 (blueprint, per the log). Stopped its loop after the team-chat slice at 09:37 earlier.
- TEHUTI: last log 09:37. Logged its QA slices, 09:27 to 09:37.
- MUNGURA: last report 15:55, blueprint written. Its 12:41 verify report is the last build report.

## Money spent on services

No change since the last sheet. Total $36.5517 over 13,548 calls (facts, unchanged).

- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov.
- Inworld: 458 ok, 1 failed, $3.9231. Last ok 26 Nov.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger. Wave 3 local dictation (Hex, Parakeet) runs on this Mac; no cost is recorded.

## Broken, blocked or open

- Videos: 1080p render, voice mode and mic upload return 404. Seen before PR 36. Not re-tested.
- RedSeal: seals route returns 404. Chat fails on thumbnails and titles.
- New Video, Brew from Seal: zero seal rows (MUNGURA, 12:35; reported, not re-run).
- Hades skin resets on sign-in.
- Send-once in chat: not confirmed.
- Mobile bottom bar at 430 px: Computer and Settings not reached. High, to confirm.
- Render profile revert: the worker and TEHUTI disagree.
- Roundtable button is icon-only at 390 px.
- Agent Utility shows zero counts while loading.
- PR 40 check FAILURE; PRs 37, 38, 39 each have a FAILURE check. Which check: unknown.
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Regression: root cause not confirmed; no pinned baseline.
- Ken Burns: Wave 5 and Run 10 prompts ask for a 1.00 to 1.09 push on still plates. The King canon forbids this on stills.
- Sound effects: the receipt shows 26 cues placed. The code caps at 4.
- Map spec: not rendered.
- Juju Bench: six files designed. Not started.
- Research document: 15 internal rule conflicts (C1 to C19), unassigned.
- Blueprint items not built: `getNextAction` helper, the `a` key opening the confirm, Shift+K for catch-up, Shift+R for re-render, `voice_lint`, and the `→ Rule` button.

## Waiting on Ambi

1. How he is. The lead asked at 21:32 on 6 Dec. No answer. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. Asked at 02:49. No answer.
3. Read the Juju Lite QA reports from 09:27 to 09:37 and the Wave 3 verifier result, then choose which bugs to fix first. None recorded.
4. Watch the 90-second R-N3 480p test once and name the worst thing in it.
5. Decide the lead's proposal (21:47, 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. None recorded.
6. Agent spend: called useless (21:42, 6 Dec). No rule set since.
7. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
8. Go-ahead for the Juju Bench build. None recorded.
9. Confirm the Wave 3 and Wave 5 merges to main (PRs 37 to 40, merged 07 Dec) are what he wants, given failing checks on each.
10. Choose the label names: the blueprint asks Channel, Rule and Skill in labels, but the app uses "Vessels / Wards" and "channels / Rules". Pick one. Not decided.
11. Say "send it" to post the face note to jj-potion. Not sent.

















































# Sheet of 14:26 EAT, Mon 07 Dec 2026

## Changed since the last sheet

- Now 14:26 EAT, Mon 7 Dec 2026. The last sheet was written at 10:12.
- Head of main is now 7239de79, a merge at 13:49 of PR 39. Commits since the last sheet: PR 37 (08:32, Juju SEALS 0.8.1, 36 slash commands, 30m LOT engine), PR 38 (09:46, REAV Bridge, Hex/Parakeet voice dictation, Videos cockpit, 12-tab Settings), PR 39 (10:49, VidRush gallery, REAV continuity, PWA/phone renderer, native Mac/APK builders). Commit messages are claims, not verified.
- Merged pull requests: 25 (was 22). Open: 5 (PRs 29 to 33, unchanged).
- PR 39 checks: one CANCELLED, one FAILURE, one SKIPPED, one SUCCESS. PR 38 and PR 37 each show one FAILURE. The facts do not say which check failed.
- Rust: 66,045 lines in 17 crates (was 65,098).
- Mac load (1, 5, 15 min): 3, 4, 4 (was 2, 2, 4).
- Paid ledger, skill count, room count, decision count and APK count are unchanged since 10:12.
- MUNGURA, 12:41: Wave 3 app changes are uncommitted against HEAD e93ca500. Its verifier ran at 12:35: 32 of 33 checks pass. The one failure: New Video, Brew from Seal shows zero seal rows, while the API roundtrip passes. Reported by MUNGURA, not re-run here.
- Ambi's own words still standing from 6 Dec (see below).

## What worked and what failed

**Worked (judged by the one who ran the check; no second reader)**
- Numbers tab: PASS with one minor issue (lead, 09:25). Throughput and Agent activity toggles match the API. Agent Utility shows All 26, Shipped 8, Skill 18. Minor: pills show zero and "Loading" until data arrives.
- Login and account (worker, 09:31): typed text stays in focus. Setup download works and reports no secrets.
- Agent modals (worker and TEHUTI, 09:37): run report works for Packaging Strategist, Outlier Scout and Video Editor. PASS with minor issues.
- Team chat (worker and TEHUTI, 09:37): inspector and specialist pills work at 1440 px. PASS with one minor issue at 390 px.
- Approvals (TEHUTI, 09:27): j/k movement and Request changes work. Approve path not tested.
- Composer clears on Enter in three DMs (TEHUTI, 09:28). Sending once is not confirmed.
- Wave 3 verifier (MUNGURA, 12:35): 32 of 33 checks pass. Local dictation returned a line in 1,403 ms. Reported by MUNGURA only.

**Failed or weak**
- Videos (worker, 09:28; TEHUTI logged the same): the 1080p render, voice mode and mic upload routes return 404 on the live server. Seen before PR 36 merged. Not re-tested since.
- RedSeal ideation chat (TEHUTI, 09:27): FAIL. No thumbnails in the reply. Table shows as raw text. A seals route returns 404. Rank 5 numbers changed between turns.
- Hades skin (worker and TEHUTI, 09:29): FAIL. The skin resets to default after sign-in. Reproduced on two logins. Not re-tested.
- Mobile at 430 px (TEHUTI, 09:27): Computer and Settings are hidden in the bottom bar. No tap route confirmed.
- Settings (worker, 09:28): pass with defects. A seals route returns 404 on every load. The Anthropic row repeats its text. The Codex CLI row shows no connection status.
- Render profile test (worker, 09:28): the worker reports the revert to 1080p confirmed. TEHUTI's log says the revert is not confirmed. Not settled.
- Wave 3 verifier (MUNGURA, 12:35): New Video, Brew from Seal shows zero seal rows. Open.
- Ambi's own words, still standing: the one-minute-three-second depiction "is very weak" (08:03, 6 Dec). "Too much shit on the screen at once" and sound effects "a mess" (08:44, 6 Dec). Agent spend "useless" (21:42, 6 Dec).

## App engine and films

- Finish check: 2 of 23 clauses true. Not done.
- Film runs: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan, 60 s, 0.008751 US. Newest HOLD: ottoman12f, 25 Nov 11:25.
- Render speed is not reconciled. The lead's `juju make` figure is 4.4 seconds per film second. The research document says 1.32 times real time at 720p.
- A 32.5-minute film at 720p: about 50 minutes for the job (lead). 1080p: estimated 45 to 60 minutes. Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- R-N3 90-second 480p test: the lead says it "looks clean" (21:32, 6 Dec). No second check. 92 shots, 71 use a picture, but only 21 different pictures.
- Forget90: 6 real images in 396 shots. 61 of 141 reel-1 shots are filler.
- Regression (TEHUTI, 12:37, 6 Dec): scores rise then fall. Root cause not confirmed. No pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30, 6 Dec. Not confirmed in any render.
- Map spec (worker, 19:27, 6 Dec): 12 starting values for a black-and-white map style, 1920×1080, 24 fps. Judged, not rendered.
- Research document: 13 candidate changes, each with one keep-or-kill test. Nothing decided.
- Juju Lite size: 66,045 lines of Rust in 17 crates (facts). Python and JS counts from 02:49 are not updated.

## Web app and rooms

- Juju Lite runs in a browser, tested at 1440 px and at 390 and 430 px (earlier QA, 6 to 7 Dec).
- 25 rooms drawn (facts).
- Web suite: no run recorded since 5 Dec. Not tested on the current head.
- Approvals banner shows machinery counters at rest (Beats 100%, cache 100%, Rules 7, Bugs 0). TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Account page shows a storage location and a hashing method on screen. People page shows a port and a renderer cap. Two password forms sit on one page.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text.
- Team chat roundtable button is icon-only at 390 px (worker, 09:37).

## Mac app and APK

- Facts: 1 APK file built. No record of a shipped build. No Mac app build is named.
- The 13:48 commit (PR 39) claims native Mac and APK builders. Not verified.
- Release lock stays closed until both suites pass on one build. No record that they pass.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- Open PRs 29 to 33: PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Running agents are unknown. Facts show 0 agent transcripts written in the last 10 minutes.
- Lead: last message 09:25. Numbers verdict done. The 6-line face note for jj-potion waits for "send it".
- Worker: last message 09:37. Stopped its loop after the team-chat slice.
- TEHUTI: last log 09:37. Logged its QA slices, 09:27 to 09:37.
- MUNGURA: last report 12:41. Wave 3 built; verify 32 of 33. Its 15-minute watcher was deleted 21:42, 6 Dec.

## Money spent on services

No change since 10:12. Total $36.5517 over 13,548 calls (facts, unchanged).

- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov.
- Inworld: 458 ok, 1 failed, $3.9231. Last ok 26 Nov.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger. Wave 3 local dictation (Hex, Parakeet) runs on this Mac; no cost is recorded.

## Broken, blocked or open

- Videos: 1080p render, voice mode and mic upload return 404. Seen before PR 36. Not re-tested.
- RedSeal: seals route returns 404. Chat fails on thumbnails and titles.
- New Video, Brew from Seal: zero seal rows (MUNGURA, 12:35; reported, not re-run).
- Hades skin resets on sign-in.
- Send-once in chat: not confirmed.
- Mobile bottom bar at 430 px: Computer and Settings not reached. High, to confirm.
- Render profile revert: the worker and TEHUTI disagree.
- Roundtable button is icon-only at 390 px.
- Agent Utility shows zero counts while loading.
- PR 39 check CANCELLED; PRs 37, 38, 39 each have a FAILURE check. Which check: unknown.
- Wave 3 app changes are uncommitted (MUNGURA, 12:41).
- Two servers: Python juju-lite or Rust juju-serve. Not decided.
- Regression: root cause not confirmed; no pinned baseline.
- Ken Burns: Wave 5 and Run 10 prompts ask for a 1.00 to 1.09 push on still plates. The King canon forbids this on stills.
- Sound effects: the receipt shows 26 cues placed. The code caps at 4.
- Map spec: not rendered.
- Juju Bench: six files designed. Not started.
- Research document: 15 internal rule conflicts (C1 to C19), unassigned.

## Waiting on Ambi

1. How he is. The lead asked at 21:32 on 6 Dec. No answer. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. Asked at 02:49. No answer.
3. Read the Juju Lite QA reports from 09:27 to 09:37 and the Wave 3 verifier result, then choose which bugs to fix first. None recorded.
4. Watch the 90-second R-N3 480p test once and name the worst thing in it.
5. Decide the lead's proposal (21:47, 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. None recorded.
6. Agent spend: called useless (21:42, 6 Dec). No rule set since.
7. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
8. Go-ahead for the Juju Bench build. None recorded.
9. Decide whether to commit the Wave 3 changes against HEAD e93ca500 (MUNGURA, 12:41).
10. Say "send it" to post the face note to jj-potion. Not sent.


















































# Sheet of 10:12 EAT, Mon 07 Dec 2026

## Changed since the last sheet

- Now 10:12 EAT, Mon 7 Dec 2026. The last sheet was written at 08:11.
- Head of main is now 5f7a7651, a merge at 10:00 of PR 36. Its commit (09:59) claims a Juju Lite UX rework, the full Seals catalog, a live scanner and a Rust 1080p pipeline. Those claims are the commit's, not verified.
- PR 36 checks: one FAILURE, one SKIPPED, one SUCCESS. The facts do not say which check failed.
- PR 36 merged after every QA run below. The QA results are on a build before PR 36. Not tested on the merged head.
- Merged pull requests: 22 (was 21). Open: 5 (PRs 29 to 33, unchanged).
- Rust: 65,098 lines in 17 crates (was 62,332).
- Mac load (1, 5, 15 min): 2, 2, 4 (was 1, 1, 2).
- Ambi asked for read-only QA of Juju Lite. The lead ran the Numbers tab. Workers ran the other slices, 09:12 to 09:37. TEHUTI logged them. No product files were edited, per the reports.
- No new film run, paid call or message from Ambi.

## What worked and what failed

**Worked (judged by the one who ran the check; no second reader)**
- Numbers tab: PASS with one minor issue (lead, 09:25). Throughput and Agent activity toggles match the API. Agent Utility shows All 26, Shipped 8, Skill 18, matching the craft status. Minor: pills show zero and "Loading" until data arrives. The earlier 96 vs 99 actions count was live drift.
- Login and account (worker, 09:31): typed text stays in focus. The setup download works and reports no secrets.
- Agent modals (worker and TEHUTI, 09:37): run report works for Packaging Strategist, Outlier Scout and Video Editor. PASS with minor issues.
- Team chat (worker and TEHUTI, 09:37): inspector and specialist pills work at 1440 px. PASS with one minor issue at 390 px.
- Approvals (TEHUTI, 09:27): j/k movement and Request changes work. Approve path not tested.
- Composer clears on Enter in three DMs (TEHUTI, 09:28). Sending once is not confirmed.

**Failed or weak**
- Videos (worker, 09:28; TEHUTI logged the same): the 1080p render, voice mode and mic upload routes return 404 on the live server. Seen before PR 36 merged. Not re-tested.
- RedSeal ideation chat (TEHUTI, 09:27): FAIL. No thumbnails in the reply. The table shows as raw text. A seals route returns 404. Rank 5 numbers changed between turns, after the agent had said it would not invent them.
- Hades skin (worker and TEHUTI, 09:29): FAIL. The skin resets to the default after sign-in. Reproduced on two logins.
- Mobile at 430 px (TEHUTI, 09:27): Computer and Settings are hidden in the bottom bar. No tap route to them was confirmed. Still to confirm. No verdict stated.
- Settings (worker, 09:28): pass with defects. A seals route returns 404 on every load. The Anthropic row repeats its text. The Codex CLI row shows no connection status.
- Render profile test (worker, 09:28): the worker set Library of Tehuti from 1080p to 720p and back. It reports the revert confirmed. TEHUTI's log says the revert is not confirmed. Not settled.
- Ambi's own words, still standing: the one-minute-three-second depiction "is very weak" (08:03, 6 Dec). "Too much shit on the screen at once" and sound effects "a mess" (08:44, 6 Dec). Agent spend "useless" (21:42, 6 Dec).

## App engine and films

- Finish check: 2 of 23 clauses true. Not done.
- Film runs: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan, 60 s, 0.008751 US. Newest HOLD: ottoman12f, 25 Nov 11:25.
- Render speed is not reconciled. The lead's `juju make` figure is 4.4 seconds per film second. The research document says 1.32 times real time at 720p.
- A 32.5-minute film at 720p: about 50 minutes for the job (lead). 1080p: estimated 45 to 60 minutes. Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- R-N3 90-second 480p test: the lead says it "looks clean" (21:32, 6 Dec). No second check. 92 shots, 71 use a picture, but only 21 different pictures. 12 of 22 get the same default box.
- Forget90: 6 real images in 396 shots. 61 of 141 reel-1 shots are filler.
- Regression (TEHUTI, 12:37, 6 Dec): scores rise then fall. Root cause not confirmed. No pinned baseline.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30, 6 Dec. Not confirmed in any render.
- Map spec (worker, 19:27, 6 Dec): 12 starting values for a black-and-white map style, 1920×1080, 24 fps. Judged, not rendered.
- Research document: 13 candidate changes, each with one keep-or-kill test. Its speed estimate (3.4 to 5.1 times real time) is its own. Nothing decided.
- Juju Lite size (worker, 02:49): 22,586 lines of Python, 18,166 of JS.

## Web app and rooms

- Juju Lite runs in a browser, tested at 1440 px and at 390 and 430 px.
- 25 rooms drawn.
- Web suite: no run recorded since 5 Dec. Not tested on the current head.
- Approvals banner shows machinery counters at rest (Beats 100%, cache 100%, Rules 7, Bugs 0). TEHUTI says this breaks Ambi's rule of no scores on the surface.
- Account page shows a storage location and a hashing method on screen. People page shows a port and a renderer cap. Two password forms sit on one page.
- Agent modal: Lessons and Memory summaries cut mid-word. The compiled prompt box is fixed at 358 px over about 4,000 px of text.

## Mac app and APK

- 1 APK built. No record of a shipped build. No Mac app build is named.
- Release lock stays closed until both suites pass on one build.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- The 71 of 71 test claim (5 Dec) is not verified on the current head.
- Open PRs 29 to 33: PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.
- Chrome runs waited about 10 minutes on slot locks shared with other QA runs.

## Agents running now

- The live agent page did not answer. Running agents are unknown. The facts show 0 agent transcripts written in the last 10 minutes.
- Lead: last message 09:25. Numbers verdict done. The 6-line face note for jj-potion waits for "send it".
- Worker: last message 09:37. It stopped its loop after the team-chat slice. Its 02:49 question (which server runs the app) is unanswered.
- TEHUTI: last log 09:37. Logged seven QA slices, 09:27 to 09:37.
- MUNGURA: last log 02:06. Judges a render only when Ambi pastes it. The 15-minute watcher was deleted 21:42, 6 Dec.

## Money spent on services

No change since 08:11. Total $36.5517 over 13,548 calls. QA did not click the roundtable, to avoid paid calls.

- DeepSeek: 7,287 ok, 23 failed, $11.1336. Last ok 29 Nov.
- OpenRouter: 5,574 ok, 49 failed, $12.368. Last ok 28 Nov.
- Google: 120 ok, 16 failed, $8.7024. Last ok 28 Nov.
- Inworld: 458 ok, 1 failed, $3.9231. Last ok 26 Nov. Was $6.7142 at 02:07; a ledger change, not new spend.
- WaveSpeed: 6 ok, 2 failed, $0.288. Last ok 25 Nov.
- Unsettled: 0 ok, 9 failed, $0.1365. Lead-test: 0 ok, 3 failed, $0.00.

No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger.

## Broken, blocked or open

- Videos: 1080p render, voice mode and mic upload return 404. Seen before PR 36.
- RedSeal: seals route returns 404. Chat fails on thumbnails and titles.
- Hades skin resets on sign-in.
- Send-once in chat: not confirmed. Check the message list for one test message.
- Mobile bottom bar at 430 px: Computer and Settings not reached. High, to confirm.
- Render profile revert: the worker and TEHUTI disagree.
- Roundtable button is icon-only at 390 px.
- Agent Utility shows zero counts while loading.
- Approve path and Shift+K not tested.
- PR 36's failing check: unknown which.
- Two servers: Python juju-lite or Rust juju-serve. Not decided. Worker advises Python for the app layer and Rust for hot paths.
- Regression: root cause not confirmed; no pinned baseline; no decision rows for 3 to 6 Dec.
- Ken Burns: Wave 5 and Run 10 prompts ask for a 1.00 to 1.09 push on still plates. The King canon forbids this on stills.
- Sound effects: the receipt shows 26 cues placed. The code caps at 4.
- Text share: the code enforces 22%. No measured field.
- Belief file: the code does not read it. No 6 Dec request to turn on the LOT mystic language.
- Map spec: not rendered. Next step: one 10-second 360p take, then the motion check.
- Juju Bench: six files designed. Not started.
- Ledger: 35-call and 14,404-call readings. Cause unknown.
- Research document: 15 internal rule conflicts (C1 to C19), unassigned.

## Waiting on Ambi

1. How he is. The lead asked at 21:32 on 6 Dec. No answer. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. Asked at 02:49. No answer.
3. Read the seven Juju Lite QA reports and choose which bugs to fix first. None recorded.
4. Watch the 90-second R-N3 480p test once and name the worst thing in it.
5. Decide the lead's proposal (21:47, 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. None recorded.
6. Agent spend: called useless (21:42, 6 Dec). No rule set since.
7. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
8. Go-ahead for the Juju Bench build. None recorded.
9. Choose among TEHUTI's three fixes: pin a measured baseline, restore decision rows, wire the beliefs.
10. Pick the research document's first candidates, W2 and W3. Nothing decided.
11. Run #11's 08:44 instruction, 6 Dec, "execute, dont wait for my confirmation": no reply recorded.
12. Say "send it" to post the face note to jj-potion. Not sent.



















































# Sheet of 08:11 EAT, Mon 07 Dec 2026

## Changed since the last sheet

- Now 08:11 EAT, Mon 7 Dec 2026. The last sheet was written at 06:10 the same day.
- Mac load (1, 5, 15 min): 1, 1, 2 (was 4, 2, 2).
- No new merge, pull request, commit, film run, paid call or message. The newest commit on main is c05ceae8 (04:34 EAT). The newest message is the worker's, at 02:49.
- The live agent page still did not answer. Running agents are unknown.
- The worker's 02:49 question, which server runs the app, is still unanswered.

## What worked and what failed

**Worked (measured or receipt)**
- Juju Lite is on main (PR 34, commits 587306dc to 60a0375c). The 02:06 warning that it was untracked is superseded. PR 34 checks: one FAILURE, one SKIPPED, one SUCCESS. The facts do not say which check failed. Not tested as a working app.
- Research document on Poteto, Linear and JStack, 783 lines, 9 parts. MUNGURA logged it at 02:06 and TEHUTI at 02:08. No code changed; nothing rendered. Quote check: 236 of 241 match saved sources. The lead reports the 5 misses are labelled examples or a principle name.
- The lead corrected two of its own claims. "Grok" was right. pstack had 4 new commits since 24 Nov, not 1,563.
- REAV study (lead, 23:56 on 6 Dec): 437 shots across three films, each paired with its spoken words. Bygone has one clear spoken word for 95 to 98% of shots. Two audits corrected 59 of 141 numbers. The sample is 2 of Bygone's 290 films and 1 of Three Pillars' 16. The lead recommends sorting the picture picker by the feeling tag already stored. Not built.
- R-N1 v2 receipt: blind score 87.8 (lead's figure; not re-run). King canon text matches the reference harvest byte for byte.

**Worked (by eye; lead's judgement, no second reader)**
- Wave 3 and wave 4 slices scored 52 to 72.
- R-N3 90-second 480p test "looks clean" (lead, 21:32 on 6 Dec). No one else has checked it.

**Failed or weak**
- Forget90: 6 real images in 396 shots; 61 of 141 reel-1 shots are filler from a build script.
- R-N3 test: 92 shots, 71 use a picture, but only 21 different pictures. 12 of 22 get the same default box.
- Regression (TEHUTI, 12:37 on 6 Dec): scores rise then fall. Root cause not confirmed. No pinned baseline.
- Ambi, 08:03 on 6 Dec: the one-minute-three-second depiction "is very weak". Ambi, 08:44: "too much shit on the screen at once"; sound effects "a mess".
- Ambi called agent spend useless (21:42 on 6 Dec).
- Not tested: bench pieces B1 to B3 and M_B1 to M_B3; motion check on new bench files; voice in any Potion clip; the 1080p speed target; anything on a real phone; the 20:30 picture-naming fix in any render.

## App engine and films

- Finish check: 2 of 23 clauses true. Not done.
- Film runs: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan, 60 s, 0.008751 US. The R-N3 test is a Potion render and is not in these counts.
- Render speed disagrees. The lead's `juju make` figure is 4.4 seconds per film second, one chunk at a time. The research document says 1.32 times real time at 720p. Not reconciled.
- A 32.5-minute film at 720p: about 24.5 minutes of render, about 50 minutes for the job (lead). 1080p uses a slow x264 setting; estimate 45 to 60 minutes on this Mac. Not measured.
- Any stage edit re-renders the whole film (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Map spec (worker, 19:27 on 6 Dec): 12 starting values for a black-and-white map style, 1920×1080, 24 fps. Judged, not rendered.
- Research document: 13 candidate changes, each with one keep-or-kill measurement. Its speed estimate of 3.4 to 5.1 times real time is its own and not measured. Nothing decided.
- Juju Lite size (worker, 02:49): 22,586 lines of Python, 18,166 of JS. This supersedes the 17,093 figure.

## Web app and rooms

- 25 rooms drawn.
- Web suite: no run recorded since 5 Dec. Not tested on the current head.

## Mac app and APK

- 1 APK built. No record of a shipped build. No Mac app build is named in the messages.
- Release lock stays closed until both suites pass on one build.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- Head of main is c05ceae8 (PR 35 merge, 7 Dec 04:34 EAT). Its title is empty in the facts; its branch name says cats login and LOT 1080p. Checks: one FAILURE, one SKIPPED, one SUCCESS. The 71 of 71 test claim (5 Dec) is not verified on this head.
- Open pull requests 29 to 33. PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.

## Agents running now

- Live agent page: no answer at 08:11. Running agents are unknown.
- Lead: last message 02:06. Research document done. The 15 readers finished at 01:53 with 0 errors. Its request to commit Juju Lite is done. The 6-line face note to the jj-potion thread waits for "send it". The lead reports work on Ambi's list there (leaf zoom, lighter bar font, caption timing, four dark loops, lower breath sounds). Status unknown.
- Worker: last message 02:49. Answered the Rust and Python question and asked which server the app runs on. No answer.
- MUNGURA: last log 02:06. Judges a render only when Ambi pastes it in. The 15-minute watcher was deleted 21:42 on 6 Dec.
- TEHUTI: last log 02:08. Watcher stopped.

## Money spent on services

- DeepSeek: 7,287 ok, 23 refused or failed; last ok 29 Nov 02:25 EAT; $11.1336.
- OpenRouter: 5,574 ok, 49 refused or failed; last ok 28 Nov 18:45 EAT; $12.368.
- Google: 120 ok, 16 refused or failed; last ok 28 Nov 22:22 EAT; $8.7024.
- Inworld: 458 ok, 1 refused or failed; last ok 26 Nov 10:54 EAT; $3.9231. It was $6.7142 at 02:07. The facts do not explain the drop. It is a ledger change, not new spend.
- WaveSpeed: 6 ok, 2 refused or failed; last ok 25 Nov 11:24 EAT; $0.288.
- Unsettled: 0 ok, 9 refused or failed; $0.1365. Lead-test: 0 ok, 3 refused or failed; $0.00.

Total: $36.5517 over 13,548 calls. No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger.

## Broken, blocked or open

- Two servers: the launcher starts the Python juju-lite server (worker, 02:49). The Rust juju-serve crate is not wired in. Which one is meant to run is not decided. The worker advises keeping Python as the app layer, moving hot paths to Rust, and picking one server. Its advice, not decided.
- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30 on 6 Dec. Not confirmed.
- Regression: root cause not confirmed. No pinned baseline. No decision rows for 3 to 6 Dec.
- Ken Burns: Wave 5 and Run 10 prompts ask for a 1.00 to 1.09 push on still plates. The King canon forbids this on stills.
- Sound effects: the R-N1 v2 receipt shows 26 cues placed. The code caps at 4.
- Text share: the code enforces 22%. No measured field in the receipt.
- Belief file: the code does not read it. TEHUTI found no 6 Dec request to turn on the LOT mystic language.
- Map spec: not rendered. Next step: one 10-second 360p take, then the motion check.
- Juju Bench: six files designed. Not started.
- Ledger: 35-call and 14,404-call readings. Cause unknown.
- Wave 4 slice 02 covers 00:44 to 01:28, not the 45 to 90 second brief.
- Script seat says to pay off inside 12 seconds (REAV study). Three Pillars holds one promise for 28 minutes.
- Research document: 15 internal rule conflicts (C1 to C19), not yet assigned to owners.

## Waiting on Ambi

1. How he is. The lead asked on 21:32 on 6 Dec. No answer recorded. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. The worker asked at 02:49. No answer.
3. Watch the 90-second R-N3 480p test once and name the worst thing in it.
4. Decide the lead's proposal (21:47 on 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. No decision recorded.
5. Agent spend: called useless (21:42 on 6 Dec). No rule set since.
6. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
7. Go-ahead for the Juju Bench build. None recorded.
8. Choose among TEHUTI's three fixes: pin a measured baseline, restore decision rows, wire the beliefs.
9. Pick the research document's first candidates, W2 and W3. Nothing decided.
10. Run #11's 08:44 instruction on 6 Dec, "execute, dont wait for my confirmation": no reply recorded.
11. Say "send it" to post the 6-line face note to the jj-potion thread. Not sent.




















































# Sheet of 06:10 EAT, Mon 07 Dec 2026

## Changed since the last sheet

- Now 06:10 EAT, Mon 7 Dec 2026. The last sheet was written at 04:09 EAT, same day.
- New merge: PR 35, merged 04:34 EAT. The facts do not give its title. Its branch name says cats login and LOT 1080p. Checks: FAILURE, SKIPPED, SUCCESS. Head of main is now c05ceae8.
- Pull requests: 5 open, 21 merged (was 20), 9 closed.
- Finish check: 2 of 23 clauses true (was 1). Not done.
- Mac load (1, 5, 15 min): 4, 2, 2 (was 2, 2, 4).
- Unchanged: paid calls and spend, film runs, 62,332 lines in 17 crates, 60 skills, 25 rooms, 35 decisions, 1 APK, attempts (581 kept, 76 reverted, 52 inconclusive). Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Juju Lite: PR 34 and commits 587306dc to 60a0375c are on main. The 02:06 warning that it was untracked is superseded.
- The worker's 02:49 question (which of two servers runs the app) is still unanswered.

## What worked and what failed

**Worked (measured or receipt)**
- Juju Lite is on main as a checkpoint. PR 34 checks: one FAILURE, one SKIPPED, one SUCCESS. The facts do not say which check failed. Not tested as a working app.
- Research document on Poteto, Linear and JStack: 783 lines. Quote check: 236 of 241 match saved sources. The worker says the 5 misses are labelled examples or a principle name.
- REAV study (lead, 23:56 on 6 Dec): 437 shots across three films, each paired with its spoken words. Bygone has one clear spoken word for 95 to 98% of shots. Two audits corrected 59 of 141 numbers. The sample is 2 of Bygone's 290 films and 1 of Three Pillars' 16. The lead recommends that Juju's picture picker sort by the feeling tag it already stores. Not built.
- R-N1 v2 receipt: blind score 87.8 (lead's figure; not re-run). Frame puller: 31 frames in 1.5 s on a 90-second test. King canon text matches the reference harvest byte for byte.

**Worked (by eye; lead's judgement, no second reader)**
- Wave 3 and wave 4 slices scored 52 to 72.
- R-N3 90-second 480p test "looks clean" (lead, 21:32 on 6 Dec). No one else has checked it.

**Failed or weak**
- Forget90, last film: 6 real images in 396 shots. 61 of 141 reel-1 shots are filler from a build script. Picture-to-word match 23 of 60 by eye (MUNGURA).
- R-N3 test: 92 shots, 71 use a picture, but only 21 different pictures. 12 of 22 pictures get the same default box. One is described as "a gourd-shaped vessel"; it is a seated figure seen from behind.
- Regression (TEHUTI, 12:37 on 6 Dec): scores rise then fall. Root cause not confirmed. No pinned baseline.
- Ambi, 08:03 on 6 Dec: the one-minute-three-second depiction "is very weak". Ambi, 08:44: "too much shit on the screen at once"; sound effects "a mess".
- Ambi called agent spend useless (21:42 on 6 Dec).
- Not tested: frames from bench pieces B1 to B3 and M_B1 to M_B3; motion check on new bench files; voice in any Potion clip; the 1080p speed target; anything on a real phone; the 20:30 picture-naming fix in any render; the worker's map spec.

## App engine and films

- Finish check: 2 of 23 true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan, 60 s, 0.008751 US. The R-N3 test is a Potion render and is not in these counts.
- Render speed disagrees. The lead's `juju make` figure: 4.4 seconds per film second, one chunk at a time. The research doc: 1.32 times real time at 720p. Not reconciled.
- 32.5-minute film at 720p: about 24.5 minutes of render, about 50 minutes for the whole job (lead).
- 1080p uses a slow x264 setting. Estimate 45 to 60 minutes on this Mac. Not measured.
- Any stage edit re-renders the whole film. The cache hashes the whole stage file (from code).
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Map spec (worker, 19:27 on 6 Dec): 12 starting values for a black-and-white map style, 1920×1080, 24 fps. Judged, not rendered.
- Research document: 13 candidate changes, each with one keep-or-kill measurement. The first two named are W2 (meaning gate) and W3 (capture bake-off). Its speed estimate of 3.4 to 5.1 times real time, if the main drawing tool is sped up, is its own and not measured. Nothing decided.
- Two servers exist: the Python juju-lite server and the Rust juju-serve crate. The worker reports the launcher starts the Python one. Which is meant to run is not decided.
- Juju Lite size (worker, 02:49): 22,586 lines of Python, 18,166 of JS. This supersedes the 17,093 figure of 02:06.

## Web app and rooms

- 25 rooms drawn.
- Web suite: no run recorded since 5 Dec. Not tested on the current head.

## Mac app and APK

- 1 APK built. No record of a shipped build.
- Release lock stays closed until both suites pass on one build.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- No Mac app build is named in the messages.
- Head of main is c05ceae8 (7 Dec 04:34 EAT). The 71 of 71 test claim (5 Dec) is not verified on this head.
- Open pull requests 29 to 33. PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.

## Agents running now

- Live agent page: no answer at 06:10. Running agents are unknown.
- Worker: last message 02:49. Finished the research doc at 02:06. Committed Juju Lite (PR 34). Current status not recorded.
- Lead: REAV study finished 23:56 on 6 Dec. Nothing sent to the jj-potion thread. Waiting for "send it" to post the 6-line face note.
- MUNGURA: last log 02:06 (research doc). Judges a render only when Ambi pastes it in. The 15-minute watcher was deleted 21:42 on 6 Dec.
- TEHUTI: last log 02:08 (auto-log of the research doc session). Watcher stopped.
- jj-potion thread: lead reports work on Ambi's list (leaf zoom, lighter bar font, caption timing, four dark loops, lower breath sounds). Status unknown.

## Money spent on services

- DeepSeek: 7,287 ok, 23 refused or failed; last ok 29 Nov 02:25 EAT; $11.1336.
- OpenRouter: 5,574 ok, 49 refused or failed; last ok 28 Nov 18:45 EAT; $12.368.
- Google: 120 ok, 16 refused or failed; last ok 28 Nov 22:22 EAT; $8.7024.
- Inworld: 458 ok, 1 refused or failed; last ok 26 Nov 10:54 EAT; $3.9231. It was $6.7142 at 02:07. The lead's correction reports the cut; the facts do not explain it. A ledger change, not new spend.
- WaveSpeed: 6 ok, 2 refused or failed; last ok 25 Nov 11:24 EAT; $0.288.
- Unsettled: 0 ok, 9 refused or failed; $0.1365. Lead-test: 0 ok, 3 refused or failed; $0.00.

Total: $36.5517 over 13,548 calls. No balance or spending cap is in the facts. Neon runs and local transcription are not in the ledger.

## Broken, blocked or open

- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30 on 6 Dec. Not confirmed by the thread.
- Regression: root cause not confirmed. No pinned baseline. No decision rows for 3 to 6 Dec.
- Two servers: which one runs the app is not decided.
- Render figures disagree: 4.4 s per film second (lead) against 1.32 times real time (research doc).
- Ken Burns: Wave 5 and Run 10 prompts ask for a 1.00 to 1.09 push on still plates. The King canon forbids this on stills.
- Sound effects: the R-N1 v2 receipt shows 26 cues placed. The code caps at 4.
- Text share: the code enforces 22%. No measured field in the receipt.
- Belief file: the code does not read it. TEHUTI found no 6 Dec request to turn on the LOT mystic language.
- Map spec: not rendered. Next step: one 10-second 360p take, then the motion check.
- Juju Bench: six files designed. Not started.
- Ledger: 35-call and 14,404-call readings. Cause unknown.
- Wave 4 slice 02 covers 00:44 to 01:28, not the 45 to 90 second brief.
- Script seat says to pay off inside 12 seconds (REAV study). Three Pillars holds one promise for 28 minutes.
- Research document: 15 internal rule conflicts (C1 to C19), not yet assigned to owners.
- PRs 30 to 33 show failing checks; PR 29 is mixed. PRs 34 and 35 each show one FAILURE.

## Waiting on Ambi

1. How he is. The lead asked on 21:32 on 6 Dec whether he is safe. No answer is recorded. Ask before any work talk.
2. Which server runs the app: Python juju-lite or Rust juju-serve. The worker asked at 02:49. No answer.
3. Watch the 90-second R-N3 480p test once and name the worst thing in it.
4. Decide the lead's proposal (21:47 on 6 Dec): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. No decision recorded.
5. Agent spend: called useless (21:42 on 6 Dec). No rule set since.
6. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
7. Go-ahead for the Juju Bench build. None recorded.
8. Choose among TEHUTI's three fixes: pin a measured baseline, restore decision rows, wire the beliefs.
9. Pick the research document's first candidates, W2 and W3. Nothing decided.
10. Run #11's 08:44 instruction on 6 Dec, "execute, dont wait for my confirmation": no reply recorded.
11. Say "send it" to post the 6-line face note to the jj-potion thread. Not sent.





















































# Sheet of 04:09 EAT, Mon 07 Dec 2026

## Changed since the last sheet

- Now 04:09 EAT, Mon 7 Dec 2026. The last sheet was written at 02:07 EAT, same day.
- Pull requests: 5 open, 20 merged, 9 closed. One new merge: PR 34 "ship Juju Lite 0.0.1 + Poteto/Linear/JStack engines & clean repo to main", merged 00:24 UTC, 7 Dec. Its check shows FAILURE, SKIPPED and SUCCESS. PR 34 is the first commit set for Juju Lite.
- Commits on main, new since 02:07 EAT: 587306dc (02:18, "checkpoint Juju Lite 0.0.1 working baseline"), e4d04306 (03:08, "wire Poteto, Linear & JStack statechart, beat gate, film log, enforcers & local-first UX"), 05859113 (03:21, "prune dead clutter, gitignore generated runs/caches, align working engines"), 592d4ff5 and 60a0375c (03:22 and 03:24, merge commits). Head of main: 60a0375c.
- Paid calls and spend: 13,548 calls, $36.5517. The last sheet had 13,784 calls and $39.3427. The inworld line changed: 458 ok, 1 refused or failed, last ok 26 Nov 10:54 EAT (was 654 ok, 41 refused, last ok 6 Dec 21:49). The lead's correction reports the cut. Not explained in the facts. Treat as a ledger change, not new spend.
- Rust: 62,332 lines in 17 crates (was 61,446 in 16).
- Mac load (1, 5, 15 min): 2, 2, 4 (was 4, 4, 5).
- Unchanged: 60 skills, 25 rooms drawn, 35 decisions, 1 APK built. Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- Juju Lite: the worker's 02:06 ask ("say commit juju lite") is answered by the commits above. It is now on main. The 02:06 worker warning (untracked, not ignored, one bad disk loses it) is superseded by PR 34 and the commits. The lead reports these merges; they are in the facts.
- 02:49, worker: two-server risk. Python `apps/juju-lite` (server.py) and Rust `crates/juju-serve` both exist. Worker asks Ambi which server is meant to run. Not answered.

## What worked and what failed

**Worked (measured):**
- Juju Lite is on main as a checkpoint (PR 34 merged, commits 587306dc to 60a0375c). Checks on PR 34: one FAILURE, one SKIPPED, one SUCCESS. Which check failed is not in the facts. Not tested as a working app.
- Research document written: docs/research/MENTAL-MODELS-POTETO-LINEAR-JSTACK.md, 783 lines, about 15,500 words. Quote check: 236 of 241 match saved sources (worker). The 5 misses are labelled examples or a principle name. Rerun from runs/research/mental-models-20261207/.
- Earlier, from the last sheet and still true: R-N1 v2 receipt (blind score 87.8, frozen 4.97%, frame fill 25.1%), lead says; not re-run. King canon text matches reference harvest byte for byte. Frame puller: 31 frames in 1.5 s on a 90-second test (TEHUTI). REAV study: 437 shots across three films paired with spoken words; Bygone 95 to 98% of shots answer one spoken word; audits corrected 59 of 141 numbers.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.

**Worked (by eye, lead's judgement, no second reader):**
- Wave 3 and wave 4 slices scored 52 to 72. R-N3 90-second 480p test: "looks clean" (lead, 21:32). Nobody else checked it.

**Failed or weak:**
- Last film, Forget90: 6 real images in 396 shots. 61 of 141 reel-1 shots were filler from a build script. Picture-to-word match 23 of 60 by eye (MUNGURA, audit 5).
- R-N3 test: 92 shots, 71 use a picture, but only 21 different pictures. 12 of 22 pictures get the same default box. One is described as "a gourd-shaped vessel"; it is a seated figure seen from behind.
- Regression (TEHUTI, 12:37): scores rise then fall. Root cause not confirmed.
- Ambi, 08:03: the one-minute-three-second depiction "is very weak". Ambi, 08:44: "too much shit on the screen at once", sound effects "a mess".
- Ambi said agent spend was useless and the jj-potion thread already does this work (MUNGURA, 21:42).
- Ambi's figures "82 to 50" and "75 to 50" appear in no receipt (lead, 12:09).

**Not tested:** frames from bench pieces B1 to B3 and M_B1 to M_B3; motion check on new bench files; voice in any Potion clip; the 1080p speed target; anything on a real phone; the 20:30 picture-naming fix in any render; the worker's map spec.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan (60 s, 0.008751 US). The R-N3 test is a Potion render and is not in these counts.
- `juju make` render: 4.4 seconds per film second, one chunk at a time (lead). The worker's research doc gives 1.32 times real time at 720p. The two are not reconciled.
- A 32.5-minute film at 720p: about 24.5 minutes of render, about 50 minutes for the whole job (lead).
- Any stage edit re-renders the whole film. The cache key hashes the whole stage file (from code).
- 1080p uses a slow x264 setting. Estimated 45 to 60 minutes on this Mac.
- Research document (worker, 13 candidates, each with one keep-or-kill measurement). The first two it names: W2 meaning gate and W3 capture bake-off. Its speed estimate (render to about 3.4 to 5.1 times real time if the main drawing tool is sped up) is its own, not measured. Nothing decided.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused.
- Map spec (worker, 19:27 on 6 Dec): 12 starting values for a black-and-white map style, 1920×1080, 24 fps. Judged, not rendered.
- Rust code: 62,332 lines in 17 crates. 60 skills. 35 decisions.

## Web app and rooms

- 25 rooms are drawn.
- Web suite: no run recorded since 5 Dec. Not tested on the current head.

## Mac app and APK

- 1 APK built. No record of a shipped build.
- Release lock stays closed until both suites pass on one build.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- No Mac app build is named in the messages.
- Head of main: 60a0375c (7 Dec 03:24). The last check claim of 71 of 71 tests (e75e1b46, 5 Dec) is not verified on this head.
- Pull requests: 5 open (29 to 33). PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.

## Agents running now

- Live agent page: no answer. Other running agents are unknown.
- Worker: finished the research document at 02:06. Committed Juju Lite per the "commit juju lite" request (PR 34). Current status not recorded.
- Lead: 16 reading agents finished by 23:41; REAV study finished at 23:56. Nothing sent to the jj-potion thread.
- MUNGURA: last log 02:06 (research doc). Judges a render only when Ambi pastes its file path. The 15-minute watcher was deleted 21:42.
- TEHUTI: last log 20:54. Watcher stopped.
- jj-potion thread: lead reports work on Ambi's list (leaf zoom, lighter bar font, caption timing, four dark loops, lower breath sounds). Status unknown.
- Another thread's Run #11: last state 09:09. Current state unknown.

## Money spent on services

- DeepSeek: 7,287 ok, 23 refused or failed; last ok 29 Nov 02:25 EAT; $11.1336.
- OpenRouter: 5,574 ok, 49 refused or failed; last ok 28 Nov 18:45 EAT; $12.368.
- Google: 120 ok, 16 refused or failed; last ok 28 Nov 22:22 EAT; $8.7024.
- Inworld: 458 ok, 1 refused or failed; last ok 26 Nov 10:54 EAT; $3.9231 (was $6.7142 at 02:07; the ledger changed).
- WaveSpeed: 6 ok, 2 refused or failed; last ok 25 Nov 11:24 EAT; $0.288.
- Unsettled: 0 ok, 9 refused or failed; $0.1365. Lead-test: 0 ok, 3 refused or failed; $0.00.

Total: $36.5517 over 13,548 calls. No balance or spending cap is in the facts. The Neon runs and local transcription are not in the ledger.

## Broken, blocked or open

- Picture-to-word match: 23 of 60 on the last film. Fix plan sent 20:30. Not confirmed by the thread.
- Regression: root cause not confirmed. No pinned baseline. No decision rows for 3 to 6 Dec.
- Two servers: `apps/juju-lite` (Python server.py) and `crates/juju-serve` (Rust). Worker reports the launcher starts the Python one. Which one is meant to run is not decided.
- Render figures disagree: 4.4 s per film second (lead) vs 1.32× real time (research doc).
- Ken Burns: Wave 5 and Run 10 prompts ask for a 1.00 to 1.09 push on still plates. The King canon forbids this on stills.
- Sound effects: the R-N1 v2 receipt shows 26 cues placed. The code caps at 4.
- Text share: the code enforces 22%. No measured field in the receipt.
- Belief file: the code does not read it. TEHUTI found no 6 Dec request to turn on the LOT mystic language.
- Map spec: not rendered. Next step: one 10-second 360p take, then the motion check.
- Juju Bench: six files designed. Not started.
- Ledger: 35-call and 14,404-call readings, cause unknown.
- Wave 4 slice 02 covers 00:44 to 01:28, not the 45 to 90 second brief.
- Script seat says to pay off inside 12 seconds (REAV study). Three Pillars holds one promise for 28 minutes.
- Research document: 15 internal rule conflicts (C1 to C19), not yet assigned to owners.
- PR 33, 32, 31, 30 failing checks; PR 29 mixed.

## Waiting on Ambi

1. How he is. He said the work made him feel suicidal (MUNGURA, 21:42). The lead asked on 21:32 whether he is safe. No answer is recorded. Ask him before any work talk.
2. Which server runs the app: `apps/juju-lite` (Python) or `crates/juju-serve` (Rust). Worker asks (02:49). No answer.
3. Watch the 90-second R-N3 480p test once and name the worst thing in it.
4. Decide the lead's proposal (21:47): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. No decision recorded.
5. Agent spend: he called it useless (21:42). No rule set since.
6. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
7. Go-ahead for the Juju Bench build. None recorded.
8. Choose among TEHUTI's three fixes: pin a measured baseline, restore decision rows, wire the beliefs.
9. Pick the research document's first candidates: W2 meaning gate and W3 capture bake-off. Nothing decided.
10. Run #11's 08:44 instruction "execute, dont wait for my confirmation": no reply recorded.






















































# Sheet of 02:07 EAT, Mon 07 Dec 2026

## Changed since the last sheet

- Now 02:07 EAT, Mon 7 Dec 2026. The last sheet was written at 00:06 EAT, same day.
- Paid calls and spend unchanged: 13,784 calls, $39.3427.
- Mac load (1, 5, 15 min): 4, 4, 5. It was 3, 3, 4.
- Unchanged: commits, pull requests, film runs, rooms, skills, decisions, code size. Transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- 01:37 to 02:06, worker: wrote a research document on working methods (about 15,500 words, 9 parts). Research only. No code changed, nothing rendered, nothing committed. The worker reports 236 of 241 quotes match saved sources. The 5 misses are labelled examples or a principle name.
- 02:06, worker: Juju Lite (17,093 lines of Python) has no commits and is not ignored by git. The worker says one bad disk would lose it. Not committed; the worker waits for the word.

## What worked and what failed

**Worked (measured):**
- R-N1 v2 receipt: blind score 87.8, frozen 4.97%, frame fill 25.1%. The lead says these match the receipt. Not re-run.
- The six King canon text files match the reference harvest byte for byte (MUNGURA, 12:15).
- Picture-map checker: failed a deliberately bad map, passed a good one. Two cases only (lead, 20:48). Not run on the 67 pictures.
- Frame puller: 31 frames with their lines in 1.5 s on a 90-second test (TEHUTI, 20:54).
- REAV study (lead, 23:56): 437 shots across three films paired with spoken words. Bygone: 95 to 98% of shots answer one spoken word. Two audits corrected 59 of the lead's 141 numbers. Sample: 2 of 290 Bygone films and 1 of 16 Three Pillars films.
- Logged attempts: 581 kept, 76 reverted, 52 inconclusive.

**Worked (by eye, lead's judgement, no second reader):**
- Wave 3 and wave 4 slices scored 52 to 72.
- R-N3 90-second 480p test: the lead says it "looks clean" (21:32). Nobody else has checked it.

**Failed or weak:**
- Last film, Forget90: 6 real images in 396 shots. 61 of 141 reel-1 shots were filler from a build script. Filler shots matched the spoken line 0 of 12 times. Picture-to-word match 23 of 60 by eye (MUNGURA, audit 5).
- Audit 3: the director never reads the script.
- R-N3 test: 92 shots, 71 use a picture, but only 21 different pictures. The top three appear 12 times each. 12 of 22 pictures get the same default box. One is described as "a gourd-shaped vessel"; it is a seated figure seen from behind.
- Regression (TEHUTI, 12:37): scores rise, then fall. Root cause not confirmed.
- Ambi, 08:03: the one-minute-three-second depiction "is very weak". Ambi, 08:44: "too much shit on the screen at once", and the sound effects "a mess".
- Ambi said the extra agent spend was useless and the jj-potion thread already does this work (MUNGURA, 21:42).
- Ambi's figures "82 to 50" and "75 to 50" appear in no receipt (lead, 12:09).

**Not tested:** frames from bench pieces B1 to B3 and M_B1 to M_B3; motion check on new bench files; voice in any Potion clip; the 1080p speed target; anything on a real phone; the 20:30 picture-naming fix in any render; the worker's map spec.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan (60 s, 0.008751 US). The R-N3 test is a Potion render and is not in these counts.
- `juju make` render: 4.4 seconds per film second, one chunk at a time. 720p needs 12 fps.
- A 32.5-minute film at 720p: about 24.5 minutes of render, about 50 minutes for the whole job (lead).
- Any stage edit re-renders the whole film. The cache key hashes the whole stage file (from code).
- 1080p uses a slow x264 setting. Estimated 45 to 60 minutes on this Mac.
- Speed fixes, lead's ranking (Estimated, none applied): one check pass; 1080p to a fast setting; rented many-core boxes.
- The research document gives a 720p baseline of 1.32 times real time. That does not match the 4.4 seconds per film second above. Not reconciled.
- Research document (worker): 13 candidate changes, each with one measurement that would keep or kill it. Its own estimate, not measured: render to about 3.4 to 5.1 times real time if the main drawing tool is sped up. Nothing decided.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused. The R-N3 script has 212 shots; 185 ask for a picture; none names which one.
- Code: the lit book-page quote is in the v0.9 planner, not in the current director. No blurred-panel rule. No "act or stand-in" picture role (lead's word search, not run).
- Map spec (worker, 19:27 on 6 Dec): 12 starting values for a black-and-white map style at 1920×1080, 24 fps. Judged, not measured. Not rendered.
- Rust code: 61,446 lines in 16 crates. 60 skills. 35 decisions.

## Web app and rooms

- 25 rooms are drawn.
- Web suite: no run recorded since 5 Dec. Not tested on the current head.

## Mac app and APK

- 1 APK built. No record of a shipped build.
- Release lock stays closed until both suites pass on one build.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- No Mac app build is named in the messages.
- Latest commit on main: e75e1b46 (5 Dec 23:06). Its message claims 71 of 71 tests. Not checked here. No new commit since.
- Pull requests: 5 open (29 to 33), 19 merged, 9 closed. PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.

## Agents running now

- Live agent page: no answer. Other running agents are unknown.
- Lead: the 16 reading agents finished by 23:41. The study was finished at 23:56. Nothing was sent to the jj-potion thread.
- Eight background agents stopped (20:54 and 21:42). Their half-written picture maps are unread.
- MUNGURA: last log 02:06, the research document. Judges a render only when Ambi pastes its file path. The 15-minute watcher was deleted at 21:42.
- Worker: finished the research document at 02:06. No further task recorded.
- TEHUTI: last log 20:54. Watcher stopped.
- jj-potion thread: lead reports it is working on Ambi's list (leaf zoom, lighter bar font, caption timing, four dark loops, lower breath sounds). Status unknown.
- Another thread's Run #11: last state 09:09. Current state unknown.

## Money spent on services

- DeepSeek: 7,287 ok, 23 refused or failed; last ok 29 Nov 02:25 EAT; $11.1336.
- OpenRouter: 5,574 ok, 49 refused or failed; last ok 28 Nov 18:45 EAT; $12.368.
- Google: 120 ok, 16 refused or failed; last ok 28 Nov 22:22 EAT; $8.7024.
- Inworld: 654 ok, 41 refused or failed; last ok 6 Dec 21:49 EAT; $6.7142.
- WaveSpeed: 6 ok, 2 refused or failed; last ok 25 Nov 11:24 EAT; $0.288.
- Unsettled: 0 ok, 9 refused or failed; $0.1365. Lead-test: 0 ok, 3 refused or failed; $0.00.

Total: $39.3427 over 13,784 calls. No balance or spending cap is in the facts. The Neon runs and the local transcription are not in the ledger. No cost was given for them.

## Broken, blocked or open

- Picture-to-word match: 23 of 60 on the last film. Fix plan sent at 20:30. Not confirmed by the thread. No render since has been checked against the words.
- Regression: root cause not confirmed. No pinned baseline. No decision rows for 3 to 6 Dec.
- Ken Burns: Wave 5 and Run 10 prompts ask for a 1.00 to 1.09 push on still plates. The King canon forbids this on stills (lead, 12:13; MUNGURA, 12:15).
- Sound effects: the R-N1 v2 receipt shows 26 cues placed. The code caps at 4.
- Text share: the code enforces 22%. The receipt has no text-share field. Not measured.
- King lexicon: the source video's title differs from the harvested video's title. No second harvest on disk.
- Belief file: the code does not read it (lead, 12:36). The 6 Dec request to turn on the LOT mystic language is not found in user turns (TEHUTI).
- Map spec: not rendered. Next step: one 10-second 360p take, then the motion check.
- Juju Bench: six files designed. Not started.
- Ledger: 35-call and 14,404-call readings, cause unknown.
- Wave 4 slice 02: covers 00:44 to 01:28, not the 45 to 90 second brief. Lead suspects the slice generator.
- B3 crop: loses the Ori crown.
- Script seat: says to pay off inside 12 seconds (lead, REAV study). Three Pillars holds one promise for 28 minutes.
- Juju Lite: no commits, untracked, not ignored (worker, 02:06). Not committed.
- Research document: 15 internal rule conflicts, not yet assigned to owners.

## Waiting on Ambi

1. How he is. He said the work made him feel suicidal (MUNGURA, 21:42). The lead asked on 21:32 whether he is safe. No answer is recorded. Ask him before any work talk.
2. Watch the 90-second R-N3 480p test once and name the worst thing in it.
3. Decide the lead's proposal (21:47): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. No decision recorded.
4. Agent spend: he called it useless (21:42). No rule has been set since.
5. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
6. Go-ahead for the Juju Bench build. None recorded.
7. Choose among TEHUTI's three fixes: pin a measured baseline, restore the decision rows, wire the beliefs.
8. Run #11's 08:44 instruction "execute, dont wait for my confirmation": no reply recorded.
9. Confirm or reject four locked calls; decide five lexicon calls; rule on small text over a big word; rights on the Nighthawks (1942) images.
10. Say "send it" for the lead's six-line note to the jj-potion thread with the feeling-tag recommendation for the picture picker. Not sent.
11. Say "commit juju lite" and the worker will commit Juju Lite on its own (worker, 02:06).
12. Decide the research document's first candidates: the meaning gate (W2) and the capture bake-off (W3). Nothing decided.























































# Sheet of 00:06 EAT, Mon 07 Dec 2026

## Changed since the last sheet

- Now 00:06 EAT, Mon 7 Dec 2026. The last sheet was written at 22:04 EAT, Sun 6 Dec.
- Paid calls and spend are unchanged: 13,784 calls, $39.3427.
- Mac load (1, 5, 15 min): 3, 3, 4. It was 4, 4, 5.
- Unchanged: commits, pull requests, film runs, rooms, skills, decisions, code size. Transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- 20:54, TEHUTI (day log): built `sight_check.py` (picture-map checker) and `frame_packet.py` (frame puller). The last sheet credited the lead.
- 21:42, MUNGURA: stopped 8 background agents and deleted the 15-minute watcher cron. Roles agreed: the jj-potion thread builds all Juju films. This thread judges a render only when Ambi pastes its file path.
- 22:59 to 23:41, lead: 16 Neon agents studied two Bygone Philosophy films and one The Three Pillars film. All finished. 23:56: study written up as WORD_PICTURE_BOND.md. Nothing was sent to the jj-potion thread. No pipeline file was touched.

## What worked and what failed

**Worked (measured):**
- R-N1 v2 receipt: blind score 87.8, frozen 4.97%, frame fill 25.1%. The lead says these match the receipt. Not re-run.
- The six King canon text files match the reference harvest byte for byte (MUNGURA, 12:15).
- Picture-map checker: failed a deliberately bad map and passed a good one. Two cases only (lead, 20:48). Not run on the 67 pictures.
- Frame puller: 31 frames with their lines in 1.5 s on a 90-second test.
- REAV study (lead, 23:56): in Bygone, 95 to 98% of shots answer one spoken word. Two audits corrected 59 of the lead's 141 numbers. Sample: 2 of 290 Bygone films and 1 of 16 Three Pillars films.

**Worked (by eye, lead's judgement, no second reader):**
- Wave 3 and wave 4 slices scored 52 to 72.
- R-N3 90-second 480p test: the lead says it "looks clean" (21:32). Nobody else has checked it.

**Failed or weak:**
- Last film, Forget90: 6 real images in 396 shots. 61 of 141 reel-1 shots were filler from a build script. Filler shots matched the spoken line 0 of 12 times. Audit 5 (by eye): 23 of 60 picture-to-word matches.
- Audit 3: the director never reads the script.
- R-N3 test: 92 shots, 71 use a picture, only 21 different pictures. The top three appear 12 times each. 12 of 22 pictures get the same default box. One is described as "a gourd-shaped vessel"; it is a seated figure seen from behind.
- Regression (TEHUTI, 12:37): scores rise, then fall. Root cause not confirmed.
- Ambi, 08:03: the one-minute-three-second depiction "is very weak". Ambi, 08:44: "too much shit on the screen at once", sound effects "a mess".
- Ambi said the extra agent spend was useless and the jj-potion thread already does this work (MUNGURA, 21:42).
- Ambi's figures "82 to 50" and "75 to 50" appear in no receipt (lead, 12:09).

**Not tested:** frames from bench pieces B1 to B3 and M_B1 to M_B3; motion check on new bench files; voice in any Potion clip; the 1080p speed target; anything on a real phone; the 20:30 picture-naming fix in any render; the worker's map spec.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan (60 s, 0.008751 US). The R-N3 test is a Potion render and is not in these counts.
- `juju make` render: 4.4 seconds per film second, one chunk at a time. 720p needs 12 fps.
- Lead measured a 32.5-minute film at 720p: about 24.5 minutes of render, about 50 minutes for the whole job.
- Any stage edit re-renders the whole film (cache key hashes the whole stage file, from code).
- 1080p uses a slow x264 setting. Estimated 45 to 60 minutes on this Mac.
- Speed fixes, lead's ranking (Estimated, none applied): one check pass; 1080p to a fast setting; rented many-core boxes.
- Pictures: 65 harvested, 22 used in the R-N3 test, 43 unused. The R-N3 script has 212 shots; 185 ask for a picture; none names which one.
- Juju's code has no lit book-page quote in the current director, no blurred-panel rule, and no "act or stand-in" picture role (lead's word search, not run).

## Web app and rooms

- 25 rooms are drawn.
- Web suite: no run recorded since 5 Dec. Not tested on the current head.

## Mac app and APK

- 1 APK built. No record of a shipped build.
- Release lock stays closed until both suites pass on one build.
- Phone suite: not tested since 5 Dec. Nothing on a real phone.
- No Mac app build is named in the messages.
- Latest commit on main: e75e1b46 (5 Dec 23:06). Its message claims 71 of 71 tests. Not checked here.
- Pull requests: 5 open (29 to 33), 19 merged, 9 closed. PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.

## Agents running now

- Live agent page: no answer. Other running agents are unknown.
- Lead: the 16 REAV readers finished by 23:41. The final check is in and corrections are applied (23:56).
- Eight Neon agents stopped at 20:54 (lead) and 21:42 (MUNGURA). Their half-written picture maps are unread.
- MUNGURA: last log 21:42. Judges a render only when Ambi pastes its file path.
- TEHUTI: last log 20:54. Watcher stopped.
- jj-potion thread: lead reports it is working on Ambi's list (leaf zoom, lighter bar font, caption timing, four dark loops, lower breath sounds). Status unknown.
- Map spec from the worker (19:27): no later status.
- Another thread's Run #11: last state 09:09. Current state unknown.

## Money spent on services

- DeepSeek: 7,287 ok, 23 refused or failed; last ok 29 Nov 02:25 EAT; $11.1336.
- OpenRouter: 5,574 ok, 49 refused or failed; last ok 28 Nov 18:45 EAT; $12.368.
- Google: 120 ok, 16 refused or failed; last ok 28 Nov 22:22 EAT; $8.7024.
- Inworld: 654 ok, 41 refused or failed; last ok 6 Dec 21:49 EAT; $6.7142.
- WaveSpeed: 6 ok, 2 refused or failed; last ok 25 Nov 11:24 EAT; $0.288.
- Unsettled: 0 ok, 9 refused or failed; $0.1365. Lead-test: 0 ok, 3 refused or failed; $0.00.

Total: $39.3427 over 13,784 calls. No balance or spending cap is in the facts. The Neon runs (20:19 to 20:54, and 22:59 to 23:41) and the local transcription are not in the ledger. No cost was given.

## Broken, blocked or open

- Picture-to-word match: 23 of 60 on the last film. Fix plan sent at 20:30. Not confirmed by the thread. No render since has been checked against the words.
- Regression: root cause not confirmed. No pinned baseline. No decision rows for 3 to 6 Dec.
- Ken Burns: Wave 5 and Run 10 prompts ask for a 1.00 to 1.09 push on still plates. The King canon forbids this on stills (lead, 12:13; MUNGURA, 12:15).
- Sound effects: the R-N1 v2 receipt shows 26 cues placed. The code caps at 4.
- Text share: the code enforces 22%. The receipt has no text-share field. Not measured.
- King lexicon: source video title differs from the harvested video's title. No second harvest on disk.
- Belief file: code does not read it (lead, 12:36). The 6 Dec request to turn on LOT mystic language is not found in user turns (TEHUTI).
- Map spec: not rendered. Next step: one 10-second 360p take, then the motion check.
- Juju Bench: six files designed. Not started.
- Ledger: 35-call and 14,404-call readings, cause unknown.
- Wave 4 slice 02: covers 00:44 to 01:28, not the 45 to 90 s brief. Lead suspects the slice generator.
- Y's B3 crop: loses the Ori crown.
- Juju's script seat says to pay off inside 12 seconds (lead, REAV study). Three Pillars holds one promise for 28 minutes.

## Waiting on Ambi

1. Ambi's wellbeing: he said the work made him feel suicidal (MUNGURA, 21:42). The lead asked on 21:32 whether he is safe. No answer is recorded. Ask him how he is before any work talk.
2. Watch the 90-second R-N3 480p test once and name the worst thing in it.
3. Decide the lead's proposal (21:47): freeze, ship the test as a 10-minute 720p chapter, then approve or edit. No decision recorded.
4. Agent spend: he called it useless (21:42). No rule has been set since.
5. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
6. Go-ahead for the Juju Bench build. None recorded.
7. Choose among TEHUTI's three fixes: pin a measured baseline, restore the decision rows, wire the beliefs.
8. Run #11's 08:44 instruction "execute, dont wait for my confirmation": no reply recorded.
9. Confirm or reject four locked calls; decide five lexicon calls; rule on small text over a big word; rights on the Nighthawks (1942) images.
10. Say "send it" for the lead's six-line note to the jj-potion thread with the feeling-tag recommendation for the picture picker. The lead has not sent it.
























































# Sheet of 22:04 EAT, Sun 06 Dec 2026

## Changed since the last sheet

- Now 22:04 EAT, Sun 6 Dec 2026. The last sheet was written at 20:03.
- Paid calls: 13,784 (was 13,728). Spend: $39.3427 (was $38.4989). The rise is all Inworld: 654 ok, last ok 6 Dec 21:49 EAT.
- Mac load (1, 5, 15 min): 4, 4, 5. At 20:03 it was 5, 6, 8.
- At 20:54 the lead stopped all eight Neon agents and the 15-minute watcher. MUNGURA confirmed at 21:42 that the watcher's cron was deleted.
- Six read-only Neon audits reported into the speed audit folder. Audit 3 (director and images) and audit 5 (frames against words) are in.
- At 20:26 the lead made a 90-second, 480p test of chapter 1 of the new film "Why The Kindest People Turn Cold" (R-N3). The lead reports it passed its own checks and "looks clean" (21:32). Nobody else has checked it.
- At 20:30 the lead sent its fix plan to the jj-potion thread, after Ambi said "send it". The thread has not confirmed it.
- The lead built a picture-map checker and a frame puller, and tested both. Neither is in use.
- At 21:47 the lead proposed: freeze everything, ship the 90-second test as a 10-minute chapter at 720p, then Ambi approves or edits. No decision is recorded.
- Commits, pull requests, film runs, rooms, skills, decisions and code size are unchanged.
- The live agent page did not answer. Agent transcripts written in the last 10 minutes: 0.

## What worked and what failed

**Worked (measured):**
- R-N1 v2 receipt: blind score 87.8, frozen 4.97%, frame fill 25.1%. The lead says these match the receipt. Not re-run.
- The six King canon text files match the reference harvest byte for byte (MUNGURA, 12:15).
- Picture-map checker: failed a deliberately bad map and passed a good one. Two cases only (lead, 20:48). Not run on the 67 pictures.
- Frame puller: 31 frames with their lines in 1.5 s on a 90-second test (lead, 20:48).

**Worked (by eye, lead's judgement, no second reader):**
- Wave 3 and wave 4 slices scored 52 to 72.

**Failed or weak:**
- Last film, Forget90: 6 real images in 396 shots (counted). 61 of 141 reel-1 shots were filler from the one-off build script, which cut long shots in two and filled the rest from 8 stock drawings. Filler shots scored 0 of 12 for matching the spoken line; uncut shots scored 14 of 18 (lead, counted).
- Audit 5, judged by eye: 23 of 60 picture-to-word matches. 16 of 30 frames were unrelated. Lead agrees on two frames.
- Audit 3: the director never reads the script, and the script names no picture (TEHUTI, 20:32).
- R-N3 test: 92 shots, 71 use a picture, only 21 different pictures. The top three appear 12 times each. 12 of 22 pictures got the same default box for "important part". One is described as "a gourd-shaped vessel"; it is a seated figure seen from behind.
- Ambi said the extra agent spend was useless and that the jj-potion thread already does this work (MUNGURA, 21:42).
- Regression (TEHUTI, 12:37): scores rise, then fall. Root cause not confirmed.
- Ambi, 08:03: the one-minute-three-second depiction "is very weak". Ambi, 08:44: "too much shit on the screen at once", and the sound effects "a mess".
- Ambi's figures "82 to 50" and "75 to 50" appear in no receipt (lead, 12:09).

**Not tested:** frames from bench pieces B1 to B3 and M_B1 to M_B3; motion check on new bench files; voice in any Potion clip; the 1080p speed target; anything on a real phone; the 19:27 map spec; the 20:30 picture-naming fix in any render.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. None since 25 Nov. Newest DONE: strip-japan (25 Nov 08:34, 60 s, 0.008751 US). The R-N3 test is a Potion render and is not in these counts.
- `juju make` render: 4.4 seconds per film second, 5.4 fps, one chunk at a time. 720p needs 12 fps (last sheet, from disk).
- Measured by lead: a 32.5-minute film at 720p rendered its three reels in 555, 488 and 429 s (about 24.5 min). The whole job took about 50 min, including four re-reads of the finished film (6 min 23 s).
- Any stage edit re-renders the whole film. The cache key hashes the whole stage file (lead, from code). Practice renders at 360p: 1 of 141 shots reused at 720p (Measured).
- 1080p uses the slow x264 setting. The lead estimates 2 to 3 times slower, about 45 to 60 min on this Mac (Estimated).
- Speed fixes, lead's ranking (Estimated, none applied): one check pass (about 5 min per 30-minute film); 1080p to the fast setting (15 to 20 min); rented many-core boxes (3 to 5 min for a 30-minute 1080p film). The lead said on 20:30 to keep two Chrome windows, not four.
- Pictures: 65 harvested on disk, 22 used in the R-N3 test, 43 unused. The thread had 20 paintings and 2 maps ready. The R-N3 script has 212 shots; 185 ask for a picture; none names which one.
- Potion render speed unconfirmed. The lead's 10:22 report says some speeds are missing from the benchmark ledger.
- Counts: 61,446 lines of Rust in 16 crates; 60 skills; 25 rooms; 35 decisions; 1 APK built.

## Web app and rooms

- 25 rooms are drawn.
- Last web suite: 5 Dec 15:02, 153 pass, 2 fail, 3 blocked. Not re-run. Not confirmed green on one head.
- The published web build still offers Kingdoms (5 Dec 14:35). Not updated.

## Mac app and APK

- 1 APK built. No record of a shipped build. The release lock stays closed until both suites pass on one build.
- Last phone suite: 5 Dec 15:48, 155 pass, 0 fail. Nothing on a real phone.
- No Mac app build is named in the messages.
- Latest commit on main: e75e1b46 (5 Dec 23:06). Its message claims 71 of 71 tests. Not checked here.
- Pull requests: 5 open (29 to 33), 19 merged, 9 closed. PRs 30 to 33 show a failing check; PR 29 is mixed. PR 31 adds 51,578 lines.

## Agents running now

- Live agent page: no answer. Other running agents are unknown.
- Lead: stopped all eight Neon agents at 20:54. Their reports are in the speed audit folder. Half-written picture maps from them are unread. Last report 21:47.
- MUNGURA: in progress, last log 21:42. Judges a render only when Ambi pastes its file path.
- TEHUTI: in progress, last log 20:54. Watcher stopped.
- jj-potion thread: the lead reports it is working on Ambi's list (leaf zoom, lighter bar font, caption timing, four dark loops, lower breath sounds). Status unknown.
- Worker: map spec delivered 19:27. No later status.
- Another thread's Run #11: last state 09:09. Current state unknown.

## Money spent on services

- DeepSeek: 7,287 ok, 23 refused or failed; last ok 29 Nov 02:25 EAT; $11.1336.
- OpenRouter: 5,574 ok, 49 refused or failed; last ok 28 Nov 18:45 EAT; $12.368.
- Google: 120 ok, 16 refused or failed; last ok 28 Nov 22:22 EAT; $8.7024.
- Inworld: 654 ok, 41 refused or failed; last ok 6 Dec 21:49 EAT; $6.7142.
- WaveSpeed: 6 ok, 2 refused or failed; last ok 25 Nov 11:24 EAT; $0.288.
- Unsettled: 0 ok, 9 refused or failed; no ok call; $0.1365.
- Lead-test: 0 ok, 3 refused or failed; no ok call; $0.00.

Total: $39.3427 over 13,784 calls. No balance or spending cap is in the facts. Neon runs (20:19 to 20:54) are not in the ledger and no cost was given.

## Broken, blocked or open

- Picture-to-word match: 23 of 60 on the last film. The fix was sent at 20:30. Not confirmed by the thread. No render since has been checked against the words.
- Regression: root cause not confirmed. No pinned baseline. No decision rows for 3 to 6 Dec.
- Ken Burns: Wave 5 and Run 10 prompts ask for a 1.00 to 1.09 push on still plates. The King canon forbids this on stills (lead, 12:13; MUNGURA, 12:15).
- Sound effects: the R-N1 v2 receipt shows 26 cues placed. The code caps at 4.
- Text share: the code enforces 22%. The R-N1 v2 receipt has no text-share field. Not measured.
- King lexicon: source video title differs from the harvested video's title. No second harvest on disk.
- Belief file: code does not read it (lead, 12:36). The 6 Dec request to turn on LOT mystic language is not found in user turns (TEHUTI).
- Map spec: not rendered.
- Juju Bench: six files designed. Not started.
- Ledger: 35-call and 14,404-call readings, cause unknown.
- Wave 4 slice 02: covers 00:44 to 01:28, not the 45 to 90 s brief. Lead suspects the slice generator.
- Y's B3 crop: loses the Ori crown.
- Test suites: web and phone results are from 5 Dec and not re-run.

## Waiting on Ambi

1. Ambi's wellbeing: after he said the work made him feel suicidal, the lead asked on 21:32 whether he is safe. He has not answered (lead, MUNGURA 21:42). Ask him how he is before any work talk.
2. Watch the 90-second R-N3 480p test once and name the worst thing in it.
3. Decide the lead's proposal: freeze, ship the test as a 10-minute 720p chapter, then approve or edit. Not recorded.
4. Agent spend: he called it useless (21:42). No rule has been set since.
5. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
6. Go-ahead for the Juju Bench build (spec 10:22). None recorded.
7. Choose among TEHUTI's three fixes: pin a measured baseline, restore the decision rows, wire the beliefs.
8. Run #11's 08:44 instruction to "execute, dont wait for my confirmation": no reply recorded.
9. Confirm or reject four locked calls; decide five lexicon calls; rule on small text over a big word; rights on the Nighthawks (1942) images.

























































# Sheet of 20:03 EAT, Sun 06 Dec 2026

## Changed since the last sheet

- Now 20:03 EAT, Sun 6 Dec 2026. The last sheet was written at 18:02.
- Mac load (1, 5, 15 min): 5, 6, 8. At 18:02 it was 4, 14, 28.
- New agent message: a worker, at 19:27, wrote a 12-point starting spec for a black-and-white map film, with desktop windows and a cursor. The worker says the numbers are starting values, judged and not measured. Nothing has been built or rendered from it.
- Commits, pull requests, film runs, the paid-call ledger, rooms, skills, decisions and code size are unchanged.
- Agent transcripts written in the last 10 minutes: 0. The live agent page did not answer, so running agents are unknown.

## What worked and what failed

**Worked (measured):**
- R-N1 v2 receipt: blind score 87.8, frozen 4.97%, frame fill 25.1%. The lead says these match the receipt. Not re-run.
- The six King canon text files match the reference harvest byte for byte (MUNGURA, 12:15).

**Worked (by eye, the lead's judgement, no second reader):**
- Wave 3 and wave 4 slices scored 52 to 72.

**Failed or weak:**
- Repeated holds and small labels in waves 3 and 4. Three freezes in wave 4 slice 05 are suspects, not measurements (lead).
- Regression (TEHUTI, 12:37, in progress): scores rise, then fall. TEHUTI counts five cases since late November. One Red Seal critic score went 50, 64, 70 while its render measured 93.5% frozen. A Potion frozen share fell from 58.1% to 42.8%, but three shots stayed at 79 to 84%. TEHUTI's inferred cause: each round rebuilds the whole artifact, the gate is one fresh judged score, and no measured baseline is pinned. No root cause is confirmed. The decision log's last row is 2 Dec 14:07, so 3 to 6 Dec has no keep-or-revert rows.
- Ambi, 08:03: the one-minute-three-second depiction "is very weak". Ambi, 08:44: "too much shit on the screen at once… random lines shapes and blinking", and sound effects "a mess".
- Ambi's figures "82 to 50" and "75 to 50" appear in no receipt (lead, 12:09).

**Not tested:**
- No frames rendered from bench pieces B1 to B3 or M_B1 to M_B3 to video.
- No motion check on the new bench files.
- No voice in any Potion clip.
- The 1080p speed target has not run.
- Nothing has run on a real phone.
- The 19:27 map spec has no render.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. No film run since 25 Nov.
- Newest DONE: strip-japan (25 Nov 08:34, 60 s, 0.008751 US).
- Newest FAILED: proof12c (25 Nov 09:47, stopped at render and mix).
- Newest HOLD: ottoman12f (25 Nov 11:25, stopped at pictures and form).
- Render: 4.4 seconds per film second, 5.4 fps, one chunk at a time. The 720p need is 12 fps (lead, from disk).
- Potion speed is unconfirmed. The last sheet gave Loop 2 at 114.2 fps and a best of 156.0 fps. The lead's 10:22 report says some speeds are missing from the benchmark ledger.
- Counts: 61,446 lines of Rust in 16 crates; 60 skills; 25 rooms; 35 decisions; 1 APK built.

## Web app and rooms

- 25 rooms are drawn.
- Last web suite: 5 Dec 15:02, 153 pass, 2 fail, 3 blocked. Not re-run. Not confirmed green on one head.
- The published web build still offers Kingdoms (5 Dec 14:35). Not updated.

## Mac app and APK

- 1 APK built. No record of a shipped build. The release lock stays closed until both suites pass on one build.
- Last phone suite: 5 Dec 15:48, 155 pass, 0 fail. Nothing on a real phone.
- No Mac app build is named in the messages.
- Latest commit on main: e75e1b46 (5 Dec 23:06). Its message claims 71 of 71 tests. Not checked here.
- Pull requests: 5 open (29 to 33), 19 merged, 9 closed. PRs 30 to 33 show a failing check. PR 29 is mixed. PR 31 adds 51,578 lines.

## Agents running now

- The live agent page did not answer. Other running agents are unknown.
- Lead: last Juju report 10:22 (Juju Bench design spec). Last read-only report 12:36.
- MUNGURA: audit delivered 12:15, status complete.
- TEHUTI: regression report delivered 12:37, status in progress. Belief-log location not confirmed.
- Another thread's Run #11: last state 09:09, two sub-agents running. No assistant reply recorded. Current state unknown.
- Worker: map spec delivered 19:27. No later status recorded.

## Money spent on services

Paid calls, from the test ledger (ok / refused or failed; last ok; spend):
- DeepSeek: 7,287 / 23; 29 Nov 02:25 EAT; $11.1336
- OpenRouter: 5,574 / 49; 28 Nov 18:45 EAT; $12.368
- Google: 120 / 16; 28 Nov 22:22 EAT; $8.7024
- Inworld: 598 / 41; 06 Dec 14:49 EAT; $5.8704
- WaveSpeed: 6 / 2; 25 Nov 11:24 EAT; $0.288
- Unsettled: 0 / 9; no ok call; $0.1365
- Lead-test: 0 / 3; no ok call; $0.00

Total: $38.4989 over 13,728 calls. No current balance or spending cap is in the facts. The 29 Neon medium sub-agent runs have no stated cost and are not in the ledger. The cause of the earlier 35-call and 14,404-call readings is unknown.

## Broken, blocked or open

- **Regression:** root cause not confirmed. No pinned baseline. No decision rows for 3 to 6 Dec.
- **Ken Burns:** Wave 5 and Run 10 prompts ask for a 1.00 to 1.09 push on still plates. The King canon forbids that on stills (lead, 12:13; MUNGURA, 12:15).
- **Sound effects:** the R-N1 v2 receipt shows 26 cues placed. The code caps at 4 (agent check). The cap was not applied on that path.
- **Text share:** the code enforces 22%. The R-N1 v2 receipt has no text-share field. Not measured.
- **King lexicon:** its source video title differs from the harvested video's title. The citation needs fixing. No second King harvest is on disk, and no second-pass artifact from Fable 5.2 was found.
- **Belief file:** Juju code does not read the LOT belief file (lead, 12:36). The Dec 6 request to turn on LOT mystic language is not found in user turns (TEHUTI).
- **Map spec:** not rendered. The worker says it follows the B&W brief, which overrides the older parchment canon.
- **Juju Bench:** six files designed (collector, sources, ledger, rules, CLI, page). Not started. No go-ahead recorded.
- **Ledger:** earlier 35-call and 14,404-call readings, cause unknown.
- **Wave 4 slice 02:** covers 00:44 to 01:28, not the 45 to 90 s brief. The lead suspects the slice generator.
- **Y's B3 crop:** loses the Ori crown.
- **Test suites:** web and phone results are from 5 Dec and not re-run.

## Waiting on Ambi

1. Confirm or reject four locked calls the red-seal treatment attributes to him. No message from him records them.
2. Decide five lexicon calls: holds up to 16.5 s, flat colour filling half the frame, a blank screen on purpose, sound at sentence ends, and simple stick drawings.
3. Rule on small text stacked over a big word. The canon bans it; the lab brief allows it.
4. Rights decision on the Nighthawks (1942) images in both bench B3 pieces. Still in copyright.
5. Go-ahead for the Juju Bench build (spec delivered 10:22). None recorded.
6. Go-ahead for the map spec: one 10-second 360p render, then a motion check. None recorded.
7. Choose among TEHUTI's three fixes: pin a measured baseline, restore the missing decision rows, and wire the beliefs.
8. Run #11's 08:44 instruction to "execute, dont wait for my confirmation": no reply or status recorded since.


























































# Sheet of 18:02 EAT, Sun 06 Dec 2026

## Changed since the last sheet

- Now 18:02 EAT, Sun 6 Dec 2026. The last sheet was written at 16:00.
- Mac load (1, 5, 15 min): 4, 14, 28 (was 4, 4, 7). The 5 and 15 minute figures rose.
- Paid-call ledger, pack figures, PRs, rooms, skills, decisions and code size are unchanged from the last sheet.
- Film runs, commits and attempts are unchanged. No new film run since ottoman12f (25 Nov 11:25).
- Agent transcripts written in the last 10 minutes: 0.
- The live agent page still did not answer. Running agents are unknown.
- No new agent message is recorded after the last sheet. The last messages are MUNGURA's 10:22 and 12:15 reports and TEHUTI's 12:37 report.
- Corrected: the last sheet said Inworld answers again, 598 ok. That is still the current count.

## What worked and what failed

**Worked (measured):**
- Wave 2 frozen share 38.9%. Loudness −14.2 LUFS (lead; peak not checked).
- Chunk-report data exists for 69 chunks (lead, read from disk).
- The six text files of the reference canon match the reference harvest byte for byte (agent check, 12:15).
- R-N1 v2 receipt: blind score 87.8, frozen 4.97%, fill 25.1%. Numbers match the receipt. Not re-run.

**Worked (by eye, lead's judgement, no second reader):**
- Wave 3 slices 01 to 05: 58, 66, 62, 66, 66.
- Wave 4 slices 01 to 05: 52, 62, 62, 62, 72.
- Blind judge: Board Y 73.3, X 70.7. Narrow; rests mostly on M_B2. Judge A: Y 72.7, X 69.7, low confidence.

**Failed or weak (lead, by eye):**
- Repeated holds and small labels in waves 3 and 4. Three freezes in wave 4 slice 05 are suspects, not measurements.
- Wave 4 slice 02 covered 00:44 to 01:28, not the 45 to 90 s brief. The lead suspects the slice generator.
- Wave 3 slice 03 timestamps read 89 to 133 s, not 90 to 135 s.
- Y's B3 crop loses the Ori crown.
- Both B3 pieces use *Nighthawks* (1942), still in copyright. Rights check needed.

**Corrected:** wave 1 mean. The header said 73.6. The lead's table adds to 77.6 (09:00).

**Regression (TEHUTI, 12:37, in progress):** scores rise, then fall. This has appeared five times since late November. A Red Seal critic score rose 50, 64, 70 while the RN1 v3 render measured 93.5% frozen. A Potion loop's frozen share fell 58.1% to 42.8%, but M02, M03 and M08 stayed at 79 to 84%. TEHUTI's inferred cause: each round rebuilds the whole artifact, the gate is one fresh judged score, and no measured baseline is pinned. TEHUTI's report did not confirm a root cause. The decision log's last row is 2 Dec 14:07, so 3 to 6 Dec has no keep-or-revert rows.

**Not tested:** no frames rendered from B1 to B3 or M_B1 to M_B3 to video. No `motionqa` run on the new bench files. No voice in any Potion clip. The 1080p speed target has not run. Nothing has run on a real phone.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD.
- Newest DONE: strip-japan (25 Nov 08:34, 60 s, 0.008751 US).
- Newest FAILED: proof12c (25 Nov 09:47, stopped at render and mix).
- Newest HOLD: ottoman12f (25 Nov 11:25, stopped at pictures and form).
- Potion speed: Loop 2 at 114.2 fps; best 156.0 fps. The 1080p target of 120 fps is untested.
- Render ran one chunk at a time: 4.4 s per film second, 5.4 fps. The 720p need is 12 fps (lead, from disk).
- Counts: 61,446 lines of Rust in 16 crates; 60 skills; 25 rooms; 35 decisions; 1 APK built.
- Red-seal hook, round 1: ITERATE 5.5 of 10. No newer result.
- Pull requests: 5 open (29 to 33), 19 merged, 9 closed. PRs 30 to 33 show a failing check. PR 29 is mixed. PR 31 adds 51,578 lines.

## Web app and rooms

- The published web build still offers Kingdoms (14:35 Dec 5). Not updated.
- The Kingdoms borders step is not ported. Paused in 0.5.1.
- The 0.5.1 web build was made at 15:16 Dec 5. Not released.
- Last web suite (15:02 Dec 5): 153 pass, 2 fail, 3 blocked. Not re-run. Not green on one head.

## Mac app and APK

- APK 0.5.1 built 15:16 Dec 5. Not shipped. The release lock stays closed until both suites pass on one build.
- Phone suite (15:48 Dec 5): 155 pass, 0 fail. Nothing on a real phone.
- No Mac app build is named in the messages.
- Latest commit on main: e75e1b46 (05 Dec 23:06). Its message claims 71 of 71 tests. That is the commit's claim, not checked here.

## Agents running now

- Lead: last report 12:36 (read-only reads on another thread). Last Juju report 10:22 (Juju Bench design spec).
- MUNGURA: audit delivered 12:15, status complete. Design spec delivered 10:22; build not started.
- TEHUTI: regression report delivered 12:37, status in progress. Belief-log location not confirmed.
- Another thread's Run #11: live at 09:09 with two sub-agents running. No assistant reply recorded. Current state unknown.
- Live agent page did not answer. Other running agents unknown.

## Money spent on services

Paid calls, from the test ledger (ok / failed; last ok; spend):
- DeepSeek: 7,287 / 23; 29 Nov 02:25 EAT; $11.1336
- OpenRouter: 5,574 / 49; 28 Nov 18:45 EAT; $12.368
- Google: 120 / 16; 28 Nov 22:22 EAT; $8.7024
- Inworld: 598 / 41; 06 Dec 14:49 EAT; $5.8704
- WaveSpeed: 6 / 2; 25 Nov 11:24 EAT; $0.288
- Unsettled: 0 / 9; no ok call; $0.1365
- Lead-test: 0 / 3; no ok call; $0.00
- Total: $38.4989 over 13,728 calls.

The ledger is unchanged from the last sheet. No current balance or spending cap is in the facts. The 29 Neon medium sub-agent runs have no stated cost and are not in the ledger.

## Broken, blocked or open

- **Ledger:** 13,728 calls. Cause of the earlier 35-call and 14,404-call readings is unknown.
- **Juju Bench:** six files designed (collector, sources, ledger, rules, CLI, page). Not started. No go-ahead recorded.
- **Missing figures:** the build receipt and the Pinterest timing file are not on disk. Loop 1 and 2 speeds (34.9 and 162.8 fps) are not in the benchmark ledger. Drop them (lead, 10:22).
- **Comparisons:** 62.0 and 83.6 use different judging methods. "37x faster" compares 794 s with 21 s, different jobs. Salience 84.3 vs 83.2 cannot separate good from bad (lead, 10:22).
- **Neon vs Opus:** no winner. Gaps of 3.0 and 2.6 sit inside a 66 to 80 spread.
- **Ken Burns:** Wave 5 and Run 10 prompts specify a 1.00 to 1.09 push on still plates. The reference canon forbids that on stills (lead's reading, 12:13).
- **Sound effects:** the R-N1 v2 receipt shows 26 cues placed. The code caps at 4 (agent check). The cap was not applied on that path.
- **Text share:** the code enforces 22% (agent check). The R-N1 v2 receipt has no text-share field. Not measured.
- **Lexicon source:** its reference video title differs from the harvested video's title. The citation needs fixing.
- **Second pass:** no second King harvest found on disk. A second-pass diff cannot be done.
- **Unreconciled numbers:** Ambi's 82 to 50 and 75 to 50 figures appear in no receipt (lead, 12:09).
- **Belief log:** Juju code does not read the LOT belief file (agent check, 12:36). The belief file's location is not confirmed in TEHUTI's report.
- **Wave 4 slice 02:** coverage gap, see above.
- **Regression:** root cause not confirmed. No pinned baseline. No decision rows for 3 to 6 Dec.
- **Web suite:** not green on one head. Kingdoms still offered on the published build.

## Waiting on Ambi

1. Confirm or reject the four locked calls the red-seal treatment attributes to him. No message from him records them.
2. Decide five lexicon calls: holds up to 16.5 s, flat colour filling half the frame, a blank screen on purpose, sound at sentence ends, and simple stick drawings.
3. Rule on small text stacked over a big word. The canon bans it; the lab brief allows it.
4. Rights decision on the *Nighthawks* images in both bench B3 pieces.
5. Standing instruction from Run #11 (08:44): keep sound effects minimal, cut on-screen load by 90%, and "execute, dont wait for my confirmation." No reply recorded since.
6. Bench build: spec delivered 10:22. Waiting on a go-ahead.



























































# Sheet of 16:00 EAT, Sun 06 Dec 2026

## Changed since the last sheet

- Now 16:00 EAT, Sun 6 Dec 2026. The last sheet was written at 13:11.
- The paid-call ledger has changed. It now reads 13,728 calls and $38.4989 in all. The old reading of 35 calls and $0.9080 is superseded. The "?" service (−$1.50) is gone. Neither ledger explains the change.
- Inworld answers again: 598 ok, last ok 06 Dec 14:49 EAT. The last sheet read 22 ok, last ok 11:55.
- Attempts: 581 kept (was 580). 76 reverted and 52 inconclusive are unchanged.
- Mac load (1, 5, 15 min): 4, 4, 7 (was 5, 5, 5).
- The live agent page still did not answer.
- The last agent message on record is TEHUTI's report at 12:37.
- No new film run since ottoman12f (25 Nov 11:25). Pull requests, rooms, skills, decisions and code size are unchanged.

## What worked and what failed

**Worked (measured):**
- Wave 2 frozen share 38.9%. Loudness −14.2 LUFS (lead; peak not checked).
- Chunk-report data exists for 69 chunks (lead, read from disk).
- The six text files of the reference canon match the reference harvest byte for byte (agent check, 12:15).
- R-N1 v2 receipt: blind score 87.8, frozen 4.97%, fill 25.1%. Numbers match the receipt. Not re-run.

**Worked (by eye, lead's judgement, no second reader):**
- Wave 3 slices 01 to 05: 58, 66, 62, 66, 66.
- Wave 4 slices 01 to 05: 52, 62, 62, 62, 72.
- Blind judge: Board Y 73.3, X 70.7. Narrow; rests mostly on M_B2. Judge A: Y 72.7, X 69.7, low confidence.

**Failed or weak (lead, by eye):**
- Repeated holds and small labels in waves 3 and 4. Three freezes in wave 4 slice 05 are suspects, not measurements.
- Wave 4 slice 02 covered 00:44 to 01:28, not the 45 to 90 s brief. The lead suspects the slice generator.
- Wave 3 slice 03 timestamps read 89 to 133 s, not 90 to 135 s.
- Y's B3 crop loses the Ori crown.
- Both B3 pieces use *Nighthawks* (1942), still in copyright. Rights check needed.

**Corrected:** wave 1 mean. The header said 73.6. The lead's table adds to 77.6 (09:00).

**Regression report (TEHUTI, 12:37, in progress):** scores rise, then fall. This has appeared five times since late November. A Red Seal critic score rose 50, 64, 70 while the RN1 v3 render measured 93.5% frozen. A Potion loop's frozen share fell 58.1% to 42.8%, but M02, M03 and M08 stayed at 79 to 84%. The agent's inferred cause: each round rebuilds the whole artifact, the gate is one fresh judged score, and no measured baseline is pinned. The day log says the root cause was not confirmed. The decision log's last row is 2 Dec 14:07, so 3 to 6 Dec has no keep-or-revert rows.

**Not tested:** no frames rendered from B1 to B3 or M_B1 to M_B3 to video. No `motionqa` run on the new bench files. No voice in any Potion clip. The 1080p speed target has not run. Nothing has run on a real phone.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD.
- Newest DONE: strip-japan (25 Nov 08:34, 60 s, 0.008751 US).
- Newest FAILED: proof12c (25 Nov 09:47, stopped at render and mix).
- Newest HOLD: ottoman12f (25 Nov 11:25, stopped at pictures and form).
- Potion speed: Loop 2 at 114.2 fps; best 156.0 fps. The 1080p target of 120 fps is untested.
- Render ran one chunk at a time: 4.4 s per film second, 5.4 fps. The 720p need is 12 fps (lead, from disk).
- Counts: 61,446 lines of Rust in 16 crates; 60 skills; 25 rooms; 35 decisions; 1 APK built.
- Red-seal hook, round 1: ITERATE 5.5 of 10. No newer result.
- Pull requests: 5 open (29 to 33), 19 merged, 9 closed. PRs 30 to 33 show a failing check. PR 29 is mixed. PR 31 adds 51,578 lines.

## Web app and rooms

- The published web build still offers Kingdoms (14:35 Dec 5). Not updated.
- The Kingdoms borders step is not ported. Paused in 0.5.1.
- The 0.5.1 web build was made at 15:16 Dec 5. Not released.
- Last web suite (15:02 Dec 5): 153 pass, 2 fail, 3 blocked. Not re-run. Not green on one head.

## Mac app and APK

- APK 0.5.1 built 15:16 Dec 5. Not shipped. The release lock stays closed until both suites pass on one build.
- Phone suite (15:48 Dec 5): 155 pass, 0 fail. Nothing on a real phone.
- No Mac app build is named in the messages.
- Latest commit on main: e75e1b46 (05 Dec 23:06). Its message claims 71 of 71 tests. That is the commit's claim, not checked here.

## Agents running now

- Lead: last report 12:36 (read-only reads on another thread). Last Juju report 10:22 (Juju Bench design spec).
- MUNGURA: audit delivered 12:15, status complete. Design spec delivered 10:22; build not started.
- TEHUTI: regression report delivered 12:37, status in progress. Belief-log location not confirmed.
- Another thread's Run #11: live at 09:09 with two sub-agents running. No assistant reply recorded. Current state unknown.
- Live agent page did not answer. Other running agents unknown.

## Money spent on services

Paid calls, from the new ledger (ok / failed; last ok; spend):
- DeepSeek: 7,287 / 23; 29 Nov 02:25 EAT; $11.1336
- OpenRouter: 5,574 / 49; 28 Nov 18:45 EAT; $12.368
- Google: 120 / 16; 28 Nov 22:22 EAT; $8.7024
- Inworld: 598 / 41; 06 Dec 14:49 EAT; $5.8704
- WaveSpeed: 6 / 2; 25 Nov 11:24 EAT; $0.288
- Unsettled: 0 / 9; no ok call; $0.1365
- Lead-test: 0 / 3; no ok call; $0.00
- Total: $38.4989

The new per-service figures replace the older ones. The last sheet's Anthropic line ($0.73) is not in this ledger. Its status is unknown. The 29 Neon medium sub-agent runs have no stated cost and are not in the ledger. No current balance or spending cap is in the facts.

## Broken, blocked or open

- **Ledger:** now 13,728 calls. The 35-call and 14,404-call readings are both superseded. Cause unknown.
- **Juju Bench:** six files designed (collector, sources, ledger, rules, CLI, page). Not started. No go-ahead recorded.
- **Missing figures:** the build receipt and the Pinterest timing file are not on disk. Loop 1 and 2 speeds (34.9 and 162.8 fps) are not in the benchmark ledger. Drop them (lead, 10:22).
- **Comparisons:** 62.0 and 83.6 use different judging methods. "37x faster" compares 794 s with 21 s, different jobs. Salience 84.3 vs 83.2 cannot separate good from bad (lead, 10:22).
- **Neon vs Opus:** no winner. Gaps of 3.0 and 2.6 sit inside a 66 to 80 spread.
- **Ken Burns:** Wave 5 and Run 10 prompts specify a 1.00 to 1.09 push on still plates. The reference canon forbids that on stills (lead's reading, 12:13).
- **Sound effects:** the R-N1 v2 receipt shows 26 cues placed. The code caps at 4 (agent check). The cap was not applied on that path.
- **Text share:** the code enforces 22% (agent check). The R-N1 v2 receipt has no text-share field. Not measured.
- **Lexicon source:** its reference video title differs from the harvested video's title. The citation needs fixing.
- **Second pass:** a second reviewer's artifact is not on disk. A second-pass diff cannot be done.
- **Unreconciled numbers:** Ambi's 82 to 50 and 75 to 50 figures appear in no receipt (lead, 12:09).
- **Belief log:** Juju code does not read the belief file of a separate script lane (agent check, 12:37).
- **Wave 4 slice 02:** coverage gap, see above.
- **Regression:** root cause not confirmed. No pinned baseline. No decision rows for 3 to 6 Dec.
- **Web suite:** not green on one head. Kingdoms still offered on the published build.

## Waiting on Ambi

1. Confirm or reject the four locked calls the red-seal treatment attributes to him. No message from him records them.
2. Decide five lexicon calls: holds up to 16.5 s, flat colour filling half the frame, a blank screen on purpose, sound at sentence ends, and simple stick drawings.
3. Rule on small text stacked over a big word. The canon bans it; the lab brief allows it.
4. Rights decision on the *Nighthawks* images in both bench B3 pieces.
5. Standing instruction from Run #11 (08:44): keep sound effects minimal, cut on-screen load by 90%, and "execute, dont wait for my confirmation." No reply recorded since.
6. Bench build: spec delivered 10:22. Waiting on a go-ahead.




























































# Sheet of 13:11 EAT, Sun 06 Dec 2026

## Changed since the last sheet

- The test ledger now reads 35 paid calls, $0.9080 in all. The last sheet read 4 calls and −$1.50. The ledger shows three services: "?" (4 calls, −$1.50), unsettled (9 calls, $2.2518) and inworld (22 calls, $0.1561). The last sheet's $43.675 across 14,404 calls is not in it. Cause not explained.
- Services answering: "?" 0 ok, 4 refused or failed. Unsettled 0 ok, 9 refused or failed. Inworld 22 ok, last ok 06 Dec 11:55 EAT.
- Mac load (1, 5, 15 min): 5, 5, 5 (was 6, 4, 5).
- Two read-only reports on other threads were posted at 12:15 and 12:37. Both are summarised below. Nothing in them was built or run here.
- No new film run since ottoman12f (25 Nov 11:25).
- Pull requests, attempts, rust, skills, rooms and decisions: unchanged.
- The live agent page still did not answer.

## What worked and what failed

**Worked (measured):**
- Wave 2 frozen share 38.9%. Loudness −14.2 LUFS (lead; peak not checked).
- Chunk-report data exists for 69 chunks (lead, read from disk).
- The six text files of the reference canon match the reference harvest byte for byte (agent check, 12:15).
- R-N1 v2 receipt: blind score 87.8, frozen 4.97%, fill 25.1% (agent, 12:09; numbers match its receipt; not re-run here).

**Worked (by eye, lead's judgement, not checked by a second reader):**
- Wave 3 slices 01 to 05: 58, 66, 62, 66, 66.
- Wave 4 slices 01 to 05: 52, 62, 62, 62, 72.
- Blind judge: Board Y won 73.3 vs 70.7. Narrow; rests mostly on M_B2. Judge A: Y 72.7, X 69.7, low confidence.

**Failed or weak (lead, by eye):**
- Repeated holds and small labels in waves 3 and 4. Three freezes in wave 4 slice 05 are suspects, not measured.
- Wave 4 slice 02 covered 00:44 to 01:28, not the 45 to 90 s brief. Lead suspects the slice generator.
- Wave 3 slice 03 timestamps read 89 to 133 s, not 90 to 135 s (measured from labels).
- Y's B3 crop loses the Ori crown.
- Both B3 pieces use *Nighthawks* (1942), still in copyright. Rights check needed (lead, 09:23).

**Corrected:** wave 1 mean. The header said 73.6; the lead's table adds to 77.6 (09:00).

**Regression report (agent, 12:37, "in progress"):** the glitch of scores rising then falling appears five times since late November. A Red Seal script critic score rose 50, 64, 70 while the RN1 v3 render (12:16 Dec 6) measured 93.5% frozen. Potion Loop 1 to Loop 2 frozen share fell 58.1% to 42.8%, but M02, M03 and M08 stayed at 79 to 84%. The agent's inferred cause: every round rebuilds the whole artifact, the gate is one fresh judged score, and no measured baseline is pinned. The day log says the root cause was not confirmed. The decision log's last row is 2 Dec 14:07, so Dec 3 to 6 has no keep-or-revert rows.

**Not tested:** no frames rendered from B1 to B3 or M_B1 to M_B3 to video. No `motionqa` run on the new bench files. No voice in any Potion clip. The 1080p speed target has not run. Nothing has run on a real phone.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD.
- Newest DONE: strip-japan (25 Nov 08:34, 60 s, 0.008751 US).
- Newest FAILED: proof12c (25 Nov 09:47, stopped at render and mix).
- Newest HOLD: ottoman12f (25 Nov 11:25, stopped at pictures and form).
- Potion speed: Loop 2 at 114.2 fps; best 156.0 fps. The 1080p target of 120 fps is untested.
- Lead's ranker reads 69 chunk reports. Render ran one chunk at a time: 4.4 s per film second, 5.4 fps. The 720p need is 12 fps (lead, from disk).
- Counts: 61,446 lines of Rust in 16 crates; 60 skills; 25 rooms; 35 decisions; 1 APK built.
- Attempts: 580 kept, 76 reverted, 52 inconclusive.
- Red-seal hook, round 1: ITERATE 5.5 of 10. No newer result.
- Pull requests: 5 open (29 to 33), 19 merged, 9 closed. PRs 30 to 33 show a failing check. PR 29 is mixed. PR 31 adds 51,578 lines.

## Web app and rooms

- The published web build still offers Kingdoms (14:35 Dec 5). Not updated.
- Kingdoms borders step is not ported; paused in 0.5.1.
- 0.5.1 web build made 15:16 Dec 5. Not released.
- Last web suite: 153 pass, 2 fail, 3 blocked (15:02 Dec 5). Not re-run. Not green on one head.

## Mac app and APK

- APK 0.5.1 built 15:16 Dec 5. Not shipped. Release lock stays closed until both suites pass on one build.
- Phone suite: 155 pass, 0 fail (15:48 Dec 5). Nothing on a real phone.
- No Mac app build named in the messages.

## Agents running now

- Lead: last report 12:36 (read-only reads on another thread). Last Juju report 10:22 (Juju Bench design spec).
- MUNGURA: audit delivered at 12:15, status complete. Design spec delivered at 10:22; build not started.
- TEHUTI: regression report delivered at 12:37, status in progress. Belief-log location not confirmed.
- Another thread's Run #11: live at 09:09 with two sub-agents running. No assistant reply recorded at the 12:09 read. Current state unknown.
- Live agent page did not answer. Other running agents unknown.

## Money spent on services

- The fresh ledger shows 35 calls, $0.9080 in all.
- "?": 4 calls, −$1.50. A negative spend, unexplained.
- Unsettled: 9 calls, $2.2518 recorded on refused or failed calls. Cause not explained.
- Inworld: 22 calls, $0.1561, all ok.
- The last sheet's per-service figures (DeepSeek $11.75, OpenRouter $13.01, Google $11.03, WaveSpeed $0.91, Anthropic $0.73, Inworld $5.98) are not in this ledger. Their status is unconfirmed. The two ledgers disagree.
- The 29 Neon medium sub-agent runs have no stated cost and are not in the ledger.
- No current balance or spending cap is in the facts.

## Broken, blocked or open

- **Ledger:** conflicts with the last sheet; cause unknown.
- **Juju Bench:** six files designed (collector, sources, ledger, rules, CLI, a page). Not started. No go-ahead message recorded.
- **Missing figures:** the build receipt and the Pinterest timing file are not on disk. Loop 1 and 2 speeds (34.9 and 162.8 fps) are not in the benchmark ledger; drop them (lead, 10:22).
- **Comparisons:** 62.0 and 83.6 use different judging methods. "37x faster" compares 794 s with 21 s, different jobs. Salience 84.3 vs 83.2 cannot separate good from bad (lead, 10:22).
- **Neon vs Opus:** no winner. Gaps of 3.0 and 2.6 sit inside a 66 to 80 spread.
- **Ken Burns:** the Wave 5 and Run 10 prompts specify a 1.00 to 1.09 push on still plates. The reference canon forbids that on stills (lead's reading, 12:13).
- **Sound effects:** the R-N1 v2 receipt shows 26 cues placed. The code caps at 4 (agent check). The cap was not applied on that path.
- **Text share:** the code enforces 22% (agent check). The R-N1 v2 receipt has no text-share field. Not measured.
- **Lexicon source:** its reference video title differs from the harvested video's title. The citation needs fixing.
- **Second pass:** a second reviewer's artifact is not on disk. A second-pass diff cannot be done.
- **Unreconciled numbers:** Ambi's 82 to 50 and 75 to 50 figures appear in no receipt (lead, 12:09).
- **Belief log:** Juju code does not read the belief file of a separate script lane (agent check, 12:37).
- **Wave 4 slice 02:** coverage gap, see above.
- **Web suite:** not green on one head. **Kingdoms:** still offered on the published build.
- **Power:** a power freeze on these runs to 2 January (lead, 19:40 Dec 5).

## Waiting on Ambi

1. Confirm or reject the four locked calls the red-seal treatment attributes to him. No message from him records them.
2. Decide five lexicon calls: holds up to 16.5 s, flat colour filling half the frame, a blank screen on purpose, sound at sentence ends, and simple stick drawings.
3. Rule on small text stacked over a big word. The canon bans it; the lab brief allows it.
4. Should Neon medium be the default for every sub-agent fleet? Asked 19:40 Dec 5; no answer.
5. Rights decision on the *Nighthawks* images in both bench B3 pieces.
6. Standing instruction from Run #11 (08:44): keep sound effects minimal, cut on-screen load by 90%, and "execute, dont wait for my confirmation." No reply recorded since.
7. Bench build: spec delivered 10:22. Waiting on a go-ahead.





























































# Sheet of 11:10 EAT, Sun 06 Dec 2026

## Changed since the last sheet

As of 11:10 EAT, Sun 06 Dec 2026. Covers 09:09 to 11:10 EAT.

- Pull requests: 5 open, 19 merged, 9 closed. Unchanged.
- Test ledger: now 4 paid calls, −$1.50 in all, shown under "?" with no service name. This does not fit the last sheet's 14,404 calls and $43.675. The ledger is not trusted until explained.
- Services answering: "?" 0 ok, 4 refused or failed. No other service listed.
- Mac load (1, 5, 15 min): 6, 4, 5 (was 3, 4, 6).
- Attempts, films, commits, libraries and rust counts: unchanged from the last sheet.
- The live agent page did not answer. Running agents are unknown.
- The lead posted about 25 reports from 09:12 to 10:22 on the Potion track: wave 3 and 4 slice scores, B1–B3 and M_B1–M_B3 bench files, a blind judge verdict (Board Y won, 73.3 vs 70.7, by eye), and a Juju Bench design spec.
- Juju Bench spec (lead, 10:22): six files planned in `bench/`. Not started. The day log says no files were changed.

## What worked and what failed

**Worked (measured):**
- Wave 2 frozen share 38.9% (lead, measured, 09:00). Still true from the last sheet.
- Wave 2 loudness −14.2 LUFS (lead, measured). Peak not checked.
- Chunk-report data exists for 69 chunks (lead, 10:22, read from disk).

**Worked (by eye, lead's judgement, not checked by a second reader):**
- Wave 3 slice 03: 66. Slice 05: 66. Slice 02: 62. Slice 04: 58. Slice 01: 58.
- Wave 4 slice 01: 52. Slice 02: 62. Slice 03: 62. Slice 04: 62. Slice 05: 72.
- Blind judge A (B1–B3): X 69.7, Y 72.7, Y wins. Low confidence.
- Blind judge B (M_B1–M_B3): Y 73.3, X 70.7, Y wins, narrow, rests on M_B2.

**Failed or weak (lead, by eye):**
- Slice reads show repeated holds and small labels across waves 3 and 4.
- Wave 4 slice 02 contact sheet covered 00:44–01:28, not the 45–90 s brief range. Lead suspects the slice generator.
- Wave 3 slice 03 timestamps read 89–133 s, not the brief's 90–135 s (lead, measured from labels).
- Wave 3 slice 02 (sheet ends at 01:28 vs the 90 s header): lead asks for a frame-grid check.
- Both bench B3 pieces use Hopper's *Nighthawks* (1942), which is in copyright. The lead says WORKER.md requires open-licence images. A rights check is needed (lead, 09:23).
- Y B3 crops the Ori head too tight; crown lost (lead).

**Corrected:**
- Wave 1 mean: first 73.6, then the lead says its table adds to 77.6. Header is wrong (09:00, from last sheet).

**Not tested:** no frames rendered from B1–B3 or M_B1–M_B3 to video. No `motionqa.py` run on the new bench files. No voice in any Potion clip. The 1080p speed target has not run. Nothing has run on a real phone.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Film runs: 4 DONE, 4 FAILED, 24 HOLD. Newest DONE: strip-japan (25 Nov 08:34). Newest FAILED: proof12c (25 Nov 09:47). Newest HOLD: ottoman12f (25 Nov 11:25). No new run in the facts since.
- Counts: 61,446 lines of Rust in 16 crates; 60 skills; 25 rooms; 35 decisions; 1 APK built.
- Attempts: 580 kept, 76 reverted, 52 inconclusive.
- Potion speed (measured, last sheet): Loop 2 at 114.2 fps; best 156.0 fps. Full 1080p target of 120 fps never tested.
- Potion Juju Bench spec (10:22): the lead's ranker reads 69 chunk reports. Render ran one chunk at a time. Chunk time sums to 4.4 s per film second, against a 720p need of 12 fps (lead's figure, from disk).
- Red-seal run redseal_01: hook round 1 ITERATE 5.5 of 10 (last sheet). No new result.

## Web app and rooms

- The published web build still offers Kingdoms (last sheet, 14:35 Dec 5). Not updated.
- 0.5.1 web build made at 15:16 Dec 5. Not released.
- Last web suite result: 153 pass, 2 fail, 3 blocked (15:02 Dec 5). Not rerun in these messages.

## Mac app and APK

- APK 0.5.1 built 15:16 Dec 5. Not shipped. Release lock stays closed until both suites pass on one build.
- No Mac app build named in the messages.
- Phone suite: 155 pass, 0 fail (15:48 Dec 5). Nothing on a real phone.

## Agents running now

- Lead: last report 10:22 Dec 6 (Juju Bench design spec). Active on the Potion and bench work.
- Worker MUNGURA: auto-log at 10:22 Dec 6, design spec delivered, build not started.
- Live agent page did not answer. Other running agents are unknown.

## Money spent on services

- Test ledger shows 4 paid calls, −$1.50 (the "?" line). Does not match last sheet's $43.675 across 14,404 calls. Not explained in the facts.
- Last sheet's per-service figures (DeepSeek $11.75; OpenRouter $13.01; Google $11.03; Inworld $5.98; WaveSpeed $0.91; Anthropic $0.73; unsettled $0.27) are not restated here. They stand until a fresh ledger reads them again.
- The 29 Neon medium sub-agent runs have no stated cost and are not in the ledger.
- No current balance or spending cap is in the facts.

## Broken, blocked or open

- **Ledger:** −$1.50 and "?" entry conflicts with the last sheet. Cause unknown.
- **Juju Bench:** six files in `bench/` designed; not started.
- **Potion Loop 1/2 speed:** 34.9 and 162.8 fps are not in the benchmark ledger. Drop them (lead, 10:22).
- **62.0 vs 83.6:** different judging methods; do not compare on one axis (lead, 10:22).
- **Neon vs Opus:** no winner. Gaps 3.0 and 2.6 points sit inside a 66–80 spread. Opus Medium froze less (5.5% vs 10.8%) and scored lower.
- **"37x faster" claim:** compares 794 s (titles and thumbnails) with 21 s (offline forge only). Not like for like.
- **Salience:** 84.3 on a batch with 6 slop fails and 83.2 on a clean batch. Cannot tell good from bad (lead, 10:22).
- **Nighthawks rights:** both B3 pieces need a rights check.
- **Build receipt and Pinterest timing:** `build_receipt.json` and the Pinterest timing file are not on disk.
- **Pull requests:** 5 open (29 to 33). PRs 30 to 33 show a failing check; PR 29 is mixed.
- **Kingdoms:** borders step not ported; paused in 0.5.1.
- **Web suite:** not green on one head.
- **Red-seal hook:** ITERATE (last sheet). Still open.
- **Harness:** integrator cannot end while a run is going (16:36 Dec 5). Not checked.
- **Power:** a power freeze on these runs to 2 January (19:40 Dec 5, lead).

## Waiting on Ambi

1. Confirm or reject the four locked calls the red-seal treatment attributes to him. No message from him records them.
2. Decide five lexicon calls: holds up to 16.5 s, flat colour filling half the frame, a blank screen on purpose, sound at sentence ends, and simple stick drawings.
3. Rule on small text stacked over a big word (King's canon bans it; the lab brief allows it).
4. Should Neon medium be the default for every sub-agent fleet? Asked 19:40 Dec 5; no answer.
5. Rights decision on the *Nighthawks* images used in both bench B3 pieces.






























































# Sheet of 09:09 EAT, Sun 06 Dec 2026

## Changed since the last sheet

As of 09:09 EAT, Sun 06 Dec 2026. Covers 07:08 to 09:09 EAT.

- Mac load (1, 5, 15 min) rose from 2, 2, 2 to 3, 4, 6.
- Test ledger: 14,404 paid calls, $43.675 in all (was 14,391, $43.60). All 13 new calls are Inworld. Its last OK call is now 06 Dec 07:57.
- The lead posted five reports from 08:21 to 09:00 on the Potion short-film track: two Loop 1 audits, a Loop 1 vs Loop 2 verdict, and Wave 1 and Wave 2 audits. Nothing is committed.
- Unchanged in facts: 5 pull requests open, 19 merged, 9 closed. Newest commit on main is e75e1b46 (05 Dec 23:06). Finish check 1 of 23. Film runs 4 DONE, 4 FAILED, 24 HOLD. Attempts 580 kept, 76 reverted, 52 inconclusive.
- The live agent page does not answer. Running agents are unknown. No agent transcript was written in the last 10 minutes.

## What worked and what failed

**Worked** (by who measured):
- Loop 2 clips: all 10 at the full 640×360 frame (lead, measured).
- Loop 2 frozen share 42.8%, down from 58.1% in Loop 1 (lead, measured).
- Map tools cut M04 from 66% to 14% frozen (lead, measured).
- Wave 2 frozen share 38.9%, down from 59.1% in Wave 1 (lead, measured, 09:00).
- Wave 2 loudness −14.2 LUFS, on target. Peak level not checked (lead, measured).
- Scores are the lead's judgement by eye, not checked by a second reader: Loop 1 58.9, Loop 2 68.2, Wave 2 83.6. Wave 2 keeps M03 (87), M06 (88), M08 (86), M09 (87).

**Corrected:**
- Wave 1 mean was first reported as 73.6 (08:52). The lead's 09:00 message says its own table adds to 77.6 and the header is wrong.
- Wave 1 loudness was −19.5 LUFS (08:52). Wave 2 is −14.2 LUFS.

**Failed or weak:**
- Loop 1: M09 and M10 came out 640×288, cropped, not squashed. Cause not found (lead, 08:26).
- Loop 2: M02, M03 and M08 are 79–84% frozen. M02 went from 17% to 80% after a silent 1.2 s opening (lead, measured).
- Wave 2 frozen (measured): M10 52%, M09 51%, M08 49%. The board's "frz" labels disagree with measurement (M01 shows 0%; measured 14.4%).
- M05 scored 81 in Wave 2, one point below Wave 1, because the Wave 1 fix was not applied (lead).
- Shapes that read as app screens: M01's dot table, M03's grey slab, M04's red diamond and zigzag (lead, by eye).
- Labels too small for a phone: M05, M06, M07, M10 (lead, by eye).
- Facts: M05's "150 ms sooner" against a cited gap near 100 ms; M05's "140 ms" has no source; M08's quote has changed wording every round and was never checked word for word; M04 says the monks left from Alexandria (lead).
- The lead says the 10.92 s and 7.6% figures from its brief do not match its measurements (longest freeze 3.38 s). Unverified.

**Not tested:** no voice in any Potion clip or reel, and no listening check. The 1080p speed target has not run. The freeze check is not yet in the renderer. The 71 of 71 claim in commit e75e1b46 has no test output. No 0.5.1 build has passed both suites at one head. Nothing has run on a real phone.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Newest DONE run: strip-japan (25 Nov 08:34, 60 s, 0.008751 US). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form).
- Counts: 61,446 lines of Rust in 16 crates; 60 skills; 25 rooms; 35 decisions; 1 APK built.
- Speed (measured): Loop 2 renders at 114.2 fps, about 6.3 minutes for a 30-minute film. The render size is not stated. Best run 156.0 fps, a Loop 1 re-render with the new renderer. The 163 fps figure from the brief appears in no file. The target of 120 fps at full 1080p has never been tested.
- Batched capture, sharding and six workers were proposed at 08:22 and partly measured in the speed run above. The lead's ten primitive additions are listed but not reported built.
- Loop 2 reel: a 48 kHz stereo soundtrack with 43 cues and no voice.
- Red-seal run redseal_01: a 60 s treatment with 12 beats. Track A script and Track B cues are not written. Nothing is rendered. Its hook round 1 scored ITERATE 5.5 of 10 (20:41 Dec 5, stills only). The median frame fill is 19.5% (measured).
- Director lexicon: 88 terms. The lead reports each passed four gates (19:40 Dec 5). Not checked here.

## Web app and rooms

- The published web build still offers Kingdoms. A rebuild is needed before release (worker, 14:35 Dec 5).
- A 0.5.1 web build was made at 15:16 Dec 5. It is not released.
- The Kingdoms Crossroads room shows one line, "Kingdoms films are paused for now", and a Pick a look button. A copy check refused the phrase as one people would not search for. The worker kept it.
- Journey 138 (Make is not offered for Kingdoms) is green at 390 and 1440 widths.
- Journey 50 holds $0.05. A wealth film's lowest price is $0.10.
- Last web suite result: 153 pass, 2 fail, 3 blocked (15:02 Dec 5). Full runs are unstable and fail different journeys each time. The worker suspects page reloads under load; not proven. Flaky-journey fixes are at commit 10851995, with no result since.

## Mac app and APK

- APK 0.5.1 was built at 15:16 Dec 5. It is not shipped. The release lock stays closed until both suites pass on one build.
- No Mac app build is named in the messages.
- Phone suite: 155 pass, 0 fail (worker, 15:48 Dec 5, before its latest fix). Nothing has run on a real phone. No 0.5.1 film has been finished on a phone.
- Version labels differ. Commits say 0.8.1; the APK and web builds say 0.5.1. In 0.5.1 the engine makes wealth films only. The Kingdoms borders step is not ported.
- Default-app change (lead, 22:34 Dec 5): a Mac setting, not a Juju change. VLC is now the default for many video types. Not tested by opening a file.

## Agents running now

- Lead: active 08:21 to 09:00 on the Potion track. Its 19:40 Dec 5 master list reports all 29 sub-agents finished, all on Neon medium.
- Worker: last Juju result is the red-seal critique (20:41 Dec 5). No result since.
- Live agent page does not answer. Running agents are not confirmed.

## Money spent on services

- Test ledger: 14,404 paid calls, $43.675 in all.
- DeepSeek $11.75 (7,732 ok; last 30 Nov 19:06). OpenRouter $13.01 (5,617 ok; last 29 Nov 19:35). Google $11.03 (175 ok; last 30 Nov 18:54). Inworld $5.98 (731 ok; last 06 Dec 07:57). WaveSpeed $0.91 (27 ok; last 30 Nov 19:46). Anthropic $0.73 (6 ok; last 29 Nov 15:34). Unsettled $0.27.
- The 29 Neon medium sub-agent runs have no stated cost and are not in the ledger.
- No current balance or spending cap is in the facts.

## Broken, blocked or open

- **Kingdoms:** the borders step is not ported. Paused in 0.5.1.
- **Web suite:** not green at one head.
- **Published web build:** still offers Kingdoms.
- **Pull requests:** 5 open (29 to 33). PRs 30 to 33 show a failing check; PR 29 is mixed. Checks on the newest commits are not in the facts.
- **Red-seal hook:** round 1 ITERATE. Cards clipped and too small to read a face; B11 repeats B9; B8 repeats B2; a 240p re-render is not done.
- **Loop 2 moments:** M02, M03 and M08 are frozen. The lead says M03 must be rebuilt around a drawn object.
- **Lexicon law conflicts (lead):** hold cap 16 s against the reference's 16.5 s; seal colour cap 4% against flat colour halves; asset reuse ban against recalled diagrams.
- **Harness:** a change so an integrator cannot end while a run is going (16:36 Dec 5). Not checked.
- **Power:** the lead reports a power freeze on these runs to 2 January (19:40 Dec 5).

## Waiting on Ambi

1. Confirm or reject the four locked calls the red-seal treatment attributes to him. No message from him records them.
2. Decide five lexicon calls the lead ranks highest: holds up to 16.5 s, flat colour filling half the frame, a blank screen on purpose, sound at sentence ends, and simple stick drawings. Eleven lexicon calls in all break a standing law.
3. Rule on small text stacked over a big word. King's canon bans it; the lab brief and the donor allow it. The lead left the guard as a warning and built A/B test 2 for this ruling.
4. Should Neon medium be the default for every sub-agent fleet? Asked 19:40 Dec 5; no answer.































































# Sheet of 07:08 EAT, Sun 06 Dec 2026

## Changed since the last sheet

As of 07:08 EAT, Sun 06 Dec 2026. Covers 05:07 to 07:08 EAT.

- Mac load (1, 5, 15 min) rose from 1, 1, 2 to 2, 2, 2. No message names a cause.
- Nothing else in the facts moved. Pull requests: 5 open, 19 merged, 9 closed. Ledger: 14,391 paid calls, $43.60. Finish check: 1 of 23 clauses true. Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Attempts logged: 580 kept, 76 reverted, 52 inconclusive.
- Newest commit on main is still e75e1b46 (05 Dec 23:06).
- No new message, worker report or day-log entry. No agent transcript was written in the last 10 minutes. The live agent page did not answer.

## What worked and what failed

**Worked** (by who measured):
- Door server tests: 61 pass, 0 fail (worker, 15:14).
- Phone suite: 155 pass, 0 fail (worker, 15:48, before its latest fix).
- Web suite: 153 pass, 2 fail, 3 blocked (worker, 15:02). Both failing journeys passed on rerun.
- Reader rows: 429 timed rows from 17 readers (lead, 18:58). Read, not checked.
- Frame measure reproduces the prototype's numbers: 1.3% fill, 66% near-empty, 2.0 big changes per 10 s (lead, 19:25). Checked by no one else.
- Director lexicon: 88 terms. The lead reports each passed four gates (19:40). Not checked here.

**Failed or weak** (lead's 60-second test, 19:40, against the reference film):
- Picture share, median: reference 33%, prototype 1.3%.
- Time with almost nothing on screen: reference 21%, prototype 63%.
- Big changes per 10 s: reference 3.8, prototype 2.0.
- Words: 12 of the prototype's 35 changes are words. About 8% of the reference's are.
- Script: 54% of prototype sentences name physical things, against 15% in the reference. Read from 13 sentences, judged by one reader.
- Beat plan held 39 events. About 13 showed as real changes on screen.
- Red-seal hook, round 1 (worker, 20:41, stills only): ITERATE, 5.5 of 10. The idea lands; the cut reads as a slide deck. Blockers: B10 cards clipped and too small to read a face; B11 is the same frame as B9; B8 is the same shot as B2; B12's photo is about 28% of frame width. Measured median frame fill is 19.5%.
- Web full runs are not stable. Each run fails different journeys. The worker suspects page reloads under load. Not proven.
- Integration round 4 ended with no receipt (16:34).
- Kingdoms could not finish a film on the phone (no source named).

**Not tested:** no 0.5.1 build has passed both suites at one head. Nothing has run on a real phone. The red-seal treatment was checked by arithmetic only. The "71 of 71" claim in commit e75e1b46 has no test output. The "95%", "50/50" and "live proof" claims have no test output in the messages.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Newest DONE run: strip-japan (25 Nov 08:34, 60 s, 0.008751 US). Newest FAILED: proof12c (25 Nov 09:47, stopped at Render and mix). Newest HOLD: ottoman12f (25 Nov 11:25, stopped at Pictures and form).
- Counts: 61,446 lines of Rust in 16 crates, 60 skills, 25 rooms, 35 decisions, 1 APK built.
- Version labels differ. Commits say 0.8.1; the APK and web builds say 0.5.1. In 0.5.1 the engine makes wealth films only. The borders step for Kingdoms is not ported.
- Red-seal run redseal_01: a 60-second treatment with 12 beats. Track A script and Track B cues are not written. The strict validator has not run. Five flags are open before the first render. Nothing is rendered.
- The treatment says Ambi locked four calls. That is the treatment's claim. No message from Ambi records them.
- Director lexicon: 88 terms. 37 new words, 38 short handles for moves the reference study never named, 13 that restate existing terms. 11 name moves no current instrument can draw.
- Engine limits found by a gate (lead, 19:21): the picture may lead the word by only 150 to 260 ms (reference 0.2 to 1.5 s). Pauses are capped at 3.0 to 4.0 s (reference about 1.5 to 2 s). No instrument renders a blank stage, stick figures, pictograms, large cell grids or colour blends.
- The registry asks for a subject at 15 to 40% of frame. Nothing measures it. The prototype sat near 1%.

## Web app and rooms

- The published web build still offers Kingdoms. It must be rebuilt before release (worker, 14:35).
- A 0.5.1 web build was made at 15:16. It is not released.
- The Kingdoms Crossroads room shows one line, "Kingdoms films are paused for now", and a Pick a look button. A copy check refuses the phrase as one people would not search for. The worker kept it.
- Journey 138, which checks that Make is not offered for Kingdoms, is green on web at 390 and 1440 widths.
- Journey 50 holds $0.05. A wealth film's lowest price is $0.10.
- The test stand-in seeds wealth ideas. This is test setup, not product.

## Mac app and APK

- APK 0.5.1 was built at 15:16. It is not shipped.
- The release lock stays closed until both suites pass on one build.
- No Mac app build is named in the messages.
- Nothing has run on a real phone. No 0.5.1 film has been finished on a phone.
- Default-app change (lead, 22:34): a Mac setting, not a Juju change. VLC is now the default for MP4, M4V, MOV, AVI, MKV, WebM, MPG, MPEG and TS. The lead read the settings back and did not double-click a file. Per file type, a file may still open in another app.

## Agents running now

- Lead: last message 22:34 (the VLC change). Its 19:40 master list stands. All 29 sub-agents are reported finished, all on Neon medium.
- Worker: last Juju result is the red-seal critique (20:41). Its suites were last reported at commit 10851995, with no result since.
- The live agent page did not answer. Running agents are not confirmed.

## Money spent on services

- Test ledger: 14,391 paid calls, $43.60 in all.
- DeepSeek $11.75 (7,732 ok); OpenRouter $13.01 (5,617 ok); Google $11.03 (175 ok); Inworld $5.91 (718 ok); WaveSpeed $0.91 (27 ok); Anthropic $0.73 (6 ok); unsettled $0.27.
- Last successful calls: DeepSeek 30 Nov 19:06; Google 30 Nov 18:54; WaveSpeed 30 Nov 19:46; Inworld 03 Dec 22:29; OpenRouter 29 Nov 19:35; Anthropic 29 Nov 15:34.
- The 29 Neon medium sub-agent runs have no stated cost and are not in the ledger.
- No current balance or spending cap is in the facts.

## Broken, blocked or open

- **Kingdoms:** the borders step is not ported. Paused in 0.5.1.
- **Web suite:** not green at one head. Flaky-journey fixes are at commit 10851995, with no result.
- **Release lock:** closed until both suites pass on one build.
- **Published web build:** still offers Kingdoms. Needs a rebuild.
- **Pull requests:** 5 open (29 to 33). PRs 30 to 33 show a failing check. PR 29 is mixed. Checks on the newest commits are not in the facts.
- **Commit e75e1b46:** the "71 of 71" claim is untested. Version labels (0.8.1 in commits, 0.5.1 in builds) do not match.
- **Red-seal hook:** round 1 ITERATE. The next step, a 240p re-render, is not done.
- **Lexicon law conflicts** (lead): hold cap 16 s against the reference's 16.5 s; seal colour cap 4% and five locked backgrounds against flat colour halves; asset reuse ban against the reference's recalled diagrams.
- **Prototype:** measured sparser than the reference on pictures, motion and words.
- **Harness:** the worker reports a change so an integrator cannot end while a run is still going (16:36). Not checked.
- **Power:** the lead reports a power freeze on these runs to 2 January (lead, 19:40, 5 Dec).

## Waiting on Ambi

1. Confirm or reject the four locked calls the red-seal treatment attributes to him. No message from him records them.
2. Decide the five lexicon calls the lead ranks highest: long quiet holds up to 16.5 s, flat colour filling half the frame, a blank screen on purpose, sound at sentence ends, and simple stick drawings. Eleven lexicon calls in all break a standing law.
3. Should Neon medium be the default for every sub-agent fleet? The lead asked at 19:40 on 5 Dec. No answer appears.
4. The lead reads Ambi's messages in the Potion thread as input. No decision from him is recorded there.
































































# Sheet of 05:07 EAT, Sun 06 Dec 2026

## Changed since the last sheet

As of 05:07 EAT, Sun 06 Dec 2026. Covers 03:06 to 05:07 EAT.

- Mac load (1, 5, 15 min) fell from 5, 4, 4 to 1, 1, 2. No message names a cause.
- Nothing else in the facts moved. Pull requests: 5 open, 19 merged, 9 closed. Ledger: 14,391 paid calls, $43.60. Finish check: 1 of 23 clauses true. Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Attempts logged: 580 kept, 76 reverted, 52 inconclusive.
- Newest commit on main is still e75e1b46 (05 Dec 23:06).
- No new message and no new log entry.
- Correction: the 22:34 VLC message is headed "lead" in the messages. The last sheet named the worker. The message header is used here.
- The live agent page did not answer. No agent transcript was written in the last 10 minutes.

## What worked and what failed

**Worked** (by who measured):
- Door server tests: 61 pass, 0 fail (worker, 15:14).
- Phone suite: 155 pass, 0 fail (worker, 15:48, before its latest fix).
- Web suite: 153 pass, 2 fail, 3 blocked (worker, 15:02). The two failing journeys passed on rerun.
- Reader rows: 429 timed rows from 17 readers (lead, 18:58). Read, not checked.
- Frame measure reproduces the prototype's numbers: 1.3% fill, 66% near-empty, 2.0 big changes per 10 s (lead, 19:25). Not checked by anyone else.
- Director lexicon: 88 terms. The lead reports each passed four gates (19:40). Not checked here.

**Failed or weak** (lead's 60-second test, 19:40):
- Picture share, median: reference 33%, prototype 1.3%.
- Time with almost nothing on screen: reference 21%, prototype 63%.
- Big on-screen changes per 10 s: reference 3.8, prototype 2.0.
- Words: 12 of the prototype's 35 changes are words. About 8% of the reference's are.
- Script: 54% of prototype sentences name physical things, against 15% in the reference. The lead reads this from 13 prototype sentences, judged by one reader.
- Beat plan held 39 events. About 13 showed as real changes on screen.
- Red-seal hook, round 1 (worker, 20:41, stills only): ITERATE, 5.5 of 10. The idea lands; the cut reads as a slide deck. Blockers: B10 cards clipped and too small to read a face; B11 is the same frame as B9; B8 is the same shot as B2; B12's photo is about 28% of frame width and its line is the smallest text. Measured median frame fill is 19.5%.
- Web full runs are not stable. Each run fails different journeys. The worker suspects page reloads under load. Not proven.
- Kingdoms could not finish a film on the phone.
- Integration round 4 ended with no receipt (16:34).

**Not tested:** no 0.5.1 build has passed both suites at one head. Nothing has run on a real phone. The red-seal treatment was checked by arithmetic only. The "71 of 71" claim in commit e75e1b46's message has no test output. The "95%", "50/50" and "live proof" claims have no test output in the messages.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Newest DONE run: strip-japan (25 Nov 08:34, 60 s, 0.008751 US).
- Newest FAILED run: proof12c (25 Nov 09:47, stopped at Render and mix).
- Newest HOLD run: ottoman12f (25 Nov 11:25, stopped at Pictures and form).
- Counts on disk: 61,446 lines of Rust in 16 crates, 60 skills, 25 rooms, 35 decisions, 1 APK built.
- Version labels differ. Commit messages say 0.8.1; the APK and web builds say 0.5.1. In 0.5.1 the engine makes wealth films only. The borders step for Kingdoms is not ported.
- Red-seal run redseal_01: a 60-second treatment with 12 beats. Its handoff lists the Track A script and Track B cues as not written. The strict validator has not run. Five flags are open before the first render. Nothing is rendered.
- The treatment says Ambi locked four calls. This is the treatment's claim. No message from Ambi records them.
- Director lexicon: 88 terms. 37 new words, 38 short handles for moves the reference study never named, 13 that restate existing terms. 11 name moves no current instrument can draw.
- Engine limits found by a gate (lead, 19:21): the picture may lead the word by only 150 to 260 ms (reference uses 0.2 to 1.5 s). Pauses are capped at 3.0 to 4.0 s (reference uses about 1.5 to 2 s). No instrument renders a blank stage, stick figures, pictograms, large cell grids or colour blends.
- The registry asks for a subject at 15 to 40% of the frame. Nothing measures it. The prototype sat near 1%.

## Web app and rooms

- The published web build still offers Kingdoms. It must be rebuilt before release (worker, 14:35).
- A 0.5.1 web build was made at 15:16. It is not released.
- The Kingdoms Crossroads room shows one line, "Kingdoms films are paused for now", and a Pick a look button. A copy check refuses the phrase as one people would not search for. The worker kept it.
- Journey 138 checks that Make is not offered for Kingdoms. It is green on web at 390 and 1440 widths.
- Journey 50 holds $0.05. A wealth film's lowest price is $0.10.
- The test stand-in seeds wealth ideas. This is test setup, not product.

## Mac app and APK

- APK 0.5.1 was built at 15:16. It is not shipped.
- The release lock stays closed until both suites pass on one build.
- No Mac app build is named in the messages.
- Nothing has run on a real phone. No 0.5.1 film has been finished on a phone.
- The default-app change (lead, 22:34) is a Mac setting, not a Juju change. VLC is now the default for MP4, M4V, MOV, AVI, MKV, WebM, MPG, MPEG and TS. The lead read the settings back and did not double-click a file. A file may still open in another app until it is changed per file type.

## Agents running now

- Lead: last message 22:34 (the VLC change). The earlier 19:40 master list stands. All 29 sub-agents are reported finished, all on Neon medium.
- Worker: last Juju result is the red-seal critique (20:41). Its suites were last reported at commit 10851995, with no result since.
- The live agent page did not answer. Running agents are not confirmed.

## Money spent on services

- Test ledger: 14,391 paid calls, $43.60 in all. Unchanged.
- By service: DeepSeek $11.75 (7,732 ok); OpenRouter $13.01 (5,617 ok); Google $11.03 (175 ok); Inworld $5.91 (718 ok); WaveSpeed $0.91 (27 ok); Anthropic $0.73 (6 ok); unsettled $0.27.
- Last successful calls: DeepSeek 30 Nov 19:06; Google 30 Nov 18:54; WaveSpeed 30 Nov 19:46; Inworld 03 Dec 22:29; OpenRouter 29 Nov 19:35; Anthropic 29 Nov 15:34.
- The 29 Neon medium sub-agent runs: no cost is stated in the messages, and none is in the ledger.
- Run cap: $125 (lead, 5 Dec 10:25). Worker estimate, not re-read: about $24 left. The material does not reconcile the two. A further round needs about $12, plus $6.20 held back for publishing.

## Broken, blocked or open

- **Kingdoms:** the borders step is not ported. Paused in 0.5.1.
- **Web suite:** not green at one head. Flaky-journey fixes are at commit 10851995, with no results.
- **Release lock:** closed until both suites pass on one build.
- **Published web build:** still offers Kingdoms. Needs a rebuild.
- **Pull requests:** 5 open (29 to 33). PRs 30 to 33 show a failing check. PR 29 is mixed. The checks on the newest commits are not in the facts.
- **Commit e75e1b46:** the "71 of 71" claim is untested in the material. Version labels (0.8.1 in commits, 0.5.1 in builds) do not match.
- **Red-seal hook:** round 1 ITERATE. The next step, a 240p re-render, is not done.
- **Lexicon law conflicts** (lead's findings): hold cap 16 s against the reference's 16.5 s; seal colour cap 4% and five locked backgrounds against flat colour halves; asset reuse ban against the reference's recalled diagrams.
- **Prototype:** measured sparser than the reference on pictures, motion and words.
- **Harness:** the worker reports a change so an integrator cannot end while a run is still going (16:36). Not checked.

## Waiting on Ambi

1. Confirm or reject the four locked calls the red-seal treatment attributes to him. No message from him records them.
2. Eleven lexicon calls where the reference breaks a standing law. The lead asks for a decision on the five that matter most: long quiet holds (up to 16.5 s), flat colour filling half the frame, a blank screen on purpose, sound at sentence ends, and simple stick drawings. The lead reports a power freeze on these runs to 2 January (lead, 19:40, 5 Dec).
3. Should Neon medium be the default for every sub-agent fleet? The lead asked at 19:40 on 5 Dec. No answer appears.
4. The lead reads Ambi's messages in the Potion thread as input. No decision from him is recorded there.

































































# Sheet of 03:06 EAT, Sun 06 Dec 2026

## Changed since the last sheet

Covers 06 Dec 01:03 to 03:06 EAT.

- Mac load (1, 5, 15 min) fell from 27, 23, 19 to 5, 4, 4.
- Nothing else in the facts moved. Pull requests: 5 open, 19 merged, 9 closed. Ledger: 14,391 paid calls, $43.60. Finish check: 1 of 23 clauses true. Film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Attempts logged: 580 kept, 76 reverted, 52 inconclusive.
- Newest commit on main is still e75e1b46 (05 Dec 23:06).
- No new message from the lead or the worker. No new log entry.
- The live agent page did not answer. No agent transcript was written in the last 10 minutes.

## What worked and what failed

**Worked** (by who measured):
- Door server tests: 61 pass, 0 fail (worker, 15:14).
- Phone suite: 155 pass, 0 fail (worker, 15:48, before its latest fix).
- Web suite: 153 pass, 2 fail, 3 blocked (worker, 15:02). The two failing journeys passed on rerun.
- Reader rows: 429 timed rows from 17 readers (lead, 18:58). Read, not checked.
- Frame measure reproduces the prototype's numbers: 1.3% fill, 66% near-empty, 2.0 big changes per 10 s (lead, 19:25). Not checked by anyone else.
- Director lexicon: 88 terms. The lead reports each passed four gates (19:40). Not checked here.

**Failed or weak** (lead's 60-second test, 19:40; this replaces the earlier 23% reference figure):
- Picture share, median: reference 33%, prototype 1.3%.
- Time with almost nothing on screen: reference 21%, prototype 63%.
- Big on-screen changes per 10 s: reference 3.8, prototype 2.0.
- Words: 12 of the prototype's 35 changes are words. About 8% of the reference's are.
- Script: 54% of prototype sentences name physical things, against 15% in the reference. The lead reads this from 13 prototype sentences, judged by one reader.
- Beat plan held 39 events. About 13 showed as real changes on screen.
- Red-seal hook, round 1 (worker, 20:41, stills only): ITERATE, 5.5 of 10. The idea lands; the cut reads as a slide deck. Blockers: B10 cards clipped and too small to read a face; B11 is the same frame as B9; B8 is the same shot as B2; B12's photo is about 28% of frame width and its line is the smallest text. Measured median frame fill is 19.5%.
- Web full runs are not stable. Each run fails different journeys. The worker suspects page reloads under load. Not proven.
- Kingdoms could not finish a film on the phone.
- Integration round 4 ended with no receipt (16:34).

**Not tested:** no 0.5.1 build has passed both suites at one head. Nothing has run on a real phone. The red-seal treatment was checked by arithmetic only. The "71 of 71" claim in commit e75e1b46's message has no test output. The "95%", "50/50" and "live proof" claims have no test output in the messages.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Among the newest runs, strip-japan is DONE (25 Nov 08:34, 60 s, 0.008751 US). The newest FAILED run is proof12c (25 Nov 09:47, stopped at Render and mix). The newest HOLD is ottoman12f (25 Nov 11:25, stopped at Pictures and form).
- Counts on disk: 61,446 lines of Rust in 16 crates, 60 skills, 25 rooms, 35 decisions, 1 APK built.
- Version labels differ. Commit messages say 0.8.1; the APK and web builds say 0.5.1. In 0.5.1 the engine makes wealth films only. The borders step for Kingdoms is not ported.
- Red-seal run redseal_01: a 60-second treatment with 12 beats. Its handoff lists the Track A script and Track B cues as not written. The strict validator has not run. Five flags are open before the first render. Nothing is rendered.
- The treatment says Ambi locked four calls. This is the treatment's claim. No message from Ambi records them.
- Director lexicon: 88 terms. 37 new words, 38 short handles for moves the reference study never named, 13 that restate existing terms. 11 name moves no current instrument can draw.
- Engine limits found by a gate (lead, 19:21): the picture may lead the word by only 150 to 260 ms (reference uses 0.2 to 1.5 s). Pauses are capped at 3.0 to 4.0 s (reference uses about 1.5 to 2 s). No instrument renders a blank stage, stick figures, pictograms, large cell grids or colour blends.
- The registry asks for a subject at 15 to 40% of the frame. Nothing measures it. The prototype sat near 1%.

## Web app and rooms

- The published web build still offers Kingdoms. It must be rebuilt before release (worker, 14:35).
- A 0.5.1 web build was made at 15:16. It is not released.
- The Kingdoms Crossroads room shows one line, "Kingdoms films are paused for now", and a Pick a look button. A copy check refuses the phrase as one people would not search for. The worker kept it.
- Journey 138 checks that Make is not offered for Kingdoms. It is green on web at 390 and 1440 widths.
- Journey 50 holds $0.05. A wealth film's lowest price is $0.10.
- The test stand-in seeds wealth ideas. This is test setup, not product.

## Mac app and APK

- APK 0.5.1 was built at 15:16. It is not shipped.
- The release lock stays closed until both suites pass on one build. It is closed.
- No Mac app build is named in the messages.
- Nothing has run on a real phone. No 0.5.1 film has been finished on a phone.
- The VLC default change (worker, 22:34) is a Mac setting, not a Juju change. The worker read the settings back; it did not open a file.
- Mac load is now 5 over one minute. No message names a cause for the earlier rise to 27.

## Agents running now

- Lead: last message 19:40. Master list written. All 29 sub-agents are reported finished, all on Neon medium.
- Worker: last message 22:34 (the VLC change). Its last Juju result is the red-seal critique (20:41). Its suites were last reported at commit 10851995, with no result since.
- Tehuti: last log 19:27, superseded by the lead's 19:40 message.
- The live agent page did not answer. Running agents are not confirmed.

## Money spent on services

- Test ledger: 14,391 paid calls, $43.60 in all. Unchanged.
- By service: DeepSeek $11.75 (7,732 ok); OpenRouter $13.01 (5,617 ok); Google $11.03 (175 ok); Inworld $5.91 (718 ok); WaveSpeed $0.91 (27 ok); Anthropic $0.73 (6 ok); unsettled $0.27.
- Last successful calls: DeepSeek 30 Nov 19:06; Google 30 Nov 18:54; WaveSpeed 30 Nov 19:46; Inworld 03 Dec 22:29; OpenRouter 29 Nov 19:35; Anthropic 29 Nov 15:34.
- The 29 Neon medium sub-agent runs: no cost is stated in the messages, and none is in the ledger.
- Run cap: $125 (lead, 10:25). Worker estimate, not re-read: about $24 left. The material does not reconcile the two. A further round needs about $12, plus $6.20 held back for publishing.

## Broken, blocked or open

- **Kingdoms:** the borders step is not ported. Paused in 0.5.1.
- **Web suite:** not green at one head. Flaky-journey fixes are at commit 10851995, with no results.
- **Release lock:** closed until both suites pass on one build.
- **Published web build:** still offers Kingdoms. Needs a rebuild.
- **Pull requests:** 5 open (29 to 33). PRs 30 to 33 show a failing check. PR 29 is mixed. The checks on the newest commits are not in the facts.
- **Commit e75e1b46:** the "71 of 71" claim is untested in the material. Version labels (0.8.1 in commits, 0.5.1 in builds) do not match.
- **Red-seal hook:** round 1 ITERATE. The next step, a 240p re-render, is not done.
- **Lexicon law conflicts** (lead's findings, for Ambi): hold cap 16 s against the reference's 16.5 s; seal colour cap 4% and five locked backgrounds against flat colour halves; asset reuse ban against the reference's recalled diagrams.
- **Prototype:** measured sparser than the reference on pictures, motion and words.
- **Harness:** the worker reports a change so an integrator cannot end while a run is still going (16:36). Not checked.

## Waiting on Ambi

1. Yes or no: start version 0.5.2, which adds voice and painted thumbnails, at about $20 to $25 more. The lead asked at 10:11. No answer appears.
2. Eleven lexicon calls where the reference breaks a standing law. The lead asks for a decision on the five that matter most: long quiet holds (up to 16.5 s), flat colour filling half the frame, a blank screen on purpose, sound at sentence ends, and simple stick drawings. The lead reports a power freeze on these runs to 2 January.
3. Should Neon medium be the default for every sub-agent fleet? The lead asked at 19:40. No answer appears.
4. The lead reads Ambi's messages in the Potion thread as input. No decision from him is recorded there.
5. Confirm or reject the four locked calls the red-seal treatment attributes to him. No message from him records them.


































































# Sheet of 01:03 EAT, Sun 06 Dec 2026

## Changed since the last sheet

Covers 05 Dec 23:02 to 06 Dec 01:03 EAT.

- New commit on main: e75e1b46 (05 Dec 23:06), "consolidate JUJU SEALS 0.8.1". Its message claims 71 of 71 tests pass. No test output is in the material, and no author is named. The previous newest commit was 2fed09c6 (20:18), which claimed 66 of 66.
- No new pull request. Still 5 open, 19 merged, 9 closed.
- No new paid call. The ledger is unchanged: 14,391 calls, $43.60 in all.
- No new whole-film run. The newest on disk is still ottoman12f (25 Nov 11:25).
- No new message from the lead since 19:40. No new message from the worker since 22:34.
- Mac load (1, 5, 15 min) rose from 2, 3, 5 to 27, 23, 19. No message gives a cause.
- Correction: Tehuti's log (19:27) said the frame check was still running. The lead's 19:40 message replaces it: the check finished and the master list was written.
- Worker, 22:34: set VLC as the default app for MP4, M4V, MOV, AVI, MKV, WebM, MPG, MPEG and TS on the Mac, and removed a stale app entry. This is not part of Juju. The worker says it read the settings back. It did not open a file.
- Transcripts written in the last 10 minutes: 0. The live agent page did not answer.

## What worked and what failed

**Worked** (by who measured):
- Door server tests: 61 pass, 0 fail (worker, 15:14).
- Phone suite: 155 pass, 0 fail (worker, 15:48, before the latest fix).
- Web suite: 153 pass, 2 fail, 3 blocked (worker, 15:02). The two failing journeys passed on rerun.
- Reader rows: 429 timed rows from 17 readers (lead, 18:58). Read, not checked.
- Frame measure reproduces the prototype's numbers: 1.3% fill, 66% near-empty, 2.0 big changes per 10 s (lead, 19:25). Not checked by anyone else.
- Director lexicon: 88 terms. The lead says each passed four gates: real term, reference does it, buildable today, breaks no ban (lead, 19:40). Not checked here.

**Failed or weak** (lead's 60-second test, 19:40 revision; this replaces the earlier 23% reference figure):
- Picture share, median: reference 33%, prototype 1.3%.
- Time with almost nothing on screen: reference 21%, prototype 63%.
- Big on-screen changes per 10 s: reference 3.8, prototype 2.0.
- Words: 12 of the prototype's 35 changes are words. About 8% of the reference's are.
- Script: the prototype names more physical things (54% of sentences, against 15%). The lead reads the gap as writing for change on screen. This rests on 13 prototype sentences, judged by one reader.
- Planning: the beat plan held 39 events. About 13 showed as real changes on screen.
- Red-seal hook, round 1 (worker, 20:41, stills only): ITERATE, 5.5 of 10. The idea lands; the cut reads as a slide deck. Blockers: B10 cards clipped and too small to read a face; B11 is the same frame as B9; B8 is the same shot as B2; B12's photo is about 28% of frame width and its line is the smallest text. Measured median frame fill is 19.5%.
- Web full runs are not stable. Each run fails different journeys. The worker suspects page reloads under load. Not proven.
- Kingdoms could not finish a film on the phone.
- Integration round 4 ended with no receipt (16:34).

**Not tested:** no 0.5.1 build has passed both suites at one head. Nothing has run on a real phone. The red-seal treatment was checked by arithmetic only. The commit's 71 of 71 claim has no test output. The "95%", "50/50" and "live proof" claims have no test output in the messages.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD.
- Counts on disk: 61,446 lines of Rust in 16 crates, 60 skills, 25 rooms, 35 decisions, 1 APK built.
- Version labels differ. Commit messages say 0.8.1. The APK and web builds say 0.5.1. In 0.5.1 the engine makes wealth films only. The borders step for Kingdoms is not ported.
- Red-seal (run redseal_01): a 60-second treatment with 12 beats exists. Its handoff lists the Track A script and Track B cues as not written. The strict validator has not run. Five flags are open before the first render. Nothing is rendered.
- The treatment says Ambi locked four calls: a colour split at B3, quiet holds at B9 and B11, bank footage at B8 and B11, and pictograms with drawing powers at B10. This is the treatment's claim. No message from Ambi in this material records them.
- Director lexicon: 88 terms. 37 new words, 38 short handles for moves the reference study never named, and 13 that restate existing terms. 11 name moves no current instrument can draw.
- Engine limits found by a gate (lead, 19:21): the picture may lead the word by only 150 to 260 ms in code (reference uses 0.2 to 1.5 s). Pauses are capped at 3.0 to 4.0 s (reference uses about 1.5 to 2 s). No instrument renders a blank stage, stick figures, pictograms, large cell grids or colour blends.
- The registry asks for a subject at 15 to 40% of the frame. Nothing measures it. The prototype sat near 1%.

## Web app and rooms

- The published web build still offers Kingdoms. It must be rebuilt before release (worker, 14:35).
- A 0.5.1 web build was made at 15:16. It is not released.
- A Kingdoms channel's Crossroads room shows one line, "Kingdoms films are paused for now", and a Pick a look button. A copy check refuses the phrase as one people would not search for. The worker kept it.
- Journey 138 checks that Make is not offered for Kingdoms. It is green on web at 390 and 1440 widths.
- Journey 50 holds $0.05. A wealth film's lowest price is $0.10.
- The test stand-in seeds wealth ideas. This is test setup, not product.

## Mac app and APK

- APK 0.5.1 was built at 15:16. It is not shipped.
- The release lock stays closed until both suites pass on one build. It is closed.
- No Mac app build is named in the messages.
- Nothing has run on a real phone. No 0.5.1 film has been finished on a phone.
- The VLC default change (worker, 22:34) is a Mac setting, not a Juju change.
- Mac load is 27 over one minute. The cause is not known.

## Agents running now

- Lead: last message 19:40. The master list is written. All 29 sub-agents are reported finished, all on Neon medium.
- Worker: last message 22:34, the VLC change. Its red-seal critique (20:41) is its last Juju result. Its suites were last reported at commit 10851995, with no result since.
- Tehuti: last log 19:27, superseded by the lead's 19:40 message.
- The live agent page did not answer. Running agents are not confirmed.

## Money spent on services

- Test ledger: 14,391 paid calls, $43.60 in all. Unchanged.
- By service: DeepSeek $11.75 (7,732 ok); OpenRouter $13.01 (5,617 ok); Google $11.03 (175 ok); Inworld $5.91 (718 ok); WaveSpeed $0.91 (27 ok); Anthropic $0.73 (6 ok); unsettled $0.27.
- Last successful calls: DeepSeek 30 Nov 19:06; Google 30 Nov 18:54; WaveSpeed 30 Nov 19:46; Inworld 03 Dec 22:29; OpenRouter 29 Nov 19:35; Anthropic 29 Nov 15:34.
- The 29 sub-agent runs on Neon medium: no cost is stated in the messages, and none is in the ledger.
- Run cap: $125 (lead, 10:25). Worker estimate, not re-read: about $24 left. The material does not reconcile these two numbers. A further round needs about $12, plus $6.20 held back for publishing.

## Broken, blocked or open

- **Kingdoms:** the borders step is not ported. Paused in 0.5.1.
- **Web suite:** not green at one head. The flaky-journey fixes are at commit 10851995, with no results.
- **Release lock:** closed until both suites pass on one build.
- **Published web build:** still offers Kingdoms. Needs a rebuild.
- **Pull requests:** 5 open (29 to 33). Their checks show failing, cancelled or skipped. PR 30 is red. The checks on the newest commits are not in the facts.
- **Commit e75e1b46:** the 71 of 71 claim is untested in the material. Version labels (0.8.1 in commits, 0.5.1 in builds) do not match.
- **Red-seal hook:** round 1 ITERATE. Blockers above. The next step is a 240p re-render, not yet done.
- **Lexicon law conflicts** (lead's findings, for Ambi): hold cap 16 s against the reference's 16.5 s; seal colour cap 4% and five locked backgrounds against flat colour halves; asset reuse ban against the reference's recalled diagrams.
- **Prototype:** measured sparser than the reference on pictures, motion and words.
- **Harness:** the worker says it changed the harness so an integrator cannot end while a run is still going (16:36). Not checked.

## Waiting on Ambi

1. Yes or no: start version 0.5.2, which adds voice and painted thumbnails, at about $20 to $25 more. The lead asked at 10:11. No answer appears.
2. Eleven calls in the director lexicon where the reference breaks a standing law. The lead asks for a decision on the five that matter most: long quiet holds, flat colour filling half the frame, a blank screen on purpose, sound at sentence ends, and simple stick drawings. The lead reports a power freeze on these runs to 2 January.
3. Should Neon medium be the default for every sub-agent fleet? The lead asked at 19:40. No answer appears.
4. The lead reads Ambi's messages in the Potion thread as input. No decision from him is recorded there.
5. Confirm or reject the four locked calls the red-seal treatment attributes to him. No message from him records them.



































































# Sheet of 23:02 EAT, Sat 05 Dec 2026

## Changed since the last sheet

Covers 05 Dec 21:01 to 23:02 EAT.

- No new commit on main. The newest is 2fed09c6 (20:18).
- No new pull request. Still 5 open, 19 merged, 9 closed.
- No new paid call. The ledger is unchanged: 14,391 calls, $43.60 in all.
- No new whole-film run. The newest on disk is still ottoman12f (25 Nov 11:25).
- No new message from the lead since 19:40.
- Worker, 21:01: found the lexicon file in shared memory and read it. No result given.
- Worker, 22:34: set VLC as the default app for MP4, M4V, MOV, AVI, MKV, WebM, MPG, MPEG and TS on the Mac. This is not part of Juju. The worker reports it checked the macOS default-app settings by reading them back. It did not double-click a file. It also says a file can still open in the old app, and gives a manual fix.
- Mac load: 1-minute fell from 4 to 2, 5-minute fell from 4 to 3, 15-minute rose from 4 to 5.
- Transcripts written in the last 10 minutes: 0. The live agent page did not answer, so running agents are unknown.

## What worked and what failed

**Worked** (by who measured):
- Door server tests: 61 pass, 0 fail (worker, 15:14).
- Phone suite: 155 pass, 0 fail (worker, 15:48, before the latest fix).
- Web suite: 153 pass, 2 fail, 3 blocked (worker, 15:02). The two failing journeys passed on rerun.
- Reader rows: 429 timed rows from 17 readers (lead, 18:58). Read, not checked.
- Frame measure: reproduces the prototype's 1.3% fill, 66% near-empty and 2.0 big changes per 10 s (lead, 19:25). Not checked by anyone else.
- Director lexicon: 88 terms, each tied to a second in the reference film. The lead says each passed four gates: real term, reference does it, buildable today, breaks no ban (lead, 19:40). Not checked here.
- Tehuti's log (19:27) still says "in progress" and the frame check was running. The lead's 19:40 message replaces it: the check finished and the list was written.

**Failed or weak** (lead's same 60-second test, 19:40 revision):
- Picture share, median: reference 33%, prototype 1.3%.
- Time with almost nothing on screen: reference 21%, prototype 63%.
- Big on-screen changes per 10 s: reference 3.8, prototype 2.0.
- Text: 12 of the prototype's 35 changes are words. About 8% of the reference's are.
- Script: the prototype names more physical things (54% of sentences, against 15%). The lead's read is that the gap is writing for change on screen. This rests on 13 prototype sentences, judged by one reader.
- Planning: the beat plan held 39 events. About 13 showed as real changes on screen.
- Red-seal hook, round 1 (worker, 20:41, stills only): ITERATE, 5.5 out of 10. The idea lands; the cut reads as a slide deck. Blockers: B10 cards clipped and too small to read a face; B11 is the same frame as B9; B8 is the same shot as B2; B12's photo is about 28% of frame width and its line is the smallest text. Measured median frame fill 19.5%.
- Web full runs are not stable. Each full run fails different journeys. The worker suspects page reloads under load. Not proven.
- Kingdoms could not finish a film on the phone.
- Integration round 4 ended with no receipt (16:34).

**Not tested:** no 0.5.1 build has passed both suites at one head. Nothing has run on a real phone. The red-seal treatment was checked by arithmetic only. Nothing was rendered or validated. The 95%, "50/50" and "live proof" claims have no test output in the messages.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. The newest is from 25 Nov 11:25.
- Counts on disk: 61,446 lines of Rust in 16 crates, 60 skills, 25 rooms, 35 decisions, 1 APK file built, 17 design libraries.
- In 0.5.1 the engine makes wealth films only. The borders step for Kingdoms is not ported.
- Red-seal (run redseal_01): a 60-second treatment with 12 beats exists. Track A script and Track B cues are not written. The strict validator has not run. Five flags are open before the first render.
- The red-seal treatment names four locked calls from Ambi: a colour split at B3, quiet holds at B9 and B11, bank footage at B8 and B11, and pictograms with drawing powers at B10. No message from Ambi in this material records them.
- Director lexicon: 88 terms. 37 new words, 38 short handles for moves the study never named, 13 that restate existing terms. The lead says 11 name moves no current instrument can draw.
- Engine limits found by a gate (lead, 19:21): the picture may lead the word by only 150 to 260 ms in code (reference uses 0.2 to 1.5 s). Pauses are capped at 3.0 to 4.0 s (reference uses about 1.5 to 2 s). No instrument renders a blank stage, stick figures, pictograms, large cell grids or colour blends.

## Web app and rooms

- The published web build still offers Kingdoms. It must be rebuilt before release (worker, 14:35).
- A 0.5.1 web build was made at 15:16. It is not released.
- A Kingdoms channel's Crossroads room shows one line, "Kingdoms films are paused for now", and a Pick a look button. A copy check refuses the phrase as one people would not search for. The worker kept it.
- Journey 138 checks that Make is not offered for Kingdoms. It is green on web at 390 and 1440.
- Journey 50 holds $0.05. A wealth film's lowest price is $0.10.
- The test stand-in seeds wealth ideas. This is test setup, not product.

## Mac app and APK

- APK 0.5.1 was built at 15:16. It is not shipped.
- The release lock stays closed until both suites pass on one build. It is closed.
- No Mac app build is named in the messages.
- Nothing has run on a real phone. No 0.5.1 film has been finished on a phone.
- The VLC default change (22:34) is a Mac setting, not a Juju change.

## Agents running now

- Lead: last message 19:40. The master list is written. All 29 sub-agents are reported finished.
- Worker: last message 22:34, the VLC default change. Its red-seal critique (20:41) is its last Juju result. Its suites were last reported at 10851995, with no result since.
- Tehuti: last log 19:27, superseded by the lead's 19:40 message.
- Live agent page did not answer, so running agents are not confirmed.

## Money spent on services

- Test ledger: 14,391 paid calls, $43.60 in all. Unchanged since the last sheet.
- By service: DeepSeek $11.75 (7,732 ok); OpenRouter $13.01 (5,617 ok); Google $11.03 (175 ok); Inworld $5.91 (718 ok); WaveSpeed $0.91 (27 ok); Anthropic $0.73 (6 ok); unsettled $0.27.
- Last successful calls: DeepSeek 30 Nov 19:06; Google 30 Nov 18:54; WaveSpeed 30 Nov 19:46; Inworld 03 Dec 22:29; OpenRouter 29 Nov 19:35; Anthropic 29 Nov 15:34.
- The 29 sub-agent runs on Neon medium: no cost is stated in the messages, and none is in the ledger.
- Run cap: $125 (lead, 10:25).
- Worker estimate, not re-read: about $24 left. A further round needs about $12, plus $6.20 held back for publishing.

## Broken, blocked or open

- **Kingdoms:** the borders step is not ported. Paused in 0.5.1.
- **Web suite:** not green at one head. Flaky-journey fixes are committed at 10851995, with no results.
- **Release lock:** closed until both suites pass on one build.
- **Published web build:** still offers Kingdoms. Needs a rebuild.
- **Pull requests:** 5 open (29 to 33). Their checks show failing, cancelled or skipped. PR 30 is red. The checks on the newest commits are not in the facts.
- **Red-seal hook:** round 1 ITERATE. Blockers listed above. Next is a 240p re-render, not yet done.
- **Law conflicts in the lexicon (the lead's findings, for Ambi):** hold cap 16 s against the reference's 16.5 s; seal colour cap 4% and five locked backgrounds against flat colour halves; asset reuse ban against the reference's recalled diagrams.
- **Prototype:** measured sparser than the reference on pictures, motion and words.
- **Harness:** the worker says it changed the harness so an integrator cannot end while a run is still going (16:36). Not checked.

## Waiting on Ambi

1. Yes or no: start version 0.5.2, which adds voice and painted thumbnails, at about $20 to $25 more. The lead asked at 10:11. No answer appears.
2. Eleven calls in the director lexicon where the reference breaks a standing law. The lead asks for a decision on the five that matter most: long quiet holds, flat colour filling half the frame, a blank screen on purpose, sound at sentence ends, and simple stick drawings. The lead reports a power freeze on these runs to 2 January.
3. Should Neon medium be the default for every sub-agent fleet? The lead asked at 19:40. No answer appears.
4. The lead reads Ambi's messages in the Potion thread as input. No decision from him is recorded there.




































































# Sheet of 21:01 EAT, Sat 05 Dec 2026

## Changed since the last sheet

Covers 05 Dec 18:59 to 21:01 EAT.

- Two commits on main: d2cb5cb2 (20:05, "JUJU POTION unified hub, Director Lexicon, Ambi 4 calls") and 2fed09c6 (20:18, "ship JUJU SEALS 0.8.1", claims 66/66 tests). The commit titles are the only source. No test output is in the messages. Not checked here.
- The reference study is finished. The lead reports all 29 sub-agents ran on Neon medium and all have reported. The lead reports four gate checks passed their runs.
- The lead wrote the master list at 19:40: 88 director terms, each tied to a second in the reference film. Tehuti's log at 19:27 said the frame check was still running and no list was written. The lead's later message replaces that.
- The lead revised one measure. The reference's first minute covers 33% of the frame (was 23%). The prototype stays at 1.3%. Near-empty time: prototype 63% (was 66%), reference 21%.
- The lead asked Ambi whether Neon medium should be the default for every sub-agent fleet. No answer.
- The worker judged the 60-second red-seal hook (run redseal_01), round 1, on stills only: ITERATE, 5.5 out of 10. It did not play the video or hear the audio.
- Mac load fell from 26, 24, 19 (18:59) to 4, 4, 4.
- Transcripts written in the last 10 minutes: 0. The live agent page did not answer.

## What worked and what failed

**Worked** (by who measured):
- Door server tests: 61 pass, 0 fail (worker, 15:14).
- Phone suite: 155 pass, 0 fail (worker, 15:48, before the latest fix).
- Web suite: 153 pass, 2 fail, 3 blocked (worker, 15:02). The two failing journeys passed on rerun.
- Reader rows: 429 timed rows from 17 readers (lead, 18:58). Read, not checked.
- Frame measure: reproduces the prototype's 1.3% fill, 66% near-empty and 2.0 big changes per 10 s (lead, 19:25). Not checked by anyone else.

**Failed or weak** (lead's same 60-second test on both films, 19:40 revision):
- Picture share, median: reference 33%, prototype 1.3%.
- Time with almost nothing on screen: reference 21%, prototype 63%.
- Big on-screen changes per 10 s: reference 3.8, prototype 2.0.
- Text: 12 of the prototype's 35 changes are words. About 8% of the reference's are. About 14 of the prototype's 60 seconds sit on empty grids or near-blank pages (lead, 18:58).
- Script: the prototype names more physical things (54% of sentences, against 15%). The lead's read: the gap is writing for change on screen. This rests on 13 prototype sentences, judged by one reader.
- Planning: the beat plan held 39 events. About 13 showed as real changes on screen (lead, 19:40).
- Red-seal hook, round 1 (worker, 20:41, stills only): the idea lands in three frames but the cut reads as a slide deck. Blockers: B10 cards clipped and too small to read a face; B11 is the same frame as B9; B8 is the same shot as B2; B12's photo is about 28% of frame width and its line is the smallest text. Measured median frame fill 19.5%, below the reference's bar.
- Web full runs are not stable. Each full run fails different journeys. The worker suspects page reloads under load. Not proven.
- Kingdoms could not finish a film on the phone.
- Integration round 4 ended with no receipt (16:34).

**Not tested:** no 0.5.1 build has passed both suites at one head. Nothing has run on a real phone. The red-seal treatment was checked by arithmetic only; nothing was rendered or validated. The 95%, "50/50" and "live proof" claims have no test output in the messages.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. The newest is from 25 Nov 11:25. No new run is listed.
- Counts on disk: 61,446 lines of Rust in 16 crates, 60 skills, 25 rooms, 35 decisions, 1 APK file built. Seventeen design libraries on disk.
- In 0.5.1 the engine makes wealth films only. The borders step for Kingdoms is not ported.
- Red-seal (run redseal_01): a 60-second treatment with 12 beats exists. Track A script and Track B cues are not written. The strict validator has not run. Five flags are open before the first render.
- Director lexicon (lead, 19:40): 88 terms. 37 are new words, 38 are short handles for moves the study never named, 13 restate existing terms. 11 name moves no current instrument can draw.
- Engine limits found by a gate (lead, 19:21): the picture may lead the word by only 150 to 260 ms in code (reference uses 0.2 to 1.5 s). Pauses are capped at 3.0 to 4.0 s (reference uses about 1.5 to 2 s). No instrument renders a blank stage, stick figures, pictograms, large cell grids or colour blends.

## Web app and rooms

- The published web build still offers Kingdoms. It must be rebuilt before release (worker, 14:35).
- A 0.5.1 web build was made at 15:16. It is not released.
- A Kingdoms channel's Crossroads room shows one line, "Kingdoms films are paused for now", and a Pick a look button. A copy check refuses the phrase as one people would not search for. The worker kept it.
- Journey 138 checks that Make is not offered for Kingdoms. It is green on web at 390 and 1440.
- Journey 50 holds $0.05. A wealth film's lowest price is $0.10.
- The test stand-in seeds wealth ideas. This is test setup, not product.

## Mac app and APK

- APK 0.5.1 was built at 15:16. It is not shipped.
- The release lock stays closed until both suites pass on one build. It is closed.
- No Mac app build is named in the messages.
- Nothing has run on a real phone. No 0.5.1 film has been finished on a phone.

## Agents running now

- Lead: last message 19:40. The master list is written. All 29 sub-agents are reported finished.
- Worker: last message 20:41, the red-seal critique. Its suites were last reported at 10851995, waiting. No later result.
- Tehuti: last log 19:27. Its tools and files are reported built.
- Live agent page did not answer, so running agents are not confirmed.
- Integration round 4: stopped at 16:34.

## Money spent on services

- Test ledger: 14,391 paid calls, $43.60 in all. Unchanged since the last sheet. No new paid call is logged.
- By service: DeepSeek $11.75 (7,732 ok); OpenRouter $13.01 (5,617 ok); Google $11.03 (175 ok); Inworld $5.91 (718 ok); WaveSpeed $0.91 (27 ok); Anthropic $0.73 (6 ok); unsettled $0.27.
- Last successful calls: DeepSeek 30 Nov 19:06; Google 30 Nov 18:54; WaveSpeed 30 Nov 19:46; Inworld 03 Dec 22:29; OpenRouter 29 Nov 19:35; Anthropic 29 Nov 15:34.
- The 29 sub-agent runs on Neon medium: no cost is stated in the messages, and none is in the ledger.
- Run cap: $125 (lead, 10:25).
- Worker estimate, not re-read: about $24 left. A further round needs about $12, plus $6.20 held back for publishing.

## Broken, blocked or open

- **Kingdoms:** the borders step is not ported. Paused in 0.5.1.
- **Web suite:** not green at one head. Flaky-journey fixes are committed at 10851995, with no results.
- **Release lock:** closed until both suites pass on one build.
- **Published web build:** still offers Kingdoms. Needs a rebuild.
- **Pull requests:** 5 open (29 to 33), 19 merged, 9 closed. Open checks show failing, cancelled or skipped. PR 30 is red. The CI status of the two new commits is not in the facts.
- **Red-seal hook:** round 1 ITERATE. Four blockers listed above. Next is a 240p re-render, not yet done.
- **Law conflicts in the lexicon (the lead's findings, for Ambi):** hold cap 16 s against the reference's 16.5 s; seal colour cap 4% and five locked backgrounds against the reference's flat colour halves; asset reuse ban against the reference's recalled diagrams.
- **Prototype:** measured sparser than the reference on pictures, motion and words.
- **Harness:** the worker says it changed the harness so an integrator cannot end while a run is still going (16:36). Not checked.

## Waiting on Ambi

1. Yes or no: start version 0.5.2, which adds voice and painted thumbnails, at about $20 to $25 more. The lead asked at 10:11. No answer appears.
2. Eleven calls in the director lexicon where the reference breaks a standing law. The lead asks for a decision on the five that matter most: long quiet holds, flat colour filling half the frame, a blank screen on purpose, sound at sentence ends, and simple stick drawings.
3. Should Neon medium be the default for every sub-agent fleet? The lead asked at 19:40.
4. The lead reads Ambi's messages in the Potion thread as input. No decision from him is recorded there.





































































# Sheet of 18:59 EAT, Sat 05 Dec 2026

## Changed since the last sheet

Covers 05 Dec 16:57 to 18:59 EAT.

- No new test result. The last test result is still the worker's from 16:36.
- Two commits on main since the last sheet: 2ea3f370 (18:14) and 1d14df3c (18:55). Their titles claim a 95% lock, a "50/50 prototype" and a "live proof". Not checked here.
- The lead started a research run on a reference film. It cut that film into 13 one-minute windows and gave each minute to one reader. Four more readers covered the 60-second prototype, the sound and voice, the script, and Ambi's messages in the Potion thread. The lead reports all 17 readers finished at 18:58, with 429 timed rows.
- The lead reports eight more agents running on Neon medium: one absorber that counts the reference film's distinct moves, and seven that give each move a craft name. The master list comes after they report. Nothing is written yet.
- Mac load rose from 3, 4, 5 (16:57) to 26, 24, 19 (18:59).
- Conflict, not resolved: the lead's messages show eight agents running at 18:58. The transcript count shows 0 transcripts written in the last 10 minutes.

## What worked and what failed

**Worked** (by who measured):
- Door server tests: 61 pass, 0 fail (worker, 15:14).
- Phone suite: 155 pass, 0 fail (worker, 15:48, before the latest fix).
- Web suite: 153 pass, 2 fail, 3 blocked (worker, 15:02). The two failing journeys passed when rerun.
- Reader rows: 429 timed rows from 17 readers (lead, 18:58). Read, not checked.

**Failed or weak** (the lead's same 60-second test on both films, 18:44):
- Picture share of the frame, median: reference 23.4%, prototype 1.3%.
- Time with almost nothing on screen: reference 23.6%, prototype 66%.
- Big on-screen changes per 10 seconds: reference 3.8, prototype 2.0.
- Time with something big moving: reference 11.7%, prototype 2.6%.
- Longest stretch with no big change: reference 7.5 s, prototype 12.9 s.
- Text: 12 of the prototype's 35 changes are words appearing. About 8% of the reference's changes are words. About 14 of the prototype's 60 seconds sit on empty grids or near-blank pages (lead, 18:58).
- Script: the prototype names more physical things than the reference (54% of sentences against 15%). The lead's read: the gap is in writing for change on screen, not in nouns. The prototype uses 2 of the 15 writing moves the reference uses, in part.
- Web full runs are not stable. Each full run failed different journeys. The worker suspects the page reloads under load. Not proven.
- Kingdoms could not finish a film on the phone.
- Integration round 4 ended with no receipt (16:34).

**Not tested:** no 0.5.1 build has passed both suites at one head. Nothing has run on a real phone. The 95%, "50/50" and "live proof" claims have no test output in the messages.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. The newest is from 25 Nov 11:25. No new run is listed.
- Counts on disk: 61,446 lines of Rust in 16 crates, 60 skills, 25 rooms, 35 decisions, 1 APK file built.
- In 0.5.1 the engine makes wealth films only. The borders step for Kingdoms is not ported.
- The 60-second prototype from the new commits is not a listed run. Its measurements are in the failed section above.

## Web app and rooms

- The published web build still offers Kingdoms. It must be rebuilt before release (worker, 14:35).
- A 0.5.1 web build and APK were made at 15:16. Neither is released.
- A Kingdoms channel's Crossroads room shows one line, "Kingdoms films are paused for now", and a Pick a look button. A copy check refuses the phrase as one people would not search for. The worker kept it.
- Journey 138 checks that Make is not offered for Kingdoms. It is green on web at 390 and 1440.
- Journey 50 holds $0.05. A wealth film's lowest price is $0.10.
- The test stand-in seeds wealth ideas. This is test setup, not product.

## Mac app and APK

- APK 0.5.1 was built at 15:16. It is not shipped.
- The release lock stays closed until both suites pass on one build. It is closed.
- No Mac app build is named in the messages.
- Nothing has run on a real phone. No 0.5.1 film has been finished on a phone.

## Agents running now

- Lead: last message 18:58. Reports eight agents running on Neon medium: one absorber and seven naming agents. The 17 readers have finished.
- Worker: last message 16:36. It reported suites running at 10851995 and waiting. No later message.
- Live agent page did not answer, so running agents are not confirmed. The transcript count conflicts with the lead's report (see Changed).
- Integration round 4: stopped at 16:34.

## Money spent on services

- Test ledger: 14,391 paid calls, $43.60 in all. Unchanged since the last sheet. No new paid call is logged.
- By service: DeepSeek $11.75 (7,732 ok); OpenRouter $13.01 (5,617 ok); Google $11.03 (175 ok); Inworld $5.91 (718 ok); WaveSpeed $0.91 (27 ok); Anthropic $0.73 (6 ok); unsettled $0.27.
- Last successful calls: DeepSeek 30 Nov 19:06; Google 30 Nov 18:54; WaveSpeed 30 Nov 19:46; Inworld 03 Dec 22:29; OpenRouter 29 Nov 19:35; Anthropic 29 Nov 15:34.
- The reader and naming runs on Neon medium: no cost is stated in the messages and none is in the ledger.
- Run cap: $125 (lead, 10:25).
- Worker estimate, not re-read: about $24 left. A further round needs about $12, plus $6.20 held back for publishing.

## Broken, blocked or open

- **Kingdoms:** the borders step is not ported. Paused in 0.5.1.
- **Web suite:** not green at one head. Flaky-journey fixes are committed at 10851995, with no results yet.
- **Release lock:** closed until both suites pass on one build.
- **Published web build:** still offers Kingdoms. Needs a rebuild.
- **Pull requests:** 5 open (29 to 33), 19 merged, 9 closed. Checks show failing, cancelled or skipped. PR 30 is red. The status of the two new commits in any pull request is not in the facts.
- **Reference study:** the absorber and seven naming agents have not reported. No master list exists yet. The lexicon sits in a git-ignored folder, so commits will not carry it.
- **Prototype:** measured sparser than the reference on pictures, motion and words.
- **Harness:** the worker says it changed the harness so an integrator cannot end while a run is still going (16:36). Not checked.

## Waiting on Ambi

1. Yes or no: start version 0.5.2, which adds voice and painted thumbnails to the app, at about $20 to $25 more. The lead asked at 10:11. No answer appears.
2. The lead reads Ambi's messages in the Potion thread as input. No decision from him is recorded there.






































































# Sheet of 16:57 EAT, Sat 05 Dec 2026

## Changed since the last sheet

Covers 30 Nov 08:31 EAT to 05 Dec 16:57 EAT. The messages give times only, not dates.

- **Kingdoms films are paused in 0.5.1.** The lead and a worker report that the phone's film engine cannot draw a Kingdoms map yet, because the borders step was never ported. The engine now takes only wealth films (juju-core 9c58f493). The app's list of films it can make was rebuilt to match (857e03a2). The Kingdoms channel GEOTORYX cannot make a film in 0.5.1. Restoring Kingdoms is one edit, after the step is ported. No ruling from Ambi was asked for.
- **Run cap raised.** The lead reports it raised the run's cap from $100 to $125 and paused the run to re-plan (10:25).
- **Voice and thumbnails.** The lead reports (10:11) that the app never calls the voice service (Inworld) or the painted-thumbnail service (WaveSpeed). It proposes a version 0.5.2 that adds both, at about $20 to $25 more. It asked for a yes or no. No answer appears.
- **Round 4 repair.** Journey 4 had labelled the main test channel as the wealth channel. Journey 7 then deleted it. Fixed in a5913863 (worker, 15:04).
- **Test results.** Web: 153 pass, 2 fail, 3 blocked (worker, 15:02). Phone: 155 pass, 0 fail (worker, 15:48, before the latest fix).
- **Latest fix.** A journey fix was committed at 10851995 (16:24). Full suites started at that head. No results are in the messages.
- **Integration round 4** hit its 80-minute limit at 16:34 with no receipt. The worker ran the missing suites itself.
- **Ledger.** 351 more paid calls and $3.58 more spent than at the last sheet. See Money.
- **Main.** Eleven commits from 05 Dec 07:43 to 15:19, titled "Juju 0.8.1 Ratchet" and "REDSEAL". The newest is 9823b387. Their titles claim locks and proofs. Not checked here.

## What worked and what failed

**Worked** (by who measured):
- Door server tests: 61 pass, 0 fail (worker, 15:14).
- Phone suite: 155 pass, 0 fail (worker, 15:48).
- Web suite: 153 pass, 2 fail, 3 blocked (worker, 15:02). The two failing journeys passed when rerun.

**Failed:**
- **Web full runs are not stable.** Each full run failed different journeys: 60 and 62 (15:48); 21 and 138 (16:03, caused by a setting the worker left out on a rerun); journey 6 (16:19). The worker suspects the web page reloads itself under load. Not proven.
- **Kingdoms** could not finish a film on the phone. The pause is the current answer.
- **Integration round 4** ended with no receipt (16:34).

**Not tested:** no 0.5.1 build has passed both suites at one head. Nothing has run on a real phone. No 0.5.1 film has been finished on a phone. The app has no voice or thumbnail path.

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. The newest run is from 25 Nov 11:25. No new run is listed.
- Counts on disk: 61,446 lines of Rust in 16 crates (was 38,423 in 15). 25 rooms drawn (was 22). 35 decisions (was 29). 60 skills.
- In 0.5.1 the engine makes wealth films only.

## Web app and rooms

- The published web build still offers Kingdoms. It must be rebuilt before release (worker, 14:35).
- A 0.5.1 web build and APK were made at 15:16. Neither is released.
- A Kingdoms channel's Crossroads room now shows one line, "Kingdoms films are paused for now", and a Pick a look button. The worker reads the 390 screen as correct. A copy check refuses "paused for now" as a phrase people would not search for. The worker kept it.
- Journey 138 is new. It checks that Make is not offered for Kingdoms. It was red before the change and is green on web at 390 and 1440.
- Journey 50 now holds $0.05. A wealth film's lowest price is $0.10.
- The test stand-in seeds wealth ideas, because the build seeds none. This is test setup, not product.

## Mac app and APK

- APK 0.5.1 was built at 15:16. It is not shipped.
- The release lock stays closed until both suites pass on one build. It is closed now.
- No Mac app build is named in the messages.

## Agents running now

- At 16:57 no agent transcript had been written in the last 10 minutes. The live agent page did not answer, so running agents are unknown. Mac load (1, 5, 15 min): 3, 4, 5.
- Worker: last message 16:36. It reported suites running at 10851995 and waiting. No later message. No results shown.
- Lead: last message 10:25. The run is paused to re-plan.
- Integration round 4: stopped at 16:34.

## Money spent on services

- Test ledger: 14,391 paid calls, $43.60 in all. At the last sheet it was 14,040 calls and $40.02.
- By service: DeepSeek $11.75 (7,732 ok); OpenRouter $13.01 (5,617 ok); Google $11.03 (175 ok); Inworld $5.91 (718 ok); WaveSpeed $0.91 (27 ok); Anthropic $0.73 (6 ok); unsettled $0.27.
- Last successful calls: DeepSeek 30 Nov 19:06; Google 30 Nov 18:54; WaveSpeed 30 Nov 19:46; Inworld 3 Dec 22:29; OpenRouter 29 Nov 19:35; Anthropic 29 Nov 15:34.
- The lead said at 10:11 that the voice and thumbnail balances had not moved. The ledger shows 219 more Inworld calls and 21 more WaveSpeed calls since the last sheet. The newest Inworld call is 3 Dec.
- Run cap: $125 (lead, 10:25), up from $100.
- Worker estimate, not re-read: about $24 left. A further round needs about $12, plus $6.20 held back for publishing.
- Paid phone tests spent no film money (lead, 10:11). One reused an old film. One failed on Kingdoms before any voice or picture step.

## Broken, blocked or open

- **Kingdoms:** the borders step is not ported. Paused in 0.5.1.
- **Web suite:** not green at one head. Fixes for the flaky journeys are committed at 10851995 but have no results yet.
- **Release lock:** closed until both suites pass on one build.
- **Published web build:** still offers Kingdoms. Needs a rebuild.
- **Pull requests:** 5 open (29 to 33), 19 merged, 9 closed. Their checks show failing, cancelled or skipped. PR 30 is red. The release is not reported merged into main.
- **Harness:** the worker says it changed the harness so an integrator cannot end while a run is still going (16:36). Not checked.

## Waiting on Ambi

1. Yes or no: start version 0.5.2, which adds voice and painted thumbnails to the app, at about $20 to $25 more. The lead asked at 10:11. No answer appears.

No other decision from Ambi appears in the messages. The Kingdoms pause and the cap change were made by the team, with no ruling from him shown.







































































# Sheet of 08:31 EAT, Mon 30 Nov 2026

## Changed since the last sheet
Covers 06:29 to 08:31 EAT, Mon 30 Nov 2026.
- The 0.5.1 phone fixer committed fixes P2 (pictures), P3 (back button), P4 (chapters) and P5 (ideas) (06:38 log). It reports red-then-green web journeys 97 and 98 and unit tests pass. P1, Kingdoms, is still open.
- The how-to guide (tips per room, "Help" switch, What's new) is built and committed (worker, 08:10). Journeys 130 to 134 pass 12 of 12 on web and 6 of 6 on the phone at 390 wide. Copy checks find 0 faults. Journey 130 fails in the full run: the tip card covers channel faces. Not fixed.
- Altar home screen: journey 128 is green on web at 390 and 1440, and on phone at 390 (home-screen worker, no time given). The release web pages still need rebuilding.
- Version 0.5.1 and its What's new lines are committed (08:16, worker).
- The plan chart is rewritten from the receipts and parses (08:15, worker). It corrects two numbers: the Door cap is $16 (not $5), and the Mac meter cap reads 40 (not 60).
- A 0.5.1 APK and the web pages were built (08:19, worker). The release lock stays closed until the suites pass on this build. At 08:29 the web suite was still running. The check does not confirm it.

## What worked and what failed
**Worked** (by who measured):
- Gris-gris paid film test passed at 05:55 for $0.10 (lead, 05:56). It is not on the disk run list.
- Server tests: 61 pass, 0 fail (lead, 05:13).
- Guide journeys: 12 of 12 web, 6 of 6 phone (worker, 08:10). A planted fault was caught.
- Web suite at 08:10 (worker): 136 pass, 11 fail, 3 blocked.

**Failed:**
- Kingdoms films stop at the polities step (worker, 06:00). Fixer: P1 still open (06:38).
- Journey 130: tip card over channel faces (worker, 08:10).
- Journeys 21 and 22: a build folder is missing in this checkout. Journey 22 may also fail now on the new home line "1 ready" (worker, 08:29).
- Journeys 4 and 128: reason not read. Journey 99: failed in an earlier run too.
- Tap journeys 97, 98 and 99 red on the harness. The fixer says the test server drops a call and the planted ideas never reach the phone run (06:38).
- Kotlin side not compiled (fixer, 06:38).
- Journey 1 fails in red and green runs (worker, 06:23). This is a test problem, not an app fault.

**Not tested:** no 0.5.1 build has passed its suites. No film has been finished and played on a phone. The learn-from-film path has not run. No real 240p film has been made.

## App engine and films
- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. The newest is from 25 Nov. Nothing new has been listed since.
- Main does not compile in full. Engine tests: 178 of 195 pass, 17 fail from the 25 Nov merge (last sheet; not re-run). Newest save on main: 8d83f900, 29 Nov 03:24.
- Plan chart: five charts exist; none deleted. The Powers board and the chart's POW names differ. Not reconciled (worker).
- Counts on disk: 15 crates, 38,423 lines of Rust, 60 skills, 22 rooms drawn, 29 decisions.

## Web app and rooms
- Web 0.5.0 is live. A 0.5.1 web build exists on the machine but is not published.
- Fixed in code, not shipped: money pill refresh, broken Rival and face pictures, back button routing (P2, P3). No suite result yet.
- Two money figures disagree: the Mojo Bag shows $22.60 while the pill shows $1.81 (later $12.81). The $22.60 is the AI services' own accounts, not Juju's money (worker). Fix committed; no suite result.
- Thinking sheet shows both "Lean on" options ticked. No fix reported.
- No offline sign. No fix reported.
- Crossroads: Make shows $0.15 against a $0.03 button; Your-own Make has no price (lead, 21:17 on 29 Nov). No fix reported.
- The Pact cannot be reached from either Make path (22:18 on 29 Nov). No fix reported.
- Journeys 39, 41 and 49 to 54 fail in full order and pass alone (21:05 on 29 Nov). No fix reported.
- Home screen: code mode matched it to the approved sheets. No ruling from Ambi appears in the messages.

## Mac app and APK
- APK 0.5.0 is published (03:21). Its checksum matched the site.
- APK 0.5.1 is built but not shipped (08:19).
- The free phone round ran on an emulator signed in to the live account. No phone test has run on 0.5.1.
- Mac app: last named build 0.4.4. Not checked on a fresh install.
- Not tested: a real phone model; sound on iPhone or Safari.

## Agents running now
- At 08:31 no agent transcript had been written in the last 10 minutes. Mac load is [5, 5, 5]. The live agent page did not answer, so running agents are unknown.
- 0.5.1 code-mode run: last full log 06:00. Phone fixer: last log 06:38. Worker: last message 08:29.
- Lead: last message 05:58 (charts). It handed over at 05:40.
- MUNGURA: last message 19:01 on 29 Nov.

## Money spent on services
- Test ledger: 14,040 paid calls, $40.02 in all. DeepSeek $11.67, OpenRouter $13.01, Google $9.99, Inworld $4.20, Anthropic $0.73, WaveSpeed $0.29, unsettled $0.14.
- Last successful paid calls: 29 Nov 15:34 to 19:35 EAT for most services; WavesSpeed on 25 Nov.
- Release run 0.5.0: $60.46 of $80 (03:21).
- 0.5.1 code-mode run: $60.56 of $100 at 05:56. No later figure reported. Estimate of $30 to $34 more (TEHUTI).
- Phone test account: $12.79 left (worker, 06:00). Door cap raised to $16 for testing (lead, 05:13).
- Proposed Door change, $200 a month and $4 a film: needs countersign. Not deployed.
- Console balance: $197.70 at 16:12 on 29 Nov. Not re-checked.

## Broken, blocked or open
- **Kingdoms blocks 0.5.1.** Films stop at the polities step. MAKE is still shown for Kingdoms. Either port the step or hide the button: neither is done.
- Learn-from-film: no paste field on the phone build (worker, 07:10). The approved sheet shows one. Fix R1 is committed, not in a build.
- Money pill and $22.60 mismatch: see Web app.
- Charge on a failed Kingdoms film is unclear. The worker reads no charge (06:00). The research worker recorded a $0.00 drop, but called it unclear.
- Cauldron: failed High Juju film shows "Needs you" with the reason. Not re-checked.
- Lock line reads 25 journeys; the receipt lists 110 with 55 run. Not checked.
- Pull requests: 5 open, 19 merged, 9 closed. PRs 29 to 33 are open. Their checks show failure, cancelled or skipped. PR 30 is red.
- Skills drifted from their fingerprints (PR-checking skill, Ghost Onions). Update waits for a second reviewer's sign-off.
- The release is not merged into main. The merge request waits for two reviews.
- A credential pasted in chat on 29 Nov 16:06 has no report of deletion or rotation.
- Plan chart note in the front-door file was not saved (another save in progress). The hourly auto-save should pick it up; not verified.
- Not proven: a real phone beyond the test device; a film finished on 0.5.0 or 0.5.1; a fresh Mac install.

## Waiting on Ambi
1. Name which money figure is real: the $22.60 Mojo Bag headline or the pill. The research worker calls this blocking.
2. Rule on the Crossroads money faults and the Pact gap for 0.5.1.
3. Kingdoms: port the polities step, or hide MAKE for Kingdoms.
4. Delete the pasted credential and rotate it.
5. Countersign the $200 a month Door cap change.
6. Rule on money leak inv-money-11.
7. Name the first proof channel. Decide whether to keep the test PIN path.
8. Judge the rebuilt Altar, the guide tips, and the rewritten titles.
9. Home screen: confirm the approved-sheet plan the code run is following.
10. Spiral channels: "Spiral5D" and "spiral 5d" left as they are. Rename or keep.
11. Pick the X bio.








































































# Sheet of 06:29 EAT, Mon 30 Nov 2026

## Changed since the last sheet
Covers 04:29 to 06:29 EAT, Mon 30 Nov 2026.
- The free phone test on the 0.5.0 APK is done: 38 problems reported, 32 confirmed by a second tester, all minor (TEHUTI 05:26; lead 05:27).
- The live server now runs the 0.5.0 code. Its spend cap went from $5 to $16. Server tests: 61 pass, 0 fail (lead 05:13; TEHUTI 05:52).
- Correction: the "$1.81 left" figure in the last sheet is superseded. The lead reports the pill read $12.81 after a relaunch (05:27). The worker read $12.79 at 06:00 and 06:05.
- The Gris-gris paid film test passed at 05:55 for $0.10 (lead 05:56).
- The High Juju paid test failed. A Kingdoms idea (GEOTORYX) stopped at the polities step, which is not yet ported to juju-core. The worker reports no charge (06:00).
- The paid learn-from-film test did not run. The worker found no paste field on any reachable screen (06:06).
- Phone fixes committed by the worker, 06:14 to 06:23: title Cancel (087d0d58), learn link on the Your-own sheet and Rival card (9dbe8853), money headline line (d3305195), slider drag gate (e43d2d68), and one more (898e0833). The messages do not name the fault for 898e0833. The full suites were running at 06:23. No result yet.
- The 0.5.1 run in code mode started at 05:50. $60.56 of $100 was spent at 05:56 (TEHUTI). TEHUTI estimates $30 to $34 more. Nothing is shipped.
- No plan chart was deleted. Five charts exist; four are read by code. A line in the agent front-door file now says to open the main chart first. The lead reports this was not saved at 05:58. TEHUTI says the hourly auto-save should pick it up. Not verified.

## What worked and what failed
**Worked** (by who measured):
- Free phone round on 0.5.0: testers went through every room. A second tester rechecked each problem (lead 05:25).
- Server tests: 61 pass, 0 fail (lead 05:13).
- Gris-gris film test: passed, $0.10 (lead 05:56).
- Web and tap suites at d3cd8dbb: 107 pass, 0 fail each (lead 03:17). Still the newest full result.
- Title, learn-link and slider journeys: the worker reports red, then green, at web and phone sizes.

**Failed:**
- High Juju Kingdoms film stopped at the polities step (worker 06:00).
- Learn-from-film path not found (worker 06:06). Fix R1 is committed, not yet run.
- Money pill stale: it showed $1.81 for about an hour after the cap raise, until relaunch (lead 05:27). Worker's reading: the page asks for the figure only on load and on return. Fix S2 has no result yet.
- The $22.60 total in the Mojo Bag is the sum of the AI services' own accounts, not Juju's money (worker 06:09). Fix S1 is committed; no suite result.
- Slider: a vertical touch moved it from 60 to 94 at 390 wide (worker, red, 06:18).
- Journey 1 fails in both red and green runs. It only sets the PIN (worker 06:23). This is a test problem, not an app fault.

**Not tested:** no film has been made, finished and played on a phone. The learn path has not been run.

## App engine and films
- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. No new run listed since 25 Nov.
- Kingdoms cannot finish. The worker reads the code as showing that only the wealth and series films can finish (06:09). The phone and web still offer MAKE for Kingdoms. Port the step or hide the button: neither is done.
- Main does not compile in full. Engine tests: 178 of 195 pass, 17 fail from the 25 Nov merge (last sheet; not re-run). Newest save on main: 8d83f900, 29 Nov 03:24.

## Web app and rooms
- Web 0.5.0 is live and shows 0.5.0 (TEHUTI 03:21).
- Open from the 0.5.0 round (lead 05:27; TEHUTI 05:26): the money pill stale; the mismatched $22.60 headline; broken Rival and face pictures; the Thinking sheet shows both Lean-on options ticked; the back button sometimes goes to the wrong room; no sign when offline.
- Thinking sheet switch works: High Juju on, then back to Gris-gris (worker 06:00).
- Crossroads: Make shows "$0.15" against a $0.03 button, and Your own's Make has no price (lead, 21:17 on 29 Nov). No fix reported.
- The Pact cannot be reached from either Make path (22:18 on 29 Nov). No fix reported.
- Journeys 39, 41 and 49 to 54 fail in full order and pass alone (21:05 on 29 Nov). No fix reported.
- Front screen: the lead first held it for Ambi as a design call (05:27). Then code mode was told to match it to the approved sheets (05:40). No ruling from Ambi appears in the messages.

## Mac app and APK
- APK 0.5.0 is published. Its checksum matched the site (TEHUTI 03:21). Built from d3cd8dbb.
- The 0.5.1 APK is not built. Code mode will build it after the checks.
- The free phone round ran on an emulator, signed in to the live account (TEHUTI 05:26).
- Mac app: last named build 0.4.4. Not checked on a fresh install.
- Not tested: a real phone model; sound on iPhone or Safari.

## Agents running now
- At 06:29 no agent transcript was written in the last 10 minutes. Mac load [5, 5, 5]. The live agent page did not answer. Running agents are not confirmed.
- Code mode 0.5.1 run (started 05:50): last status 06:00. The High Juju test stopped; the learn test is pending. What it did after 06:00 is not shown.
- Phone fix worker: last message 06:23. Full suites running. No result.
- Lead: last message 05:58 (charts). It stopped its own run at 05:40 to hand over to code mode.
- TEHUTI: last log 06:00.
- MUNGURA: last message 19:01 on 29 Nov.

## Money spent on services
- Test ledger: 14,040 paid calls, $40.02 in all. DeepSeek $11.67, OpenRouter $13.01, Google $9.99, Inworld $4.20, Anthropic $0.73, WaveSpeed $0.29, unsettled $0.14.
- Release run: $60.46 of $80 at publish (TEHUTI 03:21).
- Code mode 0.5.1: $60.56 of $100 spent at 05:56. The run stops before passing $100.
- Phone test account: $12.79 left (worker 06:00). Before the cap raise, the Door had $3.19 spent (lead 05:13).
- Proposed Door change, $200 a month and $4 a film: needs countersign. Not deployed (last sheet).
- Lead's Console balance: $197.70 at 16:12 on 29 Nov. Not re-checked.

## Broken, blocked or open
- Kingdoms films stop at the polities step. MAKE still shown for Kingdoms. Not fixed.
- Learn-from-film: no way to paste a link until R1 is in a build. Paid learn test not run.
- Money pill stale, and the $22.60 headline mismatch: fixes committed or in progress, no suite result.
- Broken Rival and face pictures: the worker reads the cause from code. The phone would keep its own copy. Not measured or fixed yet.
- Journey 1 fails in red and green runs. Journeys 39, 41, 49 to 54 fail in full order.
- Crossroads prices and the Pact: not reported fixed.
- Cauldron: the failed High Juju film shows "Needs you" with the reason. The last sheet's "Nothing cooking" fault has not been re-checked.
- Lock line reads 25 journeys; the receipt lists 110 with 55 run. Not checked.
- PRs: 5 open, 19 merged, 9 closed. PR 29 was cancelled. PR 30 checks red. PRs 31 to 33 checks failing or skipped.
- Skills drifted from their fingerprints (PR-checking skill and Ghost Onions). Update waits for a second reviewer's sign-off (lead 05:24).
- The shipped release is not merged into main. Merge request waits for two reviews (lead 05:24).
- Credential pasted in chat (16:06 on 29 Nov): no report that it was deleted or rotated.
- Not proven: a real phone beyond the test device; a film finished on 0.5.0; a fresh Mac install.

## Waiting on Ambi
1. Look-alike channels "Spiral5D" and "spiral 5d": rename or keep. Left as is; the lead and worker call them Ambi's real channels.
2. Front screen: the design call (05:27), or the approved-sheet plan code mode is following (05:40). Confirm which.
3. Rule on the Crossroads money faults and the Pact gap for 0.5.1.
4. Delete the pasted credential and rotate it.
5. Countersign the $200 a month Door cap change.
6. Rule on money leak inv-money-11.
7. Name the first proof channel. Decide whether to keep the test PIN in use.
8. Judge the rebuilt screens and rewritten titles.
9. Pick the X bio.









































































# Sheet of 04:29 EAT, Mon 30 Nov 2026

## Changed since the last sheet
Covers 02:28 to 04:29 EAT, Mon 30 Nov 2026.
- Release 0.5.0 is published. Web and APK are live, built from commit d3cd8dbb, engine d019fe24. Lead reports the live version.json shows 0.5.0 and the APK sha256 matches (74b426d8…787c). Worker and TEHUTI report this. Checked by TEHUTI (03:21).
- The 0.5.0 APK at 42ab3673 (sha 29ceaaab…) is superseded by the published build.
- Click suites rerun at d3cd8dbb, by TEHUTI (03:21): web 107 pass, 0 fail; tap 107 pass, 0 fail. Cost $0. Worker (03:17) reported the same on its build.
- Publish cost $60.46 of the $80 cap (TEHUTI, 03:21). Cap was set to $80 at 22:21 and 23:18 by TEHUTI, who says Ambi asked for it. The messages do not show Ambi's ask.
- Phone: the worker stopped at the Gate on the test phone at 00:38 (no PIN). At 04:06 TEHUTI reports Ambi gave PIN 1930 and an intense phone test started on the real account. Worker (04:06): five testers, plus a stress round. Ambi's PIN is a credential; this sheet does not record it.
- Phone test: account has $1.81 left (worker, 04:06). Testers only visit price screens and back out. First issue: a Altar picture (GEOTORYX) looks like a missing-image placeholder. Not yet confirmed.
- Journey 21 needs `JUJU_CORE` set (worker, 01:01). Its engine source folder is not in the checkout.
- Lock line says 25 journeys; the receipt lists 110, with 55 run. Not checked (TEHUTI, 03:20).
- Facts (04:29): 4 new agent transcripts in the last 10 minutes; Mac load [6, 5, 4]. Live agent page did not answer. Running agents are unknown.
- Lead's last message: 21:17 on 29 Nov. No lead message since.

## What worked and what failed
**Worked** (by who measured):
- Web suite at d3cd8dbb: 107 pass, 0 fail (TEHUTI, 03:21).
- Tap suite at d3cd8dbb: 107 pass, 0 fail (TEHUTI, 03:21).
- Live version.json and APK hash match the release (TEHUTI, 03:21). Measured.
- Journeys 59 to 63 red, then green (TEHUTI, 23:16).
- Worker, 02:54: the app opens on the phone with the v5 Gate and no crash.
- Journey 21 passes 2/2 web and 1/1 tap when `JUJU_CORE` is set (worker, 01:01).

**Failed or open:**
- Phone check: no real film made end to end (not tested).
- Worker, 00:40: an idea with no picture of its own borrows an unlabelled Kanem/Borno map.
- Worker, 01:02: Publish Kit "Copied" marks are lost on reload. The phone answers 401 to a call made after the session ends, even for a write that went through.
- Lead, 21:17: Crossroads Make shows "never more than $0.15" against a $0.03 button. Your own's Make opens a confirm with no price. Lead's receipt; not reported fixed.
- Lead, 21:17: the Look sheet still has a length slider and a format row.
- Lead, 21:13: the Pact cannot be reached from either Make path (TEHUTI, 22:18: no pact route in sw.js or tap.rs).
- Rooms still load the old art file `art.js`, not `art5` (TEHUTI, 22:18; lead, 21:06).
- Appearance uses tiles where v5 shows rows (TEHUTI, 00:36).
- Journeys 39, 41, 49 to 54 fail in full order, pass alone (TEHUTI, 21:05). Journey 41 reported to pass after journey 34 (TEHUTI, 00:36).

## App engine and films
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD (unchanged). No new `juju make` run since 25 Nov.
- Finish check: 1 of 23 clauses true. Not done.
- No real 240p film has been made or played on 0.5.0. The suites used a stand-in Door with made-up lessons (worker, 00:40).
- Main does not compile in full; engine tests 178 of 195 pass; 17 fail from the 25 Nov merge (not re-run).
- Main's newest save is 8d83f900 (29 Nov 03:24). Release branch head is d3cd8dbb.
- Size: 38,423 lines in 15 crates; 60 skills; 29 decisions.

## Web app and rooms
- Web 0.5.0 is live at the public web address (TEHUTI, 03:21). Shows version 0.5.0 (measured).
- Passing in 0.5.0 (suites): Vessel crash fix; Crossroads Make price (worst case); Settings removed from Crossroads; leaf pencil edits the title; Shelf phone sheet on screen; Publish Kit; money left; Mojo jars; channel list privacy; sign-in.
- Open: Altar Settings opens New Vessel's reshape; "More ideas" changes the top leaf; Cards, Outliers, Refresh this branch and Plan the week are not built; a first-time Shelf with no channel bounces to the Altar; locked look cards are silent; four look cards have no still; Your own has no title or paste box.
- Conjuring with a run id gets 501. Conjuring and Spell Strip get 404 on a channel. The Pact is unreachable.
- Cauldron shows "Nothing cooking" while a failed film sits in the Door. Not reported fixed.
- Carved card art: 208 designs done; 6 of 40 cards have their emblem. No room uses it yet.

## Mac app and APK
- Mac: last named build 0.4.4. Not checked on a fresh install.
- APK 0.5.0: published, sha256 74b426d8…787c (TEHUTI, 03:21; downloaded and checked). Built from d3cd8dbb.
- Phone: opened on the v5 Gate, no crashes (worker, 02:54; 00:37). Phone test on the released app with Ambi's PIN started 04:06 (TEHUTI, worker). Result pending.
- No real phone model is named. Sound on iPhone and Safari not tested.

## Agents running now
- The live agent page did not answer; running count unknown.
- Worker: last message 04:06. Phone test with five testers and a stress round, 60 to 90 minutes, running.
- TEHUTI: last log 04:06 (release published; phone test started).
- Lead: last message 21:17 on 29 Nov.
- MUNGURA: last message 19:01 on 29 Nov.
- Mac load at 04:29: [6, 5, 4]. Four agent transcripts written in the last 10 minutes.

## Money spent on services
- Test ledger (04:29): 14,040 paid calls, $40.02 in all. OpenRouter $13.01, DeepSeek $11.67, Google $9.99, Inworld $4.20, Anthropic $0.73, WaveSpeed $0.29, unsettled $0.14.
- Release run: $60.46 of $80 at publish (TEHUTI, 03:21).
- Phone test account: $1.81 left (worker, 04:06). Not measured here.
- Join and overseer budgets: $7 per job (TEHUTI, 22:20).
- Door cap change ($200 a month, $4 a film): proposed, needs countersign, not deployed.
- Lead's Console balance: $197.70 at 16:12 on 29 Nov. Not re-checked.

## Broken, blocked or open
- Phone test: Altar picture (GEOTORYX) may be a missing-image placeholder. Testers checking. Not confirmed.
- Lock line reads 25 journeys; receipt shows 110 with 55 run. Not checked.
- Journey 21 needs `JUJU_CORE` set; not an app fault (worker).
- Journeys 39, 41, 49 to 54 fail in full order.
- Lead's two money faults at Crossroads (21:17): Make price "$0.15" vs "$0.03", and Your own's confirm with no price. Not reported fixed.
- The Pact is unreachable from Crossroads.
- Cauldron "Nothing cooking" fault: open.
- Money leak inv-money-11: open.
- No real 240p film finished on 0.5.0.
- PRs: 5 open, 19 merged, 9 closed. PR 29 cancelled. PR 30 checks red. PRs 31 to 33 checks failing or skipped.
- Credential pasted in chat (16:06 on 29 Nov): no report that it was deleted or rotated. Rotation is Ambi's.
- Not proven: a phone on a real device beyond the test phone; a fresh Mac install; a Shelf film or copy-title step on the real build.

## Waiting on Ambi
1. Read the verified phone-test problem list when it arrives (due about 05:30 to 06:00).
2. Rule on the Crossroads money faults and the Pact gap for 0.5.1.
3. Countersign the Door cap change ($200 a month, $4 a film).
4. Rule on money leak inv-money-11.
5. Judge the rebuilt screens and rewritten titles.
6. Delete the pasted credential and rotate it.
7. Name the first proof channel. Decide whether to keep the phone test PIN in use.
8. Pick the X bio.










































































# Sheet of 02:28 EAT, Mon 30 Nov 2026

## Changed since the last sheet
Covers 00:27 to 02:28 EAT, Mon 30 Nov 2026.
- Suites at 42ab3673 are green per TEHUTI (00:36): web 107 pass, 0 fail, 3 blocked by design; tap 54 pass, 0 fail, 1 blocked (j10). The lead's 00:27 "result not reported" is now answered.
- Dry run at 42ab3673: lock reads OK for web and phone. APK sha256 29ceaaab…abba (TEHUTI, 00:36). An APK built in this run is the one on disk; it is not the 17:54 build.
- Worker (00:40, 01:02, 01:33) calls the release CLEAN. Worker's own check: journey 21 fails until `JUJU_CORE` is set; it passes with it (2/2 web, 1/1 tap). Worker's verdict is by its own reading, not a second reviewer.
- Lead (21:05–21:17): ran a click sweep on the Crossroads, 32 presses on web 1440 and tap 390. The Pact was never reached. Lead's 21:17 receipt: 8 faults, 2 of them money.
- Money leak inv-money-11 and the Cauldron "Nothing cooking" fault: not reported as changed.
- Phone: the emulator launched the app with no crash lines. The Gate PIN was not available, so the doors were not tested (worker, 00:38).
- Not in the messages: the $80 cap as final. TEHUTI (22:21 and 23:18) says Ambi asked for it; the cap file reads 80.
- Mac load now [1, 1, 1]. Zero agent transcripts written in the last 10 minutes at the last sheet.

## What worked and what failed
**Worked** (by who measured):
- Web suite at 42ab3673: 107 pass, 0 fail, 3 blocked (TEHUTI, 00:36). Worker re-run at 01:02: 105 pass, 2 fail (journey 21), 3 blocked. Worker re-run at 01:33: same numbers, from the logs.
- Phone program on the Mac at 42ab3673: 54 pass, 0 fail, 1 blocked (TEHUTI). Worker: 53 pass, 1 fail (journey 21), 1 blocked.
- Journey 21 passes 2/2 web and 1/1 tap when `JUJU_CORE` points at juju-core (worker, 01:01).
- Journeys 59 to 63 red, then green (TEHUTI, 23:16).
- Lead's 21:17 check: Crossroads Make, pencil, Your own and Look controls mostly reached; the Pact was not.

**Failed or open:**
- Journey 21 fails by default. Its engine source folder is not in the checkout (worker, 00:59).
- Journeys 39, 41, 49 to 54 fail in full order but pass alone (TEHUTI, 21:05). Not reported fixed at 42ab3673; journey 41 is reported to pass after journey 34 (TEHUTI, 00:36).
- Lead, 21:17: Crossroads Make shows "never more than $0.15" against a $0.03 button. Your own's Make opens a confirm with no price. Two money faults open.
- Lead, 21:17: the Look sheet still has a length slider and a format row.
- Lead, 21:13: the Pact cannot be reached from either Make path. The lead did not verify Not now or Make it.
- Worker, 00:40: an idea with no picture of its own borrows an unlabelled Kanem/Borno map.
- Worker, 01:02: Publish Kit "Copied" marks are lost on reload. The phone answers 401 to any call made after the session ends, even for a write that went through.

## App engine and films
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD (unchanged). No new `juju make` run since 25 Nov.
- Finish check: 1 of 23 clauses true. Not done.
- No real 240p film has been made or played on 0.5.0. The worker says the suites used a stand-in Door with made-up lessons (worker, 00:40).
- Main does not compile in full; engine tests 178 of 195 pass; 17 fail from the 25 Nov merge (unchanged; not re-run).
- Main's newest save is 8d83f900 (29 Nov 03:24). Release branch head is 42ab3673.
- Size: 38,423 lines in 15 crates; 60 skills; 29 decisions.

## Web app and rooms
- Web build matches `mockups/r2` byte for byte (worker, 00:14; TEHUTI, 00:36).
- 22 rooms drawn (fact). The worker's contact sheet counts 23 rooms at 390 dark.
- Passing in 0.5.0: Vessel crash fix; Crossroads Make price; Settings removed from Crossroads; leaf pencil edits the title; Shelf phone sheet on screen; Publish Kit; money left; Mojo jars; channel list privacy; sign-in (journeys 34, 6, 56 to 63, 90).
- Open, not reported fixed: Altar Settings opens New Vessel's reshape; "More ideas" changes the top leaf; Cards, Outliers, Refresh this branch and Plan the week are not built (lead, 21:15; TEHUTI, 22:18); a first-time Shelf with no channel bounces to the Altar; locked look cards are silent; four look cards have no still; Your own has no title or paste box; Vessel at 390 and film controls not run.
- Conjuring with a run id gets 501. Conjuring and Spell Strip get 404 on a channel. Pact is unreachable from Crossroads: no pact route in sw.js or tap.rs (TEHUTI, 22:18).
- Cauldron shows "Nothing cooking" while a failed film is in the Door. Not reported fixed.
- Rooms still load the old art file `art.js`, not `art5` (TEHUTI, 22:18; lead, 21:06).
- Appearance uses tiles where v5 shows rows (TEHUTI, 00:36; worker, 00:36).
- Carved card art: 208 designs done; 6 of 40 cards have their emblem. No room uses it yet.

## Mac app and APK
- Mac: last named build 0.4.4. Icon swapped and re-signed locally. Not checked on a fresh install.
- APK: the build at 42ab3673 is sha256 29ceaaab…abba (TEHUTI, 00:36; worker, 00:36). Its rooms match the prepared set, except one phone.js line (worker).
- The 17:54 APK at 262f5603 is superseded.
- Phone: launched on the emulator, permission Allow, no crash lines (worker, 00:37). The Gate needs a PIN; the worker did not have one. Doors not tested. Worker's verdict: FAIL (blocked at the Gate). The worker also reports the phone smoke test did not pass.
- Phone tests run on the Mac over HTTP with a stand-in Door. The Android shell is not pressed by a real journey.
- No real phone tested. Sound on iPhone and Safari not tested.

## Agents running now
- The live agent page did not answer at the last sheet; running count unknown.
- Lead: last message 21:17 (click sweep done; receipt at runs/fleet/click/r2-2.json).
- Worker: last message 01:33. Verdict CLEAN at 42ab3673, nothing further pending.
- TEHUTI: last log 23:18 (repair round); 00:36 integration entry. No newer log.
- MUNGURA: last message 19:01.
- Release run: join, phone check, two reviewers and publish were pending at 00:27. No report of them finishing; the phone check is stuck at the Gate.

## Money spent on services
- Test ledger (last sheet): 14,040 paid calls, $40.02 in all. OpenRouter $13.01, DeepSeek $11.67, Google $9.99, Inworld $4.20, Anthropic $0.73, WaveSpeed $0.29, unsettled $0.14.
- Release cap: $80, final (TEHUTI, 22:21; cap file reads 80). Ambi's ask of the $80 as final is reported by TEHUTI (23:18); not in the messages themselves.
- Spend at 20:40 was $36.54 of $50 (TEHUTI). Estimates after that: about $48 used at 22:22, about $25 left at 23:18 (worker estimates). Not measured.
- Join and overseer budgets: $7 per job (TEHUTI, 22:20).
- Door cap change ($200 a month, $4 a film): proposed, needs countersign, not deployed.
- Lead's Console balance: $197.70 at 16:12 Sun. Not re-checked.

## Broken, blocked or open
- 0.5.0 is not published. Publish step not reported.
- Journey 21 needs `JUJU_CORE` set; not a fault in the app (worker).
- Journeys 39, 41, 49 to 54 fail in full order (TEHUTI, 21:05); pass alone.
- Lead's two money faults at Crossroads (21:17): Make price "$0.15" vs "$0.03", and Your own's confirm with no price.
- The Pact is unreachable from Crossroads.
- Phone faults 7 to 10 (juju-core switch, session loss, land-110m pack, loudness) not done. They need film builds, and the Door needs shared lock state (TEHUTI, 19:52).
- Door deploy is not in 0.5.0.
- Money leak inv-money-11: open.
- No real 240p film has been finished on 0.5.0.
- PRs: 5 open, 19 merged, 9 closed. PR 29 cancelled. PR 30 checks red. PRs 31 to 33 checks failing or skipped.
- Credential pasted in chat (16:06 Sun): no report that it was deleted or rotated. Rotation is Ambi's.
- Brand: three X bio options written (13:01 Sun); none chosen.
- Not proven: a phone on a real device; a fresh Mac install; a Shelf film or copy-title step on the real build.

## Waiting on Ambi
1. Confirm the $80 cap as the last money for 0.5.0. TEHUTI says Ambi asked; the messages do not show it.
2. Rule on the Blacksite deletion (deleted 20:20; lessons kept as text).
3. Countersign the Door cap change ($200 a month, $4 a film).
4. Rule on money leak inv-money-11.
5. Decide the two Crossroads money faults and the Pact gap: fix before publish, or ship with them.
6. Judge the rebuilt screens and rewritten titles before publish.
7. Delete the pasted credential and rotate it.
8. Name the first proof channel and the phone model. Plug in a real phone and give the Gate PIN for the test instance.
9. Pick the X bio.











































































# Sheet of 00:27 EAT, Mon 30 Nov 2026

## Changed since the last sheet
Covers 22:26 to 00:27 EAT, Mon 30 Nov 2026.
- Publish Kit now loads on web and phone at both sizes, with Copy working (journey 59, commit 2dd5ea41; worker). This closes the 501 route fault from the last sheet.
- Money left is now cap minus spent, not a rounded figure (journey 60, web and tap, a877d601; worker).
- Mojo Bag jars show money left. A pot under $0.50 is marked low (journey 61, web only, 32c713ea; worker).
- One person's channel list no longer shows to the next person who signs in (journey 62, web 24ae12ee, phone 3b472fdc; worker).
- On phone, a dropped sign-in opens the sign-in screen, not an empty Shelf (journey 63, 520060f9; worker).
- The overseer's round: the worker reports 18 saved app fixes, each with a click test that failed before and passes after. No one else has checked them.
- Test setup changes: room-copy path fixed (a9d407ed); journey 45 signs Ambi back in (c1f73588); journey 49 needs the delete confirm and now runs last as j89; journey 41 passes after journey 34. Journey 39 now skips controls off screen and passes. The worker calls this a test change, not an app fix.
- Release branch head is 42ab3673 (worker, 00:14). Both suites were rerun there from about 00:14. The lock refused once at 00:14: it counts 25 journeys, and the web service file's commit stamp did not match.
- TEHUTI's log (23:18) says Ambi asked for $80 as the last money for 0.5.0. The cap file reads 80. This is not in the messages.
- Mac load rose from [2, 2, 3] to [10, 12, 12]. No agent transcript was written in the last 10 minutes.

## What worked and what failed
**Worked** (as stated by who measured):
- Full suites at 1ef38f25 (worker, 23:31): web 100 pass, 7 fail, 3 blocked. Phone 101 pass, 6 fail, 3 blocked.
- Journeys 50 to 54: 14 of 14 on web and phone (TEHUTI, 19:52).
- Journeys 59 to 63 went red, then green (worker).

**Failed or open:**
- Suites are not all green. Journey 10 needs a different stand-in Door. Journey 21 needs an environment setting, no code change. Journey 41 fails in full order but passes alone.
- The result of the rerun at 42ab3673 is not reported as of 00:27.
- Refused by TEHUTI (19:31), still true: the Door-gone state shows the Gate; the Mojo pill 7-day figure.
- Pact is unreachable from Crossroads. No pact route exists in either program.
- Cauldron shows "Nothing cooking" while a failed film is in the Door. Not reported fixed.
- The Look sheet still has the length slider and size row. Journey 33 tests it.

## App engine and films
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest run 25 Nov. No new `juju make` film since.
- Finish check: 1 of 23 clauses true. Not done.
- Super Juju: one 240p run measured (TEHUTI, 15:20). Thinking $0.16 to $0.36. A whole 240p film $0.33 to $0.42. No full film finished.
- Juju Motion drifts between identical runs. Determinism is open.
- Main does not compile in full. Engine tests: 178 of 195 pass; 17 fail from the 25 Nov merge.
- Main's newest save is still 8d83f900 (29 Nov 03:24). The release branch is at 42ab3673.
- Size: 38,423 lines in 15 crates; 60 skills; 29 decisions.

## Web app and rooms
- The web build matches the prepared rooms byte for byte (worker, 00:14).
- 22 rooms drawn.
- Tested and passing in 0.5.0: Vessel crash fix (journey 90); Crossroads Make price (34, 6); Settings removed from Crossroads (56); leaf pencil edits the title (57); Shelf phone sheet on screen (58); Publish Kit (59); money left (60); Mojo jars (61); channel list privacy (62); sign-in (63).
- Still open, not reported fixed: Altar Settings opens New Vessel's reshape; "More ideas" changes the top leaf; Cards, Outliers, Refresh this branch and Plan the week not built; a first-time Shelf with no channel bounces to the Altar; locked look cards are silent; four look cards have no still; Your own has no title or paste box; Vessel at 390 and film controls not run.
- Conjuring with a run id gets 501. Conjuring and Spell Strip get 404 on a channel.
- Web Post it stays dimmed with no reason shown.
- Rooms still draw with the old art file, not the new art set (worker, 22:19). The worker names this the biggest open item.
- Carved card art: 208 designs done; 6 of 40 cards have their emblem. No room uses it yet.

## Mac app and APK
- Mac: last named build 0.4.4. Icon swapped and re-signed locally. Not checked on a fresh install.
- APK: the only one on disk is 0.5.0, built 17:54 at 262f5603. It predates every fix above and has not been rebuilt. The worker says its rooms file differs from the prepared one by one phone line.
- Phone tests run as a Mac program over HTTP, with a stand-in for the Door. The Android shell itself is not pressed.
- No real phone tested. Sound on iPhone and Safari not tested.

## Agents running now
- The live agent page did not answer. The running count is unknown.
- Worker: last message 00:14. Rerunning both suites at 42ab3673. Drafting the test target list.
- Overseer (one Opus): the worker reports its 18 fixes are done. Its session did not close by itself. The worker expects the 80-minute limit to end it about 23:41. Not confirmed.
- Release run: join, phone check, two reviewers and publish are still pending. The worker expects the next step around 00:30.
- TEHUTI: last log 23:18. Lead: last message 18:13. MUNGURA: last message 19:01.

## Money spent on services
- Test ledger: 14,040 paid calls, $40.02 in all. OpenRouter $13.01, DeepSeek $11.67, Google $9.99, Inworld $4.20, Anthropic $0.73, WaveSpeed $0.29, unsettled $0.14. Unchanged.
- Last paid answers: DeepSeek 29 Nov 19:31; OpenRouter 19:35; Google 15:37; Inworld 15:36; Anthropic 15:34; WaveSpeed 25 Nov 11:24.
- The ledger has no paid answer after 19:35, though the release run kept working until 00:14. Release spend is only agent estimates.
- Release cap: $80, set final (TEHUTI, 23:18). Worker estimates: about $48 used and $32 left at 22:22; about $25 left at 23:18. About $5 of the $7 overseer round was spent (worker, 23:31). Estimates only.
- Join and overseer budgets are $7 per job.
- Lead's Console balance: $197.70 at 16:12 Sun. Not re-checked.
- Door cap change ($200 a month, $4 a film): proposed, needs countersign, not deployed.
- A full film: about $2.50 with fold, $16 to $20 without. Estimated, not measured.

## Broken, blocked or open
- 0.5.0 is not published.
- Suite result at 42ab3673 is unknown. The lock refused at 00:14.
- Journey 39 passes after a test change. The app is not shown fixed.
- Journey 41 failure is order-based and only partly addressed.
- The worker's list holds 22 more sweep faults for 0.5.1. The lead must rule on two: whether the Cauldron lists films made on the other phone, and where sign-in lands after a session expires.
- Serve faults 1, 2, 3, 6 and writing speed have no owner group. The lead must route them.
- Phone faults 7 to 10 (juju-core switch, session loss, land-110m pack, loudness) not done. They need film builds, and the Door needs shared lock state.
- Door deploy is not in 0.5.0.
- Money leak inv-money-11: open.
- PRs: 5 open, 19 merged, 9 closed. PR 29 cancelled. PR 30 checks red. PRs 31 to 33 checks failing or skipped.
- A credential pasted in chat (16:06 Sun): no report that it was deleted or rotated. Rotation is Ambi's.
- Brand: three X bio options written (13:01 Sun); none chosen.
- Not proven: a phone on a real device; a fresh Mac install; a Shelf film or copy-title step on the real build.

## Waiting on Ambi
1. Confirm the $80 cap as the last money for 0.5.0. The day log says Ambi asked; the messages do not show it.
2. Rule on the Blacksite deletion (deleted 20:20; lessons kept as text).
3. Countersign the Door cap change ($200 a month, $4 a film).
4. Rule on money leak inv-money-11.
5. Decide the Cauldron fault: fix before publish, or ship with it.
6. Judge the rebuilt screens and rewritten titles before publish. The lead says one still reads awkward.
7. Delete the pasted credential and rotate it. Ambi's key was saved to the Mac keychain at 19:09; value not logged.
8. Name the first proof channel and the phone model. Plug in a real phone.
9. Pick the X bio.












































































# Sheet of 22:26 EAT, Sun 29 Nov 2026

## Changed since the last sheet
Covers 20:24 EAT to 22:26 EAT, Sun 29 Nov 2026.
- Phone program: the phone tap fixes at 49091e7e are still the base. Worker (21:58) reran the phone story at 390 px on build 917e5824 with the tap binary from 49091e7e. Four faults found; the report is `runs/fleet/click/r2-7.json`.
- Phone Shelf sheet: the sheet sat 195 px off the left edge (`shelf.html:51` with `kit2.css` centring). Fixed at cd85ef34 (worker, 22:19). Journey 58 red then green.
- Phone Publish Kit: the kit asks `/api/films/<id>/kit`, which returns 501 on both targets. The handler exists only at `/api/tap/films/<id>/kit`. Worker (22:22) added a fallback to the phone's kit route. Not verified.
- Web Shelf sheet and Publish Kit: a dimmed Post it has no reason shown. Confirmed by shot (worker, 21:58).
- Crossroads money: the Make button shows the most a film may cost; the confirm repeats it; the 600 MB line is gone (commit 375a0f3c, journeys 34 and 6, worker 22:02 to 22:19).
- Crossroads Settings removed (bd715e8c, journey 56). Vessel owns Settings, per the chart.
- Leaf pencil now edits the title in place with "Go · $x" (fc9d3c04, journey 57).
- Vessel with no channel no longer crashes (111c833d, journey 90). Open tab marked as open.
- Resweep: 34 problems left after the second tester round (TEHUTI, 22:20). Worker says about 28 serious and 3 money. 7 fixed (see above); 27 not fixed.
- Release run: spent about $45 of $50 by 22:20. Cap raised to $80 (lead's command line `juju-lead cap 80; juju-lead ship`, TEHUTI 22:21). The worker says the run is already going on the new cap. No Ambi confirmation appears in the messages.
- Overseer: one Opus fixing the remaining serious faults, money first. Worker says it stops at $80 or after two reviewer blocks.
- Pull requests unchanged: 5 open, 19 merged, 9 closed.
- Main's newest save is still 8d83f900 (29 Nov 03:24).

## What worked and what failed
**Worked** (as stated by who measured):
- Crossroads Settings removed: journey 56 passes (worker, 22:19).
- Shelf phone sheet on screen and above the veil: journey 58 passes (worker, 22:19; screenshot looked at).
- Vessel crash fix: journey 90 red then green (worker, 22:01).
- Crossroads Make price: journeys 34 and 6 pass on web and tap (worker, 22:19).
- Leaf pencil: journey 57 passes (worker, 22:19).
- j55, 10 of 10 on web and tap (worker, 22:19; receipts `runs/journey/j55/`).
- Tap story at 390 px: 12 runs (4 web, 8 tap), 17 taps per target, about 18 s (worker, 21:58).

**Failed or refused:**
- Phone story, fault 4: the Shelf card opens a sheet that cannot act; the phone's mend route returns 501 (worker, 21:49). Sheet fixed; mend route not reported fixed.
- Web Post it: stays dimmed with no reason (worker, 21:58, confirmed by shot).
- Phone publish kit: 501 on `/api/films/<id>/kit` (worker, 21:56).
- Pact: unreachable from Crossroads; neither `sw.js` nor `tap.rs` has `/api/pacts`. Must be built in both (worker, 22:19).
- Look sheet: still has the length slider and size row. Not touched; journey 33 tests it.
- Refused earlier, unchanged: Door-gone shows the Gate (TEHUTI, 19:31); Mojo pill 7-day figure (TEHUTI, 19:31).
- Journey sessions: session lost mid-suite; j39, j41, j49 to 54 fail in full order, pass alone (TEHUTI, 21:05). Not reported fixed.
- Worker warning: the Shelf film and the copy-title step never ran on the real build. Nothing draws a film on either target here. Fixtures used.

## App engine and films
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest run 25 Nov. No new `juju make` film since.
- Finish check: 1 of 23 clauses true. Not done.
- Super Juju: one 240p run measured (TEHUTI, 15:20). No full film finished.
- Cauldron shows "Nothing cooking" while a planted failed film is in the Door (lead, 18:13). Not fixed.
- Juju Motion drifts between identical runs. Determinism open.
- Main does not compile in full. Engine tests: 178 of 195 pass, 17 fail from the 25 Nov merge.

## Web app and rooms
- Release branch: release/0.5.0 at 917e5824 (worker, 21:58 build; TEHUTI 21:05). Then the worker's commits at 111c833d, 375a0f3c, bd715e8c, fc9d3c04, cd85ef34 (22:19).
- Full web suite (TEHUTI, 21:05): 79 pass. Journeys 39, 41, 49 to 54 fail in full order, pass alone.
- Still open from the 18:13 sweep:
  - Altar ⋯ Settings opens New Vessel's reshape, not the Vessel.
  - "More ideas" changes the top leaf.
  - Pact unreachable from Crossroads.
  - Cards, Outliers, Refresh this branch, Plan the week not built.
  - A first-time Shelf with no channel bounces to the Altar.
  - Locked look cards are silent; four look cards have no still; Your own has no title or paste box.
  - Vessel room, 390x844 controls and film controls not run.
- Rooms still on `art.js`, not `art5` (worker, 22:19). Biggest open item the worker names.
- Carved card art: 208 designs finished; 6 of 40 cards have their emblem. No room uses the art yet.

## Mac app and APK
- Mac: 0.4.4 is the last named build. Icon swapped and re-signed locally (11:22). Not checked on a fresh install.
- APK: 0.5.0 built 17:54 at 262f5603. It is the only APK on disk. It predates the fixes above. Not rebuilt in this window.
- Not pressed: the Android shell itself (WebView, JNI, MediaCodec). Phone tests run as a Mac program over HTTP with a stand-in for the Door.
- No real phone tested. Sound on iPhone and Safari not tested.

## Agents running now
- The live agent page did not answer, so the running count is unknown.
- Release run: the overseer (one Opus) is fixing the remaining serious faults, money first. The worker says it is running on the $80 cap. Joining, phone check, two reviewers and publish still pending.
- Worker: journeys j59 (Publish Kit) in progress, red on old rooms then green on fixed. Last message 22:23.
- TEHUTI: last message 22:21 (cap $80 set). Last day log entry 22:21.
- Lead: last message 18:13 (click sweep). Its two test servers were stopped.

## Money spent on services
- Test ledger: 14,040 paid calls, $40.02 in all. OpenRouter $13.01, DeepSeek $11.67, Google $9.99, Inworld $4.20, Anthropic $0.73, WaveSpeed $0.29, unsettled $0.14.
- Last successful answers: DeepSeek 19:31; OpenRouter 19:35; Google 15:37; Inworld 15:36; Anthropic 15:34; WaveSpeed 25 Nov 11:24.
- Release run: about $45 of $50 spent by 22:20 (TEHUTI). Cap raised to $80 at 22:21. Worker estimates about $48 used and $32 left at 22:22. The worker estimates $25 to $35 more to publish, roughly $80 total. Estimate only.
- Per job budgets: join step and overseer raised from $4 to $7 (TEHUTI, 22:20). Worker says the join step had hit its $4 cap with 79 passed and 13 failed.
- Cap history: $30 earlier, $50 from 19:19, $80 from 22:21. No Ambi ruling on the raise appears in the messages.
- Lead reported a Console balance of $197.70 at 16:12. Not re-checked.
- Super Juju per film: thinking $0.16 to $0.36 (measured). A 240p test film, whole, $0.33 to $0.42 (TEHUTI 15:20). A full film: about $2.50 with fold, $16 to $20 without (estimated, not measured).
- Door cap: code moves from 5 to 24 (14:01). Proposed limit $200 a month and $4 a film. Needs countersign. Not deployed.

## Broken, blocked or open
- 0.5.0 not published. The release run is going on the $80 cap.
- 27 of 34 resweep faults not fixed (worker, 22:19). Mostly need new features.
- Publish Kit route mismatch (`/api/films/<id>/kit` 501): fallback added at 22:22, not verified.
- Web Post it dimmed with no reason shown: open.
- Pact unreachable: needs `/api/pacts` in `sw.js` and `tap.rs`.
- Cauldron "Nothing cooking" fault: open.
- Route faults: `/api/runs` 501 fixed. Channel 404 on Conjuring and Spell Strip: journey 36 passes by showing the "not here" message. Cause not reported fixed.
- Phone faults 7 to 10: open, not run.
- Serve faults 1, 2, 3, 6 and writing speed (juju-maps): no owner group. The lead must route them (MUNGURA, 19:01).
- Door: deploy not in 0.5.0. Shared lock state missing. Cap change needs countersign.
- Money leak inv-money-11: open todo. Ambi has not ruled.
- Journey 49 deletes channels without `?confirm=DELETE`, so it cannot empty the tap program. Journey 90 sends it.
- Session loss mid-suite: journeys 39, 41, 49 to 54 fail in full order (TEHUTI, 21:05). Not reported fixed.
- Full tap suite not run. Web suite: 79 pass (21:05).
- PRs 31 to 33: checks fail or are skipped. PR 29 cancelled. PR 30 checks red.
- Secret: a credential was pasted in chat (16:06). The lead asked Ambi to delete it; rotation is Ambi's. Ambi's key was saved to the Mac keychain (19:09), value not logged.
- Brand: the two X bio files disagree. Three options were written (13:01); no human has chosen.
- Not proven: any phone on a real device; a fresh Mac install; a Shelf film or copy-title step on the real build.

## Waiting on Ambi
1. Confirm the $80 release cap. Lead's command: `juju-lead cap 80; juju-lead ship`. Worker says it is already running; no confirmation in the messages.
2. Rule on the Blacksite deletion. Its lessons are kept as text. Deleted 20:20 by the worker.
3. Countersign the Door cap change: $200 a month, $4 a film.
4. Rule on money leak inv-money-11.
5. Decide the Cauldron fault: fix it before publish, or ship with it.
6. Judge the rebuilt screens and the rewritten titles before publish; the lead says one still reads awkward.
7. Delete the pasted credential and rotate it.
8. Name the first proof channel and the phone model. Plug in a real phone.
9. Pick the X bio.













































































# Sheet of 20:24 EAT, Sun 29 Nov 2026

## Changed since the last sheet
Covers 18:23 to 20:24 EAT, Sun 29 Nov 2026.
- Phone program: six money and data faults fixed in commit 49091e7e on release/0.5.0. Journeys 50 to 54 went from 4 of 14 to 14 of 14 on web and tap at 390 and 1440 (worker, 19:53, measured). The 5x worst-case price is the worker's own number; the lead must confirm it.
- Web: Publish Kit no longer picks a film when none is given (0bbee8cc). Journey 37 failed before and passes on both targets (worker, 19:43, measured).
- Shell group: 4 fixed at 455ee7c5, 2 refused (TEHUTI, 19:31). Refused: the Door-gone Gate; the Mojo pill's 7-day figure, because neither sends one.
- Serve: fixes dbf9a02a and b34fc5a0. Make with no kind now asks for one in plain words. Mend and ideas work on test servers under the cap. Measured on a local copy only (TEHUTI, 19:36).
- Rooms-b: journeys 1, 2, 5 and 14 pass on bd6c013f. Journeys 27 and 32 to 36 pass at both sizes after fixes at 8de3a0b6 and a4effd20 (worker, 19:43).
- Eleven screens rebuilt in the 0.5 design. Testers reported 37 problems; an Opus reader reduced them to real ones (TEHUTI, 19:10).
- Release runner hardened after two fresh reviews (TEHUTI and worker, both 19:40). The two messages give different counts, 17 and 8. The worker says "published" now counts only when the live site shows 0.5.0 and the APK fingerprint matches.
- Blacksite deleted: 40 GB freed, 50 GB free (worker, 20:21). Its lessons were saved as text first. An automatic cleaner now runs below 8 GB free (worker, 20:20).
- Pull requests unchanged: 5 open, 19 merged, 9 closed. Main's newest save is still 8d83f900 (29 Nov 03:24).

## What worked and what failed
**Worked** (as stated by who measured):
- Phone journeys 50 to 54 at 390 and 1440 (worker, measured).
- Journey 36: Conjuring and Spell Strip now show "That channel is not here" (worker).
- Make checks the worst price first. A Make at $0.10 left returns 402. A locked Make returns 423 (worker, journeys 50 and 52).
- Super Juju on the API, one 240p film: thinking $0.2815, cache read 94.4% on call 2 (TEHUTI 14:01, measured).
- Money property tests: 95 properties, two reviews signed (MUNGURA 14:06). Not re-run here.

**Failed or refused:**
- Full web suite with the fixes overlaid: 48 pass, 31 fail, 3 blocked (worker 19:43). The worker says most fails come from the rooms shim, which lacks the money and learn hooks. Rerunning at 20:24.
- Phone faults 7 to 10 refused for now: the phone runs a stand-in engine, not juju-core; sign-in is lost after a restart; the land-110m map pack is missing; films are too quiet and freeze. Each needs a juju-core build and real 240p films (worker).
- Phone spending lock is device-only. A web lock does not stop the phone. The Door has nowhere to store it (worker).
- Architect spent $0.548 from the OpenRouter pot on Claude calls before the correction (13:01). Scripts now refuse Claude through OpenRouter.
- Ambi said "ship 0.5.0 as is, no app redesign" (12:25). The release was held until the 0.5 design reached the real screens.
- Ambi refused title packaging and "shortest distances between today and tomorrow" (earlier, unchanged).

## App engine and films
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest run 25 Nov. No new `juju make` film since.
- Finish check: 1 of 23 clauses true. Not done.
- Super Juju: one 240p run measured. No full film finished. The last sheet said round 2 was paused until 0.5.0 ships. TEHUTI's 15:20 message said round 2 builds had started. No newer message settles it.
- Cauldron shows "Nothing cooking" while a planted failed film is in the Door (lead, 18:13). The worker found the same root: failed Door films map to "elsewhere" (19:43). Not fixed.
- Juju Motion drifts between identical runs. Determinism open.
- Map engine had been borrowing parts from Blacksite. The worker moved them into Juju's storage and says the engine still finds them.
- Bug ledger: 967 bugs, 1041 invariants, 152 suspects, 45 plan batches. No invariant executed.
- Main does not compile in full. Engine tests: 178 of 195 pass, 17 fail from the 25 Nov merge.

## Web app and rooms
- Release branch: 0.5.0 base 262f5603, plus the fixes committed after it, listed above.
- Fixed: prices on Make and on ideas (49091e7e); purse matches `/api/money`; Publish Kit with no film; the `/api/runs` 501s.
- Still open from the 18:13 sweep, not re-run unless stated:
  - Altar ⋯ Settings opens New Vessel's reshape, not the Vessel.
  - "More ideas" changes the top leaf.
  - Pact is unreachable from Crossroads and has no quote route on web or tap.
  - Crossroads controls with no route are listed in PORT-NEEDS.
  - A first-time Shelf with no channel bounces to the Altar.
  - Locked look cards are silent; four look cards have no still; Your own has no title or paste box.
  - Vessel room, 390x844 controls and film controls not run.
- Carved card art: 208 designs finished; 6 of 40 cards have their emblem. No room uses the art yet (TEHUTI, 13:01).

## Mac app and APK
- Mac: 0.4.4 is the last named build. Icon swapped and re-signed locally (11:22). Not checked on a fresh install.
- APK: 0.5.0 built 17:54 at 262f5603. It is the only APK on disk. It predates the phone and shell fixes above; the release runner is joining them now.
- Not pressed: the Android shell itself (WebView, JNI, MediaCodec). Phone tests run as a Mac program over HTTP with a stand-in for the Door.
- No real phone tested. Sound on iPhone and Safari not tested.

## Agents running now
- The live agent page did not answer, so the running count is unknown.
- Worker: active at 20:24. Rerunning the web suite on the default shim, and journey 10 alone on the rooms shim. Puppeteer's shared install broke; checking it.
- Release runner: restarted at 20:14 with the fixes joined, then a second round of testers.
- TEHUTI: last message 20:20 (disk cleaner).
- Lead: last message 18:13 (click sweep). Its two test servers were stopped.
- Paused: main repair (10:01, for disk). Super Juju round 2 (per last sheet).

## Money spent on services
- Test ledger: 14,040 paid calls, $40.02 in all. OpenRouter $13.01, DeepSeek $11.67, Google $9.99, Inworld $4.20, Anthropic $0.73, WaveSpeed $0.29, unsettled $0.14.
- Last successful answers: DeepSeek 19:31; OpenRouter 19:35; Google 15:37; Inworld 15:36; Anthropic 15:34; WaveSpeed 25 Nov 11:24.
- Release run: $32.54 of $50 spent (worker, 20:21). If all passes first time, $50 is enough. A repair round needs about $17.50 more. The runner then stops and shows the command to raise the cap.
- Cap history: $30 earlier, $50 from 19:19 (TEHUTI). No Ambi ruling on the raise appears in the messages.
- Lead reported a Console balance of $197.70 at 16:12. Not re-checked.
- Super Juju per film: thinking $0.16 to $0.36 (measured). A 240p test film, whole, $0.33 to $0.42 (TEHUTI 15:20). A full film: about $2.50 with fold, $16 to $20 without (estimated, not measured).
- Door cap: code moves from 5 to 24 (14:01). Proposed limit $200 a month and $4 a film. Needs countersign. Not deployed.

## Broken, blocked or open
- 0.5.0 not published. The release runner is still going.
- Cauldron "Nothing cooking" fault: open.
- Route faults: `/api/runs` 501 fixed. Channel 404 on Conjuring and Spell Strip: journey 36 passes by showing the "not here" message. Cause not reported fixed.
- Phone faults 7 to 10: open, not run.
- Serve faults 1, 2, 3, 6 and writing speed (juju-maps): no owner group. The lead must route them (MUNGURA, 19:01).
- Door: deploy not in 0.5.0. Shared lock state missing. Cap change needs countersign.
- Money leak inv-money-11: open todo. Ambi has not ruled.
- Blacksite: left for Ambi's decision at 16:25 (TEHUTI). Deleted at 20:20 by the worker. No Ambi ruling appears in the messages.
- Full tap suite not run. Web suite: 31 fail (19:43).
- PRs 31 to 33: checks fail or are skipped. PR 29 cancelled. PR 30 checks red.
- Secret: a credential was pasted in chat (16:06). The lead asked Ambi to delete it; rotation is Ambi's. Ambi's key was saved to the Mac keychain (19:09), value not logged.
- Brand: the two X bio files disagree. Three options were written (13:01); no human has chosen.
- Not proven: any phone on a real device; a fresh Mac install.

## Waiting on Ambi
1. Rule on the Blacksite deletion. Its lessons are kept as text.
2. Countersign the Door cap change: $200 a month, $4 a film.
3. Rule on money leak inv-money-11.
4. Confirm the $50 release cap, raised by the runner.
5. Decide the Cauldron fault: fix it before publish, or ship with it.
6. Ship 0.5.0 when the runner reports, or hold. Judge the rebuilt screens and the rewritten titles; the lead says one still reads awkward.
7. Delete the pasted credential and rotate it.
8. Name the first proof channel and the phone model. Plug in a real phone.
9. Pick the X bio.














































































# Sheet of 18:23 EAT, Sun 29 Nov 2026

## Changed since the last sheet
- Covers 16:22 EAT to 18:23 EAT, Sun 29 Nov 2026.
- Release 0.5.0 is built on `release/0.5.0` at commit 262f5603 (17:54, TEHUTI). Build matches on the checkout and targets.json (18:06, lead). Not published.
- Gate room committed c19b6419 (17:23, TEHUTI). Crossroads ported to v5, committed 43c26826 (16:54, TEHUTI). Both pass some journeys; see Web app.
- Shelf room (tank.html) written and under a browser probe at 16:22 (worker). Not tested end to end.
- Click sweep, round 1 (18:22, worker): 9 faults recorded in `runs/fleet/click/r1-1.json`. Round 1 is partial.
- Click sweep, round 1, lead (18:13): 4 wrong-result faults at 1440 on web, same 3 wrong-result faults on tap. 0 dead controls on both targets (49 presses each). The 390x844 runs and the film controls were not run. The lead's receipt is `runs/fleet/click/r1-3.json`, uncommitted.
- Lead's fault list (18:13): Cauldron shows "Nothing cooking" while a planted failed film is in the Door. Conjuring with a run id returns 501. Conjuring and Spell Strip return 404 on a channel route. Cause not proven.
- Worker's fault list (18:11 to 18:13, `r1-2.json`): 3 money faults, 3 wrong-result, 4 dead-control, 0 layout. Includes "Make" with no price on the sheet, "More ideas" with no price, Pact unreachable from Crossroads, Open button needs name and a confirm box.
- Correction to the sheet at 16:22: the last sheet said Mojo Bag pill was going to the tank room; not confirmed.
- Disk: 4.7 GB free at 17:54 (TEHUTI). Earlier 9.6 GB at 16:22 is stale.
- Money: API credit issue at 16:06 (blocked). Lead reports $197.70 left in Console at 16:12. Lead reports real Super Juju calls about $2.30 total (16:12). Not re-checked here.
- Super Juju round 2 and money follow-up remain paused until 0.5.0 ships (16:12, lead).
- Mac load last seen [14, 11, 8] (18:23). Main has not moved: newest save 8d83f900 (29 Nov 03:24).
- Pull requests: 5 open, 19 merged, 9 closed. PRs 31 to 33 still show failing or skipped checks.

## What worked and what failed
**Worked** (as stated by who measured):
- Super Juju on the API: one 240p film, thinking $0.2815, cache read 94.4% on call 2 (TEHUTI 14:01, measured).
- Super Juju round 1 at 240p: thinking $0.16 warm, $0.27 to $0.28 cold; whole film $0.33 to $0.42 (TEHUTI 15:20, measured).
- Money property tests: 95 properties, 20+ leaks fixed, z3 cap proof, two reviews signed (MUNGURA 14:06). Not re-run here.
- Web journeys at 12:20: 48 pass, 0 fail, 2 blocked on the release checkout (MUNGURA, measured). Phone: 23 pass, 1 fail, 1 blocked (same receipt).
- Gate: journeys 1 and 10 pass at 390 and 1440 on web, and at 390 on tap (TEHUTI 17:23, measured).
- Crossroads v5: web journeys 16 of 16 at 390 and 1440, tap 8 of 8 at 390 (TEHUTI 16:54, measured).
- Integration suites at 17:54 (TEHUTI): web 48 pass, 0 fail, plus j10 2 of 2; tap 24 pass, 0 fail, plus j10 1 of 1. Dry-run release rc 0.

**Failed:**
- Phone j21 fails: only makeable kinds are dealt, offered and ordered (12:20 receipt).
- Round 1 release: packed old screens, PIN digit leak, click tests 2 pass, 44 fail, 4 stuck (TEHUTI 11:54). Safety lock refused publish.
- First API release lead refused: "Credit balance is too low" (16:06). Nothing spent.
- Super Juju end-to-end run stopped at the voice on a full disk (14:01).
- Test server cannot find ideas or steer (cfg.rs:21, 403); Door off on test servers (door.rs:14) (13:27).
- Juju Motion one of three renders drifted from frame 320 (cause not traced).
- Spirit: ghosting still visible at 24 s (10:39).
- Click sweep (18:13, lead; 18:22, worker): wrong results and dead or missing controls listed in the sections below. Verified by screenshots, per the worker.
- Architect spent $0.548 from the OpenRouter pot on Claude calls before the correction (13:01, TEHUTI). Refusal added: Claude through OpenRouter is now blocked.

**Refusals, in Ambi's sense:** title packaging refused; "shortest distances between today and tomorrow" refused. Ambi said ship 0.5.0 as is, no app redesign, then the release was held until the 0.5 design reached the real screens (12:25, TEHUTI).

## App engine and films
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest run 25 Nov. No new `juju make` film since.
- Super Juju films: super-caspian2 at 240p, one measured run (14:01). Round 1 test films at 240p (15:20). Not finished full films.
- Finish check: 1 of 23 clauses true. Not done.
- Math: Juju Motion keeps the math films; Manim for exact plots; Motion Canvas refused (10:39, TEHUTI). Juju Motion drifts between identical runs; determinism open.
- Bug ledger: 967 bugs, 1041 invariants, 152 suspects, 45 plan batches (12:42 and 12:21). No invariant executed.
- Cauldron, planted failed film: "Nothing cooking" shown while the film is in the Door (lead, 18:13). Cause not proven.

## Web app and rooms
- 0.5.0 on `release/0.5.0`, commit 262f5603 (17:54). Web and tap suites green at that commit (see Worked). Not published.
- Shelf room (tank.html) rewritten on live data; Read again and hold wired to `/api/purse`. Lock write is a stub on the Mac. Not tested end to end (worker, 16:22).
- Click sweep, round 1 (lead, 18:13; worker 18:22):
  - Money: Make button has no price on the Make sheet; "More ideas" has no price; Pact has "What it costs" only.
  - Wrong results: Altar ⋯ Settings opens New Vessel's reshape, not the Vessel. Gris-gris press under open card navigates away. Pact unreachable from Crossroads and shows "No film is waiting here" when opened directly. "More ideas" changes the top leaf.
  - Dead or missing: first-time Shelf door does nothing (no channel); locked look cards are silent; four look cards have no still; Your own has no "What it is about" or "Title" boxes and no paste box; Crossroads lacks the spec's Why, Outliers, Plan the week, See price and related controls.
  - Lead's totals on web at 1440: 4 faults (3 wrong-result, 1 slow borderline). Tap at 1440: same 3 wrong-result. Dead controls: 0 on both (49 presses each).
- Typed-DELETE works and persists (worker, 18:21).
- Looks: "Ready-made" chart label differs from approved "From a look" wording (worker, 18:08).
- Not run: the Vessel room on both targets; New Vessel "From a channel" and "One line" tabs; tap card, receipt and Vessel stages; 390x844 controls and film controls (Approve, Play, Stop, Carry on, comment).
- Carved card art: 208 designs finished. 6 of 40 cards have their emblem. No room uses the art yet (13:01, TEHUTI).

## Mac app and APK
- Mac: 0.4.4 is the last named build. Icon swapped and re-signed locally (11:22). Not checked on a fresh install.
- APK: 0.5.0 APK sha256 9e49ccb1…be3d built at 17:54 (TEHUTI). The emulator was closed at 13:01 and boots headless for checks.
- Not pressed: the Android shell itself (WebView, JNI, MediaCodec). The phone tap runs as a Mac program over HTTP with a stand-in for the Door (12:20).
- No real phone tested. Sound on iPhone and Safari not tested.

## Agents running now
- The live agent page did not answer, so the running count is unknown.
- Lead (18:06 to 18:13): click sweep and fault report. Stopped its two test servers.
- Worker (18:08 to 18:23): click sweep on web and tap, round 1. Stopped its sweeps and servers before reporting.
- Paused: main repair (10:01, for disk). Super Juju round 2 and money follow-up (until 0.5.0 ships).

## Money spent on services
- Ledger (last sheet, 16:22): $40.02 across 14,038 calls. Not updated in FACTS here.
- DeepSeek $11.67. OpenRouter $13.01. Google $9.99. Inworld $4.20. WaveSpeed $0.29. Anthropic $0.73 (ledger). Unsettled $0.14.
- Lead reports Super Juju's real Claude test calls about $2.30 total (16:12). Lead reports the API credit shows $197.70 left (16:12).
- Release run hard cap: $30 total; Haiku jobs $1.50 each, Opus $4 each (lead, 16:16). Lead says the true total may be $1 to $2 over $30 (estimated).
- Claude limit proposal: $200 a month and $4 a film. Needs countersign. Not deployed.
- Per-film cost, estimated: about $0.50 to $1.50 (TEHUTI 11:22). Super Juju thinking measured at $0.16 to $0.36 per film. Full "does everything" film estimated at about $2.50 with fold and $16 to $20 without; not measured.
- Ambi asked where money matters most: voice (Inworld, $3.92 of $36.55 spent), thinking budget, thumbnails (13 cents to 5 cents each), pictures free (10:39, TEHUTI).

## Broken, blocked or open
- 0.5.0 not published. Two fresh reviews owed; the earlier reviews are stale. Phone lock needs a receipt with no fail and no block. Round 1 click sweep is partial; faults above are open.
- Disk: 4.7 GB free at 17:54 (TEHUTI). Release stops itself under 3 GB.
- Door: deploy not in 0.5.0. Door cap change needs countersign.
- Money leak inv-money-11 (retries under a no-answer count): open todo, Ambi has not ruled.
- Claude through OpenRouter: now refused by scripts (tested with no call).
- Main: does not compile in full; engine tests 178 of 195 pass, 17 fail from the 25 Nov merge.
- PRs 31 to 33: checks fail or are skipped. PR 29 cancelled under low disk. PR 30 checks red.
- Bug ledger: no invariant executed (checked_now null). 170 not covered. 19 to 22 Nov uncovered.
- Brand: the two X bio files disagree; no human has picked. X banner not checked in X's header crop. Phone wallpaper not looked at.
- Keys: 12 secret-like strings blanked from harvested messages (08:04). A key was pasted in chat (16:06); lead asked Ambi to delete it. Rotation is Ambi's.
- Finish check: 1 of 23.

## Waiting on Ambi
1. Add API credit or confirm the $197 balance is usable. Say "done" if asked.
2. Run `juju-lead key` once in the terminal so future runs work without the lead.
3. Ruling on money leak inv-money-11.
4. Countersign the Door cap change: $200 a month, $4 per film.
5. Free disk space, or allow the release to wait.
6. Pick the X bio. Two files disagree.
7. Deploy the Door. Rotate the secret-like strings, and delete the key pasted in chat (16:06).
8. Name the first proof channel and the phone model. Plug in a real phone.
9. Ship 0.5.0 now, or hold for the click-sweep faults and the rebuilt screens.
10. Judge the rewritten titles; the lead says one still reads awkward.
11. Decide the Cauldron "Nothing cooking" fault and the 501 and 404 route faults before publish.















































































# Sheet of 16:22 EAT, Sun 29 Nov 2026

## Changed since the last sheet
- Covers 14:21 EAT to 16:22 EAT, Sun 29 Nov 2026. Newest message is 16:22.
- 0.5.0 is not published. The lead says the release run is working on the API credit: crossroads, shelf, gate and Mojo Bag are being rebuilt (16:22, lead). A worker reports the shelf room (tank.html) is written and under a browser probe (16:22, worker). Not tested end to end.
- API credit: the first Opus call was refused on 16:06 ("Credit balance is too low"). Lead reports (16:12) the lead now runs through the Agent SDK, which the credit covers. Lead reports $197.70 left in Console at 16:12. Nothing else confirmed.
- Super Juju round 2 (Coven, "does everything" mode, keys) and the money follow-up are paused until 0.5.0 ships (16:12, lead). Their work sits on their own branches.
- Lead reports one earlier run cost about $1 to $2, outside the $30 board count (16:16, lead).
- Disk: 9.6 GB free (16:22, lead). Lead deleted old builds and caches; kept the phone toolchain. Disk was 282 MB at 14:00 and 2.8 GB at 15:20.
- Super Juju: lead reports real Claude calls through the Door, about $2.30 total (16:12, lead).
- Mojo Bag: the Mojo Bag pill goes to the tank room (flow/app.json, read by a worker, 16:16). Not confirmed built.
- Fact check: money property tests 95 properties, two reviews signed (MUNGURA 14:06). Not re-run by me.
- Ledger after 15:... : Anthropic 6 calls ok, last 15:34 EAT. Total paid calls 14038, $40.0187 in all.
- Attempts: 527 kept (was 519), 75 reverted, 52 inconclusive.
- Mac load now [10, 12, 14] (was [3, 3, 6]).
- Main has not moved. Newest save is still 8d83f900 (03:24).
- Pull requests unchanged: 5 open, 19 merged, 9 closed. PRs 31 to 33 still have failing or skipped checks.

## What worked and what failed
**Worked** (as stated by who measured):
- Super Juju on the API: one 240p film, thinking $0.2815, cache read 94.4% on call 2 (TEHUTI 14:01, measured).
- Super Juju round 1 at 240p (lead, 15:19): thinking $0.16 warm, $0.27 to $0.28 cold; whole film $0.33 to $0.42. Cache reused 90 to 94%.
- Money fixes: 95 property tests, z3 cap proof, two reviews signed (MUNGURA 14:06; not re-run by me).
- Brand pack round 2 (12:22) reported done.

**Failed:**
- Phone tap round 2 (12:20 receipt): j21 fails (only makeable kinds dealt, offered and ordered). j10 Gate blocked on web and phone.
- First API release lead: refused, "Credit balance is too low" (16:06, TEHUTI). Nothing spent.
- Super Juju end-to-end run: stopped at the voice on a full disk (14:01).
- Test server: cannot find ideas or steer (cfg.rs:21, 403); Door off on test servers (door.rs:14) (13:27).
- Juju Motion repeatability: one of three renders drifted from frame 320 (cause not traced).
- Spirit: ghosting still visible at 24 s (10:39).

**Refusals, in Ambi's sense:** title packaging refused; "shortest distances between today and tomorrow" refused. Motion Canvas refused by the lead's verdict, not by Ambi.

## App engine and films
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest run 25 Nov. No new `juju make` film reported since.
- Super Juju films: super-caspian2, 240p, one measured run (14:01). Round 1 test films reported at 240p (15:19). Not finished full films.
- Finish check: 1 of 23 clauses true. Not done.
- Map engine: frozen time 19.5 s to 0 at 1080p (08:43). Fix is in the engine, not yet in the app's Rust drawer. Local, not pushed.
- Spirit: captions pass contrast 4.5:1 (TEHUTI 09:26). Ghosting still visible at 24 s (10:39). Not done.
- Math: Juju Motion keeps the math films; Manim for exact plots; Motion Canvas refused (09:30). Juju Motion drifts; determinism open.

## Web app and rooms
- 0.5.0 (12:20): web 48 pass, 0 fail, 2 blocked. Measured on the release checkout.
- Hold (12:24, MUNGURA): shipped rooms lacked the approved 0.5 design. The lead ordered 14 screen rebuilds before publish.
- Lead (16:16): 11 screens, 4 at a time, then a join step, 12 click testers, Opus fixers, a second fleet, emulator check, two reviewers, publish. Not reported done.
- Shelf room (worker, 16:19 to 16:22): rewritten on live data at `tank.html`; the Read again and hold controls are wired to `/api/purse`. Lock write is a stub on the Mac, so a lock the server does not confirm shows a failed state. Journey 22 probe in progress; one setup-code field missing in the scratch copy, being fixed (16:22). Not tested.
- Flow chart committed 26c7ca7c on release/0.5.0 (14:07). Lead ruling: chart ships with the app.
- Still open, last reported at 12:20: every path ends at the practice minute; five cards are placeholders; Mirror Bend and Feed Sight show broken or empty pictures; the Tank is a drawing.
- Carved card art: 208 designs finished. 6 of 40 cards have their emblem. No room uses the art yet.

## Mac app and APK
- Mac: 0.4.4 is the last named build. Juju icon swapped and re-signed locally at 11:22. Not checked on a fresh install.
- APK: one file built earlier. The 0.5.0 APK is built inside the release run; the emulator was closed at 12:44 and boots headless for checks.
- Not pressed: the Android shell itself (WebView, JNI, MediaCodec). The phone tap ran as a Mac program over HTTP, with a stand-in for the Door (12:20).
- No real phone tested. Sound on iPhone and Safari not tested.

## Agents running now
- Lead reports (16:16 to 16:22): a code-decided release run with Haiku screen builders and Opus joining, fixes and reviews. Four screen builders started 16:16. Running count not confirmed.
- Worker reports: shelf room porter (16:16 to 16:22); crossroads port from an earlier owner (16:17).
- The live agent page did not answer in the last sheet; the count is unknown.
- Paused: main repair (10:01, for disk). Super Juju round 2 and the money follow-up (until 0.5.0 ships).

## Money spent on services
- Ledger: $40.02 across 14,038 calls (was $38.45 across 13,851 at 14:21).
- DeepSeek $11.67. OpenRouter $13.01. Google $9.99. Inworld $4.20. WaveSpeed $0.29. Anthropic $0.73 (ledger). Unsettled $0.14.
- Lead reports Super Juju's real Claude test calls about $2.30 in total (16:12). The lead's first run cost about $1 to $2 outside the board count (16:16).
- Release run hard cap: $30 total; Haiku jobs $1.50 each, Opus $4 each (lead, 16:16). The lead says the true total may be $1 to $2 over $30 (Estimated).
- Claude limit: $200 a month and $4 a film is the lead's ruling. It needs countersign and is not deployed. Lead says the API credit shows $197.70 left (16:12).
- Per-film cost, estimated: about $0.50 to $1.50 per film (lead, 11:22). Super Juju thinking measured at $0.16 to $0.36 per film, thinking only. Full-film "does everything" cost estimated at about $2.50 with folding and $16 to $20 without; not measured.

## Broken, blocked or open
- 0.5.0 is not published. Phone lock needs a receipt with no fail and no block; none yet. Two fresh reviews owed. Both earlier reviews are stale.
- Disk: 9.6 GB free at 16:22 (lead). The release stops itself under 3 GB.
- Door: deploy not in 0.5.0. Per-person split waits for deploy. Door cap change needs countersign.
- Money leak inv-money-11 (retries under a no-answer count): open todo, Ambi has not ruled.
- Main: does not compile in full; engine tests 178 of 195 pass, 17 fail from the 25 Nov merge.
- PRs 31 to 33: two clean reviews each; checks fail or are skipped. PR 29 cancelled under low disk. PR 30 checks red.
- Bug ledger: 967 bugs, 1041 invariants, 152 suspects, 45 plan batches. No invariant executed (checked_now null). 170 not covered. 19 to 22 Nov uncovered.
- Brand: the two X bio files disagree; no human has picked. X banner not checked in X's header crop. Phone wallpaper not looked at.
- Keys: 12 secret-like strings were blanked from harvested messages (08:04). A key was pasted in chat (16:06); lead asked Ambi to delete it. Rotation is Ambi's.
- Finish check: 1 of 23.

## Waiting on Ambi
1. Add API credit or confirm the $197 balance is usable; lead says the release can start now on the Agent SDK. Say "done" if asked.
2. Run `juju-lead key` once in the terminal so future runs work without the lead.
3. Ruling on money leak inv-money-11.
4. Countersign the Door cap change: $200 a month, $4 per film.
5. Free disk space, or allow the release to wait.
6. Pick the X bio. Two files disagree.
7. Deploy the Door. Rotate the secret-like strings, and delete the key pasted in chat (16:06).
8. Name the first proof channel and the phone model. Plug in a real phone.
9. Ship 0.5.0 now, or hold for the rebuilt screens (lead's run is the rebuild).
10. Judge the three rewritten titles; the lead says one still reads awkward.
















































































# Sheet of 14:21 EAT, Sun 29 Nov 2026

## Changed since the last sheet
- Covers 12:22 to 14:21 EAT, Sun 29 Nov 2026. Messages run to 14:07.
- 0.5.0 is not published. The 12:24 hold (MUNGURA, TEHUTI) says the shipped rooms lacked the approved 0.5 design. The lead then ordered the 0.5 design into the real screens: 14 screen rebuilds, click tests, two fresh reviews, then publish. Not reported done.
- Flow chart updated and committed as 26c7ca7c on release/0.5.0 (TEHUTI, 14:07). Lead ruling: chart ships with the app. Claim of a shipped release is not confirmed.
- Money property tests (MUNGURA, 14:06; TEHUTI, 14:07): 95 properties, 20+ leaks reported fixed, a z3 cap proof, two reviews signed. Not checked by me. One leak (inv-money-11) pinned as an open todo; Ambi has not ruled on it.
- Super Juju on the API, one 240p film (TEHUTI, 14:01): thinking $0.2815, second call 94.4% from cache, engine $0.1401. Measured by the lead. The end-to-end run stopped at the voice when the Mac data volume filled (282 MB free, 14:00).
- Brand pack round 2 (12:22) and logo cat (12:44) reported done. The two X bio files still disagree.
- Lead ruled 0.5.0 keeps the Door spend cap at $200 a month, $4 per film. Door cap change (CAP_USD 5 to 24) is a threshold change needing countersign; not deployed.
- Disk: 282 MB free at 14:00 (down from 5.7 GiB at 12:19, 8.9 GB at 13:00).
- Release round 2 (12:20): web 48 pass, 0 fail, 2 blocked. Phone tap 23 pass, 1 fail (j21), 1 blocked. Nothing published.
- Attempts: 519 kept (was 511), 74 reverted, 52 inconclusive.
- Mac load now [3, 3, 6] (was [19, 15, 11]).
- Main has not moved. Newest save is still 8d83f900 (03:24).
- Pull requests unchanged: 5 open, 19 merged, 9 closed. PRs 31 to 33 still have failing or skipped checks.

## What worked and what failed
**Worked** (as stated by who measured):
- Web journeys on 0.5.0 round 2: 48 pass, 0 fail (log, 12:20, measured).
- Super Juju thinking on one 240p film: $0.2815, cache read 94.4% on call 2 (log, 14:01, measured by TEHUTI).
- Brand layout: safe box and 2040 ratio asserted in code (log, 12:22).
- Money leak fixes: 95 property tests and a z3 cap proof, two reviews signed (MUNGURA 14:06; not re-run by me).
- Math bake-off verdict: Juju Motion keeps the math films; Motion Canvas refused; Manim kept for exact plots (log, 09:30).

**Failed:**
- Phone tap round 2: j21 fails (only makeable kinds are dealt, offered and ordered). j10 Gate blocked on web and phone.
- Super Juju end-to-end run: stopped at the voice on a full disk (log, 14:01).
- Test server: cannot find ideas or steer (cfg.rs:21, 403). Door off on test servers (door.rs:14) (log, 13:27).
- Juju Motion repeatability: one of three renders drifted from frame 320; cause not traced.
- Spirit: ghosting still visible at 24 s (log, 10:39).

**Refusals, in Ambi's sense:** title packaging refused; "shortest distances between today and tomorrow" refused. Motion Canvas refused by the lead's verdict, not by Ambi.

## App engine and films
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest run is 25 Nov. No new `juju make` film reported since.
- Super Juju API film: super-caspian2, 240p, one run (log 14:01). Not a finished full film.
- Finish check: 1 of 23 clauses true. Not done.
- Map engine: frozen time 19.5 s to 0 at 1080p (TEHUTI 08:43). Fix is in the engine, not yet in the app's Rust drawer. Local, not pushed.
- Spirit: third version re-picks paintings; five of six verified oil. Ghosting at 24 s still visible. Not done.
- Scripts: 61 films in one caption format. No check separates hits from flops.
- Not proven: a voiced film over 10 minutes; the 95 of 100 taste bar; cheap models filling recipes at 95% legal first answers.

## Web app and rooms
- 0.5.0 (log, 12:20): merges room fixes, programs fixes and learn-from-film. Puts the v5 look with three doors on the rooms. The Door deploy is not in 0.5.0.
- Hold (12:24, MUNGURA): shipped rooms lacked the approved 0.5 design (medallions, cauldron, carved cards, jars). The lead ordered 14 Opus screen rebuilds before publish. Not reported done.
- Carved card art: 208 designs finished. 6 of 40 cards have their emblem. No room uses the art yet.
- Still open, last reported at 12:20: every path ends at the practice minute; the five cards are placeholders; Mirror Bend and Feed Sight show broken or empty pictures; the Tank is a drawing.
- Five screen faults found at 11:53 (title cut off on phone, "Your own" repeated, empty Crossroads corner, "Both" tag clipped, grey cat for a missing picture). Fix plan dropped at 11:54. Not re-checked.

## Mac app and APK
- Mac: 0.4.4 is the last named build. Juju icon swapped and re-signed locally at 11:22. Not checked on a fresh install.
- APK: one file built earlier. The 0.5.0 APK is built inside the release run and tapped on the Android emulator (juju_s21). The emulator was closed at 12:44 and boots headless for checks.
- Not pressed: the Android shell itself (WebView, JNI, MediaCodec). The phone tap ran as a Mac program over HTTP, with a stand-in for the Door (log, 12:20).
- Phone: no real phone tested. Sound on iPhone and Safari not tested.

## Agents running now
- The live agent page did not answer, so the running count is unknown.
- Last reported running:
  - 0.5.0 release: 14 screen rebuilds, click tests, two fresh reviewers (TEHUTI 12:25; MUNGURA 12:24);
  - Super Juju builder: finishing the Door connection and the build pass (TEHUTI 13:00, 13:27);
  - the money follow-up applying five lead rulings (MUNGURA 14:06);
  - flow conductor and test fleet on juju-serve (TEHUTI 13:27).
- Finished: brand pack round 2 (12:22); logo cat export (12:44); flow chart commit 26c7ca7c (14:07).
- Paused: the main repair, paused 10:01 for disk. Resumes after the release.

## Money spent on services
- Ledger: $38.45 across 13,851 calls (was $36.56 across 13,564 at 10:18).
- DeepSeek $11.42. OpenRouter $12.96. Google $9.52. Inworld $4.12. WaveSpeed $0.29. Unsettled $0.14.
- OpenRouter spend since 10:18 includes $0.548 spent by the Super Juju architect on 16 Claude calls before the routing fix. Lead says it is now blocked in code.
- Spend cap: the Door's Claude limit is set to $200 a month and $4 per film by lead ruling (TEHUTI 13:27, MUNGURA 14:06). Needs countersign; not deployed. The old $10 cap figure and "no ruling" are superseded for the Door.
- Per-film cost, estimated: about $0.50 to $1.50 per film (lead, 11:22). Super Juju thinking measured at $0.17 to $0.36 per film, thinking only. Full-film "does everything" cost is estimated at about $2.50 with folding and $16 to $20 without, not measured.

## Broken, blocked or open
- 0.5.0 is not published. Phone lock needs a receipt with no fail and no block; none yet. Two fresh reviews owed. Both earlier reviews are stale.
- Disk: 282 MB free at 14:00. The Super Juju end-to-end run stopped on it. The release stops itself under 3 GB.
- Door: deploy not in 0.5.0. Per-person split waits for deploy. Door cap change needs countersign.
- Money leak inv-money-11 (retries under a no-answer count): open todo, Ambi has not ruled.
- Main: does not compile in full. Engine tests: 178 of 195 pass; 17 fail from the 25 Nov merge. Ruling: bring reviewed code back piece by piece. Money meter port done, not pushed.
- PRs 31 to 33: two clean reviews each; checks fail or are skipped. PR 29 cancelled under low disk. PR 30 checks red.
- Map: colour use, name size, stair-step terrain, Rust drawer, debt legend open. Local, not pushed.
- Bug ledger: 967 bugs, 1041 invariants, 152 suspects, 45 plan batches. Invariant rows not executed (checked_now null). 170 not covered. 19 to 22 Nov uncovered.
- Brand: the two X bio files disagree. The round-2 pick is only in _r2; the main file has round-1 wording. No human has picked. X banner not checked in X's header crop. Phone wallpaper not looked at.
- Keys: 12 secret-like strings were blanked from harvested messages (08:04). Rotation is Ambi's.
- Finish check: 1 of 23.

## Waiting on Ambi
1. Ship 0.5.0 now, or hold until the 0.5 design is in the real screens. The lead ordered the rebuild; no ruling from Ambi recorded.
2. Ruling on money leak inv-money-11 (retries under a no-answer count).
3. Countersign the Door cap change: $200 a month, $4 per film.
4. Free disk space, or allow the release to wait.
5. Pick the X bio. Two files disagree.
6. Deploy the Door. Rotate the secret-like strings in old messages.
7. Name the first proof channel and the phone model. Plug in a real phone.
8. Judge the three rewritten titles; the lead says one still reads awkward.
9. Subtitles: word by word, or keep R0. No ruling yet.
10. Listen to the sound set. Not done.

















































































# Sheet of 12:20 EAT, Sun 29 Nov 2026

## Changed since the last sheet
- Covers 10:18 to 12:20 EAT, Sun 29 Nov 2026. Messages run to 12:22.
- 0.5.0 round 1 did not ship. It packed the old screens, let a setup digit into the PIN, and failed click tests (2 pass, 44 fail, 4 stuck). The safety lock refused to publish (log, 11:54).
- Round 2 was re-pressed at 12:20 on commit ff886db0 (log, MUNGURA). Web journeys: 48 pass, 0 fail, 2 blocked. Phone tap: 23 pass, 1 fail, 1 blocked. Nothing published. The worker's 11:53 claim that the click tests passed is superseded by this.
- Both reviews of commit 28fb2ce4 came back FINDINGS. They are stale now. Two fresh reviews are still owed.
- Brand pack round 2 was written at 12:13: wallpapers, banners, real 0.5.0 screens, and the 2040 ratio held by code. The X bio wording is not settled (see below).
- The new app icon is in the 0.5.0 release and was swapped into the Mac app locally at 11:22. Not checked by eye.
- Disk: 5.7 GiB free at 12:19 (log). The lead set a 4 GB watch line.
- Bug ledger: 16 harvest sources and 156 invariant rows written (log, 12:21). None run. The checked field is empty on every row.
- Attempts: 511 kept (was 506), 74 reverted, 52 inconclusive.
- Mac load now [19, 15, 11] (1, 5, 15 min). Recently written agent transcripts: 13 (was 4).
- Main has not moved. Newest save is 8d83f900 (03:24). Auto-save writes to a separate save branch.

## What worked and what failed
**Worked** (as stated by who measured):
- Web journeys on 0.5.0 round 2: 48 pass, 0 fail (log, 12:20, measured run).
- Setup-code fix: PIN reads "0 of 4" with the new screens (worker, 11:53).
- Brand layout: safe box and 2040 ratio are asserted in code, not eyeballed (log, 12:22).
- Spirit captions: lowest spoken word 4.56:1 (log, 09:26, measured on frames).
- Command-line tests: 96 passed, 0 failed (log, 09:26).
- Math bake-off verdict: Juju Motion keeps the math films; Motion Canvas refused; Manim kept for exact plots (log, 09:30).

**Failed:**
- Phone tap round 2: j21 fails (only makeable kinds are dealt, offered and ordered). j10 Gate blocked on both web and phone.
- Juju Motion repeatability: one of three renders drifted from frame 320; cause not traced.
- Map colour check: a fresh verifier says NOT VERIFIED (log, 08:28).
- Spirit: ghosting still visible at 24 s (log, 10:39).

**Refusals, in Ambi's sense:** title packaging refused; "shortest distances between today and tomorrow" refused.

## App engine and films
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest run is 25 Nov. No new `juju make` film reported since.
- Finish check: 1 of 23 clauses true. Not done.
- Math: storyboard must give one new thing to see at least every 3 seconds. A still-stretch checker is ruled, not built. Take 2 has 16 frozen stretches.
- Map engine: zz-debt-r5 frozen time 19.5 s to 0 at 1080. The fix is on local branch ramani, not pushed.
- Spirit: a third version re-picks pictures for paintings. Five of six verified oil in v2. Relic owes a one-minute proof rendered three times with a planted bad case. Not done.
- Scripts: 61 films in one caption format. No check separates hits from flops. All checks are warnings.
- Not proven: a voiced film over 10 minutes; the 95 of 100 taste bar; cheap models filling recipes at 95% legal first answers.

## Web app and rooms
- 0.5.0 (log, 12:20): merges the room fixes, the programs fixes and learn-from-film. It puts the v5 look with three doors on the rooms. The Door deploy is not in 0.5.0 (lead, 10:03).
- The release builds rooms from its own checkout. The receipt reads 38 files from the release copy (log, 12:20).
- Carved card art: 208 designs finished (lead, 10:12). 6 of 40 cards have their emblem. No room uses the art yet.
- Not in the release yet: medallion channel faces, the cauldron, the jars, and the carved cards in real screens (worker, 12:09).
- Still open, last reported, not re-measured since 10:18: every path ends at the practice minute; the five cards are placeholders; Mirror Bend and Feed Sight show broken or empty pictures; the Tank is a drawing; the Sound room is one word over the cap; Altar's main action is "pick".
- Five screen faults found on 11:53 (title cut off on phone, "Your own" repeated, empty Crossroads in the corner, "Both" tag clipped, grey cat for a missing picture). Saved. The worker dropped the fix plan at 11:54 because the release only fixes buttons that are actually broken.

## Mac app and APK
- Mac: 0.4.4 is the last named build. The Juju icon was swapped and re-signed locally at 11:22, old icon backed up. Not checked on a fresh install.
- APK: one file built earlier. The 0.5.0 APK is built inside the release run and tapped on the Android emulator (juju_s21).
- Not pressed: the Android shell itself (WebView, JNI, MediaCodec). The phone tap ran as a Mac program over HTTP, with a stand-in for the real Door (log, 12:20).
- Phone: no real phone tested. Sound on iPhone and Safari not tested.
- Phone colours drift from the Mac map. A shared colour source is planned, not built.

## Agents running now
- The live agent page did not answer, so the running count is unknown.
- Last reported running:
  - the 0.5.0 release round 2 (log, 12:20; a third tap press was mid-run at 12:15);
  - the Relic third version of the spirit film (log, 10:39);
  - the bug ledger, invariant rows written, not yet run.
- Finished: brand pack round 2 (log, 12:22); math bake-off verdict (log, 09:30).
- Paused: the main repair, paused 10:01 for disk. Resumes after the release.

## Money spent on services
- Ledger: $36.56 across 13,564 calls. Unchanged since 10:18. Last DeepSeek answer 09:50.
- DeepSeek $11.14. OpenRouter $12.37. Google $8.70. Inworld $3.92. WaveSpeed $0.29. Unsettled $0.14.
- Spend cap: $10 US ceiling (audit) against $36.56 in the ledger. No ruling. Lead says new paid calls stay held until a number is set (10:04).
- Per-film cost: two figures. The log at 11:22 gives $0.50 to $1.50 per film. A worker message at 10:56 claims $0.10 for a two-minute film. Neither is measured for a 20-minute film.

## Broken, blocked or open
- 0.5.0 is not published. Phone lock needs a receipt with no fail and no block; none yet. Both reviews stale. Two fresh reviews owed.
- Door: deploy not in 0.5.0. Per-person split waits for deploy.
- Main: does not compile in full. Engine tests: 178 of 195 pass; 17 fail from the 25 Nov merge. Juju-conduct: 17 red tests traced to the same merge. Ruling: bring reviewed code back piece by piece. Money meter port done, not pushed.
- Disk: repeatedly low. Builds need several GB.
- PRs 31 to 33: two clean reviews each; checks fail or are skipped (GitHub billing; Mac runner not merged). PR 29 cancelled under low disk. PR 30 checks red.
- Map: about 4 of 10 colours used; names 22 to 26 px against 28 px minimum; stair-step terrain; Rust drawer not fixed; no debt legend; full zz-len11 re-render open; final regress run open. Commits local, not pushed.
- Bug ledger: 156 rows with no run and no index. Nothing covers 19 to 22 Nov.
- Brand: the two X bio files disagree. The round-2 pick ("No faces, no stock footage") is only in the round-2 folder; the main file still has the round-1 wording. No human has picked a bio. X banner not checked inside X's header crop. Phone wallpaper not looked at.
- Math: Slate determinism after frame 796 not proven. Stamp covers the card's numbers and the eyes.
- Spirit: ghosting at 24 s. Cut: 1 of 7 separated cleanly.
- Keys: 12 secret-like strings were blanked from harvested messages (log, 08:04). Rotation is Ambi's.
- Finish check: 1 of 23.

## Waiting on Ambi
1. Ship 0.5.0 now, as ordered, or hold until the drawings are in the real screens (worker, 12:09). No answer yet.
2. The spending cap: the number and the split. New paid calls stay held until then.
3. Deploy the Door. Rotate the secret-like strings that appeared in old messages.
4. Pick the X bio. Two files disagree.
5. Subtitles: word by word, or keep R0. No ruling yet.
6. Wax-seal sketch: yes or no. Not wired.
7. Listen to the sound set. Not done.
8. Name the first proof channel and the phone model. Plug in a real phone.
9. Confirm the three doors and the Door's per-person split.
10. Five Lato font findings: waived to you as font owner.
11. Judge the three rewritten titles; the lead says one still reads awkward.


















































































# Sheet of 10:18 EAT, Sun 29 Nov 2026

## Changed since the last sheet
- Covers 08:16 to 10:18 EAT, Sun 29 Nov 2026. Messages run to 10:12.
- Pull requests: 5 open (29, 30, 31, 32, 33), 19 merged, 9 closed. PR 33 (keeps 17 large hand-made files backed up) opened 05:17. PRs 31, 32 and 33 each have two clean reviews (lead, 08:04 and 08:20). Checks on 29 to 33 fail or are skipped. GitHub billing blocks them, and the Mac runner is not merged.
- Main has not moved. Newest save is 8d83f900 (03:24). Auto-save writes to a separate save branch since 07:56 (lead). Main still does not compile in full.
- Ship: Ambi ordered "we need to ship everything as is. update the app now. both web and phone. wire it in perfectly." The lead started Juju 0.5.0 at 10:03 from origin main. The main repair was paused at 10:01 to free disk.
- Map colours: partly fixed on a 1080p test stretch (lead, 08:28). Russia, China, the US and Canada now have distinct colours. Still flagged: about 4 of 10 colours used, stair-step terrain, names 22 to 26 px against a 28 px minimum.
- Map engine: zz-debt-r5 went from 19.5 frozen seconds to 0 at 1080 (worker, 08:17). Sound now lands 1 frame after its picture. Only a 20 to 70 s window of zz-len11 was drawn. Engine commits are local, not pushed.
- Math films: all three rendered at 1080p (lead, 08:43). Take 2 has 16 frozen stretches, down from 27. The opening freeze is gone. The still-stretch checker is ruled, not built.
- Spirit film (Relic): captions pass on measured frames. Lowest spoken word is 4.56:1 (lead, 09:00). The 40% scrim decision from 08:04 is no longer needed.
- Math engines (worker, 09:30): Juju Motion keeps the math films. Motion Canvas refused. Manim kept only for exact plots and number morphs.
- Carved card art finished (lead, 10:12).
- Money: ledger $36.56 across 13,564 calls, up $0.0065 since 08:16, all DeepSeek.
- Disk filled twice (08:53, 09:26). Lead reports 7.9 GB free at 10:03.

## What worked and what failed
**Worked** (as stated by who measured):
- Map engine: zz-debt-r5 frozen time 19.5 s to 0 at 1080 (worker, measured). Regression check: 55 faults to 49, with only the frozen-stretch law changed.
- Spirit captions: spoken words at least 4.55:1 to 4.56:1 (lead, measured on frames).
- Math take 2: frozen stretches 27 to 16 (lead).
- Command-line tests: 96 passed, 0 failed, on the repair branch (lead, 09:01).
- Money meter: identical to the reviewed version; 15 meter tests pass on the repair branch (lead, 09:26). Not on main.
- Skill pins: 744 of 744 hashes match (fresh reviewer, 08:27).

**Failed:**
- Juju Motion repeatability: one of three renders drifted from frame 320 (worker, 07:44). Two runs of the math film also differ from frame 796 (26.5 s) on (worker, 09:30). Cause not traced. The rule now is 3 of 3 identical renders.
- Motion Canvas: 2.6 times slower than Juju Motion; renders only from its own editor; its maths probe never loaded in 300 s (worker).
- Manim: fast and repeatable, but cannot hold the reference look. Glyphs blob and there is no blur (worker).
- Spirit: still pen drawings, not dark oil paintings. Two images ghost at 24 s (lead, 09:36).
- Map: about 4 of 10 colours used. Names too small. No contrast law. The debt film has no legend (lead, 08:28).
- Cut: only 1 of 7 paintings separated cleanly (lead, 09:00).
- Ambi's refusals stand, in his sense: title packaging refused; "shortest distances between today and tomorrow" refused.

## App engine and films
- Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest is still ottoman12f, HOLD 25 Nov 11:25. No new `juju make` film reported.
- Finish check: 1 of 23 clauses true. Not done.
- Engines (worker, 09:30, Mac under load 12 to 22):
  - Juju Motion: renderer. 2.35 s per film second at 1080p. Not frame-deterministic from 26.5 s.
  - Manim: exact plots and number morphs only, 1.85 s per second. Repeatable, 924 of 924 frames. A transparent plot clip inside a Juju Motion film is not yet proven.
  - Slate planner: the stamp covers the card's numbers and Equals' eyes in all three engines (planner fault). A placement rule is not built.
- Math (lead, 08:43): storyboard must give one new thing to see per clause, at least every 3 seconds. A checker predicts still stretches before render (matched 24 of 26 measured freezes). Not built.
- Spirit (lead, 09:36): a third version re-picks pictures with the paintings filter, target 80% paintings. Under way.
- Relic owed: a one-minute spirit proof rendered three times with a planted bad case. Not done.
- Titles: every title must pass a "would a person type this" check. Weak titles rewritten; one reads awkward (lead, 10:04).
- Scripts: 61 films in one caption format; no check separates hits from flops. All checks are warnings (lead, 06:35).
- Not proven: a voiced film over 10 minutes; the 95 of 100 taste bar; cheap models filling recipes at 95% legal first answers.

## Web app and rooms
- 0.5.0 build (lead, 10:04): merges room fixes (two clean reviews), programs fixes and learn-from-film. Puts on the v5 look with three main doors: Altar, Cauldron, Shelf. Target: 0 screen faults at phone and desktop size. Not reported done.
- Door deploy is not in 0.5.0 (lead, 10:03). Door per-person split waits for deploy.
- Carved card art finished (lead, 10:12): 208 carved designs. 6 of 40 cards have their emblem. No room uses the art yet. The sheet still shows "Down One Rung" and "Hold One Back"; the app uses the renamed deck.
- Still open, not reported fixed: every path ends at the practice minute; the five cards are placeholders; Mirror Bend and Feed Sight show broken or empty pictures; the Tank is a drawing; the Sound room is one word over the cap; Altar's main action is "pick".
- Six of 22 rooms reachable by tapping (old figure, not re-measured).
- Wiring plan: 54 units. Nothing built per the last reading.

## Mac app and APK
- Mac: 0.4.4 is still the last build. No Mac build named in the 0.5.0 order.
- APK: one file built earlier. The 0.5.0 APK is planned for the Android emulator with a screenshot of each room. Not reported built.
- Phone: emulator only. Last combined robot run (28 Nov 22:03): web 28 pass, 14 fail; Android 24 pass, 18 fail. Not rerun.
- Phone colours drift from the Mac map. A shared colour source is planned, not built.
- Not tested: a real phone; sound on iPhone and Safari.
- Phone export must work with no connection (Said).

## Agents running now
- The live agent page did not answer, so the running count is unknown.
- Last reported running:
  - the 0.5.0 release workflow (lead, started 10:03);
  - the Spirit third version (lead, 09:36);
  - the map colour and relief fix, partly done; the Rust drawer not started (lead, 08:28).
- Paused: the main repair, paused 10:01 for disk. It resumes after the release.
- Finished: the math engine bake-off (worker, 09:30).
- Blocked by disk, last reported: three engine renders (theatre-2, lottie-1, three-1) (worker, 07:44).

## Money spent on services
- Ledger: $36.56 across 13,564 calls. Up $0.0065 since 08:16, all DeepSeek (last ok 29 Nov 09:50).
- DeepSeek $11.14. OpenRouter $12.37 (28 Nov 18:45). Google $8.70 (28 Nov 22:22). Inworld $3.92 (26 Nov). WaveSpeed $0.29 (25 Nov). Unsettled $0.14.
- Spend cap: $10 US ceiling (audit) against $36.56 in the ledger. No ruling. Lead says new paid calls stay held until a number is set (10:04).
- Small runs: Relic films about $0.004 (worker, 06:53). Math still-stretch refills $0.006 (lead, 08:43).

## Broken, blocked or open
- Main: does not compile in full. Engine tests on the repair branch: 178 of 195 pass; 17 fail from the 25 Nov merge. Repair paused.
- Disk: repeatedly full. Builds, renders and pushes need several GB.
- PR 29: checks cancelled under low disk. PR 30: two clean reviews; checks red. PRs 31 to 33: two clean reviews each; checks blocked on the Mac runner.
- Juju Motion: unexplained frame drift. Manim plot clip not proven in a film.
- Math: 16 frozen stretches; still-stretch checker not built. Stamp covers the numbers.
- Map: colours, name size, stair-step terrain, contrast law, debt legend, Rust drawer, full zz-len11 render, and a timemap-fast handoff all open.
- Spirit: pen drawings; ghosting at 24 s. Cut: 1 of 7.
- Door's open faults (lead, 07:32) stay open.
- Subtitles: word by word conflicts with rule R0.
- Harvest: secret-like strings blanked; rotation is Ambi's.
- Finish check: 1 of 23.

## Waiting on Ambi
1. Spending cap: the number and the split between the two of you. New paid calls stay held until then.
2. Deploy the Door. Rotate the secret-like strings that appeared in old messages.
3. Subtitles: word by word, or keep R0. No ruling yet.
4. Wax-seal sketch: yes or no. Not wired.
5. Listen to the sound set. Not done.
6. Name the first proof channel and the phone model. Plug in a real phone.
7. Confirm three doors and the Door's per-person split.
8. Five Lato font findings: waived to you as font owner.
9. Judge the three rewritten titles; the lead says one still reads awkward.



















































































# Sheet of 08:16 EAT, Sun 29 Nov 2026

## Changed since the last sheet
- Covers 06:12 to 08:16 EAT, Sun 29 Nov 2026. Messages run to 08:14.
- Pull requests: 4 open (29, 30, 31, 32), 19 merged, 9 closed. PR 32 (auto-save off trunk, THRESHOLD CHANGE) opened 04:49 and is OPEN, with two clean reviews per the lead (08:04). PR 31 has two clean reviews per the lead (08:04). Checks on 29 to 32 cannot pass: GitHub billing, and the Mac runner is not merged.
- Main: newest save is 8d83f900 (03:24). Main still does not compile. The lead reports main is partly repaired (08:02): juju-stage tests 66 of 66; pack-rule test passes; picture-rights format restored. Other command-line tests still fail on stale skill fingerprints, a protected file. Not re-measured here.
- Auto-save now writes to a separate save branch since 07:56 (lead, measured). Main has not moved. 231 generated files of 1 to 3 MB are no longer backed up. Some hand-made files over 1 MB were also left unsaved; a follow-up is fixing it (lead, 08:04).
- Branch `fix/main-compiles` (not pushed): untracks 161 generated files over 1 MB, moves 8 Python files out of the Rust folders, makes the Mac check runner keep one clone. The worker (06:32) reports `cargo build --workspace` passes and money door tests pass. 166 tests fail, all also on main. The worker stopped before the push.
- Money: the reviewed spend meter is restored on the fix branch (30 of 30 money tests, worker 05:07; not on main).
- Four tools built with one real run each: Hand, Folio, Gather, Cut. Each lacks 10 cheap-model fillings and an independent check (worker, 04:41).
- Seven feels written as data. Lead rules moods must act on the picture itself.
- Map engine: zz-debt-r5 at 1080 went from 19.5 frozen seconds to 0 (measured, 05:57). zz-len11 not re-rendered at 1080. The lead reports the map regression hunt is done (08:06): 1382 items harvested, 27 checks each catch a planted fault. Causes found: same-yellow countries (10 of 19 share a colour), stair-step terrain, white names on yellow (1.46:1). Fix run applying the rulings is in progress; not reported finished.
- Speed (Mac encoder chip) is 1.8 times cheaper; phone path 1.07 times (measured, 04:53). Not merged.
- Engines test (worker, 07:44, corrected): Juju Motion stays the renderer, at 3.19 and 4.30 s per film second. Remotion 4.29 and 3.85, GSAP 5.39 and 7.95, Theatre 6.17 (one run). Remotion is not forked (free up to 3 employees, forbids selling a derivative). GSAP refused on licence. Theatre Studio is AGPL-3.0 in its editor part and had no commit since April 2024. Lottie and Three.js are typed layer options. Repeatability: 2 of 3 Juju Motion renders identical; the third drifted from frame 320 by up to 36 levels; cause not isolated. Remotion 3 of 3 identical. The lead's 07:45 note still states the 3 of 3 rule.
- Math film (Slate): case take 2 at 1080p30, all laws pass, 11 of 11 planted faults caught, 9 short freezes left. Latest lead ruling (08:14): the film opens on the accused, clue cards write on with speech, a card still for more than 3 seconds counts as a fault. The motion check got worse (9 to 27 freezes) before the rules were applied. Not re-measured.
- Relic (spirit): three 60 s films rendered (worker, 06:39). A new caption scrim measured (08:04): spoken words minimum 3.93:1 against a 4.5:1 bar; one word ("if") short. Fix needs a decision: 40% scrim cap reached.
- Screen check (PR 31): 0 layout faults and 0 screen faults on 522 frames (measured, 04:55). Five Lato font findings waived to Ambi. Two findings (fail-open on engine crash and timeout) were fixed (lead, 06:35); both reviewers then countersigned (08:04).
- Script checks: 37 more films fetched; 61 films in one caption format; 20 held out. No check separates hits from flops on the held-out films. All checks are warnings, not gates (lead, 06:35). Lead countersigned the F5 and S1 changes.
- Harvest: the lead reports 12 key-like strings found in harvested chat messages and blanked. The auto-save had held the files containing them; the private GitHub copies have none (lead, 07:32, 08:04). Keys rotation is Ambi's.
- Cohesion review (lead, 07:32): 76 findings, 67 confirmed by two skeptics. Wiring plan grew from 35 to 54 units. Lead rulings in lead-rulings-1129.json.
- Cohesion and regression runs (started 04:05 and 04:58): the regression run result is not reported; the cohesion review is reported done.

## What worked and what failed
**Worked** (as stated by who measured):
- Gather cold search about 5 s, against 96 to 173 s before (measured).
- Screen check: 9 of 9 planted cases caught; 0 faults on 522 frames (measured).
- Auto-save fix: main has not moved since the fix (lead, 07:58 and 08:04; checked by two reviewers).
- Map engine QA: zz-debt-r5 frozen time 19.5 s to 0 (measured).
- Money tests on the fix branch: 30 of 30 (worker).
- Engines: Juju Motion holds the renderer ruling on speed (measured).
- Math film: 11 of 11 planted faults caught; motion QA 9 short freezes, down from 12 (worker, 07:28).
- Relic subtitles: spoken words minimum 3.93:1, up from 1.67:1 earlier (lead, 07:24 and 08:04).

**Failed:**
- Ambi, 29 Nov (earlier sheet): title packaging refused; "shortest distances between today and tomorrow" refused in his sense.
- Math film: the first motion check went from 9 to 27 frozen stretches; the lead ruled new rules (08:14). Not re-measured.
- Relic: caption contrast short by one spoken word (3.93:1 against 4.5:1).
- Engine repeatability: one Juju Motion render drifted from frame 320; cause unknown.
- Held-out scripts: F13 hit 1 of 6 winners vs 6 of 14 flops; F14 hit 5 of 6 vs 11 of 14. Neither separates.
- Main: 166 tests red on main from other lanes (worker, 06:31).
- Map engine: zz-len11 has 68 unplanned stalls, not fixed (earlier sheet).
- Remotion and Juju Motion draw the same frames by eye. No choice made.
- Earlier refusals stand: Blender refused; sakuga and 13 of 15 mg styles refused by the style lane.

## App engine and films
- No new whole-film run reported since the last sheet. Whole-film runs on disk: 4 DONE, 4 FAILED, 24 HOLD. Newest is still ottoman12f, HOLD 25 Nov 11:25.
- Finish check: 1 of 23 clauses true. Not done.
- Engines:
  - Juju Motion: renderer. Repeatability 2 of 3 identical. Needs a frames layer and word-timed reveal.
  - Juju Board: diagrams. Screen check runs clean on 522 frames.
  - Juju Slate: math. Case look (M4thFun device) in progress; not proven on a person's eye.
  - Juju Gather, Hand, Folio, Cut: 8 of 9 check parts each. Proof still open for all four: 10 cheap-model fillings and a person's eye.
  - Juju Relic: spirit power. Three 60 s films rendered; contract 6 of 9 parts (worker, 06:39).
- Feels: seven, as data. Lead rule: moods act on the picture, not the background.
- Speed, shared Mac (worker, 07:44): Juju Motion 3.19 and 4.30 s per film second; target 1.0.
- Owed: a one-minute spirit proof at 1080p rendered three times with a planted bad case; a 45-second math proof the same way. Neither exists.
- Titles: "the secret of" is a warning. A title repeating the thumbnail is a warning. "The X That…" stays banned because Ambi named it.
- Not proven: a voiced film over 10 minutes; any film on 0.4.4; the 95 of 100 taste bar; cheap models filling recipes at 95% legal first answers.

## Web app and rooms
- Web live at 0.4.4. Six of 22 rooms reachable by tapping (18:19 figure, not re-measured).
- Wiring plan: 54 units, up from 35 (lead, 07:32). Each unit has its own reviewed kickoff file. Nothing built.
- PR 30 fixes Gate, New Vessel, Crossroads and Mojo Bag. Two CLEAN reviews; checks red; not merged.
- Still open: every path ends at the practice minute; the five cards are placeholders; Mirror Bend and Feed Sight show broken or empty pictures; the Tank is a drawing; the Sound room is one word over the cap; Altar's main action is "pick".
- Ambi cannot open the Doop canvas; he gets snapshots (23:33).
- Three doors (Altar, Cauldron, Shelf): ruled to three (lead, 07:32). Door: split per person, each with own space, meter and PIN (lead ruling, pending deploy).
- The Door wipes a space's database when its alarm fires (lead, 07:32). Open.

## Mac app and APK
- Mac: 0.4.4. No new build reported since 15:52.
- APK: one file, built earlier. No new build reported.
- Phone: Android emulator only. Last combined robot run: web 28 pass, 14 fail; Android 24 pass, 18 fail (22:03). Not rerun.
- Phone engine drifted from the Mac map colours; a shared colour source is planned, not built (worker and lead, 08:06).
- Not tested: a real phone; sound on iPhone and Safari.
- Phone export must work with no connection (Said).

## Agents running now
- The live agent page did not answer, so the running count is unknown.
- Reported running at 08:14: the math-film fix run (lead); map colour and relief fix run in both drawers (lead, 08:06); the main-green workflow fixing skill pins and the test clusters (lead, 06:35); Relic caption fix (worker, 08:04); the engine bake-off is finished (worker, 07:44).
- Blocked by disk: engine renders theatre-2, lottie-1 and three-1 (worker, 07:44).

## Money spent on services
- Ledger: $36.55 across 13,551 calls. Up $0.0032 since 06:12 (DeepSeek calls added).
- DeepSeek $11.14 (last answer 29 Nov 07:32). OpenRouter $12.37 (28 Nov 18:45). Google $8.70 (28 Nov 22:22). Inworld $3.92 (26 Nov). WaveSpeed $0.29 (25 Nov). Unsettled $0.14.
- Relic's three films: about $0.004 (worker, 06:53).
- Spend cap: $35 (earlier sheet) against $10 US (audit). The ledger reads $36.55 against a $10.00 ceiling. No ruling. Lead asks Ambi for the cap number and split between the two people; this is the one question for the morning.
- The lead says Juju's spend meter on main is weaker than the reviewed copy; restored on the fix branch, not merged.
- GitHub checks: the account is at its limit and refuses jobs. Checks run only on the Mac, and the Mac runner is not merged.

## Broken, blocked or open
- Main does not compile for the full workspace; 166 tests red from other lanes. Fixed in parts on the fix branch; not pushed.
- Push needs 10 GB free. Disk was 3.7 GB after the lead's clean-up (07:38) and 1.4 GB at 08:02, then 6.1 GB after clearing the debug cache. Current free space not reported.
- PR 29: checks cancelled under low disk, not failed on code. Needs lead approval.
- PR 30: two CLEAN; checks red because GitHub refuses the repo.
- PR 31: two clean reviews (08:04); checks blocked on the Mac runner merge.
- PR 32: two clean reviews (08:04); gap on hand-made files over 1 MB under follow-up.
- Juju-conduct remerge of the 25 Nov merge: about 95 conflicts, 7 in money code. Its own unit; not started.
- Relic: spoken caption contrast one word short of 4.5:1; needs a decision on the 40% scrim cap.
- Engines: three blocked renders; Juju Motion one-of-three drift unexplained.
- Math film: motion check worse (27 frozen stretches) before the 08:14 ruling; rules not yet re-measured.
- Colour: phone drawing engine drift from the Mac map; shared colour source planned.
- Cut: 10 real fillings and an independent check still owed.
- Script checks: F5 still refuses winners on its 120 s clause; within-channel contrast only.
- Subtitles: word by word conflicts with rule R0. Ambi decides.
- Harvest: keys rotation is Ambi's.
- Tree: many files dirty; some can never clear by saving.

## Waiting on Ambi
1. Spending cap: the number and the split between the two of you (lead's one question for the morning).
2. Deploy the Door. Rotate the keys that appeared in old messages.
3. Relic caption: accept the 40% scrim cap, allow 50%, or change the one caption.
4. Yes or no on the wax-seal sketch. Not wired.
5. Listen to the sound set. Not yet done.
6. Name the first proof channel and the phone model. Plug in a real phone.
7. Subtitles: word by word, or keep R0.
8. Three doors and the Door's per-person split: confirm.
9. Five Lato font findings: waived to him as font owner.
10. Judge the lead's three rewritten titles. The lead says one still reads awkward.

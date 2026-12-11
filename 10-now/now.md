# Juju now

As of 19:49 EAT, Fri 11 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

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

## Counted by code

- Pull requests: 0 open, 60 merged, 0 closed
- Paid calls in the test ledger: 14197, $41.4145 in all {deepseek: 11.1336, openrouter: 12.368, google: 11.7224, inworld: 5.7659, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7287 ok, 23 refused or failed, last ok 29 Nov 02:25 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 1056 ok, 2 refused or failed, last ok 11 Dec 19:46 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 40,521 lines in 10 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 582 kept, 77 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [21, 25, 27]
- The live agent page did not answer, so running agents are unknown

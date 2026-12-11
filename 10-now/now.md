# Juju now

As of 23:57 EAT, Fri 11 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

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

## Counted by code

- Pull requests: 0 open, 60 merged, 0 closed
- Paid calls in the test ledger: 14250, $41.4358 in all {deepseek: 11.1549, openrouter: 12.368, google: 11.7224, inworld: 5.7659, unsettled: 0.1365, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7340 ok, 23 refused or failed, last ok 11 Dec 23:50 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 1056 ok, 2 refused or failed, last ok 11 Dec 19:46 EAT; unsettled 0 ok, 9 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 41,348 lines in 10 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: 4 DONE, 4 FAILED, 24 HOLD
- Newest film runs: ottoman12f HOLD 25 Nov 11:25 (stopped at Pictures and form); proof12c FAILED 25 Nov 09:47 (stopped at Render and mix); proof12 HOLD 25 Nov 09:16 (stopped at Script and heal); proof75b HOLD 25 Nov 09:06 (stopped at Render and mix); proof75a HOLD 25 Nov 08:59 (stopped at Publish kit); strip-planets HOLD 25 Nov 08:41 (stopped at Deal and package); strip-pluto HOLD 25 Nov 08:40 (stopped at Render and mix); 20261125-083722-131d HOLD 25 Nov 08:37 (stopped at Deal and package); strip-japan DONE 25 Nov 08:34 (60 s, 0.008751 US); strip-bulgaria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-austria HOLD 25 Nov 08:11 (stopped at Deal and package); strip-manchuria HOLD 25 Nov 08:11 (stopped at Deal and package)
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 586 kept, 77 reverted, 52 inconclusive
- Mac load (1, 5, 15 min): [6, 4, 4]
- The live agent page did not answer, so running agents are unknown

# Juju now

As of 12:22 EAT, Sun 20 Dec 2026. Written every two hours by claude-haiku-5-5 (medium) from facts collected by code and the lead agent's own messages. Reports are not proof.

## Changed since the last sheet

As of 12:22 EAT, Sun 20 Dec 2026. Last sheet: 10:21 EAT, same day.

- Pull requests: the count still reads 0 open, 58 merged, 2 closed. The list now runs 225 to 286. Two new PRs show merged: 285 (seals-150 DNA autopsy and 360-vault audit) at 11:12 EAT, and 286 (Ardia-first browser and computer-use bridge, per-Seal isolation) at 11:13 EAT. The list times are UTC. The count and the list do not agree. Not reconciled.
- Main head is still 62609b27 (08:16 UTC). The main commit list still does not show PRs 283 to 286. Not reconciled.
- Paid calls: 15,547 and $53.6322 (last sheet: 15,535 and $53.3593). Inworld added 11 ok calls and 1 failure, $0.2729. Its last ok call was 11:05 EAT.
- Logged attempts: 629 kept (last sheet: 628). 77 reverted and 55 inconclusive, unchanged.
- Mac load (1, 5, 15 min): 37, 39, 34 (last sheet: 3, 3, 6). Cause not on record.
- Unchanged: finish check 1 of 23. No whole-film runs on disk. Transcripts written in the last 10 minutes: 0. The live agent page did not answer.
- No new lead message since 04:36. The day log has no entry after TEHUTI's 09:09 audit.

## What worked and what failed

"Reported" means the lead or a worker said it. Ambi has judged none of the picture sets.

**Worked (reported)**
- Red set: 12 JPEGs, each at least 1000×700 (lead, 04:04). The lead says several slots are weak or off-brief.
- Yellow set: 12 JPEGs, each at least 1000×700 (lead, 04:16). Y08 split right is Béni Hasan, not Cairo. Y08 hero 2 (1024 px) and split left (1159 px) are under 1200 px.
- Orange set: 12 JPEGs, each at least 1000×700 (lead, 04:36). The lead's fit notes: O01 split left and O06 split left are WEAK FIT. O01 split right is a gold coin. O06 hero 2 is a papal hall. O07 split right is an 18th-century Bengal court. The O07 heroes are portrait or near-square.
- Each set has a manifest with credit and source.
- YellowSeal audit (TEHUTI, 09:09): AP1 cold-open failures 96 of 120. AP2 AI tics 120 of 120. AP3 weak titles 54 of 120, each with a new title of 60 characters or fewer. AP4 found no escalation pivot or comment close in any slot, so all 120 need rewrite (43 critical, 64 high, 13 medium). These are the agent's own counts. Not re-checked.

**Failed or open (reported)**
- Art Institute of Chicago: every request blocked (403), dropped. The Met's v1 search is retired (410); the lead used v1.1. Wikimedia rate-limits (429).
- Red: the Lalibela photo is modern. R08 split right is a prince, not a monk. No Friedrich, no Ge'ez scripture. Heroes are mostly portrait. Dark open space not checked.
- Yellow: no clean 17th-century optics plate, no usable Nabta Playa photo, no Ibn al-Haytham eye manuscript. Ibn Tulun and Al-Azhar gave only minbar panels and modern photos.
- Yellow not ready to upload (worker). C1 is flagged for nudity. C1 to C3 show art not in the film. 15 BnF pictures are licensed for non-commercial use only, on a channel that earns ads. Not fixed on record.
- The French page highlight starts about 6 seconds before the quote is spoken. Fixing it needs a compiler change (worker).
- Narration still sounds synthetic to the listening check, Earshot (worker).
- About 165 tile rejections (lead, earlier): mostly modern photos shown as old art, plus watermarks and text banners. Not linked to the new sets on record.

**Ambi's refusals (his sense, not softened)**
- 24 Nov: code-drawn storyboard frames "garbage". Script line "What kind of slop is that?". McDonald's dot strip "the worst looking thing ive ever seen". Palette sheet "Just like some slideshows. 2017".
- 6 Dec: a one-minute depiction "very weak". Agent spend "useless".
- 8 Dec, via lead: Juju Lite films "such terrible slop".
- 9 Dec, via worker: teacup film "worst video I've ever seen".
- 12 Dec, via TEHUTI: pictures did not match the spoken line in Red, Yellow and Orange. Marked fixed. Not re-judged.
- Undated, via lead: "no more image generation".

## App engine and films

- Finish check: 1 of 23 clauses true. Not done.
- Whole-film runs of `juju make` on disk: none. No newest film run listed. The 25 Nov pages report one-minute films, but no such run is on disk now, so they are not counted here.
- Yellow film render status: not on record.
- Picture sets on disk, per the lead: Red, Yellow and Orange, 12 each, each with a manifest.
- Voice: Ambi's 15 Dec order (all seals on abv_v9) is not carried out in the code. Commit af9e7b7f adds the ABV V9 training pipeline. Commit 62609b27 backports five Colab A100 training fixes. Whether either changes the defaults is not on record. The code still defaults Orange and Yellow to Fish Drama 3 in three places.
- Rust: 53,993 lines in 11 crates. Skills: 60.
- Design-system libraries on disk: 17 entries, including brand, fonts, house, kits, looks, palettes and proof.

## Web app and rooms

- Rooms drawn: 0. Decisions recorded: 0.
- Ambi's decision (13 Dec, via TEHUTI): the fleet learns what each screen is for before any redesign.
- No browser test of the web app on record.

## Mac app and APK

- APK: 1 built. No run on a phone on record. Not tested.
- Juju Lite (Mac): always-on LaunchAgent (PR 261, 15 Dec). A studio node runs while the Mac is closed (commit 88d997c1, 17 Dec). One-click Windows and Mac launchers (commit 0230df15, 16 Dec). Verified 8 MB chunked MP4 downloads (PR 276, 19 Dec). All by title only, not tested here.
- PRs 277 to 286, by title only, not tested here: a DeepSeek V4.1-Flash harness with a self-learning loop (277); a SEALS 1.5.0 test lab (278); six archetypes and a 462-row Notion table (279); a 360-slot continuity plan (280); the Wave 1A craft bible (281); Colab training fixes (282); a perpetual 360-script locator CLI (283); hard-cut default, word highlights, six DeepSeek-proof gates and a motion audit (284); seals-150 DNA autopsy, 3-seal split and 360-vault audit (285); an Ardia-first browser and computer-use bridge with per-Seal isolation (286).
- No Mac app build on record.

## Agents running now

- Running agents: unknown. The live agent page did not answer.
- Transcripts written in the last 10 minutes: 0. Mac load: 37, 39, 34. The cause is not on record.
- Lead: last message 04:36, Orange set complete. Nothing since.
- TEHUTI: its session logged a stop at 09:09 after writing the YellowSeal audit. No later report on record.

## Money spent on services

Total $53.6322 over 15,547 calls.

- Inworld $17.3784 (2,286 ok, 36 failed; last ok 20 Dec 11:05 EAT). Cause of failures not on record.
- DeepSeek $11.1571 (7,357 ok, 24 failed; last ok 20 Dec 01:26 EAT).
- OpenRouter $12.368 (5,574 ok, 49 failed; last ok 28 Nov 18:45 EAT).
- Google $11.7224 (170 ok, 16 failed; last ok 9 Dec 10:35 EAT). Balance −CA$4.67, read 9 Dec.
- WaveSpeed $0.288 (6 ok, 2 failed; last ok 25 Nov 11:24 EAT).
- Unsettled $0.7183 (24 failed, none ok). Lead-test $0.00 (3 failed).
- Nano Banana: no billing record, outside the ledger. No pause status on record.

## Broken, blocked or open

- PR checks: every PR in the list (225 to 286) shows FAILURE and SKIPPED. Cause not confirmed. PR 282 merged four seconds after it opened. PRs 283 to 286 merged with checks at FAILURE. PR 286 merged about three and a half minutes after it opened.
- Not tested: main head 62609b27 and every PR after 261. No check on record passes.
- Main-line mismatch: the PR list shows 283 to 286 merged; the main commit list does not. The count still reads 58 merged.
- Inworld: 36 failures, cause not on record.
- Mac load 37, 39, 34: cause not on record.
- YellowSeal: 120 slots flagged, none rewritten. The counts are the auditor's own.
- Yellow: not ready to upload (worker).
- Red: Lalibela photo modern; R08 split right is a prince; Friedrich and Ge'ez scripture missing.
- Orange: O01 split left and O06 split left are weak fits. No review request on record.
- Voice: Ambi's 15 Dec order is not carried out in the code. Whether the new commits change the defaults is not on record.

## Waiting on Ambi

1. Yellow film: approve or reject. The worker says it cannot upload until the thumbnails and BnF pictures are fixed.
2. Thumbnails C1 to C3: C1 is flagged for nudity, and C1 to C3 show art not in the film. Remake or retire.
3. The 15 BnF pictures: clear the licence, or swap them out.
4. Red set: review before packaging (lead, 04:04). Decide on the Lalibela photo: keep it, or replace it with a historical source.
5. Orange and Yellow sets: review. Ambi has judged none of the three sets.
6. Ambi's 15 Dec order (all seals on abv_v9): not carried out in the code.
7. YellowSeal audit: 120 slots flagged, no rewrites started. Decide whether to start them.

## Counted by code

- Pull requests: 0 open, 58 merged, 2 closed
- Paid calls in the test ledger: 15547, $53.6322 in all {deepseek: 11.1571, openrouter: 12.368, google: 11.7224, inworld: 17.3784, unsettled: 0.7183, lead-test: 0.0, wavespeed: 0.288}
- Paid services answering: deepseek 7357 ok, 24 refused or failed, last ok 20 Dec 01:26 EAT; openrouter 5574 ok, 49 refused or failed, last ok 28 Nov 18:45 EAT; google 170 ok, 16 refused or failed, last ok 09 Dec 10:35 EAT; inworld 2286 ok, 36 refused or failed, last ok 20 Dec 11:05 EAT; unsettled 0 ok, 24 refused or failed, last ok None; lead-test 0 ok, 3 refused or failed, last ok None; wavespeed 6 ok, 2 refused or failed, last ok 25 Nov 11:24 EAT
- Rust: 53,993 lines in 11 crates. Skills: 60. Rooms drawn: 0. Decisions: 0. APK files built: 1
- Design-system libraries on disk: .DS_Store, brand, camera_motion.json, fonts, foundry-mystic, foundry-winners, house, kits, looks, palettes.json, proof, proto, work-camera_motion, work-palettes, work-quotes, work-surfaces_light, work-typography
- Finish check: 1 of 23 clauses true, so not done
- Whole-film runs of `juju make` on disk: none
- Newest film runs: 
- Agent transcripts written to in the last 10 minutes (all Claude work on this Mac, mostly Juju): 0
- Logged attempts: 629 kept, 77 reverted, 55 inconclusive
- Mac load (1, 5, 15 min): [37, 39, 34]
- The live agent page did not answer, so running agents are unknown

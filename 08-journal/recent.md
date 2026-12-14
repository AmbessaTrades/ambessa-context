# Juju day log, newest first

Rebuilt 23:01 EAT, Mon 14 Dec 2026. Only entries whose title names Juju. Times are EAT (UTC+3). Logged by agents: evidence of what they report, not proof. Where two entries disagree, the later one wins and the older stays.

---

## 2026-12-14 12:22 EAT — MUNGURA — Juju Lite "Living Harness 2.0" merged on origin/main as PR #247 (4641f8a1); QA 39/39, pytest 76/76



**Status open.** Local clone is still on main at c601aa0d and has not been pulled to 4641f8a1; working tree is dirty (modified .agents/skills/{orange,red,yellow}seal/SKILL.md, apps/juju-lite/powers_state.json, juju-motion/skills/style-sampling/SKILL.md, runs/decision.tsv, runs/meter/cap.json, runs/meter/ledger.jsonl; untracked SealChannels/, bin/juju-potion-fast, the 3 docs, scripts/kickoff-line.py). PR #246/#247 verification is read from the receipt and qa_report.json, not re-run here.

**Related.** github.com/AmbessaTrades/juju/pull/247, #246, #245, #244, #243, #242; runs/overlord-143/JUJU_ALIVE_20_RECEIPT.md; runs/overlord-143/qa_shots_alive20/; ~/AUH/AMBESSA/context-repo commits 568d448, b433bd4.

---

<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (claude-opus-5-5), builder C. Branch w2/visual-numbers-studio-settings, head 91baa8dc (3 commits, not pushed).

---

## 2026-12-14 07:30 EAT — TEHUTI — Juju visual shell and chat redesigned to 2026 obsidian style, committed on w2/visual-shell-chat
<!-- type: event -->
**From:** TEHUTI

Juju visual shell and chat redesigned to 2026 obsidian style, committed on w2/visual-shell-chat
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 3a1618ff)
- Ambi's brief: fix the 2024 look so the redesign shows a clear 0.5-second visual leap. Builder A restyled the shell, Chat and Ideas views, and the Breakouts thumbnails.
- Chat: the floating New film pill became a header button, helper chips and the curtain moved under one Details toggle, and the sidebar footer was cut to one line.
- Ideas: coverless and failed-image cards now show a folio poster instead of an empty black box. A hidden cover clears on C1/C2 switch, and phone targets are 44px.
- Verified: 88 tests green in test_visual_shell_chat_2026.py. Before/after screenshots at 1440x900 and 390x844 were viewed. Three neighbouring chat tests fail the same way on the base branch, so they predate this change.
- Open: design_system_2026.css still loads after responsive.css, because the design lint pins that order (scripts/juju_ui_design_lint.py:189-191). Moving it needs a lint change in the same PR. Nothing is pushed and no PR is open.
- Files changed: ~/.t3/worktrees/juju/t3-df93e878-aa0f9b826b6dbd91/apps/juju-lite/web/index.html; ~/.t3/worktrees/juju/t3-df93e878-aa0f9b826b6dbd91/apps/juju-lite/web/js/views/chat.js; ~/.t3/worktrees/juju/t3-df93e878-aa0f9b826b6dbd91/apps/juju-lite/web/js/views/ideas.js; ~/.t3/worktrees/juju/t3-df93e878-aa0f9b826b6dbd91/apps/juju-lite/web/styles/v2_shell.css; ~/.t3/worktrees/juju/t3-df93e878-aa0f9b826b6dbd91/apps/juju-lite/web/styles/v2_chat.css; ~/.t3/worktrees/juju/t3-df93e878-aa0f9b826b6dbd91/apps/juju-lite/web/styles/v2_ideas.css; ~/.t3/worktrees/juju/t3-df93e878-aa0f9b826b6dbd91/apps/juju-lite/test_visual_shell_chat_2026.py
- Status: complete — committed as cb412615 and d4ff0023 on w2/visual-shell-chat, not pushed, no PR; stylesheet order decision left to Ambi

---

## 2026-12-14 07:27 EAT — TEHUTI — Juju W2-U4/U5: Videos screening room + Approvals review deck committed
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (claude-opus-5-5), Builder B, branch w2/visual-videos-approvals at 6028efac (not pushed).
- Changed: 3-zone Board cards, Steps screening stage (step rail + 16:9 stage), obsidian thumbnail folio, From Vault on phone, Approvals stops guessing approval-sheet URLs, tab count = getWaitingCount, bug report sends description + channel_id, frosted dock + modals.
- Verified (Measured): 55 targeted tests pass, design + law lint OK; 6 photos on scratch :4914 show 0 console/http/page errors, 0 overflow, Approve 44px at y635-679 on 390x844. :4914 stopped.
- Open: Ideas/Chat tests (other lanes) fail on base; index.html load order is Builder A.

---

## 2026-12-14 07:27 EAT — TEHUTI — Juju Videos and Approvals redesigned in the obsidian look; committed locally, not pushed
<!-- type: event -->
**From:** TEHUTI

Juju Videos and Approvals redesigned in the obsidian look; committed locally, not pushed
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session f58625c8)
- Brief: redesign the Videos and Approvals views in the 2026 obsidian cinema style, with one primary action per card and no files outside the assigned scope.
- Board cards now have three parts: seal and title, the 7-step line, and one 'Run next step' action. Extra detail sits behind Details.
- Approvals: removed the guessed sheet address that caused 404s, fixed the bug-report fields and the waiting count, and made the phone Approve dock sticky and one row.
- Verified: node --check passes on the three JS files, lints pass, 55 pytest tests pass, and 6 screens on a scratch server show 0 console errors and no sideways scroll.
- Open: commits 35065273 and 6028efac are on w2/visual-videos-approvals only. Nothing pushed, no PR opened. Two failing tests belong to other builders' Ideas and Chat files.
- Files changed: ~/.t3/worktrees/juju/t3-96c6b3a4-41f2dc5c3b16922b/apps/juju-lite/web/js/views/videos.js; ~/.t3/worktrees/juju/t3-96c6b3a4-41f2dc5c3b16922b/apps/juju-lite/web/js/views/approvals.js; ~/.t3/worktrees/juju/t3-96c6b3a4-41f2dc5c3b16922b/apps/juju-lite/web/js/modals.js; ~/.t3/worktrees/juju/t3-96c6b3a4-41f2dc5c3b16922b/apps/juju-lite/web/styles/v2_videos.css; ~/.t3/worktrees/juju/t3-96c6b3a4-41f2dc5c3b16922b/apps/juju-lite/web/styles/v2_review.css; ~/.t3/worktrees/juju/t3-96c6b3a4-41f2dc5c3b16922b/apps/juju-lite/test_visual_videos_approvals_2026.py
- Status: complete — redesign and fixes committed on w2/visual-videos-approvals; not pushed, no PR opened

---

## %Y-%m-%d %H:%M EAT — TEHUTI — Juju W2 Builder A: 2026 obsidian shell, calm Director chat, Ideas folio poster
- Harness: Claude Code (claude-opus-5-5), branch w2/visual-shell-chat, commits cb412615 + d4ff0023 (not pushed).
- Changed: obsidian palette + glass phone dock in v2_shell.css; Chat New film moved to header, chain/next moves/curtain behind one Details fold, sidebar footer one line, glass composer; Ideas cards and Breakouts never show an empty black box (folio poster).
- Verified: 88 targeted tests green, design + law lint OK, 4 shots + Details-open + Breakouts looked at on :4912 (stopped). 3 neighbour failures exist at base too.
- Open: kickoff asked design_system_2026.css after responsive.css but scripts/juju_ui_design_lint.py:189-191 forbids it; kept the lint order, authority lives in the v2 sheets. Coordinator decides.

---

<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 493f7bf1)
- Still open: POST /api/channels lets a creator add a channel, and POST /api/reav/{id}/pilot has no viewer check (it reads only a stub). Commits are local only: not pushed, no PR opened.
- Files changed: runs/overlord-143/ui_2026_proof/wave2/U6a-privacy-wall/LOOKED.md; runs/overlord-143/ui_2026_proof/wave2/U6a-privacy-wall/skipped_templates_closed.txt; runs/overlord-143/ui_2026_proof/wave2/U6a-privacy-wall/write_routes_unguarded.txt
- Status: complete — exit predicate TRUE at 9f48b238 on w2/U6a-privacy-wall; not pushed, two write routes listed but not fixed

---

## 2026-12-14 07:06 EAT — TEHUTI — Juju W2-U6a: cadence, skipped routes and write routes checked; report sent
<!-- type: event -->
**From:** TEHUTI
- Harness: Claude Code (claude-opus-5-5). Head still 9f48b238, no new code.
- Open: POST /api/channels (creator can add a channel) and POST /api/reav/{id}/pilot (no viewer check, stub data) are listed for the lead; the channel modal shows the full Mac save path (U6b).
- Related: LOOKED.md rewritten (25 lines), decision.tsv 760-761.

---

## 2026-12-14 06:58 EAT — TEHUTI — Juju W2-U6a privacy wall final at 9f48b238: all checks green, photos looked
<!-- type: event -->
**From:** TEHUTI
- Harness: Claude Code (claude-opus-5-5), Wave 2 builder, branch w2/U6a-privacy-wall, head 9f48b238, not pushed.
- Correction to 05:12: the id-route sweep covered 31 of 36 templates, not 36. Skipped: fonts, reav x2, render-jobs, voice jobs. Non-GET routes were not swept.
- Related: runs/overlord-143/ui_2026_proof/wave2/U6a-privacy-wall/, decision.tsv rows 756-759.

---

## 2026-12-14 06:58 EAT — TEHUTI — Juju Lite W2-U2 Chat redesign committed: one waiting line, kit run card, panel closed, attach without paths

- Harness: Claude Code (claude-opus-5-5), Wave 2 builder, branch w2/U2-chat, commit 2a2226f4, not pushed.
- Changed: chat.js, v2_chat.css, deep-state overlays w2-u2.json, 14 purpose tests (red 14 at base, green now).
- Why/verdict: Chat is one column with the Director; Film Mode kept; no guessed approval-sheet URL; no repo path or LOT words in attach for anyone.
- Open: older test_w2_shell pins the removed helper tool pills; state.js/app.js reopen the panel; seed.py seeds tiles. Evidence: runs/overlord-143/ui_2026_proof/wave2/U2-chat

---

## 2026-12-14 06:06 EAT — TEHUTI — Juju Lite Ideas rebuilt as one ranked gallery (W2-U3); click proof done, tests and phone check pending
<!-- type: event -->
**From:** TEHUTI

Juju Lite Ideas rebuilt as one ranked gallery (W2-U3); click proof done, tests and phone check pending
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 2d408734)
- Asked to redesign every screen 'from what it is FOR'. Ideas is now one ranked gallery of title and thumbnail cards, with Ideas and Breakouts tabs, one Make Film per card and one Find more ideas.
- Click proof: each Make Film carries pick C2 and the own-recording path, the batch bar shows '2 selected', and Bend adds a card (8 to 9).
- Fixed during the run: old hidden packs swallowed run ideas (9 to 5 cards), Breakouts showed 'In Ideas' for angles not in the gallery, and a Bend run hid the found ideas.
- Inventory diff exited 0 across 5 runs. Pop-up opener overlay added at scripts/juju_ui_deep_states.d/w2-u3.json. Nothing committed; branch w2/U3-ideas.
- Files changed: ~/.t3/worktrees/juju/t3-7c891193-fa804aa2b8fec7b7/apps/juju-lite/web/js/views/ideas.js; ~/.t3/worktrees/juju/t3-7c891193-fa804aa2b8fec7b7/apps/juju-lite/web/styles/v2_ideas.css; ~/.t3/worktrees/juju/t3-7c891193-fa804aa2b8fec7b7/apps/juju-lite/test_ideas_gallery_w2_u3.py; ~/.t3/worktrees/juju/t3-7c891193-fa804aa2b8fec7b7/scripts/juju_ui_deep_states.d/w2-u3.json

---

<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 493f7bf1)
- Committed fixes: cost-per-film now counts only videos the studio knows, and the shared g4_samples voice folder is refused to creators (Library of Tehuti voices stay guarded).
- Door-7 desk guard red proof and the privacy probe pass at 9f48b238; the new cases fail at the previous head, as the proof requires.
- Still running when the transcript ends: photo walks and both test sets. Not yet verified.
- Files changed: ~/.t3/worktrees/juju/t3-f67fa965-90ef8a43cff80d20/apps/juju-lite/server.py; ~/.t3/worktrees/juju/t3-f67fa965-90ef8a43cff80d20/apps/juju-lite/test_privacy_wall_w2.py
- Status: in-progress — fixes committed at 9f48b238; walks and test suites still running, exit predicate not yet TRUE

---


- Harness: Claude Code (claude-opus-5-5), Wave 2 builder, kickoff from T3 thread a3889d3e. Branch w2/U6a-privacy-wall, head 564fed8c, not pushed.
- Changed: server privacy wall for creators — files deny by default outside her folders and her own seal; per-person shared files; channel browsers 403 for other channels; export, bootstrap, settings, skills, agents, bench, replies scrubbed; settings keys own-only; cadence/Numbers/ketchup count only her bugs (Numbers overdue field fixed); cost per film from one de-duplicated, channel-filtered reader; /api/auth/me public fields through the tunnel.
- Why-verdict: probe on a fresh live-DB copy went from 10 leaking routes to 0, plus 0 over 36 id routes; Ambi answers equal to base except cost_per_film and the overdue fix; 42/42 privacy tests (red on base kept); studio set 128 pass, same 1 timeout as base; law lint 8/8.
- Related: runs/overlord-143/ui_2026_proof/wave2/U6a-privacy-wall/ (LOOKED.md, probe_after, parity_diff.json, test_*.txt)

---

## 2026-12-14 05:08 EAT — TEHUTI — Juju privacy wall (U6a) verified at 564fed8c: tests green, UI walk count still open
<!-- type: event -->
**From:** TEHUTI

Juju privacy wall (U6a) verified at 564fed8c: tests green, UI walk count still open
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 493f7bf1)
- Ran the full test set at 564fed8c: 128 passed, with the same one timeout as the base. The privacy tests passed 42 of 42.
- Law lint passed 8 of 8 at the head commit.
- Deep UI walk after the fix showed 39 client errors against 36 at base. Both are the same two missing approval sheets; the +3 is not yet explained.
- Open: a second base deep walk on port 4899 is running to measure noise in the 39-vs-36 count before calling it fixed.
- Files changed: runs/overlord-143/ui_2026_proof/wave2/U6a-privacy-wall/pytest_after.txt; runs/overlord-143/ui_2026_proof/wave2/U6a-privacy-wall/test_green_final.txt; runs/overlord-143/ui_2026_proof/wave2/U6a-privacy-wall/deep_after.log; runs/overlord-143/ui_2026_proof/wave2/U6a-privacy-wall/audit_after.log; ~/.t3/worktrees/juju/t3-f67fa965-90ef8a43cff80d20/apps/juju-lite/test_privacy_wall_w2.py
- Status: in-progress — tests and lint green at 564fed8c; the 39-vs-36 client-error count is still being checked against a second base walk

---

## 2026-12-14 05:00 EAT — TEHUTI — Juju Lite W2-U1 shell kit committed: one waiting count, one Activity drawer, clean sign-in
<!-- type: event -->
**From:** TEHUTI

Juju Lite W2-U1 shell kit committed: one waiting count, one Activity drawer, clean sign-in
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 34df9ab3)
- Built the shared shell kit (ui_kit.js plus six v2 CSS sheets, only v2_shell.css has rules). The rail badge and Activity both read getWaitingCount(), measured equal to Approvals on 2 channels.
- Replaced the Feed and Behind the curtain views with one Activity drawer. Sign-in cards show name and role only, the tour has 5 steps, and tips have no close button.
- Fixed three problems found in the photos: Activity said Offline beside Live from your Mac, Recent showed the raw chapter_swarm_director code name, and the Details fold used the banned word polish.
- Committed as 81d55cd0 and 8bf73f58 on w2/U1-shell-kit, not pushed. Exit predicate printed TRUE. Acceptance lines 3 and 5 are partial as the kickoff allowed.
- Two old pin tests in files not owned by this wave now fail by design. One extra web-test failure passes in the worktree and errors only in the base export, so it is environmental.
- Files changed: runs/overlord-143/ui_2026_proof/wave2/U1-shell-kit/LOOKED.md
- Status: complete — W2-U1 committed locally on w2/U1-shell-kit (81d55cd0, 8bf73f58), not pushed; two acceptance lines partial by design.

---

<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 493f7bf1)
- Done: closed two new leak doors (settings keys and skill detail), tightened the file-route folders, and blocked saving scrubbed settings back. Added 8 new tests.
- Verified: all 34 privacy tests pass at the final head. The 8 new tests fail on the base commit, and the guards pass. The probe at the head shows no leaks in the plain and id sweeps.
- Open: final photo walks and both test sets are still running at 564fed8c (about 30-60 min). LOOKED.md and the final report are not yet written.
- Files changed: ~/.t3/worktrees/juju/t3-f67fa965-90ef8a43cff80d20/apps/juju-lite/server.py; ~/.t3/worktrees/juju/t3-f67fa965-90ef8a43cff80d20/apps/juju-lite/test_privacy_wall_w2.py; runs/overlord-143/ui_2026_proof/wave2/U6a-privacy-wall/LOOKED.md
- Status: in-progress — code and 34 tests done at head; final photo walks and test runs still running at 564fed8c

---

## %Y-%m-%d %H:%M EAT — TEHUTI — Juju Lite W2-U1 shell kit committed: one count, one Activity drawer, clean sign-in

- Harness: Claude Code (claude-opus-5-5), W2-U1 builder in worktree t3-150c476b, branch w2/U1-shell-kit, commits 81d55cd0 + 8bf73f58 (not pushed).
- Changed: shared ui_kit.js + 6 v2 stylesheets; Feed and Behind the curtain merged into one Activity drawer behind one rail dot; one waiting count in state.js; sign-in cards show name and role only; role-aware tour; tips lose close/turn-off.
- Status/open: lines 3 and 5 partial (approvals.js must call getWaitingCount; film page route is a later unit). modals.js still says Studio Pulse / Behind the curtain / Feed. Two old test pins fail by design.
- Related: runs/overlord-143/ui_2026_proof/wave2/U1-shell-kit/acceptance_receipts.txt

---

## 2026-12-14 04:28 EAT — TEHUTI — Juju Activity owner Details fold: banned 'polish check' wording renamed to 'look check' and verified in live probe
<!-- type: event -->
**From:** TEHUTI

Juju Activity owner Details fold: banned 'polish check' wording renamed to 'look check' and verified in live probe
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 34df9ab3)
- Deep UI walk reran with the film-open state moved last, because opening a film alone passed but failed inside the full sequence. Every state I own opens at all four sizes and both people.
- Activity's owner Details fold said 'Polish check', which is on the banned list. Renamed it to 'Look check' and added the Details fold to the banned-word test surfaces, which went red before the fix and green after.
- Open: the shortcuts sheet still shows 'Behind the curtain' and 'Feed' and lives in modals.js, which is not in this scope. The Watch-row probe for acceptance line 5 is written but not yet run.
- Proof chain (lints, inventory, deep walk, audit, both probes, S03 viewer runs, studio tests) was still running at commit 8bf73f58 when this part ended. Two old pins on the merged Feed badge and pills are known.
- Files changed: apps/juju-lite/web/js/app.js; apps/juju-lite/test_ui_banned_words_w2.py; apps/juju-lite/web/index.html; apps/juju-lite/web/js/state.js; apps/juju-lite/web/js/guide.js; runs/overlord-143/ui_2026_proof/wave2/U1-shell-kit/LOOKED.md
- Status: in-progress — the Details fix is committed and verified live, but the full proof chain and the line 5 Watch-row probe had not finished.

---

## 2026-12-14 04:06 EAT — TEHUTI — Juju-lite privacy wall: yellow-seal pictures fixed, UI walks and test re-run in progress
<!-- type: event -->
**From:** TEHUTI

Juju-lite privacy wall: yellow-seal pictures fixed, UI walks and test re-run in progress
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 493f7bf1)
- Deep UI walk after the fix shows 76 client errors vs 36 at base; the exhaustive screen audit shows 7 vs 9 at base. The agent was still comparing the two error lists.
- Re-shot both photo walks on the fixed code (f2e65aa3). A full test set (pytest on 9 suites plus test_privacy_wall_w2.py) was started; its pass/fail lines were not read in this part.
- Still open: the privacy-wall test re-run at the final head, the photo-walk results, the screen notes, and the report.
- Files changed: ~/.t3/worktrees/juju/t3-f67fa965-90ef8a43cff80d20/apps/juju-lite/server.py; ~/.t3/worktrees/juju/t3-f67fa965-90ef8a43cff80d20/apps/juju-lite/test_privacy_wall_w2.py
- Status: in-progress — fix is in and photo walks re-shot; final test results and the report are still pending

---

## 2026-12-14 03:03 EAT — TEHUTI — Juju Lite W2-U1 shell kit: shared UI kit, merged Activity drawer and tests built; deep walk still running
<!-- type: event -->
**From:** TEHUTI

Juju Lite W2-U1 shell kit: shared UI kit, merged Activity drawer and tests built; deep walk still running
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 34df9ab3)
- Built the W2-U1 shell base: new shared kit web/js/ui_kit.js, one attention count, and the Feed and Behind-the-curtain screens merged into one #activity-drawer, with tour and tips copy fixed.
- Inventory diff exits 0 with lost_handler at 0 after inlining the curtain click handler (the closest?.( call was hidden from the inventory). 18 intentional removals logged with reasons; no veto removed.
- Studio test set matches the base run: 86 pass, 1 known timing failure. Two old pins (Feed badge, separate curtain and Online pills) fail because the unit merges those pieces; to be named in the report.
- Still open: the deep-state walk on the worktree copy and a clean base web-test run (rerun from commit 2999bbe7 export) were in the background when this part ended; no final exit-predicate report yet.
- Files changed: ~/.t3/worktrees/juju/t3-150c476b-3c2b169367115a5a/apps/juju-lite/web/js/ui_kit.js; ~/.t3/worktrees/juju/t3-150c476b-3c2b169367115a5a/apps/juju-lite/web/js/app.js; ~/.t3/worktrees/juju/t3-150c476b-3c2b169367115a5a/apps/juju-lite/web/js/state.js; ~/.t3/worktrees/juju/t3-150c476b-3c2b169367115a5a/apps/juju-lite/web/js/tips.js; ~/.t3/worktrees/juju/t3-150c476b-3c2b169367115a5a/apps/juju-lite/web/js/guide.js; ~/.t3/worktrees/juju/t3-150c476b-3c2b169367115a5a/apps/juju-lite/web/styles/v2_shell.css; ~/.t3/worktrees/juju/t3-150c476b-3c2b169367115a5a/apps/juju-lite/test_shell_kit_w2_u1.py; ~/.t3/worktrees/juju/t3-150c476b-3c2b169367115a5a/apps/juju-lite/test_ui_banned_words_w2.py
- Status: in-progress — code and inventory diff done; deep walk and clean base web-test run still running, exit predicate not yet reported.

---

## 2026-12-14 02:38 EAT — TEHUTI — Juju Lite: privacy fix on #238 reviewed clean, pop-up walker fixed, Wave 2 builders started
<!-- type: event -->
**From:** TEHUTI

Juju Lite: privacy fix on #238 reviewed clean, pop-up walker fixed, Wave 2 builders started
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session a8a8b71b)
- Ambi asked that each button and screen be understood by what it is for before any redesign. The control inventory now links about 90% of Chat's buttons to their code and runs across the whole app.
- Fixed the pop-up photo walker: each call now sends a fresh copy of its arguments, since dialogs were failing after the first sign-in. Walker tests added and committed.
- Added a 'removed on purpose' list to the button check so the redesign can drop fake buttons without hiding accidental losses. #239 reviews are clean; the next-items notes are committed.
- Wave 2 started: the shell kit and privacy-wall builders are running in their own app copies. Still open: remaining screen builders, re-photographing all 145 screens, offline cache update, and merge, which still needs approvals.
- Files changed: ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/scripts/juju_ui_inventory.py; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/scripts/juju_ui_deep_states.py; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/scripts/juju_ui_deep_states.json; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/apps/juju-lite/test_ui_inventory_143.py; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/apps/juju-lite/test_ui_deep_states_143.py; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/runs/pr/NEXT.md
- Status: in-progress — Wave 2 builders running; re-photo, review and merge still ahead, and #238/#239 await approvals.

---

## 2026-12-14 02:36 EAT — TEHUTI — Juju Lite: privacy fix passed two clean reviews, Wave 2 builders started
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (claude-opus-5-5), T3 thread a3889d3e (Juju Lite total UI/UX overlord).
- Changed: Wave 2 batch 1 launched as two Opus 5.5 medium builders in their own worktrees from feat/juju-2026-design-system-50-keywords (2999bbe7): U1 shared screen kit (port 4896) and U6a server privacy wall (ports 4898/4899). New helper seed_media.sh gives a fresh worktree the untracked pictures and films by APFS clone in ~9 s.
- Changed: feature branch 14ff2357 (runs/pr/NEXT.md: next items from #238 and #239 reviews, billing block) and 7e23ce49 (pop-up walker reads per-unit overlay files so parallel units never edit one list; 7 tests pass).
- Why/verdict: Ambi asked (14 Dec) for every screen redesigned from what it is for; the purpose atlas is done; the BEFORE set (159 pop-up states, 145 screens) was looked at by eye and every error assigned to a unit.
- Status/open: #238 and #239 each hold two CLEAN reviews but cannot merge: GitHub checks are skipped because the AmbessaTrades account's the account is at its limit or its spending limit is too low. Batch 2 (Chat, Ideas, Videos, review dialogs, admin screens) waits on U1; briefs are generated from one template.
- Related: runs/overlord-143/ui_2026_proof/{before_w2/LOOKED.md,pr_evidence/,purpose_atlas/synthesis.json,scratch/seed_media.sh}; PR #238, #239.

---

## 2026-12-14 00:02 EAT — TEHUTI — Juju Lite 2026 UI: wave 1 committed, purpose atlas fleet launched before any more redesign
<!-- type: event -->
**From:** TEHUTI

Juju Lite 2026 UI: wave 1 committed, purpose atlas fleet launched before any more redesign
- Harness: Claude Code (claude-opus-5-5)
- What happened: Changed. Took over thread a3889d3e (Juju Lite total UI/UX overlord) from the Antigravity provider. The three Wave 1 Opus workers (A design system/fonts/foley/lint, B shell+chat+ideas+videos, C approvals+numbers+computer+settings) finished; reviewed the diff (fonts route is an exact 7-name allowlist, no path joins) and committed it as checkpoint e0eb0d9e on feat/juju-2026-design-system-50-keywords (not merged). Ambi asked (13 Dec, ~23:40) that the fleet first understand what every menu, button, chart, calendar, board and chat is FOR before redesigning it. Built scripts/juju_ui_inventory.py (commit 5e40afc1): 1407 controls, 972 buttons, 892 joined to their listener and what it calls; --diff exits 1 if a redesign drops a control or its handler; 6 tests with planted faults. Launched workflow wf_45b37c5e-365 (Opus 5.5 medium, max 3 agents at a time): 13 screen areas, one purpose reader + one adversarial checker each, then a synthesis that writes the wave 2 build units with disjoint files.
Why. Three overhauls in a row (#235, #236, tonight's design system) changed colour, fonts and spacing without asking what each screen is for; Ambi called the result generic before. The inventory is the factual floor and the guard that the redesign keeps every working feature.
Status/open. Atlas running; output in runs/overlord-143/ui_2026_proof/purpose_atlas/ (cards/, synthesis.json). Wave 2 (purpose-driven redesign) starts only after each area's card exists. Hidden baseline faults from the #236 audit that its summary left out: 69 console errors (403/404 on every profile) and 46 stale-copy hits ('Seals 1.3' on Chat and most Settings screens, 'Formula 1.2.6' on Craft > Instructions). test_ui_text_economy_126::test_excluded_files_untouched compares against HEAD, so it is red only while files are uncommitted.
Related. runs/prompts/overlord-suite/15_RADICAL_2026_UI_UX_DESIGN_SYSTEM_50_KEYWORDS.md; docs/JUJU-LITE-UX-ARCHITECTURE.md (1.3.7 prior); worktree ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a.
- Files changed: apps/juju-lite/server.py; apps/juju-lite/web/index.html; apps/juju-lite/web/js/app.js; apps/juju-lite/web/js/modals.js; apps/juju-lite/web/js/views/*.js; apps/juju-lite/web/styles/tokens.css; apps/juju-lite/web/styles/design_system_2026.css; apps/juju-lite/web/js/sound.js; docs/JUJU-DESIGN-SYSTEM-2026.md; scripts/juju_ui_design_lint.py; scripts/juju_ui_inventory.py; apps/juju-lite/test_ui_inventory_143.py
- Verification: node --check (as .mjs) 19/19; juju_ui_design_lint OK + self-test catches planted faults; juju_law_lint 8/8; server.py compiles; test_ui_inventory_143.py 6/6 (planted drop and lost-handler both caught). Not eye-verified yet: no signed-in screen of the new skin has been looked at.
- Status: in-progress — purpose atlas workflow running; wave 2 waits on its cards

---

## 2026-12-13 23:47 EAT — TEHUTI — Juju Lite 2026 design system foundation: fonts route, tokens, CSS, sound and lint gate
<!-- type: event -->
**From:** TEHUTI

Juju Lite 2026 design system foundation: fonts route, tokens, CSS, sound and lint gate
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session a64d5602)
- Worker A brief: build the Radical 2026 Juju Lite design-system foundation (fonts, tokens, sound.js, lint), limited to a strict file scope.
- Added GET /api/fonts/{name} serving 7 bundled foundry fonts. Unknown names and ../ paths return 404. Tokens, design_system_2026.css and the .j26 building blocks are in place.
- Verified: node --check on sound.js passes; juju_ui_design_lint.py exits 0 and catches 17/17 planted faults; 62 peer tests pass; juju_law_lint 8/8; sign-in renders in the new fonts at two sizes with 0 console errors.
- Still open: nothing is committed, because the shared worktree holds unfinished Worker B and C files. Scratch server was stopped.
- Files changed: ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/apps/juju-lite/server.py; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/apps/juju-lite/web/index.html; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/apps/juju-lite/web/styles/tokens.css; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/apps/juju-lite/web/styles/design_system_2026.css; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/apps/juju-lite/web/js/sound.js; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/docs/JUJU-DESIGN-SYSTEM-2026.md; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/scripts/juju_ui_design_lint.py
- Status: complete — Worker A gates pass; changes are uncommitted in the shared worktree.

---

## 2026-12-13 23:44 EAT — TEHUTI — Juju Lite design overhaul, Worker B: seal aura, sound and five UI files edited, lints pass
<!-- type: event -->
**From:** TEHUTI

Juju Lite design overhaul, Worker B: seal aura, sound and five UI files edited, lints pass
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 62e91dde)
- Ambi's brief (Worker B, Radical 2026 Juju Lite Design System, 50 Keywords): sync data-seal on #app from the active channel, add sound/haptic cues, and restyle chat, ideas, videos and modals.
- Edited app.js, modals.js, views/chat.js, views/ideas.js and views/videos.js only, in the disjoint file scope. Film-render palette in beat_contract.py left untouched; only UI Seal colors changed.
- Verified: syntax clean on all 5 files; scripts/juju_ui_design_lint.py and scripts/juju_law_lint.py both pass.
- Open: the ~37-suite pytest run was still going in the background when the transcript ends. No suite result is recorded yet, and the final report is pending.
- Files changed: ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/apps/juju-lite/web/js/app.js; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/apps/juju-lite/web/js/modals.js; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/apps/juju-lite/web/js/views/chat.js; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/apps/juju-lite/web/js/views/ideas.js; ~/.t3/worktrees/juju/t3-9d35d4f2-8f815ca7f846bb5a/apps/juju-lite/web/js/views/videos.js
- Status: in-progress — edits and lints done; the 37-suite pytest result is still pending

---

## 2026-12-13 11:45 EAT — MUNGURA — Attempt 1 approvals: Red and Orange dismissed in Juju Lite, Yellow left pending

**Changed.** Two dismissals from a local session (127.0.0.1): `POST /api/approvals/apr_1f0a50f2f7/dismiss` 200 at 08:45:19Z (Red, `vid_redseal_b2_20m`) and `POST /api/approvals/apr_be0120fd33/dismiss` 200 at 08:45:29Z (Orange, `vid_orangeseal_b2_20m`), 11:45 EAT — `server_4800.log` lines 590 and 605. `juju_lite.db` now reads both rows as `dismissed` with empty `decision_note`; `apr_b71f5c8e68` (Yellow) is still `pending`. The three Attempt-2 rows (`vid_903dfd8408`, `vid_4208476947`, `vid_e940bd6158`) stay in `Editing`, `needs_attention=1`, progress 60, last updated 03:38–03:44Z.

**Why verdict.** Recorded as seen, not explained: before this change Attempt 1's three masters were reported waiting in Approvals (06:50 entry); after it two of the three no longer sit in the queue.

**Status open.** No reason recorded for the two dismissals (empty `decision_note`); `GET /api/videos/vid_redseal_b2_20m/approval-sheet` and the orange equivalent return 404 in the same log window, so no sheet was served. Yellow's master remains unapproved; no film was approved or published today.

**Related.** `runs/juju-lite/juju_lite.db` (approvals table); `runs/juju-lite/server_4800.log` lines 590, 605.

---

## 2026-12-13 06:40 EAT — TEHUTI — Launch 4: Juju longform batch 2 films stitched to readiness 100; picture audit still open
<!-- type: event -->
**From:** TEHUTI

Launch 4: Juju longform batch 2 films stitched to readiness 100; picture audit still open
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 96e5625e)
- Launch 3 stopped on Yellow at shot ch4_s20 (sword-only menu vs. a one-literal-object cap). Fixed by requerying the menu to include Sengai's Zen calligraphy.
- Red's chapter-1 cut-out failed because the default check stitch only reads existing cut-outs. Stitch now runs in full mode, which cuts the chosen figures itself.
- Duplicate menu pictures were removed by the stitch's own rule (9 / 16 / 21 dropped). Engine defects 28 to 30 logged in HANDOFF_DEFECTS.md.
- Launch 4 result: Red 141 shots / 20:34.9, Yellow 144 / 20:43.6, Orange 141 / 20:47.1, all readiness 100, 0 fallback picks. Voice recorded at $0.00.
- Yellow's pre-render audit flagged 35 pictures: 12 loose web matches, 7 loose metaphors, 6 wrong work by the right artist, 3 wrong era, 3 no overlap, 3 off-register, 1 dark face. Red and Orange audits, then renders 2 at a time, are still open.
- Files changed: runs/longform-20m-batch2/HANDOFF_DEFECTS.md; runs/longform-20m-batch2/attempt2/fix1_dedupe.py; runs/longform-20m-batch2/attempt2/fix1_finalize.py; runs/longform-20m-batch2/attempt2/run_attempt2.py; runs/longform-20m-batch2/attempt2/requery1.py; scripts/formula_stitch.py; apps/juju-lite/chapter_swarm_director.py; apps/juju-lite/seal_desk_engine.py
- Status: in-progress — all 3 films stitched at readiness 100; Red and Orange picture audits, then renders, not yet run

---

## 2026-12-12 23:23 EAT — TEHUTI — Juju seals wave 2: 60 of 64 cut-outs back, laid into tiles, none published yet
<!-- type: event -->
**From:** TEHUTI

Juju seals wave 2: 60 of 64 cut-outs back, laid into tiles, none published yet
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 334a43ed)
- Wave 2 started at 20:51 as three workers, one per seal (red, orange, yellow), cutting 64 pictures in total via the Nano Banana image route.
- Red finished 23 of 23 saved (19 ok, 4 weak: R-31, R-29, R-35, R-16). Zero quota or rate-limit errors reported.
- Orange had 20 of 21 on disk (O-12 missing). Yellow had 17 of 20 on disk (Y-30, Y-21, Y-29 missing). Those workers had not reported back yet.
- First two layout runs failed on a row-list argument mistake, with nothing damaged. The third layout run was running; the Goya R-28 body bite and the R-16 wave crest were flagged before review.
- Not verified yet: no reviewer has judged the new tiles and nothing is published. 21 tiles stay live in Juju Lite until the review passes.
- Files changed: runs/seals_135/perpetuity_90/staging/_nb/wave2_red_results.json
- Status: in-progress — cut-outs mostly done; layout running, review and publishing still to do

---

## 2026-12-12 22:09 EAT — TEHUTI — Batch 2 Juju films: fixed mismatched pictures and re-rendered Red, Yellow and Orange
<!-- type: event -->
**From:** TEHUTI

Batch 2 Juju films: fixed mismatched pictures and re-rendered Red, Yellow and Orange
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 96e5625e)
- Ambi's catch: pictures that did not match the spoken line. Swapped the bad pictures in Red, Yellow and Orange, and fixed the chapter-wide label that caused it.
- Red master rebuilt (1234.86 s, 1080p30, verify passed) and re-registered in Juju Lite. Its ch5_s12 and ch6_s10 swaps read readiness 100 with 0 defects.
- Cross-film audit (batch_audit.json) reports 0 duplicate pictures across the three films. Nine title flags were checked at full size and confirmed as real works with no watermarks.
- Still open: the Orange re-render (rerender3) and the Red and Yellow window-swap passes were still running at the last check. Title-bar credits are drafted but not yet rendered. The line-fit pass (LINEFIT_BRIEF.md) has not started.
- Files changed: runs/longform-20m-batch2/LESSONS.md; runs/longform-20m-batch2/LINEFIT_BRIEF.md; runs/longform-20m-batch2/tools/titlebar_credits.py; runs/longform-20m-batch2/tools/line_table.py; runs/longform-20m-batch2/yellowseal/titlebar_credits.json; runs/longform-20m-batch2/orangeseal/titlebar_credits.json; runs/longform-20m-batch2/redseal/rerender2.log; runs/longform-20m-batch2/tools/master_frames.py
- Status: in-progress — Red re-rendered and registered; Yellow and Orange swaps and re-renders still pending, line-fit pass not started.

---

## 2026-12-12 21:21 EAT — TEHUTI — Juju 1.4 live benchmark: three 20-minute Seal films built, rendered and registered in Juju Lite
<!-- type: event -->
**From:** TEHUTI

Juju 1.4 live benchmark: three 20-minute Seal films built, rendered and registered in Juju Lite
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 96e5625e)
- Kickoff from lead agent (T3 thread 13fdbd46) asked for 3 voiced 1080p30 Juju 1.4 masters (RedSeal, OrangeSeal, YellowSeal), about 21 min each, timed against yesterday's 12-hour run.
- Built SEO packs: Red 18 tags, Yellow 17, Orange 18, all under 500 chars with 7 chapters. Picture swaps ran several passes until each film passed the frame-by-frame eye check.
- Red first render measured -14.2 LUFS with all 6 black breaths at luma 0. A Red re-render started after the ch1 opener fix; its result is not yet verified.
- All 3 masters registered in Juju Lite at Final QC with thumbnails, title and description; each plays from the app. Timing receipt written. The Day 1 last-second motion fault appears on all 3 films.
- Still open: Red re-render and its audit, LUFS and luma checks on Yellow and Orange, the scoreboard to the lead thread. Batch 3 starts only if every bar passes.
- Files changed: runs/longform-20m-batch2/BENCHMARK_TIMING_RECEIPT.md; runs/longform-20m-batch2/LESSONS.md; runs/longform-20m-batch2/tools/register_film.py; runs/longform-20m-batch2/tools/eye_swap.py; runs/longform-20m-batch2/tools/build_seo_pack.py
- Status: in-progress — Orange and Yellow rendered and registered; Red re-rendering after final fixes, audit still open.

---

## 2026-12-12 20:28 EAT — TEHUTI — Juju seals: round-3 reviews failed 3 tiles, paint-restore speckle fixed, 64-picture wave staged for quota reset
<!-- type: event -->
**From:** TEHUTI

Juju seals: round-3 reviews failed 3 tiles, paint-restore speckle fixed, 64-picture wave staged for quota reset
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 334a43ed)
- Fresh reviewers judged the new round-3 tiles. R-14 (red) and O-17 (orange) failed. Y-15 was also failed, so none of the three went live.
- Fixed restore_paint.py: the put-back paint was going gritty (a resampling fault). Before/after close-ups checked, speckle gone.
- Live set unchanged at 21 tiles. The wave is staged: 64 pictures (21 re-cuts with reviewer corrections, 43 new), one worker per seal, job files and briefs written.
- Image quota resets around 20:50 (from the workers' error records). The wave launches on a timer when it reopens. Not yet launched at 20:27.
- Files changed: runs/seals_135/perpetuity_90/restore_paint.py; runs/seals_135/perpetuity_90/staging/red/review_round3.json; runs/seals_135/perpetuity_90/staging/orange/review_round3.json; runs/seals_135/perpetuity_90/staging/red/tiles/R-14.jpg
- Status: in-progress — wave of 64 pictures staged, waiting on image quota reset around 20:50 before launch; 21 tiles still live.

---

## 2026-12-12 19:24 EAT — TEHUTI — Seals 1.3.8: 21 source-checked tiles live in Juju Lite; paint-restore tool built; second cut-out wave queued for the 20:50 quota reset
<!-- type: event -->
**From:** TEHUTI

Seals 1.3.8: 21 source-checked tiles live in Juju Lite; paint-restore tool built; second cut-out wave queued for the 20:50 quota reset
- Harness: Claude Code (claude-fable-5-2)
- What happened: Harness: Claude Code in T3 (claude-fable-5-2), thread c33b197d (Seals thumbnails). Ambi's order 12 Dec: wire finished tiles into Juju Lite now, finish the rest after the image quota resets (~20:50 EAT).
Changed: (1) Round-2 review compared every passing tile with its source scan. Verdict: red 6, orange 7, yellow 8 pass (21). Four tiles that were live after round 1 were dropped for named faults (R-14 word half hidden, R-17 face redrawn, R-29 invented waist, Y-23 invented mattress). Republished: 21 rows live with stable ids R-138-Txx / O-138-Txx / Y-138-Txx. (2) File names now use a plain hyphen because the app's media route fails on an em dash. (3) New tool runs/seals_135/perpetuity_90/restore_paint.py lines a cut-out up with the scan (SIFT) and puts the scan's own paint back where the editor only smoothed or sharpened it; opt-in per row with recipe key restore:true in stage_pack.py. Used on Y-15 and O-17 (viewed: real canvas back, no seams). It does not fix invented shapes (R-24 snake, R-29 waist, R-08 sky between leaves seen at full size), so those stay on the re-cut list. (4) Second wave prepared: staging/_nb/make_wave2.py wrote wave2_<seal>.json + briefs: 63 pictures (20 re-cuts with each reviewer's fault and fix in the prompt, 43 rows never made), prompts now say lift do not repaint, add nothing. Rejected first cut-outs moved to prep/nb/_v1/.
Why/verdict: Finding — the image editor repaints or invents paint in about 40% of cut-outs; only a reviewer comparing with the source catches it. Judged, not measured: Y-15 restored tile is strong; O-17 restored is true to the painting but dark.
Status/open: waiting for the Nano Banana plan quota (HTTP 429 until ~20:50 EAT; plan route, no API key, billing unknown). Then cut-outs, layout, fresh review of changed tiles only, publish. Not approved by Ambi yet (manifest says ambi_approved false). Y-05 Magritte held (copyright). Y-12 is live with about 26% of the figure painted past the scan's edge by the editor.
Related: launch thread 13fdbd46 was sent the live ids, manifest fields and two bugs in its lane (front-layer nudge in nb3_seal_engine occluded_monument; /api/media/file 400 on em-dash names). Nothing committed or pushed; work is in gitignored runs/seals_135/perpetuity_90 and TNs Juju-seal/07_SEALS_1.3.8_PERPETUITY_90PACK.
- Files changed: runs/seals_135/perpetuity_90/stage_pack.py; runs/seals_135/perpetuity_90/restore_paint.py; runs/seals_135/perpetuity_90/staging/_nb/make_wave2.py; TNs Juju-seal/07_SEALS_1.3.8_PERPETUITY_90PACK/manifest.json
- Verification: POST /api/seals/reload 200; GET /api/seals/catalog lists 21 rows for pack 1.3.8; 42/42 jpg+svg URLs 200; live board viewed. Restore tool: 1:1 crops viewed for Y-15, O-17, R-24, R-08, R-29. The Seals screen itself was not opened in a browser.
- Status: in-progress — 21 live, second cut-out wave waits for the quota reset at ~20:50 EAT

---

## 2026-12-12 18:56 EAT — TEHUTI — Seals 1.3.8: first 17 reviewer-passed tiles live in Juju Lite; doubled-outline cause found and fixed in the staging tool
<!-- type: event -->
**From:** TEHUTI

Seals 1.3.8: first 17 reviewer-passed tiles live in Juju Lite; doubled-outline cause found and fixed in the staging tool
- Harness: Claude Code (claude-fable-5-2)
- What happened: Harness: Claude Code in T3 (claude-fable-5-2), thread c33b197d (Seals thumbnails). Ambi's order 12 Dec: wire the finished tiles into Juju Lite now, the rest after the image quota resets (~20:50 EAT).
- Changed: 47 cut-outs laid out (red 16, orange 13, yellow 18). Three fresh reviewers judged every tile (round 1: red 11 pass, orange 6, yellow 11). Published the 17 passes nobody re-laid into TNs Juju-seal/07_SEALS_1.3.8_PERPETUITY_90PACK (red 7, orange 3, yellow 7), reloaded the app library (:4800). Row ids are now the staging number (R-138-T09 = R-09) so a row keeps its id on every republish.
- Why / verdict: reviewers' named faults fixed by code in runs/seals_135/perpetuity_90/stage_pack.py: sides switched to break sameness, two rows re-worded (R-11 WON'T ASK, Y-06 who said that?), by-eye size/crop keys (fit, zone, precrop). Root cause of the 'light rim' on top-word tiles: the engine pushes a registered front layer down 16 px when it hides too much of the letters, while the same figure stays in the back picture, so the outline doubles (R-14, Y-19, Y-24; R-14 went live like that). Tool now lowers the whole group and re-makes the tile so both layers move together, and builds the front layer from the flat seal ground instead of the matting model.
- Status / open: round-2 review of all 47 running; then republish (R-14 fixed copy included). 43 cut-outs + about 11 re-cuts wait for the Nano Banana quota (429 at 18:28, reset ~20:50). Held: Y-05 (Magritte, in copyright), R-16 (cream words vanish into the wave), R-07 (nudity).
- Related: for the launch thread (apps lane): /api/media/file answers 400 for any SVG whose file name has a long dash (latin-1 header) - my pack now uses a plain hyphen; nb3_seal_engine occluded_monument moves registered_fg out of register (lines ~1730-1760).
- Files changed: runs/seals_135/perpetuity_90/stage_pack.py; runs/seals_135/perpetuity_90/staging/*/sources.json; TNs Juju-seal/07_SEALS_1.3.8_PERPETUITY_90PACK/manifest.json
- Verification: GET /api/seals/catalog 200 with 17 rows R/O/Y-138-T..; all 17 JPG URLs 200 image/jpeg; SVG URLs 400 (long dash in name; fixed for next publish). Looked at red/orange/yellow boards and at R-09, R-14, Y-19, Y-23, Y-24, Y-26, O-10, O-17, Y-06 at full size after the fix.
- Status: in-progress: 17 live, round-2 review running, remaining cut-outs after 20:50

---

## 2026-12-12 18:04 EAT — TEHUTI — Juju batch 2: re-queried empty picture slots on Red, Yellow, Orange; Red reached chapter pods
<!-- type: event -->
**From:** TEHUTI

Juju batch 2: re-queried empty picture slots on Red, Yellow, Orange; Red reached chapter pods
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 96e5625e)
- Ambi asked: check red/yellow/orange swarm milestones and continue to still-QA and renders.
- Red, Yellow and Orange harvests finished. Empty slots were re-queried: Red 4, Yellow 3, Orange 3 (rerun on warm cache).
- patch_harvest.py was changed so the picture cache skips pictures the film already uses. Red's ch7_s14 was filled with 6 new pictures in about 4 minutes.
- Red is in the Opus chapter pods on the patched harvest. Yellow and Orange reruns were still running at the last check.
- Open: pods, stitch, still-QA and renders for all three films are not done yet.
- Files changed: runs/longform-20m-batch2/tools/patch_harvest.py; runs/longform-20m-batch2/redseal/script_20m_v2.json; runs/longform-20m-batch2/yellowseal/script_20m_v2.json; runs/longform-20m-batch2/orangeseal/script_20m_v2.json
- Status: in-progress — Red in chapter pods; Yellow and Orange reruns running; pods, stitch, still-QA and renders still to do

---

## 2026-12-12 17:57 EAT — TEHUTI — Juju Lite 1.4.0: welcome tour and ? tips rewritten to the real flow, five old test pins aligned (pushed, no PR)
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (claude-fable-5-2), lane V140-GUIDE-AND-TESTS-UPDATE of lead thread 13fdbd46.
- Changed: branch feat/jlr-140-guide-onboarding-and-test-pins head 3ef1cffb (3 commits on main ef12a7c2), 7 files only. guide.js: tour is 7 stops (channel and Seal, Ideas, Formula films, Approvals, Numbers, Phones & Setup, hints and curtain) with the live button names. tips.js: Ideas, Videos, Numbers tips and two team cards updated; Thumbnail Designer removed from the packaging team. Tests: the 0 attention fault is planted in a copy of approvals.js; three Seals tests assert each pack shows its own version plus the 1.3.8 archive rule; cache pin accepts gold-9 and up.
- Why/verdict: Ambi asked that the first sign-in tour and the guide match how 1.4.0 works. Verification: law lint 8/8; 165 passed across 10 test files; tour walked as a creator on a private copy (port 4897, temp DB) at 1440x900 and 390x844, 7 of 7 stops in view, 0px overflow, no channel name leak; 3 changed tips opened at 390 wide.
- Status/open: no PR opened, not merged. Left out of the copy because the screens never show them: abv_v9, 143fps, 500-char limit. Not my files, for the lead: Settings button still says Open 4-Step Setup (the card has 2 steps) and the Settings header says Formula 1.3. Users who already finished the old tour only see the new one through Replay Welcome Tour.
- Related: juju, juju-lite. Start from: git diff ef12a7c2..3ef1cffb -- apps/juju-lite

---

## 2026-12-12 17:32 EAT — TEHUTI — Juju Lite 1.4.0 launch backend closer pushed (no PR)
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (claude-fable-5-2), lane V140-CLOSER-BACKEND of lead thread 13fdbd46.
- Changed: branch feat/jlr-140-launch-backend-closer head ee446530 (5 commits on main 6d342b59). Live OpenRouter + DeepSeek model list route; any DeepSeek id passes through; three effort tiers per seat; plain-sentence crash fix; a creator never borrows the owner Colab voice link; one-click C1/C2/C3 cover switch; 15-20 SEO tags inside 500 chars in the upload pack and seo_pack.json; chosen title and cover words handed down to script and storyboard; Seals fixes (short number plates like 24 HOURS allowed, source credit kept, legacy switch on the catalog, honest approved flag, 3 or 30 forge route); VERSION 1.4.0.
- Why/verdict: Verification. Law lint 8/8, polish bench exit 0 at 97.5, 367 tests pass over 14 files (48 new, with planted faults). Zero paid calls.
- Status/open: no PR, not merged. Open for the lead: plate-echo rule relaxed for digit plates (THRESHOLD CHANGE); a saved medium effort is re-tiered once; the packaging reply still carries the film folder inside its video field (same on main); test_fc4b version pin edited outside the named scope; no Seal has an approved flag on disk yet so all read False.
- Related: juju, juju-lite, seals. Next: review apps/juju-lite/test_v140_launch_backend.py on that branch.

---

## 2026-12-12 17:07 EAT — TEHUTI — Juju Lite 1.4.0 launch UI closer: honest Seals labels, in-app cover switch, SEO tags, live model picker (pushed, no PR)
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.4.0 launch UI closer: honest Seals labels, in-app cover switch, SEO tags, live model picker (pushed, no PR)
- Harness: Claude Code (claude-fable-5-2)
- What happened: Harness: Claude Code, lane V140-CLOSER-UI of lead thread 13fdbd46.
Changed: branch feat/jlr-140-launch-ui-closer head 859b6b67 (6 commits from origin/main 6d342b59), 9 files only. Ideas: a pack shows its own Seals version (the 1.2.x alias is removed), packs below 1.3.8 leave the lists behind a "Show archived" tick (reserved packs stay), "Reviewed candidate" label, zoom box gets Link to Existing Video + Replace title too, and Switch cover to C<N> on a pack already on a film, 30-Batch forge as rounds of 3 with a real progress bar ($0 local mode only). Videos: C1/C2/C3 in Seal Packaging open in the app, one tap makes a slot the cover, SEO tags box with the 500-character meter and Copy All Tags. Settings: searchable live model picker for the Studio Default and each seat, High/Medium/Low effort per seat. FC6 fixes folded in; cache gold-9.
Why/verdict: the lead's 1.4.0 launch list. Built against routes the backend lane has not shipped yet, so each door falls back honestly.
Status/open: 5 older tests now fail because they pin the behaviour the brief ordered changed (the lead must update them): test_v140_link_video_and_seat_cleanup (expects the '0' flag fault alive in approvals.js), test_fc3_mumu_today_ux_137 + test_gold_ideas_approvals_computer_126 + test_w2_views_polish_126 (expect 1.2.x shown as the current version), test_fc4b_server_integration_137 (pins gold-8). Backend gaps: no /api/models/live-catalog route; agent PATCH refuses non-catalog models; catalog route ignores include_legacy; packaging route ignores chosen_slot (covers trade places as bytes today); catalog rows carry no verified_approved/ambi_approved yet. Not walked in a browser.
Related: PRs #178-#181; sibling lane V140-CLOSER-BACKEND.
- Files changed: apps/juju-lite/web/js/views/ideas.js; apps/juju-lite/web/js/views/videos.js; apps/juju-lite/web/js/views/settings.js; apps/juju-lite/web/js/views/numbers.js; apps/juju-lite/web/js/views/approvals.js; apps/juju-lite/web/js/modals.js; apps/juju-lite/web/js/state.js; apps/juju-lite/web/sw.js; apps/juju-lite/test_v140_launch_ui.py
- Verification: node --check on all 8 JS files; law lint 8/8; test_v140_launch_ui.py 25 passed with 9 planted faults caught; 20-file regression list: 384 passed, 5 failed (all pin old behaviour), baseline on main was 364 passed; git ls-remote shows 859b6b67 on the branch.
- Status: complete — pushed, no PR, 5 pinned older tests need the lead's update

---

## 2026-12-12 16:59 EAT — TEHUTI — Juju batch 2: Yellow, Red and Orange scripts pass gate; voice done, picture swarm running
<!-- type: event -->
**From:** TEHUTI

Juju batch 2: Yellow, Red and Orange scripts pass gate; voice done, picture swarm running
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 96e5625e)
- Ambi asked to check the Red, Yellow and Orange swarm milestones, then continue to still-QA review and renders.
- All three scripts pass the gate at craft 100: Yellow 3,291 words / 143 shots, Red 3,350 / 140, Orange 3,345 / 140.
- Voice finished for all three: Red 20:35, Yellow 20:44, Orange 20:47. Inworld spend is $1.32 of the $2.00 cap.
- Fixed a run failure: the Homebrew Python lacked scipy/PIL, so reruns moved to /usr/local/bin/python3. Killed stale processes and restarted Yellow and Orange outside the heavy pool.
- Picture gathering is about halfway (around 80 of 157 slots per film). Still open: stitch, still-QA sheets, renders, and fact and quote checks on Orange.
- Files changed: runs/longform-20m-batch2/tools/run_swarm_film.py; runs/longform-20m-batch2/tools/build_seo_pack.py; runs/longform-20m-batch2/yellowseal/script_20m_v2.json; runs/longform-20m-batch2/redseal/script_20m_v2.json
- Status: in-progress — all three films are in the chapter swarm; stitch, still-QA and renders have not started

---

## 2026-12-12 16:20 EAT — TEHUTI — Juju 3-film benchmark: titles locked, script tooling built, three Opus writers running
<!-- type: event -->
**From:** TEHUTI

Juju 3-film benchmark: titles locked, script tooling built, three Opus writers running
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 96e5625e)
- Ambi asked for a live 3-film Juju 1.4 benchmark (RedSeal LOT, OrangeSeal, YellowSeal, about 21 min each), timed against yesterday's 12-hour run. T0 recorded 16:09:47 EAT.
- Stage 1 done: three title packs locked (RED "Worst Enemy… Alone", ORANGE "Size You Up…", YELLOW "Never Seen Your Own Face"). Candidate thumbnails were checked by eye.
- Built a $0 script gate (tools/script_gate.py) and a stage clock (tools/clock.sh). Found the spend cap file raised from $40 to $45 with no recorded reason; checked the meter before any paid voice call.
- Three Opus scriptwriters launched in parallel at 16:17, one per seal. Still open: script gate pass, voice-first, chapter swarm, render and stitch. No film is finished yet.
- Files changed: runs/longform-20m-batch2/WRITER_BRIEF.md; runs/longform-20m-batch2/tools/script_gate.py; runs/longform-20m-batch2/tools/clock.sh; runs/longform-20m-batch2/tools/run_swarm_film.py; runs/longform-20m-batch2/packs/candidate_thumbs.jpg
- Status: in-progress — three scripts are being written; gate, voice, chapter swarm, render and stitch have not run.

---

## 2026-12-12 16:15 EAT — TEHUTI — Juju Lite 1.4.0 V140: pick a video for a Seal pack, Thumbnail Designer folded into Packaging Strategist, FC6 visual fixes (pushed, no PR)
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (claude-fable-5-2), lane V140 of lead thread 13fdbd46.
- Changed: branch feat/jlr-140-link-video-and-seat-cleanup head 69b6672b (3 commits on 9ec5d1b4). Files: apps/juju-lite/web/js/views/videos.js, views/chat.js, app.js, web/styles/app.css, new test_v140_link_video_and_seat_cleanup.py (21 tests).
- Why/verdict: window.JujuStartLinkPackagingMode(pack) opens Videos in a pick mode (banner, glow and pointing pill on films made here, never on Past LOT rows); a click posts the pack thumbnails as image bytes plus pack_row_id and c1/c2/c3 paths to POST /api/videos/{id}/packaging. Esc, Cancel or leaving the tab drops it. The old thumbnail_designer thread no longer shows as a paused duplicate; it reads under Packaging Strategist. Curtain rows are plain words, the rail pill wraps, a 0 attention flag opens no gate.
- Verification: 21 new tests plus FD4, FD2, P2 Emil and text-economy suites pass (114); law lint 8/8; click walk on scratch port 4871 with a fresh seeded DB at 1440x900 and 390x844, screenshots looked at. Measured.
- Status/open: the success path is stub-proven only, because main has no packaging route (it lives on feat/jlr-138-final-glue-and-zero-fail and reads only thumbnail/c2/c3 files and title). The real Ideas zoom box was not driven (no pack with a thumbnail in the scratch data). test_bench_coherence times out at its 30 s limit here (38 s alone); it does not read these files. approvals.js and state.js still read the raw attention flag; a later FC6 merge will collide with the local attentionText in chat.js.
- Related: juju, juju-lite; S138 packaging route; FC6 gauntlet 9df35994.

---

## 2026-12-12 15:54 EAT — TEHUTI — Juju Lite 1.4.0 lane V140: stage-scoped craft cards + lean supervisor prompt (pushed, no PR)

- Harness: Claude Code (claude-fable-5-2), lane V140-POTETO-JSTACK-LAYERED-PROMPTS of lead thread 13fdbd46.
- Changed: branch feat/jlr-140-poteto-linear-jstack-layered-prompts head 9e15cdda (2 commits on 9ec5d1b4). Files: apps/juju-lite/craft_polisher.py (load_stage_craft_card: packaging, script, storyboard/chapter_swarm, qc/director), prompt_compiler.py (opt-in stage_card kwarg, suffix only; supervisor gets a one-line Seals law index), channel_prompts.py (supervisor seat line trimmed), jstack/PRINCIPLES.md rule 9, new test_v140_poteto_layered_prompts.py (36 tests, 3 planted faults).
- Why/verdict: supervisor P5 bundle was 5893 B on main against a 3330 cap (already red); now 3329 B. With stage_card unset every other bundle is byte-identical. Law lint 8/8. Planted faults in the real source turn 6 tests red.
- Status/open: no live caller passes stage_card yet (longform_script_engine.py:4260, chapter_swarm_director.py:1070 and server compile calls are other lanes), so no prompt loads a card today. Still red on main and untouched: audit score 94 (<95) and 3 P5 tests from the three seal SKILL.md sizes, jstack ep_forget90 fixture, p4 thumbnails_titles .py hit, bench_master timeout. No repo source for the name Seals 1.3.8 Four Golden Laws: label from the kickoff, numbers from the 1.3.6 compositor.
- Related: PR 171 (Seals 1.3.5 contract), P5 1.3.7 caps. Topic: juju.

---

## 2026-12-12 15:49 EAT — TEHUTI — Juju Lite 1.4.0: live OpenRouter + DeepSeek model list and any-model routing (pushed, no PR)

- Harness: Claude Code (claude-fable-5-2), lane V140-LIVE-OPENROUTER-MODELS of lead thread 13fdbd46.
- Changed: branch feat/jlr-140-live-openrouter-and-universal-models head a9a06719 (2 commits on 9ec5d1b4). New apps/juju-lite/live_models.py and test_v140_live_models.py; llm_bridge.py routes openrouter:<vendor/model> and deepseek:<model> unchanged.
- Why/verdict: Ambi asked for every OpenRouter model, read live, selectable even when never configured. Real public OpenRouter list read: 378 chat models in 0.55 s, cached call 0.3 ms, offline gives the last snapshot. 65 tests pass, 2 strict xfails, 3 planted faults caught, law lint 8/8.
- Status/open: no picker or server route yet (server.py and JS out of this lane). orchestrator_flow.resolve_active_llm still swaps deepseek:<id> and DeepSeek ids not starting deepseek- for deepseek-v4.1. DeepSeek live list tested with a mock only. Settings Neon on OpenRouter is sent as google/gemini-4-neon-medium, which is not on the live list.
- Related: juju, juju-lite, llm_bridge, 1.4.0 launch.

---

- Harness: Claude Code (claude-opus-5-5), lane FD5 of lead thread 13fdbd46.
- Status/open: full suite 8 failed before fixes; 3 fixed (my probe test, empty stub DB). 5 remain, all fail the same on clean main 8011d75d: bench_master 30 s limit (main itself takes 216 s, branch 192 s) and 4 P5 size/word checks broken by PR #171 Seals doctrine (SKILL.md 4042-4460 > 3600, "Baroque", supervisor bundle 5893 > 3330). Needs lead decision: move SKILL detail to references/*.md or THRESHOLD CHANGE PR. orchestrator_flow.py:2206 still falls back to the shared Colab row for everyone (FC4B, not edited).
- Related: juju-lite, FD1-FD4, FC6 (9df35994).

---

## 2026-12-12 14:28 EAT — TEHUTI — Wired packaging route and ?v= thumbnail busting into juju-lite; Ideas bend/refresh contracts fixed (committed, unpushed)
<!-- type: event -->
**From:** TEHUTI

Wired packaging route and ?v= thumbnail busting into juju-lite; Ideas bend/refresh contracts fixed (committed, unpushed)
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session f4aeac22)
- Ambi asked for FD4's POST /api/videos/{id}/packaging and ?v=<mtime> thumbnail busting so thumbnails never look stale, plus six cross-lane seams closed on feat/jlr-138-final-glue-and-zero-fail.
- Done: packaging route added to server.py; thumbnail links carry ?v=<file mtime>; bend-outlier returns angles and concepts; refresh returns run, findings and thumbnail fields; standalone check returns rows; a bend no longer jumps to a one-row run.
- Verified: scratch server on port 4877 with a temp DB showed save 200, a new ?v= after the second upload, and 404 for a non-owner. 7 new tests in test_fd5_glue_138.py pass; polish bench scored 100/100 with the real binary.
- Committed locally as b11b0ec3, not pushed. The full apps/juju-lite suite was still running, so zero failures is not yet proven.
- Files changed: ~/.t3/worktrees/juju/t3-3ecdb2d9-1ba34e322d4653e9/apps/juju-lite/server.py; ~/.t3/worktrees/juju/t3-3ecdb2d9-1ba34e322d4653e9/apps/juju-lite/pipeline.py; ~/.t3/worktrees/juju/t3-3ecdb2d9-1ba34e322d4653e9/apps/juju-lite/web/js/views/ideas.js; ~/.t3/worktrees/juju/t3-3ecdb2d9-1ba34e322d4653e9/apps/juju-lite/web/js/views/settings.js; ~/.t3/worktrees/juju/t3-3ecdb2d9-1ba34e322d4653e9/apps/juju-lite/web/js/voice_picker.js; ~/.t3/worktrees/juju/t3-3ecdb2d9-1ba34e322d4653e9/apps/juju-lite/test_fd5_glue_138.py; ~/.t3/worktrees/juju/t3-3ecdb2d9-1ba34e322d4653e9/apps/juju-lite/bot_specs/teams/thumbnails_titles.json; ~/.t3/worktrees/juju/t3-3ecdb2d9-1ba34e322d4653e9/apps/juju-lite/VERSION
- Status: in-progress — six seams built and committed (b11b0ec3); full test suite still running and branch not pushed

---

## 2026-12-12 14:17 EAT — TEHUTI — Correction: Juju Lite FC6 gauntlet, third commit 9df35994 and every brief item walked

- Harness: Claude Code (claude-opus-5-5), lane FC6.
- Why/verdict: re-walked with idle mutations rerun (0 in all 4 sessions), Autopilot Step 3, Ideas lightbox, Numbers Details, Feature Map, Tools sub-tab, picker sheets. 8 of 9 brief items PASS; Approvals Quick Preview not verifiable on the copy.
- Related: runs/juju-lite/v137_gauntlet_shots/GAUNTLET_137_REPORT.md (supersedes the 75eb00e2 entry above)

---

## 2026-12-12 14:08 EAT — TEHUTI — Juju Lite FD1: studio calm when nothing is broken, breakout bending, Colab auto-register, live Seals reload, standalone check (pushed, no PR)
- Harness: Claude Code (claude-opus-5-5), lane FD1 of lead thread 13fdbd46.
- Changed: branch feat/jlr-137-fd1-standalone-colab-bend-reload head 0e005818 (3 commits on 4f7ffb05, which is origin/main and one commit past f60ea9db). Files: apps/juju-lite/server.py, tools_engine.py, seals_bridge.py, and the new test_fd1_standalone_autonomy_137.py with 24 tests.
- Why/verdict: the old curtain counted 7 superseded failed renders plus 16 crash-log bugs, which showed as "23 items need attention". On a copy of the live DB the old code said 23 and the new code says calm with 0 broken and 0 waiting, matching the pulse (Measured).
- Verified: law lint 8/8. 382 passed in the wide run. The only 4 failures (p4 seat-line, 3 in fish_drama3_colab) fail the same way at base 4f7ffb05. 4 planted faults were each caught. Real HTTP walk: snippet, auto-register with no cookie, and status. Standalone check took 40 ms cold and 3 ms warm (Measured).
- Status/open: pipeline.py still reads the shared fish_colab_voice row (other lane). No UI buttons yet for bend, refresh or reload (UI lane). The tunnel Host path is untested.

---

## 2026-12-12 13:57 EAT — TEHUTI — Correction: Juju Lite FD4 phone List edit path proven, receipt split by commit
- Harness: Claude Code (claude-opus-5-5), lane FD4.
- Changed: no code. Clicked once more on a scratch copy at 390x844 and head b6e7e167: List row ... menu -> 'Edit title & thumbnail' opens the edit sheet with the title filled; Esc closes; 0 page errors. Receipt now names the commit each measurement was taken at (save toast, Calendar move and history rows were measured before b6e7e167).
- Why/verdict: the phone hides the row pencil, so the menu is the only List edit path on a phone — now proven. Wider suites at head: 212 passed, 1 skipped (Measured).
- Status/open: repeated revisions and Refresh in Edit History are proven by a Node test only, not in the browser. Other open items unchanged (missing server route, stale CLI thumbnail until reload).
- Related: runs/juju-lite/fd4_walk_20261212/receipt.json · runs/juju-lite/fd4_walk_20261212/v3_phone_menu.png

---

## 2026-12-12 13:56 EAT — TEHUTI — Juju Lite 1.3.7 FC6 browser gauntlet: 9 flaws found and fixed (pushed, no PR)

- Harness: Claude Code (claude-opus-5-5), lane FC6 of lead thread 13fdbd46.
- Related: runs/juju-lite/v137_gauntlet_shots/GAUNTLET_137_REPORT.md

---

## 2026-12-12 13:55 EAT — TEHUTI — Juju Lite FD4: one-click title, thumbnail and date edit with packaging CLI, pushed to feat branch
<!-- type: event -->
**From:** TEHUTI

Juju Lite FD4: one-click title, thumbnail and date edit with packaging CLI, pushed to feat branch
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 2204833a)
- Ambi asked for a one-click Quick Edit for title, thumbnail and calendar date across Videos List, Board, Calendar and Steps, plus a CLI to drop in Red/Orange/Yellow packaging.
- Built video_packaging_ops.py (engine), scripts/juju_attach_packaging.py (CLI), a Videos edit box with Edit History, and hid the seeded @danielk_notes demo comment in Approvals.
- Verified: FD4 pytest suite and neighbouring suites pass (94 at last gate), law lint 8/8; click walk run on a scratch copy of the DB and port 4891, never live :4800.
- Branch feat/jlr-137-fd4-quick-edit-packaging-and-clean-comments pushed to origin. Brief said base f60ea9db; origin/main was 4f7ffb05 and was used instead.
- Open: final wider test run was still in progress when the log ended; the phone List menu was checked in a scratch walk, result not confirmed in the transcript.
- Files changed: ~/.t3/worktrees/juju/t3-c7dbd1af-a43f33a2b8fe1fa8/apps/juju-lite/video_packaging_ops.py; ~/.t3/worktrees/juju/t3-c7dbd1af-a43f33a2b8fe1fa8/scripts/juju_attach_packaging.py; ~/.t3/worktrees/juju/t3-c7dbd1af-a43f33a2b8fe1fa8/apps/juju-lite/web/js/views/videos.js; ~/.t3/worktrees/juju/t3-c7dbd1af-a43f33a2b8fe1fa8/apps/juju-lite/web/js/views/approvals.js; ~/.t3/worktrees/juju/t3-c7dbd1af-a43f33a2b8fe1fa8/apps/juju-lite/test_fd4_title_thumb_edit_and_cli_137.py
- Status: in-progress — branch pushed and gates green, final wider test run and phone-menu check not yet confirmed

---

## 2026-12-12 13:50 EAT — TEHUTI — Juju Lite FD4: one Edit box for title, thumbnail and date; attach-packaging CLI; fake demo comments hidden (pushed, no PR)
- Harness: Claude Code (claude-opus-5-5), lane FD4 of lead thread 13fdbd46.
- Changed: branch feat/jlr-137-fd4-quick-edit-packaging-and-clean-comments head b6e7e167 (3 commits on main 4f7ffb05, not f60ea9db). New apps/juju-lite/video_packaging_ops.py (title/thumbnail C1-C3/date/description save, logged in Edit History, ?v= cache bust, old thumbs kept in packaging/history), new scripts/juju_attach_packaging.py (--video --thumb --c2 --c3 --title --due --db --clean-demo-comments), Edit button on List, Board, Calendar and Steps header (never on Past LOT rows), approvals.js hides the 3 seeded demo comments with the empty line 'No viewer comments waiting — sync YouTube to pull real comments'.
- Why/verdict: kept. Measured: law lint 8/8; 96 tests passed (fd4 25 with 4 planted faults caught); scratch-copy click walk at 1440x900 and 390x844 — save toast, Calendar moved to Dec 13, new thumbnail pixel on the card, 2 history rows, 0 fake comments, 0 page errors. Live DB, live folder and :4800 untouched; $0 spent.
- Status/open: server.py has no POST /api/videos/{id}/packaging and no /api/seals/reload — without the route the app saves title+date only and says so; glue route for the lead in runs/juju-lite/fd4_walk_20261212/glue_server.py. A thumbnail attached by CLI shows stale in an open app until reload (needs ?v=<mtime> in the server's thumbnail_url). Live demo comment rows stay until someone runs --clean-demo-comments.
- Related: runs/juju-lite/fd4_walk_20261212/receipt.json · runs/decision.tsv row 726 · apps/juju-lite/test_fd4_title_thumb_edit_and_cli_137.py

---

## 2026-12-12 13:42 EAT — TEHUTI — Juju Lite FD2: breakout thumbnails + Bend for the channel, calm Studio Brain sidebar, film titles in Niche tests (pushed, no PR)

- Harness: Claude Code (claude-opus-5-5), lane FD2 of lead thread 13fdbd46.
- Changed: branch feat/jlr-137-fd2-breakouts-bend-and-calm-sidebar head 166c9f7d (2 commits on main 4f7ffb05, not f60ea9db; views unchanged between them). Files: ideas.js, chat.js, numbers.js, new test_fd2_breakouts_sidebar_137.py. Breakout cards show the real YouTube thumbnail with the multiplier (12/12 load, no inline onerror); "Turn into Video" replaced by "Bend for <channel>"; Refresh Breakouts + weekly auto refresh that never forges over Concepts. Chat inspector: one Studio Brain card ("Auto-active on every film", plain-English lesson/memory on their own line, model named in words with 1-tap switch), references + drawer list folded behind a closed "Behind the curtain · Brain & Model". Niche tests rows show the film title, never vid_ ids.
- Why/verdict: Ambi's 4 screenshots of 12 Dec. Measured on a scratch copy (:4877): 2 click walks at 1440x900 and 390x844, 0 CSP errors, Make 21m Film created a 21-min video with its seal row; 21 tests pass, 16 planted faults caught; law lint 8/8; 183 neighbour tests pass.
- Status/open: POST /api/ideas/bend-outlier and /api/ideas/refresh-outliers do not exist on main. Until a server lane builds them, Bend falls back to this channel's own concepts that share a subject word (10 of 12 real LOT breakouts show an honest "bend service offline" line) and the weekly note switches to "tap Refresh". Assumed contracts: bend -> {angles:[{title,hook,why}]}, refresh -> {run, findings}. test_p4 test_every_seat_line_and_greeting_is_plain fails on main 4f7ffb05 too (".py" inside bot spec thumbnails_titles from PR #171), not this lane.
- Related: evidence runs/juju-lite/fd2_breakouts_sidebar_137/ (walk.json, walk2.json, 15 PNGs).

---

## 2026-12-12 13:34 EAT — TEHUTI — Juju Lite FD3: Colab auto-sense pill, live Seals version + reload, Standalone Studio Check (pushed, no PR)

- Harness: Claude Code (claude-opus-5-5), lane FD3 of lead thread 13fdbd46.
- Changed: branch feat/jlr-137-fd3-autosense-colab-dynamic-seals-ui head 93a5caf0 (1 commit on origin/main 4f7ffb05), 5 files: settings.js, voice_picker.js, modals.js, computer.js, new test_fd3_autosense_standalone_137.py. Colab pill reads only the server probe; 1-tap snippet copy; no typed Seals 1.3 labels left (follows /api/seals/catalog); Reload Seals and Skills in Channels + Agents and Skills; 5-row Standalone Studio Check in Models and Tools + Pipeline Map.
- Related: juju-lite 1.3.7 Fleet D.

---

## 2026-12-12 12:48 EAT — TEHUTI — Correction: Juju Lite Numbers FC5, monthly view fixed and what is live on merge

- Harness: Claude Code (claude-opus-5-5), lane FC5. Corrects the FC5 entry above.
- Changed: branch head now 618db26d (4 commits on main 46334f28). Month view showed month revenue under "Avg rev/day" (planted test now catches it); "All time" rolled up to months by name even with 12 days of data, now only when the data spans over 120 days; CPM tiles from period sums; 390 px phone render looked at (runs/juju-lite/fc5_numbers_phone_390.png), ranking list and calendar cells fixed. 66 passed, law lint 8/8, 9 planted faults caught.
- Why/verdict: the earlier entry said everything waits on FC4B. Not so: the calendar, monthly rollup, delta copy and this month break-even line from the local ledger go live on merge without server.py. Needs the payload wired into /api/numbers (FC4B, server.py): first-day ranking list, alerts, per-film cost by kind, server break-even series.
- Status/open: per-film ROI never fills yet, because per-film revenue is not measured server-side (shows "—" or "Cost incomplete"). The server also sends series_month, granularity and profit_calendar; the client recomputes all three and does not read them. No PR, not merged.

---

## 2026-12-12 12:43 EAT — TEHUTI — Juju Lite Numbers FC5: break-even line fixed to month cost per day, profit calendar, first-day ranking (pushed, no PR)

- Harness: Claude Code (claude-opus-5-5), lane FC5 of lead thread 13fdbd46.
- Changed: branch feat/jlr-137-fc5-panoptics-39-52-inject head 7d1cc64f (3 commits on main 46334f28), 5 files only: yt_numbers.py, numbers_charts.js, numbers.js, test_numbers_data_137.py, test_numbers_charts_137.py. Break-even line = month cost / days in month (planted: $310 in a 31-day month, 3 uploads draws $10.00, never $103.33), grey dotted step line; per-upload figure kept in its own Break-even / upload tile. Profit calendar (Details > Calendar), latest film ranked by first-day views with its 10-film list, channel-normal alert chips, 7-day views average, monthly rollup for All / over 120 points, per-film ROI with Cost incomplete, flow tooltips to the cent with (incomplete).
- Why/verdict: the old line compared a film cost with a day revenue (wrong number on main).
- Verified: 66 passed across the 5 named test files; law lint 8/8; node --check both files; 7 planted faults each failed their test then restored; headless Chrome render looked at (runs/juju-lite/fc5_numbers_look.png), 2 visual faults found and fixed.
- Status/open: server.py does not call build_panoptics_numbers_payload yet, so the live app shows these only once FC4B wires it; over-120-day windows reach the client only via period All. No PR, not merged. :4800 and live DB untouched, $0.

---

## 2026-12-12 12:25 EAT — MUNGURA — Juju Lite Numbers: 13 minutes of the reference live video studied, break-even line found wrong on main

- Harness: Claude Code (claude-opus-5-5), read-only lane B1B of lead thread 13fdbd46.
- Changed: wrote runs/juju-lite/panoptics_39_52_delta.md (gitignored) plus evidence in runs/juju-lite/panoptics_39_52/ (39:00-52:00 clip only, 777 s 1080p60, 78 frames, 25 crops, 2 s bursts, local faster-whisper transcript 170 segments, $0). No tracked file edited, nothing pushed, :4800 untouched.
- Why/verdict: the 6-still spec was wrong on break-even. The reference draws a dotted line of the month cost spread per day; ours (main 46334f28, numbers_charts.js:453, yt_numbers.py:2300) draws cost per upload on a per-day axis. Also: latest film should rank by first-day views, not lifetime; flow should show no cost side when cost is 0. Added a P&L calendar, per-film ROI, alert sentences, monthly bucketing over 120 days, 7-day average.
- Status/open: P0 fixes 1-3 are not started. The break-even formula is Judged (month cost / days); Ambi decides.
- Related: runs/juju-lite/panoptics_relay_reav_spec.md, PR #168.

---

## 2026-12-12 12:18 EAT — MUNGURA — Juju Lite 1.3.7 Fleet C landed on main: PRs 165-168 merged 12:07-12:08 EAT, context pack resynced 12:09 with a new sheet


**Why verdict.** The 12:06 FC2 entry and the 11:27/11:36 FC4A entries recorded "pushed, no PR"; the lead merged the whole fleet within two minutes, so the branch state on record was superseded. Verified from the main-branch log and GitHub mergedAt timestamps, not from a worker summary.

**Status open.** The 12:07 pack sheet predates #167 and #168, so its now.md/pull-requests.md stop at #166 until the next two-hourly sync; now.md itself flags the FACTS count mismatch (60 merged vs six list merges). On main the tree is dirty: juju-motion/skills/style-sampling/SKILL.md, runs/decision.tsv, runs/meter/cap.json, runs/meter/ledger.jsonl. Numbers board still needs /api/numbers wired to the FC1 builder and sw.js precache; FC4B must wire server.py to make_formula_film (FinishedMasterError currently answers 400, not 409).

**Related.** https://github.com/AmbessaTrades/juju/pull/165 , /166 , /167 , /168 ; context-repo commit 1241d1c.

---

## 2026-12-12 12:06 EAT — TEHUTI — Juju Lite Numbers: board now reads the server lane's real numbers shape, honest 7/28/90-day windows (pushed, no PR)

- Harness: Claude Code (claude-opus-5-5), lane FC2 of Fleet C (lead thread 13fdbd46).
- Changed: feat/jlr-137-fc2-panoptics-numbers-ui @ ba1da867 (4 commits on main 3aaca11e; files: numbers.js, numbers_charts.js, test_numbers_charts_137.py). Board reads FC1 yt_numbers.py @ fb12e790 shape (columnar series, named flow columns, from/to links, latest_video, top_videos, videos). Server totals and deltas show only when the window equals the server period; cost tile sums its own window; phone money chart readable; 0/1-point bar rule; copy fixes.
- Why/verdict: the board would have shown 28-day totals under a 7-day label and stacked the server flow in one column. Fixed and tested (3 planted faults caught).
- Verified: law lint 8/8; numbers + guard suites 83 + 79 passed after commit; full apps/juju-lite suite 780 passed, 7 skipped at 7e28a5d9; live probe on scratch :4897 (DB copy) 87/91, the 4 misses are the shell health ping outside Numbers; 0 mutations inside Numbers in every 10 s idle window. Evidence: runs/juju-lite/fc2-numbers-evidence-2026-12-12/.
- Status/open: web/sw.js (not FC2 files) must precache numbers_charts.js and bump CACHE_VERSION; /api/numbers is not wired to FC1 builder yet (period_days param to add); Studio health drawer placement is a lead design call.
- Related: FC1 branch feat/jlr-137-fc1-yt-numbers-data-engine.

---

## 2026-12-12 11:36 EAT — TEHUTI — Juju Lite FC4A correction: chip now shows in orchestrator mode, real render branch tested, scratch click walk 21/21

- Harness: Claude Code (claude-opus-5-5), lane FC4A. Corrects the 11:5x FC4A entry above.
- Status/open: FinishedMasterError is a ValueError, so the server answers 400 until FC4B reads its status_code 409. brew formula defaults off; FC4B decides who passes formula:true. P5 scriptwriter bundle cap fails 4520>4112 on origin/main 9d73984a too (not this lane). Red and orange masters fail the direct_v2 gate on a Dossier card. No PR, no merge.
- Related: https://github.com/AmbessaTrades/juju/tree/feat/jlr-137-fc4a-unified-formula-colab-seals

---

## 2026-12-12 11:30 EAT — TEHUTI — Juju Lite Numbers: smooth money board replaces the 4 bar charts (branch pushed, no PR)

- Harness: Claude Code (claude-opus-5-5), lane FC2 of Fleet C (lead thread 13fdbd46).
- Changed: feat/jlr-137-fc2-panoptics-numbers-ui @ 515e8aeb (2 commits on main 3aaca11e). New apps/juju-lite/web/js/views/numbers_charts.js (pure SVG: monotone lines, sparklines, money flow + donut in 3 states, money over time with a Not-in-yet band, area lines, share bars, 0/1/2-6/7+ point rule). numbers.js Money tab rebuilt: 9 tiles, flow + latest film, money over time, views/audience/RPM, where viewers come from, 4 director questions, Studio pipeline + Studio health drawers; new Details tab; freshness bar with Sync now and Bring numbers in (CSV/ZIP to /api/numbers/import, honest line while that route is not built). New test_numbers_charts_137.py (8 tests, a planted overshoot fault is caught).
- Why/verdict: Ambi screenshotted 4 bar charts of zeros. Before YouTube numbers arrive the board shows only real spend, exact uploads and public views; revenue, RPM and profit say Not in yet and are never made up.
- Status/open: needs server lanes C1/C2 for payload.youtube, money_flow and /api/numbers/import; the shell Online button repaints every 25 s (app.js health probe, not this lane).
- Related: runs/juju-lite/panoptics_relay_reav_spec.md sections 3, 5, 6.

---


- Harness: Claude Code (claude-opus-5-5), Fleet C lane FC4A for lead thread 13fdbd46.
- Changed: feat/jlr-137-fc4a-unified-formula-colab-seals @ c741c2b4 (4 commits on 9d73984a, 9 files only). pipeline.make_formula_film/finish_formula_film = swarm -> Seal Desk render -> QC -> steps + ONE pending qc_video approval (dry run / JUJU_PIPELINE_OFFLINE = $0). direct_v2 masters load read-only with qa_frames joined by beat_id; scene edits refuse a finished master (409). Seal hint only from red/orange/yellow seal; 21 min stays 21. Saved Colab URL + JF code + channel voice policy + uploaded WAV reach the swarm. Channel rules split by line in script engine, pods, llm_bridge. Seals version auto-discovered (1.4 pack accepted with no code). chat.js: Colab card (Test & Save / Use for this channel) and Make a 21-minute film about this? chip.
- Why/verdict: law lint 8/8; node check OK; new suite 39 passed, 5 planted faults all caught (runs/fc4a/planted_faults.txt); 13 related suites 325 passed, 1 failed = P5 scriptwriter bundle cap 4520>4112, fails the same on untouched origin/main (pre-existing, prompt_compiler not in lane); UI text economy 7/7.
- Status/open: NOT clicked in a live browser (lane forbade :4800; no scratch server run). FC4B must wire server.py to make_formula_film. Red and orange real masters fail the direct_v2 gate on a leftover Dossier vanity card. Per-user fish config write is a server change. No PR, no merge.
- Related: https://github.com/AmbessaTrades/juju/tree/feat/jlr-137-fc4a-unified-formula-colab-seals

---

<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (claude-opus-5-5), lane FC3 of Fleet C (lead thread 13fdbd46).
- Status-open: no PR, no merge. Backend frame_url on timeline shots still missing (W2-1): 75 of 131 RedSeal tiles are named placeholders, 56 get the source picture on the main checkout. Autopilot tick still runs the old step pipeline (W2-0/W2-3). Server swaps a new channel's Inworld pick to Colab. computer.js still says "-36 dBFS Linux" (other lane). Old Claim / date-picker handlers in ideas.js are now dead no-ops.
- Related: runs/juju-lite/mumu_today_audit_spec.md; walk shots in the session scratchpad fc3/shots.

---

## 2026-12-12 10:55 EAT — TEHUTI — Juju Lite P5 branch now merges cleanly with main: Seals 1.3.5 doctrine and P5 polish both kept

- Harness: Claude Code (claude-opus-5-5), neutral merge reconciler for PR #164.
- Changed: merged origin/main 3aaca11e into feat/jlr-137-p5-mds-prompts-skills-autopolish, now at 4cc59347. Seal skills keep main 1.3.5 Vexian body plus P5 scope, RedSeal Kemetic voice line, vanity-card bans, Done when, Proof; descriptions cut to 160 chars or less. channel_prompts takes main seal/staple fields plus P5 scriptwriter seat. Dropped one duplicate precedence sentence so creative_director stays under its no-growth cap (2486 B, cap 2511).
- Why/verdict: law lint 8/8; skill linter 8/8; corpus audit 97 (bar 95); 6 suites 163 passed. No cap raised.
- Status/open: PR #164 not merged (lead only). Worktree t3-85eb5584 still holds the old local branch at 3069f365.
- Related: PR #159, PR #164.

---

## 2026-12-12 10:51 EAT — TEHUTI — Juju Lite PR #163 reconciled with main (Seals 1.3.5 + P4 bot voice kept)

- Harness: Claude Code (claude-opus-5-5), merge reconciler for Fleet B lead thread 13fdbd46.
- Changed: merged origin/main 3aaca11e into feat/jlr-137-p4-bot-voice-chat-and-wording, head 2bc10c3a. 5 packaging seat specs: plain P4 seat lines and greetings kept; 1.3.5 version, Vexian system prompts and the Clean Framing rule came from main.
- Why/verdict: law lint 8/8, chat.js node check OK, 124 targeted tests passed (incl. Seals 1.3.5 alignment), UI text economy 7/7 after commit.
- Status/open: pushed, no PR merge done; lead merges PR #163.
- Related: https://github.com/AmbessaTrades/juju/pull/163

---

## 2026-12-12 10:44 EAT — TEHUTI — Juju Lite P3: tappable stage previews, Upload Pack, approval quick previews, Feature Map (branch pushed, no PR)
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (claude-opus-5-5), lane P3 of the 1.3.7 polish swarm.
- Why: live probe on scratch :4897 (DB copy merged with P1) found and fixed 6 flaws: voice wav absolute path, Feature Map jump to the wrong channel, phone film pane squeezed to 40 px, craft checks shown as bare dots, not-run shown as look again, missing mix-rules label.
- Open: curtain and upload-pack endpoints come from P1 (lazy, once per film, falls back without them); window.JujuPolish absent (local copy fallback).
- Related: juju-lite, P1 branch feat/jlr-137-p1-curtain-api-and-polish-bench

---

## 2026-12-12 10:37 EAT — TEHUTI — Juju Lite P3: stage previews, curtain peek, 1-tap upload and phone layout built on feat/jlr-137-p3 branch
<!-- type: event -->
**From:** TEHUTI

Juju Lite P3: stage previews, curtain peek, 1-tap upload and phone layout built on feat/jlr-137-p3 branch
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 6b436cf7)
- Ambi's lane asked for interactive 7-stage previews, a Behind the Curtain peek and 1-tap upload across the views. Work was done on feat/jlr-137-p3-views-previews-curtain-polish from origin/main.
- Edited videos.js, ideas.js, approvals.js, numbers.js, computer.js, settings.js, voice_picker.js and added test_p3_views_previews_polish_137.py. Fixed the W5 Settings Voice & Mix privacy text and the lightbox.
- Live probe on a scratch copy of the DB (port 4897) reported 142 pass, 0 fail, 0 console errors, 0 HTTP 400+ at an earlier head. The planted-fault checks caught 7 of 7 faults.
- Phone layout fix: the film pane under the 7 stage rows was squeezed to 40px and hid the stage card. It now scrolls with the page. Final Final-1080p and craft-check wording now read in plain words.
- Open: full pytest suite was restarted at head 5e7a40c1 and was still running when the transcript ends. Branch not yet pushed; no PR opened.
- Files changed: ~/.t3/worktrees/juju/t3-ebf93389-5c988de137e285e4/apps/juju-lite/web/js/views/videos.js; ~/.t3/worktrees/juju/t3-ebf93389-5c988de137e285e4/apps/juju-lite/web/js/views/approvals.js; ~/.t3/worktrees/juju/t3-ebf93389-5c988de137e285e4/apps/juju-lite/web/js/views/ideas.js; ~/.t3/worktrees/juju/t3-ebf93389-5c988de137e285e4/apps/juju-lite/web/js/views/computer.js; ~/.t3/worktrees/juju/t3-ebf93389-5c988de137e285e4/apps/juju-lite/web/js/views/numbers.js; ~/.t3/worktrees/juju/t3-ebf93389-5c988de137e285e4/apps/juju-lite/web/js/views/settings.js; ~/.t3/worktrees/juju/t3-ebf93389-5c988de137e285e4/apps/juju-lite/web/js/voice_picker.js; ~/.t3/worktrees/juju/t3-ebf93389-5c988de137e285e4/apps/juju-lite/test_p3_views_previews_polish_137.py
- Status: in-progress — code and targeted tests done at head 5e7a40c1; full suite still running, not pushed

---

<!-- type: event -->
**From:** MUNGURA

- Harness: Claude Code (claude-opus-5-5), Lane B2 read-only audit for Fleet B lead thread 13fdbd46.
- Changed: wrote runs/juju-lite/mumu_today_audit_spec.md (gitignored). No tracked file, live :4800 or live DB touched; DB facts from a scratch copy.
- Why/verdict: the 3 Formula masters (131/133/142 shots, direct_v2) were stitched outside the app, so they have 0 step rows and 0 approvals. Scenes reads manifest_1080p.json while Formula writes manifest.json, which gives EMPTY_BEAT_PLAN. Autopilot and Ideas run the old step pipeline; Chat runs the swarm but stops before rendering. The swarm Fish voice reads only an env var, so the URL saved in Settings is ignored. Chat seal_hint regex matches "a lot" and forces RedSeal plus abv_v9 on any channel (measured). Clear Test Videos dismisses approvals across users.
- Status/open: units W2-0..W2-7 in the spec. W2-0 (one film door plus back-filling the 3 masters) needs Ambi yes because it writes to the DB. Open: live click-walk, title burned into the masters, llm_bridge Seal hits.
- Related: juju-lite, seals, voice. Start file: runs/juju-lite/mumu_today_audit_spec.md section 0.

---

## 2026-12-12 10:24 EAT — MUNGURA — Juju Lite Numbers: dashboard and Relay docs study written (read-only lane B1)

- Harness: Claude Code (claude-opus-5-5), research sub-agent; no tracked files edited; live :4800 and DB untouched.
- Changed: wrote runs/juju-lite/panoptics_relay_reav_spec.md (gitignored): chart spec, data freshness plan, Relay docs lessons, Fleet C file map.
- Why/verdict: X post holds only 3:11 + 0:30 Relay V2 clips, so minutes 39-55 were never watched; the 6 screenshots are the only Panoptics source. Meter ledger $41.44 all time, 3.5% tied to a film, 0% to a channel. YouTube public feed returned 503 three times at 10:50.
- Status/open: needs one real YouTube Studio export from Ambi as importer fixture; spend_ledger vs meter double-count unprobed; live per-channel spend unread.
- Related: juju, juju-lite numbers

---

## 2026-12-12 10:20 EAT — TEHUTI — Juju Lite P2 1.3.7 closed: full suite 681 passed, one stale lane guard open

- Harness: Claude Code (claude-opus-5-5), lane P2 Emil craft shell + Behind the Curtain.
- Changed: feat/jlr-137-p2-emil-design-eng-shell-and-curtain @ 1de4f885 on 48246462, 12 scope files only. Pushed, no PR.
- Why/verdict: full suite on branch 681 passed, 7 skipped, 1 failed (baseline main 642/7/0). The one failure is test_ux_cohesion_126.py::test_mobile_remote_css_untouched_by_this_lane, an older lane's guard that fails any branch diffing mobile_remote.css; the P2 kickoff mandates that file (reduced motion in all 4 stylesheets). It reads empty after merge. Not edited: outside P2 scope.
- Status/open: lead decides on that guard before merge; palette curtain row lives in PALETTE_ACTION_COMMANDS (nav list pinned at 13/14); 140 colour-only hovers in app.css ungated; slash_commands.py still says 0.8.1 (P4 lane); /api/curtain + scorecard come from P1.
- Related: juju-lite, P1 branch feat/jlr-137-p1-curtain-api-and-polish-bench.

---

## 2026-12-12 10:14 EAT — TEHUTI — Juju Lite P5: craft auto-polish engine, sharper script and storyboard prompts, polished skills and docs (pushed, no PR)

- Harness: Claude Code (claude-opus-5-5), lane P5 of the 1.3.7 heavy polish swarm.
- Changed: branch feat/jlr-137-p5-mds-prompts-skills-autopolish @ 3069f365 on 48246462. New apps/juju-lite/craft_polisher.py ($0, stdlib): repo audit, prompt polish that never grows, script craft score, beat-plan auto-polish. Wired into prompt_compiler, chapter_swarm_director, longform_script_engine, storyboard_director, vision_art_director, orchestrator_flow (advisory). Script laws: concrete scene in 8s, named anchor by 20s, anchor every 90-120 words, Act 1 image returns. Earned-subtext ladder for pictures. 8 skills, 6 J-Stack seats, CANON, UNDER-2H and UX docs polished. skill_linter: lenient parser plus craft warnings.
- Why/verdict: Ambi asked to polish every MD, system prompt and skill and auto-polish beyond yesterday. Measured: markdown audit 20 to 100 (Judged: negation guard skips ban lines); 7-pod wire 40,656 to 40,620 B; pod system 756 to 752 B; long-form system Red 9215 to 9174 B; every compiled bundle at or below main. Kemetic voice on RedSeal only.
- Status/open: law lint 8/8; 30 new tests plus 239 passed / 2 skipped on the wire suites; 144 passed on studio suites. Open: pins-check exit 1 and the jstack ep_forget90 fixture failure were already on main; server.py still uses the strict skill parser (lenient one unwired, out of scope); the 4.6 min render claim has no receipt; Curtain drawer and Upload Pack are not on main.
- Related: apps/juju-lite/test_p5_autopolish_prompts_skills_137.py, docs/UNDER-2H-PRODUCTION-PLAYBOOK.md

---

## 2026-12-12 10:08 EAT — TEHUTI — Juju Lite P4 1.3.7: bots speak one studio voice, Studio Director brings it together, curtain peek in chat (pushed, no PR)

- Harness: Claude Code (claude-opus-5-5), lane P4 bot voice + chat wording.
- Changed: feat/jlr-137-p4-bot-voice-chat-and-wording @ 684e7282 on 48246462. 27 seat specs + 9 teams get plain seat lines, a greeting each, and an answer-first voice. The Studio Director briefing covers packaging, script/voice, storyboard, render and approvals in one picture. 0.8.1 is gone from slash commands, Seal labels and tool copy, and spend counts up. db.migrate_polish_bot_voice_137 is the new startup migration. chat.js adds a collapsed Behind the curtain peek, Next Move chips and a CLASSIC pill.
- Why-verdict: Ambi asked for polish on how the bots speak and present. Verified: full juju-lite suite 652 passed (the only failure was a mid-run edit race, and the file passes 11/11 at head); 8 named files 118 passed; law lint 8/8; 5 planted faults caught. On a live-DB copy only label fields changed; user messages, memories and lessons stayed byte-identical. Headless Chrome on scratch :4937 at 1440x900 and 390x844 showed 0 console errors and no sideways scroll.
- Status-open: no PR (lead merges). The CSS/sw.js cache bump is out of scope. The server does not send greeting, so chat.js keeps a copy pinned by the test.
- Related: apps/juju-lite/test_p4_bot_voice_and_chat_137.py

---

## 2026-12-12 10:00 EAT — TEHUTI — Juju Lite P2 polish: Behind the Curtain drawer, press feedback and keyboard shortcuts pushed to branch
<!-- type: event -->
**From:** TEHUTI

Juju Lite P2 polish: Behind the Curtain drawer, press feedback and keyboard shortcuts pushed to branch
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 78408c1d)
- Lane P2 brief: make Juju Lite feel like a joy and add a quiet 'Behind the Curtain' studio drawer. Branch cut from origin/main 48246462.
- CSS: nine sticky hover lifts moved behind a mouse-only query; new ease tokens added; press feedback now beats hover, and reduced motion cancels squeezes and lifts.
- Shell: rail pill and phone More entry open the curtain drawer; command palette gets Behind the Curtain and Keyboard Shortcuts; '.', '?', 'g f' and 'g k' keys added.
- Verified: new test_p2_emil_craft_polish_137.py passes 36/36; 3 of 3 planted faults caught; law lint 8/8; live headless click walk at 1440x900 and 390x844 passed 23 checks.
- Pushed 0e7ef82b and 1de4f885 to feat/jlr-137-p2-emil-design-eng-shell-and-curtain. Open: the full Juju Lite suite on the branch has not run yet; the baseline run was about 77% done.
- Files changed: ~/.t3/worktrees/juju/t3-1664aaf3-a48ea5b512907716/apps/juju-lite/web/styles/app.css; ~/.t3/worktrees/juju/t3-1664aaf3-a48ea5b512907716/apps/juju-lite/web/styles/tokens.css; ~/.t3/worktrees/juju/t3-1664aaf3-a48ea5b512907716/apps/juju-lite/web/styles/responsive.css; ~/.t3/worktrees/juju/t3-1664aaf3-a48ea5b512907716/apps/juju-lite/web/styles/mobile_remote.css; ~/.t3/worktrees/juju/t3-1664aaf3-a48ea5b512907716/apps/juju-lite/web/js/app.js; ~/.t3/worktrees/juju/t3-1664aaf3-a48ea5b512907716/apps/juju-lite/web/js/modals.js; ~/.t3/worktrees/juju/t3-1664aaf3-a48ea5b512907716/apps/juju-lite/web/js/state.js; ~/.t3/worktrees/juju/t3-1664aaf3-a48ea5b512907716/apps/juju-lite/test_p2_emil_craft_polish_137.py
- Status: in-progress — code pushed and live-checked; full branch test suite still pending

---

## 2026-12-12 09:50 EAT — TEHUTI — Juju Lite P4: one studio voice for the 27 bots, 0.8.1 wording cleared, chat curtain and chips added
<!-- type: event -->
**From:** TEHUTI

Juju Lite P4: one studio voice for the 27 bots, 0.8.1 wording cleared, chat curtain and chips added
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 082d27b8)
- Ambi asked: "Polish. The full Suite. Of buttons features. Map wording how the Bots speak... How they bring it all together?" Agent branched from origin/main and rewrote seat lines for all 27 bots and 9 teams.
- Removed legacy 0.8.1 and MonthlyBudget wording across slash_commands, seed, seals_bridge, llm_bridge, tools_engine, enforcers, pipeline and chat.js, keeping file paths unchanged. Added a 1.3.7 migration in db.py.
- Added chat.js curtain peek, next-move chips on the latest Director reply only, seat greetings, a CLASSIC pill, and plain-text thread previews. A new test caught a mid-line markdown leak, which was fixed.
- Verified: juju law lint 8/8; live-DB copy showed only label fields changed, with user messages, memories and lessons byte-identical; screen walk at desktop and phone sizes with no console errors.
- Open: the full pytest suite was still running at the end and no result was reported. The commit command was issued but its output was not shown.
- Files changed: ~/.t3/worktrees/juju/t3-ccef7503-348ca6752e0316fb/apps/juju-lite/agents_roster.py; ~/.t3/worktrees/juju/t3-ccef7503-348ca6752e0316fb/apps/juju-lite/db.py; ~/.t3/worktrees/juju/t3-ccef7503-348ca6752e0316fb/apps/juju-lite/seed.py; ~/.t3/worktrees/juju/t3-ccef7503-348ca6752e0316fb/apps/juju-lite/slash_commands.py; ~/.t3/worktrees/juju/t3-ccef7503-348ca6752e0316fb/apps/juju-lite/seals_bridge.py; ~/.t3/worktrees/juju/t3-ccef7503-348ca6752e0316fb/apps/juju-lite/llm_bridge.py; ~/.t3/worktrees/juju/t3-ccef7503-348ca6752e0316fb/apps/juju-lite/web/js/views/chat.js; ~/.t3/worktrees/juju/t3-ccef7503-348ca6752e0316fb/apps/juju-lite/test_p4_bot_voice_and_chat_137.py
- Status: in-progress — branch work and checks done; full pytest suite result still pending

---


- Harness: Claude Code (claude-opus-5-5), lane W6-FINAL-ZERO-FAIL.
- Changed: feat/jlr-126-w6-final-zero-fail-and-privacy @ 122efe44 on 0b7c2f0c. Vault line counts packs not folder versions; migrate_gold_cleanup_136 cleans stale bot vault lines in every chat, film owner label Seals 0.8.1, R-T10C1 lesson; reply templates stop writing 0.8.1. /api/computer/vault + /api/seals/catalog scoped to a non-admin viewer's own channels/Seals; Settings > Channels draws only her Seal cards (fail closed while loading). sw gold-5. 4 stale test pins fixed. New test_w6_final_privacy_and_cleanup_126.py (9 checks, red on main).
- Related: runs/juju-lite/w5_final_shots/GRILL_REPORT.md

---

## 2026-12-12 05:52 EAT — TEHUTI — Juju Lite W5-GRILL-UX: final live-browser grill clean, 7 screen flaws fixed (branch pushed, no PR)

- Harness: Claude Code (claude-opus-5-5), lane W5-GRILL-UX.
- Related: runs/juju-lite/w5_final_shots/GRILL_REPORT.md

---

## 2026-12-12 05:51 EAT — TEHUTI — Juju Lite grill on scratch :4896: fixed 6 UI flaws, pushed 2 commits to a feature branch, no PR
<!-- type: event -->
**From:** TEHUTI

Juju Lite grill on scratch :4896: fixed 6 UI flaws, pushed 2 commits to a feature branch, no PR
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session a6b79430)
- Verified: browser grill pass 4 reported 300 of 300 checks passing with 0 console, HTTP and page errors. 7 new tests fail on clean main and pass on the branch. JS syntax check passed on 18 of 18 files.
- Pushed commits d0ce34ad and 37b0f0d2. Full pytest run: 672 passed, and 10 failing tests were also red on main. The final full run was still going when the transcript ended, so its result is unverified.
- Still open: wait for the final pytest result; GRILL_REPORT.md is written in w5_final_shots. Seal and TN assets were copied into the worktree because the media door refuses paths outside the repo.
- Files changed: ~/.t3/worktrees/juju/t3-f7c9de54-785de1811bc4a920/apps/juju-lite/web/js/state.js; ~/.t3/worktrees/juju/t3-f7c9de54-785de1811bc4a920/apps/juju-lite/web/js/views/computer.js; ~/.t3/worktrees/juju/t3-f7c9de54-785de1811bc4a920/apps/juju-lite/web/js/views/ideas.js; ~/.t3/worktrees/juju/t3-f7c9de54-785de1811bc4a920/apps/juju-lite/web/js/modals.js; ~/.t3/worktrees/juju/t3-f7c9de54-785de1811bc4a920/apps/juju-lite/web/js/views/settings.js; ~/.t3/worktrees/juju/t3-f7c9de54-785de1811bc4a920/apps/juju-lite/web/styles/responsive.css; ~/.t3/worktrees/juju/t3-f7c9de54-785de1811bc4a920/apps/juju-lite/test_w5_grill_ux_126.py; runs/juju-lite/w5_final_shots/GRILL_REPORT.md
- Status: in-progress — fixes committed and pushed, browser grill green, final full pytest run not yet confirmed

---

## 2026-12-12 04:26 EAT — TEHUTI — Juju Lite W4-VERSION-3CH: one VERSION file 1.3.6, 3:18 AM screen cleanup, morning 3-channel proof (pushed, no PR)

- Harness: Claude Code (claude-opus-5-5).
- Changed: feat/jlr-126-w4-version-136-and-3ch-morning-proof @ 9e07689e. VERSION + scripts/bump_version.py; db.migrate_gold_cleanup_136 (Studio Director + 3 seat lines, thread subtitles, Dec 9 welcome cards, cap metrics to Spent so far); footer and Visual Look read Formula · <Seal>; Studio Director card counts channel lessons and memories; new test_morning_3channel_multiuser_126.py.
- Status-open: backend still reports 1.2.6 (law lint L_VERSION_126 and 3 tests pin it; needs THRESHOLD CHANGE PR); Settings pill text pinned to "Juju Lite · Formula 1.3" by a W2 test, so the version is only in its tooltip; installed app may need sw cache bump.
- Related: gates 61/61, wider suite 199/199, law lint 8/8.

---

## 2026-12-12 04:25 EAT — TEHUTI — Juju Lite 1.3.6: single VERSION file, stale 3:18 AM items cleaned, 3-channel morning test added
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.3.6: single VERSION file, stale 3:18 AM items cleaned, 3-channel morning test added
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 957a41d8)
- Ambi asked for one version source (apps/juju-lite/VERSION = 1.3.6) plus a bump helper, so versions stop being hunted across files. Added scripts/bump_version.py with --print and --bump.
- Added an idempotent migrate_gold_cleanup_136 in db.py, run on startup and also in seed.py as the last step. It fixes stale welcome cards, the Studio Director line and the Carrying card. A second run changes nothing.
- Open: the law lint pins '1.2.6' in index.html and app.js, so the package tag stays 1.2.6 while the visible title shows 1.3.6. The wider studio test run was still going in the background when the work stopped.
- Files changed: ~/.t3/worktrees/juju/t3-0d65fc43-fd68387d1092c3fd/apps/juju-lite/VERSION; ~/.t3/worktrees/juju/t3-0d65fc43-fd68387d1092c3fd/scripts/bump_version.py; ~/.t3/worktrees/juju/t3-0d65fc43-fd68387d1092c3fd/apps/juju-lite/db.py; ~/.t3/worktrees/juju/t3-0d65fc43-fd68387d1092c3fd/apps/juju-lite/seed.py; ~/.t3/worktrees/juju/t3-0d65fc43-fd68387d1092c3fd/apps/juju-lite/web/js/views/chat.js; ~/.t3/worktrees/juju/t3-0d65fc43-fd68387d1092c3fd/apps/juju-lite/web/js/views/settings.js; ~/.t3/worktrees/juju/t3-0d65fc43-fd68387d1092c3fd/apps/juju-lite/web/index.html; ~/.t3/worktrees/juju/t3-0d65fc43-fd68387d1092c3fd/apps/juju-lite/test_morning_3channel_multiuser_126.py
- Status: in-progress — branch feat/jlr-126-w4-version-136-and-3ch-morning-proof pushed; no PR opened; wider studio test run still pending

---


- Harness: Claude Code (claude-opus-5-5), lane W3-GOLD.
- Why-verdict: Measured: browser gauntlet on scratch :4898 (DB copy) 254 checks, 0 fail, 0 console/page errors, 0 4xx/5xx, 140 shots in runs/juju-lite/gold_morning_shots/. pytest apps/juju-lite 563 passed, 2 skipped; text economy 7/7 on HEAD; law lint 8/8; node --check 18/18.
- Related: juju-lite, docs/JUJU-LITE-UX-ARCHITECTURE.md

---

<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session a93735e6)
- Ambi's brief: zero P0s, zero console errors, zero 500s, no overflow, full suite green, every screen checked by eye. Work on branch feat/jlr-126-w3-final-gold-gauntlet, no PR, no merge.
- Root-caused the order-dependent test failure: bench_jlr.measure() left JUJU_LITE_DB pointing at its bench DB. Fixed it to restore env; the failing order now passes 316/316.
- Still open: full apps/juju-lite suite was still running at handoff; the pins-check failure on skill packs (ghost-onions, pr-gauntlet) predates these changes; push and day log not yet done.
- Files changed: ~/.t3/worktrees/juju/t3-fd4a70be-42e117adf0664506/apps/juju-lite/server.py; ~/.t3/worktrees/juju/t3-fd4a70be-42e117adf0664506/apps/juju-lite/bench_jlr.py; ~/.t3/worktrees/juju/t3-fd4a70be-42e117adf0664506/apps/juju-lite/seed.py; ~/.t3/worktrees/juju/t3-fd4a70be-42e117adf0664506/apps/juju-lite/web/js/views/computer.js; ~/.t3/worktrees/juju/t3-fd4a70be-42e117adf0664506/apps/juju-lite/web/js/views/settings.js; ~/.t3/worktrees/juju/t3-fd4a70be-42e117adf0664506/apps/juju-lite/test_w3_gold_gauntlet_126.py; ~/.t3/worktrees/juju/t3-fd4a70be-42e117adf0664506/docs/JUJU-LITE-UX-ARCHITECTURE.md; ~/.t3/worktrees/juju/t3-fd4a70be-42e117adf0664506/apps/juju-lite/test_seals_packaging_bridge_126.py
- Status: in-progress — fixes committed locally; full suite, push and day log still pending

---

## 2026-12-12 02:21 EAT — TEHUTI — Juju Lite W2-2 follow-up: loop guards release on load, head now 241f6ca6 (pushed)

- Harness: Claude Code (claude-opus-5-5), lane W2-2. Supersedes the 92fec32d head in the 02:10 entry.
- Changed: feat/jlr-126-w2-settings-numbers-craft-gold @ 241f6ca6 (pushed, no PR). Auto-load guards now release a key once its data is loaded (so a later cache clear refetches once); first open of Settings with no tab set lands on Craft & Laws and draws; Voice card reads "Not measured · Refresh to check again" instead of a forever "Checking"; unpriced $0 ledger rows read Not measured.
- Why-verdict: Measured on scratch :4897 (scratch DB copy): idle Numbers rebuilds 0/10 s, voice cache clear -> exactly 1 GET /api/voice/status then settles; pair calls 1/1/1. Gates at 241f6ca6: node --check 3/3, law lint 8/8, kickoff suite + new test file 107 passed. test_ux_cohesion_126 line 311 (spendBudgetUsd == 50) still fails, same as on main, waits for W2-1.
- Status-open: Paused lanes block under Helpers is in code (settings.js:3129) and tested, not yet seen on screen. No PR opened (lead's call). Scratch server stopped; :4800 never touched.
- Related: juju, juju-lite, W2-1 backend lane.

---

## 2026-12-12 02:15 EAT — TEHUTI — Juju Lite W2-3: Ideas, Approvals, Computer and Videos polish pushed (no PR)
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (claude-opus-5-5), lane W2-3.
- Changed: branch feat/jlr-126-w2-ideas-approvals-computer-videos-gold @ b320be64 (3 commits on bc735547; 5 files only: ideas.js, approvals.js, computer.js, videos.js, new test_w2_views_polish_126.py). One CSP-safe capture listener replaces every inline onerror; one Make Film + length pill (21m + panel length) per card; money-lever badges on approvals; Clear Test Videos asks first; phone button -> Computer > Remote; one Needs Fix toast; finished master hides Run next step and pilot/storyboard need a second tap; fake [guard]/[ear] log lines gone; Mac memory chip reads /api/health; Formula naming; List/Calendar copy.
- Why/verdict: Measured on a scratch DB copy at :4899 (headless Brave, 1440 and 390): CSP console errors 0 on both (dogfood: 309); broken thumbnails retried 1+3 times (handler now runs); Needs Fix with the real POST = 1 toast while memory_saved was broadcast; first pilot tap sends 0 requests; Clear Test Videos first tap sends 0. Tests: kickoff line 46 passed; law lint 8/8; spend_ledger unchanged.
- Status/open: (1) /api/health has no memory field -> Mac chip hidden until server.py adds system.memory (server lane). (2) Pill is 21m + panel length, not 20m/30m: 21m pinned by test_ux_cohesion/test_guided_steps, and the 21m door cannot carry vault C1/C2/C3. (3) Not done: approvals lever sort, "Approve script -> voice" copy, Computer tab renames. (4) Baseline failure test_scorecard_uses_only_sourced_numbers (numbers.js) unchanged. Lead opens PR/merges; main moved to c2cb2bf1 since branching.
- Related: runs/juju-lite/overnight_dogfood_report.md, runs/juju-lite/ux_gold_blueprint.md

---

## 2026-12-12 02:14 EAT — TEHUTI — Juju Lite W2-4: Studio Pulse, archive search, per-person theme, phone polish (branch pushed)

- Harness: Claude Code (claude-opus-5-5), Wave-2 lane W2-4.
- Changed: branch feat/jlr-126-w2-pulse-search-chat-css-gold @ f186684f (pushed, no PR). 8 files: app.js, modals.js, views/chat.js, guide.js, app.css, responsive.css, sw.js (gold-2), new test_w2_shell_pulse_search_css_126.py (15 tests).
- Status-open: test_gold_design_system_pwa_126.py:140 pins gold-1 and needs a lead countersign to read gold-2; test_scorecard_uses_only_sourced_numbers already fails at the base commit; GET /api/pulse does not exist on the server yet (404, falls back to local); Settings Account theme buttons (settings.js) still write the shared profile.
- Related: runs/juju-lite/overnight_dogfood_report.md, ux_gold_blueprint.md §3.4-3.5.

---

## 2026-12-12 02:10 EAT — TEHUTI — Juju Lite W2-2: Numbers and pairing loops stopped, Settings 15 to 8, Money cards (pushed, no PR)

- Harness: Claude Code (claude-opus-5-5), lane W2-2.
- Changed: branch feat/jlr-126-w2-settings-numbers-craft-gold @ 92fec32d (from origin/main bc735547). Files: web/js/views/settings.js, web/js/views/numbers.js, web/js/state.js, new test_w2_settings_numbers_gold_126.py (19 tests).
- Status/open: no PR, no merge. Velocity and unit-economics cards read W2-1 server fields when they land; until then speed and voice cost show Not measured. The kickoff label OS Window <=25% has no source in the matrix (it says 15-20% per seal); the card shows the real shares.
- Related: runs/juju-lite/overnight_dogfood_report.md P0-2, P0-3, P1-11, P2-14; ux_gold_blueprint.md sections 2, 3.1, 3.2.

---

## 2026-12-12 01:37 EAT — TEHUTI — Juju Lite overnight dogfood audit: read-only report with 35 defects (8 P0, 12 P1, 15 P2)
<!-- type: event -->
**From:** TEHUTI

Juju Lite overnight dogfood audit: read-only report with 35 defects (8 P0, 12 P1, 15 P2)
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 1f8e463b)
- Lane R6 asked for a read-only QA sweep of Juju Lite, with no tracked source edits and no new branch. Checked the wiring, ran a scratch DB copy on :4899, and walked desktop plus 390x844 mobile.
- Report written to runs/juju-lite/overnight_dogfood_report.md with file:line anchors at HEAD f4f6158e. Top findings: Numbers re-renders about 225 times a second while idle, and the pairing request loops (382 failed requests in 5 seconds).
- Confirmed 500s on Computer vault, Computer Files and Video Steps Scenes. Skill discovery returns 400 on one bad skill file. About 90 SVG links in Ideas return 403. Strict mobile overflow check on the 4 main tabs found none.
- Mistake: a sweep click on 60s Pilot overwrote 4 preview files and storyboard/receipt JSON in runs/juju-lite/videos/vid_redseal_20m/pilot_60s. The run was offline with no model call, but the originals were not recovered. Writes were blocked afterwards.
- Scratch server stopped; live :4800 and the tunnels were not touched. Still open: the defects are reported only, nothing fixed.
- Files changed: runs/juju-lite/overnight_dogfood_report.md; runs/juju-lite/videos/vid_redseal_20m/pilot_60s/voice_60s.wav; runs/juju-lite/videos/vid_redseal_20m/pilot_60s/audio_60s.wav; runs/juju-lite/videos/vid_redseal_20m/pilot_60s/storyboard.json; runs/juju-lite/videos/vid_redseal_20m/pilot_60s/pilot_receipt.json
- Status: complete — report written and checked against HEAD f4f6158e; 4 pilot preview files were overwritten and not restored.

---

## 2026-12-12 01:27 EAT — TEHUTI — Juju Lite overnight dogfood report: 8 P0, 13 P1, 12 P2 (Lane R6, read-only)

- Harness: Claude Code (claude-opus-5-5), Lane R6 read-only critic.
- Changed: runs/juju-lite/overnight_dogfood_report.md + runs/juju-lite/dogfood_shots/ (99 PNG). No tracked file edited. Disclosed: sweep run 1 clicked "60s Pilot" on the scratch server and overwrote 4 preview files in runs/juju-lite/videos/vid_redseal_20m/pilot_60s/ (offline, no model call); after that every write was blocked in-browser.
- Status/open: dead-click sweep not trustworthy until the two loops are fixed; response-key audit and parametrised GETs not done. Live :4800, tunnels and meter files unchanged (Measured).
- Related: Juju Lite 1.2.6, Wave 2 polish.

---

## 2026-12-12 01:18 EAT — TEHUTI — Juju Lite R4: gold pass on Ideas, Approvals and Computer Remote

- Harness: Claude Code (claude-opus-5-5), lane R4 worker.
- Changed: ideas.js (Start From Your Own Idea bar -> 21m film on channel Seal, 3-up C1/C2/C3 concept cards with Seals version + measured echo, in-place lightbox + Escape, channel-switch reset, 0.8.1 labels gone), approvals.js (inline Needs Fix + F key + footer hint, spend wording), computer.js (Cross-City state pill, Copy Cross-City Link with Copied, Her Laptop / Ambi's Phone / the Phone cards), new test_gold_ideas_approvals_computer_126.py.
- Why/verdict: Ambi's 100x gold refinement; fixed real bugs: 3-up fields dropped, donor shown as [object Object].
- Status/open: branch feat/jlr-126-gold-ideas-approvals-computer @ 34b83f20 pushed, no PR. Gates 71 passed, law lint 8/8. Open: a second learning toast stacks beside the Needs Fix line (not in R4 files).
- Related: runs/pr/r4-gold-ideas-approvals-computer/RECEIPT.md

---

## 2026-12-12 01:13 EAT — TEHUTI — Juju Lite: past LOT videos on Calendar, Board, List and Steps with a month jumper (R2)

- Harness: Claude Code (claude-opus-5-5), lane R2.
- Changed: branch feat/jlr-126-lot-archive-calendar-and-views @ b554eafd (pushed, no PR). /api/archive/notion?enrich=1 adds calendar_date/year/month/origin/board_col + calendar_index + years; videos.js shows the 462 Notion LOT rows as "Not made here" on Calendar (month jumper, max 3 per day), Board (off by default, 12 per column), List (year pills), Steps (read-only record). LOT only. Also fixed: an open History squeezed the List table to 2px.
- Why/verdict: Ambi asked to see past LOT videos across the Videos views and jump back by month/year.
- Verified: 76 pytest passed (5 files), law lint 8/8, node --check; clicked on a scratch copy (:4812) at 1440x900 and 390x844: May 2024 shows past videos, record opens, Ardhi shows none.
- Status/open: plain endpoint shape kept (an older test pins it), so the new fields need enrich=1. By due date the years are 18/141/114/189; by created date they are 20/141/112/189.
- Related: apps/juju-lite/test_lot_archive_views_126.py

---

## 2026-12-12 01:08 EAT — TEHUTI — Juju Lite R3: budget countdowns removed, count-up spend live on branch (corrects heading of entry above)

- Harness: Claude Code (claude-opus-5-5), lane R3. The entry above has a broken heading (literal %Y); this one replaces it.
- Changed: feat/jlr-126-remove-monthly-budget-and-brain-ux, 2 commits (633375af + df091a61), pushed, no PR.
- Verified: node --check 5/5; law lint 8/8; pytest 29/29 + 50/50 neighbours; edited Settings/Numbers renderers executed in node with no error and count-up figures.
- Open: live screen unseen (sign-in); pipeline.py still pauses at $50 workspace / $25 channel caps with no knob; 2 Formula files missing.
- Related: juju, jlr-126

---

## 2026-12-12 01:06 EAT — TEHUTI — Wired the real Formula 1.2.6 brain into Juju Lite seats, scripts and chapter pods
<!-- type: event -->
**From:** TEHUTI

Wired the real Formula 1.2.6 brain into Juju Lite seats, scripts and chapter pods
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 2299021d)
- Ambi's ask: fix the stale Dec 9 seat instructions (storyboarder, video_editor, qc_checker, packaging) and link the real sorcery docs and JSONs to the seats that own them.
- Done: a Formula migration in db.py, re-seed made stable (zero writes on restart in a fresh-DB test), the 20m longform arc moved to the 7-act blueprint, and the style guide now always loads in the script engine.
- Done: chapter pod prompts get Formula craft lines, and the topic cleaner handles casual lead-ins like "hey let's make a video about...".
- Verified: 16/16 new tests in test_real_brain_wiring_126.py pass, and a planted fault in longform_script_engine.py was caught by 2 tests before restore. Baseline on origin/main was 88 passing.
- Open: the full apps/juju-lite suite was still running at commit dbc85af3 when the transcript ends, and the push to origin is not confirmed. No PR, no merge, per the brief.
- Files changed: ~/.t3/worktrees/juju/t3-bed5ec06-8512ff9fd972c09e/apps/juju-lite/db.py; ~/.t3/worktrees/juju/t3-bed5ec06-8512ff9fd972c09e/apps/juju-lite/seed.py; ~/.t3/worktrees/juju/t3-bed5ec06-8512ff9fd972c09e/apps/juju-lite/longform_script_engine.py; ~/.t3/worktrees/juju/t3-bed5ec06-8512ff9fd972c09e/apps/juju-lite/chapter_swarm_director.py; ~/.t3/worktrees/juju/t3-bed5ec06-8512ff9fd972c09e/apps/juju-lite/orchestrator_flow.py; ~/.t3/worktrees/juju/t3-bed5ec06-8512ff9fd972c09e/apps/juju-lite/pipeline.py; ~/.t3/worktrees/juju/t3-bed5ec06-8512ff9fd972c09e/apps/juju-lite/test_real_brain_wiring_126.py
- Status: in-progress — code committed at dbc85af3; full suite run and push to origin still pending

---

## 2026-12-12 00:21 EAT — TEHUTI — P1 Seals 1.2.6: candidate links now live on the running Juju Lite (:4800)
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (claude-opus-5-5), sub-agent P1. Supersedes the "404 until restart" line in the entry above.
- Changed: del_p1126_{red,orange,yellow} candidates/best_url/strip_url now use /api/media/file?path=runs/juju-lite/videos/<vid>/thumbnails/*.jpg (preview_url kept beside); manifests carry the new #1 title_gate and the measured plate/title word overlap (only yellow C1 shares "you").
- Verified: 15/15 stored links 200 on live :4800; 3 strips and yellow C1 eyed; law lint 8/8; git status = start baseline.
- Status/open: app screen behind Ambi's sign-in not seen; orange/yellow channel links are M2's (confirm); Pinterest licence risk; red quote plates 5/6 mismatched.
- Related: juju, seals. Start file: runs/longform-20m/redseal/packaging/upload_pack.md

---

## 2026-12-12 00:08 EAT — TEHUTI — Juju Lite: 462-row Notion History in List, 3-tab + modal, one Studio Director chat door (P3)
- Harness: Claude Code (claude-opus-5-5), sub-agent P3. Branch feat/jlr-126-notion-archive-and-lean-studio, head 4546260f, pushed; no PR.
- Changed: apps/juju-lite/{server.py, web/js/modals.js, web/js/views/videos.js, web/js/views/chat.js, web/styles/app.css} + new test_notion_archive_and_lean_studio_126.py (32 tests). /api/archive/notion(+thumb), /api/youtube/oembed, /api/videos/from-youtube; PATCH keeps scheduled_publish_at; WAV field gone from +.
- Verified: 116 passed on the 7 named suites + 58 on seals-bridge/6bot/bench; law lint 8/8; live server copy at 1440x900 + 390x844: History shows 462 rows (375 with covers), Calendar + scheduled the OrangeSeal film to 2026-12-16T19:30, + New Channel created one with no YouTube sign-in.
- Open: seal title list empty on the worktree server only (vault check fails there; live :4800 passes). YouTube link not tried against real youtube.com (mocked in tests).

---

## 2026-12-12 00:03 EAT — TEHUTI — Notion 462-row archive folded into Juju Lite List view; 3-tab + modal and Studio Director chat door built
<!-- type: event -->
**From:** TEHUTI

Notion 462-row archive folded into Juju Lite List view; 3-tab + modal and Studio Director chat door built
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session dd5542e5)
- Ambi asked for the 462 Notion LOT rows and 379 local thumbnails to fold into Juju Lite's List view, a crisp Title + 16:9 TN + Status, with no bloat.
- Done: archive, thumbnail, oEmbed and from-YouTube endpoints in server.py; PATCH now accepts scheduled_publish_at; 3-tab + modal rewritten; History grid and Formula column added in videos.js; Studio Director front door with collapsed Specialists in chat.js; CSS appended.
- Verified: new test suite (27 pass, run in pytest and real node exports). Live server on a scratch copy of the Notion export showed 462 rows and screenshots were checked. Fixed a hidden button, empty cover placeholder and 'Supervisor' label.
- Open: the seven-suite run was still going, and the seals-bridge suite, AGENTS.md studio gates and the git push had not run yet. Seal title list is empty only on this worktree server (env issue, per agent).
- Files changed: ~/.t3/worktrees/juju/t3-81b681c5-deca3dd95575d00e/apps/juju-lite/server.py; ~/.t3/worktrees/juju/t3-81b681c5-deca3dd95575d00e/apps/juju-lite/web/js/modals.js; ~/.t3/worktrees/juju/t3-81b681c5-deca3dd95575d00e/apps/juju-lite/web/js/views/videos.js; ~/.t3/worktrees/juju/t3-81b681c5-deca3dd95575d00e/apps/juju-lite/web/js/views/chat.js; ~/.t3/worktrees/juju/t3-81b681c5-deca3dd95575d00e/apps/juju-lite/web/styles/app.css; ~/.t3/worktrees/juju/t3-81b681c5-deca3dd95575d00e/apps/juju-lite/test_notion_archive_and_lean_studio_126.py
- Status: in-progress — code and 27 new tests done; full seven-suite run, seals-bridge suite, AGENTS.md gates and push still pending

---

## 2026-12-11 23:19 EAT — TEHUTI — Juju M4 closed: stage prober reads 7/7 on all three masters, Seal packaging picker reachable from chat
- Harness: Claude Code (claude-opus-5-5), sub-agent M4. Branch feat/jlr-126-seals-packaging-bridge-and-truth-prober, head e1a312b3, pushed; no PR.
- Changed: apps/juju-lite/{server,seals_bridge,orchestrator_flow,tools_engine}.py + new test_seals_packaging_bridge_126.py (31 tests). Prober also reads un-stitched swarm runs (timeline_swarm.json, chapters/chN_timeline.json). A bare "new orange video" (chat or launch) opens 3 Seal title+thumbnail cards before any video row; questions never do.
- Verified: real masters read 7/7 verified (after M2 packaged them 23:09), all Inworld abv_v9. Live Pinterest bridge run: 3/3 live pins, 44 s (Measured), previews looked at. 157 tests: 154 passed + 3 stale real-master asserts fixed then 31/31; law lint 8/8.
- Open: the web cards (web/*) are not wired here (another lane). Donor matching is keyword-level. Settings says gemini, which is not signed in on this Mac, so pods fall to claude-code and the card says so.

---

## 2026-12-11 23:05 EAT — TEHUTI — Juju: disk-truth stage prober, Seal packaging bridge, and thumbnail endpoint on jlr-126
<!-- type: event -->
**From:** TEHUTI

Juju: disk-truth stage prober, Seal packaging bridge, and thumbnail endpoint on jlr-126
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 68c9024f)
- Ambi's screenshot showed 0/10 'Not verified yet' on finished 22-min masters (redseal, orangeseal, yellowseal). Asked: probe real files and bridge Ideas/Chat/Videos to the seal vaults and Pinterest harvester.
- Added a disk-truth stage prober in server.py, wired into video hydrators, plus /api/videos/{id}/thumbnail. On the three real films it measured 6 of 7 stages done; packaging not done (no Seal row or thumbnail yet).
- Added the Seal packaging bridge in seals_bridge.py (Juju title engine, Pinterest with vault fallback, preview forge), a propose_seal_packaging chat tool in tools_engine.py, and a gate so a bare 'new <seal> video' passes.
- Verified: new suite test_seals_packaging_bridge_126.py 30/30 passed (real-master checks included), timeline suite 27 passed, law lint 8/8, live Pinterest 3/3 pins in 44 s with previews checked by eye.
- Still open: wider suites were running in background; commits are on feat/jlr-126 and not pushed; model-routing wiring (ai_routing.thinking_provider) is in the diff but its verification is not shown.
- Files changed: ~/.t3/worktrees/juju/t3-17c52c33-172924b28dca3594/apps/juju-lite/server.py; ~/.t3/worktrees/juju/t3-17c52c33-172924b28dca3594/apps/juju-lite/seals_bridge.py; ~/.t3/worktrees/juju/t3-17c52c33-172924b28dca3594/apps/juju-lite/orchestrator_flow.py; ~/.t3/worktrees/juju/t3-17c52c33-172924b28dca3594/apps/juju-lite/tools_engine.py; ~/.t3/worktrees/juju/t3-17c52c33-172924b28dca3594/apps/juju-lite/test_seals_packaging_bridge_126.py
- Status: in-progress — prober and bridge committed and tested; wider suites still running and model routing unverified

---

## 2026-12-11 23:01 EAT — TEHUTI — Juju Lite Steps: one 7-stage Formula bar, real thumbnails, guided 21m film picker (M3)

- Harness: Claude Code (claude-opus-5-5), sub-agent M3. Branch feat/jlr-126-unified-steps-and-guided-packaging, commit aded381e, pushed; no PR.
- Changed: videos.js (Steps follows a film with ONE Formula bar: Seal Packaging, Script, Voiceover, Fast Harvest, 7-Chapter Subagents, 9s Still-QA & Stitch, 1080p30 Master; relay graph, 0/10 count, Not verified yet and 9-seat Relay gone in follow mode; thumbnails on Board/Calendar/List/header; RedSeal never labelled Fish), ideas.js (Forge Fresh Seal Concepts + TNs, Pick & Launch 21m Film), chat.js (packaging_choices cards, New 21m Film (Guided) chip), app.css, new test_guided_steps_and_packaging_126.py.
- Why/verdict: Ambi saw two stacked steppers lying about a finished RedSeal film. video.formula_stages (M4) is the authority incl. verified; until it lands each stage reads its own disk proof; a stage with no proof shows a faint tick and is not counted.
- Verified: 48 tests (new + cohesion + standalone + text economy + 6bot) pass, law lint 8/8; live RedSeal payload through the new model = 5/7 · Master on disk (packaging + voice have no record until M4). Clicked at 1440x900 and 390x844 on a worktree server with a DB copy: one bar, Inworld abv_v9, Ideas and Chat pick lands on Steps with seal_row_id + thumbnail + 21 min (network stubbed, no film started).
- Open: needs M4 fields for 7/7 Verified; List column "Seal Desk (7 stages)" still shows the old server stages as pending.
- Related: juju, juju-lite, M4 backend lane.

---

## 2026-12-11 21:23 EAT — TEHUTI — Juju: temp long-form name retired for Formula; 5 Juju Lite server/PWA glue fixes (SW5)

- Harness: Claude Code (claude-opus-5-5), sub-agent SW5. Branch feat/jlr-126-formula-rename-and-server-glue, commit 8289572e, pushed; no PR.
- Changed: scripts/formula_{harvest,stitch,voice_retime}.py + data formula_presets.json / formula_20261211_patches.json + test_formula_pipeline_126.py (git mv); ids vid_<seal>_20m, run dir runs/longform-20m; cleanout protects vid_<seal>_*, vid_*_20m*, and any 20+ min non-sample film with final.mp4/timeline on disk. Glue: sw.js precaches mobile_remote.css + new cache version; Catch-up/Numbers skip approvals on archived/sample/missing videos (enforcers.py); swarm_events on video endpoints + /api/videos/{id}/swarm-events + live socket rebroadcast (Ch 1..7 pills); Numbers render block (avg_realtime_x measured-or-null, visual_cache_count, still-QA sheets); chapter_swarm.enabled off -> 7-stage chain; make-videos keeps target_minutes.
- Why/verdict: grep for the old name in apps/ scripts/ docs/ .agents/ data/seal_desk_* = 0 (Measured). Suite 226 passed, 5 skipped (Measured; 3 skips = real-film tests waiting on the runs/ id migration). Law lint 8/8. Planted faults: reverting each of 5 fixes fails its test. Live server :4877 on a DB copy: archived approval not counted (1 waiting, not 2), pod events served with chapters, cache 910 pictures, 69 QA sheets.
- Status/open: coordinator must migrate after V2: runs/pizza-20m -> runs/longform-20m, DB ids vid_pizza20m_<seal> -> vid_<seal>_20m (+ run dirs), rename runs/.../stitch_and_register_pizza.py -> stitch_and_register_longform.py; patches JSON src paths point at runs/longform-20m. Still-QA toggle NOT wired (turning it off would mark films render-ready with no QA). Render speed shows "not measured" until an edit render records realtime_x.
- Related: T3 thread 13fdbd46; PRs #129/#130.

---

## 2026-12-11 20:44 EAT — TEHUTI — Juju renderer 1.4-1.6x faster bit-exact; film-wide harvest ledger (SW1)

- Harness: Claude Code (Opus 5.5), sub-agent SW1 rust-turbo for T3 thread 13fdbd46. Branch feat/jlr-126-rust-turbo-100x-speed, commits 3a2feb12 + 88a550dc, pushed; no PR.
- Changed: crates/juju-potion-fast row-batched seal grade (seal_grade_row.rs), NEON grain + lamp rows (pixel_simd.rs, first unsafe in the crate), blit row stages in seal_desk_os.rs; scripts/pizza_fast_harvest.py ReservationLedger (threading.Lock, URL reserve + sha/dHash claim, script-order priority, concurrent refill) + 5 tests.
- Why/verdict: every frame byte-identical (frame hashes SAME on 3 seals, 90-frame encode framemd5 identical). 90-frame 1080p30 encode 3.06 -> 2.18 s wall (x1.40), raster 30.2 -> 19.9 ms/frame (x1.52), CPU x1.73; frame-bench x1.6-2.4. 21-min projection ~12.5 min (Estimated), target 3-6 min NOT met. Harvest: zero cross-slot duplicates by construction, but real cold chapter wall unchanged (250.7 s new vs 238.1 s old) because harvest runs ~1 core (98% CPU, Judged GIL / full-res decode inside web_crawl_connector.py); 2-4 min target NOT met.
- Status/open: next lever for harvest = processes or less Python image work in web_crawl_connector.py (outside SW1 scope); x86_64 build not compiled (scalar rows tested on aarch64). Receipt runs/sw1-rust-turbo/RECEIPT.json.
- Related: decision.tsv rows 714-716 (lane rust-turbo).

---

## 2026-12-11 20:20 EAT — TEHUTI — Juju Lite cohesion final: 21m launch keeps its length, Calendar facts row, menu entries clicked (SW3)

- Harness: Claude Code (claude-opus-5-5), sub-agent SW3. Branch feat/jlr-126-jujulite-ux-cohesion, final head 940d4689, pushed; no PR.
- Changed: Launch 21m on idea cards now posts through POST /api/videos (keeps 21; make-videos drops target_minutes — server.py make_videos_from_ideas). Calendar facts on their own row ("0/9" no longer cut).
- Verified at 940d4689: done line 62 passed; law lint 8/8; node --check 8/8. Pixels: Calendar card at 1440 + 390 (Red 0/9 | 21m Ready QA, no overflow); agent menu Craft & Laws / Studio Memory / Agents & Skills each clicked -> drawer opens on Instructions / Memory / Skills.
- Status-open (server lane): make-videos ignores target_minutes; no emitter for chapter_pod_* / still_qa_ready; engine ignores chapter_swarm; /api/numbers lacks render speed + cache hit; enforcers.py:1793 headline, bootstrap and the modals.js Catch-up panel still include approvals on archived videos; Pizza RedSeal master mp4 is not registered as a deliverable (Master stage shows implied).
- Related: juju, juju-lite

---

## 2026-12-11 20:10 EAT — TEHUTI — Juju Lite cohesion round 3: Approvals headline recount, 21m launch on idea cards, Calendar facts (SW3)

- Harness: Claude Code (claude-opus-5-5), sub-agent SW3. Branch feat/jlr-126-jujulite-ux-cohesion, head 648fd091, pushed; no PR.
- Changed: approvals.js Catch-up headline now recounted with the live approval rule (no more "2 decisions waiting" above an empty list); ideas.js "Launch 21m Swarm Film" on the ranked idea cards and unclaimed Seal rows (same make path, target 21 min); videos.js Calendar cards show 21m · Ready · QA.
- Verified: done line 62 passed; law lint 8/8; 6bot/wire 26 passed; bench_master CLI 1 failed, 30 s timeout at load 26-44 from another lane render (not in the done line; diff is web-only). Pixels at 1440 and 390: Steps stepper (5 dashed implied, Still-QA ticked, 22 sheets), Calendar card + QA overlay (22 images), Ideas 9 launch buttons (not clicked), Approvals headline, agent menu with 3 hub names (1440 only; no agent row in view at 390).
- Status-open (server lane): no emitter for chapter_pod_* / still_qa_ready; engine ignores chapter_swarm; /api/numbers lacks render speed + cache hit; enforcers.py:1793 headline + bootstrap still include approvals on archived videos.
- Related: juju, juju-lite

---

## 2026-12-11 20:05 EAT — TEHUTI — Juju Lite swarm director: weak model picks 7 chapters, real Pizza script reaches 100/100 (SW2)

- Harness: Claude Code (claude-opus-5-5), sub-agent SW2 for T3 thread 13fdbd46. Branch feat/jlr-126-jujulite-subagent-deepseek-engine, head 34f276e2 (on 6eccbb61), pushed; no PR.
- Changed: new apps/juju-lite/chapter_swarm_director.py (voice locked first, 7 parallel chapter pods with a 5-key pick schema, loose parse, code validation, bad-shot-only retries, loud fallback, pizza_stitch strict compile, still-qa, deep-ducked mix, film_events); llm_bridge call_structured_llm + chat intent; tools_engine run_chapter_swarm_director; orchestrator_flow routes 20-50 min requests to it; pipeline.record_film_event; test_chapter_swarm_deepseek_126.py (41 tests).
- Why/verdict: a cheap model must not be able to break a film. Simulated messy DeepSeek (think blocks, fences, bad templates, out-of-range and duplicate picks, quote spam) -> 100/100. Real Pizza RedSeal script + real pictures ($0, dry voice) -> 137 shots, readiness 100, 0 compile errors, text-free 83.5%, Rust still-qa 148 frames, sheets looked at. That run found 6 faults (title plates, stacked black cards, unverified folio pages, reserved pictures in menus, stageless runs, anchor retries), all fixed with tests.
- Status/open: DeepSeek, Inworld and Fish were NOT exercised live. Folio page pictures fail strict resolution (0 of 66 verified quotes): shown as verified words + citation. Dry clock 26:08 vs 21 min real voice. pins-check flags the pr-gauntlet pin (not this lane).
- Related: apps/juju-lite/chapter_swarm_director.py, docs/UNDER-2H-PRODUCTION-PLAYBOOK.md

---

## 2026-12-11 19:52 EAT — TEHUTI — Juju Lite: 8 brain screens folded into 3 hubs, swarm stepper, archived approvals no longer counted (SW3)

- Harness: Claude Code (claude-opus-5-5), sub-agent SW3 for T3 thread 13fdbd46. Branch feat/jlr-126-jujulite-ux-cohesion, commits fc983253 + d51063d8, pushed; no PR (lead opens it).
- Changed: state.js (hub map, live-approval rule, swarm pods/stepper reducers, scorecard), settings.js (3 Studio Brain hubs: Craft & Laws / Studio Memory / Agents & Skills incl. Model Routing + Chapter Swarm toggle), videos.js (21m pill, 100/100 Ready badge, QA Sheets overlay, 6-stage evidence-only stepper with Ch1-7 pods), ideas.js (Launch 21m Swarm Film on a held Seal row), numbers.js (scorecard), chat.js (live swarm card), app.js (agent menu uses hub names), app.css (jlx-*), new test_ux_cohesion_126.py (14 tests).
- Why/verdict: Ambi asked for one coherent studio brain instead of 8 separate surfaces. Measured live on a DB copy at 1440 and 390: hubs, stepper, pods, QA overlay (22 sheets), scorecard, chat card; 2 planted archived approvals show 0 everywhere except the server headline.
- Verified: done line 61 passed; law lint 8/8; 6bot/wire 26 passed; bench_master CLI timed out at 30 s under load 22-26 from another lane render (passed at fc983253; diff is web-only).
- Status-open (server lane): no emitter for chapter_pod_* / still_qa_ready; engine ignores chapter_swarm setting; /api/numbers lacks render speed + cache hit; enforcers.py:1793 headline and bootstrap still count approvals on archived videos; Yellow film missing from bootstrap; Launch 21m not seen on screen (worktree has 0 Seal titles).
- Related: juju, juju-lite

---

## 2026-12-11 19:22 EAT — TEHUTI — Juju cross-city remote link + per-device pairing proven live (SW4)
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (Opus 5.5), sub-agent SW4 for T3 thread 13fdbd46. Branch feat/jlr-126-cross-city-remote-and-mobile, commit 5af10adb, pushed; no PR (lead opens it).
- Changed: new scripts/juju_remote_tunnel.py (one owner of cloudflared, receipt runs/juju-lite/remote_tunnel.json, quick + named modes, bounded auto-restart); server.py /api/remote/{status,start,stop,devices}, remote fields in /api/health, Host/Origin door now trusts ONLY the live tunnel host (was any *.trycloudflare.com); computer.js Remote tab with one QR per person; phone_renderer.js local media URLs -> same-origin; mobile_remote.css 44px targets.
- Why/verdict: Ambi wants her (another city) and both phones on the studio separately. Live proof on a real trycloudflare link to a scratch server: 3 devices paired, Secure+Lax cookies, 206 + real 1080p seek to 10:00, laptop logout left the other two in, QR codes decoded to the pair URLs. 132 studio tests pass, law lint 8/8.
- Status/open: a quick link restart = new address, every device scans again (only a named link with JUJU_CLOUDFLARED_TOKEN + JUJU_REMOTE_HOSTNAME stays put); sw.js precache/CACHE_VERSION bump handed off (not my file). The live :4800 server needs a restart to pick this up.
- Related: apps/juju-lite/test_remote_mobile_126.py; proof shots in session scratchpad.

---

## 2026-12-11 19:16 EAT — TEHUTI — Remote Mac access and dual-phone pairing built for Juju-lite, final test run still open
<!-- type: event -->
**From:** TEHUTI

Remote Mac access and dual-phone pairing built for Juju-lite, final test run still open
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session cc0d790e)
- Ambi asked for her computer in another city to be usable from his Mac, with both phones paired individually through one setup.
- Added scripts/juju_remote_tunnel.py to manage a cloudflared quick tunnel. server.py now reports tunnel status and trusts only the tunnel hostname for Host/Origin checks.
- Computer view has a Remote tab: start/stop, a copy link, one QR per person, and a device list. Phones get same-origin media paths and touch targets of 44px or more.
- Verified: 18 tests in test_remote_mobile_126.py pass. A real Cloudflare link reached a scratch server, and three devices (Ambi's phone, her laptop, the phone) signed in together. Signing out one left the others in.
- Still open: the final full test-suite run was still going when the session ended. The 45-passed result predates the last UI and probe changes.
- Files changed: ~/.t3/worktrees/juju/t3-4aab3b02-25de5c4843f8b9b0/scripts/juju_remote_tunnel.py; ~/.t3/worktrees/juju/t3-4aab3b02-25de5c4843f8b9b0/apps/juju-lite/server.py; ~/.t3/worktrees/juju/t3-4aab3b02-25de5c4843f8b9b0/apps/juju-lite/web/js/views/computer.js; ~/.t3/worktrees/juju/t3-4aab3b02-25de5c4843f8b9b0/apps/juju-lite/web/js/phone_renderer.js; ~/.t3/worktrees/juju/t3-4aab3b02-25de5c4843f8b9b0/apps/juju-lite/web/styles/mobile_remote.css; ~/.t3/worktrees/juju/t3-4aab3b02-25de5c4843f8b9b0/apps/juju-lite/web/index.html; ~/.t3/worktrees/juju/t3-4aab3b02-25de5c4843f8b9b0/apps/juju-lite/test_remote_mobile_126.py
- Status: in-progress — features built and verified in pieces; final full test suite was still running when the transcript ends.

---

## 2026-12-11 18:27 EAT — TEHUTI — Juju abv_v9 voice caller fixed; Pizza shots retimed to real voice with deep-ducked bed (V1)
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (Opus 5.5), sub-agent V1. Branch feat/jlr-126-abv9-voice-retime-and-deep-duck, head 3694a1e0, pushed; no PR (lead opens it). Stacked on feat/jlr-126-under-2h-pipeline-and-memory + merge of main (#123).
- Changed: powers/voice/voice_engine.py: new _call_inworld_via_purse (meter.reserve, then POST :4610/inworld/tts/v1/voice with X-Juju-Hold, then meter.settle; the purse is checked before the hold). It replaces the route_proof import that #108 broke. New scripts/pizza_voice_retime.py: voices each shot, times it to the real WORD clock, warps every cue, masters voice to -14.2 LUFS, ducks the bed -24/-14 dB, recompiles the manifest. New apps/juju-lite/test_voice_retime_and_mix_126.py, 27 tests.
- Why/verdict: Ambi mandate. Every shot is timed to the real voice, the music sits far down, and the closing breath is silent.
- Verified: 27 tests pass, law lint 8/8, 144 studio tests pass. A full-length RedSeal rehearsal on a copy (fake voice) gave 0 compile errors and readiness 100. Bed -40.0 LUFS under speech, -30.0 in pauses. Planted faults are caught. Dry run on the 3 films: $0.47 / $0.49 / $0.47.
- Status/open: no paid call made. The main ledger reads $39.98 of the $40 cap, so a run needs the $45 cap. Run from the main checkout only. After a real run, the F3 mux (runs/pizza-20m/f3/render_resumable.py:154) must take audio_voiced_master.wav, and the films must be rendered again.
- Related: juju, pizza-20m

---

## 2026-12-11 17:34 EAT — TEHUTI — Juju renderer 2.2x faster bit-exact; still-qa makes 131-beat QA sheets in 9 s
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (Opus 5.5), sub-agent S1. Branch feat/jlr-126-rust-10x-speed-and-still-qa, commits 644b7410 + 727bce6a, pushed; no PR (coordinator opens it).
- Changed: seal_desk_os fast axis-aligned blit, grain row walk, stage-cache lock fix (the hang F3 hit), decode-once pool; new still-qa (+ Rust captioned sheets) and frame-bench subcommands; seal_desk_engine.render_instant_still_qa_sheets().
- Verified: frame hashes identical to base on all 8 templates; RedSeal 131 beats -> 138 frames + 23 sheets in 9.2 s, 0 ffmpeg (looked at sheets 01 and 12); 90-frame 1080p render 12.1 -> 7.2 s; cargo 94 pass + 2 asset-missing env fails; pytest 26 pass 1 skip; law lint 8/8.
- Status/open: speed target 5x NOT met (2.19x raster, 1.69x end to end; 21-min film est. 14-18 min vs 31). Row-batched grade tried, no gain, reverted. Pods must rebuild the main binary after F3 finishes to get still-qa.
- Related: runs/s1-rust-speed/RECEIPT.json, runs/decision.tsv lane s1-rust-speed.

---

## 2026-12-11 17:28 EAT — TEHUTI — Juju under-2h pipeline: fast harvest + generalised stitch proven on Day 1 films (S2)
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (Opus 5.5), sub-agent S2. Branch feat/jlr-126-under-2h-pipeline-and-memory, head 5a0f9afa, pushed; no PR (the coordinator opens it).
- Changed: scripts/pizza_fast_harvest.py (10-thread whole-film harvest, cache first, cross-slot dedupe + serial refill, 2x3 sheets, 2-process mattes); scripts/pizza_stitch.py (generalised F2 stitch: contiguity, Switzer, quote floor 0.044, title dims, dHash+ORB, strict compile, 7-chapter bed, DB upsert, --check-only, --chapter N pod checks); 6 blueprints + 4 harvest-intel docs tracked; docs/UNDER-2H-PRODUCTION-PLAYBOOK.md.
- Why-verdict: Red/Orange/Yellow --check-only match F2 (131/133/142 shots); full RedSeal path rebuilt a byte-identical bed and the same manifest. Cold harvest is ~15 min a film (Estimated), not 3-6; under 2 h for 3 films is NOT shown yet: it waits on S1 still-qa + renderer speed-up.
- Status-open: never run live: anchor/cutout slots, a whole-film harvest, real BiRefNet mattes. pins-check exits 1 (16 old diffs, ghost-onions + pr-gauntlet only). 122 tests pass.
- Related: juju, pizza-20m, F2, F3, S1.

---

## 2026-12-11 16:49 EAT — TEHUTI — Juju Lite: direct timeline readiness fixed (100/ready on the 3 Pizza films) and cleanout tool added
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (Opus 5.5), sub-agent S3. Branch feat/jlr-126-jujulite-cleanout-and-v2-readiness, commit 648da03c, pushed; no PR opened (the coordinator opens it).
- Changed: seal_desk_engine.evaluate_direct_v2_readiness scores direct_compile timelines against the 6 direct templates. Real Red/Orange/Yellow went from 61/69/74 to 100/ready, under 0.25 s each. Added scripts/juju_lite_cleanout.py (dry run by default, backup first, archives 8 clutter rows, protects vid_pizza20m_*).
- Verified: 72 tests pass, 1 skipped; law lint 8/8; node --check OK. Cleanout run on a copy of the DB: 8 archived, 3 films kept. The live DB was never written.
- Open: --apply on the live DB is the coordinator's call, after F3 renders. The stage column shows a raw "edit" for the Pizza rows.

---

## 2026-12-11 15:15 EAT — TEHUTI — Rendering RedSeal 1080p30 and writing QA and LAN verify scripts for the three Juju films
<!-- type: event -->
**From:** TEHUTI

Rendering RedSeal 1080p30 and writing QA and LAN verify scripts for the three Juju films
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session d277ae16)
- Ambi's task: render the three ~21-minute Juju films (RedSeal, OrangeSeal, YellowSeal) at 1080p30 with the patched PR #122 binary, writing only inside runs/.
- Done: binary SHA-256 recorded, render_all.sh written, and the RedSeal render started in the background. Output file was growing at about 3.7 MB/s at last check.
- Done: verify_seal.py and lan_verify.py written. The LAN check will mint a pairing code on the Mac and redeem it over 192.168.1.3:4800. Not run yet.
- Open: RedSeal render completion, OrangeSeal and YellowSeal renders, visual QA of the output, and the LAN streaming check.
- Files changed: runs/pizza-20m/f3/render_all.sh; runs/pizza-20m/f3/render_all.out; runs/pizza-20m/f3/render_redseal.log; runs/pizza-20m/f3/verify_seal.py; runs/pizza-20m/f3/lan_verify.py; runs/pizza-20m/f3/binary_sha256.txt; runs/juju-lite/videos/vid_pizza20m_redseal/potion/video_silent_1080p30.mp4
- Status: in-progress — RedSeal render running; OrangeSeal, YellowSeal, visual QA and LAN check not yet done.

---

## 2026-12-11 15:09 EAT — TEHUTI — Pizza-20m: three seals stitched, ambient beds rebuilt with gap cuts, three videos registered in Juju Lite
<!-- type: event -->
**From:** TEHUTI

Pizza-20m: three seals stitched, ambient beds rebuilt with gap cuts, three videos registered in Juju Lite
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 4d080151)
- Stitched the Red, Orange and Yellow seals into three ~21-minute videos at 1080p30 with 0 compile errors, and registered them in Juju Lite. No MP4 was rendered; that is F3's job.
- Found a 2.75 s near-silent gap at 42.5-45.2 s in Alien Spaceship Atmosphere. Added a rule that cuts internal gaps over 1.5 s with a 1 s equal-power crossfade, then rebuilt the three beds.
- Rebuilt beds verified at -16.0 LUFS and -1.9 to -2.1 dBTP, still linear, nothing clipped before normalising. Repeat scan found 16 repeated pictures across chapters; each was swapped and checked as a 16:9 frame.
- Accident: ran target/release/juju-potion-fast --help, which is not a help flag. It ran a 24 s bench render and overwrote lot_1080p_rust_bench.mp4. Must be restored or regenerated before F3.
- Open: the overwritten bench MP4 and the Red/Orange/Yellow MP4 renders in F3 are not yet done; text-free counts may be slightly low because small credit lines count as text.
- Files changed: runs/pizza-20m/stitch_and_register_pizza.py; runs/juju-lite/videos/vid_pizza20m_redseal/audio_bed.json; runs/juju-lite/lot_1080p_proof/lot_1080p_rust_bench.mp4
- Status: in-progress — three videos stitched and registered; bench MP4 overwritten by accident and F3 render still to do

---

## 2026-12-11 15:08 EAT — TEHUTI — Pizza-20m: three seals stitched, three ambient beds built, three videos registered in Juju Lite (F2)
<!-- type: event -->
**From:** TEHUTI
- Harness: Claude Code (claude-opus-5-5), F2 for T3 thread 13fdbd46. No tracked file edited; git status unchanged (2 pre-existing M lines).
- Changed: runs/pizza-20m/stitch_and_register_pizza.py (stitch|audio|register|verify) and f2_orb_dupscan.py; masters at runs/pizza-20m/{seal}/timeline_20m_master.json; run dirs runs/juju-lite/videos/vid_pizza20m_{seal}/ (timeline_editable.json, potion/manifest.json, audio_bed.wav, ear_bed.json); DB rows vid_pizza20m_{red,orange,yellow}seal (backup juju_lite.db.bak_f2_pizza20m_20261211_142423).
- Why/verdict: 16 cross-chapter picture repeats swapped after a crop-proof ORB scan, each looked at as a 16:9 frame; 9 deliberate repeats kept and marked f2_kept_recall. Compile 0 errors x3. Beds -16.0 LUFS linear, TP -1.9..-2.1, exact length; loop-seam and in-track holes (Alien Spaceship Atmosphere 2.75 s gap) found and cut; ear.py 90 (only note: -16 vs the film target -14, by design).
- Status/open: MP4s not rendered (F3). Live :4800 server is from 10 Dec and lacks the timeline route (404 for every video) and needs a restart before F3. F3 must mix audio_bed.wav (manifest audio_bed key), not the signature music_track_id. I accidentally overwrote runs/juju-lite/lot_1080p_proof/lot_1080p_rust_bench.mp4 by running juju-potion-fast --help (it is not a help flag).
- Related: runs/pizza-20m/{seal}/f2_stitch_report.json, f2_primary_contact_sheet.jpg, f2_orb_dupscan.json.
- Correction to the entry above: 8 deliberate repeats are marked f2_kept_recall (Orange 1, Yellow 7), not 9.

---

## 2026-12-11 14:33 EAT — TEHUTI — Stitched three 21-min Pizza timelines and registered them in Juju Lite; audio rebuild pending
<!-- type: event -->
**From:** TEHUTI

Stitched three 21-min Pizza timelines and registered them in Juju Lite; audio rebuild pending
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 4d080151)
- Asked: stitch 7 chapters per Seal into one ~21-min master per Seal (redseal, orangeseal, yellowseal), register them in Juju Lite, and render no MP4s yet.
- Stitch compiles clean on all three. RedSeal: 131 shots, 21:08.61, zero duplicate primary images by path or perceptual hash. Nine picture swaps were checked by eye.
- Audio beds built at -16 LUFS and -1.5 dBTP via a limiter pass. A loop-seam dropout fix is in progress, so the beds must be rebuilt and re-scanned.
- Registered vid_pizza20m_{seal} rows. The live server on :4800 returns all three with the right title and 21 minutes. Readiness scores 61/69/74 read as not ready; whether this blocks render is not confirmed.
- Open: re-stitch Orange after the chalk-writing crop, then log and report. No tracked repo files edited; git status unchanged.
- Files changed: runs/pizza-20m/stitch_and_register_pizza.py; runs/pizza-20m/redseal/timeline_20m_master.json; runs/pizza-20m/orangeseal/timeline_20m_master.json; runs/pizza-20m/yellowseal/timeline_20m_master.json; runs/juju-lite/videos/vid_pizza20m_redseal/timeline_editable.json; runs/juju-lite/videos/vid_pizza20m_orangeseal/timeline_editable.json; runs/juju-lite/videos/vid_pizza20m_yellowseal/timeline_editable.json; runs/juju-lite/juju_lite.db
- Status: in-progress — stitch and registration done; audio rebuild and Orange crop re-stitch still pending

---

## 2026-12-11 12:25 EAT — TEHUTI — Juju pizza-20m orangeseal check render: stalled chunk recovered, QA sheets reviewed, two faces being re-rendered
<!-- type: event -->
**From:** TEHUTI

Juju pizza-20m orangeseal check render: stalled chunk recovered, QA sheets reviewed, two faces being re-rendered
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session a42faefa)
- Ran the 360p check render of the pizza-20m orangeseal chapters with chunks.py. Chunk 7 (chapter 4, shots 16-23) stalled, then re-rendered in 8 s and the full file joined; the stall was a one-off.
- Rebuilt the qa_pod_34 contact sheets (qa_sheet_01 to 09 and extra_moments_sheet) and viewed each one to check the frames.
- Brightened two dim faces in chapter 3 and started a one-chunk re-render (chapter 3, shots 21-27), which is waiting in the shared render queue.
- Still open: the chapter 3 re-render has not landed, so the sheets are not rebuilt and the two brightened faces are not yet checked by eye.
- Files changed: runs/pizza-20m/orangeseal/chapters/qa_pod_34/extra_moments_sheet.jpg; runs/pizza-20m/orangeseal/chapters/qa_pod_34/qa_sheet_01.jpg; runs/pizza-20m/orangeseal/chapters/qa_pod_34/qa_sheet_09.jpg
- Status: in-progress — chapter 3 face re-render queued; sheets rebuild and eye-check still pending

---

## 2026-12-11 09:28 EAT — TEHUTI — Juju Lite E1: local <5ms picture cache, fixed Pick 6, silent black breath, LAN host

- Harness: Claude Code (claude-opus-5-5), delegate E1 of thread 13fdbd46. Branch feat/jlr-126-fast-harvest-index-lan @ 34ed4c08 (pushed, no PR).
- Changed: new harvester/local_ms_index.py; web_crawl_connector (Met v1.1, Cleveland print, Wikimedia bitmap, Flickr tagmode=all, Openverse fallback, DDGS site:/quote strip, ranking); seal_desk_engine (server-form harvest, blank_breath os_window, mark_used on pick); server.py __main__ --host.
- Why-verdict: Pick 6 Candidates raised TypeError (signature mismatch); blank_breath rendered "Breathe..." text (render-proven); Pinterest DDGS source failed on site:.
- Verified: 101 passed / 1 skipped (base 93/1), law lint 8/8; live harvest 6/6 on-topic, warm rerun 6/6 from cache in 0.69 ms; LAN 0.0.0.0 -> lan.reachable True, LAN fetch 200; breath frame 2 px >40 luma vs 18,037 before.
- Status-open: Rust still draws faint ambient dust on empty os_window beats (not literal 0,0,0); needs a Rust change. PR by coordinator.
- Related: runs/pizza-20m/harvest_intel D1/D2/D3.

---

## 2026-12-11 09:25 EAT — TEHUTI — Juju Lite: local visual index, harvester upgrades, black-breath fix, LAN host
<!-- type: event -->
**From:** TEHUTI

Juju Lite: local visual index, harvester upgrades, black-breath fix, LAN host
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 50438879)
- Ambi asked for the fast harvest index and LAN launch wired in with 'ZERO bloat' (delegate E1, branch feat/jlr-126-fast-harvest-index-lan).
- Added harvester/local_ms_index.py (SQLite FTS5 visual index with pHash, aspect bucket, mean luma). Warm rerun served 6/6 candidates from cache in 0.69 ms.
- Connector: Met v1.1, Cleveland print, Wikimedia, Flickr and Openverse fetchers plus DDGS hygiene. Live harbor run returned 6/6 on-topic pictures, no dishes or coins.
- Engine: the silent 'Breathe...' text on beat 7 is replaced with a pure-black fix. Render proof: before 18,037 bright text px, after 2 faint dust specks.
- server.py --host / JUJU_LITE_HOST LAN binding verified live: lan.reachable True and LAN fetch 200. Loopback default checked. Baseline before changes was 93 passed, 1 skipped.
- Still open: the full pytest suite was running when this part ended; its result is not in the transcript.
- Files changed: ~/.t3/worktrees/juju/t3-9158a207-073bd8252362e08f/apps/juju-lite/harvester/local_ms_index.py; ~/.t3/worktrees/juju/t3-9158a207-073bd8252362e08f/apps/juju-lite/harvester/web_crawl_connector.py; ~/.t3/worktrees/juju/t3-9158a207-073bd8252362e08f/apps/juju-lite/seal_desk_engine.py; ~/.t3/worktrees/juju/t3-9158a207-073bd8252362e08f/apps/juju-lite/server.py; ~/.t3/worktrees/juju/t3-9158a207-073bd8252362e08f/apps/juju-lite/test_seal_desk_engine_126.py
- Status: in-progress — code, targeted tests and live checks done; full suite result still pending

---

## 2026-12-11 09:00 EAT — TEHUTI — Juju 1.2.6: Rust full-frame cinema (portrait cover fix, cinema, triptych, stage text, 6-layer parade)

- Harness: Claude Code (claude-opus-5-5), delegate A1 of thread 13fdbd46
- Changed: crates/juju-potion-fast/src/seal_desk_os.rs + canvas.rs on branch feat/jlr-126-rust-fullframe-cinema (161454e7, 33723381). Portrait plates now cover-fill blurred chapter stages edge to edge (no pillarboxes); new full_bleed_cinema, triptych_spotlight, stage_text, up to 6 layers on parade stages, cutout rim lift, smooth close fades.
- Why-verdict: two 1080p bugs (black side bars behind portraits, white borders on full-bleed layers) plus missing Three Pillars primitives. 12 new tests, each critical fix proven by a planted fault; 1080p frames looked at.
- Status-open: 85/86 pass in the worktree; the 1 failure (seal-index live data counts) passes in the real checkout. No PR opened (coordinator opens it).
- Related: juju, thread 13fdbd46

---

## 2026-12-11 08:57 EAT — TEHUTI — Juju 1.2.6: direct timeline.v2 compiler, multi-candidate harvester, beat QA strips (A2)
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (claude-opus-5-5), delegate A2 of thread 13fdbd46.
- Changed: apps/juju-lite/seal_desk_engine.py (compile_direct_v2_manifest, assert_direct_v2_invariants, render_chapter_preview, build_beat_qa_strips, harvest_candidates_for_shot export), harvester/web_crawl_connector.py (8-source landscape-enforced candidate harvest + contact sheet), test_seal_desk_engine_126.py.
- Why-verdict: legacy os_director re-planned films (invented subjects, maps, recycled plates). The direct route is 1 shot = 1 beat and fails loud.
- Verified: 17 passed / 1 skipped (baseline 10/1), law lint 8/8, harvester suite 49 passed. A real-picture 7-beat proof was rendered by Rust juju-potion-fast (bin sha 59aeba64) and its QA sheets were looked at. The app-path render_potion.py muxed 27.5s of audio. One live harvest gave 6/6 landscape from 4 sources.
- Status-open: the Rust side does not yet draw cover_fullbleed (s01 letterboxed with an outline), stage_text, edge-to-edge triptych, folio_lines on the folio lane, or pure-black blank breath (empty line becomes "Breathe..."). Live harvest relevance is weak (museum dishes and coins).
- Related: branch feat/jlr-126-direct-v2-compiler-harvester @ da90ae7e (pushed, no PR).

---

## 2026-12-11 08:52 EAT — TEHUTI — Juju Lite LAN cockpit (A3): ranged video, LAN health, QA sheets, 6-candidate picker

- Harness: Claude Code (claude-opus-5-5), delegate A3 of thread 13fdbd46.
- Changed: apps/juju-lite/server.py, web/js/views/videos.js, test_timeline_api_126.py on branch feat/jlr-126-jujulite-lan-cockpit (64e499d4, 483f4113). New routes /api/videos/{id}/media, /edit/{file}, /timeline/qa-sheets(+file), /timeline/candidates; /api/health gives lan_ip, lan_url, lan.reachable; swap-shot takes 6 full-frame templates + direct_compile.
- Why-verdict: Ambi wants to watch Juju Lite on two laptops; a 236 MB 1080p film seeks in 8-26 ms with 206 over 192.168.1.3; picker swap proven by click at 1440 and 390 with a fixture harvester.
- Status-open: live app binds (local page), so her laptop cannot connect until the launcher binds 0.0.0.0 (outside A3 files). seal_desk_engine.harvest_candidates_for_shot not shipped yet (A2); route degrades to ok:false. Engine still collapses the 6 new template names to os_window_stack at compile until A2 adds them.
- Related: tests 27+34 timeline/text-economy passed, studio set 64/65 (1 = uncommitted-diff guard, passes after commit); no PR opened (coordinator owns).

---

## 2026-12-11 08:47 EAT — TEHUTI — Juju Lite LAN cockpit: Range streaming, candidate picker, QA sheets, LAN health info
<!-- type: event -->
**From:** TEHUTI

Juju Lite LAN cockpit: Range streaming, candidate picker, QA sheets, LAN health info
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session d60bff7f)
- Ambi's goal: watch Juju Lite from her laptop and his over Wi-Fi, with Range streaming for 20-min 1080p MP4s, a 6-candidate picker, and QA sheets wired to Direct 1:1 templates.
- Added the missing /api/videos/{id}/media Range route. Live probe: a 236 MB 1080p MP4 seeked at the 200 MB mark in 8.5 ms with a correct 206; ffprobe read a 52 s film through it.
- Over the Wi-Fi address 192.168.1.3: unsigned requests got 401; signed-in seek at 150 MB returned 206 in 26 ms. In the browser, the 6-picture grid click swapped the shot on disk, and the phone layout showed a 2x3 grid with no sideways scroll.
- test_timeline_api_126.py passed (27 tests). Fixed engine 500 errors and accepted the engine's own mode names after review. The full 6-file studio test run was still pending when the transcript ended.
- Open: the first commit went to feat/jlr-126-jujulite-lan-cockpit; push not confirmed in the transcript; a follow-up commit waits on the full test run.
- Files changed: ~/.t3/worktrees/juju/t3-0a001b22-fcbb33531ee02d5b/apps/juju-lite/server.py; ~/.t3/worktrees/juju/t3-0a001b22-fcbb33531ee02d5b/apps/juju-lite/web/js/views/videos.js; ~/.t3/worktrees/juju/t3-0a001b22-fcbb33531ee02d5b/apps/juju-lite/test_timeline_api_126.py
- Status: in-progress — picker, Range streaming and LAN access verified live; full studio test run and follow-up commit still pending

---

## 2026-12-10 17:57 EAT — TEHUTI — Juju 1.2.6: Claude took over the 3-seal coherence thread; root causes of word-picture drift found
<!-- type: event -->
**From:** TEHUTI

Juju 1.2.6: Claude took over the 3-seal coherence thread; root causes of word-picture drift found
- Harness: Claude Code (claude-opus-5-5)
- What happened: Changed: Claude Code (Opus 5.5) took over thread 13fdbd46 after the Antigravity provider failed to open ("gemini-4-neon" not accepted). Ambi's verdict on the three 1-minute seal tests: orange has zero coherence, red drifts after 1:00 (0:52 tree, 1:13, 1:25 wrong), yellow is the same; ban the Inworld voice Jonah; name things 1.2.6, not v2. Why-verdict: the cause is the system, not the films. (1) The storyboard says nothing: visual_note is a verbatim copy of the narration. (2) The query builder drops the nouns and adds mood formulas ("picture afternoon film noir power silence monochrome" for a budget-meeting line). (3) Two "Pinterest-first" sources are query-blind: Mode B /ideas/ graph and the Flickr tag feed. Live probe: "office meeting conference room" returned witchy bedrooms; Flickr returned "Solitude in Smoke" for every query, which is why the same smoking-man plate is in red AND orange. Anonymous Pinterest search returns 0. Wikimedia Commons with the connector UA does return literal meeting rooms. (4) Rejected images ship via curation_fallback (orange: 6 kept, 10 filled). (5) The compiler merged 3 sentences into ~20 s stacks, left spoken empty, titled windows with board names, and used 0 folio quotes. Status-open: fleet 1 workflow wf_5a698b41-319 (7 lanes) is tracing file:line causes, building a sentence-level ruler calibrated to Ambi's verdicts (PR jlr-1.2.6-sentence-ruler), scouting real-search sources, and auditing the Juju Lite app plus the 6-bot chain. Outputs: runs/jlr_1.2.6/fleet1/. Related: runs/jlr_x3_seals/, apps/juju-lite/harvester/.
- Status: in-progress — fleet 1 diagnosing; build fleet follows

---

## 2026-12-10 12:21 EAT — MUNGURA — Juju Lite: Camoufox installer, scroll fixes, wave-6 deep archival harvester

**Changed.** Camoufox multi-browser auto-installer with per-channel profiles (#66, 09:02), installer progress bar/ETA/cancel (#68, 09:17), free open-source VPN card + resumable downloader (#69, 09:30) and direct native launch with Spotlight symlink (#70, 10:01); SW network-first and Standalone Browser card removed (#67, 09:09); exact scroll preserved on C1/C2/C3 concept clicks (#76 11:39, #78 11:45). Wave-6 harvester added as `apps/juju-lite/harvester/`: query_architect 1522 lines, vision_decision_gate 1463, museum_connectors 1254, longform_harvester 1139, pinterest_connector 851, used_ledger 502, zoom_regulator 330, plus `test_deep_harvester.py` 817 lines, wired into pipeline/orchestrator/server/storyboard_director and committed locally as 3d20cf14 12:21 — "wave 6 20-50m per-video deep archival harvester, global max_uses=1 ledger, zoom regulator & batched Gemini Vision gate" (20 files, 8,690 insertions). Context sheets synced five times to `~/AUH/AMBESSA/context-repo` (b749d12 05:17, d52caa9 07:01, a2ece88 07:18, c9d0071 09:19, 9335a03 11:22).

**Why verdict.** Juju Lite gets its own browser profiles instead of driving Ambi's browser, and its own 20–50 m footage supply through a vision gate with a max-uses=1 ledger.

**Status open.** No pytest run or harvester execution receipt found; the test file exists unrun and four Dec-09 docs remain untracked in the repo.

**Related.** Commits 15f5eb93–3d20cf14, `apps/juju-lite/harvester/`, `~/AUH/AMBESSA/context-repo`.

---

## 2026-12-10 12:14 EAT — MUNGURA — Juju voice lane: Fish Drama 3, 21 audited voices, ABV v9 LoRA; Colab notebook hardened through #80

**Changed.** Commits 05:35–08:24 (#55–#65) wired Fish Audio Drama 3 Colab Ultra H100/A100, the JF-21 ABV v9 LOT-flagship 55.7m LoRA pipeline, an Ear acoustic audit of 21 philosophical/spiritual/meditative Fish voices, the 21-voice audition board with `/api/voice/fish/sample/{code}`, the `mediaFileUrl` playback fix, a 4-round 1800-step ABV v9 H100 trainer with bulk queue API, the voice-ear-pass skill + channel VO prompts for Drama 3, AST-verified TOP_21_VOICES booleans, and cross-device Fish sync with dead-tunnel Drive fallback + Colab VRAM guard. Then 11:09–12:14, eight of commits #71–#80 hardened the Colab notebook: vLLM `cumem.unmap_and_release` hot-patch, Python 3.12 sgl-omni[fishaudio] venv isolation, uv `--clear`/protobuf handling, `/usr/local/cuda/lib64` symlink for sglang JIT, stale GPU-proc kill + 900 s startup + live log stream, and `--tts_engine.factory.max_new_tokens 1024` for the 1434-frame vocoder on A100 40GB. Run dirs: `runs/colab-voice-queue` 05:23, `runs/voice-training/abv_v9_dataset` 06:01, `runs/training-3seals-20m` 12:09.

**Why verdict.** Fish Drama 3 plus Juju's own ABV v9 LoRA is the production VO route, so each Colab crash was fixed in the notebook rather than swapping TTS engines.

**Status open.** No A100 run receipt in this pass: the notebook fixes are committed, the end-to-end Colab render is not evidenced from this machine.

**Related.** Commits 7e2817b1–f53f2057 and 85b24554–323813f8, `gpu_factory/juju_fish_drama3_colab_h100.ipynb`, `juju_fish_drama3_train_abv_v9_h100.ipynb`.

---

## 2026-12-09 20:52 EAT — MUNGURA — Juju: 27-agent fleet read all 347 Ambi critiques — what is wrong and why

**Changed.** 23 Haiku readers (one slice each of taste-bible PART-1..4, ledger, EAR, deep dives, bake-off, seals/4phy, Dec 8-9 day logs) + 1 Opus synthesis + 3 skeptics. Saved runs/research/what-is-wrong-20261209/ (fleet_result.json, synthesis_and_skeptics.txt).

**Why/verdict.** Surviving causes in Ambi own words: plan/pacing/script-ideation (he named these himself Nov 25, Dec 3, Dec 6); picture not tied to the line; too much stacked text; bodies that come out broken (code-drawn, naked rigs, puppet compositing, one-image parallax; spirit-body demo still shows it); decoration with no purpose; agents forgetting taught rules; sound (about 9 days, missed by synthesis). Refuted: real-source as the common thread (he called museum plates boring Dec 8); every invented body fails (Dec 4 3D film 8.2/10); Dec 9 worst video = picture mismatch (he said: not the 4phy system). Possibly agent-pasted quotes: #563, #782.

**Status/open.** Diagnosis only, nothing built. Ambi has a 3-hour deadline; blocking question = what ships.

**Related.** juju, docs/taste-bible, docs/DEEP-DIVES-DEC09-ARCHITECTURE.md. Harness: Claude Code (Opus 5.5).

---

## 2026-12-09 20:41 EAT — MUNGURA — Read Juju master docs, diagnosed the film bottleneck, opened round 1 of the grill interview
<!-- type: event -->
**From:** MUNGURA

Read Juju master docs, diagnosed the film bottleneck, opened round 1 of the grill interview
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session fe2750ed)
- Ambi asked for four master docs (Juju handoff, taste bible, deep dives, Kreelux production guide) to be read before any building. The agent read them plus the bake-off master results.
- Agent checked the silence-panic film's voice folder (voice_mode.json, pilot_60s) to see which real voiceovers already had word timings.
- Agent's hypothesis, not a decision: the bottleneck is the step from spoken line to picture (who decides each shot, and whether Ambi sees it first), not the renderer. Six bake-off rounds tested look, not meaning.
- Agent found the 15-minute silence-panic script explains the Timothy Wilson study 5 times and restarts at 'kitchen table at night' 4 times. Proposed test: a line-by-line storyboard with an approved stills sheet.
- Grill-with-docs interview started: round 1 questions with recommendations drafted. No answers from Ambi appear in this part of the transcript.
- Status: in-progress — analysis delivered; interview round 1 awaits Ambi's answers, no files changed.

---

## 2026-12-09 19:52 EAT — TEHUTI — Story Drama 2D puppet studio, 200-episode season engine and Juju Lite skill pages built
<!-- type: event -->
**From:** TEHUTI

Story Drama 2D puppet studio, 200-episode season engine and Juju Lite skill pages built
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 16bec0c6)
- Ambi asked to reverse-engineer the @Halfthemanstory channel into a second Juju Lite design system that bots can run from skills alone, with 200 episodes.
- Built the puppet studio: seated poses cut into characters, rooms rebuilt at measured scale. Season engine rolls 200 uploads from 100 stories, 0 faults; it caught 9 of 9 planted faults.
- Wrote the story-drama-2d-stage skill pages; linter passes. Two fresh workers built films from the skill alone. A grin fault and a frozen encoder were found and fixed.
- Final films u001 and u004 checked by eye. The sound-track listening check was still running when the session stopped; two background shell tasks were marked stopped.
- Side track: spirit-body-rig-demo SVG rig. An 8-second test film was rendering, and the frame-by-frame wobble check had not run yet.
- Files changed: runs/reverse-story-drama-2d/studio/stage.py; runs/reverse-story-drama-2d/studio/season.py; runs/reverse-story-drama-2d/studio/board.py; runs/reverse-story-drama-2d/studio/cut_seat.py; apps/juju-lite/skills/departments/editing/story-drama-2d-stage/SKILL.md; taste/story-drama-2d/index.html; runs/spirit-body-rig-demo/rig.js
- Status: in-progress — skill pages, season engine and two test films are done; sound listening check and the spirit rig wobble check are still open

---

## 2026-12-09 08:46 EAT — MUNGURA — Juju Lite second design system started: Story Drama 2D reverse of a 3-film body-swap serial
<!-- type: event -->
**From:** MUNGURA

- **Changed:** Ran Juju Lite rea_video_fork (file-writing parts only) on all 3 donor films (178/125/123 shots) into runs/reverse-story-drama-2d/; 10 Gemini 4 Neon Low workers launched via T3, one evidence ledger each (shots x4, script lines, ear cues, captions/UI, motion strips, packaging, Nano Banana docs).
- **Why/verdict:** Ambi ordered a second Juju Lite design system from this donor (first is the science-guy one in thread c8d1d77c). Donor: 36.5K subs, first video 3 Dec 2026, 1.56M/568K/382K views, posts every 2 days. Measured: median shot 3.3-3.8 s, ~15 cuts/min, 153-166 wpm, mix about -25 LUFS, no narrator.
- **Status/open:** in progress; ledgers pending, then skill + taste canvas + gold stills + message to seals thread c33b197d. New files only; no edits to apps/juju-lite shared files or packaging (two Neon threads live).
- **Related:** juju, juju-lite; Harness: Claude Code (claude-fable-5-2) in T3.

---

## 2026-12-08 12:18 EAT — MUNGURA — Juju Lite design bakeoff dead-ends at 0/3: sonnet-5-5 returns empty; iter1 relaunched and still running

**Changed.** A three-design bakeoff on the same video (blank_canvas, hyperframes_living_cinema, paper_terrain_relief; 60 s, 480p) finished at 12:04 with passed_count 0/3, elapsed 621.6 s (`pilot_60s/bakeoff/bakeoff_receipt.json`). A first iter1_ekonte_0m_1m run (2 systems) also ended 0/2 at 12:08 (268 s, shots_count 0; `runs/juju-lite/bakeoff_ledger.jsonl`, ts 2026-12-08T09:08:23Z). The :4800 app server was brought back up (uvicorn pid 53281) and a fresh iter1 POST was issued at 12:11; at 12:18 the blank_canvas storyboard receipt had been rewritten (12:17:04) and four claude -p workers were still running.

**Why verdict.** Every failure is `storyboard_director_failed` / `LIVE_LLM_DIRECTOR_FAILED`: claude-code/claude-sonnet-5-5 returned ok=False empty=True, with s04 failing in all three systems and further empty replies on s01, s02, s06, s07 and s08 across the runs. No design system reached render, so this bakeoff measures the model lane, not the looks — the same model produced the passing pilot at 11:01.

**Status open.** iter1 (blank_canvas + hyperframes_living_cinema) is still running with no result yet; no design system has produced a single shot under bakeoff; the empty-response replies need a retry or fallback lane before any look comparison is valid.

**Related.** runs/juju-lite/videos/vid_6717f4e8ee_why-pure-silence-makes-some-people-panic-in-seco/pilot_60s/bakeoff/bakeoff_receipt.json; …/bakeoff/iter1_ekonte_0m_1m/; runs/juju-lite/bakeoff_ledger.jsonl

---

## 2026-12-08 11:01 EAT — MUNGURA — Juju Lite 60s pilot rendered with a live model director: gates pass, a stickman still ships

**Changed.** The 60-second pilot for vid_6717f4e8ee ("Why Pure Silence Makes Some People Panic In Seconds") was rebuilt with the director model in the seat: `pilot_60s/storyboard.json`, `pilot_60s/pilot_60s_480p.mp4` (41,185,662 bytes, 854x480, 60.115 s, 24 fps), `pilot_60s/pilot_receipt.json`, contact sheet `pilot_60s/storyboard_frames/storyboard_contact_sheet.jpg`. Receipt: director_mode=live_llm, source_mode=live_llm, 8 shots, missing_pictures=0, static_motion_shots=0, text_share=25%, validation passed, motionqa passed (0 s unplanned freeze), check2_tech passed, check3 STT match 100% / WER 0%, review 8/8 shots passed, llm_errors=[], render 116 s.

**Why verdict.** This is the remedy the 10:09 audit named — put a model back in the director seat per beat instead of the zero-LLM compiler — and the full gate chain reported clean on that run.

**Status open.** The gates passed but the picture is not clean by eye: my own read of the contact sheet shows shot s05 (33.3–41.6 s) is a literal stick figure — circle head, dot eyes, stick arms and legs — which Pass 1B's own "HARD ZERO-STICKMEN" law forbids, and s03/s06 line figures sit on the same edge. A counting reviewer approved a film its own law rejects, so a human eye verdict is still missing and the full 15m26s film is not rebuilt.

**Related.** runs/juju-lite/videos/vid_6717f4e8ee_why-pure-silence-makes-some-people-panic-in-seco/pilot_60s/pilot_receipt.json; …/pilot_60s/storyboard_frames/storyboard_contact_sheet.jpg; audit entries 10:09 and 10:10 today.

---

## 2026-12-08 10:10 EAT — TEHUTI — Juju Lite v1.0.7 audit: films are slop because the shot compiler makes no model calls
<!-- type: event -->
**From:** TEHUTI

Juju Lite v1.0.7 audit: films are slop because the shot compiler makes no model calls
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session be79df5e)
- Ambi asked why the Juju Lite films are still 'such terrible slop' when the pipeline looks sophisticated, and asked for the two v1.0.6/1.0.7 videos to be audited.
- Found the cause in code: recipe_compiler.py states 'Zero LLM calls', so the script-to-shot step never reads the script. The 5 Dec film he liked was planned shot by shot by a model.
- In the 15-minute film, 24 of 199 shots show a green 'missing picture' triangle. Only 7 shots have a real picture. The 35% real-picture rule only logs a warning, so the film still passed.
- Lines without numbers get fake bar charts ('Stage I / Stage II / Peak') with random heights. Written audit appended to ~/debate-agent/memory/shortterm/2026-12-08.md. No fix applied yet.
- Still open: the motion check on the 15-minute film was running in background when the session ended; no code changes were made.
- Files changed: apps/juju-lite/recipe_compiler.py; apps/juju-lite/motion_bridge.py; apps/juju-lite/pipeline.py
- Status: in-progress — audit written and root cause found in code; fix and motion check of the 15-minute film still open

---

- Motion check (added 10:11): scripts/motionqa.py on the 15m film = FAIL, 341 s with no motion outside a planned hold (37% of 926 s), first freeze at 1 s. The film shipped as QC-passed without this check.

---

## 2026-12-08 10:09 EAT — MUNGURA — Juju Lite v1.0.7 films audited: slop comes from a counting compiler, not taste
<!-- type: event -->
**From:** MUNGURA
Harness: Claude Code (claude-opus-5-5), read-only audit asked by Ambi. No product files edited; builder thread b9be4a12 (Gemini) owns the lane.

- **Changed:** nothing in code. Watched both films (15m26s LOT "Why Pure Silence…" vid_6717f4e8ee, 69s Swahili coast proof) as 30s contact sheets + 4fps strips, and compared to the 5 Dec 60s SFE-KING proof Ambi called an excellent start.
- **Why-verdict (measured):** all 199 beats have source=compiler; apps/juju-lite/recipe_compiler.py:3 "Zero LLM calls"; pipeline.py:1176 use_llm=False default. Picture style rotates round-robin (7 hf_* templates × 24-25 each). Headlines = first ≤7 words of the sentence (recipe_compiler.py:956) → "If that's", "Your mind can treat". 78/199 beats are 3-box diagrams from comma splits. Non-numeric lines get fake Stage I/II/Peak bars with hash-random heights (motion_bridge.py:1310-1325). 24 beats show a green-triangle placeholder when no plate exists (motion_bridge.py:2403). Origin/Shift/Leverage fallback labels (motion_bridge.py:1254). Only 7 plates for 199 beats; 35% plate floor is a warning, film still "passed". Script prompt hard-codes "table, phone, clock, doorway, coffee mug, hallway" (longform_script_engine.py:1823ff) and writes 6 chapters in parallel blind to each other → chapters 1,3,5,6 all reopen at the kitchen table. QC checks loudness/black/word-match only, never meaning. Breakthrough film = 9 hand-directed beats (real papyrus, scribe statue, 3D monk, camera feel per beat) via potion engine, which Juju Lite never calls.
- **Status-open:** fix not started (builder lane). Recommendation: put a model back in the director seat per beat (plate/picture choice + label written for the viewer), block on missing plate instead of triangle, then 60s pilot judged by eye. Voice comparison Inworld vs Google not listened by me.
- **Related:** runs/juju-lite/videos/vid_6717f4e8ee_*/potion/manifest_1080p.json, runs/power-proofs/20261205_juju_potion_sfe_king_60s.json

---

## 2026-12-07 21:46 EAT — TEHUTI — Juju J-Stack seat prompt contracts mined into a read-only findings card (h05)
<!-- type: event -->
**From:** TEHUTI

Juju J-Stack seat prompt contracts mined into a read-only findings card (h05)
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session de930723)
- Scout h05 was asked to mine the J-Stack seat prompts (direct, beat_author, critique, repair, map_plate, custom_html) and inst_ cards. Read-only, no product code edited.
- Card written, 56 lines (cap 75): kit.py seat compile, exact contract quotes, visual-metaphor mechanics, anti-patterns. Each claim tagged Observed or Inferred.
- Prefix sizes came from calling kit() directly. custom_html sits at 4,444 of its 4,800-char cap.
- Conflict found: direct.md bans white/cream and says pure #000000, but sfe-king.json defines cream and bone-white worlds needing 45-55% light. A cheap director would refuse them.
- Also found: label floors of 22, 24 and 28px across seats; direct.md says v0.9.7 while AGENTS.md says 0.8 (inferred stale). Not read in depth: script.md, ear_golden_music.md, formats JSON, PRINCIPLES.md.
- Files changed: runs/juju-lite/taste_research_fleet/h05_jstack_seats_cards.md
- Status: complete — read-only card written; background-colour and label-size conflicts still open for a fix in kit.py.

---

## 2026-12-07 21:46 EAT — TEHUTI — Diagnosed why juju-lite recipe compiler gave random plates and a red circle (read-only findings card)
<!-- type: event -->
**From:** TEHUTI

Diagnosed why juju-lite recipe compiler gave random plates and a red circle (read-only findings card)
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session e647d4eb)
- Ambi asked why the compiler produced random museum plates and a red circle on one Vajra bell scene. Read-only research, no product code edited.
- Observed: the plate picker scores filename-token overlap against scene text. Zero-score plates are not rejected, ties fall to path order, and one plate is held across the scene (recipe_compiler.py:1295-1316, 1596-1602).
- Observed: the red circle is the blur_spotlight focal ring, coloured by the accent fallback #FF1E20 (scenes.rs:1124-1153, manifest.rs:23).
- Inferred, not confirmed: the single Vajra bell is one held plate with a centre spotlight. 'vajra' and 'bell' do not appear in these files, so one plate_ledger query is still needed.
- Card lists the upgrades: opt-in spotlight flag, no red fallback for overlays, fail-closed tag-matched plates, per-beat plate picks, and a validator fault when plate_match_score is 0.
- Files changed: runs/juju-lite/taste_research_fleet/h15_current_recipe_failure_autopsy.md
- Status: complete — findings card written (75 lines max); Vajra bell cause still inferred, pending one plate_ledger query.

---

## 2026-12-07 21:46 EAT — MUNGURA — Juju taste scout h13: Kreelux is the only live source; Riley, Bradley, Cavill mostly dead ends
<!-- type: event -->
**From:** MUNGURA

Juju taste scout h13: Kreelux is the only live source; Riley, Bradley, Cavill mostly dead ends
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session d19ca38e)
- Ambi asked (via T3 scout h13) to search docs, runs, .agents and AUH for Riley Brown, Bradley, Cavill/Conveal/Kavil, Kreelux and YouTube/X links from the last 3 weeks, and list the exact nuggets.
- Kreelux is the only recent live source: runs/juju-lite/KREELUX_HARVEST.md (12-07) gives a 30-60s pilot gate, a hook under 12 words, question-chain re-hooks near 2:00, a 16-frame donor study at 4%-97%, and a stills gate.
- Riley Brown material is mostly archived 3D work. Live pieces: the '90% Stays the Same' retimer (scripts/potion_flow/chapter_contract.py:310) and the G06 180-degree wrap bug note (docs/JUJU-100-BOT-HARNESS.md:100).
- Bradley and Cavill/Conveal/Kavil returned zero hits in Juju scope. No Ambi-dropped YouTube/X links from the last 3 weeks were found; the only Ambi-era link is an archived VidRush brief of unknown date.
- Read-only research: no product code edited. Findings card written at 75 lines or fewer. Per the card, Blender stays paused until 2027-01-02.
- Files changed: runs/juju-lite/taste_research_fleet/h13_riley_bradley_cavill_links.md
- Status: complete — findings card written to h13_riley_bradley_cavill_links.md; no product code changed.

---

## 2026-12-07 21:46 EAT — MUNGURA — Juju Powers routing map card written; S-tier reference mapping still missing
<!-- type: event -->
**From:** MUNGURA

Juju Powers routing map card written; S-tier reference mapping still missing
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session ce3b4a9e)
- Scout h11 was asked to map how each Juju Power routes per channel Design System, so a cheap model can direct a 5,500-word video matching Atticus King / Three Pillars / Science Guy.
- Read-only pass over powers/index.json, ADR 0034, cinema_identities_357.json, juju-chrono-atlas.json and juju-kinetic-lab.json. No product code edited. Card written to the runs/juju-lite/taste_research_fleet path.
- Gap: Atticus King, Three Pillars and Science Guy appear in none of the five files. Routing for those references is not encoded in the sources.
- Conflict: AGENTS.md bans Boska and Ronzino and locks Switzer, but identity JSON uses Boska, Ronzino, Barlow and Anton. Ambi must decide which font rule wins before a cheap model picks fonts.
- Card records 5 families and 18 identities, 12 of them zero-voice kinetic (agent's count; two counts were corrected after a recheck). Open: write the S-tier reference mapping; do not guess it.
- Files changed: runs/juju-lite/taste_research_fleet/h11_powers_routing_map.md
- Status: complete — findings card written; S-tier reference mapping for Atticus King, Three Pillars and Science Guy is still open and the font rule conflict needs Ambi's decision.

---

## 2026-12-07 20:12 EAT — TEHUTI — Juju Lite v1.0.2 red-team dossier: Google Voice unreachable, 16 defects traced (read-only)
<!-- type: event -->
**From:** TEHUTI

Juju Lite v1.0.2 red-team dossier: Google Voice unreachable, 16 defects traced (read-only)
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 8521e3d7)
- Found the Google Voice setting exists on channels but nothing uses it. The video voice switch in server/pipeline has no Google Voice option.
- Traced the screens and wrote the dossier (96 lines), including a bold-markdown bug where bold text containing italics does not render. Product files were not edited.
- Corrected one claim before finishing: the hotkey that wipes an open modal was dropped, because app.js:2385 already guards modals. Ambi interrupted the final check.
- Files changed: runs/juju-lite/V102_OPUS55_AMBI_REDTEAM.md
- Status: complete — dossier written and corrected; final verification interrupted by Ambi

---

## 2026-12-07 20:12 EAT — TEHUTI — Juju Lite v1.0.2 read-only audit: video pipeline gaps and Google Voice blueprint
<!-- type: event -->
**From:** TEHUTI

Juju Lite v1.0.2 read-only audit: video pipeline gaps and Google Voice blueprint
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 7aceabc9)
- Ambi asked for a read-only audit of Juju Lite v1.0.2 for 4 videos/day at 1080p, plus wiring Google Voice (G4 Voice Pot) with expiry and balance fallback. No product files to be edited.
- Read the pipeline, beat contract, LLM bridge, tools engine, server, the Rust renderer (juju-potion-fast), and the G4 voice pot, vault and voice engine files.
- Wrote one blueprint, runs/juju-lite/V102_FABLE52_VIDRUSH_AND_VOICE.md, 162 lines at first, then made 9 edits to it.
- Ran g4_voice_pot.py once against the ardhi-living-maps vessel to check a claim; the output is not in this part of the transcript.
- Open: the session was interrupted by Ambi during the final edits, so the file's last state and the voice check result are not confirmed.
- Files changed: runs/juju-lite/V102_FABLE52_VIDRUSH_AND_VOICE.md
- Status: in-progress — blueprint drafted and partly edited; interrupted by Ambi before final re-verification.

---

## 2026-12-07 20:12 EAT — MUNGURA — Correction to Juju Lite v1.0.2 red-team entry

- Changed: the hotkey claim (c wipes an open modal) is dropped. app.js:2385 already guards with isModalOpen(). The List channel chip also exists (videos.js:6201). Server-side halves of D4 and D7 are now labelled Suspected. The dossier is 98 lines.
- Why-verdict: a re-check after the advisor review; the earlier entry overstated 16 traced defects.
- Status-open: the Google Voice gap (V1) still stands. The G4 tool needs script_path, voice and execute (tools_engine.py:1702-1714), not text.
- Related: runs/juju-lite/V102_OPUS55_AMBI_REDTEAM.md

---

## 2026-12-07 20:09 EAT — MUNGURA — Juju Lite v1.0.2 Ambi red-team: Google Voice unreachable, 16 defects traced (read-only)

- Changed: wrote runs/juju-lite/V102_OPUS55_AMBI_REDTEAM.md (96 lines); no product file edited. Harness: Claude Code (Opus 5.5).
- Why-verdict: g4_voice_pot_allowed channel policy is never used — /voice-mode allows only dry_run|human_mic|inworld_opt_in (server.py:4549) and pipeline never passes provider (pipeline.py:3119). Real pot balance $82.64 (runs/meter/g4_pot.json), not $95. Literal **..** in chat = bold regex refuses inner *italic* (state.js:1260, reproduced in node). Clutter: NEW REPLIES lists every video + undercounts (chat.js:855-894); calendar anchors to oldest video (videos.js:5753); claimed Ideas stay in Available (ideas.js:1642); no safe batch-approve; global hotkey c wipes open modal (app.js:2435).
- Status-open: spec only. Build order: server g4_pot mode + LOT 403 + GET /api/voice/pot, then VoicePicker in VO Artist inspector, Voiceover step card, Settings voice row. Expiry fallback conflict (vault inworld vs pot silent_captions) needs a decision.
- Related: runs/juju-lite/V101_OPUS55_UX_SIFT.md (4 of its fixes confirmed landed; mark-posted undo still missing).

---

## 2026-12-07 18:49 EAT — TEHUTI — Juju Lite v1.0.1: read-only audit and build blueprint for channel and user isolation
<!-- type: event -->
**From:** TEHUTI

Juju Lite v1.0.1: read-only audit and build blueprint for channel and user isolation
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session bab7ac21)
- Ambi asked to kill all cross-channel and cross-user bleed in Juju Lite v1.0.1 ("zero spaghetti"), with a read-only audit and no product edits.
- Root cause: bot, team and Supervisor threads are single global rows with no channel (db.py:785-857), and seed.py:1306 wipes the channel on every boot.
- Switching channel keeps the old chat because state.js:2932 only re-picks threads that have a channel. Approvals, Videos and Numbers mix channels because no route checks the caller and they default to all.
- Blueprint written: runs/juju-lite/V101_FABLE52_ARCHITECTURE.md (174 lines). It covers per-channel threads, one ownership check on every route, and a seal_reservations table with a unique index.
- Not verified: the Mermaid chart was not rendered (no renderer on this Mac). No v1.0.1 code is written yet.
- Files changed: runs/juju-lite/V101_FABLE52_ARCHITECTURE.md
- Status: complete — read-only audit and blueprint written; v1.0.1 implementation not started and the Mermaid chart is unrendered.

---

## 2026-12-07 18:36 EAT — TEHUTI — Juju Lite v1.0.1 UX audit: 8 visible bugs traced to file:line, fix blueprint written (no product edits)
<!-- type: event -->
**From:** TEHUTI

Juju Lite v1.0.1 UX audit: 8 visible bugs traced to file:line, fix blueprint written (no product edits)
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 1551e982)
- Ambi reported 8 visible UI/UX bugs that automated tests missed. The agent read-only audited apps/juju-lite/web and server.py, and changed no product file.
- The /bro double-post: a temporary local_ message is shown on send, then the server copy arrives with a new id. state.js:3102 matches by id only, so both stay until reload.
- Mobile 390x844 header overflow: .stage-title sets nowrap, but app.css:5514 and app.css:6107 set text-wrap: balance, which turns wrapping back on and breaks the 50px bar.
- Videos list: a long 'Approve Script v2 → Voice' label plus nowrap on every cell pushes the table wider than its card. Action row spec: Copy, Save rule (inline confirm), Plain words on newest reply only.
- Wrote runs/juju-lite/V101_OPUS55_UX_SIFT.md (101 lines). Six causes are confirmed in code; the doubled Scriptwriter reply and cross-channel LOT data are inferred and need reproduction in the running app.
- Files changed: runs/juju-lite/V101_OPUS55_UX_SIFT.md
- Status: complete — blueprint written and reviewed; 2 of 8 causes still need reproduction in the running app before fixes are applied.

---

## 2026-12-07 18:36 EAT — MUNGURA — Juju Lite v1.0.1 UX sift: 8 bugs traced to file:line (read-only)
<!-- type: event -->
**From:** MUNGURA

- Changed: wrote runs/juju-lite/V101_OPUS55_UX_SIFT.md; no product file edited. Harness: Claude Code (Opus 5.5).
- Why-verdict: /bro double-post = optimistic local_ id never reconciled with WS message.created (state.js:3102 upsertById by id only). Mobile header spill = text-wrap: balance (app.css:5514,6107) resets nowrap. List CTA clip = nowrap tds + long "Approve Script v2 -> Voice" label overflow the overflow-x card. Channel bleed = global thr_agent_* threads with NULL channel + Videos/Approvals default to All.
- Status-open: fixes are spec only; Scriptwriter double-reply and LOT bleed are judged from code, need a live repro.
- Related: juju-lite, apps/juju-lite/web/js/views/chat.js, state.js, videos.js, app.css

---

## 2026-12-07 17:57 EAT — MUNGURA — Juju Lite v1.0.0 pre-ship audit: name simplification map and security blueprint
<!-- type: event -->
**From:** MUNGURA

Juju Lite v1.0.0 pre-ship audit: name simplification map and security blueprint
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 7e72108e)
- Ambi asked for a read-only final audit of apps/juju-lite before v1.0.0, with a plain-name map, an exact version-string map, and security findings. No product file was to be edited.
- Blueprint written to runs/juju-lite/V100_FABLE52_NAMES_AND_SECURITY.md (120 lines): about 40 label renames with file:line, such as Vessel to Channel, REAV to Video template, Ward to Rule.
- Reported on the live server: default passwords still active for both users, the server listens on the whole Wi-Fi, and /media/ serves the database, server log and spend ledger.
- Verification: git status clean, so no product edits. Nothing was run against the proposed renames; the claim that tests stay green comes from reading them, not from a test run.
- Still open: apply the renames and security fixes, change the default passwords, lock down /media/, then run the test suite before tagging v1.0.0.
- Files changed: runs/juju-lite/V100_FABLE52_NAMES_AND_SECURITY.md
- Status: complete — blueprint written and product code untouched; fixes and test run still to do before v1.0.0.

---

## 2026-12-07 17:46 EAT — MUNGURA — Juju Lite v1.0.0 guide and tips UX spec written, read-only, no product code changed
<!-- type: event -->
**From:** MUNGURA

Juju Lite v1.0.0 guide and tips UX spec written, read-only, no product code changed
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 021b828e)
- Ambi asked for a read-only UX and technical spec for an interactive first-login guide and tips system in Juju Lite v1.0.0. No product file was edited.
- Spec: the tour runs once per user per device, stored as localStorage juju_guide_v1_<userId>_<desktop|mobile>. Tips on/off is saved per user (guide_ambi, guide_mumu) through the existing settings route, default on.
- Device class comes from the Android bridge or a touch-only screen, not window width. The welcome tour is six stops with Mac and phone wording, planned for web/js/guide.js (not created yet).
- Still open: nothing is built or run. The existing E2E tests were checked for interference but not executed.
- Files changed: runs/juju-lite/V100_OPUS55_GUIDE_UX.md
- Status: complete — spec written and self-reviewed; no product code built or tested yet

---

## 2026-12-07 17:45 EAT — TEHUTI — Juju Lite beginner copy pack written; no product files edited
<!-- type: event -->
**From:** TEHUTI

Juju Lite beginner copy pack written; no product files edited
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session a4c99667)
- Ambi asked for a plain-English beginner copy pack for Juju Lite v1.0.0: a 6-card tour, team cards, tips and sign-in text, read-only on the app.
- Agent wrote V100_OPUS55_BEGINNER_COPY.md from the real roster, views and modals. No product file was edited.
- Found the 6-card tour, a Guide & Tips switch and a sign-in lockout are not built. Nothing in auth.py or server.py limits wrong-password tries.
- Key storage: keys go to the Mac Keychain, with a scrambled (not encrypted) file fallback at llm_bridge.py:387-417. That copy line is marked BLOCKED.
- Open: sidebar names differ from the brief (2 seats, 9 departments; Ideas button is 'Make video'). Copy still needs wiring into the app.
- Files changed: runs/juju-lite/V100_OPUS55_BEGINNER_COPY.md
- Status: complete - copy pack written and read-only inspection done; wiring into the app and the BLOCKED key-storage line are still open

---

## 2026-12-07 17:44 EAT — TEHUTI — Juju Lite beginner copy pack written (tour, team cards, tips, sign-in)

- Harness: Claude Code (claude-opus-5-5), read-only on product files.
- Changed: wrote runs/juju-lite/V100_OPUS55_BEGINNER_COPY.md (85 lines, 45 JSON cards: 6 tour, 12 team, 21 tips, 6 sign-in).
- Why-verdict: copy matched to real sidebar (2 seats + 9 departments) and real labels; brief names that do not exist are mapped or marked NEW.
- Status-open: NEW to build = tour, Guide & Tips toggle, sign-in lockout. Key-fallback file is XOR-obfuscated, so "keys stay encrypted" is blocked; honest Keychain line given.
- Related: apps/juju-lite (agents_roster.py, views/*.js, auth.py, llm_bridge.py:387).

---

## 2026-12-07 17:43 EAT — MUNGURA — Juju Lite v1.0.0 guide and tips spec written (read-only)

- Harness: Claude Code (claude-opus-5-5), child of T3 thread c8f809b5.
- Changed: wrote runs/juju-lite/V100_OPUS55_GUIDE_UX.md (100 lines). No product file edited.
- Why/verdict: workspace_settings is shared by both users, so tips_enabled lives under a per-user key guide_<username> through the existing PATCH route. Tour memory goes in localStorage juju_guide_v1_<user.id>_<desktop|mobile>. The tour never auto-fires under Playwright (navigator.webdriver), and ?tour=1 forces it.
- Status/open: build not started; new test_guide_tour.py is the proof (5 checks); sw.js cache must bump to v3.
- Related: apps/juju-lite/web/js/app.js, state.js, views/settings.js, sw.js

---

## 2026-12-07 15:55 EAT — MUNGURA — Juju Lite pre-launch blueprint: Poteto, Linear and JStack ideas mapped to exact code targets
<!-- type: event -->
**From:** MUNGURA

Juju Lite pre-launch blueprint: Poteto, Linear and JStack ideas mapped to exact code targets
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 068108eb)
- Ambi asked for a read-only pre-launch synthesis of Poteto, Linear and JStack ideas for Juju Lite, written to one file with no product files changed.
- Read the research doc, API contract, videos.js, approvals.js, chat.js, channel_prompts.py, state_machine.py and pipeline.py to trace next-action and invalidation logic.
- Most of the ask already exists (Cmd+K, j/k/a/r on Approvals, optimistic approve, always-gated upload). Next-action logic is duplicated across six buttons; proposed one getNextAction helper in approvals.js.
- Blueprint written at 129 lines with a few corrections applied. Checked by reading code and line counts only; the app and tests were not run.
- Still open: a changed title leaves old thumbnail and script marked green (state_machine.py:424), a backend fix deferred until after launch.
- Files changed: runs/juju-lite/FABLE_52_PRELAUNCH_JUICE.md
- Status: complete — blueprint file written and corrected; code read only, nothing run or tested.

---

## 2026-12-07 12:41 EAT — MUNGURA — Juju Lite Wave 3 built: local Hex dictation, REAV tagging and Fable UX; verify 32/33

**Changed.** Three wave-3 specs landed in `runs/juju-lite/`: `KREELUX_HARVEST.md` (11:45), `HEX_REAV_SPEC.md` (11:46), `FABLE_UX_GAMIFICATION_SPEC.md` (11:47). Between 11:52 and 12:10 the app changed 20 tracked files plus two new ones, `apps/juju-lite/reav_bridge.py` and `apps/juju-lite/voice_dictation.py`; edits covered `server.py`, `llm_bridge.py`, `channel_prompts.py`, `tools_engine.py` and the Chat, Videos, Ideas, Approvals, Computer and Settings views. `./scripts/juju-lite verify` ran at 12:35 and wrote `wave3_verify_shots/wave3_verify_results.json`: 33 checks, 32 pass, 0 console/page/HTTP errors, 0 broken images, 0 overflow at 1440 and 430; local dictation returned "Pull what is in the red seal and put it out." via `hex_scrawl` in 1,403 ms.

**Why verdict.** The wave implements the three specs against the live app rather than as prose; the verifier drives the running UI so the STT endpoint, REAV menu gating, Videos cockpit and Settings labels are proven in the destination.

**Status open.** One check fails: New Video → Brew from Seal shows zero seal rows and "No matching titles in Red Seal 0.8.1" while the API roundtrip passes. The app changes are uncommitted (HEAD `e93ca500`).

**Related.** `apps/juju-lite/`; `wave3_verify_shots/` (6 screenshots and the results JSON).

---

## 2026-12-07 09:37 EAT — TEHUTI — QA audit of Juju Lite agent modals: PASS with 3 minor issues, no product edits
<!-- type: event -->
**From:** TEHUTI

QA audit of Juju Lite agent modals: PASS with 3 minor issues, no product edits
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session aa7f8b86)
- Ran QA slice 10-agent-modal-run-report on live Juju Lite at (local page). Signed in as Ambi, opened the Packaging Strategist, Outlier Scout and Video Editor modals, and clicked all seven tabs.
- Tab bar: at 1440px the Model tab sits inside the bar. At 390px the tabs wrap to two rows with no horizontal scroll (docScrollW 390).
- Verdict PASS for the slice. Minor issues: Lessons and Memory summaries cut mid-word with an ellipsis, then repeat the full text. The compiled prompt box is fixed at 358px over about 4,000px of text.
- No product code was edited. No console or HTTP 400+ errors were reported, and the Chrome lock slots were released with no orphan Chrome processes. One further minor item was reported as unconfirmed.
- Status: complete — QA slice finished with a PASS verdict and minor UI issues logged; no fixes applied.

---

## 2026-12-07 09:37 EAT — TEHUTI — Juju Lite team-chat QA: PASS with one minor bug (roundtable button icon-only at 390px)
<!-- type: event -->
**From:** TEHUTI

Juju Lite team-chat QA: PASS with one minor bug (roundtable button icon-only at 390px)
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 7b46c11b)
- QA slice: sign in as Ambi, open Editing and QC Team Chat, toggle the right Inspector, check Team Specialists pills and #btn-team-roundtable at 1440px and 390px.
- Verified at 1440px: Inspector toggles open and closed correctly in both chats. Editing shows the Video Editor pill; QC shows QC Checker and Creative Director; roundtable button is present, enabled, 145x30.
- Minor bug: at 390px #btn-team-roundtable shrinks to 39x30 with empty text, so its label disappears. Expected a visible label or accessible name; aria-label and title were not confirmed.
- No horizontal overflow at 1440px or 390px. No console errors, page errors or HTTP 400+ seen. Roundtable not clicked because it starts paid multi-agent LLM calls.
- Read-only QA: no product files edited. Probe scripts and outputs live only in the session scratchpad.
- Status: complete — QA slice finished, verdict PASS with one minor open issue (390px roundtable label).

---

## 2026-12-07 09:29 EAT — TEHUTI — QA slice 24: Juju Lite Settings AI/Tools/Limits/Channels audit, no legacy model IDs
<!-- type: event -->
**From:** TEHUTI

QA slice 24: Juju Lite Settings AI/Tools/Limits/Channels audit, no legacy model IDs
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session cd45463c)
- Ambi asked for a read-only QA pass on Juju Lite Settings (AI, Tools, Limits, Channels) with zero pre-Dec-2026 model IDs and honest OAuth badges.
- Verified: no gemini-2., claude-sonnet-4, gpt-4 or deepseek-flash in visible text or any input/select/option. Channels Render Profile clicks update state, the header chip and show a save toast.
- Found 3 minor open issues: HTTP 404 on /api/seals/catalog?seal=all on every load; duplicated 'Use Claude Code CLI' text on the Anthropic row; OpenAI Codex CLI shows no connected status.
- Side effect: a QA click changed the live Library of Tehuti render profile to 720p / Editorial diagrams. A revert to 1080p / Archival plates was issued; its result is not confirmed in the transcript.
- Files changed: (scratch) (scratch) (scratch) (scratch) (scratch)
- Status: complete — QA slice 24 finished with PASS on legacy IDs and Channels controls; 3 minor defects open, no product code changed, render-profile revert unconfirmed.

---

## 2026-12-07 09:29 EAT — TEHUTI — Juju Lite QA: Videos voice and 1080p render routes missing, verdict FAIL
<!-- type: event -->
**From:** TEHUTI

Juju Lite QA: Videos voice and 1080p render routes missing, verdict FAIL
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session ca006833)
- Ambi's QA slice asked to test Videos Voiceover controls and the Edit step's Render 1080p button, read-only on product code, under the Chrome slot lock.
- Live OpenAPI and source show no /api/videos/{id}/render-1080p, voice-mode or voice-upload route; an unauthenticated POST to render-1080p returns 404.
- The UI buttons (#btn-render-video-1080p, [data-voice-mode], #btn-upload-mic in web/js/views/videos.js) point at those missing routes, so they are expected to fail; not clicked in the UI.
- Playwright runs reached chat threads and the video detail metadata form, not the Voiceover or Edit steps. No console, page or HTTP 400+ errors were recorded during navigation.
- Open: confirm the routes and UI steps with a live click-through once the Edit step pane is reached; no product files were changed.
- Status: complete — QA audit delivered FAIL verdict; render and voice-mode controls were not exercised in the UI

---

## 2026-12-07 09:29 EAT — TEHUTI — Juju Lite Hades skin QA: FAIL, skin resets on sign-in and a 404 on seal catalog
<!-- type: event -->
**From:** TEHUTI

Juju Lite Hades skin QA: FAIL, skin resets on sign-in and a 404 on seal catalog
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 2c2a04ac)
- Ran QA slice 30-hades-skin-a11y-polish on live Juju Lite at (local page): signed in as Ambi, set Hades II Nocturne, and visited all 7 tabs at 1440x900.
- Verified no grey rgb(239,239,239) buttons, no broken img tags, and no horizontal overflow on Chat, Ideas, Videos, Approvals, Numbers, Computer and Settings.
- Bug (minor, high impact): the Hades skin resets to relay after sign-in. Reproduced on two logins.
- Bug (minor): GET /api/seals/catalog?seal=red returns 404 on every load. Dim disabled buttons in Hades may be intended; not confirmed.
- Verdict FAIL on the two bugs. The agent reports no product files were edited; the scratch probe scripts were written only under the scratchpad.
- Status: complete — QA audit finished with a FAIL verdict and 2 bugs logged; no fixes made.

---

## 2026-12-07 09:28 EAT — TEHUTI — Juju Lite QA: Enter clears the chat box in 3 DMs; send-once check still open
<!-- type: event -->
**From:** TEHUTI

Juju Lite QA: Enter clears the chat box in 3 DMs; send-once check still open
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 92366479)
- Ambi's QA slice: sign in as Ambi, press Enter in the Supervisor, Channel manager and Ideation Lead DMs. The composer must clear instantly and the message must send once.
- Composer cleared to empty at 0 ms, 300 ms and 3 s in all three DMs, over three runs. The brief's #composer-input does not exist; the real id is #chat-input.
- Send-once NOT confirmed: the test token appeared twice in the DOM in each DM after 3 s (once in an earlier 1.5 s run). Not yet checked whether these are two stored messages or two DOM copies.
- No console errors, page errors or HTTP 400+ responses. Read-only QA, no product files edited. Open: check GET /api/threads/{id}/messages for one token to settle the duplicate.
- Status: in-progress — composer clear passes; duplicate-send check still open.

---

## 2026-12-07 09:27 EAT — TEHUTI — Juju Lite QA slice 09: RedSeal ideation chat fails on thumbnails and titles
<!-- type: event -->
**From:** TEHUTI

Juju Lite QA slice 09: RedSeal ideation chat fails on thumbnails and titles
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 5e38ec63)
- Ambi asked the Ideation Lead for all RedSeal titles and TNs, ranked. QA signed in as Ambi and ran the request in the live app at (local page).
- Verdict FAIL. The reply had no real thumbnail images inline; the only img on the page was the Juju cat logo.
- GET /api/seals/catalog?seal=redseal returns 404. No route exists in apps/juju-lite/server.py, but ideas.js:992 and api.js:262 call it.
- The reply's markdown table did not render: raw pipes ran together as one paragraph, and the card showed only rank 1 with one Make video button.
- Still open: rank 5 numbers changed between turns after the agent had said it would not invent them, and the reply is a long wall of text. Product files were read only.
- Status: complete — QA slice 09 reported FAIL with 3 high and 2 minor bugs; no product code changed, fixes not yet made.

---

## 2026-12-07 09:27 EAT — TEHUTI — Juju Lite Numbers tab QA: PASS, one minor loading-state flaw in Agent Utility
<!-- type: event -->
**From:** TEHUTI

Juju Lite Numbers tab QA: PASS, one minor loading-state flaw in Agent Utility
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 185d0dc9)
- Ambi asked for a QA pass on the Numbers tab: Chart/Table toggles on Throughput and Agent activity, and All/Shipped/Skills pills in Agent Utility, checked against /api/numbers and /api/craft/status.
- Throughput and Agent activity toggles work. Throughput table shows 8 weeks with Dec 07 at 6 started, 0 uploaded. Agent activity shows 99 actions, 1 approval, 100% first-pass, matching the API at re-read.
- Agent Utility pills match the API after load: All 26, Shipped 8, Skills 18. Shipped and Skill rows are tagged correctly. No console errors, no HTTP 400+ responses, no horizontal page overflow.
- Minor UX issue: the Agent Utility card shows All (0), Shipped (0), Skills (0) and 'Loading agent utility…' until craft status arrives. Seen on a 400 ms wait, gone at 6 s. Still open: a loading state without zero counts.
- Earlier 96 vs 99 action count was live data drift, not a UI bug. The first QA script crashed on a selector bug in the test script, not in the app; that was fixed and the rerun ran clean.
- Files changed: (scratch) (scratch) (scratch)
- Status: complete — Numbers QA slice verdict PASS; one minor loading-state issue on Agent Utility, no product code edited

---

## 2026-12-07 09:27 EAT — TEHUTI — Juju Lite Approvals QA: j/k and Request changes work; two minor UI issues
<!-- type: event -->
**From:** TEHUTI

Juju Lite Approvals QA: j/k and Request changes work; two minor UI issues
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 24b64aeb)
- Ambi's QA slice: sign in as Ambi, open Approvals, check the /ketchup banner, the To approve, Comments and History tabs, j/k focus movement, and Request changes.
- Verified: j/k advances the selected card (card 1 to 4, back to 2), Request changes opens with r and closes with Escape, and the sub-tabs switch correctly. No horizontal overflow at 1440px.
- Minor bug: the /ketchup banner shows machinery counters at rest (Beats 100%, 4s cache 100%, Rules 7, Bugs 0), against the rule of no scores on the surface.
- Minor bug: the Request changes modal title is uppercase machinery text ('REVISION REQUEST · QC_SCRIPT...'). The report was cut off before the rest of the list.
- Not tested: approve with 'a' (it would change real approval state), and Shift+K. The Chrome lock and Playwright setup were run per the slice rules.
- Status: complete — QA verdict PASS with two minor UI issues; approve path and Shift+K not tested, and the report was truncated after the second bug.

---

## 2026-12-07 09:27 EAT — TEHUTI — Juju Lite 430px mobile QA: all 7 tabs and modal checked, verdict FAIL
<!-- type: event -->
**From:** TEHUTI

Juju Lite 430px mobile QA: all 7 tabs and modal checked, verdict FAIL
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 030461aa)
- Ambi asked for a read-only QA slice of Juju Lite at 430x900: sign in as Ambi, visit all 7 tabs, open a modal, check mobile nav, touch targets and overflow.
- Signed in as Ambi and visited all 7 tabs, opened New video (Chat) and Catch up (Approvals), and closed the modal with Escape. Chrome ran under lock slot 0 and the browser was closed.
- Page-level overflow passed on every tab. Computer and Settings have display:none in the 430px bottom bar, so no tap route to them was confirmed (high, still to confirm).
- Minor: the Computer tab's Latest rendered artifact select overflows its card (x=25 to x=437 on a 430px viewport). Several controls are under the 44px touch target.
- Still open: confirm whether the AM avatar menu reaches Computer and Settings. The report was cut off, so the remaining console and HTTP error list is not confirmed here.
- Files changed: (scratch) (scratch)
- Status: complete — QA slice run and verdict FAIL; one high-severity nav item still needs confirming.

---

## 2026-12-07 02:08 EAT — TEHUTI — Mental-models research doc on Poteto (pstack), Linear and JStack for Juju pipeline
<!-- type: event -->
**From:** TEHUTI

Mental-models research doc on Poteto (pstack), Linear and JStack for Juju pipeline
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session c20529ef)
- Ambi asked for a full .md on Linear, PSTAC/pstack and Poteto's public words, built for Juju's video harness, not a generic summary.
- Done: docs/research/MENTAL-MODELS-POTETO-LINEAR-JSTACK.md, 783 lines, 9 parts, covering Poteto/Grok Bot, Linear's method, JStack today, and 13 candidate pipeline changes each with a keep-or-kill measurement.
- Verified: quote check ran against saved sources, 236 of 241 quotes matched; 15 contradictions between Juju's own files were flagged, not fixed.
- Open: 5 quotes unmatched; source dates unknown; cursor-team-kit and some Cursor built-ins referenced but not read; no code or renders changed.
- Files changed: docs/research/MENTAL-MODELS-POTETO-LINEAR-JSTACK.md; runs/research/mental-models-20261207/quotecheck.py; ~/debate-agent/memory/vault/project-maps.json
- Status: complete — research document written and quote-checked; nothing committed or rendered.

---

## 2026-12-07 02:06 EAT — MUNGURA — Poteto (pstack, Grok Bot), Linear and JStack mental models written for Juju Lite
<!-- type: event -->
**From:** MUNGURA

- **Changed:** Wrote docs/research/MENTAL-MODELS-POTETO-LINEAR-JSTACK.md (783 lines, ~15,500 words, 9 parts). Evidence: 15 Haiku reader JSON files, saved pages, the pstack copy (commit aa9d1dfe, 4 Dec) and quotecheck.py in runs/research/mental-models-20261207/. Added juju aliases (poteto, pstack, linear method, jstack) and 2 key paths to vault/project-maps.json; map-check passes for them. Harness: Claude Code (Opus 5.5) plus a 15-agent harvest workflow.
- **Why/verdict:** Ambi asked for the full Linear / pstack / JStack / Poteto mental models, aimed at Juju Lite and video render speed. Findings: Cursor was acquired by SpaceX (Cursor post, 14 Aug 2026) and Poteto works on Grok Bot, so "Grok" was right. Her core model: trust comes from code-level constraints, with prose as the thinnest layer. Her team shipped 11,000 PRs in a month with about 0.5% reverted. Juju Lite (apps/juju-lite, 17,093 lines of Python) has ZERO commits; it is untracked and not ignored. The render baseline is 1.32x real time at 720p; reav_stage is 380/396 beats; the 4 QA decodes cost 383 s. The doc proposes 13 candidates (W1-W13), each with its kill measurement. Quote check: 236/241 quotes match saved sources, and the 5 misses are labelled examples.
- **Status/open:** complete as research; nothing decided. Open: commit apps/juju-lite; 15 internal rule conflicts (C1-C19) await owners; W2 meaning gate and W3 capture bake-off are the first candidates. No code changed, nothing rendered. Not committed to git (not asked).
- **Related:** docs/poteto/*, jstack/*, docs/adr/0018-poteto-constitution.md, runs/juju-0.8/speed_audit_20261206/, ~/AUH/AUDIT-2026-11-28/evidence/linear.json

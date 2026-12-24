# Juju day log, newest first

Rebuilt 15:09 EAT, Thu 24 Dec 2026. Only entries whose title names Juju. Times are EAT (UTC+3). Logged by agents: evidence of what they report, not proof. Where two entries disagree, the later one wins and the older stays.

---

## 2026-12-24 12:22 EAT — MUNGURA — Juju Lite 1.5.10 to 1.5.12 shipped and live on :4800: How to Use Guide, auto-popping welcome guide, one Settings version pill

**Changed.** PR #309 at 10:31 (`c25e16818`) 1.5.10: visual How to Use Guide with 7 arrow screenshots under YouTube Guide plus remodeled spotlight tour (`web/js/views/how_to_guide.js`, `web/assets/how-to-guide/`). PR #310 at 10:43 (`b127cc7de`) 1.5.11: welcome guide auto-pops on open until turned off. PR #311 at 11:05 (`5beb83eeb`) 1.5.12: single Settings version pill, Seals version sync on every update (`seals_bridge.py`, `test_seals_version_sync_1512.py`), refreshed docs/skills/BRIEF. Server on :4800 restarted 11:05 and answers HTTP 200 with `1.5.12` in the page; `apps/juju-lite/VERSION` = 1.5.12. Context-repo Juju context sync rebuilt generated files at 09:06 (`2bc139b`) and 11:08 (`693f8fe`).

**Why verdict.** Each version merged through a PR, then the running app was checked by request rather than trusting the repo file alone.

**Status open.** Uncommitted tracked/untracked edits remain in the juju main worktree; no other live check was run beyond the :4800 page.

**Related.** `apps/juju-lite/VERSION`; `~/AUH/AMBESSA/context-repo` commits `2bc139b`, `693f8fe`; PRs #309–#311.

---

## 2026-12-24 12:21 EAT — MUNGURA — Juju Lite 1.5.6 to 1.5.9 shipped on main: Helium week merged, /7 taste engine, J-Stacked taste brain, chat Stop button

**Changed.** PR #305 merged at 07:52 (`ef2451ce3`, `b05bce884`): Juju Lite 1.5.6 — Yellow 2 AM voice, 11-Helium audit fixes, DeepSeek/model sync; this carried the fill_short change the 07:42 entry left uncommitted in worktree helium-156. Then PR #306 at 08:23 (`2c2be8b11`) 1.5.7: `/7` and `/make 7` shortcuts, 5-week click-pattern taste engine (`click_patterns.py`), fast 2-4 call Helium batch pipeline. PR #307 at 09:10 (`dc53254bb`) 1.5.8: J-Stacked cognitive taste kernel (`jstack_taste.py`), belief-flip chain, thumbnail punches, Juju Overlord AGENTS.md. PR #308 at 09:59 (`0923929ff`) 1.5.9: chat Stop button, Models and Every-step hub, mystical Yellow packaging, 12-agent taste wiring. All on main of `~/AUH/AMBESSA/intel/juju`, in sync with `origin/main` (github.com/AmbessaTrades/juju).

**Why verdict.** The 07:42 worktree change went out the same hour instead of sitting local, and each follow-up went through its own PR before merge.

**Status open.** Main worktree still carries uncommitted edits (33 modified tracked files — mostly skill packs, AGENTS.md, powers_state.json — plus untracked `systems/gpu_factory/`, `SealChannels/`, `bin/`).

**Related.** `~/AUH/AMBESSA/intel/juju`; PRs #305–#308; `apps/juju-lite/web/whats_new.json`; context-repo Juju context sync 09:06 (`2bc139b`).

---

## 2026-12-24 05:39 EAT — TEHUTI — Juju 1.5.6: chosen model reaches chat titles; reviewer faults fixed, not yet live
<!-- type: event -->
**From:** TEHUTI

Juju 1.5.6: chosen model reaches chat titles; reviewer faults fixed, not yet live
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 5826c313)
- Two fresh reviewers found three faults in the change. The two 'Helium' titles were written by the small stand-in model, so the title step ignored the chosen model.
- Each fault was fixed with a test. One new test caught a fourth bug. Review also flagged a creator skill POST that could overwrite a shared studio skill; the fix is in the same commit.
- Committed the 1.5.6 change in the helium-156 worktree (local commit only, not pushed).
- Helium drafted a full test film script in about 25 minutes. The writer was being taught to reach 21 minutes, and two readers were still checking the fixes.
- Files changed: worktrees/helium-156/apps/juju-lite/step_models.py; worktrees/helium-156/apps/juju-lite/model_door.py; worktrees/helium-156/apps/juju-lite/test_server_156.py; worktrees/helium-156/apps/juju-lite/title_checks.py
- Status: in-progress — fixes committed locally and tested in part; reviewer re-checks and live verification still pending

---

## 2026-12-24 04:47 EAT — TEHUTI — Juju 1.5.6 Helium door and per-step model settings built; not live, readers still checking
<!-- type: event -->
**From:** TEHUTI

Juju 1.5.6 Helium door and per-step model settings built; not live, readers still checking
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 5826c313)
- Helium door works: a plain Python process reached Gemini Helium low with no T3, no open chat and no API key. Per-step model menus and a per-person settings route (/api/step-models) were built and tested on the test client.
- Chat titles now use the chosen model and are read back before display. Real Helium low titles were checked, and a cover-word and reused-picture check was added after one broken title.
- Not verified yet: no live server, model or voice call ran in the build. Open handoffs: set voice_prefs:usr_mumu film_voice, and move tools_engine.py's old Inworld block to scope.inworld_open_for.
- Two fresh readers are still checking for leaks, money and breakage. Ambi's 'do it now' was not sent in this part.
- Files changed: worktrees/helium-156/apps/juju-lite/cinema_voice.py; worktrees/helium-156/apps/juju-lite/test_inworld_voice_156.py; worktrees/helium-156/apps/juju-lite/server.py; worktrees/helium-156/apps/juju-lite/test_title_pass_156.py; worktrees/helium-156/apps/juju-lite/title_checks.py; worktrees/helium-156/apps/juju-lite/cover_talk.py
- Status: in-progress — built and partly tested with stand-ins and real Helium titles; not live, readers and open handoffs remain

---

## 2026-12-24 02:51 EAT — TEHUTI — Juju 1.5.5: model visibility, Helium test plan, title checks in a worktree, nothing live
<!-- type: event -->
**From:** TEHUTI

Juju 1.5.5: model visibility, Helium test plan, title checks in a worktree, nothing live
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 5826c313)
- Ambi's title feedback: write the way a friend would say it, e.g. 'Your soul is back. So where did you go?' The cover rule blocked his best word, 'out of body'. The title writer should rearrange words several rounds for tension.
- Read-only traces: the Helium id is gemini-helium. No Antigravity provider exists in llm_bridge, and the Gemini CLI is not signed in, so Helium likely cannot run without paid calls (inferred, not tested).
- Built in worktree /worktrees/helium-156 (branch v156/helium-week, off origin/main): title_checks.py and its test file. They refuse rare words, bad lengths, repeats and used titles. Nothing is landed or live.
- Files changed: worktrees/helium-156/apps/juju-lite/title_checks.py; worktrees/helium-156/apps/juju-lite/test_title_checks_156.py
- Status: in-progress — helpers on menus, Helium and per-step settings still running; nothing live; needs Ambi's Inworld cap number

---

## 2026-12-23 23:01 EAT — TEHUTI — Juju save check and command blocks merged in PR 304; Hermes hook still needs one step
<!-- type: event -->
**From:** TEHUTI

Juju save check and command blocks merged in PR 304; Hermes hook still needs one step
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session acfd1e3f)
- Reviewer round 2 found six gaps, including an Antigravity hook that might approve every command. Fixed; all 14 checker tests pass and the reviewer's exact cases now behave.
- PR 304 opened, passed two fresh reviews after one more round of fixes to two bypasses, then merged into main.
- A six-hour-old .git/index.lock with no process holding it had blocked saves since 3 pm. Moved it aside after checking nothing held it.
- Save check is installed and refused a planted mistake. A command test was refused in a real Claude session; the Antigravity test was still running at the end.
- Open: Ambi must run `hermes --accept-hooks chat` once for Hermes to enforce the blocks. 152 recurring mistakes found, about 100 not blocked. GitHub checks are not running due to a billing limit.
- Files changed: contracts/corrections.json; AGENTS.md; ~/.hermes/SOUL.md; ~/.hermes/HERMES.md
- Status: in-progress — PR 304 merged; Antigravity test running and Hermes hook needs Ambi's one command

---

## 2026-12-23 22:54 EAT — TEHUTI — Juju: mistakes that came back are now refused on save and before the command, in every harness
<!-- type: event -->
**From:** TEHUTI

Juju: mistakes that came back are now refused on save and before the command, in every harness
- Harness: Claude Code (claude-sonnet-5-6)
- What happened: Changed: three weeks of chats, logs and fix notes (1,092 lessons) became contracts/corrections.json (152 rows) plus crates/juju-correct: ten checks on every save and four command refusals (Claude, Antigravity, Hermes once approved). Skill juju-correct; `scripts/juju-correct before <surface>` before showing anything. PR 304 merged; main at c688e991f. auh-guard no longer refuses text inside heredocs (tubeloop commit).
Why-verdict: Ambi's order that every correction becomes something that stops it repeating (method: Lauren Tan's /correct, cursor/plugins pstack). Only a few rows are fully held; most are listed with who should build the block.
Status-open: Hermes hook needs one approval in a terminal chat. GitHub checks cannot run (billing). A stale git lock had blocked saves in the Juju main folder since 15:01; moved aside. The private backup (tubeloop-private) skipped a save, over its size guard.
Related: Harness: claude-code (Sonnet 5.6).
- Files changed: juju/contracts/corrections.json; juju/crates/juju-correct/; juju/scripts/githooks/; juju/.claude/settings.json; juju/.agents/hooks.json; juju/AGENTS.md; ~/.hermes/HERMES.md; ~/.hermes/SOUL.md; ~/AUH/claude-mods/auh-guard/hooks/rules.ts
- Verification: 15 crate tests; replay over 250 commits and 93,027 past agent commands; planted mistake refused in the real repo; a real Claude run was refused; juju law lint 10/10.
- Status: complete: merged and switched on; Hermes approval and the unbuilt rows remain

---

## 2026-12-23 21:53 EAT — TEHUTI — Turn three weeks of corrections into a checker that blocks repeat mistakes (juju-correct)
<!-- type: event -->
**From:** TEHUTI

Turn three weeks of corrections into a checker that blocks repeat mistakes (juju-correct)
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session acfd1e3f)
- Ambi asked: mine the last 2-3 weeks of corrections and mistakes, turn each into a lesson, and make sure the agent can never repeat it (Poteto's pstack 'correct' approach).
- Mined about 1,300 back-and-forths and 154 admitted mistakes. Readers reduced 1,092 lessons to 153 recurring mistakes; only 27 were blocked before this work.
- Built juju-correct (Rust) on branch feat/never-twice: save check, command blocker, lesson table, skill pack. Replay over 250 saves; 14 tests pass; 10 break cases behave.
- Two fresh reviewers found holes (save check never switched on, blocker gaps); fixed. Pushed to origin/feat/never-twice. Not merged; not yet switched on for every chat. Second review still running.
- Files changed: ~/.t3/worktrees/juju/never-twice/crates/juju-correct/src/guard.rs; ~/.t3/worktrees/juju/never-twice/crates/juju-correct/src/rules.rs; ~/.t3/worktrees/juju/never-twice/crates/juju-correct/src/ledger.rs; ~/.t3/worktrees/juju/never-twice/crates/juju-correct/src/main.rs; ~/.t3/worktrees/juju/never-twice/crates/juju-skills/packs/juju-correct/SKILL.md; ~/AUH/claude-mods/auh-guard/hooks/rules.ts; ~/AUH/claude-mods/auh-guard/tests/guard.test.ts
- Status: in-progress — checker built and pushed to a side branch; awaiting final review before merge and switch-on

---

## 2026-12-23 20:56 EAT — TEHUTI — Juju films lane closed: film road landed in 1.5.5, test film parked
<!-- type: event -->
**From:** TEHUTI

Juju films lane closed: film road landed in 1.5.5, test film parked
- Harness: Claude Code
- What happened: undefined
- Status: undefined

---

## 2026-12-23 15:49 EAT — TEHUTI — Juju 1.5.5 film-picture fixes landed; Orange test film still being drawn
<!-- type: event -->
**From:** TEHUTI

Juju 1.5.5 film-picture fixes landed; Orange test film still being drawn
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 6d4f662a)
- Ambi asked the builder to fix the picture-matching rules for films. Fixes covered name mix-ups, 'of' names, rank words in titles, and closer-look crops that loosened pictures that already fit the screen.
- Each builder commit was checked against its test cases before landing. Eleven Sonnet helpers wrote and ran tests: 17 new name tests pass on the fix branch (13 fail on base). The builder landed 1.5.5 as PR 303 (merge 690fe58ad).
- A Mac restart and a T3 server restart stopped the Orange film run. It was restarted from the landed version and is still searching for its last picture lines, then sound and drawing.
- Disk fell to 18 GB free during the run; drawing needs 25 GB. Space was reported at 50 GB free later. The Orange film is not yet drawn or watched end to end.
- Open: the Red film (gJnWf8kQ1XE) may publish around 02:15 with nine book pages carrying made-up text. Ambi was told he can set it to Private in YouTube Studio. Ambi then asked the builder chat not to be woken again.
- Files changed: ~/.t3/worktrees/juju/films-aim/apps/juju-lite/cinema_look.py; ~/.t3/worktrees/juju/films-aim/apps/juju-lite/cinema_checks.py; ~/.t3/worktrees/juju/films-aim/apps/juju-lite/cinema_plan.py; ~/.t3/worktrees/juju/films-aim/apps/juju-lite/test_names_155.py; ~/.t3/worktrees/juju/films-aim/apps/juju-lite/test_film_150.py; runs/films_150/go_on.sh; runs/films_150/wait_big.sh
- Status: in-progress — fixes landed as 1.5.5; Orange test film still searching for pictures and not yet drawn or watched

---

## 2026-12-23 14:59 EAT — TEHUTI — Juju 1.5.5 landed: film name and round repairs, new-channel helper fixes, PR 303 merged
<!-- type: event -->
**From:** TEHUTI

Juju 1.5.5 landed: film name and round repairs, new-channel helper fixes, PR 303 merged
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 5826c313)
- Ambi asked to land the film name rules and round-keeping repairs (v155/both), plus new-channel fixes, then go live. Film head 3193a7654 then cd360049c: 75/75 names, film and going_on tests, planted faults 3/3.
- New-channel helper fixed: borrowed colour opens nothing in shelf tools; step-by-step film no longer takes covers from the colour it borrows. Test added in test_new_channel_153.py.
- Files changed: worktrees/channels-154/apps/juju-lite/llm_bridge.py; worktrees/channels-154/apps/juju-lite/pipeline.py; worktrees/channels-154/apps/juju-lite/test_new_channel_153.py

---

## 2026-12-23 14:52 EAT — TEHUTI — Juju Lite 1.5.5 live: new channel in four answers, films no longer stop for a few lines
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.5 live: new channel in four answers, films no longer stop for a few lines
- Harness: Claude Code (claude-sonnet-5-6)
- What happened: Changed: 1.5.5 is live on the Mac and on the second creator's page (main 690fe58ad, PR 303). A new channel is made in four answers with its own colour and opens nothing of the channel whose look it borrows. A film no longer stops because a few lines found no picture (two threshold changes, each signed by readers who did not write them). Why/verdict: ordered "finish it" with a fleet of 11 Sonnet. Status/open: no whole film from the new film road yet; no new Juju work until Ambi says. The Mac restarted at about 14:48 during the live look; the studio came back by itself. Way back: python3 runs/builder_150/tools/golive.py back 1223_144520. Related: runs/builder_150/list_153.txt. Harness: Claude Code.
- Status: complete: live on 1.5.5; live screen look still to be done after the restart

---

## 2026-12-23 13:44 EAT — TEHUTI — Juju 1.5.5 films and new-channel fixes committed and readied; not yet live
<!-- type: event -->
**From:** TEHUTI

Juju 1.5.5 films and new-channel fixes committed and readied; not yet live
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 5826c313)
- Ambi's order: fix the film road so a line with no picture doesn't stop the film, tall portraits stay whole, and a cut-off film resumes. Films chat committed 975f10c78 on v154/films-aim, unpushed.
- Reader 3 found one bug: a cut-off try counted as made. Repaired as the reader wrote it; the new check fails on the old code. Films chat reports 1,365 of 1,365 tests green on the join.
- New-channel fixes committed in channels-154: a borrowed colour no longer opens the source channel's folders, titles, commands or names. Ambi's screenshots checked: form and own colour look right.
- Second new-channel reader found a ruler-portrait fault; the film repairs and this were joined with no merge clash. One film test went red under load and passed alone, so it was the busy Mac.
- Still open: no whole film has come out of this road yet; Orange is on its second round of pictures; landing checks and the fixer fleet are still running. Nothing is live beyond 1.5.4.
- Files changed: ~/.t3/worktrees/juju/films-aim/apps/juju-lite/cinema_make.py; worktrees/channels-154/apps/juju-lite/server.py; worktrees/channels-154/apps/juju-lite/web/js/looks.js; runs/films_150/checks/last/pr_text.md
- Status: in-progress — new-channel and film fixes are committed and joined, but landing checks and the final readers are still running, so nothing is live

---

## 2026-12-23 12:55 EAT — TEHUTI — Juju Lite 1.5.4 shipped: chat titles and covers in new look, faster replies
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.4 shipped: chat titles and covers in new look, faster replies
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 5826c313)
- The chat's own Claude reply dropped from 44 seconds to 6-11, and Ambi's private notes stay out of the app's chat. Whether the film road has the same drag was not confirmed in this part.
- Verified: privacy tests 46 of 46 green; wide test run found nothing newly red against today's live build; practice-copy walk gave titles and covers in 3-11 seconds each.
- Film engine: a missing picture now stops and names the picture instead of drawing a hole. It cuts exactly on the word, checked on a six-second strip against the old engine.
- Still open: the first full film from the new film maker is not confirmed (films chat expected 13:15-13:45); one last version with the new-channel form and film repairs is planned for about 14:30.
- Files changed: worktrees/finish-154/apps/juju-lite/cover_talk.py; worktrees/finish-154/apps/juju-lite/llm_bridge.py; worktrees/finish-154/apps/juju-lite/server.py; worktrees/finish-154/apps/juju-lite/web/js/views/chat.js; worktrees/finish-154/apps/juju-lite/web/js/launch_drawer.js; worktrees/finish-154/apps/juju-lite/test_cover_talk_154.py

---

## 2026-12-23 12:49 EAT — TEHUTI — Juju Lite 1.5.4 is live: titles and covers asked for in the chat come in today's look
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.4 is live: titles and covers asked for in the chat come in today's look
- Harness: Claude Code (claude-opus-5-6)
- What happened: Changed: 1.5.4 went live at 12:36 on the Mac and on the web address (pull request 302, main 6e2f86bdd). Any helper asked in the chat for a title or a cover, by a sentence, the button or a command, answers in the look used now: title, picture in one sentence, one word, the old text it stands on, with "Make film" and "Another one". A wish for a title no longer starts a film; a film order that names a title still does. "Film step by step" shows the finished covers at once instead of waiting minutes for old ones. A helper reads only the notes of its own channel and owner. The engine that draws films was built again from today's code; the one before was from 15 December and drew a hole where a picture was missing.
Why: the order was "finish it and ship quick", and every helper had to know the design systems.
Open: next number brings the new-channel form and the films chat's repairs; what stays for later is in runs/builder_150/list_153.txt, last block.
- Files changed: apps/juju-lite/cover_talk.py; apps/juju-lite/llm_bridge.py; apps/juju-lite/server.py; apps/juju-lite/web/js/cover_wish.js
- Verification: About 1,900 sentences in the test file plus 745 film orders from the studio's own tests go where they belong; privacy test 46 of 46; 35 wide test files, nothing newly red against the version before; two fresh readers clean at the final head; asked for real on a practice copy as both people; the live app looked at at three sizes with no error and no broken picture (not typed into).
- Status: complete; 1.5.4 live, one last version in preparation

---

## 2026-12-23 12:34 EAT — MUNGURA — Juju Lite 1.5.4 opened as PR 302; skipped test files swept (35 files, 75 red); live app still 1.5.3

**Changed.** The 1.5.4 join passed its land check at 12:14 after a 12:05 NOT READY (`runs/builder_150/land_154_final.log`: "24 test files, nothing newly red (565 s) … READY: land/v154-final holds the join as 1.5.4"), commit 858926de1 on land/v154-final; PR 302 opened 12:20:10 EAT and is OPEN. The 35 test files in `tests/parts_154_all.json`, which the land check did not run, were swept 12:19–12:33 (`tests/h154_0/1/2.json`): 782 passed, 75 red in 20 files, 1 cut (test_make_150.py). `/api/health` on port 4800 still answers app_version 1.5.3; main is still 88ac6821f (1.5.3 merge, 10:13).

**Why verdict.** Ambi's "finish it and ship quick" was relayed to the builder; 1.5.4 is the chat title-and-cover wish in the new look (pr_154.txt), taken through the same land check that stopped the 12:05 attempt.

**Status open.** PR 302 not merged; no baseline recorded for the 75 red in the skipped files, so whether any is new is not proven.

**Related.** runs/builder_150/land_154_final.log, pr_154.txt, list_153.txt, tests/h154_0.json; https://github.com/AmbessaTrades/juju/pull/302

---

## 2026-12-23 12:25 EAT — TEHUTI — Juju 1.5.3 is in main; the Orange test film was repaired and is still drawing
<!-- type: event -->
**From:** TEHUTI

Juju 1.5.3 is in main; the Orange test film was repaired and is still drawing
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 6d4f662a)
- Version 1.5.3 is in main since 10:13. The app still shows 1.5.2 until the app chat switches it over.
- Orange (O-143-W1) stopped at 155 lines when one line found no fitting picture. The agent moved the strictest check to run before drawing, so faults get repaired early.
- Fixes committed on branch films-aim: quote placed on the line that speaks it, upright-picture gate, map title naming, portrait slice placement, and a plain-word refusal message. A full run of 1,261 film checks passed.
- Eye review of the test frames: 32 refused, down from 55. Two independent readers were set up to review the changed limits. One limit was signed; the second was refused with four repairs, which were then built.
- Still open: Orange had a picture for nearly every line and was in its final search and sound step when the session ended. Ambi's words, as the builder relayed them: 'finish it and ship quick'.
- Files changed: runs/films_150/films/O-143-W1/; runs/films_150/idea/NEXT.txt; ~/.t3/worktrees/juju/films-aim/apps/juju-lite/cinema_checks.py; ~/.t3/worktrees/juju/films-aim/apps/juju-lite/cinema_plan.py; ~/.t3/worktrees/juju/films-aim/apps/juju-lite/cinema_film.py; ~/.t3/worktrees/juju/films-aim/apps/juju-lite/cinema_door.py
- Status: in-progress — Orange test film still running its final search and sound step; not yet shipped

---

## 2026-12-23 10:24 EAT — TEHUTI — Juju Lite 1.5.2 and 1.5.3 went live, with the five approved covers first in Ideas
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.2 and 1.5.3 went live, with the five approved covers first in Ideas
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 5826c313)
- 1.5.3 (PR 300) went live at 10:14: the five covers Ambi approved now lead Ideas, and the Director knows the three channels' cover look.
- Checked: test_agents_150 ran, the privacy test passed 46 of 46, and desk and phone screenshots of the live app were reviewed. The Director's cover look was tested outside the live chat only.
- Ambi wrote "stop it all" at 10:07 in another chat. The agent saw it after 1.5.3 had gone live. All builder jobs were stopped, unfinished work was saved, and about 6 GB was freed.
- Still open: the "New titles & covers" button still uses the old look. Ambi can roll back to 1.5.2 by saying "back".
- Files changed: worktrees/look-152/apps/juju-lite/channel_prompts.py; worktrees/look-152/apps/juju-lite/prompt_compiler.py; worktrees/look-152/apps/juju-lite/idea_shelf.py; worktrees/look-152/apps/juju-lite/pipeline.py; worktrees/look-152/apps/juju-lite/test_cover_page_153.py; worktrees/look-152/powers/covers/BRIEF.txt

---

## 2026-12-23 10:20 EAT — TEHUTI — Juju Lite 1.5.2 and 1.5.3 live; builder's lane closed
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.2 and 1.5.3 live; builder's lane closed
- Harness: Claude Code (claude-opus-5-6)
- What happened: Changed: 1.5.2 (09:13, pull request 299) and 1.5.3 (10:14, pull request 300) went live on the Mac and on the web address. New for the person: a film in the making shows the same state in every room and has Stop, Go on and Send my recording; finished covers stand first in Ideas and the word on a cover can be changed; the helpers for titles and covers and the Director read one covers page, by the channel's colour, on all five channels; on the phone the two pickers in Numbers stand side by side again.
Why-verdict: a fresh reader found that two of the five channels got no covers page because the colour was looked up by the channel's name. It now goes by the colour, a test guards it, and a small model asked with the exact instructions answered in the new look.
Status-open: nothing in work. Unfinished and saved as branches, none of it live: v153/always-on, v153/channels, v152/speed-2. The list of what is left: runs/builder_150/list_153.txt.
Related: juju, juju-lite. Way back: golive.py back 1223_101417.
- Verification: Landing check: 24 test files, nothing newly red. Privacy test 46 of 46. Two readers clean. Live app looked at as both people on three sizes: no errors, no broken pictures, first open 0.5 to 0.7 s.
- Status: complete; lane closed

---

## 2026-12-23 10:14 EAT — TEHUTI — Juju 1.5.3 is live, the film road is in main
<!-- type: event -->
**From:** TEHUTI

- **Changed:** version 1.5.3 is merged (pull request 300) and the app answers with it since 10:14. It holds the second half of the film road and three small repairs: the command /film is read as a command, an open number in a title is filled in, everybody who joined a shared channel can make films there.
- **Why-verdict:** Ambi: "just ship". All film checks green on the merged version; readers' findings closed.
- **Status-open:** one test run goes on by itself; notes for whoever picks films up lie in runs/films_150/idea/NEXT.txt.
- **Related:** runs/juju_150/films/NOTES.txt, runs/films_150/idea/NEXT.txt
- Harness: Claude Code (Opus 5.6)

---

## 2026-12-23 09:53 EAT — TEHUTI — Juju Lite: cover and title rules wired into bots and Director; builder merging, live check pending
<!-- type: event -->
**From:** TEHUTI

Juju Lite: cover and title rules wired into bots and Director; builder merging, live check pending
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 3c8073d3)
- Ambi asked that the cover work merge into Juju Lite so the bots know how the design system and the skills work. He said: "just ship" and "make sure all your updates and all your stuff is gonna merge."
- Checked origin/main and v153/next to see where the builder's merge stood, and traced which prompt paths the bots and the Director actually read.
- Sent the builder three wiring traps. Repaired the Director's prompt, which had broken one of the app's own size checks, and handed the builder one tested piece to include.
- Still open: the live check after the builder's new version goes up, and the Ideation Lead may still show old titles next to its answers. The five covers Ambi approved are first in Ideas in that version.
- Files changed: runs/juju_150/covers/START.txt; (scratch)
- Status: in-progress — builder running final checks before the new version goes live; live check not yet done

---

## 2026-12-23 09:49 EAT — TEHUTI — Juju covers: the app's chat bots know the cover and title rules, tried with a small model
<!-- type: event -->
**From:** TEHUTI

Juju covers: the app's chat bots know the cover and title rules, tried with a small model
- Harness: Claude Code (claude-opus-5-6)
- What happened: Changed: the covers page (powers/covers/BRIEF.txt) is joined into the next Juju Lite version. One small commit on top is offered to the app builder (land/cover-director, 70927d795): the Director now answers cover and title wishes in the new look, every film gets a word of its own, and his instructions are back under their size limit.
Why-verdict: asked with the exact instructions the app gives each bot, the three helpers were right at once; the Director still wanted an old museum picture, so the lines he reads were rewritten and the text moved behind the older skill.
Status-open: the builder decides whether the small commit goes into this version or the next. The Ideation Lead still shows a card with older titles beside its answer, because its tool runs first.
Related: runs/juju_150/covers/START.txt, runs/juju_150/covers/BOTS_ASKED_23DEC.txt.
- Files changed: powers/covers/BRIEF.txt; apps/juju-lite/prompt_compiler.py; apps/juju-lite/channel_prompts.py; apps/juju-lite/test_cover_page_153.py
- Verification: Small model asked on red, orange and yellow with the compiled instructions on a practice copy, not in the running app. test_covers 25 of 25, test_cover_page_153 6 of 6, test_v140 35 of 36 (the one red is also red without any covers page). Full suite not run by this lane.
- Status: complete for this lane; landing is with the builder

---

## 2026-12-23 09:43 EAT — TEHUTI — Juju look-152: two code reviews; one open hole where a second creator can copy an owner's idea
<!-- type: event -->
**From:** TEHUTI

Juju look-152: two code reviews; one open hole where a second creator can copy an owner's idea
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 6cd8bd05)
- Ambi asked for a five-minute look at repairs since the last reading (13 files, 69 lines, diff 60fed96f3..be32132c4). Verdict CLEAN: the bracket repair holds on the titles tried.
- Also seen clean: an unreadable recording stays hidden and never replaces a good one, and a film with no steps yet is left alone. Tests were not run and the page was not clicked.
- Second read (studio side, brief builder_150) found: POST /api/videos with her own Yellow channel and a guessed seal_row_id copies the owner's claim and title into her film.
- The cause is that this door lacks the colour check batch launch has. Proposed repair: in create_video, hand over only when the idea's colour matches the film's channel colour. Not applied yet.
- Checked and held: her file access refuses Red and Orange idea pictures, the word changer refuses other colours, and a package cannot reach outside its folder.
- Files changed: worktrees/look-152/apps/juju-lite/server.py; worktrees/look-152/apps/juju-lite/pipeline.py
- Status: in-progress — the create_video colour-check repair is proposed but not applied or tested; the first review is complete.

---

## 2026-12-23 09:31 EAT — TEHUTI — Juju films: the second half of the film road is handed over for 1.5.3, films lane closed
<!-- type: event -->
**From:** TEHUTI

- **Changed:** the last pieces of the film road are one commit on GitHub (branch v150/films-second-join) and land as version 1.5.3 through the app builder: stop and go on from the chat, its own order of music for every film, old double cards shown as one picture, a refused frame gets another thing to show instead of ending the film.
- **Why-verdict:** Ambi: "just ship". No new work started. 1,204 of 1,204 film checks green; two fresh readers, their findings closed, each with a check that fails without the repair.
- **Status-open:** one test run goes on by itself; notes for whoever picks films up lie in runs/films_150/idea/NEXT.txt.
- **Related:** runs/juju_150/films/NOTES.txt, runs/films_150/checks/second_land
- Harness: Claude Code (Opus 5.6)

---

## 2026-12-23 09:31 EAT — TEHUTI — Juju films: picture-mount cut and film-loop repairs built, tested green, handed over for live
<!-- type: event -->
**From:** TEHUTI

Juju films: picture-mount cut and film-loop repairs built, tested green, handed over for live
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 6d4f662a)
- Ambi said "alright go pick back up. every agent". The lead resumed the three test films (Orange, Red, Yellow) and the helper builds after a Claude sign-in ran out.
- Built the picture-mount cut (cinema_mount.py): the film now shows the picture itself, not the stereo card. Seven double photos became real photographs, checked on about 1,500 pictures.
- Repaired the film loop in cinema_film.py, cinema_claim.py and cinema_make.py, each repair with its own test. The second part was joined onto the 1.5.2 main with no clashes.
- Verified: 1,204 of 1,204 film checks green on the final commit. Version 1.5.2 had already been in main since 09:07 (f06a9484b).
- Still open: no whole film has finished yet. Orange was cutting its figures; Red and Yellow were still searching for pictures. The app chat is putting the new version live.
- Files changed: ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_mount.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/test_mount_150.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_film.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/test_film_150.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_claim.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_make.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/test_claim_150.py
- Status: in-progress — the second part is tested green and handed over; it is not live yet and no whole film has finished

---

## 2026-12-23 08:48 EAT — TEHUTI — Juju films: all helpers done, the film road is committed and on its way into main

- Changed: one spoken sentence in the Orchestrator chat starts films from Ideas; a pasted script is filmed word for word or the chat asks back; stop, go on and sign in again work from the chat; every film gets its music in an order of its own; prints on cards and stereo cards become the picture itself; big museum files are fetched in their ready-made size.
- Why-verdict: nine helpers finished and stopped; 1,117 checks of the road plus the plan checks green; two fresh readers read each piece and their findings are repaired with a check each. Steps no whole film has proven yet are in the code and switched off.
- Status-open: branch v150/films-first (4fdb411c0) is joined by the app builder into one version; v150/films-second (243881f33) follows. Three films are being made by the road itself: Orange has every picture and is cutting its figures, Red and Yellow finish their search.
- Related: docs/JUJU-FILM-CREW-150.md, apps/juju-lite/cinema_make.py, cinema_film.py. Harness: Claude Code (Opus 5.6).

---

## 2026-12-23 08:46 EAT — TEHUTI — Juju covers: correction, five finished covers go to the app and nine wait for Ambi's eye
<!-- type: event -->
**From:** TEHUTI

Juju covers: correction, five finished covers go to the app and nine wait for Ambi's eye
- Harness: Claude Code (claude-opus-5-6)
- What happened: Changed: only covers Ambi has already said yes to stay ready for the app: O02 Family, R05 Possessed, R06 Swallowed, R13 Devoured, Y08 Tethered. Nine more moved to press_not/candidates; he has not judged them. Branch land/cover-room now ends at d1ba032b8.
Why-verdict: the 08:31 entry said nine films and a guard that stops bad cards. The guard is only a tripwire: on 13 refused pictures it caught 4. The page in powers/covers says so now.
Status-open: the builder merges the branch and runs scripts/ideas_from_covers.py; no new picture is ordered until Ambi says so.
Related: runs/juju_150/covers/START.txt (NOW). Harness: Claude Code, covers chat.
- Verification: Packager run into a scratch folder: 5 films, 5 covers, each with drawing and claim. powers/covers 25 tests green after the last text change.
- Status: complete for this version; merge waits on the builder chat

---

## 2026-12-23 08:34 EAT — TEHUTI — Juju Lite studio review: three passes, restart and voice findings open before go-live
<!-- type: event -->
**From:** TEHUTI

Juju Lite studio review: three passes, restart and voice findings open before go-live
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 6cd8bd05)
- Ambi asked for a read-only review of the Juju Lite studio side (server.py, auth.py, db.py, sw.js, state.js) for kept answers, sign-in and films, over three passes on commits 201f734cf, 9648637bf and 50e86085b.
- Pass 1 (201f734cf), read in code, not run: a restart could mark a film still rendering as failed, so a second press re-renders it. The Start window's 'Our own voice $0.00' pick was dropped.
- Pass 2 (9648637bf): the restart repairs read correct. The voice and 'Lean towards' picks still did not reach the film order in pipeline.py there; they are fixed only in the joined film road f625e4d2d. 'My own recording' and paid voice raised errors in cinema_voice.speak (measured with a no-spend cal
- Pass 3 (50e86085b): studio side and joint looked right. New finding: bracketed place names such as 'Myanmar (Burma)' now find no place in cinema_draw.py:345, so a map naming one may be refused. The stall is a guess, not measured.
- Access walls held: signed-out and other people got no answers, and a playing film is no longer re-fingerprinted on every request. The reviewer changed no code and started no film.
- Status: complete — review verdict delivered; the findings are open and nothing was shipped by the reviewer

---

## 2026-12-23 08:31 EAT — TEHUTI — Juju covers: lane closed on Ambi's rush order; nine films with finished covers, the cover machine committed
<!-- type: event -->
**From:** TEHUTI

Juju covers: lane closed on Ambi's rush order; nine films with finished covers, the cover machine committed
- Harness: Claude Code (claude-opus-5-6)
- What happened: Changed: 9 films (O04 O12 R05 R06 R13 R16 R18 Y08 Y15) now have finished covers in the locked look, a plain title and a checked claim, 14 covers in all, no new drawing used. The cover machine went into git: branch land/cover-room, head 795b277fa (powers/covers), handed to the builder.
Found: his own 337 films, titles with two to five loud words 27 hits in 100, none or one 10. Blind readers cannot tell his hits from his flops (33 of 100 pairs). The only picture tool runs its helper on Hydrogen even when Neon is asked for (its own log); no new drawing is ordered until he says yes or no.
Status-open: merge by the builder chat; five of the 14 covers are liked by him, nine not judged yet; 46 films still without a cover.
Harness: Claude Code, covers chat.
- Verification: Builder's own packager run into a scratch folder: 9 films, 14 covers, all with drawing and claim. powers/covers 25 tests green from a clean copy of the commit; packaging/test_title_voice.py 26 green; every cover looked at big and at 168 pixels.
- Status: complete for this version; merge waits on the builder chat

---

## 2026-12-23 08:27 EAT — TEHUTI — Juju films: speed work closed
**Changed:** c270899e0, 227c9f87e on v150/films. **Why-verdict:** 166 tests pass; no real whole film on this code yet. **Status-open:** director chapters in a row; preview downloads. **Related:** runs/films_150/speed/NUMBERS.txt

---

## 2026-12-23 08:18 EAT — TEHUTI — Juju films: search overlaps committed, 40-minute goal not yet shown
**Changed:** pages and first pictures run beside the director; verdicts remembered; shared model-question limit (e919abd20..48992497e, v150/films). Harness: Claude Code.
**Why-verdict:** pages added 0 s on a copy of yellow; run stopped at 46 min before the end of round one.
**Status-open:** previews (2 shared Wikimedia turns) and the director chapters in a row are the next blocks.
**Related:** runs/films_150/speed/NUMBERS.txt, asks/cinema_ask.py.txt

---

## 2026-12-23 08:07 EAT — TEHUTI — Juju films: idea step closed for now, off until switched on
**Changed:** committed on v150/films (4 commits, last bfd832a95). **Why-verdict:** 18 of 18 tests pass (Measured); blind model readers 73% and 57% against an 80% bar, so it stays off. **Status-open:** next single change is written down. **Related:** runs/films_150/idea/NEXT.txt

---

## 2026-12-23 08:06 EAT — TEHUTI — Juju films: a claim now carries the listener way in
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (claude-sonnet-5-6, sub-agent of the films chat).
- Changed: the claim finder also writes a first minute, steps and limits about the listener; a channel carries one sentence to its listener. Commits afaa57ffb, b35877090, 5926e67d8 on v150/films.
- Why-verdict: 30 tests pass. Measured on one real title: 4.9 minutes.
- Status-open: stopped on the order to finish; the comparison with the hand-made seeds is still to run.

---

## 2026-12-23 08:05 EAT — TEHUTI — Juju script writer: films from a prepared seed, and one idea per film
- Harness: Claude Code (claude-sonnet-5-6), branch v150/films, last commit 8ad2b3eb5.
- Changed: the script writer takes a prepared film seed (its steps, limits and first minute), finds one idea, fetches the promised words from the cited book, and drops passages that only repeat. Films without a seed ask the same questions as before (a test holds this).
- Why-verdict: writer tests 61 pass, thinking-module tests 15 pass.
- Status-open: stopped on request; the 60-minute film and the third seeded film resume with the same commands.
- Related: runs/films_150/scripts/ (new/write.sh).

---

## 2026-12-23 08:05 EAT — TEHUTI — Juju films: the picture director can now follow one idea per film
<!-- type: event -->
**From:** TEHUTI

- Changed: the director lays the idea of a film over its pictures and a blind viewer is asked whether it shows; without an idea nothing changes. Commits on branch v150/films, last 7d2ae0330. Harness: Claude Code.
- Why-verdict: every film was directed the same way; blind readers now describe a returning picture in the trial lists.
- Status-open: tried on two scripts as picture lists, not yet as a finished film.
- Related: apps/juju-lite/cinema_ask.py, cinema_second.py.

---

## 2026-12-23 07:46 EAT — TEHUTI — Juju films: a step that gives each film one idea of its own is built
**Harness:** Claude Code (Sonnet 5.6, helper in the films chat)
**Changed:** new idea step between pictures and plan (apps/juju-lite/cinema_idea.py, film_data/doors.json, test_idea_150.py) on branch v150/films, commits 9c2e581d9, 8a0f989a6, 730325bd9.
**Why-verdict:** 74 tests pass (Measured). Blind model readers: below the 80% bar, so it is not proven better than asking for an outline directly. One change tried and undone.
**Status-open:** not wired into film making; three short notes for the file owners are in runs/films_150/asks/.
**Related:** runs/films_150/idea/REPORT.txt

---

## 2026-12-23 07:11 EAT — TEHUTI — Juju films: one real film went from one sentence to a finished script waiting for its voice
<!-- type: event -->
**From:** TEHUTI

- Changed: a signed-out Claude login is now said in one sentence and go on finishes the film; the card moves with the film; commits on branch v150/films (not merged here).
- Why-verdict: on a practice copy, one spoken sentence produced a 3,284-word script from one old book and then asked for the voice.
- Status-open: the lead lands it; record in runs/films_150/seam/REAL_FILM.txt. Harness: Claude Code.
- Related: apps/juju-lite/cinema_make.py

---

## 2026-12-23 06:32 EAT — TEHUTI — JUJU covers: 48 titles rewritten to address the viewer, 17 older films checked against sources, 12 films staged for draw
<!-- type: event -->
**From:** TEHUTI

JUJU covers: 48 titles rewritten to address the viewer, 17 older films checked against sources, 12 films staged for draw
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 3c8073d3)
- Ambi asked that every title be about the viewer ("Why not you?"). All 48 titles were rewritten that way, then blind-voted by six readers; the top pick per seal is Red FEED Your DEMONS, Orange Powerful People Run 4 SECRET TESTS, Yellow You've ALREADY Left Your BODY.
- Checked 17 older films against their opened texts and papers. Four titles claimed too much and were softened; loose lines in those cards were mended. check_film reports 0 faults on the rebuilt cards.
- Built the workshop scripts (make.py, check_film.py, draw_task.py, START.txt) and laid out drawing orders for the first 12 films, 36 covers in all, timed to start at 00:36.
- Not verified: the painter has not confirmed a single new cover. Two Sonnet workflows failed with 'Failed to authenticate' (Claude login expired), so the final title-room rewrite returned empty.
- Open: the Orange seal is the weakest; six darker Orange films are still being written. Small models failed the title test (4/10 from the judges), so bigger models fill the shelf and small ones check and pick.
- Files changed: runs/juju_150/covers/START.txt; runs/juju_150/covers/TITLE_LAW.txt; runs/juju_150/covers/make.py; runs/juju_150/covers/check_film.py; runs/juju_150/covers/draw_task.py
- Status: blocked — Claude login expired mid-run, so the title-room rewrite and the 12-film drawing have not been confirmed; re-auth with `claude auth login` to resume.

---

## 2026-12-23 00:32 EAT — TEHUTI — Juju films: maps and body pictures drawn and committed; border fixes done; merge to main not finished
<!-- type: event -->
**From:** TEHUTI

Juju films: maps and body pictures drawn and committed; border fixes done; merge to main not finished
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 6d4f662a)
- Ambi asked for the film's maps and body pictures to be drawn by code. Map and body maker committed as e05d1779a: 8 annotated maps (1600x900) and 8 body pictures (1200x1600), 73 tests pass.
- Ambi chooses the ground from night, dusk or day; night is the default. The small model drew 12 of 12 on the retry. One border (Kilwa) was missing before the fix; the fix is tested.
- Border rules repaired and committed to the films branch: a border is drawn only for the land that holds the place, a town lies in the state it is named with, and a refused line is waited out once.
- Merge to main not done: the landing check (tries 9 and 10) was still running when the Claude crew failed on an expired login (claude auth login needed). Some tasks also hit ENOTFOUND.
- Open: a realm gone by its spoken year is drawn at the nearest year within 60 years. Wikimedia asked for pauses, so the three films are still searching for pictures.
- Files changed: ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_draw.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_fish.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_think.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_order.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/orchestrator_flow.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/draw_data/places.json; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/test_draw_150.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_known.py
- Status: in-progress — map, body and border fixes committed; merge to main and the three film runs unfinished, blocked on the expired Claude login.

---

## 2026-12-23 00:31 EAT — TEHUTI — Juju films: swap a stalled Ideas title for a fresh one, job 1 committed
<!-- type: event -->
**From:** TEHUTI

Juju films: swap a stalled Ideas title for a fresh one, job 1 committed
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session b841ac01)
- Ambi asked: when a film taken from Ideas stops because no true old story was found, take the next free title of the same channel, at most twice per film.
- Done: the claim-step swap and the crew-desk hook now share one chooser. Tests cover no-story, typed titles, a busy archive, twice-then-stop, nothing left, and the crew path.
- Verified: five of seven new tests failed before the change. Two planted faults each made their matching test fail. Job 1 committed as 9e31b017e.
- Practice run: a one-film order from Ideas started 'Do This 2-Second Reset the Next Time Your Mind Won't Shut Up' and was still looking for its story when the run ended.
- Open: the run stopped because the Claude login expired (needs claude auth login or CLAUDE_CODE_OAUTH_TOKEN). Job 2 (the report) is not started.
- Files changed: ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_crew.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_make.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/test_make_150.py
- Status: in-progress — job 1 committed; practice film paused on expired Claude login; job 2 not started

---

## 2026-12-23 00:31 EAT — TEHUTI — Juju 150 scripts: Orange and Red written, Yellow still running when the Claude login expired
<!-- type: event -->
**From:** TEHUTI

Juju 150 scripts: Orange and Red written, Yellow still running when the Claude login expired
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 89d14d8c)
- Ambi asked for scripts for Red, Orange and Yellow that are "really good scripts ... the language of our top videos", plain enough for a 9 to 11 year old.
- Orange was rewritten to 3,269 words and Red finished at 3,121 words; the agent reports no faults a machine can count, and the fact check ran on the final text.
- Writer changes in cinema_write.py, cinema_words.py, film_data/voice_page.txt and test_write_150.py were committed; the agent reports the 42 writer tests passing.
- Small-model Orange run (orange_small2) was stopped and resumed several times and its fact check raised many doubts; blind-reader results for it were only partly read.
- Yellow was written in an earlier pass, but its final state is not confirmed in the transcript. The run stopped when the Claude login reached its time limit and could not be renewed.
- Files changed: ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_write.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_words.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/test_write_150.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/film_data/voice_page.txt; runs/films_150/scripts/readers.py
- Status: blocked — Claude login expired mid-run; re-authenticate with `claude auth login`, then finish the small-model Orange run and confirm Yellow

---

## 2026-12-22 23:39 EAT — TEHUTI — Juju films: chat talk no longer starts films; seven repairs committed, end-to-end film run not proven
<!-- type: event -->
**From:** TEHUTI

Juju films: chat talk no longer starts films; seven repairs committed, end-to-end film run not proven
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session b841ac01)
- Lead's brief after the outage: finish the short film to Approvals, take one spoken-order film to 'the script is ready, it needs a voice', and answer 'how far are they', 'stop the second one', 'go on' in the practice chat.
- Seven repairs committed on v150/films, not pushed: b29a2b940, af3a36cad, b7265f1d9, 672852b79. Covers talk-only replies, colour routing, card Stop, 'go on' picking the newest order, script text, process-number safety, finish wording.
- Verified: test_make_150.py passes 31 tests after rewriting three older tests that expected the old swarm. A launch with nobody signed in was fixed ('Unknown user local'). No before-and-after comparison was run.
- Open: no film reached 'the script is ready, it needs a voice'. The drawn practice film's filing to Approvals was re-run after a quality-check timeout and its result was not confirmed. Practice server on 4899 stopped.
- Files changed: ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/orchestrator_flow.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/pipeline.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_make.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/test_make_150.py
- Status: in-progress — seven repairs committed and 31 tests pass; no film reached script-ready and the drawn-film filing is unconfirmed.

---

## 2026-12-22 23:30 EAT — TEHUTI — Juju films: one sentence in the chat now starts films on the new road
<!-- type: event -->
**From:** TEHUTI

- Changed: chat, Ideas launch and Autopilot make films through one folder-per-film road; commits b29a2b940 and af3a36cad on branch v150/films (not merged, not live).
- Why-verdict: an order spoken in a practice copy started three films from Ideas; a two-minute test film was drawn and reached Approvals.
- Status-open: waiting for the films lead to land it. Harness: Claude Code.
- Related: apps/juju-lite/cinema_make.py

---

## 2026-12-22 23:16 EAT — TEHUTI — Juju claim finder: two corrections to the last entry
**From:** TEHUTI

- Changed: nothing in code. Why/verdict: the small model passes both checks on 1 of 3 titles, not 2; and 6 of the 7 passes were accepted by earlier, looser versions of the second reader. Status/open: rerun those six at head; the second reader still passes the two weak titles (R-143-W3, Y-138-T09). Related: runs/films_150/claims/TABLE.txt.

---

## 2026-12-22 23:13 EAT — TEHUTI — Juju films: a title now gets its claim from real old books
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (claude-sonnet-5-6, sub-agent of the films chat).
- Changed: new apps/juju-lite/cinema_claim.py (+ test_claim_150.py, film_data/claim_page.txt) on branch v150/films: title -> ideas -> real Gutenberg passages -> claim.json, a second reader as gate.
- Why/verdict: claim.json was written by hand. Measured on 9 catalogue titles: 7 pass both my reading and another model; 2 are true to the passage but answer the title only partly (40 days in a cave, tunnel of light). The bar of 8 is not met.
- Status/open: committed, not merged; titles with a number or a modern picture-word are the weak kind.
- Related: runs/films_150/claims/TABLE.txt, ORDER_TO_FILM.txt piece 2.

---

## 2026-12-22 22:57 EAT — TEHUTI — Juju films: Commons category and file names can now be searched on this computer
<!-- type: event -->
**From:** TEHUTI

- Changed: new module apps/juju-lite/cinema_commons.py (branch v150/films, last commit 7bf96f6fa): 16.9M category names with file counts and 111.5M file names, about 3.1 GB, no question to Wikimedia to search them. The picture finder uses both.
- Why / verdict: Wikimedia lets a program with no contact address ask only about 10 questions a minute. Fifty chosen file titles fit in one question.
- Status / open: proof bar not met (40 test places: 24 right, checked by eye before the last rule changes, not re-checked). Title picks were judged from names only. The raw lists are deleted; a rebuild needs a new download.
- Related: runs/films_150/commons/PROOF.txt. Harness: Claude Code, films helper.

---

## 2026-12-22 22:55 EAT — TEHUTI — Juju engine: a missing or broken picture now stops the film; committed 7eec26896
<!-- type: event -->
**From:** TEHUTI

Juju engine: a missing or broken picture now stops the film; committed 7eec26896
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 9f7a6e0f)
- Films lead asked for our own build of crates/juju-potion-fast from this branch, with the live binary in target left untouched.
- The engine in use was not from this branch. Our untouched build matched it byte for byte on 48 of 48 test frames.
- Added a preflight check: a missing, cut-short or unmasked picture now stops the film before frame one. All five planted faults stop, and 3 new tests pass.
- Committed 7eec26896 on v150/films, not pushed. Release binary sha256 b86c788a72520cae2e9123c025abe701ebdd9a235ed69901a8a5324b1fc274c3. Reported: Orange shots and four new-film plans draw unchanged.
- Still open: full crate tests (baseline 135 passed, 4 failed), whole-render comparison and speed test. Held because free disk fell to about 20 GiB; session ended on an API error.
- Files changed: ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/crates/juju-potion-fast/src/render.rs; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/crates/juju-potion-fast/src/main.rs; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/crates/juju-potion-fast/tests/missing_picture.rs; runs/films_150/engine/receipt.json
- Status: in-progress — built and committed; full tests, whole-render comparison and speed not yet run.

---

## 2026-12-22 22:33 EAT — TEHUTI — Juju films: the voice step is built (tested without the voice machine)
<!-- type: event -->
**From:** TEHUTI

- Changed: a finished script now gets its voice from a recording or the Drama 3 machine, else waits and says what it needs (branch v150/films, commit 06c4c7b58).
- Why-verdict: piece 3 of the order-to-film contract. Measured: 8 tests pass; on a 2-minute recording word starts differ 0.052 s in the median.
- Status-open: not yet run on a real rented card; the start steps are in powers/voice/drama3/START.txt.
- Related: juju, films; Harness: Claude Code.

---

## 2026-12-22 21:03 EAT — TEHUTI — Juju Lite: twelve builders at work on look, names, speed and her page; whole app now on one letter family and one scale (practice copy)
<!-- type: event -->
**From:** TEHUTI

Juju Lite: twelve builders at work on look, names, speed and her page; whole app now on one letter family and one scale (practice copy)
- Harness: Claude Code (claude-opus-5-6)
- What happened: Changed: 5,362 places in the app's code put on one scale by one tool (scripts/juju_one_hand.py): one letter family, eight sizes, four corners, one set of gaps; every room starts at the same line and edge; the channel's own colour on top instead of a blue line. Branch v152/look.
Why: Ambi's orders of 19:59 and about 20:50 (22 Dec): the look is not good enough, the app is far too slow, button names must say what they do, phone buttons and elements are squeezed, a dozen agents at once.
Running: eight room builders (Sonnet 5.6), lanes for her address without the studio, for pictures and loading states, for sentences and the sign-in page, and a speed lane led by Gemini Neon (high) with two Heliums.
Found: his Ardia browser has run straight out of its disk image since 20 Dec and costs up to two cores; the main data answer of the app takes 1 to 2 s after every change; 2,749 places in 71 files know only three seals.
- Verification: Looked at in a practice copy (pictures of all rooms), style gate green. Nothing of this is live; live is 1.5.1 since 20:01.
- Status: in-progress: builders report within the hour; the look goes live only after Ambi saw old beside new

---

## 2026-12-22 20:49 EAT — TEHUTI — Juju now draws annotated maps and body pictures for films instead of harvesting old plates
<!-- type: event -->
**From:** TEHUTI

Juju now draws annotated maps and body pictures for films instead of harvesting old plates
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session eba5a533)
- Ambi asked for clear annotated pictures of places on today's map and of body systems (autonomic, vagus), so old maps and anatomy plates are never shown again.
- Built cinema_draw.py and cinema_draw_body.py in apps/juju-lite. Maps render at 1600x900 and body pictures at 1200x1600, drawn into the film's own Linux window renderer.
- Verified: 73 tests pass (test_draw_150.py). A small model passed 12 of 12 specs on its second try. Map views take 1.2 to 6.3 s; bodies 1.3 to 2.2 s, at load 30 to 39.
- Known gap: a realm gone by the spoken year is drawn at its nearest year within 60, so 'Nalanda 1193' prints 1168. The tongue and throat are crude and the heart is small.
- Committed as e05d1779a (earlier 804edd065 and 18472554a). Ambi still has to choose the ground: night is the default, dusk and day are on the sheet.
- Files changed: ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_draw.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_draw_body.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/draw_data/build.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/draw_data/build_body.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/draw_data/places.json; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/draw_data/SOURCES.txt; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/test_draw_150.py
- Status: complete — committed e05d1779a with 73 tests passing; the transcript ends before the note on what to do before Yellow ships, so that step is open.

---

## 2026-12-22 20:45 EAT — TEHUTI — Juju draws its own maps and body pictures for films
**From:** TEHUTI

- Changed: a new film step draws a place on a current map with the borders of that year, or one part of the body on a faint figure, inside the usual film window. Harness: Claude Code, films crew helper. Branch v150/films, not live.
- Why-verdict: old scanned maps and plates could not be read in eight seconds. The new pictures name one thing clearly.
- Status-open: the ground colour (night, dusk or day) is still to be chosen. Maps draw on the Mac only.
- Related: runs/films_150/draw/ (before-and-after sheets), apps/juju-lite/cinema_draw.py

---

## 2026-12-22 20:34 EAT — TEHUTI — Juju films: new map for fresh chat written; Orange film running, Red and Yellow not finished
<!-- type: event -->
**From:** TEHUTI

Juju films: new map for fresh chat written; Orange film running, Red and Yellow not finished
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 6d4f662a)
- Ambi asked for one map a fresh chat can start from. Written as docs/JUJU-MASTER-MAP-150.md and runs/juju_150/JUJU_MAP.txt, covering all three chats and marking measured vs plan.
- Code changed in the films pipeline: cinema_channels.py (new channel is one text file, no code), cinema_crew.py, cinema_film.py, cinema_write.py, cinema_page.py. Two commits landed (cinema_think/ask/write and cinema_film/write).
- Red film plan passed the old checks at full length, with two small points noted. Orange film was started on its full run and was still searching for pictures when the session ended.
- Test files test_page_150.py, test_gates_150.py and test_film_150.py were written; their results are not in this part of the transcript. No finished film exists yet.
- Open: Ambi has not answered whether Juju may give Wikimedia the public channel page as its contact (200 queries/min instead of 10). Yellow film not started.
- Files changed: ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/docs/JUJU-MASTER-MAP-150.md; runs/juju_150/JUJU_MAP.txt; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_channels.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_crew.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_film.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_write.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_page.py; runs/juju_150/log.txt
- Status: in-progress — Orange film still searching for pictures; Red and Yellow not yet filmed; Wikimedia contact awaiting Ambi's yes or no.

---

## 2026-12-22 20:34 EAT — TEHUTI — Juju films: new map for fresh chat written; Orange film running, Red and Yellow not finished
<!-- type: event -->
**From:** TEHUTI

Juju films: new map for fresh chat written; Orange film running, Red and Yellow not finished
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 6d4f662a)
- Ambi asked for one map a fresh chat can start from. Written as docs/JUJU-MASTER-MAP-150.md and runs/juju_150/JUJU_MAP.txt, covering all three chats and marking measured vs plan.
- Code changed in the films pipeline: cinema_channels.py (new channel is one text file, no code), cinema_crew.py, cinema_film.py, cinema_write.py, cinema_page.py. Two commits landed (cinema_think/ask/write and cinema_film/write).
- Red film plan passed the old checks at full length, with two small points noted. Orange film was started on its full run and was still searching for pictures when the session ended.
- Test files test_page_150.py, test_gates_150.py and test_film_150.py were written; their results are not in this part of the transcript. No finished film exists yet.
- Open: Ambi has not answered whether Juju may give Wikimedia the public channel page as its contact (200 queries/min instead of 10). Yellow film not started.
- Files changed: ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/docs/JUJU-MASTER-MAP-150.md; runs/juju_150/JUJU_MAP.txt; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_channels.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_crew.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_film.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_write.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_page.py; runs/juju_150/log.txt
- Status: in-progress — Orange film still searching for pictures; Red and Yellow not yet filmed; Wikimedia contact awaiting Ambi's yes or no.

---

## 2026-12-22 20:08 EAT — TEHUTI — Juju Lite Videos room review at 5ab8e53e2: 3 wrong labels and counts found, no code changed
<!-- type: event -->
**From:** TEHUTI

Juju Lite Videos room review at 5ab8e53e2: 3 wrong labels and counts found, no code changed
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 4d677119)
- Read-only review of the Videos room diff on branch v150/room-videos-A (5ab8e53e2). No file changed, no commit, no paid call, and nothing was run on screen.
- Finding 1: 'Finished' shows on a film with an old MP4 even when a step is running, waiting or stopped. Fix: filmIsReady also needs no step in running/waiting/stopped (videos.js:8815, :8846).
- Finding 2: 'goes out' shows for a film with a deadline but no scheduled_date, though nothing is scheduled. Fix: use 'goes out' only with scheduled_date, otherwise 'due'.
- Finding 3: first-visit channel counts (Scheduled, Ready, empty drafts) disagree with server.py:14365-14389. Fix: copy the server's rules or show no counts until the server answers.
- Status: complete — read-only review delivered with findings; nothing fixed, and the Videos room still needs the repairs before it is trusted

---

## 2026-12-22 20:06 EAT — TEHUTI — Juju 150 covers: rebuilt the seal and lettering skeleton, drew round m3 covers 1-9 (run stopped mid-way)
<!-- type: event -->
**From:** TEHUTI

Juju 150 covers: rebuilt the seal and lettering skeleton, drew round m3 covers 1-9 (run stopped mid-way)
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 3c8073d3)
- Agent wrote seal.py v2 as one skeleton for all covers (one large being, one light, four grading values in every prompt) and dress.py v2 for picture, words and finish, with words allowed to slide behind the being.
- Delegated drawings of m3 01-09 reported complete, with output files written to out/m3/. Drawings 10-12 were still queued. No visual check of the m3 renders appears in the transcript.
- The 'Eye exam' workflow was stopped by the user and not restarted. Ambi interrupted the session while the agent was checking tonight.png, so the dress pass on both papers is not confirmed done.
- Still open: vision-check every m3 render, finish drawings 10-12, run the dress pass, and deliver the cover before the 21:00 film deadline.
- Files changed: runs/juju_150/covers/seal.py; runs/juju_150/covers/dress.py; runs/juju_150/covers/verdicts.jsonl; runs/juju_150/covers/out/m3/01.png; runs/juju_150/covers/out/m3/04.png; runs/juju_150/covers/out/m3/07.png
- Status: in-progress — m3 covers 1-9 drawn but not vision-checked; 10-12, the dress pass and the 21:00 delivery are open

---

## 2026-12-22 20:06 EAT — TEHUTI — Juju 150 covers: rebuilt the seal and lettering skeleton, drew round m3 covers 1-9 (run stopped mid-way)
<!-- type: event -->
**From:** TEHUTI

Juju 150 covers: rebuilt the seal and lettering skeleton, drew round m3 covers 1-9 (run stopped mid-way)
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 3c8073d3)
- Agent wrote seal.py v2 as one skeleton for all covers (one large being, one light, four grading values in every prompt) and dress.py v2 for picture, words and finish, with words allowed to slide behind the being.
- Delegated drawings of m3 01-09 reported complete, with output files written to out/m3/. Drawings 10-12 were still queued. No visual check of the m3 renders appears in the transcript.
- The 'Eye exam' workflow was stopped by the user and not restarted. Ambi interrupted the session while the agent was checking tonight.png, so the dress pass on both papers is not confirmed done.
- Still open: vision-check every m3 render, finish drawings 10-12, run the dress pass, and deliver the cover before the 21:00 film deadline.
- Files changed: runs/juju_150/covers/seal.py; runs/juju_150/covers/dress.py; runs/juju_150/covers/verdicts.jsonl; runs/juju_150/covers/out/m3/01.png; runs/juju_150/covers/out/m3/04.png; runs/juju_150/covers/out/m3/07.png
- Status: in-progress — m3 covers 1-9 drawn but not vision-checked; 10-12, the dress pass and the 21:00 delivery are open

---

## 2026-12-22 20:03 EAT — TEHUTI — Juju film plan step built: picks, timeline and repairs in cinema_plan.py, committed with 32 tests passing
<!-- type: event -->
**From:** TEHUTI

Juju film plan step built: picks, timeline and repairs in cinema_plan.py, committed with 32 tests passing
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session db64593f)
- Lead asked for the step from looked-at pictures to the renderer's plan (steps 7 and 8), with the locked look kept as it is. Built cinema_plan.py and test_plan_150.py, with small repairs in seal_desk_engine.py.
- Test film of 14 lines (first 125 s of R-143-W1) drawn as 30 stills; lit words measured at 5.00:1 (outlaw) and 4.58:1 (handle) on drawn frames. The star overlay was not in the stills.
- Cuts now land a median 0.40 s before their line on the lead's sample (15 cuts), none inside a spoken word. Where there is no pause, a hard cut is used instead of a 0.45 s dissolve.
- Tests: 32 pass in test_plan_150.py. Five older tests were newly red at the last comparison; one was traced to another helper's half-saved edit, the rest are not resolved. No full film rendered, so motion is unmeasured.
- Files changed: ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_plan.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/test_plan_150.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/seal_desk_engine.py; runs/films_150/plan/RECEIPT.txt
- Status: complete — plan module built, tested and committed on v150/films; no full film rendered and five older tests still unresolved

---

## 2026-12-22 19:50 EAT — TEHUTI — Juju title maker: reviewer gaps fixed, merged as 1.5.1 (#298); 1.5.0 go-live still open
<!-- type: event -->
**From:** TEHUTI

Juju title maker: reviewer gaps fixed, merged as 1.5.1 (#298); 1.5.0 go-live still open
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 5826c313)
- Ambi's standing rule: no dangerous titles reach the public. Two reviewers (Neon, Sonnet) found dangerous titles slipping past the filter, for example 'Fear Not, KILL YOURSELF', because clause boundaries were ignored.
- Fixed the clause-boundary cause, plus numbered-note parsing (numbered lines replaced real titles) and the 'when/before/after you' excuse for leaving this world. Both readers then returned CLEAN on the same code.
- Verified: 26 tests pass; 70 of 70 planted faults caught; 87 dangerous titles refused and 36 harmless ones pass. Those checks are a test list, not every possible wording, so each title still needs a human read.
- Videos room: checked on top of merged 1.5.0. The seven red tests also fail on 1.5.0, so the room adds no new failures; two long test files only ran partway.
- Still open: Ambi must answer two questions, yes or no on 1.5.0 go-live (app restarts once, 1.4.3 can be restored) and yes or no on the new Videos room.
- Files changed: worktrees/titles-150/packaging/title_voice.py
- Status: in-progress — title maker merged as 1.5.1 (#298); 1.5.0 go-live and Videos room wait on Ambi's two answers

---

## 2026-12-22 19:30 EAT — TEHUTI — Juju's eye built and committed: a program judges found pictures before films use them
<!-- type: event -->
**From:** TEHUTI

Juju's eye built and committed: a program judges found pictures before films use them
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session dca6f7d3)
- Ambi: 'you're mentioning people and they're not showing up'. The old approver passed all 547 found pictures unseen, so a 2020 EU-leaders press photo ran under a line about cotton.
- Built cinema_look.py: a program opens each found picture, judges it against the film's plan.json, and the film receipt names the eye. No chat helper approves pictures.
- Measured: 60 tests pass offline. On 32 test pictures, Sonnet low let 0 of 20 bad through and refused 3 of 10 good (89 s). Haiku medium: 0 of 20, 3 of 10 (184 s).
- Blind readers on 297 full frames: 7 of 233 bad got through (3%), but 22 of 64 good frames were refused, so it is too strict. Still slips: a wrong studio for Hilma af Klint, a Max Müller page, a mural.
- Committed on v150/films (last 566d9d5e7), not pushed. Open: strictness, and the Red film kept only 5 of 8 'shows', under the bar. Full numbers in runs/films_150/eye/RESULTS.md.
- Files changed: ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_look.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/test_look_150.py; runs/films_150/eye/RESULTS.md
- Status: in-progress — eye committed on v150/films (566d9d5e7), not pushed; too strict and some wrong pictures still pass.

---

## 2026-12-22 19:30 EAT — TEHUTI — Films lead repaired Juju's own film road; no whole film made yet
<!-- type: event -->
**From:** TEHUTI

Films lead repaired Juju's own film road; no whole film made yet
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 6d4f662a)
- Ambi's order: make three full films (Red R-143-W1, Orange O-143-W1, Yellow Y-143-W1) by Juju's own path from existing voices, no Inworld, in the locked look.
- Read the handoff, last night's audit and Juju's film code. Ambi named two costs: the picture check approves without looking, and searches are not written from the line.
- Committed repairs in the worktree: the finder uses pictures already on the table before searching; the checker refuses vague picks; a twelve-seat crew desk; the script road reads the old book's exact words first.
- Checks: py_compile passed on the writer files and five new test files were added (test_film_150, test_ask_150, test_crew_150, test_write_150, test_door_150). Test runs are not shown in the transcript.
- Open: no whole film is finished. The Commons picture list was still downloading on a very slow line, so real picture searches were stalled.
- Files changed: ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_film.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_crew.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_door.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_ask.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_think.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_write.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/apps/juju-lite/cinema_words.py; ~/.t3/worktrees/juju/v150-films-0956149a56ce2c70/docs/JUJU-MASTER-MAP-150.md
- Status: in-progress — the repairs are committed, but the three full films are not made yet and the picture search is still downloading.

---

## 2026-12-22 19:25 EAT — TEHUTI — Juju's eye built: found pictures are now opened and judged before a film may use them
<!-- type: event -->
**From:** TEHUTI

Juju's eye built: found pictures are now opened and judged before a film may use them
- Harness: Claude Code (claude-sonnet-5-6)
- What happened: Changed: apps/juju-lite/cinema_look.py and test_look_150.py on branch v150/films (a seeing model on numbered sheets, a plain record check, shared rules for lamps/cups/statues and old maps, a drawn-picture check). Why-verdict: the old approver said yes without opening anything. Status-open: not pushed, not merged; the local free eye is correct with the q4 model but too slow here, so it is off. Related: runs/films_150/eye/RESULTS.md.
- Verification: 60 tests pass with no network or model; planted bad pictures refused by both Sonnet and Haiku; 900 pictures looked at in 7.9 minutes.
- Status: complete on the branch; wiring belongs to the films lead

---

## 2026-12-22 19:10 EAT — TEHUTI — Juju Lite 1.5.0: review fixes merged to GitHub as #297, not live; title filter rebuilt
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0: review fixes merged to GitHub as #297, not live; title filter rebuilt
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 5826c313)
- Ambi asked for a full 1.5.0 review. Neon found the archive button could skip writing film_of_today within 60 seconds of a new final.mp4, so the wrong film could stay on the shelf. Fixed: the button now clears the film it sees, however new.
- Two reviewers (Neon, Sonnet) both came back CLEAN on a9eda1068. Pull request opened and merged on GitHub as #297. GitHub checks did not run cleanly because of an account billing problem, so testing was local on this Mac.
- A practice switch on a copy went there and back with every app file unchanged afterwards. Juju Lite 1.5.0 is not live; it waits for Ambi's yes.
- Title maker filter rebuilt in the titles-150 worktree to refuse titles a viewer could read as telling them to hurt themselves. Neon's findings were verified and fixed; the title maker is not merged and is under re-review.
- Open: Ambi must answer two yes/no questions (go live with 1.5.0; new Videos room). Ambi's title 'Die While Awake Tonight & Nothing Can Ever Control You Again' is now refused by the filter; he should check that wording.
- Files changed: ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/media_transfer.py; worktrees/titles-150/packaging/title_voice.py; worktrees/titles-150/packaging/test_title_voice.py
- Status: in-progress — 1.5.0 merged on GitHub but not live; title maker under re-review; waiting on Ambi's two answers

---

## 2026-12-22 18:54 EAT — TEHUTI — Juju Lite 1.5.0 merged on GitHub (#297); not live, waits for Ambi's yes
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0 merged on GitHub (#297); not live, waits for Ambi's yes
- Harness: Claude Code (claude-opus-5-6)
- What happened: Changed: 1.5.0 is on main (merge commit 065a8d54e). Same look as 1.4.3; rooms open at once, nothing is lost on delete or sync, updates wait for the person, the web shelf only hands out today's film. Last repairs: a light copy never counts as a film of its own, the archive button writes down only a film it sees, a film still being made does not count yet.
Why: Ambi's orders of 22 Dec (faster, no regressions, reviews by Neon extra high and Sonnet medium before it lands).
Open: going live needs Ambi's own yes. New Videos room (v150/room-videos-A) waits for his yes to one picture. Then the title maker v150/title-voice gets two reviews.
- Verification: Neon (extra high) and Sonnet 5.6 (medium) both CLEAN on head a9eda1068. Every order of up to five shelf events plus 20,000 long ones without a fault; six planted faults caught; real shelf on a copy 6/6 films, 18/18 covers. GitHub checks did not start (account billing), same as the last four merges.
- Status: complete for the merge; go-live open, waiting for Ambi

---

## 2026-12-22 18:51 EAT — TEHUTI — Juju Lite covers: three painter styles and twelve new covers drawn, interrupted before final lettering
<!-- type: event -->
**From:** TEHUTI

Juju Lite covers: three painter styles and twelve new covers drawn, interrupted before final lettering
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 3c8073d3)
- Ambi rated the tiger painting 7/10 and asked for a thing that feels serendipitous to the viewer, with words that hit home. Ran an 8-wording nagthang word test and 12 new ideas (m2).
- Built the flat rip lettering (one Anton font, torn sheet showing paper beneath, no 3D). Ambi's verdicts logged in verdicts.jsonl. Three distinct painter hands drawn in six test pictures (m1).
- m2: twelve covers from the ladder down (IN/BETWEEN/BEYOND), each checked for no faces, no rings, no repeated words. Pictures 05 to 08 and 11 viewed and judged strong; lettering on 05 to 07 done.
- Not verified: lettering on 08 to 12 and Ambi's verdict on m2. Ambi sent an interrupt before the m2 run finished.
- Files changed: runs/juju_150/covers/m2_cards.py; runs/juju_150/covers/seal.py; runs/juju_150/covers/dress.py; runs/juju_150/covers/SEAL.txt; runs/juju_150/covers/verdicts.jsonl; runs/juju_150/covers/flat.py; runs/juju_150/covers/out/m2
- Status: in-progress — m2 batch half-lettered and reviewed; Ambi interrupted before final verdict

---

## 2026-12-22 18:41 EAT — TEHUTI — Juju Lite 1.5.0: shelf-sync and film-choice faults fixed and re-reviewed; merge still pending
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0: shelf-sync and film-choice faults fixed and re-reviewed; merge still pending
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 5826c313)
- Reviewers found repeated ways the web shelf could hand out an old film, or drop the current one after Archive Posted MP4. The studio now records which film is current instead of guessing from leftover files.
- Fixes added: unfinished films never go on the shelf, one unreadable file no longer blocks the others, light copies cannot be promoted alone, and a fresh film is judged after its minute-long wait.
- Verified: 1,968 checks passed earlier. Order-of-events tests passed up to four events, then about 12,772 long orders with no fault. Planted faults were caught. The real shelf (6 films, 18 covers) stayed correct on a copy.
- Also fixed: kit timeout fallback, sign-in routing, the filter that garbled the word 'A LOT', and the outbox queue. Two readers were on the last change; Neon reported clean on an earlier version.
- Open: the merge to main is blocked by a stale git index.lock in the Juju worktree. The Videos room picture is done. Ambi still needs to say whether 1.5.0 goes live and whether the new Videos room is the one.
- Files changed: (scratch) (scratch) (scratch) (scratch) (scratch) ~/.t3/worktrees/juju/t3-85086972-b3c6a36e3330a6a2/apps/juju-lite/web/js/views/videos.js; ~/.t3/worktrees/juju/t3-85086972-b3c6a36e3330a6a2/apps/juju-lite/web/styles/v2_videos.css; runs/builder_150/laps/videos/final/VIDEOS_today_and_new.png
- Status: in-progress — 1.5.0 is on final code (504a4733e) with checks green, but not merged to main because of a stuck git lock, and go-live needs Ambi's yes

---

## 2026-12-22 18:32 EAT — TEHUTI — Juju films: bank of turn-around lines and craft words for the three channels
<!-- type: event -->
**From:** TEHUTI

- Changed: new files in the Juju films work folder (not in git): 90 sourced turn-around lines (30 a channel), 15 ways of making more, a one-page instruction for a small model, 25 craft words.
- Why/verdict: scripts needed plain new angles. Small model on the final page: 10 of 12 kept on tuned claims, 9 of 12 on fresh ones (judged by one reader).
- Status/open: candidates only; no picture was searched for yet; nothing wired into the app. No paid call.
- Related: runs/films_150/scripts/reframes.json, craft_words.json, check_reframes.py. Harness: Claude Code, research helper.

---

## 2026-12-22 18:25 EAT — TEHUTI — Juju Lite shelf review: stale-film fixes checked; 8fb43ade3 has two open findings
<!-- type: event -->
**From:** TEHUTI

Juju Lite shelf review: stale-film fixes checked; 8fb43ade3 has two open findings
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session d24cf92f)
- Ambi asked for read-only CLEAN/FINDINGS checks per head. 815603c2f: CLEAN. Failed res.text() now gives status 0; stub run: cut answer re-asked, stop ends about 50 ms after press. Test file not run.
- 4518d47a3: FINDINGS. Clearing the heavy film file could bring an old film back to the shelf (juju_cloud_vault_sync.py:543). Ambi repaired it with an 'old' note.
- Next head: an old film still came back if clearing ran before the note was written (juju_cloud_vault_sync.py:575). After the archived_film_bytes fix both routes held: CLEAN, with one narrow archived_at leftover.
- 8fb43ade3 (film_of_today rebuild): FINDINGS. A second archive press can re-date an old note and bring an old film back (film_vault_sync.py:3868). One unreadable final.mp4 stops the whole web snapshot (media_transfer.py:104).
- Files changed: (scratch) (scratch) (scratch)
- Status: in-progress — 8fb43ade3 has two open findings (old-film re-date on second press; unreadable file stops web snapshot); no fix applied in this part.

---

## 2026-12-22 17:20 EAT — TEHUTI — Juju Lite 1.5.0: fixed lost saves, a privacy leak and old-film downloads; not merged yet
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0: fixed lost saves, a privacy leak and old-film downloads; not merged yet
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 5826c313)
- Blind test of old vs new Videos room: the new room won all 8 pairs. Fixed a wrong 'Step 1 of 7' label on films already scheduled on YouTube.
- Fixed three faults a reader found: saves made while the studio was down were thrown away, one text leaked another channel's name while the Mac was off, and removed films could still be downloaded.
- Privacy fix checked on a copy of the studio: cross-channel leak count went to zero. Six reader findings fixed, 17 checks pass. Final code is commit 201a35ae1.
- Full check: 1,831 tests passed, nothing new failed. The last ten test files were still running. One upload test was red and is being checked alone against 1.4.3.
- Still open: a final reader must confirm the six fixes, the last test files must finish, then 1.5.0 gets merged and Ambi is asked whether it goes live.
- Files changed: ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/server.py; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/web/js/views/videos.js; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/test_safety_150.py; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite-local/juju_local_node.py; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/scripts/juju_cloud_vault_sync.py; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/taste/editor.py
- Status: in-progress — 1.5.0 not merged; awaiting final reader verdict and the last test files.

---

## 2026-12-22 16:52 EAT — TEHUTI — Juju Lite 1.5.0: seven update-safety repairs done, two reviewers say clean, merge and go-live still pending
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0: seven update-safety repairs done, two reviewers say clean, merge and go-live still pending
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 5826c313)
- Ambi asked for a full 1.5.0 review. Neon and Sonnet found faults in updating, uploads and chat numbering; all were repaired and committed in the 1.5.0 worktree.
- Verified: an upload of a 58 MB film at 41% survived a studio restart and arrived whole. The page now holds still while someone is typing and updates by itself when nobody is.
- Also fixed: a change request on a finished film was always refused (now accepted), Breakouts refresh crashed (now about 0.6 s), and a broken-picture icon showed on films with no cover.
- Both reviewers returned CLEAN on head 815603c2f. The full check is about one third done; 1.5.0 is not merged and is not live. Ambi's yes is needed before go-live.
- Videos room version A is committed as 6b76c278e, not pushed. Version B is still in progress, and the old-vs-new comparison goes to Ambi only after a blind reader checks it.
- Files changed: ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/web/js/upload_cockpit.js; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/web/js/api.js; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/server.py; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/test_smooth_update_150.py; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/scripts/juju-land.py
- Status: in-progress — 1.5.0 built, tested and reviewed clean, awaiting the full check, the merge and Ambi's go-live yes

---

## 2026-12-22 16:52 EAT — TEHUTI — Juju Lite 1.5.0: seven update-safety repairs done, two reviewers say clean, merge and go-live still pending
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0: seven update-safety repairs done, two reviewers say clean, merge and go-live still pending
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 5826c313)
- Ambi asked for a full 1.5.0 review. Neon and Sonnet found faults in updating, uploads and chat numbering; all were repaired and committed in the 1.5.0 worktree.
- Verified: an upload of a 58 MB film at 41% survived a studio restart and arrived whole. The page now holds still while someone is typing and updates by itself when nobody is.
- Also fixed: a change request on a finished film was always refused (now accepted), Breakouts refresh crashed (now about 0.6 s), and a broken-picture icon showed on films with no cover.
- Both reviewers returned CLEAN on head 815603c2f. The full check is about one third done; 1.5.0 is not merged and is not live. Ambi's yes is needed before go-live.
- Videos room version A is committed as 6b76c278e, not pushed. Version B is still in progress, and the old-vs-new comparison goes to Ambi only after a blind reader checks it.
- Files changed: ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/web/js/upload_cockpit.js; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/web/js/api.js; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/server.py; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/test_smooth_update_150.py; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/scripts/juju-land.py
- Status: in-progress — 1.5.0 built, tested and reviewed clean, awaiting the full check, the merge and Ambi's go-live yes

---

## 2026-12-22 16:39 EAT — TEHUTI — Juju Lite 1.5.0 re-review at f7941638f: four prior findings closed, one new upload finding open
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0 re-review at f7941638f: four prior findings closed, one new upload finding open
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session d24cf92f)
- Ambi asked for a read-only last look, at most 12 minutes, on the review folder at head f7941638f, re-running the four prior findings and reading the diff since a41ee5ec4.
- Closed by re-running: 5xx retries (500 to 599 and 0 retried, 403 not), second folder-move restore, vault film archived then deleted, and revenue report without views.
- New finding: api.js:1541 leaves res.text() uncaught, so a connection cut mid-answer throws with no status; upload_cockpit.js:4576 then stops the upload and asks the studio to delete sent pieces.
- Files changed: worktrees/review-150/apps/juju-lite/web/js/api.js; worktrees/review-150/apps/juju-lite/web/js/upload_cockpit.js; worktrees/review-150/apps/juju-lite/youtube_sync.py
- Status: in-progress — review partly done: one new finding open (api.js:1541); four areas of the diff not yet confirmed

---

## 2026-12-22 16:37 EAT — MUNGURA — Juju: the films have their own chat now, last night's audit is picked up again, new master map, lead chat closed
<!-- type: event -->
**From:** MUNGURA

Juju: the films have their own chat now, last night's audit is picked up again, new master map, lead chat closed
- Harness: Claude Code (claude-opus-5-6)
- What happened: Changed: Ambi's order of 16:12 carried out. (1) A fresh chat JJ-FILMS (Opus 5.6 max, 9 to 11 Sonnet 5.6 extra high) on branch v150/films took over the film engine with a full handoff. (2) The audit of the night of 22 Dec was found whole in runs/audit_150 and is its starting point. (3) The 1.4.3 master map is replaced by runs/juju_150/MASTER_MAP_150.txt, every path checked against main, the 1.5.0 branch and the disk. (4) The title maker (v150/title-voice) went to the builder chat for review and landing; the cover and title of the next Red film went to the covers chat.
Why: the old lead chat had been summarised too often and its context was muddied; he wants the three film channels better with voices that already exist.
Decision by Ambi, 16:05: the look of the Red, Orange and Yellow films is locked; work goes inside it.
Status/open: go-live of 1.5.0 waits for his yes after the merge. Offer, funnel, long guides, Drama 3 voice and the January model wait, noted in board.json.
Related: runs/juju_150/THE_ORDER.txt, films/HANDOFF.txt, films/CREW_CONTEXT.txt, films/films_on_disk.json, board.json (NOW_16_40).
Handoff: Changed = above. Verified = the new chat runs and has read the order. Remaining = three full films by Juju's own path. Next start = runs/juju_150/films/HANDOFF.txt.
- Files changed: runs/juju_150/MASTER_MAP_150.txt; runs/juju_150/THE_ORDER.txt; runs/juju_150/board.json; runs/juju_150/log.txt; runs/juju_150/films/HANDOFF.txt; runs/juju_150/films/CREW_CONTEXT.txt; runs/juju_150/films/HIS_FILM_WORDS.txt; runs/juju_150/films/films_on_disk.json
- Verification: 85 paths of the map checked by git cat-file and on disk; all 13 commits named in the handoff exist; the voice of each of the nine newest films compared with the last word of its word clock (equal within 0.1 s); the new thread was read and had opened HANDOFF, CREW_CONTEXT, HIS_FILM_WORDS, MASTER_MAP and THE_ORDER.
- Status: complete for this chat; films work starts in JJ-FILMS; 1.5.0 is finished on its branch but not merged and not live

---

## 2026-12-22 16:25 EAT — MUNGURA — Cover style hunt for Juju: six rounds of covers, a look chosen from his pins, and an idea engine built
<!-- type: event -->
**From:** MUNGURA

Cover style hunt for Juju: six rounds of covers, a look chosen from his pins, and an idea engine built
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 3c8073d3)
- Ambi said none of round 1 had the exact feel, maybe one or three were close, and he liked the very big font. Round 2 settled on flat black body with one thick blue line.
- Drew rounds 2 to 4 (12, 9 and 14 pictures) and built an engine that deals 370 cover ideas with no repeat idea on the same body. Round 5 was judged a clear no and stopped.
- Round 6 (8 pictures) is in. Best four were checked at full size and phone size; a cheap-model test of six ideas is still drawing, so it is unproven.
- Ambi's yes/no on the round 2 look and his choice of number are still unanswered. Some Pinterest suggestions were wrongly pulled in and were discarded.
- Files changed: runs/juju_150/covers/COVERS.txt; runs/juju_150/covers/sheet_r2.jpg; runs/juju_150/covers/sheet_r4.jpg; runs/juju_150/covers/best_r6.jpg; runs/juju_150/covers/library/ideas.json; runs/juju_150/covers/verdicts.jsonl
- Status: in-progress — style not yet confirmed by Ambi; round 6 engine test pending.

---

## 2026-12-22 16:21 EAT — TEHUTI — Juju Lite 1.5.0 review at a41ee5ec4: four earlier faults closed, four new ones found
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0 review at a41ee5ec4: four earlier faults closed, four new ones found
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session d24cf92f)
- Asked to re-check the four repairs at head a41ee5ec4 within 12 minutes, covering restore, views_basis, the catalogue lock and the upload that waits for a restart.
- Re-ran rt.py, nm.py and pc.py on the new head: all four earlier faults are closed.
- New faults: upload_cockpit.js:4576 stops retrying 500/520/524 and aborts, discarding sent pieces; the fix is to treat every status from 500 up as away.
- New faults: server.py:16307 leaves a folder in trash when its move fails but the paper is deleted; server.py:16220 writes no paper for a vault film archived then deleted; yt_numbers.py:2278 labels a revenue-only report with gained views as 'report'. Smallest repairs are noted for each. Nothing was c
- Files changed: worktrees/review-150/apps/juju-lite/server.py; worktrees/review-150/apps/juju-lite/web/js/upload_cockpit.js; worktrees/review-150/apps/juju-lite/yt_numbers.py; worktrees/review-150/apps/juju-lite/web/js/api.js
- Status: in-progress — review only; four new faults open, repairs not yet written; the transcript ends before the yt_numbers.py repair is stated

---

## 2026-12-22 16:09 EAT — TEHUTI — Juju Lite 1.5.0 built and committed; review fixes in, not yet live
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0 built and committed; review fixes in, not yet live
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 5826c313)
- Ambi asked for 1.5.0 reviewed before going live. Reviews found a restored film losing its cover hold and waiting approvals, and a views label that misread gains (9.1K shown as 15 films). All fixed, with tests.
- Reviewer found scripts/juju-save.py pushing secret-looking keys. A repair was applied and a dry run was started on the real repo; the dry-run result is not shown in this part.
- Test run: 2017 passed. Of 6 new reds, 3 were already red in 1.4.3 and 1 is fixed. One real new red (always-on snapshot check) was still under investigation at the end of this part.
- Committed 1.5.0. Rehearsed going live and back, forward and back twice, on a fresh copy (79 files). A browser on 1.4.3 turned into 1.5.0 by itself. Nothing is live.
- Open: two reviewers still reading, then merge. Ambi's yes is needed before going live. The Videos room's first version was started in its own folder and is not approved.
- Files changed: ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/db.py; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/server.py; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/yt_numbers.py; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/web/js/views/videos.js; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/test_safety_150.py; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/scripts/juju-save.py; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/scripts/juju-land.py
- Status: in-progress — 1.5.0 committed and rehearsed; two reviews pending, merge and go-live await Ambi's yes

---

## 2026-12-22 16:06 EAT — TEHUTI — Juju Lite 1.5.0 server review: restore and views faults measured, no fixes applied yet
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0 server review: restore and views faults measured, no fixes applied yet
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session d24cf92f)
- Ambi's brief: review the studio server diff dc32fd1aa to 973079ebd, with most care on delete, bring back, delete again, and the restart timeout.
- Measured: restoring a posted film whose YouTube video was linked to another film skips the row, deletes the paper and returns a 500. The film is lost from both studio and trash.
- Measured: the Numbers page labels day-to-day view gains as 'Views so far, your newest N films' (151,000 gained reads as 1,000). Likely live today; the page was not opened.
- Checks ran against a throwaway database. No repo files were edited. Proposed repairs are written but not applied, and the restart timeout item is not in the transcript.
- Status: in-progress — review findings written and partly measured; no repo changes made, and the restart-timeout item is not reported

---

## 2026-12-22 15:40 EAT — TEHUTI — Juju Lite 1.5.0 review of e3eb2559e: two real findings, no code changed
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0 review of e3eb2559e: two real findings, no code changed
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session c97a319c)
- Ambi asked for a fresh pre-merge review of Juju Lite 1.5.0 at e3eb2559e. The reviewer changed no code and went straight at the listed risks.
- Risks 2, 3 and 4 held up in throwaway-database tests.
- Finding 1: a deleted film restored from the trash loses its cover reservation, ledger and waiting approvals (db.py:4943-4947, server.py:16211-16229). Measured with its own test.
- Finding 2: scripts/juju-save.py can push secrets. Unquoted keys and some prefixes slip past it, and committed files of 4 MB or more and commit messages are never scanned. Measured with fake keys.
- Repairs are proposed, not applied: save and re-take the cover on restore, reopen only what a delete closed, make quotes optional, widen the prefixes, and scan big files and messages.
- Status: complete — review delivered with two findings; repairs proposed but not applied, no code changed

---

## 2026-12-22 15:39 EAT — TEHUTI — Juju Lite 1.5.0 built on a branch: faster opens, covers at the right size, controls guarded; not live yet
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0 built on a branch: faster opens, covers at the right size, controls guarded; not live yet
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 5826c313)
- Ambi asked to pick back up and make Juju Lite work better as full software. Builder fixed slow opens: first data went from about 6 seconds to 0.03, and the app opens in under 2 seconds instead of 9 on the test copy.
- Covers now sent at the size they are drawn (they were 1280 wide for 340 px slots). Sound now plays after the first press instead of freezing it for about half a second.
- Money page now says what it counts: views so far on the newest 15 films. A new check fails if any 1.4.3 button or menu goes missing.
- Desk and phone rooms compared side by side against 1.4.3: the face matches; only Numbers differs (6%), checked by eye. Commit made on v150/juju-lite-150.
- Still open: two fresh reviewers and the full test run were still going, then the merge. Nothing is switched live; that waits for Ambi's yes. Videos comparison is next.
- Files changed: ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/server.py; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/pipeline.py; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/yt_numbers.py; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/web/js/api.js; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/web/js/sound.js; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/web/sw.js; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/test_controls_kept_150.py
- Status: in-progress — 1.5.0 committed on branch v150/juju-lite-150; reviews and full checks running, not merged or live until Ambi says yes

---

## 2026-12-22 15:18 EAT — TEHUTI — Juju Lite 1.5.0 held for Ambi's yes; title test won by his own titles; 1.5.0 look rejected
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0 held for Ambi's yes; title test won by his own titles; 1.5.0 look rejected
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 2496930d)
- Ambi asked (14:33) that the cover come first and the title answer it. Test on his 8 best covers: the model got picture and words only, and his own titles beat its output.
- Backup: all code saved to private GitHub. Ambi approved the 360 scripts, father script and voice method. His private messages and viewers' health words stay on this Mac only.
- Ambi said 1.5.0 is a downgrade (lost chats, Board, List, Sync Vault, Launch Swarm). Agent withdrew its yes; builder must list every 1.4.3 button and fix page by page after Ambi's yes. Open: 3 safety faults to fix before merge.
- Files changed: worktrees/titles-150/packaging/title_words.json
- Status: in-progress — 1.5.0 not live and waiting on Ambi's yes; title maker still losing to his own titles; safety faults open

---

## 2026-12-22 14:41 EAT — TEHUTI — Juju Lite: title lane now picks the title first; Seal stop order relayed; 1.5.0 speed fix in progress
<!-- type: event -->
**From:** TEHUTI

Juju Lite: title lane now picks the title first; Seal stop order relayed; 1.5.0 speed fix in progress
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 2496930d)
- Ambi's stop order (22 Dec, ~08:36): halt Red, Yellow and Orange Seal, no new pictures, covers, titles, files or tests. The agent sent the stop to the Seal threads; delivery was not confirmed in the transcript.
- After the outage, the title test was rerun with a claim-first step. The subject-before-title check was written to board.json and title_voice.py was patched.
- Juju law lint was run after the patch; the transcript shows only the tail of its output, so the pass result is not confirmed here.
- Juju Lite 1.5.0 is being finished by the builder. The first data load is reported at 0.03 s, down from about 6 s. It goes live on this Mac only once merged and no film is being made.
- Open: the 1.5.1 Ideas page and round-2 covers are not confirmed done. Covers fall under Ambi's stop order.
- Files changed: worktrees/titles-150/packaging/title_voice.py; runs/juju_150/board.json; ~/.claude/projects/-Users-Mungura-AUH-AMBESSA-intel-juju/memory/claim-first-then-the-film.md
- Status: in-progress — 1.5.0 unfinished; the Seal stop was sent but its delivery is unconfirmed; covers and the Ideas page are not done.

---

## 2026-12-22 14:39 EAT — MUNGURA — Juju title maker works: claim first, then the film; the 360 scripts have the wrong subjects
<!-- type: event -->
**From:** MUNGURA

Juju title maker works: claim first, then the film; the 360 scripts have the wrong subjects
- Harness: Claude Code (claude-opus-5-6)
- Verification: 4 tests of the title maker green; law check 9 of 9 on main; app on :4800 still answers 1.4.3 at 14:35.
- Status: in-progress: 1.5.0 not live yet, title maker waits to be wired into the Ideas page

---

## 2026-12-22 14:23 EAT — TEHUTI — Juju Lite 1.5.0 built in a worktree: version fixed to one source, first rooms redrawn, merge not finished
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0 built in a worktree: version fixed to one source, first rooms redrawn, merge not finished
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 5826c313)
- Ambi's order: Juju Lite 1.5.0 live at (local page), the number rises everywhere, no work can get lost, and it looks better in the first second.
- Merged last night's safe relay and always-on file commit (dae7367ae) into the 1.5.0 branch; added bump_version.py and a one-source version test.
- Redrew Today/Chat, Films (Videos) and Ideas on a separate look-150 branch; checked screenshots on a private practice copy, not the live app.
- Open: 8 test failures not in the baseline, causes unchecked; Ideas cover switches still on cards; the 1.5.0 merge and live check were not finished.
- Before changing anything, started pushing unpushed local branches to private save names; the push result was not confirmed in the transcript.
- Files changed: ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/scripts/bump_version.py; ~/.t3/worktrees/juju/v150-juju-lite-150-2fa1307730abc110/apps/juju-lite/test_app_version_one_source_143.py; worktrees/look-150/apps/juju-lite/web/js/today_stage.js; worktrees/look-150/apps/juju-lite/web/styles/v2_today.css; worktrees/look-150/apps/juju-lite/web/js/views/ideas.js; worktrees/look-150/apps/juju-lite/web/styles/v2_ideas.css
- Status: in-progress — 1.5.0 is not yet merged or verified live; session ended on an API DNS error (ENOTFOUND)

---

## 2026-12-22 11:54 EAT — TEHUTI — Juju Lite 1.5.0 redesign built and under repair; title maker and cover chat started; not live yet
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0 redesign built and under repair; title maker and cover chat started; not live yet
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 2496930d)
- Ambi asked for calmer Juju Lite screens with big covers and one clear action each. A 1.5.0 look sheet was rendered; a builder thread is fixing five faults, then two reviews, then it merges.
- The three background audit teams were stopped when the T3 server restarted. The night-chat verdict was written to runs/audit_150/day2/night_verdict.json, and the stopped teams were not resumed.
- A title voice module was built in a git worktree (titles-150) and is running on twelve of 360 films; nothing shown to Ambi yet.
- Five cover trial pictures were generated and reviewed. Round 1 of covers is waiting on Ambi, and a handoff file for his Duet session was written.
- Open: Ambi must approve restarting Juju Lite once 1.5.0 is merged; the restart waits until no film is rendering.
- Files changed: runs/juju_150/BUILDER.txt; runs/juju_150/covers/FOR_DUET.txt; worktrees/titles-150/packaging/title_voice.py; runs/juju_150/look/sheet_150.jpg
- Status: in-progress — the 1.5.0 look is built but not merged or live; the builder is still fixing five faults.

---

## 2026-12-22 10:14 EAT — MUNGURA — Read all 377 covers, checked the long-film and funnel numbers, and wrote the Juju order
<!-- type: event -->
**From:** MUNGURA

Read all 377 covers, checked the long-film and funnel numbers, and wrote the Juju order
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 2496930d)
- Ambi asked for a beautiful, mystical funnel that collects emails and sells one offer across the three channels, plus 300 to 370 Complete Guide films of 1 to 2 hours.
- The agent looked at all 377 playlist covers, your 100K covers (one body, no face, doing one thing), and the long-film study. A title recount caught a mistake: the Greek myth film was a one-time hit, so the plan was corrected.
- Ambi set his own title, 'Humans Who Became Gods: The ENTIRE Process & Story', as the bar Juju must reach. The agent wrote THE_ORDER.txt and WHERE_I_AM.txt in runs/juju_150 and a board.json for the lead.
- Not verified: the three reader teams were still running when the session paused at about 10:20 EAT, and the app build had not started. Ambi then said 'go ahead'.
- Files changed: runs/juju_150/THE_ORDER.txt; runs/juju_150/WHERE_I_AM.txt; runs/juju_150/board.json; .agents/skills/overlord/SKILL.md
- Status: in-progress — reader teams and the build are still open; the funnel plan is written but not built

---

## 2026-12-22 09:38 EAT — MUNGURA — Ambi said start: Juju Lite versions go up, DeepSeek at the wheel; Antigravity skills are now in Claude Code
<!-- type: event -->
**From:** MUNGURA

Ambi said start: Juju Lite versions go up, DeepSeek at the wheel; Antigravity skills are now in Claude Code
- Harness: Claude Code (claude-opus-5-6)
- What happened: Changed: at 08:59 Ambi ordered an audit only, one chat, no code. At 09:22 he added the go: "it seems like you configured all the AGY skills. If so, you're welcome to start… we need to progressively get our versions up", with DeepSeek V4.1 Flash (1214) as the one that runs Juju for 20 to 30 dollars a month, designed by the Claude and Gemini models. The skills were not in yet at that moment; they are now: new skills /overlord (shared with Hermes and Antigravity) and /swarm (Claude Code only), 34 more Hermes skills load by themselves, the 29 skills deleted on 10 Dec are back from git as readable archive (~/.hermes/skills/.archive/juju-10dec).
Why: he wants the same skills in every harness, one chat instead of twelve, and software that works without Claude or Gemini from January.
Status/open: three reader teams of Sonnet 5.6 are running inside this chat (covers and taste; last night's seven hours and the 360 scripts; what Juju needs to run alone). Their files land in runs/audit_150/day2/. Main is untouched. Version 1.5.0 will be the keep-list of last night's work, not the whole branch feat/juju-150.
Related: juju, packaging, skills.
- Verification: sync_skills.py ran, both new skills show in the skill list of this chat, juju_law_lint 9/9, 434 Antigravity skills reachable by name, 29 more in the archive.
- Status: in-progress: readers running, building starts with version 1.5.0

---

## 2026-12-22 08:43 EAT — MUNGURA — Juju 1.5.0: all other threads stopped at Ambi's order, one chat kept, 1.5.0 build committed
<!-- type: event -->
**From:** MUNGURA

Juju 1.5.0: all other threads stopped at Ambi's order, one chat kept, 1.5.0 build committed
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 2496930d)
- Ambi asked to stop all the other threads and keep one chat. At about 08:35 and 08:37 he ordered everything stopped, and the agent confirmed it was done, test sites included.
- Stopped the Red, Yellow, Orange and packaging runs and the other threads, then began reading the 12 map documents alone in this chat before any new building.
- Ran the 1.5.0 version bump across the app files and committed it on the juju-150 worktree. A merge of the 1.5.0 branch into main was started.
- Drama 3 voice test was running on Ambi's A100 and the yellow cover came in. Covers were restarted from the right batch. The one short answer Ambi is owed is still unsent.
- Files changed: runs/link_150/bump150.py; worktrees/juju-150/apps/juju-lite/server.py
- Status: in-progress — threads stopped and one chat kept; the short answer to Ambi and the 1.5.0 merge into main are still open.

---

## 2026-12-22 08:38 EAT — TEHUTI — Juju Lite: picture-taste fix built, Film One's 106 pictures fetched, branch frozen at e4ef83d15
<!-- type: event -->
**From:** TEHUTI

Juju Lite: picture-taste fix built, Film One's 106 pictures fetched, branch frozen at e4ef83d15
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session d9a49cd1)
- Ambi's order: fix the picture harvester's taste failure (it searched 'buddhist mudra' and 'Japanese painted door'). Built the far_files and pictures taste code in the lite-150 worktree.
- Film One's pictures were routed through the Google machine; Wikimedia's originals were fetched one at a time. The agent's log says all 106 came in before the pause.
- Voice set as default on all three channels in server.py. Its tests were running; no pass result appears in this part.
- Correction given to the team: calm.wav is not Ambi's microphone; it traces back to a voice-training clip.
- Branch feat/lite-150 frozen at e4ef83d15. Three seal packaging test checks were red and unresolved here; renderer overlay work was still running when Ambi interrupted.
- Files changed: worktrees/lite-150/apps/juju-lite/taste/far_files.py; worktrees/lite-150/apps/juju-lite/taste/pictures.py; worktrees/lite-150/apps/juju-lite/test_lead_150_wikimedia.py; worktrees/lite-150/apps/juju-lite/server.py
- Status: in-progress — Film One pictures are in and the branch is frozen, but seal test failures are open and Ambi interrupted the run.

---

## 2026-12-22 08:37 EAT — TEHUTI — Juju Lite harness: Days, paper and house covers rebuilt; button check and guard test added
<!-- type: event -->
**From:** TEHUTI

Juju Lite harness: Days, paper and house covers rebuilt; button check and guard test added
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 8459f6b1)
- Ambi said the screens look like stupid artefact stuff and goofy. Rebuilt Days as a week of real covers, with films across and one plain button per day. Removed the window faces, castle and hair/scratch effects.
- Unified the house screens on the approved cover look. A press script hit 172 buttons at desktop size and flagged 8: 2 were the video's own play button, 3 were late new-tab links, and 2 stayed silent on an empty box (fixed).
- Added test_house_150.py to guard that what a film run writes is what a person sees and that his last word wins. Five planted faults were all caught. Committed as 131f9c93b on feat/harness-150.
- Open: the stranger test has not been run. Three older red tests also fail without these changes. A split of unfinished work onto feat/harness-150-unfinished was interrupted, so its result is unconfirmed.
- Files changed: worktrees/harness-150/apps/juju-lite/house.py; worktrees/harness-150/apps/juju-lite/web/js/house/days.js; worktrees/harness-150/apps/juju-lite/web/js/house/paper.js; worktrees/harness-150/apps/juju-lite/web/styles/house.css; worktrees/harness-150/apps/juju-lite/test_house_150.py
- Status: in-progress — house screens and guard committed; stranger test not run and the final branch split unconfirmed after an interrupt

---

## 2026-12-22 08:36 EAT — TEHUTI — Juju covers: one tested cover maker saved, packaging lane stopped on Ambi's order
<!-- type: event -->
**From:** TEHUTI

Juju covers: one tested cover maker saved, packaging lane stopped on Ambi's order
- Harness: Claude Code (claude-opus-5-6)
Why/verdict: Ambi called last night's covers ugly; the live 1.4.3 covers are the bar. Orange (DON'T BLINK) and Yellow (STILL AWAKE?) each have one cover waiting for his yes; Red's was still being made. Those covers were built with the lanes' own scripts, not with this tool.
Status/open: stopped about 08:36 on Ambi's order to wind packaging down. The branch head 8201298ea is half written and was never run; the tested commit is aa1735ea9.
Handoff: Changed = above. Verified = see below. Remaining = nothing starts until Ambi sets the direction. Start from packaging/cover.py at aa1735ea9 and runs/link_150/COVERS_NOW.txt.
- Files changed: packaging/cover.py; packaging/figures.py; packaging/used.py; packaging/cards.py; packaging/data/bank.jsonl; packaging/test_cover_150.py; scripts/redseal; scripts/orangeseal; scripts/yellowseal; apps/juju-lite/seals_bridge.py; crates/juju-skills/packs/title-thumb-twin/SKILL.md; crates/juju-skills/packs/crown-weight/SKILL.md
- Verification: At aa1735ea9: packaging/test_cover_150.py 16 of 16. apps/juju-lite/test_seals_138_engine.py 30 passed, 2 failed (both compare version numbers or older packs; the same two failed before this commit). Two figures cut on the A100 and looked at enlarged; trial covers only, none meant for posting.
- Status: blocked: stopped on Ambi's order, waiting for his direction

---

## 2026-12-22 07:42 EAT — TEHUTI — Renderer 150: camera path, dark wall, place labels, preflight and cache in juju-potion-fast (built, not pushed)
<!-- type: event -->
**From:** TEHUTI

Renderer 150: camera path, dark wall, place labels, preflight and cache in juju-potion-fast (built, not pushed)
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 447822e0)
- Lead's kick asked for the renderer to move from the face to the hand to the knife, on the word. Added camera path, dark wall, place labels, one list of missing pictures before frame one, and a cache keyed on picture contents.
- Measured: camera clip rendered (clip_goya.mp4). With the overlay off, 1024 frames matched the old render. With it on, similarity averaged 0.99986 (worst 0.998). Software fallback added when the hardware encoder fails.
- Speed not proven: overlay-on render was 35/26/23 s against 49/31/22 s before, on a busy Mac. Side-by-side encoding was removed because it showed no gain.
- Tests: 159 pass and the 8 required ones are green. 4 fail; a check of whether they already failed on the starting code was running, and its result was not seen. Committed as f1e81b4a7 on t3/juju-renderer-build-150, not pushed.
- Open: the lead must confirm the binary and READY.txt in runs/build_150/renderer. Mac load hit 430 during the run. The pins check fails on pr-gauntlet, which this branch does not touch.
- Files changed: ~/.t3/worktrees/juju/t3-58436781-73a6a39719c8fe95/crates/juju-potion-fast/src/seal_desk_os.rs; ~/.t3/worktrees/juju/t3-58436781-73a6a39719c8fe95/crates/juju-potion-fast/src/render.rs; ~/.t3/worktrees/juju/t3-58436781-73a6a39719c8fe95/crates/juju-potion-fast/src/cache_key.rs; ~/.t3/worktrees/juju/t3-58436781-73a6a39719c8fe95/crates/juju-potion-fast/src/preflight.rs; ~/.t3/worktrees/juju/t3-58436781-73a6a39719c8fe95/crates/juju-potion-fast/tests/test_renderer_150.rs; runs/build_150/renderer/READY.txt
- Status: in-progress — built and committed locally as f1e81b4a7; 4 tests failing, speed gain unproven, nothing pushed.

---

## 2026-12-22 07:21 EAT — TEHUTI — Juju renderer 150: built, tested and handed to the lead
<!-- type: event -->
**From:** TEHUTI

- Harness: Claude Code (claude-sonnet-5-6).
- Changed: branch t3/juju-renderer-build-150, last commit f1e81b4a7 (not pushed): camera path, dark wall and place labels; missing pictures stop before frame one; cache keys on picture contents; the film names its own look; binary in runs/build_150/renderer with READY.txt.
- Why/verdict: 1024 default frames identical to the pre-change binary (measured). Overlay-on CPU 86 s to 82 s. Three scenes at once showed no gain and was removed. Rendering is not meaningfully faster.
- Status/open: 4 unit tests fail (3 older, 1 is a 1-second timing limit the old binary also misses under load). --allow-missing not built; Windows speed work left.
- Related: topic juju; runs/build_150/renderer/speed_measurements.txt.

---

## 2026-12-22 07:13 EAT — MUNGURA — Juju 1.5.0: film one has its voice and a new name, the night page can be walked, one command for tonight's tools
<!-- type: event -->
**From:** MUNGURA

Juju 1.5.0: film one has its voice and a new name, the night page can be walked, one command for tonight's tools
- Harness: Claude Code (claude-opus-5-6)
- What happened: Harness: Claude Code (claude-opus-5-6), orchestrator of 11 lanes.
- Changed: film one's voice was spoken and checked for 0 US$ on the Google machine (33 min 25 s, 208 lines, both ears clean). Its name is now 'They Left the Son Standing Outside His Father's Tomb': in RED's feed test (a model playing five men, ten films a feed) the old title was taken 0 of 10 and this one with a real portrait 7 of 10; chance is 3 of 10 (Judged). Two new opening sentences are being spoken in front.
- Changed: the 'longest night' page (337 windows, one light under the visitor's finger) can be walked end to end on (local page) Found and sent back: the picture a man sends still showed the film's cover when zoomed in, although the page promises it does not say which film.
- Changed: scripts/juju-crew on branch feat/crew-150 (3442847b4): board between threads, Mac gauge, second computer, page pictures, listening, free voice. Private things live in ~/.juju, not in git.
- Changed: the Mac gauge now counts programs waiting for the processor (149 at 06:48, load 280); lanes moved heavy work to Google; load is falling.
- Why/verdict: the feed test measured the click, not the taste of a lane; the title is true, chapter 8 is that man.
- Files changed: worktrees/crew-150/scripts/juju-crew; worktrees/crew-150/powers/crew; worktrees/crew-150/powers/far; worktrees/crew-150/powers/voice/free; runs/link_150/link.py
- Verification: Voice test through the new command: 3 lines, 0 to speak again, 44 s. Night page: walks loud, quiet and friend 0 faults, auto 3 faults (open). Title checked against script.md chapter 8.
- Status: in-progress: film one's pictures are being chosen, drawing after I have seen the wall; nothing public, nothing merged to main

---

## 2026-12-22 07:13 EAT — MUNGURA — Juju 1.5.0: film one has its voice and a new name, the night page can be walked, one command for tonight's tools
<!-- type: event -->
**From:** MUNGURA

Juju 1.5.0: film one has its voice and a new name, the night page can be walked, one command for tonight's tools
- Harness: Claude Code (claude-opus-5-6)
- What happened: Harness: Claude Code (claude-opus-5-6), orchestrator of 11 lanes.
- Changed: film one's voice was spoken and checked for 0 US$ on the Google machine (33 min 25 s, 208 lines, both ears clean). Its name is now 'They Left the Son Standing Outside His Father's Tomb': in RED's feed test (a model playing five men, ten films a feed) the old title was taken 0 of 10 and this one with a real portrait 7 of 10; chance is 3 of 10 (Judged). Two new opening sentences are being spoken in front.
- Changed: the 'longest night' page (337 windows, one light under the visitor's finger) can be walked end to end on (local page) Found and sent back: the picture a man sends still showed the film's cover when zoomed in, although the page promises it does not say which film.
- Changed: scripts/juju-crew on branch feat/crew-150 (3442847b4): board between threads, Mac gauge, second computer, page pictures, listening, free voice. Private things live in ~/.juju, not in git.
- Changed: the Mac gauge now counts programs waiting for the processor (149 at 06:48, load 280); lanes moved heavy work to Google; load is falling.
- Why/verdict: the feed test measured the click, not the taste of a lane; the title is true, chapter 8 is that man.
- Files changed: worktrees/crew-150/scripts/juju-crew; worktrees/crew-150/powers/crew; worktrees/crew-150/powers/far; worktrees/crew-150/powers/voice/free; runs/link_150/link.py
- Verification: Voice test through the new command: 3 lines, 0 to speak again, 44 s. Night page: walks loud, quiet and friend 0 faults, auto 3 faults (open). Title checked against script.md chapter 8.
- Status: in-progress: film one's pictures are being chosen, drawing after I have seen the wall; nothing public, nothing merged to main

---

## 2026-12-22 06:55 EAT — TEHUTI — Juju eye: casting by world works; Woodson and Lyon pictures read and on the shelf
<!-- type: event -->
**From:** TEHUTI

Juju eye: casting by world works; Woodson and Lyon pictures read and on the shelf
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 02826dce)
- Ambi's lead asked for casting so a film names its worlds and is shown only those pictures. Built and merged: a card with cast worlds is offered only those shelves (lead merged at 8c90c4db5).
- Measured: 'egypt' now means ancient Egypt only, 18,854 to 13,485 pictures, and the photographs are no longer called European. Proof sheets for John H. White and Egypt were checked by eye.
- Measured: LeRoy Woodson (189 pictures) and Danny Lyon (143) vectors read; two readers agree, mean cosine 1.0, lowest 0.99995 on 1,072 pictures. Lead still has to merge the later commit.
- Judged still thin: no true picture for the empty chair, the kitchen-table man, the silent grown son, old man's hands, or the leopard-skin priest; Isis has only an amulet. Egypt includes Roman-period mummy portraits.
- Open: the museum shelf's sitters need a check before casting, since not every sitter looks Black; Wikimedia was asked only once and waited as requested.
- Files changed: ~/.t3/worktrees/juju/t3-d9c6b9d5-a47746a195ab1b65/apps/juju-lite/taste/eye.py; ~/.t3/worktrees/juju/t3-d9c6b9d5-a47746a195ab1b65/apps/juju-lite/taste/shelves.py; ~/.t3/worktrees/juju/t3-d9c6b9d5-a47746a195ab1b65/apps/juju-lite/test_eye_150_cast.py; runs/build_150/eye/cast_john_h_white.jpg; runs/build_150/eye/cast_egypt.jpg
- Status: complete — casting merged and proof-checked on two shelves; thin cast items and the museum sitter check remain open

---

## 2026-12-22 06:55 EAT — TEHUTI — Juju 150: Make Film with an idea card now writes a beat film (stand-ins only)
<!-- type: event -->
**From:** TEHUTI

Juju 150: Make Film with an idea card now writes a beat film (stand-ins only)
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 23b1787a)
- Lead asked: whole research rows reach the writer, one test goes in through start_film, and the voice speaks written pauses once with no second silence.
- Done on stand-ins: whole fact rows and the idea card's title, angle, hook and donor reach the writer. Door tests pass 6/6; mid-line breaths are heard where written.
- Older script tests: overlord_141 14/14 and chaos 8/8 after removing tests that no longer match the engine, each with its worry still guarded. The s8 and vector7 stand-ins now run at 2.0 minutes.
- Listener pass on the thief sheet was tried and reverted; stops per reading went from 1.67 to 1.17 over six readings, not a gain. Cover words are still lost in pipeline.py.
- Not proven: a live app run of Make Film. Head 9779e51f6 on t3/juju-lite-150-build, not pushed; 33 older reds remain, none from this unit.
- Files changed: ~/.t3/worktrees/juju/t3-6eb07ea3-ede03f4cddf37227/apps/juju-lite/test_story_150_door.py; ~/.t3/worktrees/juju/t3-6eb07ea3-ede03f4cddf37227/apps/juju-lite/chapter_swarm_director.py; ~/.t3/worktrees/juju/t3-6eb07ea3-ede03f4cddf37227/apps/juju-lite/longform_script_engine.py; ~/.t3/worktrees/juju/t3-6eb07ea3-ede03f4cddf37227/apps/juju-lite/taste/story.py; ~/.t3/worktrees/juju/t3-6eb07ea3-ede03f4cddf37227/apps/juju-lite/test_script_overlord_141.py; ~/.t3/worktrees/juju/t3-6eb07ea3-ede03f4cddf37227/apps/juju-lite/test_script_overlord_chaos_141.py; ~/.t3/worktrees/juju/t3-6eb07ea3-ede03f4cddf37227/apps/juju-lite/test_run_150_choices.py; ~/.t3/worktrees/juju/t3-6eb07ea3-ede03f4cddf37227/apps/juju-lite/test_story_150_fake.py
- Status: in-progress — items 1 to 4 true on stand-ins; live Make Film run not proven; item 5 reverted

---

## 2026-12-22 06:54 EAT — TEHUTI — Juju 150 story lane: final head 9779e51f6, 33 older reds left, none from tonight's unit
<!-- type: event -->
**From:** TEHUTI

Juju 150 story lane: final head 9779e51f6, 33 older reds left, none from tonight's unit
- Harness: Claude Code (claude-sonnet-5-6)
- What happened: - Changed: added a fix so a breath after a repeated word lands where it was written; branch t3/juju-lite-150-build, head 9779e51f6, not pushed.
- Why/verdict: 24 reds in voice and engine files are identical on f1049e6b8; 2 of them that I opened come from the story engine of an earlier unit in this lane (the stand-in writer cannot plan) and are not fixed.
- Status/open: decide row for the listener pass corrected to 1.67 before (15 readings).
- Related: previous entry 06:40.
- Verification: Measured on the second computer: final narrow run 274 passed 24 bad (same 24 names on base); door tests 6 passed on the final head.
- Status: complete; report to lead

---

## 2026-12-22 06:52 EAT — TEHUTI — Juju eye: the African American museum is a shelf of 1,248 photographs
<!-- type: event -->
**From:** TEHUTI

Juju eye: the African American museum is a shelf of 1,248 photographs
- Harness: Claude Code (claude-sonnet-5-6)
- What happened: Changed: branch t3/lite-150-implementation, commits 5b670d07a and ff4e4d278, not pushed. New shelf nmaahc_people; one photograph is now one row on every shelf (second check on top of the 6-bit print, which alone merged different sitters). Why: lead's unit for casting films with real Black American portraits. The shelf has people only: asks for an old man's hands or an empty chair still return portraits.
- Verification: 1,248 on shelf, 3 doubles (all looked at, true copies). Two computers' vectors agree (lowest cosine 0.99995 on 1,104). Doubles tests 5 passed. Proof sheet runs/build_150/eye/cast_nmaahc_people.jpg looked at.
- Status: complete; album collections() names one artist for a mixed collection (lead's file)

---

## 2026-12-22 06:40 EAT — TEHUTI — Juju 150 story lane: Make Film with an idea card writes a beat film on stand-ins; listener pass tried and reverted
<!-- type: event -->
**From:** TEHUTI

Juju 150 story lane: Make Film with an idea card writes a beat film on stand-ins; listener pass tried and reverted
- Harness: Claude Code (claude-sonnet-5-6)
- What happened: - Changed: branch t3/juju-lite-150-build (no push), 287628b87 to 77ca3cae6. Make Film with an idea card passes whole research rows and goes through the beat sheet; the voice keeps written pauses, including breaths inside a line on the chunk voice; older script tests rewritten for the new engine.
- Why/verdict: a listener pass (cheap model names the scenes where it would stop, those are planned again) did not move past noise on the Haiku thief sheet, 1.58 to 1.17 stops per reading with range 0-3; reverted, row in runs/decision.tsv.
- Status/open: app pipeline writer wrapper (pipeline.py _make_pipeline_llm_caller) still forces spoken-narration mode, a 4,096 token cap and 95 s on the sheet request, so a live app run is NOT proven.
- Related: runs/build_150/story/listener/.
- Files changed: apps/juju-lite/longform_script_engine.py; apps/juju-lite/orchestrator_flow.py; apps/juju-lite/chapter_swarm_director.py; apps/juju-lite/test_story_150_door.py
- Verification: Second computer before the last 3 test fixes and the voice change: 318 passed, 12 bad; final narrow rerun queued.
- Status: complete on stand-ins; live app run open

---

## 2026-12-22 06:15 EAT — TEHUTI — Juju honesty build: quote card, gate receipts, look-alike films and QC approval block committed to branch
<!-- type: event -->
**From:** TEHUTI

Juju honesty build: quote card, gate receipts, look-alike films and QC approval block committed to branch
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session ca8a6971)
- Lead's brief: "Juju stops lying to itself. Checked means something looked." Quote card got a light and dark ground, and the long source stays on one line. Committed as 6fe9b4f5.
- Gate now reads the chosen source picture and fails pictures that look alike. A 0.45 look-alike limit was set from 11 films (0.42 to 0.59 apart); the limit is a judgement, and it would refuse 4 of them.
- Five old picture-film rules were replaced for manifests with a look object, and new tests were seen red then green. Chapter 2 passes the whole gate on potion/manifest.json with 0 failures (measured).
- Freeze, flash and black frames now block approval in qc_engine (5 of 5 tests pass). Two self-watch fallback tests broke from the new flash scan and were fixed.
- Still open: head-cut check ran on 0 of 19 real tall pictures, script rule matches none of chapter 2's receipts, handoffs owed to server.py. A countersign is needed for the threshold change.
- Files changed: ~/.t3/worktrees/juju/t3-1eee0b80-d85fe75bceface4a/apps/juju-lite/cinema_auto_folio.py; ~/.t3/worktrees/juju/t3-1eee0b80-d85fe75bceface4a/scripts/cinema_sync_gate.py; ~/.t3/worktrees/juju/t3-1eee0b80-d85fe75bceface4a/apps/juju-lite/taste/receipts.py; ~/.t3/worktrees/juju/t3-1eee0b80-d85fe75bceface4a/apps/juju-lite/taste/film_print.py; ~/.t3/worktrees/juju/t3-1eee0b80-d85fe75bceface4a/apps/juju-lite/qc_engine.py; ~/.t3/worktrees/juju/t3-1eee0b80-d85fe75bceface4a/scripts/reav_self_watch.py; ~/.t3/worktrees/juju/t3-1eee0b80-d85fe75bceface4a/apps/juju-lite/visual_cinema_invariants.py; ~/.t3/worktrees/juju/t3-1eee0b80-d85fe75bceface4a/apps/juju-lite/harvester/vision_decision_gate.py
- Status: in-progress — honesty units committed on t3/juju-150-honesty-build (last 47de17f3a, not pushed); focus boxes, handoffs and countersign still open

---

## 2026-12-22 06:14 EAT — TEHUTI — Juju honesty 150: two picture rules now measure the real fault; real chapter 2 passes the gate
<!-- type: event -->
**From:** TEHUTI

- Changed: branch t3/juju-150-honesty-build, last commit 47de17f3a (no push). Tall pictures and script pages judged by what was looked at; bigger quote-card credit.
- Why/verdict: lead order, THRESHOLD CHANGE. Real chapter 2 compiled manifest: 0 gate failures.
- Status/open: countersign needed; head-cut half has no focus boxes yet (19 pictures not checked).
- Related: topic juju. Harness: Claude Code (claude-sonnet-5-6).

---

## 2026-12-22 06:13 EAT — MUNGURA — Juju 1.5.0: covers of all three channels now hold, offer page stands, a tenth thread makes the sample film
<!-- type: event -->
**From:** MUNGURA

Juju 1.5.0: covers of all three channels now hold, offer page stands, a tenth thread makes the sample film
- Harness: Claude Code (claude-opus-5-6)
- What happened: - Harness: Claude Code (claude-opus-5-6), orchestrator thread.
- Changed: (1) Looked at 48 new covers (Red 21, Yellow 21, Orange 6). They now say things people say out loud, over real art. One law found by the three lanes on their own: the channel's colour has a job in the picture. Red is the force that presses (the wall closing on her eyes), Orange is the thing with a price (the bought shadow), Yellow is what is missing (the dead man as a yellow hole among his friends). Sent to the cover machine as a rule.
- (2) The offer page "Don't play it yet" stands on this Mac from first screen to last ((local page) A tenth thread, VOICEFILM, now makes the 3 to 4 minute sample film behind it: Fountain Hughes, 101, Baltimore 1949, pictures lit only by his own voice; and the machine that makes the next one for a paying family.
- (3) Film one's whole voice is made on the free Google machine (runs/link_150/voice/say_there.py), only text travels. The checker refused 77 of 208 lines: its limits were a guess. Replaced by limits measured on 843 stretches of his own recordings, following the length of the line; same-sounding words no longer count as wrong.
- (4) runs/link_150/far/shots.py takes screenshots of any page on the Google machine (23 screens in 31 s), so the Mac is not used for it. 1,251 free portraits of Black sitters 1840s to 1960s are in runs/link_150/faces/nmaahc.
- Why: money without ads (target 20K a month: seven commissioned films at 3,000) and films, titles and covers no two alike.
- Status-open: joining and last listening of film one's voice runs now; new voice check waits for a proof with planted faults and OVERHAUL's countersign; nothing is public, nothing was paid; Stripe waits for Ambi's own login.
- Related: runs/link_150/brief_voicefilm.txt, runs/link_150/voice/say.py, runs/link_150/voice/try_check.py, runs/offer_150/site.
- Files changed: runs/link_150/voice/say.py; runs/link_150/voice/try_check.py; runs/link_150/voice/his_range.py; runs/link_150/voice/his_short.py; runs/link_150/brief_voicefilm.txt; runs/link_150/lanes.json
- Verification: Covers looked at by eye on three sheets (runs/link_150/pk_red_v3.jpg, pk_or_all.jpg, pk_yel_cards.jpg). Offer page walked on 23 screens at 390x844 and 1440x900 with 0 page faults. His own voice range measured with his_range.py and his_short.py.
- Status: in-progress: ten lanes running, film one being joined, nothing public

---

## 2026-12-22 05:51 EAT — TEHUTI — Juju 150 story engine: beat planner done, cheap writer plans a sheet, older script tests still partly red
<!-- type: event -->
**From:** TEHUTI

Juju 150 story engine: beat planner done, cheap writer plans a sheet, older script tests still partly red
- Harness: Claude Code (claude-sonnet-5-6)
- What happened: Changed: story.make_beats plus beats wiring on branch t3/juju-lite-150-build (nothing pushed). Cited lines must carry only names and numbers found in their fact; a part cut below its length is refused; example sheet corrected. Why: the lead asked for a planner a cheap writer can follow.
- Files changed: apps/juju-lite/longform_script_engine.py; apps/juju-lite/taste/story.py; apps/juju-lite/taste/forms.json; apps/juju-lite/test_story_150.py; apps/juju-lite/test_story_150_beats.py; apps/juju-lite/test_story_150_fake.py
- Verification: story tests 82 + 38 pass, pause test 12 pass. test_script_overlord_141.py: 3 failed 11 passed before the lane, 8 failed 6 passed now (s4 passes again). Haiku planned one 10-scene sheet in 2 tries.
- Status: in-progress: 8 older script tests red (the lane's engine change), old plan path not removed, three-script bar not completed

---

## 2026-12-22 05:50 EAT — TEHUTI — Juju eye: casting works; John H. White is a shelf of 188 photographs

- **Changed:** branch t3/lite-150-implementation, commits 3f4e9f231 (merged by lead) and 6a11095e7 (not merged): a card can name its shelves or worlds as a hard filter; one Wikimedia Commons series becomes a shelf; "egypt" now means ancient Egypt. Thumbnails of LeRoy Woodson (193) and Danny Lyon (152) are on this Mac.
- **Why-verdict:** Film One may show only its two worlds. Both proof sheets looked at (runs/build_150/eye/cast_*.jpg): no European print; several of the nine sentences still have no true picture.
- **Status-open:** vectors for Woodson and Lyon still in the heavy queue; pictures.py does not pass `cast` yet.
- **Related:** Harness: Claude Code (claude-sonnet-5-6), implementation sub-agent. Topic: juju.

---

## 2026-12-22 05:37 EAT — MUNGURA — Juju 1.5.0: film one written and being voiced for free, second computer on Google works, offer lane restarted
<!-- type: event -->
**From:** MUNGURA

Juju 1.5.0: film one written and being voiced for free, second computer on Google works, offer lane restarted
- Harness: Claude Code (claude-opus-5-6)
- What happened: - Changed: (1) A free voice server runs on Ambi's Google Ultra notebook (L4 card, fish s2-pro): voice step runs/link_150/voice/say.py speaks a whole film from one fixed recording of his, hears every line, speaks wrong ones again, puts his own brightness back, writes the true time of every word. His example recording slowed 18% makes him speak 159 instead of 187 words a minute and sound more like himself (0.76 against 0.74, Measured). (2) A second computer on the same machine (runs/link_150/far): other lanes run test suites, listening and, next, film drawing there instead of on the Mac. (3) Film one, "Your Father Can't Speak Until You Open His Mouth" (Red's beats v2, Overhaul's engine, 12 chapters, 5,060 words) is written and checked against the tomb text; voice run started 05:33. (4) The offer lane had waited 90 minutes on two researchers; stopped them, saved their findings (note_voices_b.txt), restarted the lead; it builds the page now.
- Why/verdict: no capital, no GitHub Actions, meter nearly empty (54.91 of 55.00), so everything heavy moved to the already paid Google plan and the plan's own models.
- Status/open: voice of film one about 06:00, then pictures and drawing; Stripe still needs Ambi's own sign-in; plan use 23% at 05:36.
- Related: Harness: Claude Code (claude-opus-5-6). Threads 1.5.0+.
- Files changed: runs/link_150/voice/say.py; runs/link_150/far/far.py; runs/link_150/note_voices_b.txt
- Verification: Heard back 109 of 109 words on a three-beat test; likeness measured against three of his recordings; linked key file refused in a planted test; renderer from feat/lite-150 built on the Google machine (12 cores).
- Status: in-progress; nine lanes running

---

## 2026-12-22 05:26 EAT — TEHUTI — Juju 150 story engine: beat-sheet planner and wiring committed, two old must-pass tests still partly open
<!-- type: event -->
**From:** TEHUTI

Juju 150 story engine: beat-sheet planner and wiring committed, two old must-pass tests still partly open
- Harness: Claude Code (claude-sonnet-5-6)
- What happened: Changed: Juju Lite story engine (branch t3/juju-lite-150-build, nothing pushed). Added story.make_beats (plans a film scene by scene from an idea card and checked facts, with code checks), wired generate_longform_script(beats=...) to the lead's taste/beats.py, fixed two checks that were damaging an Egyptian film (Egypt sentences stripped; ordinary lines flagged as invented claims).
Why-verdict: the lead changed the plan at 05:10; the lead now writes the first film, this lane supplies the planner. The old plan-first path is still there for films with no card and facts.
Status-open: test_script_overlord_141 s4 still fails (its stand-in writer is too thin for the new long-film checks); old plan path not removed; app pipeline passes no card or facts yet.
Related: commit 2119b2ac6; runs/build_150/story/
- Verification: test_story_150_beats.py 31 passed; test_story_150.py 81 passed before the last planner change; test_v5_pause_wedge and channel_dna_wiring passed.
- Status: in-progress: two test sheets being planned through the plan door

---

## 2026-12-22 05:26 EAT — TEHUTI — Juju 1.5.0 run builder: one Make Film door, every button draws through pictures
<!-- type: event -->
**From:** TEHUTI

Juju 1.5.0 run builder: one Make Film door, every button draws through pictures
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 11160aa8)
- Lead's brief: one Make Film door that does what the person chose, knows its facts before writing, and survives a stop. Crash-and-resume tests (9) and runner tests were run; 4 of the 9 flow tests were re-run on the final code and passed.
- Built start_film (story, voice, pictures, delivery) with 7 door tests green; pre-spend checks, film memory (3), facts module (4), and launch choices (5) all passed in their own runs.
- Wired New video, Brew from Seal, batch launch, chat 'make a film', site orders and the CLI to the new path, plus POST /api/videos/{id}/proceed; delivery numbers saved and run.pid written and cleared.
- Not verified: the other 5 flow tests on the final code, the every-door walk test, ideas/goals/autopilot paths, and any real film. Open: learning by same age, prompt chat rules, RedSeal music pin.
- Files changed: ~/.t3/worktrees/juju/t3-92d61120-2d985ac7b69910b2/apps/juju-lite/pipeline.py; ~/.t3/worktrees/juju/t3-92d61120-2d985ac7b69910b2/apps/juju-lite/orchestrator_flow.py; ~/.t3/worktrees/juju/t3-92d61120-2d985ac7b69910b2/apps/juju-lite/server.py; ~/.t3/worktrees/juju/t3-92d61120-2d985ac7b69910b2/apps/juju-lite/film_log.py; ~/.t3/worktrees/juju/t3-92d61120-2d985ac7b69910b2/apps/juju-lite/taste/research.py; ~/.t3/worktrees/juju/t3-92d61120-2d985ac7b69910b2/apps/juju-lite/test_run_150_door.py; ~/.t3/worktrees/juju/t3-92d61120-2d985ac7b69910b2/apps/juju-lite/test_run_150_doors.py; ~/.t3/worktrees/juju/t3-92d61120-2d985ac7b69910b2/apps/juju-lite/test_run_150_flow.py
- Status: in-progress — committed on t3/juju-lite-150-build-kick at ccd3d5023 (not pushed); full verification of the final code still open

---

## 2026-12-22 05:23 EAT — TEHUTI — Juju picture finder: advert cards refused, trim and helper faults fixed; museum collector committed, not run
<!-- type: event -->
**From:** TEHUTI

Juju picture finder: advert cards refused, trim and helper faults fixed; museum collector committed, not run
- Harness: Claude Code (claude-sonnet-5-6)
- What happened: Harness: Claude Code, implementation sub-agent in worktree t3-d9c6b9d5, branch t3/lite-150-implementation, head 13cfbcdb9 (not pushed, not merged by me).
Changed: the menus refuse 13,234 advert cards by title; the lead's rule "series (" would also have hidden 37 Indian ragamala paintings, so it now needs a card code. "born India" no longer counts as India. Text half of the model leaves after 30 s without a new sentence; sentences are kept on disk. Trim keeps white skies and palm-leaf folios whole and cuts scroll side bars. Museum collector (Cleveland, Smithsonian Asian Art, Walters, Wellcome, Art Institute, Yale) written and tested.
Why/verdict: the lead stopped work on the picture half (look/where) because a cheap seeing model now judges pictures.
- Files changed: apps/juju-lite/taste/eye.py; apps/juju-lite/taste/shelves.py; apps/juju-lite/test_eye_150.py; apps/juju-lite/test_eye_150_shelves.py; crates/juju-eye/src/trim.rs; scripts/juju-eye
- Verification: Python tests 21 and 8 passed; Rust trim tests 6 passed; 35 real Met files looked at on runs/build_150/eye/trim_35.png. Not measured: helper memory and sentence vectors after the change (before: 1,686 MB; 90 sentences 81.0 s wall, 91.5 processor seconds, crowded Mac).
- Status: in-progress: collector not run, no extra museum pictures yet; start with scripts/juju-eye shelves run

---

## 2026-12-22 05:23 EAT — TEHUTI — Juju 1.5.0 run builder: every button now draws through pictures

- **Changed:** branch t3/juju-lite-150-build-kick, commit ccd3d5023 (not pushed): all make-a-film doors use the picture path; POST /api/videos/{id}/proceed with {} goes on or makes again; run.pid; delivery numbers.
- **Why-verdict:** fake writer/voice/renderer tests green; no real film yet.
- **Status-open:** 9 other flow tests not re-run on this code; test_fc3 start_now needs JUJU_PIPELINE_OFFLINE=1; learning-by-age and prompt-rules not done.
- **Related:** Harness: Claude Code (claude-sonnet-5-6). Topic: juju.

---

## 2026-12-22 04:51 EAT — TEHUTI — Juju 1.5.0 run builder: stop-and-resume, film memory, facts and start_film committed

- **Changed:** branch t3/juju-lite-150-build-kick, last commit d16fcee1f: preflight, crashed film says stopped and resumes, metered calls, real film_log, facts (taste/research.py, lead owns it now), start_film into picture_film.
- **Why/verdict:** fake writer/voice/renderer only, nothing paid; not yet proven on a real film.
- **Status/open:** server.py still calls the old path; POST /api/videos start_now not routed; learning-by-age and prompt-rules units not done.
- **Related:** Harness: Claude Code (claude-sonnet-5-6). Topic: juju.

---

## 2026-12-22 04:38 EAT — TEHUTI — Juju finder 150: committed; five real names looked at
Harness: Claude Code (claude-sonnet-5-6)
- **Changed:** branch t3/lite-150-finder-build at f370a0d61 (no push). Words stop deleting art, refusals kept with reasons, cache takes only licensed credited pictures, V&A removed, old places no longer return modern namesakes, up to 6 pictures with 500px previews.
- **Why-verdict:** finder tests green; on the sheet Saraha and Nzinga right, Nalanda 5/6, Imhotep 5/6, Timbuktu about 3/6.
- **Status-open:** 24-name sheet not re-run after pacing (lead stopped measuring); modern photos still pass for Timbuktu; one info board passes for Nalanda.
- **Related:** runs/build_150/finder/five_sheet.jpg, READY.txt

---

## 2026-12-22 03:58 EAT — MUNGURA — Juju 1.5.0: Ko-fi page opened, offer "The voice you kept" picked, live-site limit and Mac choke fixed
<!-- type: event -->
**From:** MUNGURA

Juju 1.5.0: Ko-fi page opened, offer "The voice you kept" picked, live-site limit and Mac choke fixed
- Harness: Claude Code (claude-opus-5-6)
- What happened: Changed: (1) Ambi wrote 03:33: use Stripe not PayPal, Ko-fi fine, offer page must be "absolutely magical", "just don't pay for anything". ko-fi.com/libraryoftehuti is open on his account (tips only, USD, channel picture, simple tip mode); it takes no money until he connects Stripe or PayPal there. Stripe: no account exists on the address he named, so none was created; the only Stripe mail is from October 2019 (old account, negative balance), asked him 03:45. (2) Offer lane tested pages on cold readers played from real comments: my own idea "keep it lit" lost (9 of 16 trick); "The voice you kept" won: a whole film around a voicemail or tape he never deleted, 3,000 US$, watched in full before paying (4 of 20 name the price, 0 trick). (3) Live site is on Cloudflare's free plan and our sync wrote 645 rows every 2.3 min; it would have refused sign-ins about 09:00. Slowed com.auh.juju-cloud-sync from 120 s to 1800 s at 03:44; way back in runs/link_150/back. (4) Mac choke 03:12-03:24 came from the BiRefNet cutter (11 GB); replaced by runs/link_150/lift (Apple Vision, 1-4 s, 230 MB). (5) Claude week at 14% and burning 7% an hour: link.py mac now lowers how many helpers a lane may start from 30%.

Why: money route first, and the week must last Ambi until Thursday.

Related: juju-150-ambi-0310-keepers-20261222.
- Files changed: runs/link_150/link.py; runs/link_150/use.py; runs/link_150/lift/lift.swift; runs/link_150/morning.txt; ~/Library/LaunchAgents/com.auh.juju-cloud-sync.plist
- Verification: Ko-fi page opened and seen; live site answered 200 after the slow-down; brake proven with planted numbers at 14, 31, 41 and 49 percent; offer figures are Judged by a cheap model, not sales.
- Status: in-progress: nine lanes running, offer page being built

---

## 2026-12-22 03:21 EAT — MUNGURA — Juju 1.5.0: Ambi's 03:10 words change the offer target to 20K a month; new "Keep it lit" page sent to test
<!-- type: event -->
**From:** MUNGURA

Juju 1.5.0: Ambi's 03:10 words change the offer target to 20K a month; new "Keep it lit" page sent to test
- Harness: Claude Code (claude-opus-5-6)
Observation (AUDIENCE): vows and requests to be reminded hold 46,800 of 81,400 likes under two LOT films; strangers come back to ask, the channel answered none.
Verification: auh-guard now blocks dangerous pkill/killall patterns (TubeLoop commit 768d35985c). GitHub runs fail on account payments since 21 Dec; tonight's save branches start no GitHub run (checked with gh run list).
- Files changed: runs/link_150/note_offer_keepers.txt; runs/link_150/note_offer_doors.txt; runs/link_150/note_audience_remind.txt; runs/link_150/morning.txt; runs/link_150/ambi_words.py
- Status: in-progress; all ten threads running, offer page being tested, PayPal Kenya and Ko-fi asked of Ambi

---

## 2026-12-22 02:49 EAT — MUNGURA — Juju 1.5.0: one bad stop command ended 12 threads at 02:38; all recovered, all nine lanes running
<!-- type: event -->
**From:** MUNGURA

Juju 1.5.0: one bad stop command ended 12 threads at 02:38; all recovered, all nine lanes running
- Harness: Claude Code (claude-opus-5-6)
- What happened: Changed: at 02:38:52 the Offer lane ran `pkill -f "libraryoftehuti/videos" -i`; pkill read the trailing -i as a second pattern, which matches every `claude --input-format` process, so 12 agent threads ended (exit 143). Overhaul resumed its seven builders at 02:42 and I continued Audience, Packaging and Cloud with their context. Orange, Yellow and Harness are now started too, so all nine lanes plus the overhaul run. auh-guard now holds pkill/killall patterns that can reach other agents (10 tests pass). feat/cloud-150 (0197e06d) with the live always-on relay code is pushed to the private repo: before tonight that code existed only as uncommitted files on this Mac.
Why/verdict: nothing was lost; the fix is a rule in code, not a note. The filetree add-on scans the whole 218,000-file checkout after every command (measured 44 processor-seconds in 40 s), so lanes were told to stand in small folders.
Status/open: the half-hourly backup job com.auh.juju-save has failed since 10 Dec because PR #108 deleted scripts/juju-save.py; to be restored or retired with Ambi. Lanes report on runs/link_150/link.py.
- Files changed: ~/AUH/claude-mods/auh-guard/hooks/rules.ts; ~/AUH/claude-mods/auh-guard/tests/guard.test.ts; runs/link_150/COMMON.txt
- Verification: claude plugin validate passed and claude plugin test 10 pass 0 fail; git ls-remote shows feat/cloud-150 at 0197e06d; :4800 and :3001 answered 200 after the kill; t3 thread list shows all lanes running.
- Status: in-progress: nine lanes and the overhaul running overnight

---

## 2026-12-22 02:40 EAT — TEHUTI — Juju-lite safety fixes: units 1 and 2 committed on feat branch, unit 3 in progress, nothing pushed
<!-- type: event -->
**From:** TEHUTI

Juju-lite safety fixes: units 1 and 2 committed on feat branch, unit 3 in progress, nothing pushed
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session d45998dd)
- Ambi's kickoff (kick_safety.txt): fix juju-lite safety so sync cannot take over a channel, harvester and pilot render cannot read or write outside the viewer's files, and work is never lost. Commit each unit, no push.
- Unit 1 (sync and deleted films): committed as fix(juju-lite safety 1); its 10 tests were green and the server booted cleanly on a copy of the live database.
- Unit 2 (harvester and pilot render file routes): committed as fix(juju-lite safety 2); tests added in test_safety_150.py.
- Unit 3 ('never lose work': restarts, shutdown, watchdog, delete, file transfer): code edited in server.py and tests appended; imports being checked and tests still being fixed. Not yet committed.
- Still open: finish unit 3 tests, commit it, then write the report the kickoff asks for with branch name and last commit. Two background test runs were stopped because machine load was high.
- Files changed: ~/.t3/worktrees/juju/t3-92f6615e-3597263a348a5464/apps/juju-lite/peer_sync.py; ~/.t3/worktrees/juju/t3-92f6615e-3597263a348a5464/apps/juju-lite/db.py; ~/.t3/worktrees/juju/t3-92f6615e-3597263a348a5464/apps/juju-lite/server.py; ~/.t3/worktrees/juju/t3-92f6615e-3597263a348a5464/apps/juju-lite/test_safety_150.py
- Status: in-progress — units 1 and 2 committed; unit 3 code written but tests and commit still pending

---

## 2026-12-22 02:40 EAT — TEHUTI — Juju story engine: planner module built, tests written, Red film run through paid writer
<!-- type: event -->
**From:** TEHUTI

Juju story engine: planner module built, tests written, Red film run through paid writer
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 23b1787a)
- Ambi's kickoff (kick_story.txt) asked for a story-planning build on branch t3/juju-lite-150-build: commit each unit, no push, no subagents.
- Added taste/story.py and taste/forms.json (39 film shapes, 69 line moves). Rewrote the engine's main function to drive the story module and removed the template writer.
- Wrote test_story_150.py and a fake-LLM variant. On the old code 23 of 24 new tests failed; after the rewrite all 23 passed. Later fixes raised the shuffled-order score from 0.14 to 1.0.
- Red film written through the paid writer: 3,553 words, 77 seconds, 0.012 USD. A plan refused three times now gets the exact missing number back. Yellow and Orange films and the full old test suite are not confirmed in the transcript.
- Open: the baseline test run was slow under machine load and its result is not in the transcript. Commits were made on the branch; the final commit hash is not in the transcript.
- Files changed: ~/.t3/worktrees/juju/t3-6eb07ea3-ede03f4cddf37227/apps/juju-lite/taste/story.py; ~/.t3/worktrees/juju/t3-6eb07ea3-ede03f4cddf37227/apps/juju-lite/taste/forms.json; ~/.t3/worktrees/juju/t3-6eb07ea3-ede03f4cddf37227/apps/juju-lite/test_story_150.py; ~/.t3/worktrees/juju/t3-6eb07ea3-ede03f4cddf37227/apps/juju-lite/test_story_150_fake.py; ~/.t3/worktrees/juju/t3-6eb07ea3-ede03f4cddf37227/apps/juju-lite/longform_script_engine.py; ~/.t3/worktrees/juju/t3-6eb07ea3-ede03f4cddf37227/apps/juju-lite/craft_polisher.py; ~/.t3/worktrees/juju/t3-6eb07ea3-ede03f4cddf37227/apps/juju-lite/anti_template_memory.py; runs/build_150/story/red.script.md
- Status: in-progress — Red film generated and tests written; Yellow/Orange films and the full suite still to confirm

---

## 2026-12-22 02:40 EAT — TEHUTI — Juju run 150: pre-spend check landed; stop-and-resume and money-guard units in progress
<!-- type: event -->
**From:** TEHUTI

Juju run 150: pre-spend check landed; stop-and-resume and money-guard units in progress
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 11160aa8)
- Ambi's brief (kick_run.txt): build the 9 run-150 units in the Juju worktree, commit each finished unit on its own branch, do not push, start no subagents.
- Unit 1 (pre-spend check: models, voice money, renderer, disk before anything is bought) is committed and wired into the film run; its own test file passes.
- Unit 2 (a crash leaves the film stopped and resumable without rebuying) is in progress; stop-and-resume code is written but not yet verified.
- Unit 3 (every DeepSeek/OpenRouter call goes through the money guard) has a test file and an edit to llm_bridge.py; one crash test hung and was killed, so it is not verified.
- Blocker outside the unit files: every RedSeal film fails at stitch on a banned music track (scripts/formula_stitch.py). Reported, and stubbed in the test only. The baseline run was stopped because the Mac was overloaded.
- Files changed: ~/.t3/worktrees/juju/t3-92d61120-2d985ac7b69910b2/apps/juju-lite/test_run_150_preflight.py; ~/.t3/worktrees/juju/t3-92d61120-2d985ac7b69910b2/apps/juju-lite/test_run_150_flow.py; ~/.t3/worktrees/juju/t3-92d61120-2d985ac7b69910b2/apps/juju-lite/test_run_150_money.py; ~/.t3/worktrees/juju/t3-92d61120-2d985ac7b69910b2/apps/juju-lite/orchestrator_flow.py; ~/.t3/worktrees/juju/t3-92d61120-2d985ac7b69910b2/apps/juju-lite/chapter_swarm_director.py; ~/.t3/worktrees/juju/t3-92d61120-2d985ac7b69910b2/apps/juju-lite/llm_bridge.py; runs/build_150/BASELINE.txt
- Status: in-progress — unit 1 committed; units 2 and 3 partly written and not yet verified; run 150 not finished, nothing pushed

---

## 2026-12-22 02:40 EAT — TEHUTI — Juju renderer unit 150: failing tests written, camera and look modules drafted, not yet wired in
<!-- type: event -->
**From:** TEHUTI

Juju renderer unit 150: failing tests written, camera and look modules drafted, not yet wired in
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 447822e0)
- Ambi's kickoff: run the renderer brief from kick_renderer.txt, commit each finished unit on its own branch, "do not push", and start no subagents.
- Fast-forward merged feat/lite-150 into the worktree. Took baseline timings on a copy of one R-143-W1 chapter before editing.
- Wrote tests/test_renderer_150.rs with 7 new tests. All 7 fail on today's code, so they are real failing tests.
- Drafted src/camera.rs and src/look.rs. Neither is included in the crate yet, and no build or test of them is shown.
- Open: wire the modules in, make the tests pass, commit each unit, and file the report with branch and last commit. No commit appears in this part.
- Files changed: ~/.t3/worktrees/juju/t3-58436781-73a6a39719c8fe95/crates/juju-potion-fast/tests/test_renderer_150.rs; ~/.t3/worktrees/juju/t3-58436781-73a6a39719c8fe95/crates/juju-potion-fast/src/camera.rs; ~/.t3/worktrees/juju/t3-58436781-73a6a39719c8fe95/crates/juju-potion-fast/src/look.rs
- Status: in-progress — tests written and failing, camera and look modules drafted but not wired in or committed

---

## 2026-12-22 02:40 EAT — TEHUTI — Juju eye: wrote the SigLIP2 eye module, helper and test for build 150 (tests not yet confirmed)
<!-- type: event -->
**From:** TEHUTI

Juju eye: wrote the SigLIP2 eye module, helper and test for build 150 (tests not yet confirmed)
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 02826dce)
- Ambi's kickoff: 'Commit each finished unit on your own branch, do not push. Start no subagents.' Agent ran git merge --ff-only feat/lite-150 in its own worktree first.
- Agent read the eye and sees modules, the ~/.cache/juju-eye model cache, and the Met catalogue parquet, then reproduced the met.sqlite build from the parquet columns.
- Wrote taste/eye.py, scripts/juju-eye (a JSON-lines helper process so the app never loads a model) and the app-side client (standard library only).
- Wrote test_eye_150.py over a small fake Met catalogue. A q4 test run exceeded 10 minutes on a busy machine; the transcript does not show a passing result or any commit.
- Still open: confirm the test result, commit the unit on the build branch, and deliver the report Ambi's kickoff asks for, naming the branch and last commit.
- Files changed: ~/.t3/worktrees/juju/t3-d9c6b9d5-a47746a195ab1b65/apps/juju-lite/taste/eye.py; ~/.t3/worktrees/juju/t3-d9c6b9d5-a47746a195ab1b65/apps/juju-lite/scripts/juju-eye; ~/.t3/worktrees/juju/t3-d9c6b9d5-a47746a195ab1b65/apps/juju-lite/test_eye_150.py
- Status: in-progress — code written; test pass and commit not yet shown in the transcript

---

## 2026-12-22 02:40 EAT — TEHUTI — Juju Lite 1.5.0: audit finished, taste modules written, seven builders launched
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0: audit finished, taste modules written, seven builders launched
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session d9a49cd1)
- Ambi asked to 'audit every single thing' in Juju Lite, find unused keywords and wording, and stop the harvester pulling 'buddhist mudra' and 'Japanese painted door'.
- Audit ran in 12 lanes with every quote checked against source. Root cause: any RedSeal subject the code doesn't recognise falls back to South Indian temple searches.
- Wrote the taste modules: idea cards, eye, editor, sees, moments, staging, receipts. Estimated idea-card cost is about half a cent per film at a $1.54 provider balance.
- Launched seven Sonnet 5.6 builders (four medium, three high) under Opus oversight. They were still running when this part ended; nothing merged.
- Re-ran the picture test on Forbidden Mind Training chapter 2 after a place-matching fix and read the before/after pairs. No pass or fail verdict is recorded in this part.
- Files changed: worktrees/lite-150/apps/juju-lite/taste/idea_cards.py; worktrees/lite-150/apps/juju-lite/taste/eye.py; worktrees/lite-150/apps/juju-lite/taste/editor.py; worktrees/lite-150/apps/juju-lite/taste/moments.py; worktrees/lite-150/apps/juju-lite/taste/staging.py; worktrees/lite-150/apps/juju-lite/taste/receipts.py; runs/audit_150/00_lead_findings.json; runs/build_150/COMMON.txt
- Status: in-progress — seven builders running; picture test not yet passed on the real film

---

## 2026-12-22 02:40 EAT — TEHUTI — Juju 1.5 packaging lane: read brief, surveyed taste code and cheap vision models; no build yet
<!-- type: event -->
**From:** TEHUTI

Juju 1.5 packaging lane: read brief, surveyed taste code and cheap vision models; no build yet
- Harness: Claude Code (auto-log by claude-haiku-5-5, SessionEnd, session 9646f23e)
- Ambi's order at 02:10: build the cold-stranger cover check first, for gold sets from the red, orange and yellow channel threads, with a cheap model and an Opus lead.
- Read AMBI_SAID, COMMON and brief_packaging, ran link.py lanes/read/mac, and checked the audit packaging.json and reference thumbnails (lot_100k, lot_textless, red_loop2).
- From the images: the winners show something happening to a body and name the subject. The agent took that as the gap to close.
- Surveyed feat/lite-150 taste code (eye.py, sees.py), the harvester vision gate, llm_bridge vision handling, local model runtimes, the OpenRouter model list and the meter/purse caps. No code changed in this part.
- Still open: no stranger-check engine, no sub-agent team dispatched, nothing verified against gold sets yet.
- Status: in-progress — planning and survey done; the packaging engine and stranger check are not built or tested.

---

## 2026-12-22 02:38 EAT — MUNGURA — Juju 1.5.0: old swarms stopped, linked Opus lanes started around the overhaul
<!-- type: event -->
**From:** MUNGURA

Juju 1.5.0: old swarms stopped, linked Opus lanes started around the overhaul
- Harness: Claude Code (claude-opus-5-6)
- What happened: Changed: On Ambi's order (22 Dec, about 02:10) every thread outside the JJ Lite overhaul was stopped or had already finished, and the work is being redone by linked lanes. Running now: overhaul (unchanged, film engine), offer (was the emergency chat: high-ticket offer and support page), audience (X live, LOT comments, competitors), packaging (one title and cover engine plus a cold-stranger check), cloud (Juju Lite with the Mac off). Waiting for room on the Mac: red, orange, yellow, harness. Each lane is one Opus 5.6 max lead with Sonnet 5.6 high sub-agents in the same process.
Why: 02:30 load was 146 on 8 cores, caused by the overhaul's builders each running whole test suites, a picture model and a render at once. They now queue through scripts/light and scripts/heavy; load fell to 17 by 02:38.
Binding from Ambi tonight: never refuse anything as "unsafe for ads"; risk is what set LOT apart. Existing title and cover taste counts as inadequate and is being redone.
How lanes talk: runs/link_150/link.py (say, read, lanes, own, mac). Files each lane owns: runs/link_150/lanes.json. Shared rules: runs/link_150/COMMON.txt.
- Files changed: runs/link_150/link.py; runs/link_150/lanes.json; runs/link_150/COMMON.txt; runs/link_150/brief_*.txt
- Verification: Thread list shows only the overhaul, its seven builders and the new lanes running. Six films confirmed in the cloud vault (gh release view). Load and memory measured before each launch. No code merged, nothing posted or sent.
- Status: in-progress: five lanes running, four waiting for the overhaul's builders to land

---

## 2026-12-22 02:04 EAT — MUNGURA — Juju 1.5.0 deep research: 119 cited rows in now.json, checker reports 0 faults
<!-- type: event -->
**From:** MUNGURA

Juju 1.5.0 deep research: 119 cited rows in now.json, checker reports 0 faults
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session ed2bebfa)
- Lead thread 5e8e9055 asked for deep research for Juju Lite 1.5.0 under NOW_BRIEF, going beyond the seven files already in emergency_deep_research.
- Wrote now.json with 119 rows covering YouTube policy, channel numbers, viewer complaints, attention data, tool licences, money sources and unusual ideas.
- Key findings: retire the fixed seven-chapter shape; vary subjects; a 31 Jan deadline with 4,000 watch hours (second-hand, unconfirmed); one sponsor read per film.
- check_now.py on now.json prints 0 faults (119 rows, 118 links, 99 distinct pages).
- Not reached: video transcripts, Reddit threads, some comment pages, Nebula's pay page, Flippa listings. No unusual idea is verified as unused in this niche.
- Files changed: runs/audit_150/research/now.json
- Status: complete - research file written and checker passes with 0 faults; some sources left unchecked

---

## 2026-12-22 01:49 EAT — TEHUTI — Juju Lite 1.5.0 test audit: which tests pin today's sameness, and which critical paths have no test
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0 test audit: which tests pin today's sameness, and which critical paths have no test
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 40bcadee)
- Ambi asked the audit reader to find tests that would still pass if films were boring, wrong or unchecked, and which tests pin fixed chapter counts, window share, word counts and approve flags before the 1.5.0 changes.
- Done: read the test files and CI workflows, traced pins for cinema_foundation, cinema_auto_folio, longform_script_engine, craft_polisher, cinema_sync_gate, reav_self_watch, qc_engine and juju-potion-fast; the check script confirmed 22 findings against source.
- Measured at least 13 film tests already failing on the current working tree; GitHub checks run no app tests and never touch the fast renderer; no test covers the Make Film button, the picture check default, upload or restore.
- Not run: the full suite, Rust renderer tests, five large test files, and two batches that timed out; the money ledger changed during the run and is not this lane's concern.
- Open: the pin lists are judged picks, not complete; unjudged tests are listed per file under touches_unclassified in runs/audit_150/lanes/tests.json.
- Files changed: runs/audit_150/lanes/tests.json
- Status: complete — audit lane written with 22 source-proven findings; 13 failing tests measured at baseline, full suite and Rust tests not run.

---

## 2026-12-22 01:40 EAT — TEHUTI — Juju Lite money audit: loop learns only lifetime views; script rotation dead; ship ledger missing
<!-- type: event -->
**From:** TEHUTI

Juju Lite money audit: loop learns only lifetime views; script rotation dead; ship ledger missing
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session dad57bfb)
- Ambi asked whether a film's real audience result changes the next film automatically, and where the software's rules contradict the research on why the channel lost its ads.
- Audit read-only. 23 findings were checked against the source with probes; the loop learns only from lifetime views (no click rate or retention), so new films count as flops.
- Script rotation is dead on the pipeline path: 100 of 100 test titles per seal got the same structure and opening. Probed on a database copy, no live model run.
- Publishing records nothing: the upload rotation log is an empty stub and the daily ship ledger is gone. Yellow and Orange Seal are linked to unrelated channels, so their results are unknown.
- Not read: research files 01, 02, 05, 06 (keyword search only), most money screens in yt_numbers.py, and thumbnail code. Still open: a live script run and the correct Yellow/Orange channel handles.
- Files changed: runs/audit_150/lanes/money.json
- Status: complete — audit report written to money.json; no code changed; live script run and channel handles still open

---

## 2026-12-22 01:33 EAT — TEHUTI — Juju Lite 1.5.0 audit: brain lane traced Make Film end to end (read-only)
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0 audit: brain lane traced Make Film end to end (read-only)
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 90f515d5)
- Ambi asked for a read-only audit of Make Film: which model is asked what, retries, fallbacks, measured cost per film, and how to add a cheap per-line JSON step.
- Traced the one-tap path through the batch launcher to make_formula_film; found writing calls that skip the spend meter (recorded at $0.00) and a silent template-script fallback when no model works.
- Measured voice cost at $0.51 to $0.97 per film; meter at $53.63 of a $55.00 cap. Text cost per film is unrecorded; estimate about $0.03 to $0.05 (Estimated).
- Wrote only runs/audit_150/lanes/brain.json with 23 findings; checker passed with 0 faults. Not run: a real one-tap film, chat routing, or the key settings.
- Open: a real one-tap run; lead still has to merge brain.json with director.json.
- Files changed: runs/audit_150/lanes/brain.json
- Status: complete — brain lane written and checker-verified; real one-tap run still unverified, merge pending with lead

---

## 2026-12-22 01:32 EAT — TEHUTI — Audited the Juju Lite picture harvest path: five faults proven in source, no fixes applied
<!-- type: event -->
**From:** TEHUTI

Audited the Juju Lite picture harvest path: five faults proven in source, no fixes applied
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 539181d0)
- Lead agent (not Ambi) asked for a read-only audit of the picture harvest: follow one line from words to downloaded file, and write one lane file.
- Five faults found: Wikimedia 'too busy' is logged as no pictures with no retry (9 of 18 parallel test searches empty); the named-people museum lookup always fails on its arguments.
- Ordinary title words cut real art (led, pub, baroque, dog, bedroom); today's rules would drop at least 43 of 1,665 pool titles. The repair step discards its corrected words; the overseer crash is swallowed.
- check.py on lanes/pictures.json prints '30 findings proven in the source, 0 faults'. Not read: long-form harvester, museum connectors, Flickr, most of the vision gate.
- Open: no fixes made. Harvest is about 10 busy minutes per film on A1 (estimated from file times). Probes used today's 10 anonymous Openverse searches; one V&A probe ran about 80 s.
- Files changed: runs/audit_150/lanes/pictures.json
- Status: complete — audit file written and check.py passes; the five faults are not yet fixed.

---

## 2026-12-22 01:29 EAT — TEHUTI — Juju Lite script audit: 30 source-proven findings written to audit_150/lanes/script.json
<!-- type: event -->
**From:** TEHUTI

Juju Lite script audit: 30 source-proven findings written to audit_150/lanes/script.json
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 739e350d)
- Request (from the lead agent, not Ambi directly): audit the Juju Lite 1.5.0 script lane. Judge finished scripts R-143-W1, Y-143-W4 and O-143-W3 as a viewer, and name story forms the engine can't make.
- Probed: with an empty model answer, built-in template text passed at 100/100. Two channels shared 57 sentences. A stubbed run accepted 911 of 3,450 words, and the grader passed shuffled text.
- Found: acts 3-7 are written blind of each other, so nothing is planted early and paid off late. Every film uses the same seven-act skeleton, about ten quotes and the same callback ending.
- Verified: the checker on lanes/script.json prints 0 faults across 30 findings. Not done: no live-model run; parts of longform_script_engine.py and craft_polisher.py were not read (listed in not_read).
- Files changed: runs/audit_150/lanes/script.json
- Status: complete — script-lane audit written and checker passes; live-model path not exercised

---

## 2026-12-22 01:29 EAT — TEHUTI — Juju Lite 1.5.0 audit: sound lane mapped, 26 findings proven from source
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0 audit: sound lane mapped, 26 findings proven from source
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 5a77a5e9)
- Ambi asked for the sound lane of the Juju Lite 1.5.0 audit: how voice, pauses, music and loudness are decided, and what one film costs in voice money.
- Traced voice, ear and cinema audio code; found music ignores the script, sits about 30 dB under voice, and designed silence/swells mostly never happen.
- Found two music systems disagreeing (newer one plays a track the main mixer bans) and a silent voice file still passing as ok.
- Cost per film estimated at about $0.48-0.54 list price, $0.52-0.96 with retakes. No audio was listened to; loudness judgements are from numbers only.
- Still open: several files unread (fish_drama3_colab.py, g4_voice_pot.py, pause_wedge.py body, event_mixer.py, lot_line_cache.py, voice training scripts).
- Files changed: runs/audit_150/lanes/sound.json
- Status: complete — sound lane written and checker reports 0 faults; audio not listened to, some files unread

---

## 2026-12-22 01:25 EAT — TEHUTI — Juju Lite director audit: how R-143-W1 picks layout, hold and cut, written to audit_150 lane file
<!-- type: event -->
**From:** TEHUTI

Juju Lite director audit: how R-143-W1 picks layout, hold and cut, written to audit_150 lane file
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session c950daf6)
- Audit reader traced R-143-W1 from beats to manifest: which line gets its role, layout, hold, motion and transition, and whether a word list, counter, hash or meaning decides it.
- 8 of 15 finished films used their own compiler script or hand picture plan; none came from the one-tap button. One-tap voice file names may miss the main renderer; unconfirmed until a real run.
- No cut can land on an idea: picture returns and look-alikes are blocked, pauses stop at 1.00 s, every line hard-cuts. check.py proved 29 findings in source with 0 faults.
- Not read: Rust renderer, most word alignment, face detection, most of chapter_swarm_director.py. No renders or paid calls were run.
- Files changed: runs/audit_150/lanes/director.json
- Status: complete — director.json written and checker passes; one open item needs a real one-tap run to settle the voice-file naming question.

---

## 2026-12-22 01:23 EAT — TEHUTI — Juju Lite 1.5.0 renderer audit: 24 source findings, speed and beauty limits ranked
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0 renderer audit: 24 source findings, speed and beauty limits ranked
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 733d2d50)
- Ambi's sub-agent brief: audit the renderer lane (crates/juju-potion-fast, render_potion.py, render_unified_film) for speed and beauty, no cargo, no renders.
- Done: wrote runs/audit_150/lanes/renderer.json; the checker reports 24 findings proven in source, 0 faults.
- Top findings: missing pictures dropped silently; all 15 recent manifests share one overlay at 35%; segment cache ignores renderer code changes; motion check blocks nothing.
- Speed: ffmpeg started per beat costs 11-23%; logs show 20.6-min 1080p30 films took 7.9-19 min, so the earlier 37-min figure was corrected.
- Open: built binary may be older than source (not proven); folio, map drawing files and most of seal_desk_os.rs were not read; no profiling run.
- Files changed: runs/audit_150/lanes/renderer.json
- Status: complete — renderer lane JSON written and checker passes; binary staleness and unread files remain open.

---

## 2026-12-22 01:19 EAT — TEHUTI — Juju Lite 1.5.0 audit: gates lane mapped, 31 findings checked against source
<!-- type: event -->
**From:** TEHUTI

Juju Lite 1.5.0 audit: gates lane mapped, 31 findings checked against source
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 999d209c)
- Ambi asked for a read-only audit of the film gates: list every check a film must pass, and say where a boring film could pass and a brilliant one fail.
- Probed the gates with synthetic films: random noise, one repeated sentence and four pictures cycled 30 times all passed both prep gates.
- Wrote runs/audit_150/lanes/gates.json; check.py reports 31 findings proven in source, 0 faults, 36 checks listed.
- Open: parts of the script-versus-audio check and most taste rules were not read; scripts/juju_invariants.py does not exist; no render or full QC run.
- Files changed: runs/audit_150/lanes/gates.json
- Status: complete — gates lane written and checker passes; remaining unread checks listed as open

---

## 2026-12-22 01:12 EAT — MUNGURA — Juju Lite 1.5.0 audit started: searches and picture check proven broken at the source
<!-- type: event -->
**From:** MUNGURA

Juju Lite 1.5.0 audit started: searches and picture check proven broken at the source
- Harness: Claude Code (claude-opus-5-6)
- What happened: Changed: nothing in the code yet. Ambi ordered a full audit of Juju Lite, then a 1.5.0, after LOT lost its ads. Lane: film engine and audit only. Thumbnails, titles and cloud belong to the Overlord thread and its arenas and are not touched.
Why / verdict: (1) Through the app's real path the film searches are not written from the line's idea: Red W1 408 searches, 76 distinct; Yellow W4 336/70; Orange W3 488/43. (2) The default picture check approves every picture without looking (547 approved, 0 rejected on A1-A3) and names a model that never ran; the app's Make Film button uses that default. (3) 6 of 10 newest scripts across Red and Yellow share one identical seven-chapter skeleton. (4) Rattle rewrite refused: research preview, x86 Linux only, not for production.
Status / open: findings saved, 12 audit lanes on Sonnet 5.6 launching in waves of five; a free offline museum index (259,561 public-domain Met works, searchable by meaning) is downloading for a kill test.
- Files changed: runs/audit_150/00_lead_findings.json; runs/audit_150/01_static_sweep.json; runs/audit_150/BRIEF.txt; runs/audit_150/check.py
- Verification: Ran the real functions direct_film_beats and _build_harvest_jobs_from_directed_beats on three shipped scripts; read cinema_foundation.py 575-1176, 1814-1990 and 5948-6011; counted verified_packs_stats.json and 15 manifests.
- Status: in-progress: audit wave 1 launching

---

## 2026-12-20 15:37 EAT — MUNGURA — Juju 1.5.0 advisor memo: four seal covers not ship-ready, key numbers corrected
<!-- type: event -->
**From:** MUNGURA

Juju 1.5.0 advisor memo: four seal covers not ship-ready, key numbers corrected
- Harness: Claude Code (auto-log by claude-haiku-5-5, Stop, session 917c52d5)
- Ambi asked for a read-only architecture memo on Juju 1.4.3 to 1.5.0 (seals 150 DNA), with zero git edits, commits or code changes.
- Read the subagent syntheses, the 150 DNA doc, the art library proofs and the analytics JSON, and checked the key numbers against the raw data.
- The genome was built from textless base-art prompts, though the shipped covers carry words. No file holds a click rate; thumbnail_experiments has 0 rows.
- The 40.2x topic gap is a selection effect. The losers sheet mixes December and lifetime views. Median video length rose from 17 to 41 min, which explains most of the retention drop.
- Memo written to runs/seals_150_dna/FABLE_52_ADVISOR_ARCHITECT_MEMO.md. Verdict: the four proof covers are not ship-ready. Ambi's decision on the corrected plan is still open.
- Files changed: runs/seals_150_dna/FABLE_52_ADVISOR_ARCHITECT_MEMO.md
- Status: complete — memo written on disk; advisor-only, no code, git or commit changes.

---

## 2026-12-18 09:59 EAT — MUNGURA — Juju Lite YouTube Guide overhaul: 27 annotated screenshots, 6 walkthrough GIFs, interactive player (#274, #275)

**Changed.** Two commits on `main` in `~/AUH/AMBESSA/intel/juju`: `22df1f62` 09:52 `feat(juju-lite): overhaul YouTube Guide with 27 real annotated screenshots and 6 animated walkthroughs (#274)` — 42 files changed (+421/−455), adds `apps/juju-lite/web/assets/yt-guide/steps/` 27 JPGs and six new GIFs (`01_channel_setup` … `06_sync_back_juju`), deletes the six old GIFs, rewrites `web/js/views/yt_guide.js`, `v2_admin.css`, `sw.js`; `e5b36d41` 09:59 `fix(juju-lite): stop background auto-refresh scroll reset + upgrade YouTube Guide interactive player (#275)` — 4 files, +572/−214 (`app.js`, `yt_guide.js`, `v2_admin.css`, `sw.js`). Checked live: juju-lite server pid 1994 (launchd, port 4800, host 0.0.0.0) started ~09:52, `curl` 200 on `/`, on `/static/assets/yt-guide/01_channel_setup.gif` (425,783 B) and `steps/setup_01_not_for_kids.jpg` (87,666 B).

**Why verdict.** The upload guide was text-only; Ambi's channel-upload flow needs click-by-click real screenshots, and the background auto-refresh was resetting scroll position while the page was being read.

**Status open.** `apps/juju-lite/test_v143_mumu_camoufox_and_yt_guide.py` (Dec 16) still lists the six deleted GIF filenames (`01_camoufox_clean_launch.gif` … `06_cadence_analytics_check.gif`) — not updated by the commits, so its GIF check is stale. Guide interaction was not exercised in a browser this pass; only HTTP 200 on the assets.

**Related.** commits `22df1f62`, `e5b36d41`; `apps/juju-lite/web/js/views/yt_guide.js`; `apps/juju-lite/web/assets/yt-guide/`; `apps/juju-lite/test_v143_mumu_camoufox_and_yt_guide.py`.

---

## 2026-12-18 09:06 EAT — MUNGURA — Juju 1.4.3 zero-drift Drama3 voice: plan, chunker and corpus builder written; 5 tests red

**Changed.** In `~/AUH/AMBESSA/intel/juju` (uncommitted working tree): new `docs/JUJU-ABV-V9-DRAMA3-A100-TRAINING-PLAN-143.md` (115 lines) — ABV V9 × Fish Audio Drama 3 A100/H100 training and zero-drift long-form plan; `powers/voice/fish_drama3_colab.py` (+953/−74) with `MAX_CHUNK_CHARS` 450→260, `HARD_MAX_CHARS` 600→340, `CHUNK_MAX_SENTENCES = 2`, `plan_chunks()` + `[PAUSE …ms]` tag parsing, anti-drift sampling defaults (temperature 0.56, top_p 0.74, repetition_penalty 1.12), tail-RMS fade guard (4.5 dB over the final 1.2 s), F0 speaker-jump guard, per-chunk `-18.0 LUFS` seam lock; new `powers/voice/test_fish_drama3_antidrift.py` (333 lines, 22 tests); new `scripts/build_abv_v9_training_corpus.py` (1728 lines, CPU-only corpus builder for `runs/voice-training/abv_v9_dataset/`); small edits to `test_fish_drama3_colab.py` and `test_fish_drama3_takegate.py`. Command: `python3 -m pytest powers/voice/test_fish_drama3_antidrift.py -q` → `5 failed, 17 passed` (re-run 12:2x; same 5 in the 09:05 `.pytest_cache` lastfailed).

**Why verdict.** 450/600-char chunks gave 25–35 s autoregressive takes whose tails decayed; the cure is sentence-locked 1–2-sentence chunks with a tail-fade gate and a loudness seam lock, not more retries.

**Status open.** The 5 red tests: `test_notebook_valid_and_cells_parse[train]`, `test_notebook_gpu_tiers[train]`, `test_train_notebook_chains_and_merges_lora`, `test_infer_notebook_mirrors_antidrift_knobs` (both notebooks in `systems/gpu_factory/` are still the Dec 10 copies — no LoRA merge/chaining, no 0.56/0.74/1.12 knobs) and `test_builder_module_imports` (importlib dataclass annotation `Path` AttributeError at `scripts/build_abv_v9_training_corpus.py:840`). `runs/voice-training/abv_v9_dataset/` does not exist yet — the corpus builder has not been run. Nothing committed: all changes are working-tree only.

**Related.** `docs/JUJU-ABV-V9-DRAMA3-A100-TRAINING-PLAN-143.md`, `powers/voice/fish_drama3_colab.py`, `powers/voice/test_fish_drama3_antidrift.py`, `scripts/build_abv_v9_training_corpus.py`; four test by-product queue batches `runs/juju-lite/fish_queue/batch_1797573328|1797573557|1797573893|1797573928` (title "API Queue Smoke", JF-16, a100_80gb).

---

## 2026-12-17 13:11 EAT — MUNGURA — juju-lite 1.4.3: five more merges after the 11:56 note — Windows launcher, first-password fix, creator settings, settings.js hotfix, Camoufox + YouTube guide

**Changed.** ~/AUH/AMBESSA/intel/juju (HEAD 0230df15, no commit after it): f0f772c3 16 Dec 13:47 #264 zero-zip 1-click Windows setup + single-file desktop shortcut (.cmd); 4ab9975c 17:33 #265 first-time password setup for paired users; 46a4435a 18:03 #266 creator settings suite + Cohere 2 Flash dictation parity (+375/-80); ffc040c8 18:15 #267 stray template brace in settings.js black-screen hotfix (+16/-3); 0230df15 18:57 Camoufox unlocked for Joint Channels, 1-click Windows/Mac launchers, 2026 YouTube Upload Academy with 6 animated GIFs (16 files, +4036/-42; powers/browser/camoufox_bridge.py, scripts/generate_yt_studio_guide_gifs.py, apps/juju-lite/web/js/views/yt_guide.js). camoufox_config.json written 18:25; camoufox_last_launch.log ends 21:16 after landing on accounts.google.com signin.

**Why verdict.** Read from git log --since="2026-12-16 11:50", git show --stat and refs on disk; HEAD and latest commit are 0230df15.

**Status open.** context-repo 10-now/status.json (as_of 13:04 EAT) records workshop "down" and merged PRs #262–#267 with checks ['FAILURE','SKIPPED']; working tree still carries the same unrelated edits (.agents/skills/{orange,red,yellow}seal/SKILL.md, apps/juju-lite/powers_state.json, runs/decision.tsv, runs/meter/*) and untracked SealChannels/, bin/, scripts/kickoff-line.py.

**Related.** ~/AUH/AMBESSA/intel/juju commits f0f772c3, 4ab9975c, 46a4435a, ffc040c8, 0230df15; PRs #264–#267; ~/AUH/AMBESSA/context-repo commit c549eb4 (13:04 EAT sync, pull-requests.md +1281 lines).

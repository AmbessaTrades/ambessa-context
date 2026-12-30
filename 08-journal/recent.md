# Juju day log, newest first

Rebuilt 05:18 EAT, Wed 30 Dec 2026. Only entries whose title names Juju. Times are EAT (UTC+3). Logged by agents: evidence of what they report, not proof. Where two entries disagree, the later one wins and the older stays.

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

# Juju day log, newest first

Rebuilt 16:22 EAT, Thu 31 Dec 2026. Only entries whose title names Juju. Times are EAT (UTC+3). Logged by agents: evidence of what they report, not proof. Where two entries disagree, the later one wins and the older stays.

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

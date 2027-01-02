# Unit maat  (being, part 1/1, 3 pages)

Chapters in this unit:
- `maat` = book file `chapters/02-kemet/02-maat.md` lines 1-791

Steps (several tool calls per turn; aim to write the JSON by turn ~18, never later than 22):
1. `python3 ~/AUH/Loop/loop/research/alfajiri/tools/alf.py verses maat`   (the verse ids you may cite)
2. `python3 ~/AUH/Loop/loop/research/alfajiri/tools/alf.py show maat 1` ... `python3 ~/AUH/Loop/loop/research/alfajiri/tools/alf.py show maat 3`   (read EVERY page; run 2-3 per turn)
3. Write `~/AUH/Loop/loop/research/alfajiri/raw/maat.json` = {"unit": "maat", "cards": [ one card per chapter above ]}
4. `python3 ~/AUH/Loop/loop/research/alfajiri/tools/alf.py check maat` and fix until it prints PASS.

Minimums per card for this unit: principles >= 7, stories >= 3, connections >= 4, say_it_young 3-5.
Reply in at most 5 lines: unit, PASS or not, counts, one gap.

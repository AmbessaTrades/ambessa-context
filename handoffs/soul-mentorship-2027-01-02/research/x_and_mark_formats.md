# X formats + @markbuildsbrands lane report (r2)

Scope: 5 X posts (exact text + downloaded media), attached PixBuilds format slide, YouTube video 9QLdvQHV-PY, @markbuildsbrands channel, and one complete mystical branching-flowchart spec for Home. No website files were edited.

Working dir for artifacts: `/private/var/folders/bj/x5v3ds7x6b946qswt5chn0kr0000gn/T/opencode/soul65/r2/`
- `x_media/` 46 original-resolution images (7 Hussain, 10 greg setup, 12 Jay, 7 Avid, 10 greg factories)
- `sheets/` 5 contact sheets used to read them
- `subs/9QL.en.vtt` full auto-caption transcript
- `fx_*.json` raw fxtwitter payloads

---

## 1. Method and what worked

| Method | Result |
|---|---|
| `cdn.syndication.twimg.com/tweet-result?id=...&lang=en&token=a` | All 5 returned 22 bytes (empty/blocked) |
| `api.fxtwitter.com/status/ID` | Worked for all 5, full text, author, created_at, counts, media URLs |
| `xurl` | Not installed |
| `yt-dlp` | Installed at `/opt/homebrew/bin/yt-dlp`; metadata, playlists and auto-subs all worked |
| `ytlocal` | Not installed |
| `youtube_transcript_api` | Installed, not needed |

Note: likes/bookmarks/views below are fxtwitter snapshots taken 2027-01-01.

---

## 2. The five X posts, verbatim

### 2.1 @gregisenberg, 2027-01-01 15:46 UTC, id 2139025558944231577
Metrics: 38,891 views, 622 likes, 40 reposts, 1,090 bookmarks.
Verbatim text:

> how to set up ai agent factories (content, software, sales, support, etc):

Media: 10 photos, 1440x1800 PNG JPG-rehosted, `https://pbs.twimg.com/media/<id>?name=orig`
`Ha9YTsCW8AAtdGB`, `Ha9YT48XQAAiSwp`, `Ha9YUEGWQAAZ59A`, `Ha9YUPQWUAAGdKk`, `Ha9YUanXcAAjyfT`, `Ha9YUmTXYAAbtba`, `Ha9YUzwXgAAkyhC`, `Ha9YU_dWQAEQPGQ`, `Ha9YVK7WMAAcsXV`, `Ha9YVV3XsAAQnFz` (all `.jpg`, saved as `x_media/greg_setup_01..10.jpg`).

Visuals read (contact sheet `sheets/greg_setup.jpg` + full read of slide 1):
- White ground. Massive black sans headline, lowercase, with ONE keyword phrase sitting on a flat yellow highlighter bar ("ai agent factory"). One sentence subhead ("it takes one folder, a few files and 3 loops. the same setup works for content, software, ads, sales and support.").
- Slide 1: hand-drawn folder tree (`factory/` with brief.md, inbox/, agents/, judge.md, rules.md, outbox/, shipped/, results.csv, run.md), yellow folder icons, three black bracket-arrow loops each tagged with a yellow numbered circle 1-2-3, and a matching numbered legend on the right ("1 the judge sends weak work back to the agent. 2 each fix you make becomes a rule. 3 the results change the brief.").
- Slides 2-6: each step has a bold step title, then a FILE WINDOW drawn as a plain rectangle with a black filename tab (`agents/2-write.md`, `judge.md`, `run.md`, `rules.md`, `friday.md`). Inside each window, literal plain text in a typewriter voice; the key sentence is highlighted yellow. Below, one short grey paragraph of "why this matters" and "@gregisenberg" footer.
- Slides 7-9: each factory as a folder listing with icon rows; slide 8 (software factory) marks the judge question "do the tests pass, and does it do what the spec says?" in yellow.
- Slide 10: four boxes (support, software, content, sales) joined by straight 90-degree arrows forming a loop; small line labels on each arrow ("the week's top 10 complaints", "what shipped this week", "who replied or signed up", "new customers and what they were promised").
- Palette: white, black, yellow #FFD84D-ish. No gradients, no photos, no rounded blobs, no emoji.

Takeaway: the hook is 12 words and names a category of work. The value is entirely in the attached "operating manual" you cannot skim, save, or quote back, so people bookmark (1,090 on 38k views). Diagrams use only boxes, straight arrows, numbered circles, one highlight color, and literal filenames. Every slide is 1 title + 1 diagram + 1 short explainer.

### 2.2 @Av1dlive, 2026-12-29 20:07 UTC, id 2138004105004196038
Metrics: 32,661 views, 714 likes, 103 reposts, 1,120 bookmarks.
Verbatim text:

> i am begging you to read and master one of these fully in 2027
>
> ai reading roadmaps:

Media: 7 photos 1130x4096 JPG: `HauyPOHbAAA7tV6`, `HauyP6dbYAAsojB`, `HauyQm4aoAEmc-j`, `HauyRRTawAE5lfw`, `HauyR7wbgAAalSm`, `HauySmybUAAsxCw`, `HauyTUVaAAAE1Kx` (`x_media/avid_roadmaps_01..07.jpg`).

Visuals read (`sheets/avid_roadmaps.jpg`): seven super-tall white "poster" roadmaps, each headed "How to learn [X]" and "from beginner to expert".
- 01 How to learn AI agents, 02 pre-training, 03 post-training & RL, 04 inference, 05 robotics, 06 world models, 07 distributed systems.
- Each poster is a 4-tier left-to-right-to-down flow: "START HERE" tier (4 numbered steps 1-4 with book covers), then a "BRANCH OUT" tier split into 4 topic columns of 4-5 book covers each, then an "EXPERT" tier of 4-6 book covers. Black branch arrows with tiny black arrow-label pills on them.
- Every node is a real book cover image plus tiny title/author. At thumbnail size it reads as a dense poster of covers, domain-credible, zero illustration, zero opinion.
- Order is the product: numbered 1-2-3-4 start, branches, expert shelf.

Takeaway: "a free textbook" / "one of these fully" is the promise; the artifact is a reference map you save because you cannot absorb it in one scroll. 1,120 bookmarks against 714 likes = save-heavy ratio 1.57x. Density plus real, checkable objects (actual book covers) is what earns the save.

### 2.3 @Jayyanginspires, 2026-12-28 14:01 UTC, id 2137549427061780940
Metrics: 47,927 views, 615 likes, 61 reposts, 961 bookmarks.
Verbatim text:

> How to become a dangerously good copywriter (a free textbook)

Media: 12 photos 1536x2048 JPG: `HaoZ16ebAAAJGpf`, `HaoZ2HibIAEdC1t`, `HaoZ2ToawAAIT0f`, `HaoZ2gjaIAAwW5p`, `HaoZ2tNboAAk90b`, `HaoZ259agAENWeB`, `HaoZ3GIbYAAB9ry`, `HaoZ3ShbwAEOXoW`, `HaoZ3evb0AAEQMx`, `HaoZ3qebkAEurf8`, `HaoZ32ob0AAcBPR`, `HaoZ4DmbsAABeND` (`x_media/jay_copy_01..12.jpg`).

Visuals read (`sheets/jay_copy.jpg`, full read of page 1): a 12-page typeset textbook, "A free textbook, 2027 edition", serif editorial design, yellow highlighter on key phrases, drop cap, contents list, page number "1 / 12", "@jayyanginspires" footer.
- Page 1 Figure 0.1: six small boxes across the top (People, Positioning, Promise, Proof, Priority, Process, each with a 5-8 word question under the title), all dropping arrows into one wide yellow bar "The thinking behind the words", which drops into four boxes (The 5Cs, Hooks, Bodies, CTAs). Sub-labels "How to think (the 6Ps of copythinking)" above and "How to write" below.
- Page 2: 2-by-? decision/relationship tables, "It's a life skill" 3-row table (Who / What they hire you to do / What you learn).
- Page 3: the 6Ps as a table with the question each answers, plus a small heading "2.1 The 6Ps".
- Page 4: a 3-column table (Customer pain / What they say / What they mean).
- Page 5: a Positioning equation boxes row, a "Only/Few/Many" 2x2 market diagram, and a small 3-node "Switch" diagram.
- Page 6: Promise formula with a yellow kept line, a "Nickel-and-diming" proof diagram.
- Page 7: Proof ladder, price gap diagram (Expectation vs reality).
- Page 8: Priority table, Process 3 factors.
- Page 9: Process table (3-step method column + example column).
- Page 10: 6Ps in 2 ads, two annotated ad tables.
- Page 11: 5Cs of writing table (Clear, Concise, Concrete, Credible, Call) a "Toasts" list of 6 tiny examples.
- Page 12: Hooks/Bodies/CTAs table with a yellow-highlighted example and a 3-line CTA formula.

Takeaway: the textbook cover formula "How to become a [dangerously good/adjective] [role] (a free textbook)" plus 12 pages of real teaching. It is a free lead magnet posted natively as images. Bookmark ratio 1.56x. Diagrams are simple: small boxes, arrows, one yellow highlight, nothing decorative.

### 2.4 @gregisenberg, 2026-12-27 14:38 UTC, id 2137196360676069418
Metrics: 171,469 views, 2,254 likes, 148 reposts, 4,100 bookmarks. Best performer of the five.
Verbatim text:

> how i build ai agent factories (content, software, ads, ideas, research, sales, support, etc):

Media: 10 photos 1440x1800 PNG: `HajYUdFWsAAkdjD`, `HajYUoNXEAAmih-`, `HajYUysXgAA3C0N`, `HajYU9kXMAAtbop`, `HajYVIWWgAAa_8q`, `HajYVS_WgAAxImk`, `HajYVdzXMAAcTHz`, `HajYVpCWYAAUsF9`, `HajYV0iWMAISl2R`, `HajYV_gWgAAMa9c` (`x_media/greg_factories_01..10.png`).

Visuals read (`sheets/greg_factories.jpg`, full read of slide 1):
- Slide 1, "how i build ai agent factories / every one is the same line, with different work on it." One tall vertical assembly line, 7 stacked wide rectangles joined by straight black down arrows: "goes in / one piece of raw material" -> "agent 1 / does one job" -> "agent 2 / does the next job" -> "agent 3 / does the last job" -> "the judge asks / 'is this good enough to ship?'" -> "you approve / the 4s and 5s" (the ONLY yellow-filled box on white) -> "comes out / finished work". Two bracket feedback arrows: left "3 or less goes back" (from judge to agent 1), right "your fix becomes a rule" (from you approve back to agent 1).
- Slides 2-9: the identical skeleton repeated for 8 factories, only the words inside change: content, software, ad, idea, research, sales, support, agent. Same boxes, same two brackets, same yellow "you approve" box. Little grey "@gregisenberg" footer.
- Slide 10: the taxonomy of all 8 in a table of small outlined rows: "content factory / one recording -> a week of posts / 'would i post this?'", etc, ending "that's it: 8 factories on the same line. only the judge changes".

Takeaway: this is the template that beat the others 4.4x. ONE diagram, repeated with different labels, so the reader learns the shape on slide 1 and then gets 8 payoffs at zero cognitive cost. Each box has a bold 2-4 word headline and one plain sub-line. Exactly one box is yellow (the human approval step), so the accent is meaning, not decoration. The final line states the principle in one sentence ("only the judge changes").

### 2.5 @HussainIbarra, 2026-12-27 00:05 UTC, id 2136976604660179446
Metrics: 46,814 views, 419 likes, 37 reposts, 697 bookmarks.
Verbatim text:

> If I had to gain 10,000 followers in 30 days, this is exactly how I'd do it:

Media: 7 photos 1536x4096 PNG: `Haen603awAEcKpe`, `HaeoD7HbEAE8C5t`, `HaeoD9yaIAADKDw`, `HaeoD9vbEAERyAu`, `HaeoD_GagAE5AZG`, `HaeoD-ZasAEBgCt`, `HaeoD6ia8AAwSZS` (`x_media/hussain_10k_01..07.png`). Quotes X article `https://x.com/i/article/2136455108204638209` (article linked, not extracted).

Visuals read (`sheets/hussain_10k.jpg`): 7 vertical black-background cards, "Step 1 of 7" to "Step 7 of 7", top-right "How to build a personal brand".
- Each card: same anatomy. White bold sans headline, one sentence subhead, a large white-on-black generative line illustration (01 a branching tree growing from a tiny human figure standing on a line; 02 a single tall needle-like funnel rising from a dense field; 03 a dome/willow of fine lines falling to a small figure; 04 a wedge of diagonal rays fanning from behind a small walking figure; 05 spiralling orbital lines with a figure walking a curve; 06 concentric rings with "My Best Hits / 300+ posts" at centre and a figure on the rim; 07 a symmetric root/nerve system under a line with a sprouting figure and two tiny people).
- "How to do it" numbered 1-2-3, 2-5 words each. Bottom rule "Start today" with a checkbox action. Footer "@HussainIbarra" and "Next: ...".
- Titles: 1 Create your topic tree, 2 Find your winning ideas, 3 Give it all away for free, 4 Build trust with your content, 5 Experiment like a mad scientist, 6 Record your best hits, 7 Reset your expectations.
- Illustration style: single-weight white hairline curves on pure black. No fill, no color. One tiny human silhouette for scale. It looks generated (the "tree of life" and "orbital" curves) and carries almost no literal meaning, but it makes the card feel like a poster.

Takeaway: series format "Step x of 7" creates a swipe chain (carousel) that earns bookmarks; the illustration carries the emotion, the numbered steps carry the utility. However these are the weakest bookmarks-per-view of the five (1.49x) because the art is decorative rather than a diagram you can use.

### 2.6 Cross-post lesson table

| Post | Views | Bookmarks | Bookmark/View | Why it saves |
|---|---|---|---|---|
| greg factories | 171,469 | 4,100 | 2.39% | One skeleton diagram, 9 payoffs, exact words inside boxes |
| greg setup | 38,891 | 1,090 | 2.80% | File-level operating manual with code/rectangles |
| Avid roadmaps | 32,661 | 1,120 | 3.43% | Real book covers, ranked path, can't absorb in one scroll |
| Jay textbook | 47,927 | 961 | 2.00% | Legible 12-page textbook, real frameworks |
| Hussain steps | 46,814 | 697 | 1.49% | Pretty black posters, numbered steps, weak utility diagram |

Rules extracted for SOUL diagrams:
1. One sentence hook names the promise, no hype adjectives, lowercase is fine.
2. A diagram that looks like it took effort and that you could not redraw from memory earns the bookmark.
3. Repeat one skeleton and change only the words inside. The reader learns the shape once.
4. Plain boxes and straight arrows. Diamonds only where a choice happens. Numbered circles for steps. One accent color, used on the single most important box.
5. Every label is short, concrete, speakable. No consultant nouns.
6. Text inside a node is part of the node, never a caption spilled under it.
7. Big type on white or near-black wins over decorative illustration.

---

## 3. The attached slide (PixBuilds flowchart format)

File: `/Users/Mungura/.t3/userdata/attachments/562f7257-1309-4fff-ac46-debc7cbe1cdf-b5bec26c-7ee3-4953-bd1e-38355363b260.png` (406 KB, tall portrait).

Exact content, top to bottom:
- "02/10" pill top-left, "DEC 2026" pill top-right, off-white paper ground.
- Kicker: "X CONTENT FORMAT". Headline: "How To Tell If" in black, "[Your X Is Y]" in red. Large blank air gap.
- Label "VIEWS ON THIS EXAMPLE", giant red "6.2M", line "@PixBuilds, Nov 9, 2026".
- Two bordered stat cards: "14,148 Bookmarks" and "65,066 Likes".
- Label "HOW TO MAKE IT" and a rounded beige callout: "One dense, hand-drawn style flowchart with yes or no branches, posted with a one-line hook."
- Label "REAL EXAMPLE" and a screenshot of the example post, titled "How To Tell If Your GF Is A SPY (totally accurate)".
- The example shows two stacked crops of the same hand-drawn black-ink-on-white flowchart. Readable nodes from the visible crop: "What do you want?" with Yes/No arrows, rectangles like "Is Your Company worth over $100M?", "Is She a Good Listener?", "Does She Avoid talking about Taiwan?", "Does she ask you about your day"; diamonds "SPY" (roughly double-outlined, red hand-drawn outline), "You can relax (for now)", "VC associate (worse)", "Honestly kinda hot?", "You're British". Red arrows and red accents highlight the Yes/No branches, black ink for boxes, wobbly hand-drawn rectangle borders, arrows are short, slightly curved, with arrowheads scrawled on.
- Footer credits: "Example posts from X, November to December 2026" and "@LoganTGott".

Why this format scores 65k likes and 14k bookmarks:
1. One-line hook is a verdict machine, not a description. "How To Tell If [Your X Is Y]" tells you the chart will return a personal verdict about you or someone you know. Curiosity plus self-relevance.
2. The chart is a mirror. Everyone traces their own path with their finger. That participation is the engagement engine; the Yes/No branches promise a definite answer. Finishing the maze is satisfying even if the answer is a joke.
3. Dense hand-drawn = effort + authenticity. Wobbly ink, mixed rectangle sizes, words crammed in, silly side labels ("Honestly kinda hot?", "You can relax (for now)"). It reads human, unhurried by a designer, and funny because it tries hard while pretending to be "totally accurate".
4. One ink accent. Black linework and red only on arrows and the outcome diamonds. The SPY diamonds are double-outlined so the punchline pops. The eye knows where to land.
5. Bookmark utility. Even as a joke it is a reference map and a template. People save it to redraw their own version, and to send to friends. 14,148 bookmarks versus 65,066 likes = a save ratio of about 1 in 4.6 likers.

What to keep and what to drop for SOUL: keep the branching, the wobbly hand-drawn single-weight ink, one accent, short labels, definite verdict at the end, and the sense of a map someone drew at a kitchen table. Drop the crowdsourced snark, the internet-personality gossip, and the very high node count that only works because the labels are joke punchlines. For SOUL the mirror must flatter and calm, not roast. The reader should finish and feel named, not judged.

---

## 4. SOUL branching flowchart: "Which being answers your desire?"

Working title (section H2, outside SVG): "Which being answers your desire?"
Sub-line (one, above SVG, allowed as section copy, not under nodes): "Four wants. Four questions. One being to walk with."

Design law applied: every node ONE label. Leaf node = being name on line 1 and that being's own old word from `book-data.json` on line 2, inside the same box (no separate caption under the node, no explanation, no tooltip, no arrows labelled anything except Yes and No). All labels are 2 to 6 words. Palette: ground `#170A07`, ink `#FEFEFE`, one accent coral `#F0745A` reserved for the Yes route and hover/active path. Fonts: Young Serif for node labels, Literata for leaf old words. Stroke 2.2px white at 88%, wobbly via a subtle `feTurbulence` + `feDisplacementMap` scale 1.6 (hand-drawn ink, not ruler-straight). Node fills transparent (`#1C0F0B` at 55% optional for leaf cards). rx 10 on boxes.

### 4.1 Tree and label table (17 nodes, 16 edges)

| id | kind | label | source |
|---|---|---|---|
| R | root rect | What is your desire about? | section question |
| D1 | diamond | Money | domain |
| D2 | diamond | Love | domain |
| D3 | diamond | Power | domain |
| D4 | diamond | Peace | domain |
| Q1 | question rect | Can you name the amount? | Yes -> L1 / No -> L2 |
| Q2 | question rect | Must they change for you? | Yes -> L3 / No -> L4 |
| Q3 | question rect | Does it burn in your body? | Yes -> L5 / No -> L6 |
| Q4 | question rect | Does your mind keep moving? | Yes -> L7 / No -> L8 |
| L1 | leaf | Agastya / Plant one aim and draw it up | book p15 |
| L2 | leaf | Padampa Sangye / Keep only what you need | book p14 |
| L3 | leaf | Machig Labdron / Cut what blocks your freedom | book p20 |
| L4 | leaf | Tirumular / Love is the temple you carry | book p27 |
| L5 | leaf | Sekhmet / Name the fire, then receive it | book p5 |
| L6 | leaf | Humkara / One syllable carries the whole mind | book p18 |
| L7 | leaf | Niguma / Do nothing and let mind rest | book p22 |
| L8 | leaf | Ma'at / Be quiet until your heart is level | book p11 |

Word counts per box: R 5, diamonds 1, Q1-Q4 5 to 6, leaf names 1 to 2 plus old words 5 to 7 (longest: "One syllable carries the whole mind" 6, "Be quiet until your heart is level" 7). If a strict 6-word ceiling per box is enforced, swap L8 to Adiyogi Shiva "Rest where breath stops" (4) or Ma'at "Be quiet until heart is level" (6). Keep the full old words in the tooltip-free home diagram only if 7 is tolerated; recommended short forms below.

Optional short leaf lines for a strict 6-word total box (name counts):
- Agastya / "Plant one aim, draw it up" (6 + name 1)
- Padampa Sangye / "Keep only what you need" (5 + 2)
- Machig Labdron / "Cut what blocks your freedom" (5 + 2)
- Tirumular / "Love is the temple you carry" (6 + 1)
- Sekhmet / "Name the fire, receive it" (5 + 1)
- Humkara / "One syllable carries all" (4 + 1)
- Niguma / "Do nothing, let mind rest" (5 + 1)
- Ma'at / "Be quiet until heart is level" (6 + 1)

Branch reasoning (so the pairings feel earned):
- Money Yes (you know the exact figure) -> Agastya, the aim planted and drawn up. Money No (you only feel lack) -> Padampa Sangye, keep only what you need.
- Love Yes (you need them different) -> Machig Labdron, cut what blocks. Love No (you can love them as they are) -> Tirumular, love is the temple you carry.
- Power Yes (it is hot in the body) -> Sekhmet, name the fire then receive it. Power No (it is cool, mental, strategic) -> Humkara, one syllable carries the whole mind.
- Peace Yes (thoughts will not stop) -> Niguma, do nothing and let mind rest. Peace No (the mind is quiet but the heart is heavy) -> Ma'at, be quiet until your heart is level.

### 4.2 Desktop layout: `viewBox="0 0 1000 560"`

Four columns, centers cx = 134, 378, 622, 866 (spacing 244). Cards width 210, so column 1 spans 29..239, column 2 273..483, column 3 517..727, column 4 761..971. Gutters 34px. The No rail for column k sits at x = cx + 116; next column's cards start at cx + 139, leaving 23px clearance. Last rail x = 982 (inside viewBox).

Top to bottom:
- Root rect R: x=310, y=18, w=380, h=60, rx=12. Text centre (500, 48), 20px Young Serif, 1 line. "What is your desire about?"
- R bottom (500, 78) -> V112. Horizontal bus y=112 from x=134 to x=866. Drops at each cx from y=112 to diamond top y=136 (arrowhead at 136).
- Diamonds Dk: cx as above, cy=162, rx=54, ry=26 (top 136, bottom 188, left cx-54, right cx+54). Label centre (cx, 162), 21px, coral-free white. Text: Money / Love / Power / Peace.
- Diamond bottom (cx, 188) -> arrow to question top (cx, 212).
- Question rect Qk: x=cx-105, y=212, w=210, h=60, rx=10. Label centre (cx, 242), 16px Young Serif, max 2 lines. Q1 "Can you name the amount?"; Q2 "Must they change for you?"; Q3 "Does it burn in your body?"; Q4 "Does your mind keep moving?"
- Yes route (straight down, coral): M(cx,272) V320, arrowhead into Yes leaf top at (cx, 320). "Yes" label at (cx+12, 300), 15px Literata, coral, anchor start.
- No route (right bypass rail, white 70%): M(cx,272) V284 H(cx+116) V420 H(cx+56) V432, arrowhead into No leaf top at (cx+56, 432). "No" label at (cx+72, 277), 15px Literata, white 70%, anchor start.
- Yes leaf (top card) rect: x=cx-105, y=320, w=210, h=84, rx=10. Centres: (134,362), (378,362), (622,362), (866,362).
- No leaf (bottom card) rect: x=cx-105, y=432, w=210, h=84, rx=10. Centres: (134,474), (378,474), (622,474), (866,474).
- Leaf text: being name centred at (cx, y+30), 17px Young Serif; old word 15px Literata white 86%, wrapped max 2 lines centred at (cx, y+54) and (cx, y+71). Stroke 2.2px, white 88%; no fill or `#1C0F0B` 55%. Hover/focus on a leaf: its whole path (root -> diamond -> question -> leaf) turns coral `#F0745A` at 100%, everything else drops to 35%. Reduced motion: instant.

Desktop node coordinate table (x, y, w, h are rects; diamonds give cx, cy, rx, ry):

| node | shape | label | x | y | w | h | text anchor |
|---|---|---|---|---|---|---|---|
| R | rect | What is your desire about? | 310 | 18 | 380 | 60 | (500,48) |
| D1 | diamond | Money | 134 | 162 | rx54 ry26 | | (134,162) |
| D2 | diamond | Love | 378 | 162 | rx54 ry26 | | (378,162) |
| D3 | diamond | Power | 622 | 162 | rx54 ry26 | | (622,162) |
| D4 | diamond | Peace | 866 | 162 | rx54 ry26 | | (866,162) |
| Q1 | rect | Can you name the amount? | 29 | 212 | 210 | 60 | (134,242) |
| Q2 | rect | Must they change for you? | 273 | 212 | 210 | 60 | (378,242) |
| Q3 | rect | Does it burn in your body? | 517 | 212 | 210 | 60 | (622,242) |
| Q4 | rect | Does your mind keep moving? | 761 | 212 | 210 | 60 | (866,242) |
| L1 | leaf, Yes of D1 | Agastya / Plant one aim and draw it up | 29 | 320 | 210 | 84 | (134,362) |
| L2 | leaf, No of D1 | Padampa Sangye / Keep only what you need | 29 | 432 | 210 | 84 | (134,474) |
| L3 | leaf, Yes of D2 | Machig Labdron / Cut what blocks your freedom | 273 | 320 | 210 | 84 | (378,362) |
| L4 | leaf, No of D2 | Tirumular / Love is the temple you carry | 273 | 432 | 210 | 84 | (378,474) |
| L5 | leaf, Yes of D3 | Sekhmet / Name the fire, then receive it | 517 | 320 | 210 | 84 | (622,362) |
| L6 | leaf, No of D3 | Humkara / One syllable carries the whole mind | 517 | 432 | 210 | 84 | (622,474) |
| L7 | leaf, Yes of D4 | Niguma / Do nothing and let mind rest | 761 | 320 | 210 | 84 | (866,362) |
| L8 | leaf, No of D4 | Ma'at / Be quiet until your heart is level | 761 | 432 | 210 | 84 | (866,474) |

Desktop edges (all arrowheads `marker-end`, 1.6px):
- R -> bus: `M500 78 V112 M134 112 H866 V136` with 4 drops `M134 112 V136`, `M378 112 V136`, `M622 112 V136`, `M866 112 V136`. Draw as one polyline plus three drops, or four paths from (500,78)->(500,112)->(cx,112)->(cx,136). Coral-free white 80%.
- Dk -> Qk: `M{cx} 188 V212` white 80%.
- Qk -> Yes leaf: `M{cx} 272 V320` coral, label Yes at (cx+12,300).
- Qk -> No leaf: `M{cx} 272 V284 H{cx+116} V420 H{cx+56} V432` white 70%, label No at (cx+72,277).

### 4.3 Mobile layout: `viewBox="0 0 360 1240"`

Stacked, one domain per block, same topology. Root once at top, left rail fans to four diamonds.

- Root rect R: x=40, y=20, w=280, h=56, rx=12. Text centre (180,48), 19px, 1 line (may wrap to 2 lines at 17px if needed; "What is your desire about?" fits 280 at 19px Young Serif).
- Root spine: `M180 76 V92 H14 V994` white 60% 1.6px, dot r=3 at (180,92). Tick into each diamond: `M14 {base} H118` (diamond left vertex x=118). Arrowhead optional at x=118.
- Group bases (diamond cy): base = 130, 418, 706, 994. Vertical pitch 288. Each group spans base-24 to base+234; 30px gap between groups.
- Diamond Dk: cx=180, cy=base, rx=62, ry=24. Label centre (180,base), 19px. Money / Love / Power / Peace.
- Diamond bottom (180, base+24) -> arrow to question top (180, base+44).
- Question rect Qk: x=40, y=base+44, w=280, h=56, rx=10. Label centre (180, base+72), 16px, 1 line.
- Yes route: `M110 {base+100} V{base+124} H96 V{base+150}` coral; label Yes at (104, base+118) anchor end? Use anchor start at (100, base+119) coral.
- No route: `M250 {base+100} V{base+124} H264 V{base+150}` white 70%; label No at (256, base+119) anchor start.
- Yes leaf rect: x=20, y=base+150, w=152, h=84, rx=10. No leaf rect: x=188, y=base+150, w=152, h=84, rx=10.
- Leaf text: name at (96 or 264, base+172), 15px Young Serif; old word 13.5px Literata 86%, max 2 lines centred at base+194 and base+210.

Mobile node table:

| node | label | x | y | w | h | text anchor |
|---|---|---|---|---|---|---|
| R | What is your desire about? | 40 | 20 | 280 | 56 | (180,48) |
| D1 | Money | 180 | 130 | rx62 ry24 | | (180,130) |
| Q1 | Can you name the amount? | 40 | 174 | 280 | 56 | (180,202) |
| L1 Yes | Agastya / Plant one aim and draw it up | 20 | 280 | 152 | 84 | (96,302) |
| L2 No | Padampa Sangye / Keep only what you need | 188 | 280 | 152 | 84 | (264,302) |
| D2 | Love | 180 | 418 | rx62 ry24 | | (180,418) |
| Q2 | Must they change for you? | 40 | 462 | 280 | 56 | (180,490) |
| L3 Yes | Machig Labdron / Cut what blocks your freedom | 20 | 568 | 152 | 84 | (96,590) |
| L4 No | Tirumular / Love is the temple you carry | 188 | 568 | 152 | 84 | (264,590) |
| D3 | Power | 180 | 706 | rx62 ry24 | | (180,706) |
| Q3 | Does it burn in your body? | 40 | 750 | 280 | 56 | (180,778) |
| L5 Yes | Sekhmet / Name the fire, then receive it | 20 | 856 | 152 | 84 | (96,878) |
| L6 No | Humkara / One syllable carries the whole mind | 188 | 856 | 152 | 84 | (264,878) |
| D4 | Peace | 180 | 994 | rx62 ry24 | | (180,994) |
| Q4 | Does your mind keep moving? | 40 | 1038 | 280 | 56 | (180,1066) |
| L7 Yes | Niguma / Do nothing and let mind rest | 20 | 1144 | 152 | 84 | (96,1166) |
| L8 No | Ma'at / Be quiet until your heart is level | 188 | 1144 | 152 | 84 | (264,1166) |

Mobile edges per group (base = 130/418/706/994):
- Rail tick: `M14 base H118`
- D -> Q: `M180 base+24 V base+44`
- Q -> Yes leaf: `M110 base+100 V base+124 H96 V base+150`
- Q -> No leaf: `M250 base+100 V base+124 H264 V base+150`

Notes for implementation:
- Below 520px width, render the mobile SVG full-bleed with 12px side padding; above 520px switch to the desktop SVG.
- Keep both as real SVG with text, not images, so labels stay crisp and selectable. Structure: `<g class="flow-node" data-node="L3" data-path="R D2 Q2 L3">`; CSS hover on `.flow-node` and sibling paths uses `:has()` or small JS to highlight the full path. This echoes the PixBuilds "trace your own path" participation without any snark.
- Label length guard: if any old word is swapped, test wrap in 190px at 15px desktop and 132px at 13.5px mobile (max 2 lines).
- Word budget flag: this is a 17-node reference map of about 75 words. It deliberately exceeds the site's normal diagram word cap. Recommend using it as the ONE dense hand-drawn artifact on Home (the PixBuilds mechanic) while every other diagram stays icon-first. If Home cannot carry that word count, split it: show only root + 4 diamonds + 4 questions as the hero diagram, with leaves revealed on tap per diamond.

---

## 5. YouTube research

### 5.1 Video 9QLdvQHV-PY
`https://www.youtube.com/watch?v=9QLdvQHV-PY`

| Field | Value |
|---|---|
| Title | how to stay a broke NPC in 2027 |
| Channel | Mark Builds Brands Highlights (UCagFGQdiJi2zNw8OGIaTHdw), the clip/secondary channel, not the main @markbuildsbrands channel |
| Upload date | 2027-01-01 |
| Duration | 558 s (9:18) |
| Views / likes | 24 views, 6 likes at capture |
| Description | "Apply for mentorship in Brand Builders Academy: [lp.ecommercescalingsecrets.com/bba-vsl-organic-mark ...]\n\nDM me on IG: https://www.instagram.com/markbuildsbrands/\n\nJoin my free email list: https://runmoreads.com/?el=mark_rmanewsletter_broke_npc_highlights...\n\nJoin my Telegram Group: https://t.me/+UljNFCorvXw5MWNh" |

Transcript (auto-subs, 2,226 words, saved at `subs/9QL.en.vtt`). Structure, in order, all delivered straight to camera with a deadpan confidence as an inverted lecture ("how to become poor"):
1. Open loop: "In this video, I'm going to show you how to become poor. This is the fullest new up-to-date strategy that you can follow step by step so you can finally become poor like you've always wanted. And if you're not serious about this, then this isn't for you. Nobody said this was going to be easy."
2. Seek comfort. "Think of the comfort zone as your home. You never want to escape there because anything outside of your comfort zone is danger."
3. Never take risks.
4. Always save your money and never invest it.
5. Surround yourself with losers. "You're an average of the five people that you spend the most time with."
6. Don't be consistent.
7. Don't be a man of your word. "You want to have a low say to do ratio."
8. Work soft and play hard.
9. Never take ownership. Blame everything around you.
10. Mid-roll CTA, roughly 4:30: "Hey guys, real quick, if you do want to apply for my mentorship program, BBA, Brand Builders Academy, just click the link directly below this video in the description. It's the very first link. You can fill out an application. We'll see if you're a good fit. Other than that, let's get back to the video. Peace."
11. Never better yourself. "You're already perfect the way that you are."
12. Take advice from people who are not where you want to be.
13. Succumb to all your temptations. "That little voice in your brain that's tempting you... that's actually God."
14. Snooze your alarm.
15. The flip near the end: "If you want to be rich, you just flip all of these in the opposite direction." Then "The best thing you can do if you want to make money is to pick one vehicle and stick with it." "My philosophy is do the thing first that is going to make you money. You want to start your day with money generating activities." Final CTA for BBA again, "first link in the description."

Why this works as teaching style: the whole lesson is one list you can hold in your head, each point a concrete behaviour with a vivid image (snooze the alarm, comfort zone as home, low say-to-do ratio). The inversion makes the audience nod along and flip it themselves, so they feel smart instead of lectured. Every point is a sentence someone would actually say out loud. Zero jargon, zero hedging. The CTA is placed mid-roll and at the end, always framed as "if you're serious, apply, we'll see if you're a good fit" (qualification, not neediness).

### 5.2 Main channel @markbuildsbrands
Channel: Mark Builds Brands, 238,000 subscribers. Description leads with "Apply for my mentorship Brand Builders Academy", then free email list, Instagram, Telegram. 2.05M-view outlier exists ("i tried staring at a wall everyday for 30 days"), so the channel's ceiling is much larger than its typical 40-90k.

30 recent/listed videos (views | duration | id | title):

| Views | Length | ID | Title |
|---|---|---|---|
| 418,000 | 28:02 | FFDiah7vHjw | how to reinvent yourself in 2027 (witness protection method) |
| 190,000 | 23:17 | cb7S1v8Cm9o | 27 weirdly specific purchases that made me rich, jacked and productive |
| 81,000 | 21:01 | xXEjRe1F9Ak | everything i learned running meta ads in 2026 (in 21 minutes) |
| 38,000 | 13:22 | BMtXze0kUaI | you found a winning ad... now what? (how to escape the creative rat race) |
| 142,000 | 25:12 | 1XhpB0-vckw | f*ck it. ZERO to $1k/day in 3 days with ai dropshipping. [full case study] |
| 63,000 | 17:47 | iuz6KLRH7_g | how to make AI animations ads that print (full workflow + skill) |
| 187,000 | 33:28 | IIm60Qk4VEs | copy my landing page template, it made me $1.4m in 30 days |
| 64,000 | 18:24 | VbP_PTYcyDA | how i print $42k/day with AI dropshipping (more addicting than gambling) |
| 91,000 | 18:13 | 1KrsOagtWgM | i asked claude to find me a $1k/day product (it worked) |
| 72,000 | 23:12 | Lr8uwWz3LYc | r3tarded habits that made me rich (TIER LIST) |
| 48,000 | 27:14 | XlCQPnZ2gfA | Neuroscience Confirms: this is what makes people buy from your ads |
| 247,000 | 21:20 | JMw6SmRdYQY | the entire meta ads algorithm explained in 21 mins |
| 37,000 | 5:03 | zJijWXTaJDU | stop trying to save your f*cking friends |
| 74,000 | 19:47 | PTvIYH8hDxU | i tried running only AI ads for 30 days (it printed lol) |
| 277,000 | 18:37 | VLxfXmciOuo | how to print money with AI (before NPCs ruin it) |
| 2,000,000 | 10:11 | EX_5KEdQkWA | i tried staring at a wall everyday for 30 days (better than adderall) |
| 120,000 | 16:22 | r3Ozh7EtoEw | i asked claude to build me a $5k/day website (it worked lol) |
| 33,000 | 12:55 | P89kf79DNco | things secretly keeping you broke as f*ck (TIER LIST) |
| 176,000 | 15:24 | 2QJLri6yB2Q | how i create AI ads w/ higgsfield that print (r3tard proof) |
| 41,000 | 7:42 | SDo2mMM4XYo | the antidote to mediocrity |
| 109,000 | 70:55 | 1w9UYWm9Bgs | 8 years of marketing advice in 70 minutes |
| 51,000 | 21:33 | f_z9G3_BsBU | 21 ways to reprogram your brain to get rich as f*ck |
| 57,000 | 25:31 | atZEdModey4 | how to turn any product into a money printer w/ branded dropshipping |
| 44,000 | 15:08 | nhFQXfFDaIM | AI tools that will make you rich (TIER LIST) |
| 869,000 | 23:36 | xfs8OsAQKnM | the kind of focus that makes you immune to distraction |
| 86,000 | 13:45 | YjillL59EfE | how to get disgustingly rich with AI image ads (someone patch this) |
| 22,000 | 14:09 | Ed7AUL3n7Dw | how to unf*ck your bank account in 2026 |
| 36,000 | 18:27 | yxRS7LFwJXM | 10 brutal lessons after making $9,867,257 in 2025 w/ branded dropshipping |
| 66,000 | 15:55 | cuLWfhHTW6k | how to print money online (easier than scrolling youtube) |
| 13,000 | 10:29 | QdDY2rYRssU | instant gratification is a cheat code, actually |

Secondary "Mark Builds Brands Highlights" clips (short, 7-10 min, 2027): "how to get rich in 2027 before ai one shots us all" 5.7k; "how to gaslight yourself so hard you hit every 2027 goal (cult leader method)" 9.4k; "how to lock in like a full blown crackhead (100% sober)" 30k; "how i build websites so ugly they sh*t out millions of dollars" 6.6k; "leaking 17 gatekept marketing secrets that made me a rich dropout" 4.8k; "manipulation 101: how to make people buy anything (no morals)" 16k; "how i fully crashed out and became rich as f*ck" 10k; "how to stay a broke NPC in 2027" 24 (the requested video).

### 5.3 What makes Mark Builds Brands feel confident and non-cheesy
1. Lowercase, plain, spoken titles. No "SECRETS REVEALED", no all-caps, no exclamation. The calm casing signals "I don't need to shout".
2. Specific numbers and receipts instead of adjectives. $42k/day, $1.4m in 30 days, 21 minutes, 27 purchases, 8 years, 10 brutal lessons. Confidence comes from countable evidence.
3. Self-deprecating and absurdist framing. "r3tarded habits", "staring at a wall for 30 days", "witness protection method", "before NPCs ruin it", "(someone patch this)", "(it worked lol)". He names the ridiculous thing on himself first, so the promise never sounds like a guru pitch.
4. Parenthetical honesty. "(totally accurate)", "(it worked lol)", "(in 21 minutes)", "(TIER LIST)", "(better than adderall)". The aside pre-empts skepticism and adds personality.
5. One enemy and one mechanism per video. "Meta ads algorithm explained", "neuro wants", "hype tax". He teaches one idea to completion rather than listing tips.
6. Format clarity at a glance: tier list, 30-day test, 21-minute explainer, full case study, full workflow + skill, template copy. The audience knows what they are getting before clicking.
7. Direct qualification CTA, not begging. "Apply for my mentorship... fill out an application. We'll see if you're a good fit."
8. Anti-polish. Ugly websites that "print", plain boards, talking at a screen. It makes the viewer believe the results, not the production budget, are the product.

### 5.4 What this implies for Ambi's site voice and board videos
Ambi's stated format: thumbnails in the Mark Builds Brands style, Ambi in the bottom-left corner every day, talking at a board screen, one framework and bullet points, then going off on tangents, and a recurring "I help [blank] to [blank] to [blank]" plug. So site copy must be speakable sentences Ambi would actually say out loud while pointing at a board.

Rules:
- Write every Home sentence to pass the read-aloud test. If it cannot be said in one breath while gesturing at a box, cut it.
- One framework per section. Numbered or boxed. 4 to 6 words per node. The diagram is the outline, the talk is the tangent.
- Confident plug in three beats: who, what, where. Use a small set of repeatable "I help..." lines, not a mission statement.
- Calm casing, specific nouns, zero hype adjectives, zero em dashes, zero semicolons, no counters, no "start today".

Recommended "I help..." plugs (all 8 to 12 words, speakable, book-true):
1. "I help you name one want, hold it true, and receive it."
2. "I help you turn the want you cannot stop wanting into one daily practice."
3. "I help you stop wanting it alone and start receiving it with me."
4. Short version for the board corner: "I help people who know the teachings to finally live them."
5. Very short call-sign version: "I help you name it, practice it, receive it."

Home copy tied to the flowchart (suggested, optional):
- Section H2: "Which being answers your desire?"
- One line above the map: "Four wants. Four questions. One being to walk with."
- Under the map, one CTA only: "Get Wish Mechanics" (links to /process). No paragraph, no caption on nodes.

Board-video cadence from Mark that fits Ambi's brand without copying the edge:
- Keep: lowercase calm titles, specific numbers (25 beings, 33 pages, one practice), a recurring 30-day practice test ("I did this practice for 30 days"), tier list format ("the 25 beings ranked by what they cut"), template/share format ("copy this map"), qualification CTA ("Apply with me, we'll see if it fits").
- Do not copy: profanity, insult words, "NPC", "rat", "broke", ad-hoc slurs, fake urgency, or the "manipulation" framing. Ambi's authority is warm, literate and exact; the confidence comes from precision and receiving, not from roasting.

---

## 6. Source paths and artifacts

- `/Users/Mungura/AUH/AUH-Solutions/SOUL - AUH Solutions/lanes/book-data.json` (25 beings with `being_name`, `kicker`, `title`, `practice`, `body`, `source`)
- `/Users/Mungura/AUH/AUH-Solutions/SOUL - AUH Solutions/lanes/NO-SUBTEXT-LAW.md` (one label per node, zero subtext, icon-first, word ceilings)
- `/Users/Mungura/AUH/AUH-Solutions/SOUL - AUH Solutions/lanes/HOME-COPY.md` (locked H1, chips, CTAs: "Apply with me", "Get Wish Mechanics")
- `/Users/Mungura/AUH/AUH-Solutions/SOUL - AUH Solutions/lanes/VISUAL-BLUEPRINT.md` (palette `#170A07`, `#FEFEFE`, `#F0745A`, Young Serif + Literata, device classes)
- `/private/var/folders/bj/x5v3ds7x6b946qswt5chn0kr0000gn/T/opencode/soul65/r2/x_media/` (46 media files)
- `/private/var/folders/bj/x5v3ds7x6b946qswt5chn0kr0000gn/T/opencode/soul65/r2/sheets/` (5 contact sheets)
- `/private/var/folders/bj/x5v3ds7x6b946qswt5chn0kr0000gn/T/opencode/soul65/r2/subs/9QL.en.vtt` (transcript)

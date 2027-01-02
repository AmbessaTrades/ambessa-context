# SOUL Mentorship Site — Master Handoff & Strategy Dossier
Prepared 2027-01-02. Built locally on Ambi's Mac. NOT deployed live. `https://ambessasaul.pages.dev` is still the original untouched B2B site.

## Quick links and what is in this folder
- Full categorized research library (comment mining, email mining, YouTube channels, Isha positioning, high-ticket spirituality sellers, pivot history) is indexed in **Section 11** below with exact clickable links to every file.
- `MASTER_HANDOFF.md` (this file, full context, mental models, logic, deliverable, book, copy history, technical invariants, open decisions).
- `MASTER_HANDOFF.html` (clean styled HTML version you can open in any browser and copy-paste from).
- `built-site/` — the CURRENT pre-launch local build (the V0.9.96-state local files from `site-soul-v0.9.95` on Ambi's machine). To view it locally after downloading this folder: `cd built-site && python3 -m http.server 8080` then open `http://localhost:8080`. Note: `DesireMagnet.pdf` is included; `.epub` and `.azw3` remain on Ambi's machine (paths below). WASM files (`light/`, `meet.wasm.gz` if present) are included as on disk.
- `research/` — the four DeepSeek research reports plus VoC synthesis, Ambi's verbatim voice bank, no-subtext law, and `book-data.json`.

## Copy-paste prompt for a NEW agent (not on the original thread)
> Read `handoffs/soul-mentorship-2027-01-02/MASTER_HANDOFF.md` and everything in `handoffs/soul-mentorship-2027-01-02/research/` in `https://github.com/AmbessaTrades/ambessa-context` first. Open `built-site/` from that folder to see the latest pre-launch local build (do NOT deploy live). This is Ambessa Saul's mystical-practical mentorship website (`$5,000/month` retainer direction). Original live `https://ambessasaul.pages.dev` is still the old B2B cash-recovery site and must stay untouched until Ambi explicitly approves launch. Pay special attention to: (1) which lines Ambi locked vs which are still open decisions at the end of the doc, (2) zero subtext anywhere, (3) Hormozi + Isha mental models explained in the doc, (4) never touch Rust WASM or form routing invariants. Before changing copy, confirm with Ambi which open decisions are locked.

---

## 1. Goal and non-negotiable launch status
- Ambi is pivoting from faceless/AI-voice Library of Tehuti (`@libraryoftehuti`, ~13M lifetime views, 277k subs, demonetized voice, apologized publicly and moving to face + real voice) to **Ambessa Saul's own face-on mystical teaching brand** (he posts at a board every day, Mark Builds Brands style thumbnails with himself bottom-left, bullet frameworks and confident tangents, plugging an `I help ...` line on every video).
- Paid business model under active refinement: **private high-ticket mentorship retainer ($5,000/month, 3-month minimum)** billed monthly in advance. Never cheap tiers, no big pre-filmed course build now. Book is the free lead magnet and trust asset, not the product.
- **DO NOT LAUNCH OR DEPLOY.** Live Cloudflare Pages project `ambessasaul.pages.dev` still runs the untouched B2B site. All current SOUL work is local on Ambi's machine. Only Ambi can say "deploy".

## 2. The pivot chain (so you know what changed from what and why)
1. **Original live B2B site** (full clean local mirror on Ambi's Mac at `/Users/Mungura/AUH/AUH-Solutions/site-live-backup-v0.9.32/`):
   - H1 `Stop losing cash to missed billing and bad vendor bills.`
   - Subline `Done for you inside your own server.` Risk chips `Nothing leaves.` / `You hold the switch.` Proof `$1.5M+ caught across 13 NDA files.` Price $8K+ private builds for $500K+ revenue companies. CTAs `Apply to work with me` + `Get the Open Process`.
   - Home sections: hero with engraved coral planet, lion-sun and moon (Rust WebGL `light.wasm.gz`), Board 1 leak flow + profit bars, Board 2 machine architecture, Board 3 Day-90 decay loop + custody strip, 4-question FAQ, close with white copperplate laptop-by-window engraving (`pictures/start.webp`). Proof = interactive globe with 13 redacted client NDA files. Schedule = multi-step qualification → calendar `pick` or Not-Yet `small` → email + book download.
   - Ambi loves its look, its density, its hand-cut pill borders, fonts, planet/lion-sun, and its conversion psychology. His rule: **"We are just switching niches is all it is, bro."** Keep the foundation, swap copy and the diagrams' internal logic for the new ideal client.
2. **First SOUL pivot (LOA / manifestation era):**
   - Ambi locked H1 `Attract and receive your desired reality.` and mission verbatim `"I teach practical esoteric systems for you to attract and receive your desired reality."`
   - Free book renamed **Wish Mechanics → Desire Magnet** (non-breaking alias rule: `WishMechanics.pdf` byte-identical local copies kept so old links never break).
   - This era went through bad iterations Ambi hated:
     - V0.9.65/V0.9.85: Lucide flat icons in circles + tuning-fork clip art + vague 1-word labels (`Picked`, `Corrected`, `Signal Tuning`, `Words`). Ambi: looks like cheap icons and arrows, labels meaningless.
     - V0.9.90 (RIFT-525 + LIFT-252 swarms): zero-word astrolabe/Kepler circles, vesica piscis, Seed of Life SVG line art, 40-tick seal, poofy spacing, `$5,000/month` price block on Home body with 4 stiff nouns (`One practice`, `Exact wording`, etc.). 25 agents graded their own work 9.2/10 and 5/5 SHIP. Ambi's verdict: **"1993 Vector... worst thing I've ever seen... poofy."** Lesson: self-grading agent swarms and agent theatre do not produce taste. Never repeat that workflow.
     - V0.9.95 local rebuild: rebuilt from `site-live-backup-v0.9.32` original DOM/CSS, removed NDA chips and monthly income brackets, then V0.9.96 diagrams (`Your want is old. It has a name.`, `One being. One word. One rite. Ninety days.`, branching flowchart `Which being answers your desire?`) and `Stop wanting it alone. Receive it.` close. Ambi rejected most of that poetic copy as **"obvious AI writing... weird and complicated"** and rejected coaching-logistics mechanism framing (`I pick the one practice... tune it with you weekly`) as goofy meditation-coach talk rather than real mysticism.

## 3. The book: what Alfajiri originally was and what Desire Magnet is
- **Alfajiri (source corpus):** Ambi's ~1,700-page (53,645 lines) book/transcript on 25 ancient beings across 5 houses. Contains original scripts (Egyptian hieroglyphs, Tamil, Devanagari, Tibetan), transliterations, literal translations checked against source, citations (Pyramid Texts utterance numbers, Devī Māhātmya chapters, Vijñāna Bhairava verses, Agathiyar Gnanam, Seven-Line Prayer, Yoga Sutras, etc.) and concrete practices. Real, verifiable, public provenance — nobody in the high-ticket spirituality niche has original-language translations with source line numbers (see `research/competitors_offer.md`).
- **Desire Magnet (lead magnet book, already built and liked by Ambi):** condensed from 33 pages of structured excerpts (33-page layout, Ambi liked cover `Desire Magnet.`, night-sky format, `Ambessa Saul` header + lion-sun top-left, footer source/page `NN / 33`, content and Old Words page). **Do NOT rebuild its binaries unless Ambi asks** (council and later reviews kept it untouched).
  - Files on Ambi's Mac: `/Users/Mungura/AUH/AUH-Solutions/site-soul-v0.9.65/DesireMagnet.pdf` (33 pages, ~2.15 MB), `DesireMagnet.epub` (reflowable), `DesireMagnet.azw3` (Kindle KF8), mirrored in `site-soul-v0.9.95/` (PDF also in `built-site/` here) with byte-identical `WishMechanics.*` local aliases. LocalStorage unlock keys unchanged. Canonical mission line and `Desire Magnet` naming survive.

### All 25 real beings and the five original houses (from `book-data.json`)
| Being | Original house kicker | Chapter title | Say line | Source |
|---|---|---|---|---|
| Sekhmet | Power Over The Pull | Name the fire, then receive it | I have prevailed over mankind, and it was sweet to my heart | Pyramid Texts, Utterance 248 (Pyr. 262a-263a), pyramid of Unis, c. 2350 BCE |
| Kali Devi | Power Over The Pull | Let the dark part speak first | Take it in before it lands | Devī Māhātmya 7.6-8 (Durgā Saptaśatī, Gītā Press numbering) |
| Vajrayogini | Power Over The Pull | Point desire, do not kill it | All things are pure by nature | Vajravarahi Sadhana of Umapatideva §2 (Guhyasamayasadhanamala GSS11, ed. Elizabeth English 2002, p. 231) |
| Virupa | Power Over The Pull | When nothing changes, change seeing | nothing could be taken from him after that | Virupa, Vajra Lines of the Path with the Result, opening, tr. Cyrus Stearns, Taking the Result as the Path (Wisdom 2006), p. 13 · tr. Cyrus Stearns |
| Naropa | Power Over The Pull | Earn the sense, not just words | The scriptures are like the sea and they did not put my fire out | Tsongkhapa's Book of Three Inspirations (1400s), which Glenn Mullin translated |
| Tehuti | Word, Speech, Heart | Say it true before you say it | Heart thinks, tongue speaks, the thing comes to be | Pyramid Texts, Utterance 210 (Allen: Pepi II Spell 143), §126a-127b, TLA text MWBYL7VL5RG3JKE4T6OLNGRM3A, ed. Topmann after Sethe · tr. Doris Topmann (TLA, German) |
| Ma'at | Word, Speech, Heart | Be quiet until your heart is level | Great is Ma'at, and her effectiveness endures | Instruction of Ptahhotep, maxim 5, Papyrus Prisse 6.5, lines 88-89 (St Andrews corpus, Nederhof after Zába) · tr. Mark-Jan Nederhof |
| Sivavakkiyar | Word, Speech, Heart | Call the stone a stone | The stone does not become God by being planted | Sivavakkiyam 494 (Project Madurai pmuni0269) |
| Tilopa | Word, Speech, Heart | Do not alter what is already true | The mind you already have is the great seal | Tilopa, Ganges Mahamudra (phyag rgya chen po'i man ngag), stanza 1 (Lotsawa House) · tr. Ina Bieler, ed. Kay Candler (Lotsawa House, 2017, rev. 2023) |
| Padampa Sangye | Word, Speech, Heart | Keep only what you need | If you think on dying, there is nothing at all you need | Dingri Gyatsa, preface (Tibetan Wikipedia recension, ding ri brgyad cu pa) |
| Agastya | Desire And Attraction | Plant one aim and draw it up | One only is God, and it became the life of every living thing | Agathiyar Gnanam 1.1 (Project Madurai pmuni0859) |
| Sukhasiddhi | Desire And Attraction | The night your life ripens | Nothing was built in that one night | The Shangpa Foundation's entry on Sukhasiddhi, giving her Tibetan name |
| Padmasambhava | Desire And Attraction | Call yourself home, line by line | a lotus takes nothing from outside | The Seven-Line Prayer (tshig bdun gsol 'debs), from the Lama Sangdü terma of Guru Chökyi Wangchuk (1212-1270), Lotsawa House |
| Humkara | Desire And Attraction | One syllable carries the whole mind | He held the mind section of the eight | Jokyab Pema Trinlé Nyingpo, Praise to the Eight Vidyādharas of the Noble Land ('phags yul gyi rig 'dzin brgyad la bstod pa), line 3 (Lotsawa House) · tr. Samye Translations (Stefan Mang), 2025, from the English page: "Hūṃkāra, great vidyādhara of mind" |
| Mahavatar Babaji | Desire And Attraction | Prove a body can live differently | the deathless body is the body that stopped believing it was separate | Yogananda, Autobiography of a Yogi, ch. 33, a concrete example · tr. Paramahansa Yogananda (English original) |
| Machig Labdron | Cutting The Pattern | Cut what blocks your freedom | Tighten with tautness, loosen with slackness | Machik Labdron, Tightly focused and loosely relaxed (Lotsawa House quotation, cited in Patrul Rinpoche's Kunzang Lama'i Shelung) |
| Milarepa | Cutting The Pattern | Turn a ruined past into song | tame your own stream and there is no enemy | Milarepa, quoted in Patrul Rinpoche, kun bzang bla ma'i zhal lung (Words of My Perfect Teacher), Lotsawa House quotation page |
| Niguma | Cutting The Pattern | Do nothing and let mind rest | It is too near to be recognised, too deep to be grasped | Niguma, rang grol phyag rgya chen po (Naturally Free Mahamudra), opening homage, Tibetan root text |
| Heru the elder | Cutting The Pattern | See clearly after your eye is torn | Take the water in the Eye of Heru, and do not part yourself from it | the Pyramid Texts, the Contendings, chapter 17, the Shabaka Stone, the Edfu drama |
| Marpa | Cutting The Pattern | Do not throw your mind in the river | do not throw it in the river like a fool | the Nail of Taking Death as a Friend, is on disk in Tibetan from Lotsawa House with Sean Ross's English |
| Adiyogi Shiva | Receiving And Steadiness | Rest where breath stops on its own | Look beside him and around him: there is no great god that can be there | Vijñāna Bhairava Tantra 23 (Kashmir Series numbering) |
| Patanjali | Receiving And Steadiness | Still the turnings and sit as seer | Yoga is the stilling of the turnings of the mind-stuff | Yoga Sūtra I.2-4 (Sanskrit Documents edition, unaccented text) |
| Tirumular | Receiving And Steadiness | Love is the temple you carry | If the body perishes the life perishes | Tirumantiram 270, tantra 1 (Project Madurai pmuni0004) |
| Heru the younger | Receiving And Steadiness | Grow hidden strength in the marsh | The seed of the father who is gone is alive and sharp as a star | Pyramid Texts, Teti, spell 198 (Allen 2005, p. 82) · tr. James P. Allen |
| Sadhguru | Receiving And Steadiness | Know oneness like your own fingers | Adiyogi was the one who first put this seed into the human mind | Isha Foundation, "What is Yoga? The Original Meaning of Yoga" (Sadhguru) · tr. Sadhguru (English original) |

---

## 4. Mental models and copywriting logic (the reasoning behind the words)
### Hormozi (`$100M Offers` / acquisition.com)
- **Value Equation:** `Value = (Dream Outcome x Perceived Likelihood) / (Time Delay x Effort & Sacrifice)`.
  - Dream outcome = client receives what they want / breaks the loop (not "access" or "calls"). Perceived likelihood = real named sources, original scripts, 13M views of teachings, specific named deliverables, honest selectivity (a seller who will say no is believed when saying yes). Time delay = small concrete first step quickly in hand (no promised result dates). Effort & sacrifice = low confusion and clear daily rhythm, never making buyer feel they must master 25 systems.
- **Starving Crowd:** sell to people who already believe in spirit/mysticism and already spend on retreats, books, inner work — do not try to convince skeptics from zero. Buyer who can pay $5K/mo is a narrow tail (professionals/creators/founders earning real income, 2–10+ years into practice, read everything, still stuck on one specific desire and wanting a living teacher). Roughly 90% of comments/emails are cash-poor seekers: route them cleanly to the free book, speak to the tail.
- **Sell the vehicle (named system + physical-grade artifacts), never hours or logistics:** cheap coaching pages list weekly calls, M–F chat and session counts; strong mystical pages sell named initiations/vehicles. Conversely pure call-count framing devalues $5K/mo. Deliverables must be *named things* (see `The Map`, `The Practice`, etc. below).
- **Sell the vacation, not the flight:** `"I pick the one practice and tune it with you weekly"` tells the flight (a recurring process on your calendar) instead of the outcome and artifact. Ambi killed it.
- **Risk reversal without lies:** never guarantee result dates. Honest guarantees must be about what the seller controls (process, attention, fit check) — subject to Ambi's approval below.
- **No fake scarcity / no seat counts on Home:** capacity limits are real operational rules told on the call, never `Four seats` banner lines.

### Isha mental models (from `research/isha_deliverable.md` and verified Isha docs)
1. **Sell transmission / container, not information.** Public course wraps one initiatory practice with exact dose and count (e.g., Shambhavi 21 min, 40-day mandala, 5 missed days resets).
2. **Veiling principle (critical):** public side is *over-specific* on names, counts, durations and rules; only the interior of the practice/personal prescription is withheld. Vague mystery = fake. Named precision + guarded interior = expensive.
3. **Public texts are NOT secret:** the sources are public and citeable (proof of substance). What is private is the personal reading, which being/principle fits this person, the custom practice prescription and personal corrections.
4. **Lifelong mandala:** a 40-day counted practice structure builds identity and continuity beyond the sale.
5. **Isha's gap:** at every price Isha refuses personal 1-to-1 with the master (`"one-on-one meetings with Sadhguru are not part of the program"`). Ambi's original opportunity was personal teaching/correction from a living teacher — without deity worship or claiming Isha lineage transmission. **Never sell or claim to transmit Isha kriyas like Shambhavi.**

### Copywriting models and how to apply them (not jargon on the page)
- **Rule of One:** one reader, one desire, one main action (`Apply with me`), one free gift path.
- **Unique Mechanism:** why past attempts failed (scattered across ten techniques / unfelt imprint running loops / reading without transmission and correction) and what specific mechanism this offer uses.
- **Damaging Admission (confession first, in Ambi's real voice):** e.g. Ambi's true story on `/proof` — built Library of Tehuti on a voice that was not his, demonetized, `"I was uninspired and I got lazy. No excuses."` Confession earns trust before the point.
- **Language Mirror:** use words the audience actually uses — `manifest` (313 hits), `power` (270), `awaken` (207), `receive` (192), `wish` (148). Avoid `signal` (5 hits) and vague corporate words.
- **Jay Yang 5 Cs / 6 Ps (logic skeleton only, never labels on site):** Clarity before cleverness, Customer's words, Promise clear, Proof specific.
- **6-year-old clarity vs goofy simplification (Ambi's exact distinction):** explain high concepts in plain everyday words a child can follow, **without** turning mysticism into cheesy life-hack steps (`Here's what you're gonna do: sit down and meditate, and I'm gonna call you once a month`). Deep substance, plain words, parts guarded.

### Ambi's HARD copy and visual laws (violating any of these angered him)
1. **Zero subtext anywhere.** Never put a smaller caption/sublabel under a label, title, number or node (`In real life` under `Desire received`, `Lifetime views` under `United States`, `I tell you if I cannot help` under `Honest yes or no`, extra paragraph under a board H2). Put text *beside* a number or label on one row, or leave just ONE line of text. Box labels = ONE short phrase (2–4 words) on ONE line.
2. **No walls of text / no paragraphs under diagrams or closes.** Short headlines that roll off the tongue naturally. Avoid three-part poetic period fragments (`Old words. One living teacher. Your desire received.`) — he flags those instantly as AI writing.
3. **Price rules:** NEVER a bold price block on Home body or big visual price numbers. At most price inside FAQ answer (range vs exact still an open decision below) and/or inside Apply Step 2 qualification question if Ambi confirms.
4. **No seat-count lines, no `AUH Solutions` brand, no NDA words anywhere, no `Tell me what you want` line, no door/key/gate/unlock metaphors, no `reality bending`, no medical/mental-health cure claims, no promised sums or guaranteed dates, no fake testimonials, no subscriber counts on Home, no `%` strings or invented per-country view numbers on Proof, no em dashes (`—`) or en dashes (`–`) or semicolons in visible copy or `aria-label`s.**

---

## 5. The latest High-room $5K private retainer blueprint (built with Ambi in live refinement thread)
Built with DeepSeek V4.1 Flash on High Thinking through 4+ live refinement rounds with Ambi. Latest consolidated structure before the karmic-imprint exploration below:

- **Offer name:** `Private Mentorship with Ambessa Saul` (method: `The One Practice` in the pre-imprint version).
- **Terms:** `$5,000/month`, 3-month minimum (`$15,000`), billed monthly in advance. After Day 90 rolls month to month, cancel before next billing date. Optional `$15,000` pay-in-full upfront (no discount gimmick). No tiers, no group calls (Ambi steered away from group/court model in round 4).
- **Real capacity and hours:** realistic load is **~2.5 hours per client per week** (60-min weekly call + ~20 min prep/recap + WhatsApp replies in fixed windows — 1.5 hrs/wk was fake math). Hard cap **6 private clients**, max 2 new starts/month (never print seat cap on Home). At 3 clients = $15K/mo on ~7.5 hrs/wk; 6 clients = $30K/mo on ~15 hrs/wk.
- **90-day spine:** 3 phases in plain words — Month 1 `Clear the block`, Month 2 `Aim and do`, Month 3 `Receive and hold` (from Manifest & Misbehave's proven 90-day VIP structure), plus Isha's 40-day mandala engine (`40 + 40 + 10` calendar days). Mandala rules: miss 1 day → empty cell, continue, never double dose; miss 2–4 days → drop dose to 5 min/day for a week; miss 5 days → fresh 40-cell count resets **but billing 90-day clock never resets**.
- **Five deliverables (5 plain 2-word names, zero subtext):**
  1. `The Map` — written 3-page 90-day personal plan (desire, block pattern, schedule, what to stop, 3 stages).
  2. `The Practice` — personal daily practice card (plain words to say, posture, breath rhythm, dose in minutes, when to do it).
  3. `The Mandala` — two 40-cell printable/wallpaper cards ticked by hand daily.
  4. `The Correction` — weekly 60-min private call + M–F WhatsApp voice/text inside two fixed reply windows (no weekend replies) + one real-world action per week so it never becomes spiritual bypassing.
  5. `The Record` — simple weekly real-events log reviewed at Days 30/40/80/90.
- **Risk/safety guardrails:** safety screen on onboarding (anyone with active psychosis/mania or current psychiatric crisis referred to licensed clinician — VoC has real kundalini psychosis stories; never prescribe forceful breath retention from a PDF). Real 7-day fit check and $1,000 deposit for 30-day starters were *proposed by the room, not yet confirmed by Ambi* (see Open Decisions).
- **Recommended High-room copy strings (proposed before karmic-imprint pivot):**
  - Hero subline: `I work privately with people ready to receive what they want.`
  - Board 1 H2: `Knowing a lot is not the same as having it.`
  - Board 2 H2: `Everything I give you is built around one desire.` (pairs naturally with the 5 names `The Map` · `The Practice` · `The Mandala` · `The Correction` · `The Record`).
  - Board 3 H2: `Three months of one practice, corrected every week.`
  - Close H2: `Apply and tell me the one thing you want.` (NOTE: check `Tell me what you want` ban nuance — earlier ban was the exact CTA `Tell me what you want.` on Home, confirm with Ambi whether this phrasing is allowed.)
  - Daily video plug: `I help you get clear on the one thing you want and actually receive it.`
  - FAQ price answer (only Home price spot, exact $5K version — Ambi also earlier asked for range $5K–$10K, see Open Decisions): `"It is $5,000 a month, with a three-month minimum, billed monthly in advance. After three months it continues month to month and you can cancel before the next billing date. Never borrow to start. If the money is not ready, take Desire Magnet free and run one practice from it every day."`
  - Apply Step 2: Q1 `Will you practice every day?` (`Yes, every day` / `Not yet` or `No`). Q2 `Can you pay $5,000 a month for three months, without borrowing?` → `Yes, I can start now` / `Yes, I can start within 30 days` (top two → calendar `pick`) and `No, I would have to borrow` / `No, not right now` (bottom two → Not-Yet free book). Routing in code still uses indices: costIdx 0 and readiness idx 0/1 → calendar.

## 6. The karmic-imprint pivot (NEWEST direction explored by Ambi in the High room — NOT YET LOCKED)
In the newest turns Ambi explored moving away from LOA manifestation toward **dissolving karmic imprints** and **joy that needs no reason**, mined directly from his own LOT scripts on disk (`#0330S+`, `#0341S+`, `#0329S+`, `#0278$`):
- **Core idea from his script:** a karmic imprint (`vasana` / `samskara` / `sankhara`) is like a magnet; daily experiences are iron filings that arrange around its shape until the charge drops. Sadhguru's safe frame for Westerners: `"Karma means your doing, not fate"` — imprints are stored impressions running loops, NOT a curse from past lives. Deep vocabulary layer (samskara, vasana, sankhara, spanda, anava mala) underneath plain word `imprints` for 6-year-olds.
- **5 Hooks diagnostic (from script `#0330S+`):** (1) Unfelt emotional charge (`Unfelt grief`), (2) Unfinished relational business (`Unsaid words`), (3) Suppressed desire (`Coiled desire`), (4) Fear held in posture (`Postural fear` in jaw/chest/belly), (5) Identity role (`Stuck role`, e.g. "the wounded one", "the one who always prepares").
- **3 Legs of Dissolution:** (1) Direct awareness of raw body sensation (`Direct awareness`), (2) Non-participation in the reactive arc — one real-life loop per week not fed with action (`Non-participation`), (3) Contact with what is underneath — awareness itself (`Pure recognition` / rest as the one who notices). Practice dose proposed: `The Imprint Sit` 25 min/day (5 settle + 15 raw sensation awareness + 5 resting as awareness), built from Vipassana body-sensation awareness + Vijnana Bhairava breath-pause + Advaita/Trika recognition (NOT Shambhavi).
- **Candidate lines from room (Ambi has not confirmed which one wins):**
  - Core/`I help` line: `I help people dissolve karmic imprints to find joy that needs no reason.` (upgraded from Ambi's draft `I help people dissolve karmic imprints to live a joyful life.`)
  - Structure B spoken rhythm: `knowing & learning never dissolved an imprint. sit with the material & watch the pull drop.` / `your life keeps repeating for a reason. find the imprint & stop feeding it.`
  - X bio (111 chars): `I help people dissolve karmic imprints & find joy that needs no reason. Practical mysticism, taught one to one.`
  - Optional H1 alternatives if unlocked: `Stop your life from repeating.` · `Dissolve what keeps pulling you back.` · `Live with joy for no reason.` · keep locked `Attract and receive your desired reality.`
  - Visuals matching imprints: `The Magnet and the Filings` (etched plate with coral magnet stone + white iron filings arranged in tight loop vs loosened filings in clean lines), `The 5 Hooks Body Map` (etched human silhouette with 5 coral points at throat, jaw, chest, solar plexus, posture — also great X carousel), `The Three Legs` (cross-section vessel diagram with 3 short labels).
- **Funnel on X (LOT money = $0, AdSense = $0):** daily X posts (12 tweets + 50 replies + raw board video mirrored to YouTube) + free recorded audio sit / Isha-style live X Spaces sit to prove real human voice + one email list. Scalable ladder after 3+ private clients show real proof: recorded 40-day Imprint audio program ($300–$800, one-time recording effort) sold via email/X, with deeper text courses later left open. Room suggested free 12-min recorded audio sit + 1-page 5 Hooks Map as front door — Ambi has NOT confirmed replacing Desire Magnet as the Home free lead magnet.

---

## 7. Current local build state and exact technical/form facts
### Folders on Ambi's machine (`/Users/Mungura/AUH/AUH-Solutions/`)
- `site-live-backup-v0.9.32/` — untouched mirror of live B2B original (start here for pure original layout/CSS/borders/hero).
- `site-soul-v0.9.65/` — V0.9.90 RIFT/LIFT build (committed to `AmbessaTrades/auh-solutions` `main` at commit `dcab1677`). Has the verified 33-page book PDF/EPUB/AZW3 and canonical `WishMechanics.*` local aliases. Do not overwrite books from an older build.
- **`site-soul-v0.9.95/` — CURRENT latest local pre-launch build (uncommitted on git, served live locally at `http://127.0.0.1:8945/` via `serve_soul_8945.py`).** Snapshot of its static site files is included in `built-site/` in this folder (minus EPUB/AZW3 and local WishMechanics binary aliases).

### What is already changed and verified in `site-soul-v0.9.95` (`built-site/`)
- Original B2B hero CSS/DOM, planet + lion-sun WASM (`light/light.wasm.gz` byte-identical to original), hand-cut `look/pill-*.svg` borders. Hero chips removed, `13 million views` on desktop only (mobile removed, hero subline `Old words. One living teacher. Your desire received.` is stale pre-karmic-imprint copy and needs replacing once copy locks).
- Proof page (`proof.html` / `proof.css` / `proof.js`): original interactive globe with 10 countries and zero `%` strings and zero `NDA`. Stacked subtext removed: dock shows one clean line `1 / 10 · United States`, popup `Lifetime views` lines and tag badges removed, gallery cards flattened to `01` + country on one row, bar, one short line.
- Apply page (`schedule.html` + `meet.js` + `meet.css`):
  - Monthly income bracket question (`What do you make a month?` / `$3K`–`$25K+` corporate-style bins) is REMOVED from visible DOM (hidden `<input type="hidden" name="revenue" value="">` retained; `meet.js` `resolveMoney()` patched to return ok:true so Step 2 never gates on income; city-summary hack fixed; blank income rows stripped from Web3Forms submission rows).
  - Readiness price label `$5,000...` removed from Step 2 group label. Currently Step 2 has H1 `Practice and readiness`, `Will you practice every day?` (`Yes, every day` / `Not yet`) and `How would you pay for this?` (`Money is ready now` / `Within 30 days` / `Only if I borrow` / `Not right now`). Needs final locked Step 2 strings once Ambi picks from Open Decisions.
  - Step 1 `I read every application myself, word by word.` removed; location placeholder is `Type your city or country`; default dropdown sorted alphabetically by city (`meet.js` `HUBS` `.sort()` patch) so no Kenya/Nigeria bias (`Tor` → Toronto first).
  - Current routing logic (verified across 4 Playwright flows A/B/C/D): `qualify(r, c, d) => (d <= 1 && c === 0)` → route `pick` (calendar); else `small` (Not-Yet). Income never blocks. `meet.wasm.gz`, `light/light.wasm.gz`, `light/light.js` must NEVER be touched.
  - Web3Forms key and endpoint live inside local `schedule.html` `#meet-cfg` (`lead_access_key` and `lead_endpoint`). Intentionally NOT printed in this public master doc. Do not commit `data-cf-beacon` hardcoded Cloudflare analytics scripts (secret scanner rejects them; Cloudflare Pages auto-injects at edge).

### Exact email / free-book delivery mechanics (verified in `meet.js`)
- Non-qualifiers fill Steps 1, 2, 3 (desire, work, city, practice, readiness, patterns, real moment) BEFORE routing to `small` at Step 3 submit.
- On `small` Not-Yet screen: `#leakmap-form` asks `Email` (`name="lm_email"`, placeholder `[email-redacted]`) with button `Get Desire Magnet`. Submit posts to Web3Forms (`subject: "[Desire Magnet] email"`) to **Ambi's inbox** including email + all their Step 1–3 answers, then immediately auto-downloads `DesireMagnet.pdf` on the visitor's device and reveals `Download PDF` + format links. Web3Forms does NOT email the PDF attachment to the visitor — copy must say `Your download is ready below.` and never claim `"We emailed it to you"`.
- Qualified visitors on `pick` pick a time slot first, then enter `Your name`, `Email`, `WhatsApp number` to confirm booking. Calendar duration/labels currently describe 45-minute call (High-room plan proposes 30-minute `Private Fit Call` — change only when Ambi confirms and update `meet-cfg` `duration_min` + `ics_summary` + copy strings together, test all flows after).

---

## 8. Build and test gotchas (hard-won, do not repeat)
- **Never run old generators:** `/private/var/folders/.../soul65/build_site.py` and `site_parts.py` are pre-V0.9.90 generators that would overwrite modern pages. Cleanest base for pure niche switch is `site-live-backup-v0.9.32/` plus careful ports of tested `meet.js` fixes and book/Proof files.
- **SVG responsive display:** NEVER put inline `style="display:block"` on SVGs — it overrides stylesheet `.s-mob{display:none}` and stacks desktop + mobile diagrams on the same page. Put display rules in CSS classes.
- **CSS brace balance:** an unclosed `@media` brace swallows every rule after it and silently disables overrides. After editing inline `<style>`, verify computed styles in Playwright.
- **Fonts:** brand fonts are ONLY `Young Serif` (headings/names/labels) and `Literata` (upright body/UI), loaded from `look/young-serif.woff2` and `look/literata.woff2` plus subset unicode-range faces in `look.css` (`literata-names.woff2`, `literata-marks.woff2`, `young-serif-names.woff2`). Do NOT introduce new fonts, italics or sans badges. `index.html` does not load `look.css` (inline `@font-face` only). Egyptian hieroglyphs / Tamil / Tibetan scripts have NO webfont on site — render scripts as engraved image/path or transliteration, never raw `<text>` that turns into tofu boxes on Windows.
- **Line limit & pre-commit hooks in `auh-solutions`:** repo `tools/check --hook` checks ≤400 lines per HTML/CSS/JS file, `node --check` on JS, secret scanning (rejects hardcoded `data-cf-beacon` tokens and hardcoded 16+ char token JSON), and flags untracked leftovers in committed owner roots. Commit owned files only (`git add FILES && git commit -m "..." -- FILES`), never `git add -A` or `--no-verify`.
- **Playwright test hygiene on M1 Air:** use `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`, `wait_until="domcontentloaded"`, `device_scale_factor=1`, abort `*.wasm*` for fast flow tests (or test Proof separately with real WASM), mock `https://api.web3forms.com/**` to HTTP 200 so Ambi gets zero test spam, mock `/api/lead` to 200 JSON so no 404 console noise. Verify `node --check` on JS after regex patches (non-greedy regex on arrow functions with inner `return {{...}}` once broke syntax).

---

## 9. OPEN DECISIONS for Ambi (confirm these with him before writing final copy or deploying)
1. **Positioning / mission:** does brand center on LOA `"attract and receive your desired reality"` or shift core to `"dissolve karmic imprints"` + `"joy that needs no reason"`? If shifted, what replaces the locked mission verbatim line and where does old mission live?
2. **Hero H1:** keep locked `Attract and receive your desired reality.` or switch (e.g. `Stop your life from repeating.`)?
3. **Home free front door:** keep **Desire Magnet** 33-page book as primary free gift (recommended default until Ambi confirms change), or add/replace with 12-minute recorded audio sit + 1-page 5 Hooks Map PDF (can offer both)?
4. **Price visibility & number:** High-room latest says FAQ-only `$5,000 a month` exact; Ambi earlier asked for `$5,000 to $10,000` range in FAQ. Step 2 Q2 prints `$5,000` exact in question on Apply — confirm final price text for FAQ and Apply Q2 together.
5. **Risk terms (proposed, unconfirmed by Ambi):** (a) 7-day full Month-1 refund fit check yes/no? (b) $1,000 non-refundable deposit (credited to Month 1) required from "within 30 days" starters to hold a start date yes/no? (c) 30-minute Private Fit Call vs existing 45-minute call?
6. **Final board node labels & Close H2:** Board 2 has the clean 5 deliverable names (`The Map`, `The Practice`, `The Mandala`, `The Correction`, `The Record`). Board 1 and Board 3 node labels must be chosen once H1/mission positioning (LOA vs karmic imprints) is locked. Close H2 winner from room was `Apply and tell me the one thing you want.` — confirm against exact `Tell me what you want` ban.

## 10. Ready-to-paste handoff message (short version for any new model)
> You are taking over Ambessa Saul's SOUL mentorship website pre-launch build. Do not deploy anything live (`ambessasaul.pages.dev` is still the old B2B site). First read `handoffs/soul-mentorship-2027-01-02/MASTER_HANDOFF.md` and the files in `handoffs/soul-mentorship-2027-01-02/research/` in GitHub repo `AmbessaTrades/ambessa-context`. Open `built-site/` locally (`python3 -m http.server 8080` inside it) to see the current pre-launch HTML build. Work on local copies only and never touch Rust WASM (`light/`, `meet.wasm.gz`, `light/light.js`) or Apply routing indices (`costIdx === 0 && readyIdx in {0,1}` → calendar, else Not-Yet free book). Zero subtext, zero walls of text, zero price block on Home body, Young Serif + Literata only, original planet/lion-sun and Proof globe preserved. Before rewriting final copy, get Ambi's explicit answers to the Open Decisions in Section 9 of the master doc.


## 11. Complete Research Library Index

Every file below is inside this folder. Links are clickable directly in this GitHub view. All personal email addresses and API keys are stripped.


### A. Comment & Email Mining (Voice of Customer)

- [voc-comments-out-1.json](./research/mining/voc-comments-out-1.json) — Curated verified verbatim YouTube comment quotes and theme buckets, shard 1 of 4 (from 7,360 comments on LOT top-40 videos). Every quote substring-verified; zero personal emails inside.
- [voc-comments-out-2.json](./research/mining/voc-comments-out-2.json) — Curated verified verbatim YouTube comment quotes and theme buckets, shard 2 of 4 (from 7,360 comments on LOT top-40 videos). Every quote substring-verified; zero personal emails inside.
- [voc-comments-out-3.json](./research/mining/voc-comments-out-3.json) — Curated verified verbatim YouTube comment quotes and theme buckets, shard 3 of 4 (from 7,360 comments on LOT top-40 videos). Every quote substring-verified; zero personal emails inside.
- [voc-comments-out-4.json](./research/mining/voc-comments-out-4.json) — Curated verified verbatim YouTube comment quotes and theme buckets, shard 4 of 4 (from 7,360 comments on LOT top-40 videos). Every quote substring-verified; zero personal emails inside.
- [voc-email-out-1.json](./research/mining/voc-email-out-1.json) — Curated verified verbatim seeker quotes from Gmail 00-DEALS threads, shard 1 of 4 (from 571 unique conversations, 27 seeker-help threads and 4 paid-intent threads separated from vendor noise). Zero email addresses inside.
- [voc-email-out-2.json](./research/mining/voc-email-out-2.json) — Curated verified verbatim seeker quotes from Gmail 00-DEALS threads, shard 2 of 4 (from 571 unique conversations, 27 seeker-help threads and 4 paid-intent threads separated from vendor noise). Zero email addresses inside.
- [voc-email-out-3.json](./research/mining/voc-email-out-3.json) — Curated verified verbatim seeker quotes from Gmail 00-DEALS threads, shard 3 of 4 (from 571 unique conversations, 27 seeker-help threads and 4 paid-intent threads separated from vendor noise). Zero email addresses inside.
- [voc-email-out-4.json](./research/mining/voc-email-out-4.json) — Curated verified verbatim seeker quotes from Gmail 00-DEALS threads, shard 4 of 4 (from 571 unique conversations, 27 seeker-help threads and 4 paid-intent threads separated from vendor noise). Zero email addresses inside.
- [VOC-SYNTHESIS.md](./research/mining/VOC-SYNTHESIS.md) — Master buyer synthesis: exact bucket counts across 571 emails + 7,360 comments, ranked desires (money flow, power/awakening, retention, love, quiet mind), ranked stalls (tried everything for 5+ years, no map, doing it alone, fear of kundalini danger, AI-voice distrust) and Earning Seeker profile.
- [voc_and_copy.md](./research/mining/voc_and_copy.md) — Deep VoC second pass: 92 verified verbatim quotes grouped by want/teacher-desire/pain/fear of magic going wrong/AI distrust, frequency counts of audience words vs brand words, Earning Seeker inner dialogue and copy drafts.

### B. YouTube Channel, Packaging & Funnel Research

- [YouTube packaging of high-ticket mysticism and LOA sellers.md](./research/youtube-and-funnel/YouTube packaging of high-ticket mysticism and LOA sellers.md) — Research on how high-ticket mysticism and Law of Attraction YouTube sellers package titles, thumbnails, video formats and funnels.
- [Fusion Ha - Funnel, Distribution and Missing-Asset Audit.md](./research/youtube-and-funnel/Fusion Ha - Funnel, Distribution and Missing-Asset Audit.md) — Funnel and distribution audit mapping what content assets exist vs what is missing to feed the SOUL offer.
- [Fusion Ha engine teardown and rebuild.md](./research/youtube-and-funnel/Fusion Ha engine teardown and rebuild.md) — Engine and offer teardown from earlier SOUL audit (mental models, hooks, positioning gaps).

### C. Spiritual Positioning — Isha Foundation & Org Models

- [Isha Foundation programs and framing.md](./research/isha/Isha Foundation programs and framing.md) — Comprehensive Isha positioning and program architecture report (verified quotes, framing of karma/joy/transmission, funnel gates).
- [Ambi framework from Isha.md](./research/isha/Ambi framework from Isha.md) — Ambi framework distilled from Isha study (mechanisms of spiritual transmission, sequencing, gates).
- [F1_core_frames_quotes.md](./research/isha/F1_core_frames_quotes.md) — Primary research shard on Isha F1 core frames quotes (verbatim quotes, prices, prerequisites, ladder logic).
- [F2_sales_copy_patterns.md](./research/isha/F2_sales_copy_patterns.md) — Primary research shard on Isha F2 sales copy patterns (verbatim quotes, prices, prerequisites, ladder logic).
- [F3_reframe_moves.md](./research/isha/F3_reframe_moves.md) — Primary research shard on Isha F3 reframe moves (verbatim quotes, prices, prerequisites, ladder logic).
- [F4_audience_journey.md](./research/isha/F4_audience_journey.md) — Primary research shard on Isha F4 audience journey (verbatim quotes, prices, prerequisites, ladder logic).
- [F5_critics_credibility.md](./research/isha/F5_critics_credibility.md) — Primary research shard on Isha F5 critics credibility (verbatim quotes, prices, prerequisites, ladder logic).
- [P1_timeline_ladder.md](./research/isha/P1_timeline_ladder.md) — Primary research shard on Isha P1 timeline ladder (verbatim quotes, prices, prerequisites, ladder logic).
- [P2_residential_intensives.md](./research/isha/P2_residential_intensives.md) — Primary research shard on Isha P2 residential intensives (verbatim quotes, prices, prerequisites, ladder logic).
- [P3_pricing_money_map.md](./research/isha/P3_pricing_money_map.md) — Primary research shard on Isha P3 pricing money map (verbatim quotes, prices, prerequisites, ladder logic).
- [P4_one_on_one_remote.md](./research/isha/P4_one_on_one_remote.md) — Primary research shard on Isha P4 one on one remote (verbatim quotes, prices, prerequisites, ladder logic).
- [P5_empire_schools_martial.md](./research/isha/P5_empire_schools_martial.md) — Primary research shard on Isha P5 empire schools martial (verbatim quotes, prices, prerequisites, ladder logic).
- [X1_ambi_transfer_map.md](./research/isha/X1_ambi_transfer_map.md) — Primary research shard on Isha X1 ambi transfer map (verbatim quotes, prices, prerequisites, ladder logic).
- [isha_deliverable.md](./research/isha_deliverable.md) — Deep Isha synthesis on transmission vs information, 5 veiling patterns, 25-beings mapping and The One Current deliverable architecture.

### D. High-Ticket LOA & Spirituality Seller Positioning

- [High-Ticket Spirituality and LOA Packaging - Who Sells and How They Package v2.md](./research/youtube-and-funnel/High-Ticket Spirituality and LOA Packaging - Who Sells and How They Package v2.md) — Deep positioning study of high-ticket LOA/mysticism sellers (Regan Hillyer, Nero Knowledge, Joe Dispenza, Proctor Gallagher, mastermind packaging, price points and mechanisms).
- [competitors_offer.md](./research/competitors_offer.md) — Live 12-site competitor teardown (real H1s, sublines, price visibility, named deliverables, visual motifs) plus Hormozi Value Equation mapping and named-artifact copy sets.

### E. Copywriting Models, Ambi Voice & Book Data

- [VOICE-AND-NAMES.md](./research/copy-and-models/VOICE-AND-NAMES.md) — 40 verbatim passages mined from Ambi's real dictation and scripts — how he actually talks (short, direct, magic told as real).
- [NO-SUBTEXT-LAW.md](./research/copy-and-models/NO-SUBTEXT-LAW.md) — Ambi's zero-subtext law specification and examples of forbidden stacked captions.
- [SHARED-BRIEF.md](./research/copy-and-models/SHARED-BRIEF.md) — Shared pre-RIFT brief with mental models ($100M Leads, Jay Yang 5Cs/6Ps, Rule of One, Unique Mechanism, Damaging Admission, Language Mirror) and framing constraints.
- [HOME-COPY.md](./research/copy-and-models/HOME-COPY.md) — Earlier Home copy lane draft (historical context of tested wording directions).
- [PROOF-APPLY-COPY.md](./research/copy-and-models/PROOF-APPLY-COPY.md) — Proof and Apply copy lane specifications including original buyer qualification logic and routing decisions.
- [PROCESS-COPY.md](./research/copy-and-models/PROCESS-COPY.md) — Process page copy lane (lead-magnet framing and delivery language).
- [SOUL-COPY-FINAL.json](./research/copy-and-models/SOUL-COPY-FINAL.json) — Muse Ember curated SOUL copy JSON from the pre-LIFT copy lock (includes earlier locked lines).

### F. Pivot & Version History (Lessons and Anti-Examples)

- [V0.9.45 - SOUL AUH - Fusion RA.md](./research/pivot-history/V0.9.45 - SOUL AUH - Fusion RA.md) — Fusion RA.
- [V0.9.45 - SOUL AUH - The Pivot Spec.md](./research/pivot-history/V0.9.45 - SOUL AUH - The Pivot Spec.md) — The Pivot Spec.
- [V0.9.50 - SOUL AUH - Website Transformation Handoff.md](./research/pivot-history/V0.9.50 - SOUL AUH - Website Transformation Handoff.md) — Website Transformation Handoff.
- [V0.9.55 - SOUL AUH - Deep Mining and Remap.md](./research/pivot-history/V0.9.55 - SOUL AUH - Deep Mining and Remap.md) — Deep Mining and Remap.
- [V0.9.60 - SOUL AUH - 100x Reset.md](./research/pivot-history/V0.9.60 - SOUL AUH - 100x Reset.md) — 100x Reset.
- [V0.9.65 - SOUL AUH - Conversion Spine and Copy Lock.md](./research/pivot-history/V0.9.65 - SOUL AUH - Conversion Spine and Copy Lock.md) — Conversion Spine and Copy Lock.
- [V0.9.70 - SOUL AUH - Wish Mechanics 33p Lead Magnet.md](./research/pivot-history/V0.9.70 - SOUL AUH - Wish Mechanics 33p Lead Magnet.md) — Wish Mechanics 33p Lead Magnet.
- [V0.9.75 - SOUL AUH - Desire Magnet Rename and VoC Buyer Profile Lock.md](./research/pivot-history/V0.9.75 - SOUL AUH - Desire Magnet Rename and VoC Buyer Profile Lock.md) — Desire Magnet Rename and VoC Buyer Profile Lock.
- [V0.9.80 - SOUL AUH - Desire Magnet Lean Book and EPUB Kindle Editions.md](./research/pivot-history/V0.9.80 - SOUL AUH - Desire Magnet Lean Book and EPUB Kindle Editions.md) — Desire Magnet Lean Book and EPUB Kindle Editions.
- [V0.9.85 - SOUL AUH - Starplate Zero-Subtext Site and Verified Conversion Flows.md](./research/pivot-history/V0.9.85 - SOUL AUH - Starplate Zero-Subtext Site and Verified Conversion Flows.md) — Starplate Zero-Subtext Site and Verified Conversion Flows. REJECTED BY AMBI — historical anti-example (swarm geometry, price block on Home, poetic framing).
- [V0.9.90 - SOUL AUH - RIFT P3 and LIFT Sacred Harmony Ascension.md](./research/pivot-history/V0.9.90 - SOUL AUH - RIFT P3 and LIFT Sacred Harmony Ascension.md) — RIFT P3 and LIFT Sacred Harmony Ascension. REJECTED BY AMBI — historical anti-example (swarm geometry, price block on Home, poetic framing).
- [DESIRE-MAGNET-ALIAS-MAP.md](./research/pivot-history/DESIRE-MAGNET-ALIAS-MAP.md) — Non-breaking rename map from Wish Mechanics to Desire Magnet (files, links, localStorage keys preserved).

### G. MAAT Documents

- [00-MAAT-2040-171M-LEDGER.md](./research/maat/00-MAAT-2040-171M-LEDGER.md) — MAAT document from Ambi's local vault/model archive (`/Users/Mungura/AUH/AUH-Vault/AUH/00-MAAT-2040-171M-LEDGER.md`). Numbers and model logic preserved as-is (credentials redacted only).
- [00-MAAT-2040-FUNNEL-MAP.excalidraw.md](./research/maat/00-MAAT-2040-FUNNEL-MAP.excalidraw.md) — MAAT document from Ambi's local vault/model archive (`/Users/Mungura/AUH/AUH-Vault/AUH/00-MAAT-2040-FUNNEL-MAP.excalidraw.md`). Numbers and model logic preserved as-is (credentials redacted only).
- [alfajiri-maat.json](./research/maat/alfajiri-maat.json) — MAAT document from Ambi's local vault/model archive (`/Users/Mungura/AUH/Loop/loop/profiles/lot/brain-seed/research/alfajiri-maat.json`). Numbers and model logic preserved as-is (credentials redacted only).
- [maat.json](./research/maat/maat.json) — MAAT document from Ambi's local vault/model archive (`/Users/Mungura/AUH/Loop/loop/research/alfajiri/cards/maat.json`). Numbers and model logic preserved as-is (credentials redacted only).
- [maat.json](./research/maat/1-maat.json) — MAAT document from Ambi's local vault/model archive (`/Users/Mungura/AUH/Loop/loop/research/alfajiri/raw/maat.json`). Numbers and model logic preserved as-is (credentials redacted only).
- [maat.md](./research/maat/maat.md) — MAAT document from Ambi's local vault/model archive (`/Users/Mungura/AUH/Loop/loop/research/alfajiri/units/maat.md`). Numbers and model logic preserved as-is (credentials redacted only).
- [alf_ma-at--1.json](./research/maat/alf_ma-at--1.json) — MAAT document from Ambi's local vault/model archive (`/Users/Mungura/AUH/Loop/loop/research/understanding/meaning/alf_ma-at--1.json`). Numbers and model logic preserved as-is (credentials redacted only).
- [alf_ma-at--2.json](./research/maat/alf_ma-at--2.json) — MAAT document from Ambi's local vault/model archive (`/Users/Mungura/AUH/Loop/loop/research/understanding/meaning/alf_ma-at--2.json`). Numbers and model logic preserved as-is (credentials redacted only).
- [02-maat.md](./research/maat/02-maat.md) — MAAT document from Ambi's local vault/model archive (`/Users/Mungura/AUH/Vault/book/chapters/02-kemet/02-maat.md`). Numbers and model logic preserved as-is (credentials redacted only).
- [ani_plate30_hall_maati_budge.txt](./research/maat/ani_plate30_hall_maati_budge.txt) — MAAT document from Ambi's local vault/model archive (`/Users/Mungura/AUH/Vault/book/sources/web/ani_plate30_hall_maati_budge.txt`). Numbers and model logic preserved as-is (credentials redacted only).
- [maat_125_negative_confession_sacredtexts.txt](./research/maat/maat_125_negative_confession_sacredtexts.txt) — MAAT document from Ambi's local vault/model archive (`/Users/Mungura/AUH/Vault/book/sources/web/maat_125_negative_confession_sacredtexts.txt`). Numbers and model logic preserved as-is (credentials redacted only).
- [ch17-02-maat.json](./research/maat/ch17-02-maat.json) — MAAT document from Ambi's local vault/model archive (`/Users/Mungura/Documents/Codex/2026-10-07/realtime-voice-chat/work/alfajiri-private/ch17-02-maat.json`). Numbers and model logic preserved as-is (credentials redacted only).
- [1bdb0c5d0f82acfef5751ae238df80043cfda3ca9907565e2945bb6b4ccb81-maath@0.10.8.json](./research/maat/1bdb0c5d0f82acfef5751ae238df80043cfda3ca9907565e2945bb6b4ccb81-maath@0.10.8.json) — MAAT document from Ambi's local vault/model archive (`/Users/Mungura/Library/pnpm/store/v10/index/b5/1bdb0c5d0f82acfef5751ae238df80043cfda3ca9907565e2945bb6b4ccb81-maath@0.10.8.json`). Numbers and model logic preserved as-is (credentials redacted only).
- [maat_p1.txt](./research/maat/maat_p1.txt) — MAAT document from Ambi's local vault/model archive (`/Users/Mungura/maat_p1.txt`). Numbers and model logic preserved as-is (credentials redacted only).
- [maat_p3.txt](./research/maat/maat_p3.txt) — MAAT document from Ambi's local vault/model archive (`/Users/Mungura/maat_p3.txt`). Numbers and model logic preserved as-is (credentials redacted only).

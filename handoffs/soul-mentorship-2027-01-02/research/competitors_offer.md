# High-Ticket Mystical Offer Teardown + Hormozi Offer Build for Ambi

Research lane report, 1 Jan 2027. Scope: live competitor pages fetched today, plus Hormozi / acquisition.com Value Equation and offer principles applied to Ambi's $5k-$10k/month mystical-practical coaching offer. Internal strategy doc only. Nothing here is website copy unless it sits inside a quoted "copy set".

---

## 1. Competitor teardown (live, fetched 1 Jan 2027)

Method: direct HTTP fetch with a real desktop User-Agent, parsed with BeautifulSoup. Hero word count = headline + hero subline (body format line included where it functions as the subline). Sites marked "blocked" returned Cloudflare 202/403 to direct fetch and are excluded from the verified table: Amanda Frances (the-mastermind), Efia Sulter (manifest-edit-mentorship), Teal Swan (curveball), Living My Best Now (404). Kathleen Cameron was blocked to curl but readable through the browser fetch tool and is included. Raw HTML saved in `/private/var/folders/bj/x5v3ds7x6b946qswt5chn0kr0000gn/T/opencode/soul65/r2/raw/`.

| # | Site | Hero H1 / headline (words) | Hero subline (words) | Price visibility | Deliverable framing | Visual motifs that build value / depth |
|---|---|---|---|---|---|---|
| 1 | **Nero Knowledge** (neroknowledge.com) | "Metaphysical Performance Coach Behind The Worlds Top Elites - Entrepreneurs, Athletes and Hollywood Actors" (14) | "I help high-performing individuals, materialize their desired realities so they can operate multi-dimensionally using the same centuries old secrets the 0.1% know, but would never tell you" (27) | **None on Home.** CTA "Align With The Awakened Entrepreneur" goes to apply. | Named mentorship tier "Awakened (Mentorship)" for people making 50k/mo+, "Awakened (Course)", book "Outsmarting Reality", "Metaphysical Money Manual", email list. "Private esoteric frameworks", 150+ private clients. No call counts. | Dark minimal page. 4 named elite-performer proof cards (Premier League player, Hollywood actor, etc.). 4-stat band ($25M revenue created, 10,000+ books, 2.5M+ views monthly, 340,000+ subscribers). "Asleep → Awakened" two-column contrast. 6-card testimonial wall with money figures. CTA repeated 3 times. No diagram. |
| 2 | **Kathleen Cameron, The Modern Mentor** (kathleencameronofficial.com/modern-mentor-offers) | "The Modern Mentor" (3), identity lead "YOU KNOW YOU WERE BORN TO DO THIS WORK. You were born to be a MODERN MENTOR." (17) | "Build a Spirit-Led Coaching Business & Embody the Freedom, Wealth, & Impact Your Clients Truly Desire." (15) + "A 6-Month Immersive Group Coaching Experience with Kathleen Cameron & The Diamond Academy Team" (13) | **Shown on the sales page.** $12,000 pay in full (was $15,000). Payment plan $5,000 deposit + 4 × $2,250 = $14,000 (was $17,000). December deadline and flash bonus. | Named container "The Modern Mentor", 6-month immersive group experience. Named pieces: 16 lessons (8 manifestation + 8 business) + workbook, weekly live teachings, dedicated Manifestation Mentor, accountability partners/study groups. Bonuses: The Spiritual Leader course ($997) and WhatsApp with Program Director. | Press logo wall (Forbes, Business Insider, Entrepreneur, etc.). Before / during / today photo triptych. Testimonial wall. 6-reason objection list ("Reasons you hesitate"). Module cards with cover images. Payments-accepted strip. |
| 3 | **Regan Hillyer** (reganhillyer.com) | "New Year, New Frequency" (4) | No hero subline. Next section H2: "Discover the Power of Manifestation Coaching". | **No mastermind price on Home.** "Premium Mentorship" and "The Nest Private Immersions" are apply/inquire. Courses, membership and products show prices in the shop ($9.99, $97, $297). | Ladder in one page: Ignite membership, 8 course categories, "Premium Mentorship", "The Nest Private Immersions", "Abundance Recode - Peru", events, "Become An Author". Sell format as named containers. | Press logo wall (Forbes, Inc, Mindvalley, NBC, etc.). 4 pathway cards. 8 life-category tiles (Business, Coaching, Health, Leadership, Love, Mind, Spirituality, Wealth). Ignite membership 6-feature stack. Exotic destination event cards. Product grid. Transformation story cards. E-commerce density. |
| 4 | **Joe Dispenza** (drjoedispenza.com/shop/categories/retreats) | "Retreats" (1) | None (direct shop grid). | **Shown.** $1,599 Advanced Follow Up, $2,699-$2,799 Week Long, $3,499 10-Day Advanced. | Named, dated retreat products by city and level. No calls, no modules. The product is the event. | Calm premium photography. Destination cards with city, date and price. Filter grid. No testimonials or diagrams on the listing. |
| 5 | **Proctor Gallagher Institute** (proctorgallagherinstitute.com/programs) | "Elite Programs" (2), banner "Our Year-Long Coaching program—normally $10,000 for 12 months—is now available for a limited time at just $5,000 for 6 months!" (20) | "Imagine where you could be in six months with the right mentorship, proven strategies, and unwavering support." (17) | **Shown on programs page.** $5,000 for 6 months, normally $10,000 for 12 months. | Branded programs as products: Year-Long Coaching / Thinking Into Results, 13-month interactive coaching, digital self-study programs (The Winner's Image, The Goal Achiever, 12 Principles for Winning the Mind Game, The Success Puzzle, Working With the Law), Streaming Club, merch coins. | Program logo tiles as tangible products. Limited-time price banner. Legacy authority. Coin/medallion product grid. Top-of-ladder coaching anchored against $10,000. |
| 6 | **Allyson Scammell, Soul Blueprint** (allysonscammell.com/soulblueprint) | "The next era of business runs on Spiritual Gifts" (9) | "The certification that activates your 5 Spiritual Gifts so you attract ideal clients, create deeper client breakthroughs, and grow your business through referrals and alignment." (25) | **Shown on sales page.** $5,555 pay in full or $497/mo × 12. Masters bundle $9,999 or $733/mo × 18. Repeated in FAQ. | "Soul Blueprint® Certification", 8-month live certification container. Named components: Anchor Transmissions, Soul Circles for Integration, Core Soul Blueprint Teachings, Human Design Integrated, Ongoing Calibration, Private Community. Deliverable is a certification you can use with clients. | Certification seal/badge. Brand symbol/logo. "5 Spiritual Gifts" framework. Star-rating testimonial wall with headshots and case study cards. "What Soul Blueprint Actually Is" list. Two enrollment option cards. FAQ. No pyramid. |
| 7 | **Jade Chung Healing** (jadechunghealing.com/private) | "PRIVATE MENTORSHIP / 3 or 6 months." (6 across title lines) | "where we heal, transform, and bring you home to the haven within." (12) | **Shown on page.** $6,000 / 3 months; $10,000 / 6 months; 12-month option. | Private mentorship tier cards. Unlimited 1:1 private calls, daily private chat support (M-F), all modalities listed by name (inner child/parts work, shadow alchemy, Somatic healing, breathwork, Spinal Energetics, Akashic Readings, Psychotherapy, art therapy), all group programs, special retreat rate. Most call/time-heavy framing in the set. | Editorial photo gallery of the mentor. Modality pillar lists. Two price tier cards. "Meet your mentor" letter. Inquiry buttons. Lots of personable photography. |
| 8 | **Miranda Marriott, Alchemy** (mirandamarriott.com/alchemymastermind) | "THE 6 MONTH MASTERMIND" (4) | "FOR FEMALE ENTREPRENEURS WANTING MORE MONEY. MORE MAGIC. MORE LIFE." (10) + "A six-month transformational mastermind for ambitious women entrepreneurs ready to expand their wealth, success and freedom through Superconscious mastery." (19) | **Not shown. Application only.** "I Want to Apply!" | "Alchemy" 6-month immersion. Kickstarter session, 1:1 Manifesting Core and Intuitive Business sessions, weekly group calls, weekly intuitive readings, pod calls, VIP days, Alchemy retreat, 30+ modules, 5 parts of you, bonuses, private community. | Luxury Alchemy cover art. Video testimonial. "5 Parts of You" numbered curriculum. Wall of money-figure results grouped by Wealth / Business / Life. Named success stories with before → after headlines. "This is for you if / What this program isn't." Application form. Long-form sales letter. |
| 9 | **Avery Nawa, Priestess of the Serpent & the Rose** (averynawa.com/priestess-training) | "Priestess of the Serpent & the Rose" + "A 9 Month Initiation into the Mysteries of the Serpent & the Rose" (20) | "Enter a ceremonial apprenticeship to remember your role as oracle, healer, and temple keeper." (14) | **Shown.** Scholarship $4,444 online / $5,555 with Glastonbury. Tier Two $5,840 / $7,840 with pilgrimage. Payment plans. "Next 4 sign ups." | "Priestess of the Serpent & the Rose", 9-month initiation. "The Journey Through the Veils", 9 named veils. Two lineage streams (Isis & Rose; Nordic & Volva). "What Can I Do With This Training?" roles. "What is included". Facilitators. Named lineage outcome, not calls. | Fine-art temple/goddess imagery. 9-veil numbered initiation ladder. Two lineage pillars. Role/capacity grid. Tiered pricing with scholarship. Scarcity line. 36 images, 20 SVG ornaments. Most "sacred transmission" packaging of the set. |
| 10 | **Manifest & Misbehave VIP** (manifestandmisbehave.com/vip.html) | "Manifest & Misbehave VIP" (4) | "For the person who is ready to stop settling and start taking intentional action." (14) | **Shown.** $5,000 total. $500 deposit due today, $4,500 remaining if accepted. 90 days. | 12 private 60-minute sessions, 90-day growth roadmap, M-F private messaging, weekly goals, guides, journaling and meditation practices. 3-phase arc: Release & Reprogram, Envision & Execute, Expand & Embody. Mostly session-count framing. | Minimal long page. One hero photo. Three-phase step list. Price and paid-application steps. Sparse visuals. |
| 11 | **Eckhart Tolle, School of Awakening** (teachings.eckharttolle.com/school-of-awakening-teacher-of-presence) | "Becoming a Teacher of Presence" (5) | "A 4-Month Online Advanced Training Program to Teach, Lead, and Live Your Highest Purpose" (14) | **Shown.** Virtual $1,895 → $1,095 (or 6 × $189). In-person $997 → $495 (or 3 × $165). | Named annual program "The School of Awakening: Teacher of Presence". 4 training modules with Eckhart, 4 live Q&As, sessions with Kim Eng, community, certificate of completion, bonuses. Deliverable is a teacher training and certificate. | Calm teacher authority. Personal invitation letter. "Three Dimensions of Teaching Presence." 6-item experience list. Bonus stack. Tuition cards with strikethrough. Waitlist. Clean editorial layout. |
| 12 | **Jake Ducey, Finally Finished** (jakeducey.com/2nd-mind-coaching-program) | "Unlock Your True Potential With Finally Finished!" (7) | None (long sales letter). | **Shown.** $3,333 after a claimed $18,529 total value stack. | "Finally Finished" one-on-one coaching + "2nd Mind Program" + past group calls + Bob Proctor library + seminars + Sleepnosis. Named program, then 20+ bonuses. | Classic long-form sales letter. Featured-in logo row. Value-stack table with dollar values. Bonus stack. Testimonial wall with dollar outcomes. No diagram. |

**Quick read of the table**

- **Price visibility:** 8 of 12 show a price on the sales page or shop (Cameron, Dispenza, Proctor, Scammell, Jade Chung, Avery Nawa, Manifest & Misbehave, Eckhart, Jake Ducey). The four that hide price (Nero, Regan mastermind, Miranda) are application-led premium brands; Regan still shows prices across her product ladder. Application-only is not required to look premium. Showing price after the argument works.
- **Deliverable framing:** the most premium-feeling pages never lead with calls or hours. They name a container and a method: Soul Blueprint® Certification, Priestess of the Serpent & the Rose, Alchemy, The Modern Mentor, Awakened, Teacher of Presence, The School of Awakening. Jade Chung and Manifest & Misbehave, the two most call-count-driven pages, read like ordinary coaching.
- **Visual motifs actually present:** press logo walls, celebrity/elite client cards, certification seals, 4-stat proof bands, star testimonial walls, money-figure results walls, named stage ladders (9 Veils, 5 Parts, 5 Spiritual Gifts, 3 phase arcs), category grids (Regan's 8 life areas), module/pillar cards, destination retreat cards, value-stack tables, tuition cards with strikethrough. **No literal pyramid diagram on any accessible page.** The "ladder" is expressed as numbered stages or tiers, not a drawing.
- **What is missing in the niche:** nobody combines (a) real ancient source texts in the original scripts, (b) literal translations checked against the source, and (c) direct 1:1 work with one teacher. Competitors lean on borrowed logos, celebrity clients, or money claims. Ambi's original-language asset is stronger than any of those and carries no legal risk.

---

## 2. What makes a mystical offer feel worth $5k-$10k/month instead of cheap coaching

Ambi's criticism is correct in Hormozi terms. "I pick the one practice that fits your one desire and tune it with you weekly" describes **the flight, not the vacation**. It tells the buyer they are buying a process and someone's calendar. Cheap coaching sells availability, calls, modules and accountability. A $5k-$10k mystical offer sells a **received result through a named vehicle with physical-grade artifacts and a guarded transmission**.

Seven principles that separate the two:

1. **Sell a named vehicle, not a relationship.** The buyer must be able to point at a thing and say "I am getting that." Soul Blueprint, The Modern Mentor, 9 Veils, Teacher of Presence all do this. Ambi's vehicle is the five artifacts below: Old Name, Given Word, Pointed Aim, Tight-Slack Cut, Received Verse.
2. **Turn time into artifacts with provenance.** A call is consumed and gone. A personal word-set written in hieroglyphs, Tamil or Tibetan with a literal translation and Ambi's own voice on it is an artifact the buyer keeps. It carries the "oh, you actually translated this" moment already identified in the Pivot Spec. That is perceived value the buyer cannot get from a YouTube video.
3. **Lineage specificity beats motivation.** "25 beings from Kemet, the Tamil south and Tibet, in their own languages, sourced to the line" is a mechanism a buyer can trust. Vague promise + smiling coach = $297. Specific old word + literal translation + source line = $5,000.
4. **A numbered arc, not an open-ended subscription.** Five stages: Name → Word → Aim → Cut → Verse. Five things is small enough to picture in 2 seconds and big enough to feel like an initiation. Avery Nawa's 9 Veils, Miranda's 5 Parts and Scammell's 5 Spiritual Gifts all use the same psychology.
5. **A guarded center.** Name the vessel; keep the recipe. The page shows the five named things and what each is for in plain words, but the exact being, the exact words, the exact cut and the private reading are opened in the work. "We are mystic teachers about mysticism; some things can be a little bit shielded, guarded." Shielding works only if the page still makes the thing concrete and desirable. Mystery box = cheap. Guarded vessel = expensive.
6. **Selectivity and honesty as risk reversal.** Application, "I tell you plainly if I can help", "never borrow to start". These raise perceived likelihood because a seller who will say no is believed when they say yes. This is the honest version of Hormozi's guarantee, and it replaces banned lines like "Honest yes or no."
7. **Plain speech carries the mystery.** The names are simple. The promise is simple. The old word sits in its original script as the jewel, with one plain line next to it inside the work. Never use vagueness as a substitute for depth. A 6-year-old must understand the page; the depth lives in the lineage and the practice, not in fog.

---

## 3. Five named deliverable components for Ambi

These are the "things" Ambi brings. Each is producible inside his real delivery model: written folio, voice note, one daily practice, a correction card, a closing verse. Each maps to one of the five desire clusters of Alfajiri (power over the pull · word, speech, heart · desire and attraction · cutting the pattern · receiving and steadiness). The 1-sentence plain-English meaning is **internal only** and must NEVER be stacked as subtext under the label on the site.

| Public name (2-4 words) | Alfajiri root (being, old word, source) | What Ambi actually delivers | 1-sentence plain-English meaning (INTERNAL ONLY) |
|---|---|---|---|
| **Old Name** | Sekhmet; *sḫm* = "to have power over, to prevail" (Alfajiri L8020). "Name it with the oldest name you have: sḫm, power." (Sekhmet chapter, Pyramid Texts Utterance 248, Book of the Heavenly Cow) | A short written folio that identifies which of the 25 beings / forces owns the buyer's want and gives the old-language name of that force, its literal meaning, and the one line the buyer should say when the heat rises. | Ambi reads your want and gives you the old-name of the force driving it, so you stop fighting the wrong fire. |
| **Given Word** | Tehuti; *mdw-nṯr* = "word of god", every word came to be through what the heart thought and the tongue commanded (Alfajiri L4488-4507). Practice: let the first thing you say be true. Also Ma'at; *wr mꜣꜥt wꜣḥ spdt*, "great is Ma'at; her effectiveness endures" (Ptahhotep max. 5). | The buyer's personal words to say, written in the original script (hieroglyphs / Tamil / Tibetan as fits the chosen being), with transliteration, literal plain meaning, the exact moment to say it, and Ambi's own voice recording of it. | A few exact old words written only for your aim, with the plain meaning and my voice saying them, so your heart and mouth stop pulling apart. |
| **Pointed Aim** | Vajrayogini; *'dod chags* = the fire of craving. "The tradition does not ask you to kill desire. It asks you to point it" (Alfajiri L36979). Sivavakkiyar; *nāṭṭam* = fixed gaze, fixed intent, "one aim, daily, planted" (Sivavakkiyam 494). Agastya; before eating, draw the breath up and plant one aim (Agathiyar Gnanam 1.1). | One written aim sentence the buyer actually wants, plus one daily practice card drawn from one being: posture, breath, time of day, what to do, and what to stop doing. | One aim and one short daily practice fitted to it, so your wanting stops running in ten directions. |
| **Tight-Slack Cut** | Machig Labdron; *grims kyis sgrim* = tighten with tautness, *lhod kyis glod* = loosen with slackness, "Therein is one vital point of the view" (Alfajiri L44745-44770). Supported by Marpa: turn and look at the one who is angry. | A two-step correction card for the exact moment the old pattern fires (the heat, the urge, the skipped day, the sabotage): tighten attention on one thing, then loosen without moving. The buyer uses it at the slip, then brings what happened to Ambi to correct the practice. | The exact two-step move to make the moment your pattern fires, so one slip does not send you back to the start. |
| **Received Verse** | Niguma; *yid bzhin nor bu* = wish-fulfilling jewel, *sems nyid* = mind itself. "You who are like a wish-fulfilling jewel, mind itself, to you I bow" (Alfajiri L35070). "Every need, wish and aim will be done" (L31821/31824). | The closing artifact: a verse in the original script chosen from the being that carried the buyer's aim, with transliteration, plain meaning, Ambi's voice, and one plain line naming what changed in real life. The buyer keeps it. | A final old verse for what you received, signed and spoken by me, so what changed stays yours after we finish. |

How they read as one system (internal): **Old Name → Given Word → Pointed Aim → Tight-Slack Cut → Received Verse.** That is the five-part arc; show it as five iconic names on Board 2 with zero subtext. On the page the names plus icons carry the value; the recipes stay veiled for the application and call.

---

## 4. Hormozi Value Equation applied concretely

**Formula:** Value = (Dream Outcome × Perceived Likelihood) ÷ (Time Delay × Effort & Sacrifice).

| Lever | The weak version to kill | How the page raises it (honestly, no dates, no lies) | What stays only on the call |
|---|---|---|---|
| **Dream Outcome** | "I pick one practice and tune it weekly." That names coaching logistics and makes the buyer imagine calls and homework. | Lead with the received result, as the locked H1 already does: "Attract and receive your desired reality." Board 2's outcome node reads "Your aim received". Every board ends in "Received". The dream is the one thing they cannot stop wanting, showing up in real events. | The specific real-life shape of the buyer's aim: the money, the person, the work, the quiet mind. Never promised as a date or dollar amount. |
| **Perceived Likelihood** | Vague "ancient wisdom" and a lone coaching promise. | (1) **Mechanism specificity:** 25 named beings, original scripts, literal translations, source lines checked against the oldest source. (2) **Vehicle specificity:** five named artifacts built for one aim. (3) **Teacher proof:** Ambi's real story and 13 million views of the teachings (proof rail), 277k LOT subscribers on Proof, his 1,700-page Alfajiri. (4) **Selectivity/honesty:** application, "I tell you plainly if I can help", "never borrow". (5) **Guarded center:** the page names the five things; the exact being, words and correction are opened only in the work. | The buyer's Old Name, sample Given Word, the exact practice, the exact cut, the private reading, the guarded rite, and whether Ambi believes he can help them. |
| **Time Delay** | No fake "in 30 days". Also no drift: "one day it will happen." | Shrink perceived waiting without any result date: the first thing the buyer does is today-sized (one aim said plainly, one short sit, one true sentence). The Tight-Slack Cut works at the moment the pattern fires, not months later. The container is 3 months minimum, not a year. "The first time it slips you have somewhere to take it." Only claim a delivery turnaround if Ambi confirms he can meet it; never promise a result date. | The start date, the rhythm of delivery, when each artifact is given, and any timing of the closing verse. Never guarantee the date the result appears. |
| **Effort & Sacrifice** | "Weekly calls, daily practice, deep inner work" implies hours and homework. | Show the small "you do" side: say your aim, sit daily (one short sit), tell the truth. Three icons, no sublabels. The buyer does not finish 30 modules, does not learn 25 beings, does not need to quit their life. "You bring the aim. I bring five." "You are not buying modules, a group room, or a seat in a crowd." Board 2 visually shows 3 small nodes on the left and 5 big artifacts on the right. | What a real week actually asks of them, their practice history, whether they will actually sit daily, and the honest verdict if they will not. |

**acquisition.com / Hormozi offer principles mapped to Ambi**

1. **Grand Slam Offer starts with the Starving Crowd.** Ambi's crowd already buys courses, books and retreats and still has not received the one thing. The page should say that in plain words: "You know a lot. You still do not have it." (That is a candidate line, not a locked one.)
2. **Sell the vehicle, not the process.** The vehicle is the five named artifacts. Tuning, reading, correcting are delivery mechanics, never the headline.
3. **Value stack is made of things, not hours.** Five named deliverables beat "unlimited support, weekly calls, voice notes." Keep the artifacts visible, the hours invisible.
4. **Scarcity and urgency must be true.** Structural application and honest fit, not coupons or fake seat counts. "Four seats at a time" is already rejected; do not print capacity on Home.
5. **Risk reversal, honest.** "I tell you plainly if I can help" plus "Never borrow to start." No outcome guarantees, no money-back theatre, no invented testimonials.
6. **One big promise, one action.** One aim. One book. One primary CTA: Apply with me. One secondary: Get Desire Magnet.
7. **Make it easy to say yes today.** Apply → short application → call → honest answer. No long checkout funnel, no 47 modules to preview.

**What belongs ONLY on the call**

- Which of the 25 beings owns their want and their **Old Name**; a sample of their **Given Word** in the original script.
- The exact **Pointed Aim** practice: posture, breath, time, what to stop.
- The **Tight-Slack Cut** steps and the specific moment to use them.
- The **Received Verse** content and when it is given; what the closing record will say.
- Any guarded/veiled lineage instruction.
- The real week, the real amount of direct time with Ambi, the start date, payment plan, refund/cancellation terms.
- The final fit verdict and the plain no if it is not a fit.
- Full price conversation if the buyer asks beyond the FAQ.

**What belongs on the page**

- H1 outcome and one-line mechanism.
- Three board arguments: why wants fail alone, the five things Ambi brings, alone vs held.
- The five names and icons only, with zero sublabels.
- Proof facts: 13 million views of the teachings, 25 ancient beings, 1,700-page Alfajiri, original scripts and sources. His story lives on /proof.
- Price once, in FAQ answer 5: $5,000/month, three-month minimum, billed monthly, never borrow.
- Primary CTA: Apply with me. Secondary: Get Desire Magnet.

---

## 5. Exact Home page architecture (one line per label, zero subtext)

Global visual rules carried from the locked brief: ground `#170A07`, two inks `#FEFEFE` (what is real / received) and `#F0745A` (the fire of wanting), Young Serif headings, Literata body, 32-44px icons, straight connectors, no fake percentages, no captions repeating an H2, no sublabels anywhere (no title under a title, no sub under a chip, no microline under a button). Word counts in SVG diagrams include every visible label; numbers below exclude H2.

### 5.1 Top of page

| Slot | Exact content | Notes |
|---|---|---|
| Greeting | "Hey, i'm Ambessa Saul" | Kept. |
| H1 | "Attract and receive / your desired reality." | 5 words. Locked outcome. |
| Hero subline (one line) | "Five old things, made for the one thing you want." | 10 words. Names the vehicle in plain words, zero jargon. Alternate if the locked mission line must stay: "I teach practical esoteric systems for you to attract and receive your desired reality." (14 words). |
| Primary button | "Apply with me" | Links `/schedule`. |
| Secondary link | "Get Desire Magnet →" | Links `/process`. |
| Two lock chips (optional, one label each) | "Kept private" · "Never borrow" | Two single-line chips, no subtext. |
| Proof rail | "13 million views of the teachings →" | Links `/proof`. |

No line under the buttons. No "for people who..." microcopy under the CTA (that would be subtext; if needed it lives as its own chip).

### 5.2 Board 1: The break (why wanting alone loses it)

- Section id: `home-break`
- H2 (copy Set 1): "Ten wants scatter. One aim lands." (6 words)
- Layout: two panels side by side. No caption. One link.
- Left panel header: "Where it breaks" (3 words). Top flow bar: `One aim` (coral flame) → `Received` (white sun). Middle tick: `3 breaks` (2 words). Three coral branches falling down, icon + ONE label each:
  - `Scattered aim` (icon `git-fork` / `shuffle`)
  - `Vague words` (icon `cloud-off`)
  - `No correction` (icon `eye-off`)
- Right panel header: "Many or one" (3 words). Left column: 7 short coral bars, tick `7 wants`. Right column: 1 long white bar ending at the white sun, tick `1 aim`, end tag `Received`. Drawn bars only, no percentages.
- Total SVG words: headers 6 + flow labels 2+1+3 + branches 6 + bar ticks 4 + end tag 1 = 23 words. Under 24 target.
- Link under board: "Read Desire Magnet →" → `/process` (3 words).

### 5.3 Board 2: The vehicle (five things Ambi brings)

- Section id: `home-five`
- H2 (copy Set 1): "You bring the aim. I bring five." (7 words)
- Layout: two columns meeting at one white outcome node. No caption, no link, no paragraph.
- Left column header: "What you do" (3 words). Three small nodes, each icon + ONE label:
  - `Your aim` (icon `message-circle`)
  - `Daily sit` (icon `sunrise`)
  - `Honest report` (icon `eye`)
  - All three converge into `One practice` (icon `target`, 2 words), then one line into the outcome.
- Right column header: "What I bring" (3 words). Five large artifact nodes, each icon at 40-44px + ONE label:
  - `Old Name` (icon `flame`)
  - `Given Word` (icon `scroll-text`)
  - `Pointed Aim` (icon `crosshair`)
  - `Tight-Slack Cut` (icon `scissors`)
  - `Received Verse` (icon `book-open` or `sparkles`)
  - All five straight lines converge into one glowing white outcome node: `Your aim received` (icon `sun` with check, 3 words).
- Total SVG words: headers 6 + left nodes 6 + one practice 2 + five names 11 + outcome 3 = 28 words. Under 35 ceiling for a complex system diagram. This is where the $5k-$10k value lives visually: five big bespoke names, distinct icons, converging on one received result. No subtext under any name.

### 5.4 Board 3: Alone vs held

- Section id: `home-hold`
- H2 (copy Set 1): "Alone it cools. Held, it stays lit." (7 words)
- Layout: two mirrored lanes, 4 stage nodes each, single label per node, then a 4-column assurance strip, each column ONE label.
- Top lane label: "With me" (2 words). Stages, solid white arrows:
  - `Aim picked` (icon `target`)
  - `Word given` (icon `scroll-text`)
  - `Corrected` (icon `refresh-cw`)
  - `Received` (icon `sun`)
- Dashed feedback arc from stage 4 back above the lane to stage 2, one label: `Fixed at the slip` (4 words).
- Right outcome tag: `Holding` (icon `flame`).
- Bottom lane label: "Alone" (1 word). Stages, dashed coral arrows that fade:
  - `Many wants` (icon `shuffle`)
  - `Strong start` (icon `flame`)
  - `No correction` (icon `eye-off`)
  - `Reset` (icon `rotate-ccw`)
- Right outcome tag: `Cooling` (icon `flame` at 40% opacity).
- Bottom assurance strip, 4 columns, icon + one label each: `Kept private` (icon `eye-off`) · `Straight answer` (icon `message-circle`) · `Never borrow` (icon `wallet`) · `Direct with me` (icon `user-check`).
- Total SVG words: upper lane 10 + arc 4 + lower lane 9 + strip 8 = 31 words. Under 35 ceiling.

### 5.5 FAQ

- Heading: "Common questions."
- 5 questions (Set 1), answers plain, 2-4 sentences max each. Price appears ONLY in answer 5.

### 5.6 Close

- Section id: `home-close`
- H2: "Stop wanting it alone. Receive it." (6 words)
- One plain line (optional subheading, not subtext under a label): "One aim. Five old things made for it." (8 words)
- Buttons: primary "Apply with me" → `/schedule`; secondary "Get Desire Magnet" → `/process`.
- No micro-line under the buttons.
- Art: bespoke coral-ink rising sun over an open horizon above two open hands, fine etched lines on the night ground. No laptop, no books, no stock spirituality glow.

### 5.7 Forbidden list audit for all Home copy

Never use: `Why a weekend high dies by Day 14`, `Ten techniques leave one desire unreceived`, `I pick the one practice that fits your one desire and tune it with you weekly`, `I read every application myself`, `Bring me the one thing you want`, `Honest yes or no`, `Your faith stays yours`. Also never use em dashes, en dashes, semicolons, door/doorway/threshold/unlock/gate/key/bridge/navigate/journey metaphors, NDA, percentages, promised dollar returns, guaranteed dates, or invented testimonials.

---

## 6. Three alternative copy sets for Home

All H2 strings are under 9 words, no banned strings, no banned metaphors, no em/en dashes, no semicolons. Use one set across the whole page; do not mix sets.

| Slot | Set 1: The One Aim (recommended) | Set 2: The Old Mechanism | Set 3: The Guarded Work |
|---|---|---|---|
| Board 1 H2 | "Ten wants scatter. One aim lands." (6) | "Your want is old. It has a name." (8) | "You have the answer. Not the word." (7) |
| Board 2 H2 | "You bring the aim. I bring five." (7) | "One aim. Five things I carry." (6) | "Guarded work. Five names. One aim." (6) |
| Board 3 H2 | "Alone it cools. Held, it stays lit." (7) | "Books teach. A witness keeps it." (6) | "The old road is walked with a guide." (8) |
| Close H2 | "Stop wanting it alone. Receive it." (6) | "You have waited long enough. Ask." (6) | "Ask plainly. The rest is kept." (6) |
| Close primary | "Apply with me" (3) | "Apply to work with me" (5) | "Apply for the work" (4) |
| Close secondary | "Get Desire Magnet" (3) | "Get Desire Magnet" (3) | "Get Desire Magnet" (3) |
| FAQ Q1 | "Do I have to join a religion?" | "Is this religion, or something older?" | "Is this religion or practice?" |
| FAQ Q2 | "Why has reading not changed my life?" | "Why do you use old languages?" | "Why do you not explain everything here?" |
| FAQ Q3 | "What do I actually receive from you?" | "What exactly do you make for me?" | "What do I receive first?" |
| FAQ Q4 | "Can you promise I will get what I want?" | "How do I know it will work?" | "What if it does not work for me?" |
| FAQ Q5 | "What does it cost, and for how long?" | "What does it cost per month?" | "How much does it cost, and for how long?" |

### 6.1 Canonical FAQ answers for Set 1 (recommended set)

**Heading:** Common questions.

**Q1: Do I have to join a religion?**
No. I was raised Rastafarian and found my own way. The practices come from old books, not a church. You do not have to believe what I believe. Judge it by what changes in your life.

**Q2: Why has reading not changed my life?**
Reading shows you many paths. It does not point one aim or correct you when life pushes back. I find where your want breaks, write the words for it, and stay with you while the practice is tested.

**Q3: What do I actually receive from you?**
Five things built for your one aim: the Old Name of the force behind it, the Given Word you say, the Pointed Aim you sit with, the Tight-Slack Cut for the moment it slips, and the Received Verse at the end.

**Q4: Can you promise I will get what I want?**
No. I do not sell luck and I will not promise dates. I give you the right aim, the old words, the daily practice, and my reading of what happens. You do the sit and tell me the truth. That is the work.

**Q5: What does it cost, and for how long?**
It is $5,000 a month, with a three month minimum, billed monthly. Do not borrow to start. If the money is not ready, get Desire Magnet and come back when it is.

*(If Ambi moves the price to $10,000/month, change only the figure in answer 5 and on /schedule. Do not add price anywhere else on Home.)*

### 6.2 Close block for Set 1

- H2: "Stop wanting it alone. Receive it."
- One line: "One aim. Five old things made for it."
- Buttons: "Apply with me" and "Get Desire Magnet"
- Art: coral-ink rising sun, open horizon, two open hands. No micro-line under buttons.

### 6.3 Why Set 1 is the recommended set

- Every HEADLINE is one plain picture a 6-year-old can repeat: ten wants scatter, one aim lands, alone it cools, held it stays lit. Set 2 is more poetic but leans on "old" twice; Set 3 is the most veiled and risks a mystery-box feel on Board 2.
- "You bring the aim. I bring five." answers Ambi's Hormozi criticism in seven words. It splits the work (one small thing from the buyer, five named artifacts from Ambi) and makes the five deliverables the hero of Board 2 without a single sublabel.
- Set 1's FAQ questions mirror the buyer's real internal objections in the order they arise: belief, why reading failed, what do I get, can you promise, cost. It stays conversational and contains no banned lines.
- If Ambi wants more mystique, swap Set 1's Board 1 H2 to Set 2's "Your want is old. It has a name." and Close H2 to "Ask plainly. The rest is kept." Everything else in Set 1 holds.

---

## 7. Open items for Ambi to confirm

1. Price: the docs lock $5,000/month, 3-month minimum. The brief mentions $5k-$10k/month. This report uses $5,000/month once in FAQ answer 5. If the figure moves to $10k, change that one answer and /schedule only.
2. Delivery timing claims: no page copy here promises when an artifact arrives or when a result appears. If Ambi wants a line like "Your first artifact is in your hands before your first call," confirm he can always meet it before printing.
3. Component naming: Old Name, Given Word, Pointed Aim, Tight-Slack Cut, Received Verse are recommendations. All five roots, old words and meanings are real Alfajiri material (see book data and source lines above); none are invented.
4. Visual build: Board 2 needs the most craft. Five bespoke artifact icons at 40-44px, straight connectors into one white sun node, no labels under labels. It should look like the $8k B2B precision grid, not a strip of tiny icons in empty black.

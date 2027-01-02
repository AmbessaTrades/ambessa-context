# 🧭 Desire Magnet — Voice-of-Customer Synthesis & Buyer Profile (VoC Lock)

Compiled 2027-01-01 for Ambessa Saul's SOUL site (`ambessasaul.pages.dev`). All quotes below are verbatim substrings of the mined sources, verified by Python checks in each miner lane. No private email addresses are published in site copy.

## 1. Data mined (100% coverage, exact counts)

| Source | Volume | Method | Verification |
|---|---|---|---|
| Library of Tehuti YouTube comments (`@libraryoftehuti`, top 40 highest-view videos) | **7,360 real comments** | 4 shards read in full by **DeepSeek V4.1 Flash (`low`)** subagents → `lanes/voc-comments-out-1..4.json` | Every quoted string checked as exact substring of shard (1,082+ quotes verified, 0 failures); desire/theme counts keyword-matched in Python across shards |
| Gmail label `00-DEALS` (via Ardia in Ambi's signed-in browser, strictly read-only GET `view=pt`, never marked read) | **661 label entries = 571 unique conversations** | Walked all 14 label pages via real `Older` pagination with `.Dj` range + row-hex stability checks; read `data-legacy-thread-id` per thread; fetched printable `view=pt` bodies for **all 571 unique threads (571/571 HTTP 200)** | Discovered why 661 rows only had 571 unique thread hexes: multi-message threads carry multiple rows (proven on thread `1a044033590a4ec4` = `2 messages` appearing as two rows, both sharing `data-legacy-thread-id`). All 571 unique conversations and all messages inside them are captured in `gmail-661-complete.json`. |
| `00-DEALS` seeker separation | **571 unique conversations classified** | 4 shards of ~143 threads read in full by **DeepSeek V4.1 Flash (`low`)** subagents → `lanes/voc-email-out-1..4.json` | 449 quoted strings across shards verified verbatim (PASS 88+123+138+100 = **449 PASS, 0 failures**), bucket sums equal shard totals (142+143+143+143 = **571**) |

### Exact `00-DEALS` bucket totals (sum = 571)
- `seeker_help` (direct spiritual/practice advice requests): **27**
- `paid_intent_or_money_question` (price/training/fee questions central): **4**
- `fan_gratitude_only` (pure thank-you without question): **3**
- `collab_sponsor_pr` (sponsorship pitches, brand integrations, PR): **106**
- `copyright_strike_legal_security` (YouTube strikes/claims, Google security notices): **70**
- `other_misc` (vendor receipts, newsletters, tool notices, ElevenLabs/KIE/vidIQ billing): **361**

**Why this matters:** `00-DEALS` is ~85% vendor/sponsor/platform noise, so the **34 genuine seeker/help/fan conversations** inside it are high-purity signal — real people who found Ambi's email and personally asked HIM for help, while **7,360 YouTube comments** give the mass desire/pain distribution.

## 2. What the audience actually wants (desires, ranked across both sources)

1. **Manifest / receive money and steady abundance that stays.** Comments: money flow and manifestation is the #1 concrete wish across shards (`manifest` 313 hits, `"i just want 5k a month, why is that so hard for me?"`). Email: tuition/money crisis (`"ALL THE DOORS ARE LOCKED"`).
2. **Activate spiritual power, inner magic, awaken kundalini / higher gifts safely.** Comments: `power` 270, `awaken` 207 hits. Email: `"Do you offer any training or mentoring in the magical arts?"`, `"Who would help with resurrection tier training."`, `"Which books do you recommend for techniques that produce spiritualenlightenment?"`
3. **Master sexual energy / semen retention and stop relapses.** Email: `"I am wondering what now ,if there are other practices to complement this."`, `"I frequently get release sperm with or without dreams it's really bothering me"` (`"have try lots of medicine in vain"`).
4. **Attract love / soul-level partnership.** Comments: top desire in shard 4 (124 mentions).
5. **Quiet the mind, end intrusive thoughts and anxiety, feel close to God / gnosis.** Comments: `god` 487 hits. Email: `"only way out of here is through gnosis"`.

## 3. What hurts them (costly stalls, ranked)

1. **Years of techniques failing despite real effort.** They read, watch, affirm, meditate, visualize — and life stays the same.
   - Email: `"I've tried and used everything for 5 years now"` (`I'm begging you`).
   - Email: `"I wasted 50 yrs of my life"`.
2. **No personal map, scattered information overload, confusion about what to do first.**
   - Comment shards: confusion/no practical steps/overwhelm; technique overload without sequence.
3. **Doing it completely alone — no guide, no community, no one correcting them.**
   - Email: `"Initially my intent my destination was to find a spiritual mentor"`.
   - Email: `"Regardless, I would be eternally grateful if you can help me find a spiritual guide."`
   - Email: `"0 advise in the UK"` and `"Am just incredibly undisciplined"`.
4. **Religious guilt, fear of demonic, fear of kundalini/psychosis danger.**
   - Comments: religious guilt/fear (74 matches in shard 1), kundalini fear/trauma (50).
   - Email: `"I will lose my powers if i have a wet dream"` (shame/fear spiral).
5. **Distrust of AI-voice content, fake gurus, scam courses.** (Crucial for Ambi's pivot!)
   - Email: `"Can you confirm if you use AI for your content, or if it's 100% human-made through and through?"`.
   - Comment shards: AI-slop skepticism, fear-selling guru objection — met head-on by Ambi's undox confession (`I was uninspired and I got lazy. No excuses.` + real face + real voice).

## 4. Willingness to pay / direct-help signals (verbatim from 00-DEALS)

- `"If you can help. I'll pay for your time."` — direct payment offer for personal spiritual help (same thread asked about higher training).
- `"Do you offer any training or mentoring in the magical arts?"`
- `"Would love to talk to someone about my experience and how it is exactly what you describe!"`
- `"I would appreciate any of your assistance whether it be tips or teachings as they would mean a lot to me."`
- `"I need assistance on how to deal with it"`

## 5. Locked buyer profile (the $5,000/month SOUL buyer)

**Who they are:**
Emotionally and mystically wired seekers — not technical or B2B operators — who already believe in spirit, energy, consciousness and God, and have spent **1 to 10+ years** reading, watching, affirming, meditating and trying techniques. Many have real income/savings (professionals, creatives, founders, healers) and are **resource-ready** for $5,000/month (3-month minimum); some are younger seekers who are NOT yet ready and are honestly routed to **Desire Magnet** (free book) until they are.

**Their costly stall (001 test, part 1):**
They know a lot and still live the same loop. One burning desire — money flow, love, spiritual power, inner quiet — stays unreceived because they scatter across ten techniques, drift after two weeks, doubt when life pushes back, or fear doing energy work wrong alone. Nobody who actually practices at depth has looked at *their* desire and *their* words and corrected them.

**What they receive (001 test, part 2):**
Their one desire showing up in **real events** (money that lands, a partner, steadiness, a quiet mind, awakened power they can feel), not in worksheets or theory.

**The scarce deliverable (Isha inverse — Sadhguru never sells 1-to-1):**
**Ambi himself** reads every application, gives a straight yes or no, **picks the one practice** from the ancient systems that fits their one desire and pattern, writes out **the exact old words**, and **tunes/corrects that practice with them weekly** when real life tests it.
- Never sold as call counts, proximity, a course, or a book.
- Hard pre-qualifier: `$5,000/month` + daily practice readiness (`Yes, every day`) + money readiness (`I have it ready` or `I can pay within 30 days`). Borrowers and not-yet-daily practitioners go to the free **Desire Magnet** book route (`Not yet. And that is fine.`).

## 6. How the inspirations sharpen our lane (never named as badges on site)

| Inspiration | Their buyer & mechanism | Gap they leave | Our open slot |
|---|---|---|---|
| **Nero Knowledge** (`Awakened`, Nero's hero: materialize desired realities / frequency recalibration) | Already-successful elites "internally capped"; frequency/identity shift over more strategy | Speaks only to $50K/mo founders, athletes, actors; business revenue ceilings | Same internal recalibration clarity, applied to **seekers' one burning life desire** with ancient ancestral practices |
| **Dr. Joe Dispenza** (`Becoming Supernatural`) | People conditioned into past emotions/patterns; brain-body coherence & future-self state | Huge group events / recorded workshops; nobody picks or corrects your personal practice | **One person, one picked practice, exact words, weekly correction by Ambi himself** |
| **Sadhguru / Isha** (`Inner Engineering`) | Sincere seekers overwhelmed by chatter; sequence: free micro-practice → single gate → daily mandala → identity | Never sells 1-to-1 with Sadhguru; mass distance | Take Isha's **sequence, gate, daily mandala rhythm and application ritual** — invert on the scarce deliverable: **Ambi's personal picking and tuning** |
| **Bob Proctor / Proctor Gallagher** (`Thinking Into Results`) | Driven people seeing want-vs-result gap; paradigm, repetition, 12–24 week consultant-guided structure | Corporate/worksheet/consultant framing, not esoteric transmission | **Direct 1-to-1 correction by the master himself**, ancient exact words, desire language |
| **Arash Vossoughi** (Proctor lineage, Law of Vibration) | People saying wealthy words while vibrating lack; identity/vibration before words | Sales/business coaching register | Plain seeker language + body/breath/words alignment, corrected weekly |

## 7. Locked language (never reworded without Ambi)

- **Outcome line on top (H1):** `Attract and receive` / `your desired reality.`
- **Mission line (verbatim):** `I teach practical esoteric systems for you to attract and receive your desired reality.`
- **Welded mechanism line (verbatim):** `I pick the one practice that fits your one desire and tune it with you weekly.`
- **System / lead magnet name:** **Desire Magnet** (mechanism candidate underneath: **Signal Tuning**).
- **Board vocabulary bridge (their mined words left → Ambi's rename right):**
  `manifest` (313 hits), `awaken` (207 hits), `remember` (133 hits) → converge into **Desire Magnet** → **`Receive`** (their word, 192 hits).
- **Visual physical picture reused and built part by part:** **the tuning fork with a coral flame inside** (coral = the wish/fire of wanting, white = what becomes real/received).
- **Hard visual/copy laws:** `lanes/NO-SUBTEXT-LAW.md` + 001 test + zero dashes (`—`, `–`) / zero semicolons / zero NDA words / zero percentages on Proof / no country-pillar slogans / no `Tell me what you want` / no seat-count lines / no door-key-gate metaphors / no `reality bending` / no medical claims / no guaranteed dates or receipt.

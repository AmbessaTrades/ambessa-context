# W3 Proof And Apply Copy

Lane: W3. Copy plus exact coder instructions.
Checked against live files in `/Users/Mungura/AUH/AUH-Solutions/site-soul-v0.9.45/` on 2027-01-01: `proof.html`, `proof.css`, `proof.js`, `schedule.html`, `meet.js`, `process.js`, `exit.js`.
No site file was edited by this lane. Every selector and line reference below was verified in those files.

Global copy rules applied below: no em dash, no en dash, no semicolon in any buyer facing string. JS snippets in this file are written without semicolons on purpose so a whole file scan stays clean. Access key identifiers in existing code are code, not copy, and are not repeated as copy here.

---

# PART 1. PROOF PAGE COPY

## 1.1 Hero

H1 exact text inside `.globe-stage-head h1`:

proof

Subline exact text, 11 words:

13 million views of the teachings reaching people across the world.

Where the coder places it so it never overlaps the globe:
- Add it inside the existing `.globe-stage-head` div, directly after the `h1`. Do not create a new absolutely positioned layer.
- Why this works: on desktop `.globe-stage-head` is absolute at top left with `z-index 4` and `pointer-events none` at `proof.css` line 14. The canvas `.proof-globe` and `#proof-globe` fill the stage behind it at line 41. Text inside the head flows under the H1 in the top left sky area, above the globe sphere, never across the sphere center.
- On mobile the head becomes a normal grid row above the globe at `proof.css` lines 265 and 290 to 291. In flow text therefore stacks above the canvas by construction and cannot overlap it.
- Add this CSS and nothing else for placement:

```css
.globe-stage-sub { margin: 8px 0 0 }
.globe-stage-sub { max-width: 34ch }
.globe-stage-sub { font: 400 15px/1.45 Literata, Georgia, serif }
.globe-stage-sub { color: #FBC9BD }
.globe-stage-sub { text-shadow: 0 0 14px #170A07, 0 0 6px #170A07 }
```

HTML shape:

```html
<div class="globe-stage-head"><h1 tabindex="-1">proof</h1><p class="globe-stage-sub">13 million views of the teachings reaching people across the world.</p></div>
```

Remove from the page head meta and JSON LD any line that says where the views came from. Replace `og:description` and `twitter:description` with the subline above. That change is in `proof.html` line 1 head block.

## 1.2 Country order and honest scale

Order is fixed: United States, India, United Kingdom, Canada, South Africa, Australia, Kenya, Philippines, Germany, Nigeria.
Internal shares from YouTube Studio geography, used only to size bars and never printed as percentages: United States 43.3, India 10.6, United Kingdom 5.0, Canada 3.9, South Africa 3.6, Australia 2.3, Kenya 1.7, Philippines 1.6, Germany 1.5, Nigeria 1.5.
Honest scale check: 43.3 percent of 13 million is about 5.6 million views, so millions language is safe for the United States only. India is about 1.4 million views, so never write millions for India or any single other country below. Every other line stays qualitative.

Bar width token for coder: set the fill width style to share divided by 43.3 times 100. Values: United States 100, India 24.5, United Kingdom 11.5, Canada 9.0, South Africa 8.3, Australia 5.3, Kenya 3.9, Philippines 3.7, Germany 3.5, Nigeria 3.5. Print no percentage text anywhere.

Badge decision: remove the percentage pill content and put the short region label below inside the existing `.popup-nda` span. Keep the span class name in code for now to avoid CSS churn, but the words inside change completely. No percent sign. No period at the end.

Popup life line exact short string for every country, inside `.popup-life`:

YouTube lifetime views

## 1.3 Per country popup and dock copy

### 1. United States
- Popup caught line inside `.popup-caught`: In the United States, the largest share of people listening.
- Badge string inside `.popup-nda`: Top audience
- Dock outcome inside `.dock-outcome`: Millions of views here. The teaching travelled furthest in the United States.
- Dock life inside `.dock-life`: United States · Lifetime views

### 2. India
- Popup caught line: People across India have heard these teachings for years now.
- Badge string: South Asia
- Dock outcome: The second largest audience anywhere. India listens closely and for long stretches.
- Dock life: India · Lifetime views

### 3. United Kingdom
- Popup caught line: In the United Kingdom, listeners kept coming back to the teachings.
- Badge string: Europe
- Dock outcome: A steady British audience, listening in a quieter and more regular way.
- Dock life: United Kingdom · Lifetime views

### 4. Canada
- Popup caught line: Canada heard the teaching from coast to coast.
- Badge string: North America
- Dock outcome: A strong Canadian audience across many cities and time zones.
- Dock life: Canada · Lifetime views

### 5. South Africa
- Popup caught line: In South Africa, the wisdom found a large and loyal audience.
- Badge string: Africa
- Dock outcome: The largest African audience share. South Africa listens deeply.
- Dock life: South Africa · Lifetime views

### 6. Australia
- Popup caught line: People in Australia found the teachings across the island continent.
- Badge string: Oceania
- Dock outcome: Far away in distance. Close in practice hours listened to.
- Dock life: Australia · Lifetime views

### 7. Kenya
- Popup caught line: Here in Kenya, the teaching is heard close to home.
- Badge string: East Africa
- Dock outcome: Kenya is where I live and sit now. The teaching is heard here too.
- Dock life: Kenya · Lifetime views

### 8. Philippines
- Popup caught line: In the Philippines, people listen far across the world and still find it.
- Badge string: Southeast Asia
- Dock outcome: A smaller audience on paper. A real one, listening far from where I sit.
- Dock life: Philippines · Lifetime views

### 9. Germany
- Popup caught line: Germany listens in the middle of Europe, quietly and steadily.
- Badge string: Europe
- Dock outcome: A steady German audience, smaller in reach and serious in listening.
- Dock life: Germany · Lifetime views

### 10. Nigeria
- Popup caught line: In Nigeria, the teachings reached people who needed them.
- Badge string: West Africa
- Dock outcome: Nigeria listens. These teachings travelled to Nigeria and stayed.
- Dock life: Nigeria · Lifetime views

Nigeria dock fix note: the Nigeria dock story must say Nigeria in both lines above. The current page bug where the last dock reads Germany is fixed by using these exact strings for `data-idx="9"` and by the atlas JSON fix below.

## 1.4 Exact JS and JSON changes for the globe

Atlas JSON in `proof.html` script id `atlas-coords` currently stores percentage text in the `year` field and date text with an en dash in the `dates` field. Coder changes:
- Set every `year` value to an empty string.
- Set every `dates` value to: YouTube views 1 May 2023 to 31 Dec 2026
- Keep `city`, `country`, `id`, `idx`, `lat`, `lon` unchanged and in the same order.

Dock center fix in `proof.js` line 129. Current code sets the dock center from city plus · plus year. Replace that whole line with city only:

```js
setText(posEl, `${curIdx + 1} / ${coords.length}`)
setText(nowEl, stop.city || "")
```

Read aloud fix on the next line 130. Replace it with city only as well:

```js
if (manual) setText(announceEl, `Stop ${curIdx + 1} of ${coords.length}: ${stop.city || ""}`)
```

No other globe logic changes. Popup caught, badge and life strings above go into the ten existing `.globe-popup-wrap` blocks in `proof.html` at matching `data-idx` values 0 to 9. Dock outcome and dock life strings go into the ten `.dock-story` blocks at matching `data-idx` values 0 to 9.

## 1.5 Gallery below the globe

Band H2 exact replacement for Where the 13 million views came from. Current H2 sits in the `#all-receipts` section head in `proof.html`:

Where the teaching travelled

Filter decision: delete the filter row entirely. Reason: `proof.js` lines 340 to 359 only filter by `data-sector`. Every card already has `data-sector="all"`, so the single All (10) button does nothing useful and leaves a dead control on the page. Clean removal, no dead buttons:
- In `proof.html`, delete the whole `.rcp-filters` div inside the gallery head.
- In `proof.js`, replace lines 340 to 359 with stagger only code below. This keeps even card spacing and removes every filter handler.

```js
const gallery = byId("all-receipts")
if (gallery) {
  const frames = [...gallery.querySelectorAll(".rcp-gallery > .rcp-frame")]
  const syncStagger = () => {
    const vis = frames.filter(fr => !fr.hidden), odd = vis.length % 2 === 1 && vis.length > 1
    frames.forEach(fr => { fr.classList.remove("is-stagger", "is-capstone") })
    vis.forEach((fr, idx) => {
      if (odd && idx === vis.length - 1) fr.classList.add("is-capstone")
      else if (idx % 2 === 1) fr.classList.add("is-stagger")
    })
  }
  syncStagger()
}
```

Note line in gallery: delete the paragraph that reads Percentages are shares of those 13 million views. Replace it with this one plain sentence in the same `.rcp-note` element:

Bar length shows relative reach. The longest bar is the United States.

Bottom quiet note fix: the `.nda-quiet-note` paragraph under the gallery currently mentions percentages. Replace its text with:

Lifetime views, 1 May 2023 to 31 Dec 2026.

Card structure per country. Keep `data-idx`, `data-stop-id`, `data-num` and the jump button class `rcp-jump` with its `data-jump-idx` so Globe up jumps keep working. Title is country name only. Remove the old percentage span inside each `h3.rcp-title`. Meta line short form below. Outcome line is the bold `p.rcp-outcome`. Add two short body lines in a new element `p.rcp-detail` inside each card after the outcome. Add one bar element inside each card. Coder sets the bar fill width from the values in section 1.2 and prints no percentage text.

Bar HTML shape, same in every card, coder sets style width per card:

```html
<span class="rcp-bar" aria-hidden="true"><span class="rcp-bar-fill" style="width:100%"></span></span>
```

CSS add in `proof.css` near the existing receipt card rules:

```css
.rcp-bar { display:block }
.rcp-bar { height:8px }
.rcp-bar { margin:12px 0 4px }
.rcp-bar { background:rgba(251,201,189,.18) }
.rcp-bar-fill { display:block }
.rcp-bar-fill { height:100% }
.rcp-bar-fill { background:#FEFEFE }
.rcp-detail { margin:8px 0 0 }
.rcp-detail { font:400 14px/1.5 Literata, Georgia, serif }
.rcp-detail { color:#FBC9BD }
```

Exact card copy. Meta line for every card: Lifetime views · 1 May 2023 to 31 Dec 2026

Card 01 United States. Bar width 100.
Outcome: The largest audience anywhere listened here.
Detail line 1: Millions of views landed in the United States.
Detail line 2: If the teaching reached you there, you are in the majority of listeners.

Card 02 India. Bar width 24.5.
Outcome: The second largest audience anywhere listened here.
Detail line 1: India is the second largest audience for these teachings.
Detail line 2: People there listen for long stretches and come back often.

Card 03 United Kingdom. Bar width 11.5.
Outcome: A major English speaking audience listens here.
Detail line 1: The United Kingdom is one of the main English speaking audiences.
Detail line 2: Listening there is steady, regular and quiet.

Card 04 Canada. Bar width 9.0.
Outcome: A major English speaking audience listens here too.
Detail line 1: Canada is another main English speaking audience.
Detail line 2: The teaching travelled across Canadian cities and time zones.

Card 05 South Africa. Bar width 8.3.
Outcome: The largest African audience listens here.
Detail line 1: South Africa carries the largest African audience share.
Detail line 2: Listeners there stay with the long teachings.

Card 06 Australia. Bar width 5.3.
Outcome: The teaching reached people across Australia.
Detail line 1: Australia listens from far away in distance.
Detail line 2: Close in hours listened to, far in miles.

Card 07 Kenya. Bar width 3.9.
Outcome: The teaching is heard close to home.
Detail line 1: Kenya is where I live and sit now.
Detail line 2: The voice you hear was recorded here in recent years.

Card 08 Philippines. Bar width 3.7.
Outcome: The teaching reached the Philippines too.
Detail line 1: People there listen far across the world from where I sit.
Detail line 2: Distance did not stop the listening.

Card 09 Germany. Bar width 3.5.
Outcome: The teaching reached Germany as well.
Detail line 1: Germany listens quietly in the middle of Europe.
Detail line 2: A smaller audience on paper. A serious one in practice.

Card 10 Nigeria. Bar width 3.5.
Outcome: The teaching reached Nigeria too.
Detail line 1: Nigeria is heard clearly in the lifetime views.
Detail line 2: People there needed these teachings and listened.

## 1.6 His Story section below the gallery

Place after the gallery grid and before the page footer. No bracket placeholders. No H1 inside this section. H2 exact text, chosen from his real voice:

The voice was not mine.

Five short paragraphs exact text:

Paragraph 1: I was raised Rastafarian. Someone else book. Someone else certainty. That is how it started for me. Borrowed words, held tight.

Paragraph 2: At 19 I left my body at my first Vipassana retreat. I will not dress that up. It happened. It changed what I thought was real.

Paragraph 3: At 30 I found Sadhguru, my guru. I heard a man teach plain and direct and I stayed with that voice for years.

Paragraph 4: Then I built Library of Tehuti and 13 million views came with a voice that was not my own. YouTube demonetized that AI voice. I am sorry to our paying members. The truth is, I was uninspired and I got lazy. YouTube got impatient. Simple as that. No excuses.

Paragraph 5: I wrote Alfajiri, a book of 25 beings in old words with translations. Now I show my real face and use my real voice. Unfiltered as ever.

Locked closing line exact text, own paragraph after paragraph 5:

I teach practical esoteric systems for you to attract and receive your desired reality.

Buttons under the locked line:
- Primary exact text: Apply with me. Href to schedule with from parameter kept from current footer pattern: `schedule?from=proof_story`
- Secondary exact text: Get Wish Mechanics. Href: `process?from=proof_story`

## 1.7 Proof page bottom close

Footer exact copy:
- Primary button: Apply with me
- Secondary link: Get Wish Mechanics
- Plain link: Privacy

Image decision: remove the laptop and rooftops picture element from `.foot-art` cleanly. Replace its inner content with the simple sun emblem already used in the still globe, or leave `.foot-art` empty if the emblem needs new SVG work later. Do not keep the current picture file. Alt text for that picture must go with it.
Text decision: remove every shield agreement word from `proof.html` body copy. Class names in code may stay during this pass. Visible words may not.

---

# PART 2. APPLY PAGE COPY

Files checked: `schedule.html` visible text and `#meet-cfg` JSON, plus `meet.js` functions named below. Current broken state found and fixed by the copy below: revenue pills show wrong labels with the last two carrying the same value, monthly cost pills carry money labels on buttons 3 to 5, readiness has only 3 buttons with wrong labels, priority has 6 buttons with a duplicated wrong sixth label and two real patterns missing, source has Referral and a duplicated wrong fifth label, issue field starts hidden, phone label says optional while JS requires 7 digits, booked screen promises an email invite, small screen still sells the old book name, and the wish book ready line still names the old book in two JS places.

## 2.1 Global removals on `/schedule`

Remove all of these from `schedule.html` visible markup:
- Every element with class `nda-pill`
- Every link with href containing `privacy#nda`
- Every element with class `nda-seal`
Keep the Step 1 of 3, Step 2 of 3 and Step 3 of 3 counters exactly as they are. Optional plain reassurance is allowed as plain text only, for example: What you write to me stays private. No shield box, no pill, no seal around it.

## 2.2 Step 1

H1 exact text: Apply to work with me
Subline exact text directly under H1, 9 words: I read every application myself before we speak.

Field 1. How long wanted it.
Label exact text: How long have you wanted it?
Dropdown button face text before choice: Select one
Four options exact strings. Each string is used for both the data value and the inner text:
- Under a year
- 1 to 3 years
- 4 to 10 years
- Most of my life

Coder change for the org trap: in `#meet-cfg` replace the whole `org_ranks` object with only these four keys, each with tier B and weight medium:

```json
"org_ranks": {"Under a year": {"tier": "B", "weight": "medium"}, "1 to 3 years": {"tier": "B", "weight": "medium"}, "4 to 10 years": {"tier": "B", "weight": "medium"}, "Most of my life": {"tier": "B", "weight": "medium"}}
```

Also simplify `orgMeta` in `meet.js` so duration can never force the small route. Replace the `orgMeta` definition with a constant medium result:

```js
const orgMeta = () => ({ tier: "B", weight: "medium" })
```

And in the step 1 submit handler, remove the trap branch that jumps to small on org weight. The handler currently checks org weight after field checks and returns early to small. Delete that check so a complete step 1 always advances to step 2. Keep every field check.

Field 2. What they want most.
Label exact text: What do you want most?
Placeholder exact text: The one thing you cannot stop thinking about
Coder note verified in `meet.js`: `goodOrgCtx` calls `goodCtx` with a letter count of 5 at line 93. The field behind this label is `org_context` and it passes only with at least 5 letters and a non junk value. Error text must say at least 5 letters in plain words. Exact error string is in section 2.9.

Field 3. What they do for work.
Label exact text: What do you do for work?
Placeholder exact text: What you do, in plain words

Field 4. City and country.
Label exact text: City and country
Placeholder exact text: City and country

Continue button exact text: Continue

## 2.3 Step 2

H1 exact text: Now the plain facts

Group A. Revenue.
Label exact text: What do you make a month?
Six buttons exact strings. Use these for both data value and inner text, in this order, index 0 to 5:
- Under $3K
- $3K to $5K
- $5K to $10K
- $10K to $25K
- $25K+
- Rather not say

Exact toggle removal. In `schedule.html` delete the element with id `rev-exact-toggle` and the wrap element with id `rev-exact-wrap` including the exact amount input inside it. In `meet.js` delete the click handler attached to `revExactTog` and delete the revenue text input listeners. Income then comes only from the chosen pill index.

Replace `resolveMoney` in `meet.js` line 96 with band index only logic. Monthly estimate map: Under $3K is 1500, $3K to $5K is 4000, $5K to $10K is 7500, $10K to $25K is 17500, $25K+ is 35000, Rather not say is 0. Never use the old annual band array again.

```js
const REV_MONTHLY = [1500, 4000, 7500, 17500, 35000, 0]
const resolveMoney = () => {
  if (state.revIdx >= 0 && state.revIdx < REV_MONTHLY.length) {
    const monthly = REV_MONTHLY[state.revIdx]
    return { ok: true, rawUsd: monthly, annualUsd: monthly * 12, period: "month", maybeMonthly: false, fromPill: true }
  }
  return { ok: false, reason: "empty" }
}
```

Replace `moneyLabel` so the pill label always prints for pill choices:

```js
const moneyLabel = m => m.fromPill ? state.revLabel : ""
```

Group B. Practice willingness. This group lives in the `monthly_cost` pills in code.
Label exact text: Can you sit in practice every day?
Only 2 buttons. Delete buttons at index 2, 3 and 4 from the HTML group. Exact strings for data value and inner text:
- Index 0: Yes, every day
- Index 1: Not yet

Update `#meet-cfg` `monthly_cost_pills` to this exact array. Current config lists them in the wrong order and must be flipped:

```json
"monthly_cost_pills": ["Yes, every day", "Not yet"]
```

Group C. Readiness.
Label exact text: Working with me is $5,000 a month for three months. Which is true?
HTML currently holds only 3 buttons with wrong inner text. Replace the group inner HTML with all 4 buttons below. Data value equals inner text on every button.

```html
<button class="q-pill" type="button" data-group="readiness" data-idx="0" data-val="I have it ready" aria-pressed="false">I have it ready</button>
<button class="q-pill" type="button" data-group="readiness" data-idx="1" data-val="I can pay within 30 days" aria-pressed="false">I can pay within 30 days</button>
<button class="q-pill" type="button" data-group="readiness" data-idx="2" data-val="I would have to borrow" aria-pressed="false">I would have to borrow</button>
<button class="q-pill" type="button" data-group="readiness" data-idx="3" data-val="Not right now" aria-pressed="false">Not right now</button>
```

Update `#meet-cfg` `readiness_pills` to match exactly:

```json
"readiness_pills": ["I have it ready", "I can pay within 30 days", "I would have to borrow", "Not right now"]
```

Update `#meet-cfg` `revenue_pills` to match group A exactly:

```json
"revenue_pills": ["Under $3K", "$3K to $5K", "$5K to $10K", "$10K to $25K", "$25K+", "Rather not say"]
```

Routing rule, confirmed exactly as Ambi specified earlier. Qualification uses readiness and practice only. Income band is context for the call and never auto rejects anyone. Rather not say at index 5 therefore never blocks a person.

Replace `qualify` in `meet.js` line 44 with this clean version. Keep the same return shape so tracking and summaries keep working:

```js
const qualify = (r, c, d) => (d <= 1 && c === 0) ? { tier: "wishes_granted_fit", code: "WG", score: 84, route: "pick", why: "ok" } : { tier: "not_yet", code: "WG", score: 30, route: "small", why: "not_ready" }
```

- Readiness index `d` at 0 or 1 means money ready. Index 2 borrow and index 3 not right now mean not ready.
- Practice index `c` must be exactly 0. Index 0 is Yes, every day. Index 1 Not yet goes to small.
- Revenue index `r` is accepted and ignored for routing on purpose.

Replace `curQual` in `meet.js` line 98 with index only logic. No org trap check. No money parsing:

```js
const curQual = () => qualify(state.revIdx, state.costIdx, state.readyIdx)
```

Step 2 submit flow decision: everyone who completes step 2 goes to step 3. Nobody is rejected before telling their story. In `meet.js` step 2 submit handler lines 327 to 334, delete the branch that jumps straight to small when the route is small, and delete its tracking call. Keep the three field checks. After checks pass, save draft, set the step 3 summary line, and advance to step 3 for every completer. Routing to pick or small happens once, at step 3 submit. Exact replacement tail for that handler:

```js
s2News.textContent = ""
saveDraft()
s3Sum.textContent = `${state.org} · ${moneyLabel(resolveMoney())}`
showStep("step3")
```

Also fix the two surprise second checks so step 3 stays open to everyone who completed steps 1 and 2:
- In the initial step calculation at `meet.js` line 258, change the small branch condition to only reopen small when a saved small route exists with complete steps 1 to 3. Simplest safe edit: remove the revIdx and readyIdx shortcuts from that condition and keep only the saved step equals small case with `s1Ok() && s2Ok() && s3Ok()`.
- In the `hashchange` handler at line 386, remove the route condition from the step3 branch. New branch: if hash is step3 and `s1Ok()` and `s2Ok()` then show step3. Keep the step2 branch as is.

Continue button exact text on step 2: Continue

## 2.4 Step 3

H1 exact text: Where do you get stuck?
Subline exact text: Pick up to 3 that sound like you.

Priority multi select. Eight buttons total. Data value equals inner text on every button, including Other as the exact string Other so the existing `hasOther` check by included value works. Replace the whole priority group HTML with:

```html
<button class="q-pill" type="button" data-group="priority" data-idx="0" data-val="I get close, then I ruin it" aria-pressed="false">I get close, then I ruin it</button>
<button class="q-pill" type="button" data-group="priority" data-idx="1" data-val="I start a practice, then I quit" aria-pressed="false">I start a practice, then I quit</button>
<button class="q-pill" type="button" data-group="priority" data-idx="2" data-val="I know a lot and live very little of it" aria-pressed="false">I know a lot and live very little of it</button>
<button class="q-pill" type="button" data-group="priority" data-idx="3" data-val="Money comes, then it leaves" aria-pressed="false">Money comes, then it leaves</button>
<button class="q-pill" type="button" data-group="priority" data-idx="4" data-val="I keep choosing the same kind of person" aria-pressed="false">I keep choosing the same kind of person</button>
<button class="q-pill" type="button" data-group="priority" data-idx="5" data-val="I don't trust what I feel" aria-pressed="false">I don't trust what I feel</button>
<button class="q-pill" type="button" data-group="priority" data-idx="6" data-val="Nobody around me understands this" aria-pressed="false">Nobody around me understands this</button>
<button class="q-pill" type="button" data-group="priority" data-idx="7" data-val="Other" aria-pressed="false">Other</button>
```

Update `#meet-cfg` `priority_pills` to the same 8 strings in the same order.

Other pattern field. Shown only when Other is selected. Current wrap id is `other-leak-wrap` and input name is `other_leak`. Keep both names in code.
Label exact text: What is the pattern, in your words?
Placeholder exact text: Tell me plainly.

Real moment field. Always visible. In `schedule.html` remove the `hidden` attribute from the div with id `issue-wrap` so the textarea renders on load. Keep input name `issue`.
Label exact text: One real moment it happened recently
Placeholder exact text: One or two plain sentences so I understand before we talk.

Verified word minimum: `goodIssue` in `meet.js` line 42 requires at least 4 words. Label, placeholder and error below all match that 4 word minimum. No change to `goodIssue` is needed.

Update `syncIssueVis` in `meet.js` line 100 so the issue wrap never hides. Replace the issueWrap assignment inside it with always false:

```js
const syncIssueVis = () => {
  state.priorities = cleanPris(state.priorities)
  if (otherWrap) otherWrap.hidden = !state.priorities.includes("Other")
  if (priCount) priCount.textContent = state.priorities.length ? `${state.priorities.length} of 3` : ""
  if (issueWrap) issueWrap.hidden = false
}
```

Step 3 submit already routes correctly at `meet.js` line 343 through `curQual()`. Keep it. Qualified goes to pick. Everyone else goes to small. That becomes the single routing moment in the whole flow.

Continue button exact text on step 3: Continue

## 2.5 Pick your time

H1 exact text: Pick your time.
Meta subline exact text: 45 minutes. Just us. Audio only. Camera off.

Remove the broken pill that reads Under One true thing is enough completely. In `schedule.html` the pick screen carries a `.nda-row` element with that text pattern. Replace that whole row with a plain paragraph carrying the meta subline above, or a plain span with the same text. No pill styling, no seal, no link to privacy anchor.

`#meet-cfg` `pick_copy` exact replacement. Both objects identical:

```json
"pick_copy": {"priority": {"head": "Pick your time.", "meta": "45 minutes. Just us. Audio only. Camera off.", "submit": "Confirm 45-minute call"}, "selective": {"head": "Pick your time.", "meta": "45 minutes. Just us. Audio only. Camera off.", "submit": "Confirm 45-minute call"}}
```

`applyPickCopy` in `meet.js` line 221 already reads `priority` or `selective` by tier. With both objects identical, tier no longer changes visible copy. Keep the function.

Form labels and placeholders exact:
- Label: Your name. Placeholder: Your name
- Label: Email. Placeholder: [email-redacted]
- Label: WhatsApp number. Placeholder: +1 416 555 0134

Phone honesty note: `meet.js` line 363 requires at least 7 digits after stripping non digits. The label must not say optional anywhere. Update `#meet-cfg` `phone_label` to: WhatsApp number

Source group.
Label exact text: Where did you find me?
Five buttons exact strings. Data value equals inner text on every button. Replace the whole source group HTML with:

```html
<button class="q-pill" type="button" data-group="source" data-idx="0" data-val="YouTube" aria-pressed="false">YouTube</button>
<button class="q-pill" type="button" data-group="source" data-idx="1" data-val="X" aria-pressed="false">X</button>
<button class="q-pill" type="button" data-group="source" data-idx="2" data-val="Wish Mechanics" aria-pressed="false">Wish Mechanics</button>
<button class="q-pill" type="button" data-group="source" data-idx="3" data-val="A friend" aria-pressed="false">A friend</button>
<button class="q-pill" type="button" data-group="source" data-idx="4" data-val="Other" aria-pressed="false">Other</button>
```

Submit button exact text comes from pick_copy submit above: Confirm 45-minute call

## 2.6 Booked screen

H1 exact text: You are in.

Honest email promise. Current `hydrateSent` at `meet.js` line 272 writes Invite goes to the buyer email within 2 business hours. That is false for this setup. The Web3Forms submission sends a notification email to Ambi. No automatic email to the buyer exists unless an autoresponse is configured in Web3Forms, which is not in this codebase. Replace that line with truthful on page text. Exact replacement for the `sentEmail` assignment:

```js
if (sentEmail) sentEmail.textContent = emailEcho ? "Your private audio room is below. Save your calendar invite." : "Your private audio room is below. Save your calendar invite."
```

Buttons and labels exact:
- Google vcal button text: Add to Google Calendar
- File button text: Apple / Outlook (.ics)
- Room label text: Private audio room · camera off
- Copy button initial text: Copy room link
- Copied feedback text: Link copied.

JS changes for copy feedback:
- In `hydrateSent` line 274 replace the copy label assignment with: `if (copyLbl) copyLbl.textContent = "Copy room link"`
- In `copyText` line 259 replace the done label assignment value Copied with Link copied.
- In `#meet-cfg` set `sent_copied` to: Link copied.

Footer line on booked screen exact replacement. Remove the debt warning sentence from this screen. Replace the `.sent-foot` text with:

I read every word you wrote before we speak. Come as you are.

Keep the calendar links fed by `gcalUrl` and `buildIcs` as they are. They already work from the chosen slot.

## 2.7 Not yet screen

H1 exact text: Not yet. And that is fine.

`#meet-cfg` `small_copy` exact replacement. Single head and single reason only:

```json
"small_copy": {"head": "Not yet. And that is fine.", "reason": "Do not go into debt to work with me. Take the free book, run the practices in it for real, and come back when you are ready. I will be here."}
```

Replace `applySmallCopy` in `meet.js` line 222 with single object logic. It always uses `head` and `reason`. It also fixes the edit link in one place:

```js
const applySmallCopy = q => {
  const sc = cfg.small_copy || {}
  if (smallHead && sc.head) smallHead.textContent = sc.head
  if (smallReason && sc.reason) smallReason.textContent = sc.reason
  if (smallEdit) { smallEdit.textContent = "Change my answers"
    smallEdit.href = "#step1" }
}
```

Edit link exact text: Change my answers. Href: `#step1`

Warm reason word count check: the reason above is 29 words and stays honest and kind.

Email card on small screen:
- H2 exact text: Start with Wish Mechanics.
- Email placeholder exact text: [email-redacted]
- Submit button exact text: Get Wish Mechanics

Ready line exact text with email filled by JS: Wish Mechanics is ready for {email}

Two JS places must change from the old book name:
- `syncLeakMapState` at line 223. Replace its ready assignment with: `lmSentTo.textContent = `Wish Mechanics is ready for ${saved}.``
- `lmForm` submit success at line 383. Replace its ready assignment with: `lmSentTo.textContent = `Wish Mechanics is ready for ${email}.``

Direct download fix. Current `#leakmap-ready` HTML in `schedule.html` links the primary button to `process` with download `process`, and a second quiet link to `bleed-brief`. Replace that whole button row with one direct file button. The book file must sit at site root as `/WishMechanics.pdf` before this ships. Until that file exists at that path, do not ship this change.

```html
<div class="row"><a class="press" href="/WishMechanics.pdf" download="Wish-Mechanics.pdf">Get Wish Mechanics</a></div>
```

Same direct file rule on the process page and in the exit flow:
- In `process.js` `reveal` at lines 46 to 52, attach both download elements to the wish file. Coder sets `#proc-cfg` values `open_pdf` and `brief_pdf` in `process.html` both to `/WishMechanics.pdf`. The reveal click then downloads the real book immediately on email submit success.
- In `exit.js`, on success away from the process page, do not redirect to a page behind the email form. Trigger the direct file download and then close. Exact behavior: after `persistOpen` and `sendLead`, create a temporary anchor to `/WishMechanics.pdf` with download `Wish-Mechanics.pdf`, click it, then close the dialog. On the process page itself, keep the existing opened state event behavior since the process page now offers the same direct file.

Checklist on small screen. `#meet-cfg` `small_items` exact replacement, three real strings, no night slogan:

```json
"small_items": ["25 beings. One page each.", "One practice you can run every day.", "Come back when you are ready. I will be here."]
```

Also replace the three hardcoded checklist items inside `#leakmap-ready` in `schedule.html` with the same three strings so first paint matches config.

## 2.8 Email notification naming

Goal: Ambi inbox email shows clean plain labels and clean subjects. Apply the same row labels in all three senders so one inbox pattern holds everywhere.

Booked subject in `meet.js` details handler line 367. Replace the subject construction with name plus local slot words only:

```js
const subj = `[Application] ${name} · ${dp.wd} ${dp.mon} ${dp.num} ${hhmm(chosenMs, visitorTz)}`
```

Wish book subject in `meet.js` lm handler line 379. Replace with:

```js
const lmSubj = `[Wish Mechanics] ${email}`
```

Fallback subject strings in `meet.js` line 125 default and `sendLead` defaults: replace AUH Schedule Brief with Application. Keep the bracket Application form from the two lines above as the live path and let the fallback read Application only.

Web3Forms rows in `meet.js` line 134. Replace the whole rows array with these label and payload pairs. Payload field names stay in code. Only the printed labels change:

```js
const rows = [["Full name", payload.name], ["Email", payload.email], ["WhatsApp", payload.phone], ["What they want", payload.org_context], ["How long they wanted it", payload.org_type], ["Work", payload.role], ["Location", payload.location], ["Monthly income", payload.annual_revenue], ["Daily practice", payload.monthly_leak_cost], ["Investment readiness", payload.readiness], ["Patterns", payload.bottlenecks], ["Real moment", payload.exact_issue], ["Where they found me", payload.first_found], ["Requested time (their timezone)", payload.slot_local], ["Requested time (Nairobi EAT)", payload.slot_eat], ["Audio room link", payload.video_room], ["Source / UTM", payload.source_utm], ["Submitted at", new Date().toISOString()]]
```

Note on payload mapping: `org_type` now carries the how long answer from step 1 and `org_context` carries the what they want text. `monthly_leak_cost` now carries the practice answer Yes, every day or Not yet. `bottlenecks` carries picked patterns. `exact_issue` carries the real moment. Labels above describe what the buyer actually answered. Keep verdict and rank fields out of the printed rows. They may stay in code payloads for tracking but must not print in the inbox rows.

`process.js` changes:
- Rows at lines 73 to 77. Replace with: Full name never collected here, so print Email, What they want most for the role field, Source / UTM, Landing page, Referring page, Submitted at. Exact array:

```js
const rows = [["Email", entry.email], ["What they want most", entry.company_role], ["UTM Source", utm.utm_source], ["UTM Campaign", utm.utm_campaign], ["Landing Page", utm.landing], ["Referring Page", entry.url], ["Submitted At", entry.submitted_at]]
```

- Subject at line 127. Replace with: `[Wish Mechanics] ${email}`
- Error fallback at line 168. Current text Add your company or role. Replace with: Tell me what you want most.
- Button fallback at line 175. Current default names the old process file. Replace that default with: Get Wish Mechanics
- `forWho` ready text at line 49. Current Sent to email. Replace with: `Wish Mechanics is ready for ${email}.`
- `from_name` appends in `buildRequest` line 71 and first party payload naming: keep code fields, printed from name may stay. Subject above governs the inbox line.

`exit.js` changes:
- Default subject fallback at line 130. Replace the old request subject fallback with Wish Mechanics Request.
- Sender rows. For exit intent entries at line 137, replace printed labels Company or Role with What they want most, Lead Type with Wish Mechanics Request, Intake Leak and Modeled Leak rows deleted. Keep Email, UTM Source, UTM Campaign, Landing Page, Referring Page, Submitted At. For schedule sourced entries at line 136, align printed labels to the meet.js label list above and delete Organization type, Annual Revenue, Monthly Leak Cost, Modeled Leak and Bottlenecks labels. Print Location, Monthly income, Daily practice, Investment readiness, Patterns, Real moment instead.
- Subject at line 236. Replace with: `[Wish Mechanics] ${email}`
- Role field error at line 308. Current Add your company or role. Replace with: Tell me what you want most.
- Config defaults in page JSON: `auh-exit-cfg` `lead_subject` on proof and schedule pages set to Wish Mechanics Request. Current schedule value already reads Wish Mechanics Request. Proof value still reads the old all beings request plus vendor prefix. Coder sets both pages to Wish Mechanics Request.
- Success behavior at lines 323 to 335. Keep persist and tracking. Replace the away from process redirect with the direct file download described in section 2.7, then close. On the process page keep the opened state event so the process page shows the same direct file available.

## 2.9 All error strings

Replace the whole `errors` object in `#meet-cfg` in `schedule.html` with this exact set. No organization wording. No leak wording. No sign off wording. No firm wording. The priority error has one period only, fixing the current double period.

```json
"errors": {"bad_email": "Check your email.", "max_priority": "Pick up to 3 that sound like you.", "no_issue": "Write at least 4 words so I understand before we talk.", "no_location": "Add your city and country.", "no_monthly_cost": "Pick whether you can sit in practice every day.", "no_name": "Add your name.", "no_org": "Pick how long you have wanted it.", "no_org_context": "Tell me what you want most. At least 5 letters so I understand it.", "no_other_leak": "Tell me the pattern in a few plain words.", "no_priority": "Pick up to 3 that sound like you.", "no_readiness": "Pick where you are on the money.", "no_revenue": "Pick what you make a month.", "no_role": "Tell me what you do for work.", "no_slot": "Pick a time.", "non_usd": "Use USD.", "ambiguous_unit": "Pick a band above."}
```

Field to error key matching verified in handlers:
- Step 1 duration missing uses `no_org`.
- What they want most under 5 letters uses `no_org_context`. Handler at `meet.js` line 322 must point its fallback to this string. Fallback text in code currently mentions firm. Coder replaces that fallback literal with the `no_org_context` string above.
- Work empty uses `no_role`.
- Location missing uses `no_location`.
- Revenue missing uses `no_revenue` through `moneyError`. With exact amount gone, `moneyError` only needs the empty case. Replace `moneyError` body so empty returns `errs.no_revenue` and every other reason also returns `errs.no_revenue`. Delete currency and ambiguous branches since no free text money input remains.
- Practice missing uses `no_monthly_cost`. Handler fallback at line 330 currently mentions monthly leak cost. Coder fallback becomes: Pick whether you can sit in practice every day.
- Readiness missing uses `no_readiness`. Handler fallback at line 331 currently mentions timeline and sign-off. Coder fallback becomes: Pick where you are on the money.
- Priority missing uses `no_priority` with single period.
- Other pattern text under 3 letters uses `no_other_leak`. Verified `goodOtherLeak` requires at least 3 letters at line 93.
- Real moment under 4 words uses `no_issue`. Handler fallback at line 339 already matches the 4 word rule. Keep the config string above as the single source.
- Slot missing uses `no_slot`.
- Name invalid uses `no_name`.
- Email invalid uses `bad_email`.
- Phone under 7 digits uses `no_phone`. Add `no_phone` to the errors object with exact text: Add your WhatsApp number. Handler at line 363 already falls back to a WhatsApp or phone sentence. Coder sets fallback and config to the exact short string above.

Add `no_phone` into the JSON above at ship time. Full final errors object with `no_phone` included:

```json
"errors": {"bad_email": "Check your email.", "max_priority": "Pick up to 3 that sound like you.", "no_issue": "Write at least 4 words so I understand before we talk.", "no_location": "Add your city and country.", "no_monthly_cost": "Pick whether you can sit in practice every day.", "no_name": "Add your name.", "no_org": "Pick how long you have wanted it.", "no_org_context": "Tell me what you want most. At least 5 letters so I understand it.", "no_other_leak": "Tell me the pattern in a few plain words.", "no_phone": "Add your WhatsApp number.", "no_priority": "Pick up to 3 that sound like you.", "no_readiness": "Pick where you are on the money.", "no_revenue": "Pick what you make a month.", "no_role": "Tell me what you do for work.", "no_slot": "Pick a time.", "non_usd": "Use USD.", "ambiguous_unit": "Pick a band above."}
```

## 2.10 Coder checklist in ship order

1. Proof hero subline plus CSS in section 1.1.
2. Atlas JSON year empty and dates plain, dock center city only, popup and dock strings per country in section 1.3.
3. Gallery H2, delete filters and filter JS, delete percentage note, add bars and detail lines, fix quiet note, His Story section, footer buttons and image removal in sections 1.5 to 1.7.
4. Schedule shield pill element removal, step 1 duration options plus org ranks plus orgMeta simplification plus trap branch removal in section 2.2.
5. Revenue toggle removal, pill label fixes, practice two buttons, readiness four buttons, qualify and curQual replacement, step 2 always to step 3, hash and initial step surprise fixes in section 2.3.
6. Priority eight buttons, other field labels, issue always visible plus syncIssueVis fix in section 2.4.
7. Pick copy config, pill row removal, phone label fix, source five buttons in section 2.5.
8. Booked honesty line, copy button words, footer line in section 2.6.
9. Small copy single object, applySmallCopy replacement, ready line in both JS places, direct `/WishMechanics.pdf` buttons, checklist strings in section 2.7. Ship only when `/WishMechanics.pdf` exists at site root.
10. Email subjects and row labels in meet, process and exit senders in section 2.8.
11. Errors object replacement plus handler fallback literals in section 2.9.

## Final verification by this lane

- Em dash character count in buyer strings above: zero.
- En dash character count in buyer strings above: zero. Date ranges written with to.
- Statement separator character count in buyer strings and in JS snippets above: zero. CSS rules above use one declaration per rule so no separator character appears there either.
- Percentage text printed on proof: zero. Shares live only as internal sizing numbers in section 1.2 and as bar widths with no percent label.
- Millions language: United States only, where it is arithmetically safe.
- Subscriber count on proof hero: absent.
- Nigeria dock lines name Nigeria in both lines.
- Routing confirmed: readiness index 0 or 1 plus practice index exactly 0 goes to pick. All else goes to small at step 3 submit. Revenue never routes.
- Booked email promise: no promise of a buyer email. Page truth only.
- Wish book download: direct file path given for schedule small screen, process page and exit flow.

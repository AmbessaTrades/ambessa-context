# Fusion Ha: why the drafts sound stiff, and how to rebuild the engine

31 December 2026

**Conclusion:** the engine starts with a shape and asks the model to fill it. With no real event supplied, the model fills the slots with the most likely words and invented details. Reverse the order: true event → opinion → real speech samples → draft → checks. Choose a shape last, or not at all.

**Evidence limit:** this is based on `Untitled.md`. I have not seen the running code, the rule files, the live prompt or the queue. Points marked *inference* need `lens-runtime-prompt.json` and 20 recent raw outputs to confirm.

## 1. Where it breaks

| Fault | Evidence in the transcript | Effect |
|---|---|---|
| Shape comes before thought | 70 stored templates; new posts begin as slots such as `[INNOCENT_TRIGGER_1]` and `[FAST_PAIN_LINE, 4-6 words]` | Different nouns, same post |
| Source posts are incomplete | Six of the seven tweet-derived templates are marked as cut off, but have finished skeletons | The ending, where the point usually lands, is guesswork |
| Copying goes too far | The Template 4 example keeps Kurtis Hanni's line "That's usually how it starts, though." word for word | Borrowed voice and a public copying risk |
| No fact check | The final draft says billing "misses 1 in 20" and cites "2 unapproved supplier rate bumps", with no source given | Specific-sounding fiction |
| Too many competing rules | 120 rules and 99 word swaps; rules disagree on `&`, lowercase and slang | The model plays safe (*inference*) |
| The proposed fix misses its limit | It says 10 rules or fewer, then keeps HI01-13, HD01-07 and two more: 22 | The same problem, smaller |
| Variety is cosmetic | 3 openers × 4 closes = 12 shapes; at two posts a day, all are used in six days | Readers learn the pattern |
| Repetition check is shallow | It compares word pairs across 15 posts | The same idea passes in new words |
| Tests check compliance | Draft A scored 12/12, then was called a "LinkedIn textbook" | Clean but dull drafts pass |
| Judges are simulated | The "$50M Chairman" and "$15M SMB Buyer" are AI personas | Their votes are opinions, not market evidence |
| Real voice is outvoted | The panel rejected Quote A, the sample described as "real Ambi" | The system removes the person it should sound like |

**About the 12GB:** the transcript shows rules and templates being used with stock models. It shows no fine-tuning run and no retrieval of dictation. A summary of someone's style is not their style. The data may be used elsewhere, but this document does not show it.

## 2. What each template family does wrong

| Family | Structural problem | Decision |
|---|---|---|
| Recovered-Cash Stack | Needs a real result; the example uses "usually uncovers $100K+" instead | Keep only with a sourced result |
| Incumbent Killshot | The original reports a switch that was made; the rewrite has no before-and-after | Keep only for a change actually made |
| Enemy in the Room | A stock villain and a predictable lesson | Use rarely, with a real test |
| Slow-Burn Drift | Close copy of one writer's rhythm | Retire |
| Cash-Lag Math | The arithmetic is useful | Keep; code checks the maths |
| Cadence Compression | An essay idea with no scene | Move to articles |
| Interesting Stat | Depends on a surprising, sourced number | Keep only with a source link on file |
| One-Breath Take | Closest to speech, but "actually wait" is scripted | Keep the length; ban the scripted interruption |
| Quote-tweets | "Watched this exact gap drain..." claims experience even when there is none | Require a matching event, or ask a question |
| Replies | One starts with "facts.", which the rule audit deletes | Drop templates; answer the actual post |
| Substack Note | Asks for a real moment from today, but nothing supplies one | Best starting point once events are logged |
| Substack Essay | Every piece ends in the same three-step check and pitch | Let the story decide the structure |

## 3. The replacement pipeline

### Step 1: Event bank

Nothing gets drafted without an event. A 30-second voice note is enough.

```json
{
  "id": "E-014",
  "what_happened": "",
  "exact_words_someone_said": "",
  "number": "",
  "number_source": "",
  "what_surprised_me": "",
  "what_i_think_it_means": "",
  "who_would_disagree": "",
  "privacy": "public | altered | private",
  "used_in": []
}
```

`what_surprised_me` and `what_i_think_it_means` must come from Ambi. If they are blank, the system asks one question and stops. `private` events never reach the drafting model.

### Step 2: Voice bank

Cut the dictation into 100-300 word passages. Tag each by mood (explaining, annoyed, joking, telling a story, arguing) and topic. Keep the original wording; remove names and private details.

For each draft, fetch five passages: three that match the mood and two that match the topic. **Never use generated posts as voice samples**, or the system learns from its own imitation.

### Step 3: Find the angle

Ask for eight possible points from one event, each using a different move:

1. The detail everyone else would skip
2. What the obvious explanation gets wrong
3. Who benefits from it staying broken
4. What Ambi got wrong at first
5. What the person said, and what they meant
6. A comparison from outside business
7. The awkward question it raises
8. The smallest version of the story

Discard any point that could have been written without the event. Compare the rest **by meaning** with the last 60 posts, and drop near-repeats. Ambi picks one from the top three. That choice is also useful training data.

### Step 4: Draft without a template

```text
You are drafting a post for Ambi. Below are five passages of him talking.
Match how he moves between thoughts. Do not reuse his sentences.

EVENT: {event}
POINT: {chosen_angle}
VOICE: {five_passages}

1. Use only facts in EVENT. If a detail is missing, leave it out.
2. Make the one POINT.
3. Start at the most interesting moment.
4. Use words he would say aloud.
5. Stop when the point has landed. Do not add a lesson.
6. No pitch unless PITCH is yes. PITCH: {yes_or_no}
7. Any length up to {limit}. Do not aim for a set number of lines.
8. Do not imitate mistakes, hesitation or slang for effect.

Write three versions that differ in where they start and what they leave out.
```

### Step 5: Check in code

These use no prompt space:

- Every number, quote and named place appears in the event record
- No private event or client name
- Arithmetic is correct
- Banned phrases are flagged, not swapped automatically
- No long phrase copied from a source post
- Idea is not too close to the last 60 posts

Automatic word swaps should go. Changing words after drafting damages rhythm and can change meaning.

### Step 6: Ambi's edit is the score

Show two drafts. Ambi picks one, edits it or rejects both with a short reason. Store the before and after. Those pairs are better evidence of voice than another panel, and after a few hundred good ones, fine-tuning may be worth testing.

## 4. How "unpredictable" should work

Random formatting is not novelty. Vary four real things: the source event, the angle, the emotional temperature and the format. Choose the format from the material:

| Material | Natural format |
|---|---|
| One sharp line someone said | One-line post |
| A before and after | Two images or a short table |
| A sequence with a turn | Story post or Note |
| A calculation | Carousel or worked example |
| A disagreement | Quote-tweet or reply |
| Several linked events | Article |

Set a rule that no angle move repeats within five posts. Leave one post in five free of every format rule.

## 5. What to do with the current system

| Part | Action |
|---|---|
| 120 rules | Archive; use the eight in the prompt above |
| 99 swaps | Turn into review flags |
| 70 templates | Keep as a reference library, outside the drafting prompt |
| Mental models | Use only in Step 3, one at a time |
| Hormozi material | Use for offers and outreach, not voice |
| 12-point gate | Replace with the code checks and Ambi's choice |
| AI panel | Use to find objections, never to approve |

## 6. Prove it before rebuilding everything

Use 10 real events. For each, produce one post from the current engine and one from this pipeline, with the same model. Hide which is which.

1. Ambi marks each: "I'd post this", "needs work" or "not me".
2. Two people who know him guess which posts he wrote himself, with a few genuine ones mixed in.
3. Count unsupported facts in both sets.

**Move ahead if** the new pipeline wins at least 7 of 10 pairs and has zero unsupported facts. If it loses, inspect the voice passages and angles before adding any rule.

Judge the audience separately. With little reach, low views cannot tell you which voice is better. Use replies from relevant people, not likes.

## 7. Build order

1. Event form and voice bank, using 20-30 cleaned dictation passages
2. Angle and draft prompts
3. Fact, privacy and repetition checks
4. The 10-event blind test
5. Connection to the live queue, only if the test passes

**Needed first:** raw dictation passages, 10 real events and 20 unedited outputs from the current engine. **Then:** `lens-runtime-prompt.json` and the architecture file, to see where these changes fit. The templates and mental models can wait.

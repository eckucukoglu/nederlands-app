# Inburgering Quiz Question Quality Rubric & Calibration Manual (3-Level Scale)

## 1. Purpose & Anti-Anchoring Principle

This manual defines the authoritative **3-level quality rubric (`1`, `2`, `3`)** for evaluating all **1,600** questions in the Dutch civic integration (*inburgering*) quiz bank (`src/data/quiz/*.js`) across four required pedagogical dimensions:

1. **D1 — Educational Value (`öğreticilik`)**
2. **D2 — Explanatory Clarity (`açıklayıcılık`)**
3. **D3 — Learner Satisfaction on Both Correct & Incorrect Answers (`çözeni doğru da yapsa yanlış da yapsa tatmin etmesi`)**
4. **D4 — Suitability & Relevance for Dutch Civic Integration (`inburgering'e uygunluk`)**

### Mandatory Anti-Anchoring Rule

Evaluators (M3/M4) and the independent M5 Judge MUST score **every question from scratch** based solely on its live content (`questionNl`, `options`/`items`, `correctAnswer`/`acceptedAnswers`, `distractors`, `image` SVG if present, `audioText`, `hintTr`/`hintEn`, `explanationTr`/`explanationEn`) and **MUST NOT inherit or anchor on legacy `quality` values**.

Live inspection of the working tree confirms severe **batch-assignment bias** in legacy `quality`:

- **Legacy distribution across 1,600 items:** `quality: 1` = **0** (0.0%), `quality: 2` = **556** (34.75%), `quality: 3` = **1,044** (65.25%).
- **Provenance artifact, not pedagogical evaluation:**
  - `grammarTenses.js` (133), `grammarForms.js` (164), `dialoguesReading.js` (38), and all `154` `image_multiple_choice` / `image_fill_in` / `fill_in` items are **100% bulk-tagged `3`**, hiding textbook trivia (`sum_ch4_026`, `r3_voc_ch15_08`), 32–50 char bare-gloss explanations (`r3_voc_ch17_07`, `r3_voc_ch13_08`), verbatim digit copy-pastes (`r3_sum_ch8_02`, `q_read_r3_03`), and prompt-spoiled grammar (`r3_gr_pronsum_05`).
  - Conversely, `matchingDictionary.js` (26/26), `matchingQuestions.js` base (`167/172`), `irregularVerbs.js` (`120/132`), and `q_onclass_*` chapters contain bulk-tagged `2` items that include genuine Level `3` gems (`q_onclass_14_3`, `q_match_ch1_3_grammar`) alongside true Level `1` defects (`sum_ch1_151`, `q_irreg_mogen_i1`, `q_match_adv_016`, `q_match_dict_249`).

### Live Working Tree vs. Prior Reports

Always evaluate the **live working tree** in `src/data/quiz/*.js` and `public/images/quiz/*.svg`, not historical notes in `reports/teacher-e2e-feedback.md` or `reports/student-e2e-feedback.md`:
- Previously reported `[m2]` identical `explanationTr === explanationEn` (`0` items remain), `[MIN-5]` slash-grouped options (`0` items remain), `[MIN-2]` `r3_sum_ch8_03` duplicate matching chips (fixed), and `r3_voc_ch3_03` `acceptedAnswers` (fixed) are already resolved in the working tree.
- Evaluate every question **as-is**: update **only** the integer `"quality"` field (`1`, `2`, or `3`). Never alter prompts, options, answers, explanations, hints, or file formatting.

---

## 2. Quiz Bank Inventory (1,600 Questions Across 11 Files & 5 Types)

| Source File | Batch | `multiple_choice` | `matching` | `image_multiple_choice` | `image_fill_in` | `fill_in` | Total | Legacy `(1 / 2 / 3)` |
|---|---|---:|---:|---:|---:|---:|---:|---|
| `chapters1_5.js` | A | 230 | 10 | 10 | 10 | 3 | **263** | `0 / 102 / 161` |
| `chapters6_10.js` | A | 189 | 10 | 10 | 10 | 4 | **223** | `0 / 78 / 145` |
| `chapters11_15.js` | A | 126 | 10 | 10 | 10 | 14 | **170** | `0 / 30 / 140` |
| `chapters16_18.js` | A | 100 | 6 | 6 | 6 | 15 | **133** | `0 / 24 / 109` |
| `matchingQuestions.js` *(own items)* | B | 0 | 172 | 0 | 0 | 0 | **172** | `0 / 167 / 5` |
| `matchingDictionary.js` | B | 0 | 26 | 0 | 0 | 0 | **26** | `0 / 26 / 0` |
| `irregularVerbs.js` | B | 129 | 1 | 1 | 1 | 0 | **132** | `0 / 120 / 12` |
| `grammarTenses.js` | B | 117 | 4 | 4 | 4 | 4 | **133** | `0 / 0 / 133` |
| `grammarSyntax.js` | B | 130 | 4 | 4 | 4 | 4 | **146** | `0 / 9 / 137` |
| `grammarForms.js` | B | 140 | 6 | 6 | 6 | 6 | **164** | `0 / 0 / 164` |
| `dialoguesReading.js` | B | 35 | 1 | 1 | 1 | 0 | **38** | `0 / 0 / 38` |
| **Total** | **A+B** | **1,196** | **250** | **52** | **52** | **50** | **1,600** | **`0 / 556 / 1,044`** |

*(Note: `matchingQuestions.js` imports and spreads `matchingDictionary.js`, so `src/data/quiz/index.js` exports exactly `1,600` unique questions. All `107` image-bearing items—`52` `image_multiple_choice` + `52` `image_fill_in` + `3` `matching`—reference `97` unique SVG files in `public/images/quiz/`, with `0` missing files.)*

---

## 3. 4-Dimension × 3-Level Observable Rubric

Score each of the four dimensions `D1`, `D2`, `D3`, `D4` independently as an integer in `{1, 2, 3}` before applying the deterministic gating rules in Section 4.

| Dimension | Level `1` — Weak / Flawed | Level `2` — Solid / Functional | Level `3` — Exemplary / Exam-Ready |
|---|---|---|---|
| **D1. Educational Value**<br>*(`Öğreticilik`)* | - Tests textbook story/character plot trivia (`"Wie is Wilma?"`, `"Wat drinkt Susy?"`), trivial list memorization (top-10 surname), or non-Dutch proper-noun spelling (`Colombia`).<br>- Broken/incomplete Dutch prompt (`"Ik ___ vroeger van school naar huis."`).<br>- Trivial verbatim digit/code copy-paste from SVG/prompt (`35`, `24`, `10`) with zero Dutch production.<br>- Prompt/hint explicitly gives away the tested morpheme (`"met -'s"`).<br>- Encyclopedic definitions (`"rijk aan calcium"`), compound giveaways (`"sinaasappel-___"`), or severe multi-word option-length cue (`correctAnswer.length >= 20 && ratio >= 2.3×` paired with weak design).<br>- Unfair/broken answer key or duplicate matching glosses across slots (`ochtend`/`morgen`). | - Tests a valid, transferable A1/A2 vocabulary word, single grammar rule, verb form, or multi-step date/money extraction (`10 + 14 = 24`) with unambiguous answer keys.<br>- Includes clean thematic `matchingDictionary` sets, well-formed single-rule grammar drills, well-formed `irregularVerbs` drills, and verbatim `audioText` dictation when the sentence/explanation teaches real A2 structure.<br>- **Capped at `2` if:** single-fact/isolated label lookup (`bloemkool`, `pols`, `bagagedrager`, `€ 9,50`), verbatim 1-word `audioText` dictation, mechanical single-template `irregularVerbs`, or moderate multi-word option-length cue (`correctAnswer.length >= 20 && 2.0× <= ratio < 2.3×`). | - Tests **active discrimination, contrastive nuance, multi-rule synthesis, or unprinted inference/production**: e.g., contrasting confused forms (`omdat/want`, `bedoelen/betekenen`, `op/in`, `of` + verb-final, `hoeven + niet + te`, `geen/niet/niets/nooit/niemand`), separable verb morphology (`uitgenodigd`), irregular plural/participle production from visual cues (`steden`), or multi-cue visual/audio comprehension (`27 april` + crown -> `Koningsdag`; 18°C vs 22°C -> `warmer`).<br>- Balanced distractors (no absurd options, no multi-word length cue `>= 2.0×`) or `matching` synthesizing **multiple distinct rules/realia cues** across `3–5` slots (`4` three-slot, `37` four-slot, and `209` five-slot items in the bank). |
| **D2. Explanatory Clarity**<br>*(`Açıklayıcılık`)* | - **Tautological restatement** (`"Wilma, Hans'ın partneridir."`, `"The floor plan labels Woonkamer as 35 m²."`).<br>- **Ultra-terse bare gloss** (either `explanationTr` OR `explanationEn` is `<= 55` chars and merely translates the word/answer without rule, usage, or contrast, e.g., `"'douchen' means to take a shower."`, `"'verkouden' means having a cold."`).<br>- Identical `explanationTr` and `explanationEn`.<br>- Mechanical `irregularVerbs` boilerplate omitting principal parts **when paired with** an incomplete/broken prompt.<br>- `matching` explanation with identical glosses for 2 slots (`'ochtend' (sabah), 'morgen' (sabah)`). | - Accurately states **what** the answer means or **which single rule** applies in **both** `explanationTr` and `explanationEn` (e.g., plural `-e`, `'t kofschip`, principal parts `lijken - leek / leken - geleken`, clean glosses for all `3–5` `matching` items).<br>- **Capped at `2` (Disqualifier #2) if:** explains *what* without *why*/governing rule (e.g., omits `-er + dan` in `r3_gr_comp_04` or `hebben + voltooid deelwoord` in `q_irreg_r3_03`), `matching` lists only word-pair glosses or telegraphic tags without rationale (`r3_gr_wo_03`, `q_irreg_r3_04`), **or** one language is much thinner than the other (e.g., `r3_voc_ch9_01` `expEn` 51 chars naming only 1 of 4 arrows). | - Concise, beginner-accessible **in BOTH TR and EN** (Min-Rule) explaining **both the "what" and the "why"**:<br>  - Explicitly names the governing rule, morphological class, cultural norm, or reading cue **anchored to the prompt/visual**.<br>  - Contrasts confused alternatives or blocks the primary trap (`hoeven + niet + te`, `op` vs `in`, irregular plural `de stad -> steden`, `Zij` plural vs `zij kookt`).<br>  - For `matching`, gives the distinct rule rationale or distractor rejection per slot rather than a flat word list or telegraphic parenthetical tags. |
| **D3. Learner Satisfaction — Right & Wrong**<br>*(`Doğru/Yanlış Tatmini`)* | - **Right:** feels trivial, arbitrary, mechanical, or like plot-memory recall.<br>- **Wrong:** merely asserts `"X is Y"` or `"In the dialogue..."` without teaching a rule or warning against a trap.<br>- Broken/unfair `acceptedAnswers`, spoiled prompt (`met -'s`), mismatched task (`"bij de bestelling"` tested via encyclopedic trivia), or `<= 55`-char bare-gloss explanation leaving the learner empty-handed. | - **Wrong:** clears up the correct meaning or single rule accurately.<br>- **Right:** confirms accuracy cleanly, **but** feels routine/textbook-isolated or omits explicit secondary-trap contrast (e.g., `r3_gr_art_05` names irregular plural `steden` clearly without spelling out `*stads`/`*staden`, scoring `D3=2` without triggering a Hard Disqualifier).<br>- **Capped at `2` (Disqualifier #3 or #2) if:** any distractor is comical/absurd (letting a student win by joke elimination) or the explanation omits the governing rule/misconception diagnosis. | - **Right:** delivers a genuine mastery payoff—a civic norm, practical survival rule, high-value linguistic contrast, or decoding authentic NL realia/audio.<br>- **Wrong:** immediately diagnoses the learner's likely misconception or exam trap (`15:00` vs `20:00`, `geuitnodigd` vs `uitgenodigd`, `Hij belde` vs `belde hij`, `mogen` vs `hoeven`, `op` vs `in`) so the learner leaves smarter. |
| **D4. Inburgering Suitability**<br>*(`Inburgering'e Uygunluk`)* | - Textbook-internal plot/character recall (`Hans`, `Wilma`, `Susy`, `Amira` country trivia) useless on DUO exams.<br>- Incomplete/unnatural Dutch sentence slots.<br>- Artificial encyclopedic trivia (`"rijk aan calcium"`, `"gerst en hop"`). | - Core A1/A2 Dutch vocabulary, morphology, or syntax useful for *inburgering*, framed without named NL civic/institutional realia:<br>  - **Disqualifying (`Disqualifier #6` -> max `2`):** Isolated single-rule sentence drills (`"Hij heeft twee ___ auto's."` in `q_adj_018`), dictionary-definition prompts (`matchingDictionary`), or repetitive single-template `irregularVerbs` drills.<br>  - **Non-disqualifying everyday framing (`D4=2`, still eligible for `3` if `S >= 10` and 0 Disqualifiers):** Natural everyday-life Dutch (e.g., `q_onclass_2_3`: `"___ maandag heb ik les, maar ___ juli ga ik op vakantie."`) whose only limitation is lacking a named civic/institutional setting. | - Mirrors **authentic DUO Inburgering A2 (`Lezen`, `Luisteren`, `Schrijven`, `Spreken`, `KNM`)** or real NL civic/daily life:<br>  - Named NL civic & daily-life realia (`gemeente` forms/`tussenvoegsel`, `huisarts`/HAP `088` vs `112`, *Kijkwijzer*, `NS` boards, dental clinic *Spreken*, *Buurthuis*, Randstad map, retail receipts, parking signs, or `Koningsdag`); **OR**<br>  - **Multi-rule `matching` (`3–5` slots) or polite pragmatics** placing **3+ distinct, transferable A1/A2 communicative syntax/negation/pragmatic rules** inside natural everyday NL social, travel, or service scenarios (e.g., `q_match_ch1_3_grammar`: Amsterdam travel, break time, living in NL, party invite, restaurant hours; `r3_gr_wo_03`: cycling to market, Dutch at home, family in NL, Friday fish; `q_onclass_14_3`: ticket-machine inquiry). |

---

## 4. Unified Scoring, Aggregation & 3-Gate Decision Guide

For every question, assign integer scores `D1, D2, D3, D4 ∈ {1, 2, 3}` and compute:
- **`S = D1 + D2 + D3 + D4`** (`4..12`)
- **`minD = min(D1, D2, D3, D4)`**
- **`onesCount = count(D_i == 1)`**

Apply the **3-Gate Decision Procedure** under the **Strict Precedence Rule (`Step A -> Step B -> Step C`)**:

1. **Step A — Gate 1 (`quality: 1`):** If `S <= 6 || onesCount >= 2 || (D1 == 1 && D4 == 1)` (or any Gate 1 Trigger holds) -> assign **`quality: 1`**.
2. **Step B — Gate 2 Hard Disqualifiers (Strictly Override `S >= 10` -> `quality: 2`):** Even when `minD >= 2 && S >= 10`, if **ANY** of Hard Disqualifiers #1–#6 applies, it **strictly overrides** the dimensional sum and caps the item at **`quality: 2`** (`*(Gated)*`, as illustrated by Row #8 `q_onclass_10_3` `(2,3,3,3)=11`, Row #22 `r3_voc_ch12_03` `(3,3,2,3)=11`, Row #36 `r3_gr_past_04` `(2,3,2,3)=10`, and Row #37 `r3_gr_comp_04` `(3,2,2,3)=10`).
3. **Step C — Gate 2 Dimensional Threshold (`quality: 3` vs `2`):** When Gate 1 **and** all 6 Hard Disqualifiers are clear, assign **`quality: 3`** **iff** `minD >= 2 && S >= 10` (otherwise **`quality: 2`**).

### Gate 1 — Level `1` Triggers (`quality: 1`)

Assign **`quality: 1`** **IF AND ONLY IF** any of the following conjunctive conditions holds:

- **`S <= 6`**, **OR**
- **`onesCount >= 2`** (at least two dimensions score `1`), **OR**
- **`D1 == 1 && D4 == 1`** (lacks both educational value and *inburgering* suitability).

**Observable Level `1` Trigger Catalog** (each maps directly to the conjunctive rule above):
1. **Story / Character / Proper-Noun Trivia (`D1=1, D4=1` -> Gate 1):** Questions testing textbook characters/plots (`"Wie is Wilma?"`, `"Wat drinkt Susy?"`, top-10 surname list) or foreign proper-noun spelling (`r3_voc_ch15_08`: `Colombia`) without transferable A2/KNM skill.
2. **Bare-Gloss, Tautological, Identical TR/EN, or Broken Boilerplate Explanations (`D2=1, D3=1` -> `onesCount >= 2` -> Gate 1):**
   - Either `explanationTr` **OR** `explanationEn` (via Min-Rule) is an ultra-terse/tautological bare gloss (typically `<= 55` chars) that merely translates or restates the answer with no rule, context, or usage example (e.g., `r3_voc_ch17_07` `47/33`, `r3_voc_ch13_08` `96/32`, `sum_ch5_006` `32`, `r3_gr_pronsum_04` `48/50`).
   - `explanationTr.trim() === explanationEn.trim()`.
   - Mechanical `irregularVerbs` boilerplate lacking principal parts/usage insight **paired with** a broken/incomplete Dutch prompt (`q_irreg_mogen_i1`: `D1=1, D2=1, D3=1, D4=1`). *(Well-formed single-rule `irregularVerbs` items with clean prompts score `(2,2,2,2)=8` -> Level `2`.)*
3. **Trivial Copy-Paste or Prompt-Spoiled Morphology (`D1=1, D3=1` -> `onesCount >= 2` -> Gate 1):**
   - Copying a bare digit/code printed verbatim in the SVG or prompt with zero Dutch production (`r3_sum_ch8_02` `35`, `q_read_r3_03` `24`, `r3_voc_ch14_04` `10`).
   - Prompt or hint explicitly reveals the tested morpheme/form (`r3_gr_pronsum_05`: `"Vul de korte vorm met -'s in"` + SVG `"Maria"`).
   - Severe multi-word option-length cue (`correctAnswer.length >= 20 && ratio >= 2.3×`) combined with any second `1`-level defect (`D2=1`, `D3=1`, or `D4=1`).
4. **Broken Prompts, Duplicate/Encyclopedic Matching, or Unfair Keys (`onesCount >= 2` or `D1=1 && D4=1` -> Gate 1):**
   - Grammatically broken/incomplete Dutch prompt (`q_irreg_mogen_i1`).
   - `matching` with duplicate TR/EN glosses across slots + definition prompts (`q_match_dict_249`: `'ochtend' (sabah), 'morgen' (sabah)`).
   - `matching` with encyclopedic definitions + compound giveaways (`q_match_adv_016`: `"sinaasappel-___"`, `"calcium"`, `"gerst en hop"`).
   - Unfair `acceptedAnswers` rejecting valid forms visible in the SVG/prompt, or ambiguous/broken answer keys (`D1=1, D3=1`).

### Gate 2 — Level `3` Requirements, Hard Disqualifiers & `S = 10/11` Resolution (`quality: 3` vs `quality: 2`)

If Gate 1 did **not** trigger, assign **`quality: 3`** **ONLY IF** all three requirements hold:

1. **`minD >= 2`** (zero dimensions scored `1`), **AND**
2. **`S >= 10`** (at least two dimensions score `3` and zero score `1`), **AND**
3. **Zero Gate 2 Hard Disqualifiers** apply:
   1. **Single-Fact / Isolated Label Lookup or Pure Arithmetic** *(forces `D1 = 2` -> `2`)*: Tests only 1 standalone concrete noun, body-part label, or pure arithmetic sum (`bloemkool`, `pols`, `bagagedrager`, `€ 9,50`, `10 + 14 = 24`) without a grammar rule, collocation/idiom, multi-cue inference, or KNM norm. *(A minor non-structural `D1=2` nuance does not trigger #1.)*
   2. **Explanation Omits Governing Rule / Rationale or Uses Flat/Telegraphic Matching Lists** *(forces `D2 = 2` / `D3 = 2` -> `2`)*: Explains *what* the answer is without teaching the governing rule or *why* (e.g., `r3_gr_comp_04` omitting `-er + dan`; `q_irreg_r3_03` omitting `hebben + voltooid deelwoord`), uses flat word-pair glosses or telegraphic parenthetical tags without rationale in `matching` (`matchingDictionary`, `q_irreg_r3_04`, `r3_gr_wo_03`), or fails the Min-Rule with thin TR/EN (`r3_voc_ch9_01`). *(Does **not** trigger when both TR and EN clearly teach the governing rule and only minor non-essential polish—such as omitting self-evident distractor rejections—is absent, as in `r3_gr_art_05`.)*
   3. **Absurd Distractor or Multi-Word Option-Length Cue** *(forces `D3 = 2` or `D1 = 2` -> `2`)*: Any MC/`image_multiple_choice` option is comical/obviously impossible (`"gratis een hond huren"`, `"12 km file omdat de verwarming aan staat"`), **OR** `correctAnswer.length >= 20 && correctAnswer.length / avg(distractor.length) >= 2.0×` (e.g., `q_onclass_10_3` at `2.28×`; note `>= 2.3×` + another `1` triggers Gate 1 -> `1`).
   4. **Verbatim 1-Word `audioText` Dictation** *(forces `D1 = 2` -> `2`)*: In a `luisteren` `fill_in`, `audioText` speaks the exact missing target word inside a near-identical sentence frame (`16/17` audio `fill_in` items, e.g., `r3_gr_past_04`).
   5. **Mechanical Single-Template `irregularVerbs`** *(forces `D1, D2, D3 = 2` -> `2`)*: Uses the repetitive imperfectum/perfectum template without authentic communicative or contrastive mastery (`120/132` items).
   6. **Isolated Single-Rule Drill or Dictionary Framing** *(forces `D4 = 2` -> `2`)*: Lacks natural communicative/civic context because it is a dictionary-definition prompt (`matchingDictionary`), artificial drill, or isolated single-rule sentence slot (`q_adj_018`: `"Hij heeft twee ___ auto's."`). *(Does **not** trigger when an item uses natural everyday A1/A2 Dutch—such as `q_onclass_2_3`—whose only `D4=2` limitation is lacking a named municipal/NS/medical institution.)*

**When `S = 10` or `S = 11` Earns `quality: 3` (vs. `2 *(Gated)*`):**
Because Hard Disqualifiers #1–#6 target specific structural defects rather than *every* `2` score, an item with `S = 10` or `S = 11` (`minD >= 2`) **earns `quality: 3` whenever zero Hard Disqualifiers #1–#6 apply**—specifically when a dimension scores `2` only for non-disqualifying everyday-scenario scope (`D4 = 2` as in `q_onclass_2_3`: `(3,3,3,2)=11 -> 3`) or minor explanatory conciseness where the governing rule is still explicitly taught in both languages (`D3 = 2` as in `r3_gr_art_05`: `(3,3,2,3)=11 -> 3`). Conversely, if any Hard Disqualifier #1–#6 applies, Step B overrides `S >= 10` and caps the item at **`quality: 2`** (`*(Gated)*`). If Gate 1 passed and **either** `minD < 2`, `S < 10`, or **any** Hard Disqualifier applies -> assign **`quality: 2`**.

### Gate 3 — Borderline Tie-Breakers & Calibration Rules

1. **Min-Rule (Weakest Language & Weakest Dimension Cap):** Both `explanationTr` and `explanationEn` must independently clear the target level bar. A `96`-char TR explanation cannot rescue a `32`-char bare EN gloss (`r3_voc_ch13_08` -> `1`), and a rule-labelled TR explanation paired with a label-free EN list caps the item at `2` (`q_irreg_r3_04` -> `2`).
2. **Audit-Flag Caveat (No Blind Length Auto-Scoring):** Character-length thresholds (`<= 55` chars for explanations, `>= 20 && ratio >= 2.0× / 2.3×` for MC options) are **audit flags** triggering mandatory content inspection, **never** automated assignments:
   - Contrast `r3_voc_ch13_08` (`expEn` `32` chars: `"'verkouden' means having a cold."` -> generic bare gloss -> **`1`**) vs. `r3_voc_ch9_01` (`expEn` `51` chars: `"Red arrow number 3 points to the wrist ('de pols')."` -> diagram arrow lookup, valid `image_multiple_choice` -> **`2`**).
   - Contrast `sum_ch1_12` (`"jullie"` vs `"u"/"wij"/"zij"`, `correctAnswer.length = 6 < 20` -> natural pronoun paradigm, NOT a length cue) vs. `q_onclass_10_3` (`correctAnswer.length = 110 >= 20, ratio = 2.28×` -> genuine multi-word length cue -> capped at **`2`**).
3. **Format Neutrality:** Never promote an item to `3` solely because it has an SVG, `matching`, `fill_in`, or `audioText`. Conversely, **do not force artificial Level `1` quotas** onto `image_multiple_choice` (which has **0 clear Level `1` items** across all `52` questions).
4. **Number/Time Extraction (`image_fill_in`):**
   - Verbatim number printed directly on SVG (`35` m², Route `24`, `-10%` -> `10`) = **`1`**.
   - Multi-step date/money/table arithmetic without Dutch grammatical/KNM production (`r3_sum_ch7_02`: `10 + 14 = 24`) = **`2`**.
   - Visual inference/calculation **plus** unprinted KNM concept or Dutch grammatical production (`Koningsdag`, `hoeft`, `belde hij`, `gistermiddag`, `halve`, `rondje/drankje`) = **`3`**.
5. **Audio `fill_in` Rule:**
   - Verbatim dictation + bare `<= 55`-char gloss (`r3_gr_pronsum_04`, `r3_gr_fut_04`) = **`1`**.
   - Verbatim dictation + clear >=65-char grammar/usage explanation (`r3_gr_past_04`, `r3_gr_wo_04`) = **`2`**.
   - Non-verbatim listening comprehension/transformation (`r3_gr_comp_04`: audio `18°C` vs `22°C` -> `warmer`) = **`3`** if the grammar rule (`-er + dan`) is explicitly taught, or **`2`** if the explanation omits the rule (`r3_gr_comp_04` omits `-er + dan` -> **`2`**).

---

## 5. Type-Specific Calibration Rules (All 5 Question Types)

### 5.1 `multiple_choice` (`1,196` items)
- **Watch for:**
  - *Textbook trivia* (`sum_ch*` referencing *Hans, Wilma, Susy, Edit, Sam* dialogue plots or book lists) -> **`1`**.
  - *Ultra-short bare glosses* (`sum_ch*` `<= 55` chars without rule/distractor explanation) -> **`1`** if tautological/bare gloss (`sum_ch5_006`), **`2`** if it states a genuine single grammar rule clearly in an isolated single-rule sentence (`q_adj_018`: `"Hij heeft twee ___ auto's."` -> `D4=2`, Disqualifier #6 -> **`2`**).
  - *Everyday `D4=2` vs. isolated drill:* Clean contrastive items in natural everyday Dutch (`q_onclass_2_3`: `op maandag` vs `in juli`, `(3,3,3,2)=11`) score `D4=2` **without** triggering Disqualifier #6 and earn **`3`**, whereas single-rule isolated drills (`q_adj_018`) trigger Disqualifier #6 and stay **`2`**.
  - *Mechanical `irregularVerbs.js` (`120/132`)* -> default **`2`** when the sentence is natural and grammar is accurate; **`1`** if the prompt is broken/incomplete (`q_irreg_mogen_i1`); **`3`** only for authentic communicative/multi-cue items (`q_irreg_r3_05`). Non-template items giving 3–4 principal parts (`q_irreg_lijken_i1`) are **`2`** unless they also explain tense selection + real-life context (`3`).
  - *Option-length cues* -> inspect any item with `correctAnswer.length >= 20 && ratio >= 2.0×`: caps at **`2`** (`q_onclass_10_3`), or **`1`** if `>= 2.3×` + another `1`-level flaw.
  - *Underrated legacy `2` gems* (`q_onclass_*` with balanced distractors, contrastive rules, or polite pragmatics like `q_onclass_14_3`) -> promote to **`3`** when `minD >= 2`, `S >= 10`, and zero Hard Disqualifiers apply.

### 5.2 `matching` (`250` items)
- **Slot coverage (`3–5` slots):** All `250` `matching` items have `3–5` slots (`4` three-slot items: `r3_sum_ch11_02`, `r3_voc_ch12_02`, `r3_voc_ch13_02`, `r3_gr_ind_03`; `37` four-slot items; `209` five-slot items). A `3`-slot count is structurally valid and does **not** trigger Gate 1 or cap `D1`; evaluate on rule synthesis, explanations, and scenario framing.
- **Watch for:**
  - *`matchingDictionary.js` (`26` items):* All use flat word-pair glosses + dictionary framing (Disqualifiers #2 & #6 -> max **`2`**). Most are clean thematic vocabulary (`q_match_dict_239` -> **`2`**); demote to **`1`** if two slots share identical TR/EN glosses with definition-like prompts (`q_match_dict_249`).
  - *`matchingQuestions.js` base (`172` items):* Inspect `q_match_adv_*` / `q_match_extra_*` carefully—encyclopedic trivia + hyphenated compound giveaways (`q_match_adv_016`) + 5-word glosses are **`1`**. Conversely, multi-rule grammar synthesis in realistic everyday NL scenarios (`q_match_ch1_3_grammar`, legacy `2`!) and SVG realia matching (`q_match_r3_005`) earn **`3`**.
  - *Embedded `matching` (`52` items, all legacy `3`):* Multi-rule syntax/negation sets (`3–5` slots) placed in realistic everyday NL scenarios (e.g., `q_match_ch1_3_grammar`, `r3_gr_wo_03`, `r3_sum_ch8_03`) earn `D4 = 3` (unlike single-rule drills like `q_adj_018`). However, keep at **`3`** **only** if `explanationTr` and `explanationEn` explain the *distinct rule rationale per slot* (`r3_sum_ch8_03`, `q_match_ch1_3_grammar`). Demote to **`2`** via Disqualifier #2 if the explanation merely lists matched words (`q_irreg_r3_04`, `r3_voc_ch4_02`) or uses telegraphic parenthetical tags without rationale (`r3_gr_wo_03`, `r3_gr_ind_03`).

### 5.3 `image_multiple_choice` (`52` items)
- **Key profile:** Zero option-length bias (`0` items `> 1.8×`), zero textbook trivia, and **0 clear Level `1` items**. Every item splits between **`3`** and **`2`**:
  - **`3`:** Authentic NL realia (`huisarts`, `Kijkwijzer`, `verjaardag`, `Buurthuis` schedule, `politie`, `gemeente`, `makelaar`) + multi-cue reasoning/KNM or grammar trap + plausible distractors + bilingual explanation teaching the governing rule or trap (`r3_sum_ch11_03`, `r3_sum_ch9_02`, `r3_sum_ch16_02`, `r3_gr_pres_02`).
  - **`2`:** Any absurd/comical distractor (`r3_voc_ch12_03`, `r3_sum_ch15_03`, `r3_voc_ch15_03`, `r3_sum_ch13_03`, `r3_voc_ch11_03`, `r3_voc_ch14_03`), isolated single-label/arithmetic lookup (`r3_voc_ch5_03`, `r3_voc_ch9_01`, `r3_sum_ch3_02`), or thin EN explanation (`r3_voc_ch9_01` `51` chars).

### 5.4 `image_fill_in` (`52` items)
- **Mandatory SVG check:** Whenever a prompt asks for a number, route, word, or verb, inspect the referenced SVG in `public/images/quiz/` to verify whether the target string is **printed verbatim** or **requires inference/conjugation**.
- **Governing-Rule & Trap-Naming Threshold (`D2/D3` `2` vs `3`):**
  - **`3`:** Requires unprinted cultural/temporal/morphological production from authentic visual cues, `acceptedAnswers` is fair, **and** both `explanationTr` and `explanationEn` anchor the answer to the SVG cue **and explicitly name the governing grammatical/morphological rule** (`hoeven + niet + te` in `r3_gr_mod_05`; `be-` + `-d` in `r3_gr_past_05`; stem `-d` + `-t` in `r3_gr_pres_05`; V2 inversion in `r3_gr_sub_05`; irregular plural `de stad -> steden` in `r3_gr_art_05`, which earns `(3,3,2,3)=11 -> 3` because the governing rule is clearly taught even without listing `*stads`).
  - **`2` *(Disqualifier #2 or #1/#6)*:** Multi-step math/date reading without Dutch production (`r3_sum_ch7_02`), decorative text-box SVG lacking real-world cues (`r3_gr_spec_05`), thin/asymmetric explanation (`expEn <= 65` omitting rule), **or** valid irregular-form production whose explanation cites the SVG + principal parts **without naming the governing tense/auxiliary rule** (e.g., `q_irreg_r3_03` gives `brengen - bracht - gebracht` without explaining `hebben + voltooid deelwoord` perfectum -> `(3,2,2,3)=10 *(Gated)* -> 2`).
  - **`1`:** Verbatim digit/code copy (`35`, `24`, `10` in `r3_sum_ch8_02`, `q_read_r3_03`, `r3_voc_ch14_04`), prompt-spoiled grammar (`r3_gr_pronsum_05`), or broken/unfair `acceptedAnswers`.

### 5.5 `fill_in` (`50` items)
- **Watch for:**
  - *`audioText` (`17` items):* Check if `audioText` speaks `correctAnswer` verbatim (`16/17` items). Verbatim dictation + bare `<= 55`-char gloss = **`1`** (`r3_gr_pronsum_04`, `r3_gr_fut_04`); verbatim dictation + >=65-char rule explanation = **`2`** (`r3_gr_past_04`, `r3_gr_wo_04`); non-verbatim inference (`r3_gr_comp_04`) = **`3`** only if the grammar rule is explained, else **`2`**.
  - *Bare glosses & TR/EN asymmetry:* `11/50` items have `expTr < 75` or `expEn < 65`. Apply the **Min-Rule**: if either `explanationTr` or `explanationEn` is a `<= 55`-char bare dictionary gloss without rule/usage (`r3_voc_ch17_07`, `r3_voc_ch13_08`), assign **`1`**.
  - *Proper-noun/story trivia:* `r3_voc_ch15_08` (`Colombia`) -> **`1`**.
  - *Exam-ready morphology/idioms:* Separable verb participles (`r3_voc_ch17_13`), idioms/collocations (`r3_voc_ch15_13`, `r3_voc_ch12_10`), fair `acceptedAnswers`, and rule-rich TR+EN explanations -> **`3`**.

---

## 6. Concrete Calibration Bank (43 Verified Examples Across All 5 Types)

Every ID, file path, line number, legacy `quality`, and snippet below was verified directly against the live working tree (`src/data/quiz/*.js`).

### 6.1 `multiple_choice` Calibration Examples (12 items)

| # | ID & Location | Type | Legacy -> New | `(D1,D2,D3,D4) = S` | Verbatim Evidence & Rubric Rationale |
|---:|---|---|---|---:|---|
| 1 | `sum_ch4_026`<br>`chapters1_5.js:1136` | `multiple_choice` | `3` -> **`1`** | `(1,1,1,1) = 4` | **Q:** `"In het verhaal gaat Hans op vakantie met Wilma. Wie is Wilma?"` \| **ExpTr:** `"Wilma, Hans'ın partneridir."`<br>Pure textbook character trivia (`D1=1, D4=1`), tautological 27-char explanation (`D2=1`), zero transferable learning right or wrong (`D3=1`). |
| 2 | `sum_ch2_1001`<br>`chapters1_5.js:1794` | `multiple_choice` | `3` -> **`1`** | `(1,1,1,1) = 4` | **Q:** `"Wat drinkt Susy als ze in de kantine zitten?"` \| **Opts:** `["een kop koffie", "thee", "cola", "water"]` \| **ExpTr:** `"Diyalogda Susy 'Zo, een lekker kopje koffie' diyerek kahve içtiğini belirtir."`<br>Textbook plot recall (`D1=1, D4=1`), 3.23× option length cue (`14` vs `4.3` chars), cites dialogue instead of teaching Dutch (`D2=1, D3=1`). |
| 3 | `sum_ch5_006`<br>`chapters1_5.js:1399` | `multiple_choice` | `3` -> **`1`** | `(1,1,1,2) = 5` | **Q:** `"Welke witte groente koop je vaak bij de groenteboer?"` -> `"de bloemkool"` \| **ExpTr:** `"'bloemkool' karnabahar demektir."`<br>Isolated single-noun lookup (`D1=1`), 32-char bare dictionary gloss omitting the other 3 items (`D2=1, D3=1`); grocery noun is A1 relevant (`D4=2`). Gate 1 (`S<=6, onesCount>=2`) -> **`1`**. |
| 4 | `sum_ch1_151`<br>`chapters1_5.js:1752` | `multiple_choice` | `2` -> **`1`** | `(1,1,1,1) = 4` | **Q:** `"Wat is de meest voorkomende achternaam in Nederland?"` -> `"de Jong"` \| **ExpTr:** `"Kitaptaki top 10 soyadı listesinde 'de Jong' 1. sırada yer alır."`<br>Book-table trivia rather than Dutch language or DUO KNM (`D1=1, D4=1`); cites textbook list without linguistic payoff (`D2=1, D3=1`). |
| 5 | `q_irreg_mogen_i1`<br>`irregularVerbs.js:1325` | `multiple_choice` | `2` -> **`1`** | `(1,1,1,1) = 4` | **Q:** `"Ik ___ vroeger van school naar huis."` -> `"mocht"` \| **ExpTr:** `"'mogen' (izinli olmak / -ebilmek (modal)) düzensiz fiilinin geçmiş zaman (imperfectum) tekil çekimi 'mocht' şeklindedir (özneye göre çekimlenir)."`<br>Broken/incomplete Dutch sentence missing main verb (`D1=1, D4=1`); mechanical boilerplate omits principal parts `mogen - mocht - gemogen` and modal-infinitive grammar (`D2=1, D3=1`). |
| 6 | `q_adj_018`<br>`grammarForms.js:472` | `multiple_choice` | `3` -> **`2`** | `(2,2,2,2) = 8` | **Q:** `"Hij heeft twee ___ auto's."` -> `"mooie"` \| **ExpTr:** `"Çoğul isimlerin önündeki sıfatlar '-e' alır."`<br>Valid A2 adjective inflection rule (`D1=2`), accurate single-rule explanation (`D2=2`), omits contrast with `een mooi huis` (`D3=2`), and isolated single-rule sentence drill (`D4=2`, Disqualifier #6) -> **`2`**. |
| 7 | `q_irreg_lijken_i1`<br>`irregularVerbs.js:2645` | `multiple_choice` | `3` -> **`2`** | `(2,2,2,2) = 8` | **Q:** `"Die man op de foto ___ heel erg op mijn oude buurman."` -> `"leek"` \| **ExpTr:** `"'lijken' (benzemek) fiilinin imperfectum tekil çekimi 'leek' şeklindedir (lijken - leek / leken - geleken)."`<br>Natural sentence + full principal parts (`D1=2, D2=2`), lacks why imperfectum applies over `lijkt`/`geleken` (`D3=2`), generic framing (`D4=2`). |
| 8 | `q_onclass_10_3`<br>`chapters6_10.js:3240` | `multiple_choice` | `2` -> **`2`** | `(2,3,3,3) = 11` *(Gated)* | **Q:** `"Wat is het verschil in betekenis tussen 'Wat bedoelt u?' en 'Wat betekent dit woord?'"` \| **ANS (110 chars) vs Distractors (avg 48.3 chars, `2.28×`):** `"'Bedoelen' wordt gebruikt voor wat een PERSOON wil zeggen; 'betekenen' voor wat een woord of situatie inhoudt."`<br>Strong contrastive explanation & A2 utility (`D2=3, D3=3, D4=3`), **but** `2.28×` multi-word length cue (`>=20 chars && >=2.0×`) caps `D1=2` and triggers Gate 2 Hard Disqualifier #3 -> **`2`**. |
| 9 | `q_onclass_2_3`<br>`chapters1_5.js:3536` | `multiple_choice` | `3` -> **`3`** | `(3,3,3,2) = 11` | **Q:** `"___ maandag heb ik les, maar ___ juli ga ik op vakantie."` -> `"Op ... in"` (`1.00×`) \| **ExpEn (102):** `"Days of the week require 'op' (op maandag), while months and seasons take 'in' (in juli, in de zomer)."`<br>*(S=11 -> `3`)* Contrasts two time prepositions with balanced distractors (`D1=3`), teaches the governing rule in TR+EN (`D2=3, D3=3`), and uses natural everyday Dutch (`D4=2`, non-disqualifying) with 0 Hard Disqualifiers -> **`3`**. |
| 10 | `r3_voc_ch1_05`<br>`chapters1_5.js:4459` | `multiple_choice` | `3` -> **`3`** | `(3,3,3,3) = 12` | **Q:** `"Je vult een formulier van de gemeente in. Je heet 'Samira van der Berg'. Wat schrijf je bij het vak 'tussenvoegsel'?"` -> `"van der"` \| **ExpTr:** `"Hollandaca formlarda soyadından önce gelen 'van', 'van der', 'de' gibi eklere 'tussenvoegsel' denir. 'Samira' voornaam, 'Berg' ise achternaam alanına yazılır."`<br>High-value municipal form literacy (`D1=3, D4=3`); explains both target and where distractors `Samira`/`Berg` belong (`D2=3, D3=3`). |
| 11 | `q_onclass_14_3`<br>`chapters11_15.js:1319` | `multiple_choice` | `2` -> **`3`** | `(3,3,3,3) = 12` | **Q:** `"Wat is de juiste beleefde indirecte vraag voor: 'Werkt de kaartautomaat op muntgeld?'"` -> `"Weet u misschien of de automaat op muntgeld werkt?"` (`1.15×`) \| **ExpTr:** `"Evet/hayır sorusu olduğu için 'of' ile başlar ve çekimli fiil 'werkt' cümlenin en sonuna gider..."`<br>*(Promoted `2->3`)* Tests authentic polite inquiry + `of` + verb-final syntax with balanced V2-trap distractors (`D1=3, D4=3`) and crystal-clear explanation (`D2=3, D3=3`). |
| 12 | `q_irreg_r3_05`<br>`irregularVerbs.js:2921` | `multiple_choice` | `3` -> **`3`** | `(3,3,3,3) = 12` | **Q + Audio:** `"Spreken-situatie: Je belt de tandartspraktijk omdat je gisteren je verzekeringspas bent vergeten..."` -> `"Geen probleem! Ik heb het in het systeem gevonden. U mag de pas volgende keer meenemen."` (`1.40×`)<br>Integrates irregular participle (`gevonden`) into authentic *Spreken* + *Luisteren* dental clinic dialogue (`D1=3, D4=3`) with clear rule & pragmatic payoff (`D2=3, D3=3`). |

### 6.2 `matching` Calibration Examples (8 items)

| # | ID & Location | Type | Legacy -> New | `(D1,D2,D3,D4) = S` | Verbatim Evidence & Rubric Rationale |
|---:|---|---|---|---:|---|
| 13 | `q_match_adv_016`<br>`matchingQuestions.js:8002` | `matching` | `2` -> **`1`** | `(1,1,1,1) = 4` | **Q:** `"Kies het juiste drankje bij de bestelling:"` \| **Items:** `"gemaakt van gemalen bonen"` (`koffie`), `"sinaasappel-___"` (`sap`), `"rijk is aan calcium"` (`melk`), `"tapdrankje van gerst en hop"` (`bier`) \| **ExpTr:** `"İçecekler: koffie (kahve), thee (çay), sap (meyve suyu), melk (süt), bier (bira)."`<br>Encyclopedic trivia + compound giveaway (`sinaasappel-___`) despite `"bij de bestelling"` (`D1=1, D4=1`); bare 5-word gloss (`D2=1, D3=1`). |
| 14 | `q_match_dict_249`<br>`matchingDictionary.js:1051` | `matching` | `2` -> **`1`** | `(1,1,1,2) = 5` | **Items:** `"vóór twaalf uur, noem je meestal de ___"` (`ochtend`), `"Het andere woord voor het begin van de dag, dat ook 'de volgende dag' betekent, is de ___."` (`morgen`) \| **ExpTr:** `"'ochtend' (sabah), 'morgen' (sabah), ..."`<br>Dictionary-definition prompt (`D1=1`) + identical TR/EN gloss `(sabah)/(morning)` for both `ochtend` and `morgen` without contrasting `de morgen` vs `morgen` (`D2=1, D3=1`). |
| 15 | `q_match_dict_239`<br>`matchingDictionary.js:652` | `matching` | `2` -> **`2`** | `(2,2,2,3) = 9` | **Q:** `"Kies het juiste woord voor elke zin over soorten woningen:"` (`woning`, `huis`, `flat`, `appartement`, `bovenwoning`) \| **ExpTr:** `"Ev türleri ve ev bölümleri: 'woning' (konut), 'huis' (ev)..."`<br>Practical A2 housing vocabulary in clear sentences (`D1=2, D4=3`); glosses all 5 terms accurately (`D2=2, D3=2`) but lacks contrast rationale -> Gate 2 Disqualifier #2 -> **`2`**. |
| 16 | `q_irreg_r3_04`<br>`irregularVerbs.js:2873` | `matching` | `3` -> **`2`** | `(3,2,2,2) = 9` | **Items:** `droeg`, `gelezen`, `begon`, `gegaan`, `zag` + distractors `gedragen`, `begonnen` \| **ExpTr:** `"dragen -> droeg (imperf.), lezen -> gelezen (perf.)..."` \| **ExpEn:** `"dragen -> droeg, lezen -> gelezen..."`<br>*(Demoted `3->2`)* Strong 5-verb discrimination (`D1=3`), **but** `expTr` omits why perfectum/imperfectum triggers apply and `expEn` omits even `imperf./perf.` labels (`D2=2, D3=2`, Min-Rule). |
| 17 | `r3_gr_wo_03`<br>`grammarSyntax.js:2744` | `matching` | `3` -> **`2`** | `(3,2,2,3) = 10` *(Gated)* | **Items:** 4 slots (`ga`, `spreek`, `woont`, `eten`; distractors `spreekt`, `gaan`) in everyday NL scenarios (market by bike, Dutch at home, family in NL, Friday fish) \| **ExpEn (127):** `"'Morgen ga ik' (inversion), 'Waarom spreek jij' (drop -t), 'Waar woont uw familie?' (singular), 'Op vrijdag eten wij' (plural)."`<br>*(Demoted `3->2`)* Multi-rule synthesis (`D1=3, D4=3`), **but** telegraphic parenthetical tags omit *why* V2 applies, why `uw familie` is singular, or why `spreekt`/`gaan` fail -> Gate 2 Hard Disqualifier #2 -> **`2`**. |
| 18 | `q_match_ch1_3_grammar`<br>`matchingQuestions.js:5035` | `matching` | `2` -> **`3`** | `(3,3,3,3) = 12` | **Items:** `gaan` (V2 inversion), `geen` (indef. noun), `Waar` (Q-word), `jij` (`-t` drop), `niet` (adj. negation) \| **ExpTr (270 chars):** Explains every slot's distinct grammar rule (`Devrik cümlede...`, `geen tijd`, `fiildeki -t düşer...`).<br>*(Promoted `2->3`)* Synthesizes 4 core A1/A2 grammar rules (`D1=3`) with full rule-by-rule TR+EN rationale (`D2=3, D3=3`) in realistic everyday NL scenarios (`D4=3`). |
| 19 | `r3_sum_ch8_03`<br>`chapters6_10.js:4160` | `matching` | `3` -> **`3`** | `(3,3,3,3) = 12` | **Items:** Housing sentences contrasting `geen`, `niet`, `niets`, `nooit`, `niemand` (distractors `nergens`, `ooit`) \| **ExpTr:** Explains exact rule for every slot (`Belirsiz isimlerde 'geen'...`, `sıfatlardan önce 'niet'...`).<br>Fixed in working tree; 5-way negation discrimination in housing context (`D1=3, D4=3`) with rule-by-rule feedback (`D2=3, D3=3`). |
| 20 | `q_match_r3_005`<br>`matchingQuestions.js:8451` | `matching` | `3` -> **`3`** | `(3,3,3,3) = 12` | **Q + SVG:** NS departure board (`5`, `vertraging`, `Sprinter`, `09:18`, `werkzaamheden`; distractors `7`, `reistijd`, `Intercity`, `09:24`, `storing`) \| **ExpTr:** Explains every match **and** explicitly rejects every distractor (`5. perondan (7 değil)... werkzaamheden (storing değil)`).<br>Gold-standard Inburgering realia task (`3` across all 4 dimensions). |

### 6.3 `image_multiple_choice` Calibration Examples (7 items)

| # | ID & Location | Type | Legacy -> New | `(D1,D2,D3,D4) = S` | Verbatim Evidence & Rubric Rationale |
|---:|---|---|---|---:|---|
| 21 | `r3_sum_ch11_03`<br>`chapters11_15.js:1612` | `image_multiple_choice` | `3` -> **`3`** | `(3,3,3,3) = 12` | **Q:** `"Hoe laat begint haar verjaardagsfeest op 18 april en wat doe je op een Nederlandse verjaardag?"` \| **ExpTr (274):** `"20.00 ise 25 Nisan'daki Festival Cubana biletinin saatidir... hem doğum günü sahibi hem diğer misafirler tebrik edilir ve hediye hemen açılır."`<br>Multi-cue reading + KNM etiquette (`D1=3, D4=3`); clears `15:00` vs `20:00` trap (`D2=3, D3=3`). |
| 22 | `r3_sum_ch9_02`<br>`chapters6_10.js:4561` | `image_multiple_choice` | `3` -> **`3`** | `(3,3,3,3) = 12` | **Q:** `"Het is zaterdagavond 21.00 uur en uw kind heeft plotseling 40 graden koorts... Wat moet u volgens dit bord doen?"` -> `"De Huisartsenpost (HAP) bellen op 088-1309000."`<br>Applies NL healthcare routing rule (`D1=3, D4=3`) against plausible traps (`08:00`, walk-in, day number) with clear HAP rule (`D2=3, D3=3`). |
| 23 | `r3_sum_ch16_02`<br>`chapters16_18.js:1485` | `image_multiple_choice` | `3` -> **`3`** | `(3,3,3,3) = 12` | **Q:** `"nichtje van 10 jaar... grof taalgebruik niet goed"` \| **ExpEn (179):** `"'Mysterie op Texel' is 9+ but has coarse language (grof taalgebruik), and the other two are 12+ and 16+."`<br>Dual-constraint filtering (`D1=3`) on authentic *Kijkwijzer* media literacy (`D4=3`); accounts for every distractor (`D2=3, D3=3`). |
| 24 | `r3_gr_pres_02`<br>`grammarTenses.js:2427` | `image_multiple_choice` | `3` -> **`3`** | `(3,3,3,3) = 12` | **Q:** `"Kijk op het weekrooster. Wat doen Fatima en Sara op dinsdag?"` -> `"Zij koken samen in het buurthuis."` (`1.18×`) \| **ExpEn (125):** `"On the schedule, Tuesday lists 'samen koken' for Fatima & Sara. With plural 'Zij', the verb stays in the plural form 'koken'."`<br>Authentic *Buurthuis* schedule + plural-verb grammar trap (`koken` vs `kookt`) + 3 plausible schedule/grammar distractors (`3` across all 4 dimensions). |
| 25 | `r3_voc_ch12_03`<br>`chapters11_15.js:2038` | `image_multiple_choice` | `3` -> **`2`** | `(3,3,2,3) = 11` *(Gated)* | **Opts[3]:** `"Bezoekers kunnen bij de kassa gratis een hond huren."` \| **ExpEn (169):** `"calm dogs are allowed ('toegestaan'), provided they are on a leash ('mits aangelijnd')."`<br>Good `mits aangelijnd` reading (`D1=3, D2=3, D4=3`), **but** comical distractor ("rent a dog for free") caps `D3=2` via Gate 2 Hard Disqualifier #3 -> **`2`**. |
| 26 | `r3_voc_ch9_01`<br>`chapters6_10.js:4684` | `image_multiple_choice` | `3` -> **`2`** | `(2,2,2,2) = 8` | **Q:** `"Kijk naar de rode pijl (nummer 3)... Waar heeft de patiënt pijn?"` -> `"Aan de pols"` \| **ExpEn (51):** `"Red arrow number 3 points to the wrist ('de pols')."`<br>Single body-part label (`D1=2`), TR/EN asymmetry (`expTr` 126 lists 4 arrows; `expEn` 51 names only wrist -> `D2=2`), plausible distractors (`D3=2`), useful vocab (`D4=2`) -> **`2`**. |
| 27 | `r3_voc_ch14_03`<br>`chapters11_15.js:2604` | `image_multiple_choice` | `3` -> **`2`** *(borderline 1/2)* | `(2,2,2,2) = 8` | **SVG:** `"Betalen: Muntgeld of Sportpasje"` \| **Opts:** `["Met muntgeld.", "Alleen met briefgeld van vijftig euro.", "Met een gratis T-shirt van de balie.", "Je krijgt alle drankjes altijd gratis."]`<br>Direct copy of `Muntgeld` (`D1=2`) + 3 silly distractors (`D3=2`), **but** clear `125/83`-char explanation teaching `muntgeld` (`D2=2`) & everyday payment vocab (`D4=2`) -> **`2`** (demonstrates why `image_multiple_choice` has 0 clear Level 1 items). |

### 6.4 `image_fill_in` Calibration Examples (9 items)

| # | ID & Location | Type | Legacy -> New | `(D1,D2,D3,D4) = S` | Verbatim Evidence & Rubric Rationale |
|---:|---|---|---|---:|---|
| 28 | `r3_sum_ch8_02`<br>`chapters6_10.js:4133` | `image_fill_in` | `3` -> **`1`** | `(1,1,1,2) = 5` | **SVG:** `"Woonkamer 35 m²"` \| **Q:** `"Hoeveel vierkante meter is de woonkamer? ___ m²"` -> `"35"` \| **ExpEn (61):** `"The floor plan labels the living room ('Woonkamer') as 35 m²."`<br>Trivial verbatim digit copy with zero Dutch production (`D1=1`), tautological restatement (`D2=1`), zero takeaway (`D3=1`). Gate 1 -> **`1`**. |
| 29 | `q_read_r3_03`<br>`dialoguesReading.js:545` | `image_fill_in` | `3` -> **`1`** | `(1,1,1,2) = 5` | **SVG:** `"(Route 24, 2e etage)"` \| **Q:** `"...en ga naar route ___."` -> `"24"` \| **ExpEn (70):** `"The letter states the radiology department is at 'Route 24, 2e etage'."`<br>Verbatim digit copy (`D1=1`), restates label without explaining *etage*/*röntgen*/hospital routing (`D2=1, D3=1`). Gate 1 -> **`1`**. |
| 30 | `r3_gr_pronsum_05`<br>`grammarForms.js:3526` | `image_fill_in` | `3` -> **`1`** | `(1,2,1,2) = 6` | **SVG:** `"EIGENAAR: Maria"` \| **Q:** `"Vul de korte vorm met -'s in: Het is ___ boek."` \| **hintEn:** `"The name on the book ends in a vowel (-a): name + 's"` -> `"Maria's"`<br>Prompt explicitly spoils `met -'s` and SVG gives `Maria`, removing morphological decision-making (`D1=1, D3=1`; `S=6, onesCount=2`) -> **`1`**. |
| 31 | `r3_sum_ch7_02`<br>`chapters6_10.js:3706` | `image_fill_in` | `3` -> **`2`** | `(2,2,2,3) = 9` | **Q:** `"Tot welke datum mag je deze spijkerbroek uiterlijk ruilen? Tot ___ mei."` -> `"24"` \| **ExpEn (101):** `"dated 10 mei and allows exchanges within 14 days ('binnen 14 dagen'), so until 24 mei."`<br>Multi-cue arithmetic (`10+14`) without Dutch language production (`D1=2`), explains math (`D2=2, D3=2`) in real retail context (`D4=3`) -> **`2`**. |
| 32 | `q_irreg_r3_03`<br>`irregularVerbs.js:2848` | `image_fill_in` | `3` -> **`2`** | `(3,2,2,3) = 10` *(Gated)* | **SVG:** `"Vrijdag: Fiets naar station brengen"` \| **Q:** `"Ik heb mijn fiets naar het station ___."` -> `"gebracht"` \| **ExpEn (107):** `"Friday on the diary says 'Fiets naar station brengen'. 'brengen' is irregular: brengen - bracht - gebracht."`<br>*(Demoted `3->2`)* Unprinted irregular participle from diary (`D1=3, D4=3`), **but** omits the governing `hebben + voltooid deelwoord` rule -> Gate 2 Hard Disqualifier #2 -> **`2`**. |
| 33 | `r3_gr_art_05`<br>`grammarForms.js:2849` | `image_fill_in` | `3` -> **`3`** | `(3,3,2,3) = 11` | **SVG:** `"★ = Grote stad (>100.000 inwoners)"` \| **Q:** `"Op de kaart staan drie bekende Nederlandse ___."` -> `"steden"` \| **ExpEn (79):** `"The legend shows '★ = Grote stad'. 'de stad' has an irregular plural: 'steden'."`<br>*(S=11 -> `3`)* Unprinted irregular plural from Randstad map (`D1=3, D4=3`), names governing irregular-plural rule (`D2=3`), concise on `*stads` (`D3=2`, 0 Hard Disqualifiers) -> **`3`**. |
| 34 | `r3_sum_ch10_04`<br>`chapters6_10.js:4930` | `image_fill_in` | `3` -> **`3`** | `(3,3,3,3) = 12` | **Q:** `"Waarom is de winkel morgen gesloten? Vul één woord in: 'Morgen is het ___.'"` -> `"Koningsdag"` \| **ExpEn (144):** `"April 27 is King's Day ('Koningsdag') in the Netherlands, a national holiday..."`<br>Infers unprinted cultural concept from `27 april` + crown (`D1=3`), explains civic date & closure (`D2=3, D3=3`), core KNM (`D4=3`). |
| 35 | `r3_gr_mod_05`<br>`grammarForms.js:3119` | `image_fill_in` | `3` -> **`3`** | `(3,3,3,3) = 12` | **SVG:** `"Zondag: GRATIS"` \| **Q:** `"Op zondag ___ u hier niet te betalen."` -> `"hoeft"` \| **ExpEn (114):** `"To express lack of obligation, use 'hoeven + niet + te': 'u hoeft ... niet te betalen.'"`<br>Produces unprinted modal `hoeft` from sign (`D1=3`), teaches `hoeven + niet + te` (`D2=3`), clears `moet/mag` trap (`D3=3`), authentic sign (`D4=3`). |
| 36 | `r3_gr_sub_05`<br>`grammarSyntax.js:3220` | `image_fill_in` | `3` -> **`3`** | `(3,3,3,3) = 12` | **Q:** `"Nadat de fiets gestolen was, ___ de politie."` -> `"belde hij"` \| **ExpEn (191):** `"main clause after the comma uses inverted word order (verb + subject)... -> 'belde hij'."`<br>Combines visual inference + past tense + V2 inversion (`D1=3`), explains both rules (`D2=3`), diagnoses `hij belde` error (`D3=3`), A2 writing (`D4=3`). |

### 6.5 `fill_in` Calibration Examples (7 items)

| # | ID & Location | Type | Legacy -> New | `(D1,D2,D3,D4) = S` | Verbatim Evidence & Rubric Rationale |
|---:|---|---|---|---:|---|
| 37 | `r3_voc_ch17_07`<br>`chapters16_18.js:2591` | `fill_in` | `3` -> **`1`** | `(2,1,1,2) = 6` | **Q:** `"Hij gaat ___."` -> `"douchen"` \| **ExpTr (47):** `"'douchen' duş almak demektir ('ik ga douchen')."` \| **ExpEn (33):** `"'douchen' means to take a shower."`<br>Bare `<= 55`-char gloss in both languages with zero grammar/usage depth (`D2=1, D3=1`, `S=6`) -> **`1`**. |
| 38 | `r3_gr_pronsum_04`<br>`grammarForms.js:3504` | `fill_in` | `3` -> **`1`** | `(1,1,1,2) = 5` | **Audio:** `"Mijn zus heet Sara. Dit is haar nieuwe auto."` \| **Q:** `"Het is ___ auto."` -> `"haar"` \| **ExpTr (48) / ExpEn (50):** `"The possessive pronoun for 'zij' (Sara) is 'haar'."`<br>Verbatim 1-word dictation (`D1=1`) + `<= 55`-char bare gloss (`48/50`) without `zijn/haar` contrast (`D2=1, D3=1`) -> **`1`**. |
| 39 | `r3_voc_ch15_08`<br>`chapters11_15.js:3857` | `fill_in` | `3` -> **`1`** | `(1,2,1,1) = 5` | **Q:** `"Amira komt uit Zuid-Amerika, uit het land ___ (hoofdletter!)."` -> `"Colombia"` \| **ExpEn (70):** `"The correct Dutch spelling of Colombia is 'Colombia' (not 'Columbia')."`<br>Textbook character trivia + foreign proper-noun spelling; negligible Dutch/KNM value (`D1=1, D3=1, D4=1`) -> **`1`**. |
| 40 | `r3_voc_ch13_08`<br>`chapters11_15.js:3443` | `fill_in` | `3` -> **`1`** | `(2,1,1,2) = 6` | **Q:** `"Hij is erg ___."` -> `"verkouden"` \| **ExpTr (96) vs ExpEn (32):** `"'verkouden' means having a cold."`<br>*(Min-Rule)* `expEn` is a 32-char bare dictionary gloss (`<= 55` trigger), leaving EN learners with zero usage/collocation guidance (`D2=1, D3=1`) -> **`1`**. |
| 41 | `r3_gr_past_04`<br>`grammarTenses.js:2632` | `fill_in` | `3` -> **`2`** | `(2,3,2,3) = 10` *(Gated)* | **Audio:** `"...werkte ik elke zaterdag..."` \| **Q:** `"Toen ik in Alkmaar woonde, ___ ik in een bakkerij."` -> `"werkte"` \| **ExpEn (84):** `"Because 'k' in 'werken' is in 'soft ketchup', the imperfectum takes '-te': 'werkte'."`<br>Clear `'t kofschip` rule (`D2=3, D4=3`), **but** `audioText` speaks `werkte` verbatim -> Gate 2 Hard Disqualifier #4 caps at **`2`**. |
| 42 | `r3_gr_comp_04`<br>`grammarForms.js:3232` | `fill_in` | `3` -> **`2`** *(borderline 2/3)* | `(3,2,2,3) = 10` *(Gated)* | **Audio:** `"Vandaag is het achttien graden..., en morgen wordt het tweeëntwintig graden."` \| **Q:** `"Morgen wordt het ___ dan vandaag."` -> `"warmer"` \| **ExpEn (66):** `"Tomorrow at 22°C will be warmer ('warmer dan vandaag') than today."`<br>Genuine listening inference (`D1=3, D4=3`), **but** `77/66` explanation omits `-er` comparative formation and `dan` vs `als` rule (`D2=2, D3=2`) -> Gate 2 Hard Disqualifier #2 caps at **`2`**. |
| 43 | `r3_voc_ch17_13`<br>`chapters16_18.js:2725` | `fill_in` | `3` -> **`3`** | `(3,3,3,3) = 12` | **Q:** `"Hij heeft Max gisteren gebeld en voor het avondeten ___."` -> `"uitgenodigd"` \| **ExpTr (131):** `"'uitnodigen' ayrılabilen bir fiildir; perfectum hali 'ge-' önekinin araya girmesiyle 'uitgenodigd' olur..."`<br>Separable participle production (`D1=3`), explicit `ge-` infix rule + example (`D2=3`), clears `geuitnodigd` error (`D3=3`), authentic social invitation (`D4=3`). |

---

## 7. Evaluator (M3/M4) & Independent Judge Audit (M5) Protocol

### 7.1 M3/M4 Batch Evaluation Workflow

1. **Load Baseline Reference (Read-Only):** Read `baseline_questions.json` before editing. Never modify any field other than `"quality"` in `src/data/quiz/*.js`, and preserve pure LF (`\n`) endings and 2-space indentation.
2. **Batch Assignment:**
   - **M3 (Batch A — 789 items):** `chapters1_5.js` (263), `chapters6_10.js` (223), `chapters11_15.js` (170), `chapters16_18.js` (133).
   - **M4 (Batch B — 811 items):** `matchingQuestions.js` (172 own), `matchingDictionary.js` (26), `irregularVerbs.js` (132), `grammarTenses.js` (133), `grammarSyntax.js` (146), `grammarForms.js` (164), `dialoguesReading.js` (38).
3. **Run Audit-Flag Triage Helper (Read-Only):** Flag items with:
   - `explanationTr.length <= 55` or `explanationEn.length <= 55` (bare-gloss check; inspect meaning, do NOT auto-assign `1`)
   - `correctAnswer.length >= 20 && ratio >= 2.0` (option-length cue check)
   - `audioText` substring match on `fill_in` (verbatim dictation check)
   - `image_fill_in` target present verbatim in SVG text (digit/word copy check)
4. **Score Every Item Bottom-Up:**
   - Ignore legacy `quality`.
   - Score `D1..D4 ∈ {1, 2, 3}` -> apply **Gate 1** -> **Gate 2** -> **Gate 3**.
   - Record rationale for non-trivial promotions (`2->3`) and demotions (`3->1`, `3->2`) in your milestone handoff.
5. **Post-Edit Integrity Verification:**
   - Re-import `quizQuestions` from `./src/data/quiz/index.js`, strip `"quality"`, and assert `assert.deepStrictEqual(rest, baseline[q.id])` across all `1,600` items.
   - Verify all `1,600` `quality` values are integers in `{1, 2, 3}` and all 11 `src/data/quiz/*.js` files have `CRLF: false`.

### 7.2 M5 Independent Stratified Judge Audit Protocol (`>= 90%` Agreement Target)

1. **Blind Stratified Sampling:** Draw a stratified random sample covering **all 5 question types** (`multiple_choice`, `matching`, `image_multiple_choice`, `image_fill_in`, `fill_in`) and **all 3 assigned levels** (`1`, `2`, `3`), weighted to include borderline cases (e.g., length-cue MC, `matchingDictionary`, `irregularVerbs`, audio `fill_in`, `image_fill_in` extraction) as well as clear items.
2. **Independent Re-Scoring:** Score the sample blind to M3/M4 labels using Section 3 & Section 4 (`D1..D4` + Gates 1–3).
3. **Agreement & Remediation:**
   - Compute overall agreement (`agree / N`) and inspect per-type / per-level confusion matrices.
   - **Target:** `>= 90%` agreement. If overall agreement is `< 90%`, or if any systematic misclassification pattern appears (e.g., bare-gloss `<= 55`-char items left at `2`/`3`, absurd distractors left at `3`, `image_fill_in` digit copies left at `3`, or `matchingDictionary` items bumped to `3`), apply the exact rule systematically across the affected slice, re-verify `baseline_questions.json` deep-equality, and re-audit.

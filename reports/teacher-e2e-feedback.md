# Dutch Inburgering A2 Teacher E2E Walkthrough & Curriculum Audit Report

**Auditor Role:** Dutch Inburgering Expert A2 Teacher & NT2 Curriculum Auditor  
**Audit Date:** 2026-12-03  
**Target Build / Repo:** `C:\Users\ecank\.gemini\antigravity\worktrees\huisarts\sync_project` (`build/` + `src/` + `public/`)  
**Audit Scope:** Part 1 — Live Interactive Browser UI Walkthrough (Desktop `1280x800` & Mobile `390x844`, `en` & `tr`) + Part 2 — 100% Programmatic Curriculum, Dictionary, Grammar, Verb, SVG & Quiz Bank Audit (`0` items skipped)

---

## 1. Executive Summary & Overall A2 Readiness Score

### Overall A2 Readiness Score: **93 / 100 (Exam-Ready with Minor Polish Items)**

As an experienced NT2 / Dutch Inburgering A2 teacher, I inspected the entire application live in headless Chromium across desktop and mobile viewports (in both English and Turkish UI modes) and programmatically audited 100% of the underlying curriculum data, audio timestamps, vocabulary metadata, dictionary entries, grammar reference topics, irregular verbs, contextual SVGs, and all 1,600 quiz questions.

**Core Verdict:** The platform is pedagogically solid, linguistically accurate for CEFR A1 → A2 (*Nederlands in Gang* progression), and technically stable (**0 console errors, 0 uncaught page errors, 0 failed network requests, 0 broken images, and 0 horizontal overflow issues** across desktop and mobile). All 18 chapters, all 169 sections, all 42 HomeView quiz cards, all 14 grammar topics, all 130 irregular verbs, and all 97 contextual SVGs function reliably end-to-end.

**What stands out positively:**
- **Contextual Visuals (`97` SVGs / `104` image questions):** The newly created SVGs (supermarket receipts, NS departure boards, GP practice signs, *Kijkwijzer* movie charts, floor plans, medication timelines, bank-card block screens) model authentic Dutch everyday artifacts rather than decorative clipart, genuinely requiring learners to inspect times, prices, symptoms, and *de/het* context before answering.
- **Balanced Bilingual Support (`TR` + `EN`):** Every chapter dialogue, reading passage, vocab guide (`CHAPTER_VOCAB_GUIDES`), and quiz explanation provides clear, non-spoiler bilingual scaffolding without leaking answers into the Dutch MC options.
- **Critical M3/M4 Fixes Verified Live:** Chapter 11 title (`"Op een verjaardag"`), Chapter 15 20-line dialogue audio & timestamp parity, Grammar negation (`'mogen + niet/geen'` vs `'hoeven + niet te'`), Flashcard homograph resolution, and global search regex escaping (`?[(*+`) all pass cleanly.

**Key defects remaining to fix before administering the A2 exams (see Section 4 for full details):**
- **0 Critical** blocking runtime crashes or broken exam paths.
- **2 Major** accuracy/consistency defects:
  1. `src/components/HomeView.js:610,701,711,721,890,891,895,975,977`: Outdated Progress Info Modal & Action Strip copy still cites `"1.066"` core words (live count is `1,114`), `"~1.88 XP"` (actually `~1.80 XP`), `"~0.72 XP"` (actually `~0.85 XP`), `"+3.28 XP"`, `"+17.8 XP • 3.000 XP"` (actually `~16.57 XP • 2.800 XP`), and `500 XP` / `"+27.8 XP"` for chapter mastery (actually `400 XP` / `+22.2 XP`).
  2. `src/data/chapters/chapter1.js:31` & `src/data/vocabCategories.js:697-700`: Entry `1_27` (`nl: "ben (zijn)"`, `en: "are"`, `example: "Waar ben je?"`) has Turkish metadata `tr: "-im / yim"` copied from `1_8` (`"Ik ben docent."`), which is wrong for 2nd-person `"Waar ben je?"` (`-sin / sın`) and collides as a flashcard homograph with `1_8`.
- **6 Minor** pedagogical/UX polish items (`r3_voc_ch3_03` missing `"drankje"` in `acceptedAnswers`, `r3_sum_ch8_03` distractor `"wel"` + duplicate negation pool items, `QuizModule.js` tag search vs skill filter & missing header close button on empty deck, 11 MC option-length cues, 7 Ch 4/5 slash-grouped MC options, and `LanguageContext.js:106` `hasOwnProperty` guard).

---

## 2. 100% Coverage Matrix (`0` Items Skipped)

| Curriculum / Engine Domain | Source Files Inspected | Expected / Live Count | Inspected | Skipped | Verification Status |
|---|---|---|---|---|---|
| **Chapters** | `src/data/chapters/chapter1.js` .. `chapter18.js` | 18 | **18 / 18** | 0 | PASS (both live UI + Babel/React SSR parse) |
| **Book Sections** | `bookSections` (`src/data/index.js`) | 169 | **169 / 169** | 0 | PASS (all theory JSX renders in TR & EN without errors) |
| **Section Exercises** | `exerciseGroups` inside 169 sections | 1,987 | **1,987 / 1,987** | 0 | PASS (`0` missing answers, `0` invalid MC options) |
| **Core Curriculum Vocabulary** | `chapter1Vocab` .. `chapter18Vocab` | 1,114 | **1,114 / 1,114** | 0 | PASS (1 Major bilingual metadata issue on `1_27` flagged) |
| **Vocabulary Metadata & Guides** | `vocabCategories.js` + `vocabGuides.js` | 1,114 + 18 | **1,114 + 18** | 0 | PASS (`18/18` TR+EN guides verified; `1_27` `tr` flagged) |
| **Global Dictionary** | `src/data/globalDictionary.js` | 3,484 | **3,484 / 3,484** | 0 | PASS (`0` duplicates, `0` missing fields) |
| **Grammar Reference Topics** | `src/components/Grammar.js` | 14 | **14 / 14** | 0 | PASS (all 14 walked live; `mogen + niet` verified) |
| **Irregular Verbs** | `src/components/IrregularVerbs.js` | 130 | **130 / 130** | 0 | PASS (`55` `dialogueCore`, `107` `freq`, `0` missing fields) |
| **Audio Dialogues & Reading** | `studioAudioTimestamps.json` + `public/audio/*` | 36 MP3s (18+18) | **36 / 36** | 0 | PASS (1:1 line/paragraph parity; Ch 15 20/20 lines) |
| **HomeView Quiz Topics** | `src/components/HomeView.js` | 42 | **42 / 42** | 0 | PASS (`42/42` launch non-empty decks with exact counts) |
| **On-Class Summary Sub-Tags** | `summary_ch1` .. `summary_ch18` | 18 | **18 / 18** | 0 | PASS (`41..86` total, `18..41` `quality: 3` per chapter) |
| **Quiz Question Bank** | `src/data/quiz/*.js` (`index.js`) | 1,600 (`2,600` wtd) | **1,600 / 1,600** | 0 | PASS (`0` schema errors; `19` minor/pedagogical flags audited) |
| **Contextual Visuals (SVGs)** | `public/images/quiz/*.svg` | 97 | **97 / 97** | 0 | PASS (`97/97` linked to `104` image Qs, `0` orphans, `97/97` Chrome `naturalWidth > 0`) |

### Quiz Bank Distribution Summary (`1,600` Questions)
- **Formats:** `multiple_choice` (`1,196`), `matching` (`250`), `image_multiple_choice` (`52`), `image_fill_in` (`52`), `fill_in` (`50`).
- **Weighted Total (`matching` = 5×, others = 1×):** `250 × 5 + 1,350 × 1 = 2,600`.
- **Quality:** `quality: 3` (`1,044`), `quality: 2` (`556`), `quality: 1` (`0`).
- **Difficulty (`1..5`):** `226 / 411 / 428 / 385 / 150`.
- **Skill Tags:** `lezen` (`114`), `schrijven` (`85`), `luisteren` (`76`), `spreken` (`66`), `vocab` (`25`), `knm` (`20`), `grammar` (`20`), legacy untagged core (`1,194`).

---

## 3. Browser / UI Walkthrough Findings (Desktop `1280x800` & Mobile `390x844`)

### 3.1 Execution Environment & Telemetry
- **Server & Runner:** Isolated Node HTTP static server serving `build/` on ephemeral port `0` (`http://127.0.0.1:58971` for full walkthrough; `http://127.0.0.1:59641` for follow-up UI verification), driven by headless Chromium (`chrome.exe`) via Playwright.
- **Console Errors:** `0`
- **Uncaught Page Errors:** `0`
- **Failed Local Network Requests (4xx/5xx or aborted):** `0`
- **Horizontal Layout Overflow (`scrollWidth > clientWidth`):** `0` across all tested desktop (`1280x800`) and mobile (`390x844`) views.
- **Broken Images (`naturalWidth === 0`):** `0` (`97/97` quiz SVGs loaded and decoded cleanly in Chromium).

### 3.2 Feature-by-Feature Live UI Verification (`en` & `tr`)
1. **Home Dashboard & Bilingual Toggle (`HomeView.js`, `AuthModal.js`, `LanguageContext.js`):**
   - Verified `Mijn Dashboard` renders cleanly on desktop and mobile in both `en` and `tr`.
   - Language switch (`EN` ↔ `TR`) inside the Account & Sync modal (`AuthModal.js`) immediately updates header tooltips, dashboard tabs, guide accordions, quiz labels, and persists across navigation.
   - Note on UI theming: There is no light/dark theme toggle; the app uses a consistent high-contrast dark slate palette across all screens.
   - Progress Info Modal opened cleanly on both `en` and `tr` — confirmed stale `"1,066"` / `"1.066"` text still displays (see Major Issue #1).
   - Verified `Questions & Topic Breakdown` displays all `42` topic cards, and clicking every single one of the `42` launch buttons opens `QuizModule` with a non-empty deck matching the card's total (`[73, 64, 51, 81, 81, 63, 41, 54, 77, 86, ...]`).
2. **Chapters 1–18 (`DialogueSection.js`, `VocabularySection.js`, `ReadingPassage.js`, `ExerciseEngine.js`):**
   - Navigated through all `18` chapters via the desktop header chapter menu and mobile compact chapter menu (`Ch15` / `Ü15`).
   - Verified Chapter 11 displays `"Chapter 11 Op een verjaardag"` (fixing the prior `"Op bir verjaardag"` typo) and launches a `58`-question On-Class Summary Quiz.
   - Verified Chapter 15 Dialogue renders all `20` lines including lines 17–20 (`"Wil je dit of dat broodje?"`, `"Ik wil graag dat broodje met kaas."`, `"Welterusten, Amira."`) and triggers `ch15.mp3` playback without error.
   - Verified `VocabularySection` renders `A2 GUIDE` / `A2 REHBER` and `EXAMPLES:` / `ÖRNEKLER:` when expanded in both `en` and `tr`.
   - Verified Reading and On-Class Summary sections exist for all `18/18` chapters, and On-Class `Practice` / `Çalış & Test Et` launches the `summary_chX` deck in `QuizModule` matching curriculum counts (e.g., `73` on Ch 1, `58` on Ch 11, `50` on Ch 15, `60` on Ch 18).
3. **Flashcards (`Flashcards.js`):**
   - Tested `My Word Pool`, `Book's Word Pool`, and `Chapter Words` on desktop and mobile (`0` overflow).
   - Flipped 3D card, clicked audio speak button, and rated with `Know`, confirming card counter and session stats increment without errors.
4. **Dictionary Search (`App.js`):**
   - Tested desktop header search and mobile full-screen search modal.
   - Tested special regex string `?[(*+` (zero crashes, zero console errors, safely displays `"Not found in dictionary"` / mark-only toggle) and standard queries (`"huis"` → `"house"`, `"fiets"` → `"bicycle"`).
5. **Grammar Reference (`Grammar.js`):**
   - Stepped through all `14` grammar topics (`Personal Pronouns & Present Tense` through `All Pronouns Summary (Schema Pronomina)`).
   - Confirmed Topic 7 (`Object & Demonstrative Pronouns & Negation`) teaches `"Use 'mogen + niet/geen' when something is forbidden / not allowed (not 'moeten + niet')"` with `"Je mag hier niet parkeren."`.
   - Launched Topic 14 Practice Quiz cleanly.
6. **Irregular Verbs (`IrregularVerbs.js`):**
   - Verified `All (130)` and `Dialogue Core (55)` filter pills render with exact counts, zero mobile overflow, and `Practice` launches the `irregular_verbs` quiz cleanly.
7. **QuizModule Multi-Format & Luisteren & Lightbox (`QuizModule.js`):**
   - Exercised `multiple_choice`, `matching` (mobile & desktop `0` overflow, word pool chip placement), `fill_in` (typing + Enter submission), `image_multiple_choice`, `image_fill_in` (`ch1_postpakket_etiket.svg`, `ch10_fiets_schade.svg`, `naturalWidth: 253`), `luisteren` (`Listen` button + `Show Transcript` revealing `Audio Transcript:`), and image lightbox open + `Escape` close.
   - Confirmed completing/answering questions in `QuizModule` dynamically updates Dashboard XP (`0 XP` → `1 XP`).

---

## 4. Prioritized Bugs, Content, Question & SVG Issues

### Critical Issues (`0`)
None. No crashes, missing assets, broken quiz answer keys, or unreachable chapters/quizzes were found.

---

### Major Issues (`2`)

#### [MAJ-1] Stale Vocabulary Count (`1.066`) and Stale Pillar XP Math in `HomeView.js`
- **Locations:**
  - `src/components/HomeView.js:890, 891, 895`
  - `src/components/HomeView.js:610, 701, 711, 721, 975, 977`
- **Evidence:**
  - Lines `890–891` and `895` hardcode `"1.066 Resmi Müfredat Kelimesi"` / `"1,066 Core Curriculum Words"` / `'Müfredat (1.066)'` / `'Core (1,066)'`, whereas live `vocabulary.length` and `stats.totalBookWords` in `src/utils/progress.js:217` equal **`1,114`**.
  - Line `975` states `'1 Müfredat Kelimesi: ~1.88 XP'` (`2000/1066`) instead of **`~1.80 XP`** (`2000/1114`).
  - Line `977` states `'1 Doğru Soru: ~0.72 XP'` (`2200/3069`) instead of **`~0.85 XP`** (`2200/2600`).
  - Line `610` computes chapter mastery display as `Math.round((stats.completedChaptersCount/18)*500)` instead of `400` (`progress.js:474` caps Chapter Mastery at **`400 XP`**).
  - Lines `701`, `711`, `721` (Action Impact Strip) display `"+3.28 XP • 3.500 XP"`, `"+17.8 XP • 3.000 XP"`, and `"+27.8 XP • 500 XP"` instead of `progress.js` values (`~1.80 XP` core word / `2.000 XP` core cap, `+16.57 XP • 2.800 XP` for 169 sections, and `+22.2 XP • 400 XP` for 18 chapters).
- **Recommended Fix:** Replace hardcoded `"1.066"` / `"1,066"` with `{stats.totalBookWords.toLocaleString(...)}` (or `1.114` / `1,114`), align lines `610`, `701`, `711`, `721`, `975`, `977` with `src/utils/progress.js` (`2,800 / 400 / 300`, `1,114`, `2,600`).

#### [MAJ-2] Wrong Turkish Metadata (`"-im / yim"`) and Homograph Collision on Chapter 1 Vocab `1_27` (`"ben (zijn)"`)
- **Locations:**
  - `src/data/chapters/chapter1.js:31`: `{ id: "1_27", chapter: 1, nl: "ben (zijn)", en: "are", example: "Waar ben je?" }`
  - `src/data/vocabCategories.js:697-700`: `"1_27": { "pos": "verb", "context": "core_words", "tr": "-im / yim" }`
- **Evidence:**
  - In Chapter 1 dialogue (`"Wie ben jij?"` / `"Waar ben je?"`), `ben` is the inverted 2nd-person singular (`ben je` = `"are"` in English, `"-sin / sın"` in Turkish). However, `vocabCategories.js:700` assigns `tr: "-im / yim"` (1st-person `"I am"`, copied from `1_8`).
  - Additionally, because both `1_8` and `1_27` have the exact same `nl` string `"ben (zijn)"`, studying `1_27` on a Flashcard shows `"ben (zijn)"` with `"are"` (EN) and `"-im / yim"` (TR), contradicting itself and confusing a beginner learner who sees `"ben (zijn)"` twice with different English meanings.
- **Recommended Fix:** Change `1_27` in `chapter1.js:31` to `nl: "ben je (zijn)"` (or `nl: "ben (jij/je) (zijn)"`) and update `vocabCategories.js:700` `tr` to `"-sin / sın (sen)"`.

---

### Minor Issues & Pedagogical Polish (`6`)

#### [MIN-1] `r3_voc_ch3_03` (`image_fill_in`) Rejects Literal Word `"drankje"` Printed on the Invitation SVG
- **Location:** `src/data/quiz/chapters1_5.js:5118-5136` & `public/images/quiz/ch3_uitnodiging_etentje.svg`
- **Evidence:** The SVG text reads `"Op mijn verjaardag trakteer ik jullie op het eerste drankje!"`, while the prompt asks `"Sanne betaalt het eerste ___."` with `acceptedAnswers: ["rondje"]` only. Although `hintEn` mentions *"round of drinks"*, an A2 student reading the card literally may type `"drankje"` and be marked wrong despite producing natural Dutch (`het eerste drankje`).
- **Recommended Fix:** Add `"drankje"` to `acceptedAnswers` (`["rondje", "drankje"]`) or update the prompt to `"Sanne geeft haar vrienden een ___ in het café."`

#### [MIN-2] `r3_sum_ch8_03` (`matching`) Duplicate Negation Pool Chips & Distractor `"wel"` Ambiguity
- **Location:** `src/data/quiz/chapters6_10.js:4160-4207`
- **Evidence:** The matching pool contains `["geen", "niet", "niet", "geen", "niet", "nooit", "wel"]` (2× `"geen"`, 3× `"niet"`). `QuizModule.js` handles duplicate chips technically via `poolIdx`, so it does not break scoring. However, slot 2 (`"De woning ligt ___ ver van het centrum."`) is grammatically valid Dutch with distractor `"wel"` (*"The house IS indeed far from the center"*), relying solely on the learner reading `"negation word"` in the instruction.
- **Recommended Fix:** Replace distractor `"wel"` with `"niets"` or `"niemand"` so only `"niet"` makes sense in slot 2, and optionally vary sentences so the 5 slots test distinct negation/quantifier tokens rather than repeating `"niet"` 3 times.

#### [MIN-3] `QuizModule.js` Tag Input Does Not Match `q.skill` & Empty-Deck Screen Lacks Header Close Icon
- **Location:** `src/components/QuizModule.js:199-205, 694-730`
- **Evidence:** Cards display skill badges like `Luisteren` or `KNM`, yet typing `luisteren` in the `#tag` filter input (`input[list="quiz-tag-suggestions"]`) returns `0` questions for items that store `luisteren` only in `q.skill` (not `q.tags`), landing on the empty-deck screen which lacks the top-right `X` close button (only offering bottom `Close` / `Clear Filters`).
- **Recommended Fix:** Allow tag search / datalist to include `q.skill` (e.g., `luisteren`, `lezen`, `schrijven`, `spreken`, `knm`) or show a friendly "Filter by skill" pill bar.

#### [MIN-4] 11 Multiple-Choice Questions Have Option-Length Cue Bias (`>2.3×` Avg Distractor Length)
- **Locations:** `sum_ch4_019`, `sum_ch5_1019`, `sum_ch5_1028`, `sum_ch8_1045`, `sum_ch10_1031`, `sum_ch10_1032`, `r3_sum_ch8_05`, `sum_ch13_1051`, `sum_ch16_1036`, `sum_ch17_1042`, `sum_ch18_1052`.
- **Evidence:** In these 11 items, the correct answer is `49–109` characters while the 3 distractors average `17–47` characters (e.g., `r3_sum_ch8_05`: 109 chars vs 42 chars avg), allowing test-wise students to spot the longest option without reading carefully.
- **Recommended Fix:** Expand the distractors in these 11 items to match the syntactic weight and length of the correct answer.

#### [MIN-5] 7 Legacy Chapter 4–5 MC Questions Use Slash-Grouped Multi-Sentence Options
- **Locations:** `src/data/quiz/chapters1_5.js` (`sum_ch4_009`, `sum_ch4_018`, `sum_ch4_019`, `sum_ch4_1026`, `sum_ch4_1034`, `sum_ch4_1038`, `sum_ch5_1016`).
- **Evidence:** Options such as `"Goed, dank je. / Heel goed. / Prima. / Uitstekend."` bundle 4 phrases into one MC button, which feels more like a study table than an authentic Inburgering A2 exam item.
- **Recommended Fix:** Use a single natural Dutch response per MC option (keeping the alternate phrases in `explanationTr` / `explanationEn`).

#### [MIN-6] `LanguageContext.js:106` `t(key)` Prototype Property Lookup (Low Risk)
- **Location:** `src/contexts/LanguageContext.js:106`
- **Evidence:** Verified M4 caveat: `t(key)` accesses `(uiDictionary[lang] || uiDictionary.en)[key]` without `Object.prototype.hasOwnProperty.call(...)`. No current UI key triggers this, so impact is negligible.
- **Recommended Fix:** Guard lookup with `Object.prototype.hasOwnProperty.call(dict, key)`.

---

## 5. Pedagogical Assessment Across Inburgering A2 Skills

| Inburgering Exam Component | Coverage & Alignment Assessment | Teacher Recommendation |
|---|---|---|
| **Lezen (Reading Comprehension)** | **Excellent (`96/100`).** Every chapter (`1..18`) has a dedicated `Reading-X` passage with audio highlight sync, clickable glossary words, and comprehension questions; `dialoguesReading.js` adds 38 structured A2 reading texts (including pronoun reference `die/dat/er/daar`), and `image_multiple_choice` cards test authentic realia (NS timetables, *Kijkwijzer*, clinic signs, rental listings, flyers). | Ready for A2 exam prep; ensure students practice scanning schedules and negation (`geen/niet`, `behalve`, `mits`) in the visual posters. |
| **Luisteren (Listening)** | **Strong (`92/100`).** All 36 studio MP3s (`18` dialogues + `18` readings) have exact line/paragraph timestamp sync (including the fixed Ch 15 20-line split) plus adjustable `0.6x–1.4x` speed. The `76` `luisteren` quiz items cover practical voicemails (GP, municipality, bike shop, gym, train announcements) with accessible transcript toggles. | In headless/browser environments without a Dutch OS voice, Web Speech TTS (`speakDutch`) is silent while studio MP3s play natively; recommend noting to students to enable a Dutch (`nl-NL`) browser/OS voice for `QuizModule` `luisteren` items. |
| **Schrijven (Writing & Grammar Accuracy)** | **Strong (`91/100`).** `fill_in` (`50`) and `image_fill_in` (`52`) require active Dutch spelling and morphology (`veertien`, `zesenveertig`, `antwoordt`, `betaald`, `groot` vs `grote`, `belde hij` inversion, `Maria's`). `matching` (`250`) reinforces sentence-level grammar (`word order`, `bijzin`, `er/daar`, `separable verbs`). `ExerciseEngine` covers `1,987` textbook-style drills. | Authentic DUO *Schrijven* also includes short open-ended 2–3 sentence email/form writing; the upcoming 3 A2 exams (R6) should include guided short-message writing prompts alongside form fill-ins. |
| **Spreken (Speaking & Situational Response)** | **Good (`89/100`).** `66` `spreken`-tagged situational MC questions test polite pragmatics (*Wat zeg je bij de huisarts / caissière / politie / makelaar?*), and dialogues provide speed-controlled listen-and-repeat practice. | Because web quizzes cannot evaluate open microphone speech, reinforce speaking readiness in the 3 A2 exams with structured 2-turn conversational situational response tasks (*Vraag → Antwoord*). |
| **KNM (Kennis van de Nederlandse Maatschappij)** | **Very Good (`94/100`).** Chapters and `20` explicit `knm` items (plus embedded KNM in chapters) teach core Dutch civic & daily-life norms accurately: GP gatekeeping & **Huisartsenpost (HAP)** after-hours (`ch9`), **112 vs 0900-8844** & online *aangifte* (`ch18`), **Koningsdag** (`27 april`, `ch10`), Dutch birthday etiquette (*feliciteren van iedereen*, unwrapping gifts immediately, `ch11`), *Kijkwijzer* (`ch16`), rental definitions (*gestoffeerd vs gemeubileerd*, `ch8`), and *NS* train travel (`ch15`). | Excellent authentic Dutch cultural integration; well-calibrated for both KNM and daily life in the Netherlands. |

---

*End of Teacher E2E Walkthrough & Curriculum Audit Report.*

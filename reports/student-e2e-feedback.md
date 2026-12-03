# Zero-Dutch Beginner Student End-to-End Walkthrough & Feedback Report

**Persona:** Complete beginner learner (knows **zero Dutch**, relies on English and Turkish explanations, translations, hints, audio, and visuals to understand everything while aiming for A2).  
**Test Scope:** Live interactive Playwright browser walkthrough against `build/` on both **Desktop (`1280x800`)** and **Mobile (`390x844`)** viewports in **EN & TR** modes, complemented by a 100% programmatic comprehension audit of every chapter, section, vocabulary item, grammar topic, irregular verb, quiz question, SVG visual, and studio MP3 audio asset.  
**Console / Runtime Health:** `0` console errors, `0` uncaught page errors, `0` HTTP 4xx/5xx responses, `0` broken images, and `0` horizontal layout overflows (`scrollWidth > clientWidth`) on Desktop or Mobile.

---

## 1. Learner Journey Log (Zero-Dutch Beginner Experience)

### 1.1 First Impression, Home Dashboard & Language Switching (`EN` ↔ `TR`)
- **Desktop (`1280x800`) & Mobile (`390x844`):** Landing on the Home Dashboard in default `EN` mode (`localStorage.appLanguage` unset -> `'en'`), the **App Guide & Helpful Tips** accordion is expanded automatically (because progress < 5%), clearly introducing Dialogues, Reading Passages, Clickable Words, Flashcards, Grammar, Summaries, Progress, and Search.
- **First-Time Friction (Turkish Beginner):** When I wanted to switch the UI to **Turkish (`TR`)**, there was **no visible `TR | EN` language switcher** in the top header or on the Dashboard. I had to discover that the language toggle is tucked inside the **Account & Sync** modal (`fa-circle-user` icon in the top bar). Switching between `TR` and `EN` updated all header tooltips, guide cards, dashboard metrics, and quiz labels immediately and persisted to `localStorage`.
- **Progress & 10,000 XP System:** Expanding the Progress card and clicking the info (`i`) button opened the **10,000 XP Progress & Scoring System** modal, breaking down the 3 pillars (`3,500` Sections + `3,500` Vocabulary + `3,000` Quizzes). However, the modal text currently states **`1,066` Core Curriculum Words**, whereas the Overview card and live dataset actually contain **`1,114` curriculum words** (`stats.totalBookWords`). After marking a word Known/Unknown, flipping flashcards, and answering quiz questions, XP updated dynamically (e.g., `4 / 10.000 XP`) without needing a reload.

### 1.2 Chapters 1–18 Systematic Walkthrough (`1.1` → `18.5`)
I walked systematically through **all 18 chapters** (`1.1` through `18.5`) and all **169 sections** via the Chapter Selector dropdown and top Section Bar (Desktop) / collapsible progress bar (Mobile, e.g., `1 / 11`):
- **Chapters 1–4 (`Welkom`, `In de kantine`, `In het café`, `Op straat`):**
  - **Dialogues (`.1`)** were very welcoming for a zero-Dutch beginner: every speaker line is color-coded, paired with line-by-line EN/TR translations, studio audio (`ch1.mp3`–`ch4.mp3`), a `0.6x–1.4x` speed slider, and live word-by-word highlighting.
  - **Theory blocks** inside `.3`–`.9` are clearly written in both EN and TR (e.g., explaining Dutch reversed numbers like `21 = eenentwintig`, `ë` trema in `tweeëntwintig`, `u` vs `jij`, `ons/onze`, `de/het`, clock time `half elf = 10:30`).
  - **Big Beginner Wall in Section Exercises:** As soon as I reached the exercises inside `1.1`, `1.4`, `1.5`, `1.6`, `1.7`, `1.8`, `1.9`, and `Reading-1`, I ran into **Dutch-only exercise group instructions** (e.g., `1.4`: `"Opdracht 2: Vul een personaal pronomen in..."`, `1.5`: `"Opdracht 4: Beantwoord de vragen over getallen."`, `1.6`: `"Opdracht 7: Ga in alfabetische volgorde staan."`) and **Dutch-only comprehension prompts** (`1.1_smart_1..6`, `reading_1_1..20`). Worse, clicking **Verify Answers** when I got an answer wrong only showed `"❌ Incorrect. The correct answer is: ..."` with **no explanation** of *why*.
- **Chapters 5–10 (`Op de markt`, `In een restaurant`, `In een kledingzaak`, `Bij de makelaar`, `Bij de huisarts`, `Bij de fietsenmaker`):**
  - Practical daily-life dialogues and vocabulary guides (`CHAPTER_VOCAB_GUIDES[5..10]`) helped ground real-world scenarios (doctor appointments, bike repair, clothing sizes, housing contracts).
  - Reading passages (`Reading-5..10`) all have studio MP3s and clickable words, though their comprehension questions remain Dutch-only without pre-answer translation hints or post-answer explanations.
- **Chapters 11–18 (`Op een verjaardag`, `Naar de Evenementenhal`, `Bij vrienden`, `In de sportschool`, `In de trein`, `Naar de bioscoop`, `Thuis`, `Bij de politie`):**
  - Grammar complexity increases smoothly (comparatives, `perfectum`/`imperfectum`, separable verbs, `zullen`, `er/daar`, `omdat/want/terwijl/nadat/zodat` subclauses).
  - By Chapter 18 (`18.5_smart_4..5`), pronunciation questions ask about `achtervoegsel '-isch'` and `raspende keelklank /ch/` purely in Dutch without EN/TR glosses for linguistic terminology.

### 1.3 Clickable Words & Global Dictionary Search
- **Dialogue & Reading Clickable Words:** All **1,114** curriculum words exist in `globalDictionary` (`3,484` total entries), so clicking content words like `Goedemorgen`, `allemaal`, `Welkom`, or `Dijkstra` opened a crisp popup showing **TR**, **GB (EN)**, Dutch example sentence, TTS speaker button, and `Known`/`Unknown` buttons.
- **Two Beginner Pain Points Observed Live:**
  1. Clicking a very common word like **`in`** in Chapter 1 Dialogue returned **30+ multi-word idioms** from Chapters 5–18 (such as `"een slag in het wiel"`, `"gehaktballetjes in tomatensaus"`, `"in de donkere zaal"`). On Mobile (`390x844`), that stretched the popup to `380px` height (`y=466, h=380 -> bottom 846px`, `2px` past the `844px` viewport bottom) and overwhelmed a Chapter 1 learner.
  2. Tokens wrapped in quotes or Dutch apostrophes (`'alles`, `liefde'`, `'zomerhitte'`, `hobby's`, `edit's`, `zo’n`) and numeric times (`16.00`, `20.15`) missed `globalDictionary`. Any word hitting `fallbackDictionary` (`App.js`, `DialogueSection.js`, `ReadingPassage.js`) gets an English translation (`en: fallback`) but hardcodes **`tr: "Çeviri bulunamadı"`**, and `"dag"` maps to `"dag"`!
- **Global Dictionary Search (Desktop Header & Mobile Search Modal):** Searching `"huis"` found `"het huis"` with EN/TR meanings; searching an unknown string (`"xyzzydutch"`) correctly offered the **Add Word (`Custom Word Modal`)** flow so a beginner can save custom words to **My Word Pool**.

### 1.4 Vocabulary Section (`.2`) & Flashcards
- **Vocabulary Section:** Switching between **Alphabetical**, **Functional**, and **Contextual** groupings worked cleanly; the Chapter Guide toggle (`CHAPTER_VOCAB_GUIDES`) gave high-value grammar/vocab summaries in both EN and TR.
- **Flashcards:** Tested **Chapter Words**, **My Word Pool**, **Book's Word Pool (`3,484` cards)**, **Dialogue/Reading Unknowns**, **Only Unknowns**, 3D card **Flip**, **Speak** audio, and **Know / Don't Know** buttons. All 1,114 chapter words resolve both EN and TR translations via `resolveFlashcardWord`.

### 1.5 Grammar Reference (14 Topics) & Irregular Verbs (130 Verbs)
- **Grammar Reference:** Walked all **14 topics** (`verbs_present` through `pronouns_summary`) in both EN and TR. The explanations, color-coded tables, and `Let op!` callout boxes are among the strongest beginner-friendly parts of the app, and each topic's **Practice** button opens a dedicated quiz filtered to its sub-tags (`28` to `269` questions per topic).
- **Irregular Verbs:** All **130 verbs** loaded with **All (130)**, **Dialogue Core (55)**, **Very Frequent (107)**, and **Starred** filter pills plus search and pinning. However, the **390 Dutch example sentences** (`Pr`, `Im`, `Pf`) have **no EN/TR translations**, **no clickable words**, and **no audio play button** on verb cards—making it hard for a zero-Dutch beginner to know how to pronounce irregular shifts (`zwoer`, `schrok`, `vocht`) or understand sentences like `"Het deeg rees omhoog."`.

### 1.6 HomeView Quiz Hub (42 Topics) & Multi-Format QuizModule
- **HomeView Quiz Hub:** Confirmed **42 topic cards** (`18` Chapter Quizzes + `6` Grammar/Skill Quizzes + `18` Vocab Quizzes), every card displaying solved/accuracy/correct-incorrect stats and launching `QuizModule` cleanly (`15` to `250` questions per card).
- **Quiz Formats Tested Live (Desktop & Mobile):**
  - `multiple_choice` (`1,196` Qs) & `fill_in` (`50` Qs): Responsive option grids, inline blank input, bilingual hints on all `fill_in` questions, and rich post-answer `explanationTr`/`explanationEn`.
  - `matching` (`250` Qs): Sticky **Word Pool** at the top on mobile/desktop + clickable blank slots + Reset button worked smoothly without horizontal overflow.
  - `image_multiple_choice` (`52` Qs) & `image_fill_in` (`52` Qs): Verified contextual SVGs (`ch2_kantine_klok.svg`, `ch2_stamboom_familie.svg`, `ch2_weekagenda.svg`) loaded cleanly (`naturalWidth > 0`), **Zoom Lightbox** opened and closed on `Escape`, and hints + explanations were clear after answering.
  - `luisteren` (`76` Qs): Tested **Listen**, `0.8x / 1.0x` playback rate toggle, and **Show Transcript / Hide Transcript** toggle (`audioText` displayed clearly).
  - **Beginner Gap in QuizModule:** Unlike `fill_in` (which shows `hintTr`/`hintEn`) and `luisteren` (which has `Show Transcript`), `multiple_choice`, `image_multiple_choice`, and `matching` questions show **Dutch-only prompts** before answering, with no clickable words or optional `"Show Clue / Prompt Translation"` toggle—and Chapter 1 randomizes right into `difficulty: 4–5` questions (`r3_voc_ch1_05` on `"tussenvoegsel"`, `r3_sum_ch1_05`) on Question #1.

---

## 2. Coverage Confirmation (0 Skipped)

| Area | Total Count | Audited / Visited | Skipped | Notes |
|---|---:|---:|---:|---|
| **Chapters** | 18 | **18 / 18** | 0 | Chapters 1–18 walked in live Chromium (`1280x800`) + full source audit |
| **Sections** | 169 | **169 / 169** | 0 | All `.1` Dialogues, `.2` Vocab, grammar/exercise, `Reading-1..18`, `On-Class-1..18` |
| **Section Exercise Groups / Qs** | 342 groups / 1,987 Qs | **342 / 342 & 1,987 / 1,987** | 0 | `1,307` multiple_choice + `680` fill_in |
| **Vocabulary & Flashcards** | 1,114 | **1,114 / 1,114** | 0 | 100% EN, TR (`WORD_METADATA`), and Dutch examples present; `3,484` `globalDictionary` entries |
| **Chapter Vocab Guides** | 18 | **18 / 18** | 0 | All 18 bilingual (`tr` + `en`) guides verified |
| **Grammar Reference Topics** | 14 | **14 / 14** | 0 | All 14 topics visited in live UI + all 14 sub-tag quizzes audited (`28`–`269` Qs each) |
| **Irregular Verbs** | 130 | **130 / 130** | 0 | 107 `freq`, 55 `dialogueCore`, all filters & pinning verified |
| **HomeView Quiz Sub-Tags** | 42 | **42 / 42** | 0 | `18` chapter + `6` grammar/skill + `18` vocab cards (`min=15`, `max=250` Qs) |
| **On-Class Summary Sub-Tags** | 18 | **18 / 18** | 0 | `summary_ch1..summary_ch18` (`41`–`86` Qs each) |
| **Quiz Question Bank** | 1,600 | **1,600 / 1,600** | 0 | `1,196` MC, `250` matching, `52` image-MC, `52` image-fill, `50` fill-in; `0` missing EN/TR explanations |
| **Contextual Visuals (SVGs)** | 97 | **97 / 97** | 0 | All 97 referenced, valid `<svg>` + `viewBox`, `0` missing files, `0` `imageAlt` spoilers |
| **Studio Audio MP3s** | 36 | **36 / 36** | 0 | `18` dialogue MP3s + `18` reading MP3s verified present in `build/audio/` |

---

## 3. Clarity & Beginner-Friendliness Assessment

### What Genuinely Helped a Zero-Dutch Beginner
1. **Bilingual Dialogue & Reading Architecture:** Line-by-line EN & TR translations under every dialogue bubble, speaker color-coding, natural studio audio (`36` MP3s) with `0.6x–1.4x` speed slider, and word-level lookup across `3,484` dictionary entries make reading/listening approachable from Day 1.
2. **Grammar Reference & Chapter Vocab Guides:** The 14 Grammar modules and 18 `CHAPTER_VOCAB_GUIDES` explain Dutch concepts (word order inversion, `de`/`het`, `ons`/`onze`, `er`/`daar`, `half elf` clock time, `bijzin` verb-final order) clearly in both EN and TR with highlighted tables and `Let op!` traps.
3. **QuizModule Learning Scaffolds (Post-Answer & Fill-In/Luisteren):**
   - `100%` of `1,600` quiz questions have bilingual `explanationTr` and `explanationEn` (with only 5 formulaic edge cases).
   - `100%` of `fill_in` (`50/50`) and `image_fill_in` (`52/52`) questions provide helpful `hintTr`/`hintEn` telling beginners exact format expectations (e.g., *"Write the page number as a Dutch word"*).
   - `100%` of `luisteren` (`76/76`) questions provide `audioText`, `0.8x` slow-down toggle, and `Show Transcript`.
   - The `97` contextual SVGs (forms, clocks, weekly planners, café receipts, family trees, street scenes) are clean, legible, free of tiny unreadable text (`minFontSize >= 10`), and require inspecting the visual rather than guessing.

### Where a Zero-Dutch Beginner Got Confused or Stuck
1. **Inconsistent Bilingual Coverage in Section Exercises (`ExerciseEngine.js` & `chapter1..18.js`):** Unlike Grammar, Dialogues, and `QuizModule`, section exercises (the first interactive exercises inside every chapter) frequently drop English/Turkish instructions (`189/342` Dutch-only, `133/342` Dutch+EN without TR) and show **zero explanations** when an answer is marked wrong.
2. **No Pre-Answer Dictionary/Clue Support in `QuizModule` or `ExerciseEngine`:** A beginner who doesn't yet recognize words in `questionNl` (especially multi-sentence KNM/reading prompts or Chapter 1 diff 4–5 items) cannot click words inside quiz prompts to translate them, nor toggle an optional beginner translation hint.
3. **Hidden Language Switcher & Overloaded Common-Word Popups:** Having `TR | EN` hidden inside the Account/Sync modal and having `"in"` return 30+ unrelated idioms create avoidable friction on a student's very first session.

---

## 4. Bugs, UI Friction, & Content Issues Found (Prioritized)

### Critical

| # | Issue | Location / IDs | Beginner Impact & Fix Suggestion |
|---|---|---|---|
| **C1** | **55.3% of section exercise group instructions are Dutch-only (`189/342`) and 38.9% lack Turkish (`133/342`)** | `src/components/ExerciseEngine.js:405`, `src/components/DialogueSection.js:1144`, `src/data/chapters/chapter1.js`..`chapter18.js` (e.g., `1.4 Opdracht 2`, `1.5 Opdracht 4 & 5`, `1.6 Opdracht 7`, `1.7 Opdracht 8`, `2.4 Opdracht 3`, `2.5 Opdracht 4`, `2.7 Opdracht 10`) | A zero-Dutch beginner in TR or EN mode cannot understand instructions like *"Vul een personaal pronomen in"* or classroom relics like *"Je krijgt een blad van je docent. (Klassikale oefening)"*. **Fix:** Support `instructionTr` / `instructionEn` in `ExerciseEngine.js` & `DialogueSection.js`, populate bilingual instructions for all 342 groups, and adapt classroom-only wording to the online exercises. |
| **C2** | **Section exercises (`1,987` Qs) show zero explanations on wrong answers & `534` Reading/Dialogue questions (`360` Reading + `174` Dialogue) are Dutch-only** | `src/components/ExerciseEngine.js:468-473`, `src/components/DialogueSection.js:1147-1190`, `src/data/chapters/chapter1.js`..`chapter18.js` (`1.1_smart_1..6`, `reading_1_1..20`, etc.) | Getting an answer wrong only prints `"Incorrect. The correct answer is: ..."` without explaining *why*; beginners also cannot understand Dutch-only reading/dialogue comprehension questions without looking up words externally. **Fix:** Add `explanationTr`/`explanationEn` rendering in `ExerciseEngine.js`/`DialogueSection.js`, and add optional EN/TR prompt glosses or clickable words on section questions. |
| **C3** | **`QuizModule` lacks pre-answer word lookup or beginner translation clue, and Chapter 1 starts with random `difficulty: 4–5` prompts** | `src/components/QuizModule.js:823-881`, `src/data/quiz/chapters1_5.js` (`r3_sum_ch1_04..05`, `r3_voc_ch1_05`, `r3_voc_ch1_12..13`) | A true zero-Dutch beginner opening Chapter 1 Quiz can immediately land on a difficulty-5 Dutch-only prompt (`"Je vult een formulier van de gemeente in... Wat schrijf je bij het vak 'tussenvoegsel'?"`) with no way to click words or peek at a beginner clue before guessing. **Fix:** Make words in `questionNl` clickable (or add a toggleable `"Show Prompt Hint"` for `diff <= 2` / Ch 1–3) and consider progressive ordering (easier questions first) when `selectedDifficulty === null`. |

### Major

| # | Issue | Location / IDs | Beginner Impact & Fix Suggestion |
|---|---|---|---|
| **M1** | **Hardcoded `1,066` / `1.066` Core Curriculum Words in Progress Math Modal (actual is `1,114`)** | `src/components/HomeView.js:890, 891, 895` | Contradicts the Overview card (`0 / 1,114`) and misstates total vocabulary size. **Fix:** Interpolate `{stats.totalBookWords.toLocaleString()}` instead of hardcoded `1.066` / `1,066`. |
| **M2** | **`fallbackDictionary` hardcodes `tr: "Çeviri bulunamadı"` even when English fallback exists, and maps `"dag": "dag"`** | `src/App.js:56, 111`, `src/components/DialogueSection.js:33, 520, 624`, `src/components/ReadingPassage.js:31` | Turkish beginners hitting a fallback word see `"Çeviri bulunamadı"` while EN users see the translation; `"dag"` shows `"dag"` in EN. **Fix:** Add Turkish meanings to `fallbackDictionary`, fix `"dag"` (`"day / hello"` / `"gün / merhaba"`), and centralize into a single shared module. |
| **M3** | **Language Switcher (`TR` / `EN`) is hidden inside the Account & Sync (`fa-circle-user`) modal** | `src/App.js:1339-1444`, `src/components/AuthModal.js:293-315` | Default language is `'en'`; Turkish learners with limited English may not think to open the Profile/Cloud Sync icon just to switch the app to Turkish. **Fix:** Add a compact `TR | EN` pill directly in the top header or Dashboard banner. |
| **M4** | **Clicking common words (`"in"`, `"de"`) in Dialogue/Reading popups returns 30+ unrelated advanced idioms and clips `2px` on mobile** | `src/components/DialogueSection.js:607-641, 1243`, `src/components/ReadingPassage.js` | Clicking `"in"` in Ch 1 Dialogue showed `"gehaktballetjes in tomatensaus"` and `"een slag in het wiel"`, stretching the mobile popup to `380px` (`y=466+380=846px` on `844px` height). **Fix:** Limit initial popup results to top 5 exact/relevant matches (with a `"Show all"` expander) and clamp mobile height/top inside `844px` with `12px` bottom margin. |
| **M5** | **Irregular Verbs (`130` cards) lack audio pronunciation & EN/TR translations for all `390` example sentences** | `src/components/IrregularVerbs.js:472-548` | Beginners cannot hear irregular past-tense vowel shifts (`zwoer`, `schrok`, `vocht`) or understand example sentences like `"Het deeg rees omhoog."`. **Fix:** Add a TTS speaker button per verb/example and EN/TR translations for `ex.pres`, `ex.imp`, `ex.perf`. |

### Minor

| # | Issue | Location / IDs | Beginner Impact & Fix Suggestion |
|---|---|---|---|
| **m1** | **22 quoted / apostrophe-inflected tokens and times miss dictionary lookup in Dialogues & Readings** | `src/utils/speech.js` (`parseTextTokens`), `DialogueSection.js`, `ReadingPassage.js` (`'alles`, `liefde'`, `'zomerhitte'`, `hobby's`, `edit's`, `zo’n`, `16.00`) | Clicking `'alles` or `hobby's` yields `"Not found in dictionary"`. **Fix:** Strip leading/trailing straight & curly quotes (`'`, `’`) in token cleaning and strip plural `'s` on fallback. |
| **m2** | **5 quiz questions have identical formulaic `explanationEn` and `explanationTr`** | `q_sep_017`, `q_sep_018`, `q_sep_021`, `q_sep_025`, `r3_gr_pres_03` | E.g., `r3_gr_pres_03` uses `"'ik' -> heb, 'u' -> bent, 'hij' -> is, 'wij' -> hebben."` for both EN and TR without explaining verb meanings or grammar rules. **Fix:** Write distinct beginner-friendly EN and TR explanations. |
| **m3** | **680 section `fill_in` exercises lack structured `hintTr`/`hintEn` (unlike `QuizModule`)** | `src/components/ExerciseEngine.js`, `src/data/chapters/chapter1..18.js` (e.g. `1.4_opd2_1..6`) | Some chapter fill-ins don't tell a beginner what word type/clue is expected unless they read the Dutch-only group header. **Fix:** Support `hintTr`/`hintEn` badges under `fill_in` inputs in `ExerciseEngine.js`. |
| **m4** | **Pronunciation exercises use untranslated Dutch linguistic jargon** | `src/data/chapters/chapter18.js` (`18.5_smart_4..5`: `achtervoegsel`, `klankcombinatie`, `raspende keelklank`) | Beginners need EN/TR glosses for phonetic terms and direct audio playback of the isolated sound/word. |

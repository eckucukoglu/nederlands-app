import assert from 'node:assert/strict';
import { CONFIG } from '../config.mjs';
import { runWithContext } from '../lib/browser.mjs';
import {
  waitForAppReady,
  openAuthModal,
  closeAuthModal,
  setLanguageViaModal,
  goHome,
  openChapter,
  openSection,
  openNavTab,
  openHomeTab,
  expandProgressAccordion,
  searchDesktop,
  searchMobile,
  waitForQuizModal,
  closeQuizModal,
  getQuizProgress,
  filterQuizByTag,
  skipQuizQuestion,
  inspectQuizQuestion,
  findQuizQuestion,
  findQuizQuestionAcrossTags,
  selectQuizDifficulty,
  clearQuizFiltersIfAny,
  getFeedbackCorrectAnswer,
  clickExactMcOption,
  isMobileSectionBarVisible,
  installEnglishOnlySpeechMock,
  attachSpeechNetworkTracker,
  getSpeechTelemetry,
  waitForDutchSpeechEvent,
  assertDutchSpeechResult
} from '../lib/helpers.mjs';
import {
  assertNoHorizontalOverflow,
  assertAssetHttpOk,
  assertQuizVisualRendered,
  readDashboardStats,
  getLocalStorageJson
} from '../lib/opaque-assert.mjs';

export const tier2Tests = [
  // ======================== F-01: Bilingual Boundaries ========================
  {
    id: 'T2-01',
    tier: 'Tier 2',
    feature: 'F-01',
    title: 'Unknown/corrupt localStorage.appLanguage falls back safely',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-01', seedStorage: { appLanguage: 'de' } }, async ({ page }) => {
        await waitForAppReady(page);
        await page.locator('main h2:has-text("Mijn Dashboard")').waitFor({ state: 'visible' });
        const body = await page.locator('main').innerText();
        assert.ok(body.trim().length > 50, 'App rendered blank screen on unknown appLanguage');
      });
    }
  },
  {
    id: 'T2-02',
    tier: 'Tier 2',
    feature: 'F-01',
    title: 'Rapid TR <-> EN <-> TR toggling leaves zero mixed-language stale state',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-02' }, async ({ page }) => {
        await waitForAppReady(page);
        await openAuthModal(page);
        await page.locator('button:text-is("TR")').click();
        await page.locator('button:text-is("EN")').click();
        await page.locator('button:text-is("TR")').click();
        await closeAuthModal(page);

        const mainText = await page.locator('main').innerText();
        assert.ok(mainText.includes('Kitap İlerlemesi'), 'Expected TR "Kitap İlerlemesi"');
        assert.ok(!mainText.includes('Course Progress'), 'Mixed EN label "Course Progress" leaked into TR state');

        // Verify HomeView TR | EN pill toggle (dashboard-lang-toggle)
        const dashToggle = page.locator('[data-testid="dashboard-lang-toggle"], #dashboard-lang-toggle').first();
        await dashToggle.waitFor({ state: 'visible' });
        const enPillBtn = dashToggle.locator('button:has-text("EN")');
        if ((await enPillBtn.count()) > 0) {
          await enPillBtn.first().click();
        } else {
          await dashToggle.click();
        }
        const enText = await page.locator('main').innerText();
        assert.ok(enText.includes('Course Progress'), 'Expected EN "Course Progress" after toggling dashboard-lang-toggle');
        assert.ok(!enText.includes('Kitap İlerlemesi'), 'Mixed TR label "Kitap İlerlemesi" leaked after toggling to EN');

        const trPillBtn = dashToggle.locator('button:has-text("TR")');
        if ((await trPillBtn.count()) > 0) {
          await trPillBtn.first().click();
        } else {
          await dashToggle.click();
        }
        const trText2 = await page.locator('main').innerText();
        assert.ok(trText2.includes('Kitap İlerlemesi'), 'Expected TR "Kitap İlerlemesi" restored via dashboard-lang-toggle');
        assert.ok(!trText2.includes('Course Progress'), 'Mixed EN label "Course Progress" leaked after toggling back to TR');
      });
    }
  },
  {
    id: 'T2-03',
    tier: 'Tier 2',
    feature: 'F-01',
    title: 'Speech speed slider clamped at 0.6x & 1.4x; corrupt speechRate recovers',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-03', seedStorage: { speechRate: '99' } }, async ({ page }) => {
        await waitForAppReady(page);
        await openAuthModal(page);
        const slider = page.locator('input.analog-speed-slider').last();
        assert.equal(await slider.getAttribute('min'), '0.6');
        assert.equal(await slider.getAttribute('max'), '1.4');

        const initialText = await page.locator('div.fixed').innerText();
        assert.ok(initialText.includes('1.00x'), `Expected corrupt speechRate=99 to recover to 1.00x, got: ${initialText}`);

        await slider.fill('0.6');
        assert.ok((await page.locator('div.fixed').innerText()).includes('0.60x'));
        await slider.fill('1.4');
        assert.ok((await page.locator('div.fixed').innerText()).includes('1.40x'));
        await closeAuthModal(page);
      });
    }
  },
  {
    id: 'T2-04',
    tier: 'Tier 2',
    feature: 'F-01',
    title: 'Corrupted localStorage & invalid lastVisitedTab_* recover gracefully without XP wipe',
    run: async ({ browser, baseUrl }) => {
      // 1. Corrupt JSON & wrong-type values across storage keys + invalid lastVisitedTab_1
      await runWithContext(browser, baseUrl, {
        testId: 'T2-04-corrupt',
        seedStorage: {
          completedSections: '{bad_json',
          quizHistory: '{bad_json',
          globalWordPool: '{corrupt_json',
          questionStats: '{corrupt_json',
          starredIrregularVerbs: '{"not":"array"}',
          flashcardStats: '{corrupt_json',
          dialogueWordStatuses_1: '{corrupt_json',
          readingWordStatuses_1: '{corrupt_json',
          vocabularyWordStatuses_1: '{corrupt_json',
          dialogueUnknowns_1: '["string_el", 123, null, {"nl":"huis"}]',
          readingUnknowns_1: '["string_el", 123, null, {"nl":"huis"}]',
          'sectionExerciseResult_1.1': 'true',
          lastVisitedChapter: '1',
          lastVisitedTab_1: 'corrupt_garbage_tab_999'
        }
      }, async ({ page, pageErrors }) => {
        await waitForAppReady(page);
        assert.equal(pageErrors.length, 0, `Expected 0 pageerrors on boot, got: ${pageErrors.join(' | ')}`);
        await page.locator('main h2:has-text("Mijn Dashboard")').waitFor({ state: 'visible' });
        assert.ok((await page.locator('main').innerText()).trim().length > 50, 'Dashboard rendered blank <main>');

        await openChapter(page, 1);
        await openSection(page, '1.1');
        await page.locator('main h3:has-text("Dialoog Lezen en Luisteren")').waitFor({ state: 'visible' });
        assert.ok((await page.locator('main').innerText()).trim().length > 50, '1.1 Dialogue rendered blank <main>');
        // Primitive sectionExerciseResult_1.1='true' must not render blank "Correct • Incorrect" badge
        const diagResultBadgeCount = await page.locator('main span.text-emerald-400:has-text("Correct")').count();
        assert.equal(diagResultBadgeCount, 0, 'Expected primitive sectionExerciseResult_1.1 to fall back to null');

        // Exercise word-popup toggle & fa-check-double against non-object elements in dialogueUnknowns_1
        const dWord = page.locator('main p span[style*="dotted"]').first();
        await dWord.waitFor({ state: 'visible' });
        await dWord.click();
        const dPopup = page.locator('[data-word-lookup-popup="true"]');
        await dPopup.waitFor({ state: 'visible' });
        const dKnownBtn = dPopup.locator('button[title="I know"], button[title="Biliyorum"]').first();
        if ((await dKnownBtn.count()) > 0) {
          await dKnownBtn.click();
        } else {
          await dPopup.locator('div.rounded-r-full').first().click();
          await page.mouse.click(5, 5);
        }
        await dPopup.waitFor({ state: 'hidden' });

        await page.evaluate(() => {
          window.localStorage.setItem('dialogueUnknowns_1', JSON.stringify(['string_el', 123, null, { nl: 'huis' }]));
        });
        await page.locator('main button:has(i.fa-check-double)').first().click();
        const sanitizedDialogueUnknowns = await getLocalStorageJson(page, 'dialogueUnknowns_1');
        assert.ok(
          Array.isArray(sanitizedDialogueUnknowns) &&
            sanitizedDialogueUnknowns.every(w => w && typeof w === 'object' && typeof w.nl === 'string'),
          `Expected sanitized dialogueUnknowns_1 array, got: ${JSON.stringify(sanitizedDialogueUnknowns)}`
        );
        assert.equal(pageErrors.length, 0, `Expected 0 pageerrors after Dialogue unknowns interactions, got: ${pageErrors.join(' | ')}`);

        await openSection(page, 'Reading-1');
        await page.locator('main button:has-text("Play Full Text")').waitFor({ state: 'visible' });
        assert.ok((await page.locator('main').innerText()).trim().length > 50, 'Reading-1 rendered blank <main>');

        // Exercise word-popup toggle & fa-check-double against non-object elements in readingUnknowns_1
        const rWord = page.locator('main p span[style*="dotted"]').first();
        await rWord.waitFor({ state: 'visible' });
        await rWord.click();
        const rPopup = page.locator('[data-word-lookup-popup="true"]');
        await rPopup.waitFor({ state: 'visible' });
        const rKnownBtn = rPopup.locator('button[title="I know"], button[title="Biliyorum"]').first();
        if ((await rKnownBtn.count()) > 0) {
          await rKnownBtn.click();
        } else {
          await rPopup.locator('div.rounded-r-full').first().click();
          await page.mouse.click(5, 5);
        }
        await rPopup.waitFor({ state: 'hidden' });

        await page.evaluate(() => {
          window.localStorage.setItem('readingUnknowns_1', JSON.stringify(['string_el', 123, null, { nl: 'huis' }]));
        });
        await page.locator('main button:has(i.fa-check-double)').first().click();
        const sanitizedReadingUnknowns = await getLocalStorageJson(page, 'readingUnknowns_1');
        assert.ok(
          Array.isArray(sanitizedReadingUnknowns) &&
            sanitizedReadingUnknowns.every(w => w && typeof w === 'object' && typeof w.nl === 'string'),
          `Expected sanitized readingUnknowns_1 array, got: ${JSON.stringify(sanitizedReadingUnknowns)}`
        );
        assert.equal(pageErrors.length, 0, `Expected 0 pageerrors after Reading unknowns interactions, got: ${pageErrors.join(' | ')}`);

        await openSection(page, '1.2');
        await page.locator('main h1:has-text("Chapter 1 - Vocabulary")').waitFor({ state: 'visible' });
        assert.ok((await page.locator('main').innerText()).trim().length > 50, 'Vocabulary-1 rendered blank <main>');

        await openNavTab(page, 'verbs');
        const verbCount = await page.locator('main div.grid > div.bg-slate-800.rounded-2xl').count();
        assert.equal(verbCount, CONFIG.cardinalities.irregularVerbs, `Expected 130 verbs on wrong-type starredIrregularVerbs, got ${verbCount}`);
        assert.ok((await page.locator('main').innerText()).trim().length > 50, 'Irregular Verbs rendered blank <main>');
        assert.equal(pageErrors.length, 0, `Expected 0 pageerrors across views, got: ${pageErrors.join(' | ')}`);
      });

      // 2. Corrupt lastVisitedTab_1 with progress + corrupt quizHistory paired with valid starredIrregularVerbs
      await runWithContext(browser, baseUrl, {
        testId: 'T2-04-tab-and-xp',
        seedStorage: {
          lastVisitedChapter: '1',
          lastVisitedTab_1: 'corrupt_garbage_tab_999',
          completedSections: { '1.1': true },
          quizHistory: '{corrupt_json',
          starredIrregularVerbs: ['gaan', 'zijn', 'hebben', 'komen', 'doen', 'zien', 'zeggen', 'geven', 'nemen', 'vinden']
        }
      }, async ({ page, pageErrors }) => {
        await waitForAppReady(page);
        assert.equal(pageErrors.length, 0, `Expected 0 pageerrors on corrupt tab/quizHistory boot, got: ${pageErrors.join(' | ')}`);
        const bootMain = (await page.locator('main').innerText()).trim();
        assert.ok(bootMain.length > 50, 'Expected non-empty <main> fallback when lastVisitedTab_1 is invalid');

        await goHome(page);
        await page.locator('main h2:has-text("Mijn Dashboard")').waitFor({ state: 'visible' });
        await expandProgressAccordion(page);
        const stats = await readDashboardStats(page);
        assert.ok(
          stats.wordsXP > 0,
          `Expected valid starredIrregularVerbs to yield wordsXP > 0 when quizHistory is corrupt, got: ${JSON.stringify(stats)}`
        );
        assert.equal(pageErrors.length, 0, `Expected 0 pageerrors on Dashboard, got: ${pageErrors.join(' | ')}`);
      });

      // 3. Non-string nl/en/tr/example in globalWordPool & *Unknowns_1, plus object favoriteSections must not crash
      await runWithContext(browser, baseUrl, {
        testId: 'T2-04-nonstring-nl',
        seedStorage: {
          globalWordPool: '{"nonStringNl":{"nl":99,"status":"known"},"arrNl":{"nl":["bad"],"status":"known"},"badEn":{"nl":"xyzprobe","en":123,"tr":{"a":1},"example":["bad"],"status":"known"},"valid":{"nl":"huis","status":"known"}}',
          dialogueUnknowns_1: '[{"nl":"xyzprobe","en":123,"tr":{"a":1},"example":["bad"]}]',
          favoriteSections: '{"1.1":{"nested":"obj"}}',
          starredIrregularVerbs: '[null,123,"zijn"]',
          quizHistory: '{"q1":null,"q2":"bad"}',
          flashcardStats: '{"w1":null,"w2":"bad"}'
        }
      }, async ({ page, pageErrors }) => {
        await waitForAppReady(page);
        assert.equal(pageErrors.length, 0, `Expected 0 pageerrors on malformed storage boot, got: ${pageErrors.join(' | ')}`);
        assert.ok((await page.locator('header').count()) >= 1, 'Expected <header> to mount');
        assert.ok((await page.locator('main').count()) >= 1, 'Expected <main> to mount');
        await page.locator('main h2:has-text("Mijn Dashboard")').waitFor({ state: 'visible' });
        assert.ok((await page.locator('main').innerText()).trim().length > 50, 'Dashboard rendered blank <main> on malformed storage');

        // Global search on non-string en/tr/example entry and non-existent fallback must not crash
        await searchDesktop(page, 'xyzprobe');
        await page.locator('header').getByText('xyzprobe', { exact: false }).first().waitFor({ state: 'visible' });
        await searchDesktop(page, 'zzzznonexistent');
        await page.locator('header').getByText('zzzznonexistent', { exact: false }).first().waitFor({ state: 'visible' });
        assert.equal(pageErrors.length, 0, `Expected 0 pageerrors on dictionary search with malformed word entry, got: ${pageErrors.join(' | ')}`);

        // Flashcards My Word Pool & Chapter 1 Dialogue (Unknowns) must not crash on non-string en/tr/example
        await openNavTab(page, 'flashcards');
        assert.ok((await page.locator('main').innerText()).trim().length > 50, 'Flashcards rendered blank <main>');
        await page.locator('main button:has-text("Chapter Words")').click();
        await page.locator('main button:has-text("Dialogue (Unknowns)")').click();
        await page.locator('main h3:has-text("xyzprobe")').waitFor({ state: 'visible' });
        assert.equal(pageErrors.length, 0, `Expected 0 pageerrors in Flashcards with malformed entries, got: ${pageErrors.join(' | ')}`);

        // Opening section 1.1 with malformed favoriteSections must not crash
        await openChapter(page, 1);
        await openSection(page, '1.1');
        await page.locator('main h3:has-text("Dialoog Lezen en Luisteren")').waitFor({ state: 'visible' });
        assert.equal(pageErrors.length, 0, `Expected 0 pageerrors on 1.1 with malformed favoriteSections, got: ${pageErrors.join(' | ')}`);
      });
    }
  },
  {
    id: 'T2-05',
    tier: 'Tier 2',
    feature: 'F-01',
    title: 'Language switch persists when closing modal via backdrop click',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-05' }, async ({ page }) => {
        await waitForAppReady(page);
        await setLanguageViaModal(page, 'tr', { closeViaBackdrop: true });
        await page.reload({ waitUntil: 'domcontentloaded' });
        await waitForAppReady(page);
        const body = await page.locator('main').innerText();
        assert.ok(body.includes('Kitap İlerlemesi'), 'Expected TR to persist after backdrop-close & reload');
      });
    }
  },

  // ======================== F-02: Chapter & Section Boundaries ========================
  {
    id: 'T2-06',
    tier: 'Tier 2',
    feature: 'F-02',
    title: 'Chapter boundary 1 (first) & 18 (last) arrow-key navigation',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-06' }, async ({ page }) => {
        await waitForAppReady(page);
        await openChapter(page, 1);
        await openSection(page, '1.1');
        await page.locator('main h3:has-text("Dialoog Lezen en Luisteren")').waitFor({ state: 'visible' });

        await page.keyboard.press('ArrowLeft');
        await page.waitForTimeout(150);
        const chBtn1 = await page.locator('header button[title="Change Chapter"]').innerText();
        assert.ok(chBtn1.includes('Chapter 1'), `ArrowLeft on 1.1 underflowed chapter: ${chBtn1}`);

        await openChapter(page, 18);
        await openSection(page, 'On-Class-18');
        await page.locator('main h2:has-text("Chapter 18")').waitFor({ state: 'visible' });
        await page.keyboard.press('ArrowRight');
        await page.waitForTimeout(150);
        const chBtn18 = await page.locator('header button[title="Change Chapter"]').innerText();
        assert.ok(chBtn18.includes('Chapter 18'), `ArrowRight on On-Class-18 overflowed chapter: ${chBtn18}`);
      });
    }
  },
  {
    id: 'T2-07',
    tier: 'Tier 2',
    feature: 'F-02',
    title: 'Cross-chapter boundary On-Class-1 -> 2.1 via ArrowRight',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-07' }, async ({ page }) => {
        await waitForAppReady(page);
        await openChapter(page, 1);
        await openSection(page, 'On-Class-1');
        await page.locator('main h2:has-text("Chapter 1 - Chapter Summary")').waitFor({ state: 'visible' });
        await page.keyboard.press('ArrowRight');
        await page.locator('main h3:has-text("Dialoog Lezen en Luisteren")').waitFor({ state: 'visible' });
        const chBtn = await page.locator('header button[title="Change Chapter"]').innerText();
        assert.ok(chBtn.includes('Chapter 2'), `Expected transition to Chapter 2, got: ${chBtn}`);
      });
    }
  },
  {
    id: 'T2-08',
    tier: 'Tier 2',
    feature: 'F-02',
    title: 'Legacy section ID migration (2.9 -> 2.6) on boot',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, {
        testId: 'T2-08',
        seedStorage: { completedSections: { '2.9': true } }
      }, async ({ page }) => {
        await waitForAppReady(page);
        const migrated = await getLocalStorageJson(page, 'completedSections', {});
        assert.equal(migrated['2.6'], true, `Expected legacy "2.9" to migrate to "2.6", got: ${JSON.stringify(migrated)}`);
        assert.equal(migrated['2.9'], undefined, 'Expected legacy key "2.9" removed after migration');
      });
    }
  },
  {
    id: 'T2-09',
    tier: 'Tier 2',
    feature: 'F-02',
    title: 'ExerciseEngine verify with all-blank & whitespace-only inputs',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-09' }, async ({ page }) => {
        await waitForAppReady(page);
        await openChapter(page, 1);
        await openSection(page, '1.3');
        const inputs = page.locator('main input[placeholder*="Type your answer"]');
        if ((await inputs.count()) > 0) {
          await inputs.first().fill('   ');
        }
        await page.locator('main button:has-text("Verify Answers")').click();
        const saved = await getLocalStorageJson(page, 'sectionExerciseResult_1.3');
        assert.ok(saved, 'Expected sectionExerciseResult_1.3 saved');
        assert.equal(saved.correct, 0, 'Whitespace/blank inputs must yield 0 correct');
        assert.ok(saved.unanswered > 0, 'Whitespace/blank inputs must count as unanswered');
      });
    }
  },
  {
    id: 'T2-10',
    tier: 'Tier 2',
    feature: 'F-02',
    title: 'Favorite note boundary: empty note uses default & 100-char maxLength',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-10' }, async ({ page }) => {
        await waitForAppReady(page);
        await openChapter(page, 1);
        await openSection(page, '1.1');
        await page.locator('main button:has(i.fa-star)').first().click();
        const input = page.locator('main input[maxlength="100"]').first();
        await input.waitFor({ state: 'visible' });
        assert.equal(await input.getAttribute('maxlength'), '100');
        await input.fill('   ');
        await input.press('Enter');

        const favorites = await getLocalStorageJson(page, 'favoriteSections', {});
        assert.ok(favorites['1.1'] && favorites['1.1'].length > 0, 'Expected default favorite note on empty submit');
      });
    }
  },

  // ======================== F-03: Flashcards Boundaries ========================
  {
    id: 'T2-11',
    tier: 'Tier 2',
    feature: 'F-03',
    title: 'Flashcards My Word Pool empty state renders "Geen woorden" cleanly',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-11' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'flashcards');
        await page.locator('main button:has-text("My Word Pool")').click();
        const cardText = await page.locator('main .flashcard-front').innerText();
        assert.ok(cardText.includes('Geen woorden'), 'Expected "Geen woorden" on empty My Word Pool');
        const delBtn = page.locator('main button:has-text("Delete Word")');
        assert.equal(await delBtn.isDisabled(), true, 'Delete Word button should be disabled when empty');
        await page.locator('main button:has-text("Know")').last().click();
        assert.ok((await page.locator('main').innerText()).includes('Card: 0 / 1'));
      });
    }
  },
  {
    id: 'T2-12',
    tier: 'Tier 2',
    feature: 'F-03',
    title: 'Flashcards Only Unknowns when all cards are known shows "Klaar!"',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, {
        testId: 'T2-12',
        seedStorage: {
          globalWordPool: {
            huis: { id: 'w1', nl: 'huis', en: 'house', tr: 'ev', status: 'known' }
          },
          flashcardStats: {
            w1: { known: 1, unknown: 0, lastStatus: 'known' }
          }
        }
      }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'flashcards');
        await page.locator('main button:has-text("My Word Pool")').click();
        await page.locator('main button:has-text("Only Unknowns")').click();
        const front = await page.locator('main .flashcard-front').innerText();
        assert.ok(front.includes('Klaar!'), `Expected "Klaar!" empty filter card, got: ${front}`);
      });
    }
  },
  {
    id: 'T2-13',
    tier: 'Tier 2',
    feature: 'F-03',
    title: 'Flashcards wrap-around from last card (N / N) back to 1 / N',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, {
        testId: 'T2-13',
        seedStorage: {
          globalWordPool: {
            huis: { id: 'w1', nl: 'huis', en: 'house', tr: 'ev', status: 'unknown' },
            fiets: { id: 'w2', nl: 'fiets', en: 'bike', tr: 'bisiklet', status: 'unknown' }
          }
        }
      }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'flashcards');
        await page.locator('main button:has-text("My Word Pool")').click();
        await page.locator('main button:has-text("Know")').last().click();
        assert.ok((await page.locator('main').innerText()).includes('Card: 2 / 2'));
        await page.locator('main button:has-text("Know")').last().click();
        assert.ok((await page.locator('main').innerText()).includes('Card: 1 / 2'), 'Expected wrap-around to Card: 1 / 2');
      });
    }
  },
  {
    id: 'T2-14',
    tier: 'Tier 2',
    feature: 'F-03',
    title: 'Flashcards delete last remaining word displays empty state',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, {
        testId: 'T2-14',
        seedStorage: {
          globalWordPool: {
            huis: { id: 'w1', nl: 'huis', en: 'house', tr: 'ev', status: 'unknown' }
          }
        }
      }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'flashcards');
        await page.locator('main button:has-text("My Word Pool")').click();
        await page.locator('main button:has-text("Delete Word")').click();
        const toast = page.locator('div.fixed.bottom-6');
        await toast.waitFor({ state: 'visible' });
        const pool = await getLocalStorageJson(page, 'globalWordPool', {});
        assert.equal(Object.keys(pool).length, 0, 'Expected globalWordPool empty after deleting last word');
      });
    }
  },
  {
    id: 'T2-15',
    tier: 'Tier 2',
    feature: 'F-03',
    title: 'Flashcards Dialogue (Unknowns) & Reading (Unknowns) empty boundaries',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-15' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'flashcards');
        await page.locator('main button:has-text("Chapter Words")').click();
        await page.locator('main button:has-text("Dialogue (Unknowns)")').click();
        assert.ok((await page.locator('main .flashcard-front').innerText()).includes('Geen woorden'));
        await page.locator('main button:has-text("Reading (Unknowns)")').click();
        assert.ok((await page.locator('main .flashcard-front').innerText()).includes('Geen woorden'));
      });
    }
  },

  // ======================== F-04: Dictionary Search Boundaries ========================
  {
    id: 'T2-16',
    tier: 'Tier 2',
    feature: 'F-04',
    title: 'Global search empty / whitespace-only submit does not open results',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-16' }, async ({ page }) => {
        await waitForAppReady(page);
        await searchDesktop(page, '   ');
        const dropdownCount = await page.locator('header div.shadow-2xl').filter({ hasText: 'Just mark the word' }).count();
        assert.equal(dropdownCount, 0, 'Whitespace search must not open results dropdown');
      });
    }
  },
  {
    id: 'T2-17',
    tier: 'Tier 2',
    feature: 'F-04',
    title: 'Global search regex special characters (?[(*+) handle gracefully',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-17' }, async ({ page }) => {
        await waitForAppReady(page);
        await searchDesktop(page, '?[(*+');
        const dropdown = page.locator('header div.shadow-2xl').filter({ hasText: 'Just mark the word' });
        await dropdown.waitFor({ state: 'visible' });
        const text = await dropdown.innerText();
        assert.ok(text.includes('?[(*+'), `Expected query echo in custom-word fallback dropdown, got: ${text}`);
        assert.ok(text.includes('Translation not available') || text.includes('Not found in dictionary'), `Expected fallback state in dropdown, got: ${text}`);
      });
    }
  },
  {
    id: 'T2-18',
    tier: 'Tier 2',
    feature: 'F-04',
    title: 'Global search case-insensitivity (DOKTER vs dokter)',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-18' }, async ({ page }) => {
        await waitForAppReady(page);
        await searchDesktop(page, 'DOKTER');
        const dropdown = page.locator('header div.shadow-2xl').filter({ hasText: 'Just mark the word' });
        await dropdown.waitFor({ state: 'visible' });
        assert.ok((await dropdown.innerText()).toLowerCase().includes('dokter'));
      });
    }
  },
  {
    id: 'T2-19',
    tier: 'Tier 2',
    feature: 'F-04',
    title: 'Custom Word modal validation rejects empty TR & EN submission',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-19' }, async ({ page }) => {
        await waitForAppReady(page);
        await searchDesktop(page, 'xyztestword');
        const dropdown = page.locator('header div.shadow-2xl').filter({ hasText: 'Just mark the word' });
        await dropdown.waitFor({ state: 'visible' });
        await dropdown.locator('button:has(i.fa-check)').first().click();

        const modal = page.locator('div.fixed:has-text("Add Word")');
        await modal.waitFor({ state: 'visible' });
        await modal.locator('button[type="submit"]').click();
        await modal.locator('text=Please enter at least one translation.').waitFor({ state: 'visible' });
      });
    }
  },
  {
    id: 'T2-20',
    tier: 'Tier 2',
    feature: 'F-04',
    title: 'Mobile search modal nonexistent query boundary',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-20', viewport: CONFIG.viewports.mobile }, async ({ page }) => {
        await waitForAppReady(page);
        await searchMobile(page, 'zzzzqwertynonexistent');
        const mobileModal = page.locator('div.sm\\:hidden.fixed').filter({ hasText: 'Search Dictionary' });
        await mobileModal.waitFor({ state: 'visible' });
        const text = (await mobileModal.innerText()).toLowerCase();
        assert.ok(
          text.includes('zzzzqwertynonexistent') &&
          (text.includes('translation not available') || text.includes('no results found') || text.includes('not found in dictionary')),
          `Expected fallback / no-results prompt in mobile search modal, got: ${text}`
        );
        await assertNoHorizontalOverflow(page, 'Mobile search nonexistent');
      });
    }
  },

  // ======================== F-05: Grammar Boundaries ========================
  {
    id: 'T2-21',
    tier: 'Tier 2',
    feature: 'F-05',
    title: 'Grammar topic 1/14 Prev disabled & 14/14 Next disabled',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-21' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'grammar');
        assert.equal(await page.locator('main button[title="Previous topic"]').isDisabled(), true);

        await page.locator('main button').filter({ hasText: /Personal Pronouns/ }).first().click();
        await page.locator('main div.z-50 div.overflow-y-auto button').last().click();
        assert.equal(await page.locator('main button[title="Next topic"]').isDisabled(), true);
      });
    }
  },
  {
    id: 'T2-22',
    tier: 'Tier 2',
    feature: 'F-05',
    title: 'Grammar dropdown search non-matching query shows empty state & clear restores 14',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-22' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'grammar');
        await page.locator('main button').filter({ hasText: /Personal Pronouns/ }).first().click();
        const search = page.locator('main input[placeholder*="Search grammar"]');
        await search.fill('zzzznotfound');
        await page.locator('main').getByText('No matching topics found.').waitFor({ state: 'visible' });

        await search.locator('..').locator('button').click();
        const count = await page.locator('main div.z-50 div.overflow-y-auto button').count();
        assert.equal(count, CONFIG.cardinalities.grammarTopics);
      });
    }
  },
  {
    id: 'T2-23',
    tier: 'Tier 2',
    feature: 'F-05',
    title: 'Grammar dropdown closes on Escape key & outside click',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-23' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'grammar');
        const trigger = page.locator('main button').filter({ hasText: /Personal Pronouns/ }).first();
        await trigger.click();
        const list = page.locator('main div.z-50 div.overflow-y-auto');
        await list.waitFor({ state: 'visible' });
        await page.keyboard.press('Escape');
        await list.waitFor({ state: 'hidden' });

        await trigger.click();
        await list.waitFor({ state: 'visible' });
        await page.mouse.click(50, 350);
        await list.waitFor({ state: 'hidden' });
      });
    }
  },
  {
    id: 'T2-24',
    tier: 'Tier 2',
    feature: 'F-05',
    title: 'Grammar search case-insensitivity (PERFECTUM)',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-24' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'grammar');
        await page.locator('main button').filter({ hasText: /Personal Pronouns/ }).first().click();
        await page.locator('main input[placeholder*="Search grammar"]').fill('PERFECTUM');
        const match = page.locator('main div.z-50 div.overflow-y-auto button');
        assert.ok((await match.count()) >= 1);
        assert.ok((await match.first().innerText()).includes('Past Tenses'));
      });
    }
  },
  {
    id: 'T2-25',
    tier: 'Tier 2',
    feature: 'F-05',
    title: 'Every one of all 14 Grammar topics has >= 5 questions in launched quiz',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-25' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'grammar');
        const shortages = [];
        for (let i = 0; i < CONFIG.cardinalities.grammarTopics; i++) {
          await page.locator('main button:has-text("Practice Topic")').first().click();
          await waitForQuizModal(page);
          const prog = await getQuizProgress(page);
          if (!prog || prog.total < CONFIG.cardinalities.minQuestionsPerSubTag) {
            shortages.push(`Topic ${i + 1}: ${prog ? prog.total : 0}`);
          }
          await closeQuizModal(page);
          if (i < CONFIG.cardinalities.grammarTopics - 1) {
            await page.locator('main button[title="Next topic"]').click();
          }
        }
        assert.equal(shortages.length, 0, `Grammar sub-tag(s) with < 5 questions: ${shortages.join(', ')}`);
      });
    }
  },

  // ======================== F-06: Irregular Verbs Boundaries ========================
  {
    id: 'T2-26',
    tier: 'Tier 2',
    feature: 'F-06',
    title: 'Irregular Verbs non-matching search shows empty state & clear restores 130',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-26' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'verbs');
        const input = page.locator('main input[placeholder*="Search by Dutch"]');
        await input.fill('zzzzzz');
        await page.locator('main').getByText('No verbs found matching your search.').waitFor({ state: 'visible' });
        await input.locator('..').locator('button').click();
        const count = await page.locator('main div.grid > div.bg-slate-800.rounded-2xl').count();
        assert.equal(count, CONFIG.cardinalities.irregularVerbs);
      });
    }
  },
  {
    id: 'T2-27',
    tier: 'Tier 2',
    feature: 'F-06',
    title: 'Irregular Verbs case-insensitive & conjugated-form search (GING, geweest)',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-27' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'verbs');
        const input = page.locator('main input[placeholder*="Search by Dutch"]');
        await input.fill('GING');
        assert.ok((await page.locator('main div.grid').first().innerText()).includes('gaan'));
        await input.fill('geweest');
        assert.ok((await page.locator('main div.grid').first().innerText()).includes('zijn'));
      });
    }
  },
  {
    id: 'T2-28',
    tier: 'Tier 2',
    feature: 'F-06',
    title: 'Irregular Verbs unpinning last starred verb removes Other Verbs divider',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, {
        testId: 'T2-28',
        seedStorage: { starredIrregularVerbs: ['gaan'] }
      }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'verbs');
        await page.locator('main div.grid:has-text("Other Verbs")').waitFor({ state: 'visible' });
        await page.locator('main button[title="Unpin"]').first().click();
        assert.equal(await page.locator('main div.grid:has-text("Other Verbs")').count(), 0);
      });
    }
  },
  {
    id: 'T2-29',
    tier: 'Tier 2',
    feature: 'F-06',
    title: 'Irregular Verbs boundary entries (plegen ---, zullen -) render safely',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-29' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'verbs');
        assert.equal(await page.locator('main h3 button').count(), 0, 'Expected 0 <button> elements inside <h3> in IrregularVerbs');

        const input = page.locator('main input[placeholder*="Search by Dutch"]');
        await input.fill('plegen');
        let text = await page.locator('main div.grid').first().innerText();
        assert.ok(text.includes('plegen') && !text.includes('undefined'));
        assert.equal(
          await page.locator('main div.grid button[title*="---"], main div.grid button[aria-label*="---"], main div.grid button[title*="Geen perfectum"], main div.grid button[aria-label*="Geen perfectum"]').count(),
          0,
          'Expected plegen to omit audio button for missing perfectum "---"'
        );

        await input.fill('zullen');
        text = await page.locator('main div.grid').first().innerText();
        assert.ok(text.includes('zullen') && !text.includes('undefined'));
        assert.equal(
          await page.locator('main div.grid button[title*="Geen perfectum"], main div.grid button[aria-label*="Geen perfectum"]').count(),
          0,
          'Expected zullen to omit audio button for missing perfectum'
        );
      });
    }
  },
  {
    id: 'T2-30',
    tier: 'Tier 2',
    feature: 'F-06',
    title: 'Irregular Verbs jagen & frequent-verb badge sanity (jaagt) + audio & EN/TR translations',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-30' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'verbs');
        assert.equal(await page.locator('main h3 button').count(), 0, 'Expected 0 <button> elements inside <h3> in IrregularVerbs');

        await page.locator('main input[placeholder*="Search by Dutch"]').fill('jagen');
        const grid = page.locator('main div.grid').first();
        const card = page.locator('main div.grid > div.bg-slate-800.rounded-2xl').first();
        const enText = await grid.innerText();
        assert.ok(enText.includes('jagen'), 'Expected jagen verb card');
        assert.ok(enText.includes('jaagt') && !enText.includes('jagt'), `M2 Contract Gap: expected "jaagt" (not typo "jagt") in jagen card: ${enText}`);
        assert.ok((await card.locator('button:has(i.fa-volume-high)').count()) >= 1, 'Expected audio speaker button(s) outside <h3> on verb card');

        // Verify EN vs TR example translations on verb cards
        const enLines = enText.split('\n').map(l => l.trim()).filter(Boolean);
        assert.ok(enLines.length >= 8, `Expected example sentences and EN translations on jagen card, got lines: ${enLines.length}`);
        await setLanguageViaModal(page, 'tr');
        const trText = await grid.innerText();
        assert.notEqual(trText, enText, 'Expected verb card text and example translations to localize when switching EN -> TR');
        assert.ok(trText.includes('jaagt'), 'Expected jagen conjugated form retained in TR mode');
      });
    }
  },

  // ======================== F-07: Multi-Format Quiz Boundaries ========================
  {
    id: 'T2-31',
    tier: 'Tier 2',
    feature: 'F-07',
    title: 'QuizModule fill_in empty submit disabled & case/whitespace tolerance',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-31' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'fullQuiz');
        const info = await findQuizQuestionAcrossTags(
          page,
          q => q.format === 'fill_in',
          ['grammar_tenses', 'grammar_forms', 'grammar_syntax']
        );
        assert.ok(info, 'Expected fill_in question');

        const modal = page.locator('[data-quiz-module="true"]');
        const checkBtn = modal.locator('button').filter({ hasText: /^\s*Check(?:\s*\(\d+\/\d+\))?\s*$/ });
        assert.equal(await checkBtn.isDisabled(), true, 'Check button must be disabled when fill_in input is empty');
        const input = modal.locator('input[type="text"]').last();
        await input.fill('   ');
        assert.equal(await checkBtn.isDisabled(), true, 'Check button must be disabled on whitespace-only input');

        // Reveal answer via Don't know, then reopen & test uppercase+padded answer on same question
        await modal.locator('button:has-text("Don\'t know")').click();
        const correctAnswer = await getFeedbackCorrectAnswer(modal);
        assert.ok(correctAnswer.length > 0, 'Expected non-empty feedback correctAnswer');
        const targetTag = info.tags?.[0] || 'grammar_tenses';
        await closeQuizModal(page);

        await openNavTab(page, 'fullQuiz');
        await filterQuizByTag(page, targetTag);
        const prog2 = await getQuizProgress(page);
        const sameQ = await findQuizQuestion(page, q => q.format === 'fill_in' && q.questionText === info.questionText, Math.max(0, (prog2?.total || 150) - 1));
        assert.ok(sameQ, 'Could not relocate same fill_in question to test case/whitespace tolerance');
        const input2 = modal.locator('input[type="text"]').last();
        await input2.fill(`  ${correctAnswer.toUpperCase()}  `);
        await modal.locator('button').filter({ hasText: /^\s*Check(?:\s*\(\d+\/\d+\))?\s*$/ }).click();
        await modal.locator('h4:has-text("Correct!")').waitFor({ state: 'visible' });
      });
    }
  },
  {
    id: 'T2-32',
    tier: 'Tier 2',
    feature: 'F-07',
    title: 'QuizModule image_fill_in & acceptedAnswers / case-trim variant accepted',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-32' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'fullQuiz');
        const imgFill = await findQuizQuestionAcrossTags(page, q => q.format === 'image_fill_in');
        assert.ok(imgFill, 'M1/M3 Contract Gap: No image_fill_in question rendered to verify acceptedAnswers');
        const modal = page.locator('[data-quiz-module="true"]');
        const checkBtn = modal.locator('button').filter({ hasText: /^\s*Check(?:\s*\(\d+\/\d+\))?\s*$/ });
        assert.equal(await checkBtn.isDisabled(), true, 'Check button must be disabled when image_fill_in input is empty');

        const input = modal.locator('input[type="text"]').last();
        await input.fill('   ');
        assert.equal(await checkBtn.isDisabled(), true, 'Check button must be disabled on whitespace-only image_fill_in input');

        // Reveal primary answer & any Also accepted alternatives
        await modal.locator('button:has-text("Don\'t know")').click();
        const primaryAnswer = await getFeedbackCorrectAnswer(modal);
        assert.ok(primaryAnswer.length > 0, 'Expected non-empty primary correct answer for image_fill_in');
        const altRaw = await modal.locator('span.text-emerald-200\\/90').first().innerText().catch(() => '');
        const altFirst = altRaw.split(',').map(s => s.trim()).find(Boolean) || '';
        const targetTag = imgFill.tags?.[0] || null;
        await closeQuizModal(page);

        // Relocate the same image_fill_in question & submit alternative answer or case/whitespace variant
        await openNavTab(page, 'fullQuiz');
        if (targetTag) {
          await filterQuizByTag(page, targetTag);
        }
        const prog = await getQuizProgress(page);
        const relocated = await findQuizQuestion(
          page,
          q => q.format === 'image_fill_in' && q.questionText === imgFill.questionText,
          Math.max(0, (prog?.total || 150) - 1)
        );
        assert.ok(relocated, 'Could not relocate image_fill_in question to submit accepted answer variant');
        const input2 = modal.locator('input[type="text"]').last();
        const submission = altFirst || `  ${primaryAnswer.toUpperCase()}  `;
        await input2.fill(submission);
        await modal.locator('button').filter({ hasText: /^\s*Check(?:\s*\(\d+\/\d+\))?\s*$/ }).click();
        await modal.locator('h4:has-text("Correct!")').waitFor({ state: 'visible' });
      });
    }
  },
  {
    id: 'T2-33',
    tier: 'Tier 2',
    feature: 'F-07',
    title: 'QuizModule matching pool chip independence (duplicate-safe) & partial grading',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-33' }, async ({ page }) => {
        await waitForAppReady(page);
        await openHomeTab(page, 'questions');
        await page.locator('main div.rounded-2xl').filter({ hasText: 'Matching & Pairs' }).first().locator('button:has-text("Practice Topic")').click();
        await waitForQuizModal(page);

        const modal = page.locator('[data-quiz-module="true"]');
        const initialProg = await getQuizProgress(page);
        await filterQuizByTag(page, 'summary_ch8');
        await page.waitForFunction(
          (initTotal) => {
            const txt = document.querySelector('[data-quiz-module="true"]')?.innerText || '';
            if (txt.includes('No Questions Found') || txt.includes('Soru Bulunamadı')) return true;
            const m = txt.match(/(?:Question|Soru)\s+(\d+)\s*\/\s*(\d+)/i);
            return m && Number(m[1]) === 1 && Number(m[2]) !== initTotal;
          },
          initialProg?.total || 250
        ).catch(() => {});
        let prog = await getQuizProgress(page);
        if (!prog || prog.total === 0) {
          await clearQuizFiltersIfAny(page);
          await page.waitForTimeout(30);
          prog = await getQuizProgress(page);
        }
        const maxSteps = prog?.total || 250;
        let locatedDup = false;
        for (let step = 0; step < maxSteps; step++) {
          const dupWord = await modal.evaluate((root) => {
            const chips = Array.from(root.querySelectorAll('div.sticky button'))
              .map(b => b.innerText.trim())
              .filter(t => t && !/^(Reset|Sıfırla)$/i.test(t));
            const counts = {};
            for (const w of chips) counts[w] = (counts[w] || 0) + 1;
            return Object.keys(counts).find(k => counts[k] >= 2) || null;
          });
          if (dupWord) {
            const matchingChips = modal.locator('div.sticky button').filter({ hasText: new RegExp(`^${dupWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`) });
            await matchingChips.nth(0).click();
            const secondUsed = await matchingChips.nth(1).evaluate(el => el.className.includes('line-through'));
            assert.equal(secondUsed, false, `M1/F2 Bug: Placing 1st "${dupWord}" chip falsely disabled/crossed-out 2nd "${dupWord}" chip!`);
            locatedDup = true;
            break;
          }
          if (step >= maxSteps - 1) break;
          const skip = modal.locator('button:has-text("Skip")');
          if (!(await skip.isVisible().catch(() => false))) break;
          const curBefore = (await getQuizProgress(page))?.current || (step + 1);
          await skip.click();
          await page.waitForFunction(
            (prev) => {
              const txt = document.querySelector('[data-quiz-module="true"]')?.innerText || '';
              const m = txt.match(/(?:Question|Soru)\s+(\d+)\s*\//i);
              return !m || Number(m[1]) !== prev;
            },
            curBefore
          ).catch(() => {});
        }

        // Ensure we are on an active matching question if deck finished unexpectedly
        if (!(await getQuizProgress(page))) {
          await closeQuizModal(page);
          await page.locator('main div.rounded-2xl').filter({ hasText: 'Matching & Pairs' }).first().locator('button:has-text("Practice Topic")').click();
          await waitForQuizModal(page);
        }

        const poolChips = modal.locator('div.sticky button[data-pool-index]');
        const slots = modal.locator('button[data-slot-id]');
        const chipCount = await poolChips.count();
        const slotCount = await slots.count();
        assert.ok(chipCount >= 2, `Expected at least 2 pool chips on live matching question, got ${chipCount}`);
        assert.ok(slotCount >= 2, `Expected at least 2 slots on live matching question, got ${slotCount}`);

        if (!locatedDup) {
          // Post-MIN-2 deduplicated pool: verify placing chip 0 into slot 0 isolates ONLY chip 0
          await slots.nth(0).click();
          await poolChips.nth(0).click();
          assert.ok(
            (await modal.locator('button').filter({ hasText: /^\s*Check(?:\s*\(\d+\/\d+\))?\s*$/ }).innerText()).includes('(1/'),
            'Expected Check (1/N) after placing chip 0 into slot 0'
          );

          const chipStatesAfterFirst = await poolChips.evaluateAll((els) =>
            els.map((el) => ({
              used: el.getAttribute('data-used'),
              disabled: el.disabled,
              lineThrough: el.className.includes('line-through')
            }))
          );
          assert.equal(chipStatesAfterFirst[0].lineThrough, true, 'Expected placed chip 0 to become crossed-out (line-through)');
          assert.equal(chipStatesAfterFirst[0].used, 'true', 'Expected placed chip 0 to have data-used="true"');
          for (let i = 1; i < chipStatesAfterFirst.length; i++) {
            assert.equal(chipStatesAfterFirst[i].disabled, false, `Expected unplaced chip ${i} to remain !disabled`);
            assert.equal(chipStatesAfterFirst[i].lineThrough, false, `Expected unplaced chip ${i} to remain without line-through`);
            assert.equal(chipStatesAfterFirst[i].used, 'false', `Expected unplaced chip ${i} to remain data-used="false"`);
          }
        }

        // Reset and perform partial/offset placement so at least 1 slot is guaranteed incorrect/unmatched
        await modal.locator('button:has-text("Reset")').click();
        assert.ok(
          (await modal.locator('button').filter({ hasText: /^\s*Check(?:\s*\(\d+\/\d+\))?\s*$/ }).innerText()).includes('(0/'),
          'Expected Check (0/N) after Reset'
        );
        const chipStatesAfterReset = await poolChips.evaluateAll((els) =>
          els.map((el) => ({
            used: el.getAttribute('data-used'),
            disabled: el.disabled,
            lineThrough: el.className.includes('line-through')
          }))
        );
        for (let i = 0; i < chipStatesAfterReset.length; i++) {
          assert.equal(chipStatesAfterReset[i].disabled, false, `Expected chip ${i} !disabled after Reset`);
          assert.equal(chipStatesAfterReset[i].lineThrough, false, `Expected chip ${i} not line-through after Reset`);
          assert.equal(chipStatesAfterReset[i].used, 'false', `Expected chip ${i} data-used="false" after Reset`);
        }

        const fillCount = Math.max(1, slotCount - 1);
        for (let i = 0; i < fillCount; i++) {
          await slots.nth(i).click();
          await poolChips.nth((i + 1) % chipCount).click();
        }
        assert.ok(
          (await modal.locator('button').filter({ hasText: /^\s*Check(?:\s*\(\d+\/\d+\))?\s*$/ }).innerText()).includes(`(${fillCount}/${slotCount})`),
          `Expected Check (${fillCount}/${slotCount}) after partial offset placement`
        );

        await modal.locator('button').filter({ hasText: /^\s*Check(?:\s*\(\d+\/\d+\))?\s*$/ }).click();
        await modal.locator('h4:has-text("Incorrect")').waitFor({ state: 'visible' });

        // Verify explanation box is rendered with non-empty text
        assert.ok((await modal.locator('i.fa-lightbulb').count()) > 0, 'Expected Incorrect explanation lightbulb icon after Check');
        const expText = (await modal.locator('p:has(i.fa-lightbulb)').first().innerText()).trim();
        assert.ok(expText.length > 0, 'Expected non-empty Incorrect explanation text after Check');

        // Verify per-slot green/red styling & answer badges
        const slotResults = await slots.evaluateAll((els) =>
          els.map((el) => ({
            isGreen: el.className.includes('border-emerald-500') && el.className.includes('bg-emerald-950'),
            isRed: el.className.includes('border-rose-500') && el.className.includes('bg-rose-950') && el.className.includes('line-through'),
            disabled: el.disabled
          }))
        );
        assert.equal(slotResults.length, slotCount, 'Expected all matching slots rendered after Check');
        for (const sr of slotResults) {
          assert.ok(sr.isGreen || sr.isRed, `Expected per-slot green or red styling after Check, got: ${JSON.stringify(sr)}`);
          assert.equal(sr.disabled, true, 'Expected matching slots to be disabled after Check');
        }
        const redCount = slotResults.filter(s => s.isRed).length;
        assert.ok(redCount >= 1, `Expected at least 1 red slot on partial placement, got ${redCount}`);
        const answerBadgeCount = await modal.locator('div.space-y-2 span.bg-emerald-950.border-emerald-500').count();
        assert.equal(answerBadgeCount, redCount, `Expected ${redCount} green correct-answer badges matching red slots, got ${answerBadgeCount}`);

        // Verify quizHistory persistence in localStorage
        const hist = await getLocalStorageJson(page, 'quizHistory', {});
        const histEntries = Object.values(hist || {});
        assert.ok(histEntries.length >= 1, 'Expected quizHistory to persist an entry after Check');
        assert.ok(
          histEntries.some(entry => (entry?.incorrect || 0) >= 1),
          `Expected quizHistory entry with incorrect >= 1, got ${JSON.stringify(hist)}`
        );
      });
    }
  },
  {
    id: 'T2-34',
    tier: 'Tier 2',
    feature: 'F-07',
    title: 'QuizModule matching replacement, slot removal & Reset',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-34' }, async ({ page }) => {
        await waitForAppReady(page);
        await openHomeTab(page, 'questions');
        await page.locator('main div.rounded-2xl').filter({ hasText: 'Matching & Pairs' }).first().locator('button:has-text("Practice Topic")').click();
        await waitForQuizModal(page);

        const modal = page.locator('[data-quiz-module="true"]');
        const poolChips = modal.locator('div.sticky button').filter({ hasNotText: /Reset|Sıfırla/ });
        await poolChips.nth(0).click();
        assert.ok((await modal.locator('button').filter({ hasText: /^\s*Check(?:\s*\(\d+\/\d+\))?\s*$/ }).innerText()).includes('(1/'));

        // Click slot 1 to remove placed word
        const slots = modal.locator('div.space-y-2 button[title*="remove"], div.space-y-2 button[title*="Select blank"]');
        await slots.first().click();
        assert.ok((await modal.locator('button').filter({ hasText: /^\s*Check(?:\s*\(\d+\/\d+\))?\s*$/ }).innerText()).includes('(0/'));

        await poolChips.nth(0).click();
        await modal.locator('button:has-text("Reset")').click();
        assert.ok((await modal.locator('button').filter({ hasText: /^\s*Check(?:\s*\(\d+\/\d+\))?\s*$/ }).innerText()).includes('(0/'));
      });
    }
  },
  {
    id: 'T2-35',
    tier: 'Tier 2',
    feature: 'F-07',
    title: 'QuizModule Weakest / empty-deck X close, Clear Filters & q.skill (#luisteren) filter',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-35' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'fullQuiz');
        const modal = page.locator('[data-quiz-module="true"]');
        await modal.locator('button:has-text("Weakest")').click();
        await modal.locator(':is(h2, h3):has-text("No Questions Found")').waitFor({ state: 'visible' });

        // Verify empty-deck X close button closes modal cleanly
        const emptyCloseBtn = modal.locator('button[title="Close"], button[title="Kapat"]').first();
        await emptyCloseBtn.waitFor({ state: 'visible' });
        await emptyCloseBtn.click();
        await modal.waitFor({ state: 'hidden' });

        // Reopen, trigger empty deck again, verify Clear Filters restores deck
        await openNavTab(page, 'fullQuiz');
        await modal.locator('button:has-text("Weakest")').click();
        await modal.locator(':is(h2, h3):has-text("No Questions Found")').waitFor({ state: 'visible' });
        await modal.locator('button:has-text("Clear Filters")').click();
        await modal.locator('.quiz-question-header').waitFor({ state: 'visible' });
        const prog = await getQuizProgress(page);
        assert.ok(prog && prog.total > 0, 'Expected Clear Filters to restore question deck');

        // Verify q.skill ('luisteren') tag filter works in QuizModule
        await filterQuizByTag(page, 'luisteren');
        const luisterenProg = await getQuizProgress(page);
        assert.ok(luisterenProg && luisterenProg.total > 0, 'Expected non-empty deck when filtering by skill tag "luisteren"');
        const qInfo = await inspectQuizQuestion(page);
        assert.equal(qInfo.hasAudioPrompt, true, 'Expected #luisteren skill filter to render a Luisteren audio prompt');
      });
    }
  },

  // ======================== F-08: Visual & Media Boundaries ========================
  {
    id: 'T2-36',
    tier: 'Tier 2',
    feature: 'F-08',
    title: 'QuizModule image fallback / zero broken images across sampled image questions',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-36' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'fullQuiz');
        const found = await findQuizQuestionAcrossTags(page, q => q.format === 'image_multiple_choice' || q.format === 'image_fill_in');
        assert.ok(found, 'M1/M3 Contract Gap: No image-based question found to check image integrity');
        await assertQuizVisualRendered(page);
      });
    }
  },
  {
    id: 'T2-37',
    tier: 'Tier 2',
    feature: 'F-08',
    title: 'Image visual layout does not overflow modal on mobile (390x844)',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-37', viewport: CONFIG.viewports.mobile }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'fullQuiz');
        const found = await findQuizQuestionAcrossTags(page, q => q.format === 'image_multiple_choice' || q.format === 'image_fill_in');
        assert.ok(found, 'M1/M3 Contract Gap: No image-based question found for mobile layout check');
        const info = await assertQuizVisualRendered(page);
        for (const v of [...info.imgs, ...info.svgs]) {
          assert.ok(v.right <= 390, `Quiz visual overflows 390px mobile viewport (right=${v.right})`);
        }
        await assertNoHorizontalOverflow(page, 'Mobile image quiz');
      });
    }
  },
  {
    id: 'T2-38',
    tier: 'Tier 2',
    feature: 'F-08',
    title: 'imageAlt non-spoiling check on rendered image questions',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-38' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'fullQuiz');
        const found = await findQuizQuestionAcrossTags(page, q => q.format === 'image_multiple_choice' || q.format === 'image_fill_in');
        assert.ok(found, 'M1/M3 Contract Gap: No image-based question found for imageAlt check');
        const modal = page.locator('[data-quiz-module="true"]');
        await modal.locator('button:has-text("Don\'t know")').click();
        const correct = await getFeedbackCorrectAnswer(modal);
        assert.ok(correct.length > 0, 'Expected non-empty correct answer badge for imageAlt check');
        await assertQuizVisualRendered(page, { forbiddenAnswer: correct });
      });
    }
  },
  {
    id: 'T2-39',
    tier: 'Tier 2',
    feature: 'F-08',
    title: 'Audio HTTP valid vs missing-chapter 404 & TTS resilience',
    run: async ({ browser, baseUrl }) => {
      await assertAssetHttpOk(baseUrl, '/audio/dialogues/ch1.mp3', { expectedMimePrefixes: ['audio/'] });
      const missing = await fetch(`${baseUrl}/audio/dialogues/ch99.mp3`);
      assert.notEqual(missing.status, 200, 'Expected non-existent ch99.mp3 not to return 200');

      await runWithContext(browser, baseUrl, { testId: 'T2-39' }, async ({ page }) => {
        await waitForAppReady(page);
        await openAuthModal(page);
        await page.locator('button[title="Play Sample Audio"]').click();
        await page.waitForTimeout(200);
        await closeAuthModal(page);
      });
    }
  },
  {
    id: 'T2-40',
    tier: 'Tier 2',
    feature: 'F-08',
    title: 'Image visibility & contrast sanity (not display:none / opacity:0)',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-40' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'fullQuiz');
        const found = await findQuizQuestionAcrossTags(page, q => q.format === 'image_multiple_choice' || q.format === 'image_fill_in');
        assert.ok(found, 'M1/M3 Contract Gap: No image-based question found for visibility check');
        const info = await assertQuizVisualRendered(page);
        assert.ok(info.imgs.length + info.svgs.length > 0);
      });
    }
  },

  // ======================== F-09: Progress & XP Boundaries ========================
  {
    id: 'T2-41',
    tier: 'Tier 2',
    feature: 'F-09',
    title: 'Anti-inflation: marking reading words alone cannot reach >=15% overall progress',
    run: async ({ browser, baseUrl }) => {
      const fakeReadingPool = {};
      for (let i = 1; i <= 100; i++) {
        fakeReadingPool[`contextword_${i}`] = {
          nl: `contextword_${i}`,
          en: `word ${i}`,
          tr: `kelime ${i}`,
          status: 'known',
          chapter: 1
        };
      }
      await runWithContext(browser, baseUrl, {
        testId: 'T2-41',
        seedStorage: { globalWordPool: fakeReadingPool }
      }, async ({ page }) => {
        await waitForAppReady(page);
        await expandProgressAccordion(page);
        const stats = await readDashboardStats(page);
        assert.ok(stats.overallProgress < 12, `Anti-inflation violated: overallProgress=${stats.overallProgress}%`);
        assert.equal(stats.sectionsXP, 0, 'Reading words must NOT mark X.2 sections completed');
      });
    }
  },
  {
    id: 'T2-42',
    tier: 'Tier 2',
    feature: 'F-09',
    title: 'Monotonicity: wrong answer after correct answer never reduces totalXP',
    run: async ({ browser, baseUrl }) => {
      // Probe 3 MC questions in #summary_ch1 + diff 1/5 so we can guarantee questionsXP > 0 first
      const probes = [];
      let chosenDiff = 1;
      await runWithContext(browser, baseUrl, { testId: 'T2-42-probe' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'fullQuiz');
        await filterQuizByTag(page, 'summary_ch1');
        const modal = page.locator('[data-quiz-module="true"]');
        for (const lvl of [1, 2, 3, 4]) {
          await selectQuizDifficulty(page, lvl);
          const p = await getQuizProgress(page);
          if (p && p.total >= 3) {
            chosenDiff = lvl;
            break;
          }
          await modal.locator('button:has-text("Diff:")').click();
          await modal.locator('button:has-text("Clear Filter")').click();
        }
        const prog = await getQuizProgress(page);
        const maxChecks = Math.min(prog?.total || 10, 20);
        for (let i = 0; i < maxChecks && probes.length < 3; i++) {
          const info = await findQuizQuestion(page, q => q.format === 'multiple_choice' && !probes.some(p => p.qText === q.questionText), 10);
          if (!info) break;
          await modal.locator('button:has-text("Don\'t know")').click();
          const correct = await getFeedbackCorrectAnswer(modal);
          probes.push({ qText: info.questionText, optKey: [...info.options].sort().join('|'), correct });
          const nextBtn = modal.locator('button').filter({ hasText: /Next Question|Finish/ });
          if (await nextBtn.isVisible().catch(() => false)) {
            await nextBtn.click();
          } else {
            break;
          }
        }
      });
      assert.ok(probes.length >= 2, `Failed to probe MC questions for T2-42 (got ${probes.length})`);

      await runWithContext(browser, baseUrl, { testId: 'T2-42' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'fullQuiz');
        await filterQuizByTag(page, 'summary_ch1');
        await selectQuizDifficulty(page, chosenDiff);
        const prog = await getQuizProgress(page);
        const modal = page.locator('[data-quiz-module="true"]');

        // Answer all probed MC questions correctly
        let answeredRight = 0;
        const maxSkips = Math.max(0, (prog?.total || 30) - 1);
        for (let step = 0; step < (prog?.total || 30) && answeredRight < probes.length; step++) {
          const info = await findQuizQuestion(
            page,
            q => q.format === 'multiple_choice' && probes.some(p => p.qText === q.questionText && p.optKey === [...q.options].sort().join('|')),
            maxSkips
          );
          if (!info) break;
          const matchProbe = probes.find(p => p.qText === info.questionText && p.optKey === [...info.options].sort().join('|'));
          await clickExactMcOption(modal, matchProbe.correct);
          await modal.locator('h4:has-text("Correct!")').waitFor({ state: 'visible' });
          answeredRight++;
          if (answeredRight < probes.length) {
            const nextBtn = modal.locator('button').filter({ hasText: /Next Question|Finish/ });
            if (await nextBtn.isVisible().catch(() => false)) await nextBtn.click();
            else break;
          }
        }
        assert.ok(answeredRight >= 2, `Expected >=2 correct MC answers before checking XP, got ${answeredRight}`);
        await closeQuizModal(page);

        await expandProgressAccordion(page);
        const stats1 = await readDashboardStats(page);
        assert.ok(stats1.questionsXP > 0 && stats1.totalXP > 0, `Expected non-zero questionsXP & totalXP after correct answers, got: ${JSON.stringify(stats1)}`);

        // Answer an Unseen question via Don't know (incorrect) and verify totalXP never drops
        await openNavTab(page, 'fullQuiz');
        await modal.locator('button:has-text("Unseen")').click();
        await modal.locator('button:has-text("Don\'t know")').click();
        await modal.locator('h4:has-text("Incorrect")').waitFor({ state: 'visible' });
        await closeQuizModal(page);
        const stats2 = await readDashboardStats(page);
        assert.ok(stats2.totalXP >= stats1.totalXP, `XP decreased from ${stats1.totalXP} to ${stats2.totalXP}`);
        assert.ok(stats2.questionsXP >= stats1.questionsXP, `questionsXP decreased from ${stats1.questionsXP} to ${stats2.questionsXP}`);
      });
    }
  },
  {
    id: 'T2-43',
    tier: 'Tier 2',
    feature: 'F-09',
    title: 'Pillar isolation: Flashcard-only activity leaves Sections XP & Quizzes XP at 0',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-43' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'flashcards');
        await page.locator('main button:has-text("Book\'s Word Pool")').click();
        for (let i = 0; i < 3; i++) {
          await page.locator('main button:has-text("Know")').last().click();
        }
        await goHome(page);
        await expandProgressAccordion(page);
        const stats = await readDashboardStats(page);
        assert.ok(stats.wordsXP > 0, 'Expected wordsXP > 0');
        assert.equal(stats.sectionsXP, 0);
        assert.equal(stats.questionsXP, 0);
      });
    }
  },
  {
    id: 'T2-44',
    tier: 'Tier 2',
    feature: 'F-09',
    title: 'Saturation ceiling: progress caps strictly at <= 10,000 XP & <= 100%',
    run: async ({ browser, baseUrl }) => {
      const completed = {};
      for (let ch = 1; ch <= 18; ch++) {
        for (let s = 1; s <= 15; s++) completed[`${ch}.${s}`] = true;
        completed[`Reading-${ch}`] = true;
        completed[`On-Class-${ch}`] = true;
      }
      const hugeFlashcards = {};
      const hugeQuizHist = {};
      for (let i = 1; i <= 5000; i++) {
        hugeFlashcards[`fw_${i}`] = { known: 10, unknown: 0, lastStatus: 'known' };
        hugeQuizHist[`q_fake_${i}`] = { correct: 5, incorrect: 0 };
      }
      await runWithContext(browser, baseUrl, {
        testId: 'T2-44',
        seedStorage: {
          completedSections: completed,
          flashcardStats: hugeFlashcards,
          quizHistory: hugeQuizHist
        }
      }, async ({ page }) => {
        await waitForAppReady(page);
        await expandProgressAccordion(page);
        const stats = await readDashboardStats(page);
        assert.ok(stats.totalXP <= CONFIG.cardinalities.maxXP, `XP exceeded 10,000 cap: ${stats.totalXP}`);
        assert.ok(stats.overallProgress <= 100, `Progress exceeded 100%: ${stats.overallProgress}`);
        assert.ok(stats.sectionsXP <= CONFIG.cardinalities.pillarCaps.sections, `sectionsXP exceeded cap: ${stats.sectionsXP}`);
        assert.ok(stats.wordsXP <= CONFIG.cardinalities.pillarCaps.words, `wordsXP exceeded cap: ${stats.wordsXP}`);
        assert.ok(stats.questionsXP <= CONFIG.cardinalities.pillarCaps.questions, `questionsXP exceeded cap: ${stats.questionsXP}`);
      });
    }
  },
  {
    id: 'T2-45',
    tier: 'Tier 2',
    feature: 'F-09',
    title: 'Article-prefixed word deduplication (de/het + bare) on Context Words',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, {
        testId: 'T2-45',
        seedStorage: {
          globalWordPool: {
            'de zzzproef': { nl: 'de zzzproef', en: 'dedup test', tr: 'dedup test', status: 'known' },
            'zzzproef': { nl: 'zzzproef', en: 'dedup test', tr: 'dedup test', status: 'known' }
          }
        }
      }, async ({ page }) => {
        await waitForAppReady(page);
        await goHome(page);
        await expandProgressAccordion(page);
        const text = await page.locator('main').innerText();
        const mKnown = text.match(/Known Words\s+(\d+)/);
        assert.ok(mKnown, 'Could not find Known Words count on Dashboard');
        assert.equal(Number(mKnown[1]), 0, `Expected 0 curriculum Known Words, got ${mKnown[1]}`);

        const mContext = text.match(/Context Words\s*\n*\s*\+(\d+)/i) || text.match(/\+(\d+)\s*context/i);
        assert.ok(mContext, `Could not find Context Words count on Dashboard in: ${text.slice(0, 800)}`);
        assert.equal(Number(mContext[1]), 1, `Expected deduplicated Context Words count 1 for "de zzzproef" + "zzzproef", got ${mContext[1]}`);
      });
    }
  },

  // ======================== F-10: Mobile & Keyboard Boundaries ========================
  {
    id: 'T2-46',
    tier: 'Tier 2',
    feature: 'F-10',
    title: 'Mobile 390x844 Grammar dropdown & wide tables stay within viewport',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-46', viewport: CONFIG.viewports.mobile }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'grammar');
        await page.locator('main button').filter({ hasText: /Personal Pronouns/ }).first().click();
        // Jump to last topic (All Pronouns Summary)
        await page.locator('main div.z-50 div.overflow-y-auto button').last().click();
        await assertNoHorizontalOverflow(page, 'Mobile Grammar All Pronouns Summary');
      });
    }
  },
  {
    id: 'T2-47',
    tier: 'Tier 2',
    feature: 'F-10',
    title: 'Mobile 390x844 QuizModule matching sticky word pool stays reachable',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-47', viewport: CONFIG.viewports.mobile }, async ({ page }) => {
        await waitForAppReady(page);
        await openHomeTab(page, 'questions');
        await page.locator('main div.rounded-2xl').filter({ hasText: 'Matching & Pairs' }).first().locator('button:has-text("Practice Topic")').click();
        await waitForQuizModal(page);
        const modal = page.locator('[data-quiz-module="true"]');
        const pool = modal.locator('div.sticky').first();
        await pool.waitFor({ state: 'visible' });
        await modal.locator('button:has-text("Skip")').scrollIntoViewIfNeeded();
        const box = await pool.boundingBox();
        assert.ok(box && box.height > 20 && box.width <= 390, 'Sticky matching pool invalid on mobile');
        await assertNoHorizontalOverflow(page, 'Mobile Matching Quiz');
      });
    }
  },
  {
    id: 'T2-48',
    tier: 'Tier 2',
    feature: 'F-10',
    title: 'Mobile 390x844 modals, 1,114/400 XP math & M4 "in" popup cap/clamp',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-48', viewport: CONFIG.viewports.mobile }, async ({ page }) => {
        await waitForAppReady(page);
        await expandProgressAccordion(page);
        const dashText = await page.locator('main').innerText();
        assert.ok(/1[.,]?114/.test(dashText), 'Expected 1,114 core words count on HomeView');
        assert.ok(/400\s*XP/i.test(dashText), 'Expected 400 XP chapter mastery cap on HomeView');

        await page.locator('button[aria-label="Progress Math Information"]').click();
        const infoModal = page.locator('div.fixed:has-text("10,000 XP Progress & Scoring System")');
        await infoModal.waitFor({ state: 'visible' });
        const infoText = await infoModal.innerText();
        assert.ok(
          /1[.,]?114/.test(infoText) && !/1[.,]?066/.test(infoText),
          `Expected 1,114 curriculum words (not stale 1,066) in Progress Info modal, got: ${infoText.slice(0, 400)}`
        );
        assert.ok(/400\s*XP/i.test(infoText), `Expected 400 XP chapter mastery math in Progress Info modal, got: ${infoText.slice(0, 400)}`);
        assert.ok(
          infoText.includes('3,500 XP') &&
          infoText.includes('3,000 XP') &&
          infoText.includes('2,800') &&
          infoText.includes('2,000') &&
          infoText.includes('2,200'),
          `Expected comma-formatted EN XP numbers in Progress Info modal, got: ${infoText}`
        );
        assert.ok(
          !/\b(?:3\.500|3\.000|2\.800|2\.000|2\.200|10\.000)\b/.test(infoText),
          `Unexpected dot-formatted thousands in EN Progress Info modal: ${infoText}`
        );
        await infoModal.locator('button:has-text("Got it, Thanks")').click();
        await infoModal.waitFor({ state: 'hidden' });

        await openAuthModal(page);
        await closeAuthModal(page);

        // M4 mobile (390x844): "in" WordLookupPopup top-5 cap + "Show more" + rect.bottom <= 832
        await openChapter(page, 1);
        await openSection(page, 'Reading-1');
        await page.locator('main button:has-text("Play Full Text")').waitFor({ state: 'visible' });
        let inWord = page.locator('main span[style*="dotted"]').filter({ hasText: /^\s*in[.,!?:;]?\s*$/i }).first();
        if ((await inWord.count()) === 0) {
          await openSection(page, '1.1');
          inWord = page.locator('main span[style*="dotted"]').filter({ hasText: /^\s*in[.,!?:;]?\s*$/i }).first();
        }
        assert.ok((await inWord.count()) > 0, 'Expected clickable "in" word token in Chapter 1');
        await inWord.scrollIntoViewIfNeeded();
        await inWord.click();

        const wordPopup = page.locator('[data-word-lookup-popup="true"]:visible, body > div.fixed.z-50:visible').first();
        await wordPopup.waitFor({ state: 'visible' });
        const boxInitial = await wordPopup.boundingBox();
        assert.ok(boxInitial, 'Expected boundingBox for mobile WordLookupPopup');
        assert.ok(
          boxInitial.y + boxInitial.height <= 832,
          `Mobile "in" popup bottom (${boxInitial.y + boxInitial.height}) exceeded 832px clamp`
        );
        assert.ok(
          boxInitial.x >= 12 && boxInitial.x + boxInitial.width <= 378,
          `Mobile "in" popup X bounds out of [12, 378]: ${JSON.stringify(boxInitial)}`
        );

        const showMoreBtn = wordPopup.locator('button').filter({ hasText: /Show more|Show all/i }).first();
        await showMoreBtn.waitFor({ state: 'visible' });
        const beforeText = await wordPopup.innerText();
        await showMoreBtn.click();
        await page.waitForTimeout(100);
        const afterText = await wordPopup.innerText();
        assert.ok(afterText.length > beforeText.length, 'Expected clicking "Show more" to expand entries beyond top-5 cap');
        const boxExpanded = await wordPopup.boundingBox();
        assert.ok(
          boxExpanded && boxExpanded.y + boxExpanded.height <= 832,
          `Expanded mobile "in" popup bottom (${boxExpanded?.y + boxExpanded?.height}) exceeded 832px clamp`
        );
      });
    }
  },
  {
    id: 'T2-49',
    tier: 'Tier 2',
    feature: 'F-10',
    title: 'Keyboard shortcuts (ArrowLeft/ArrowRight/Escape) & QuizModule WordLookupPopup guards',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-49' }, async ({ page }) => {
        await waitForAppReady(page);
        await openChapter(page, 1);
        await openSection(page, '1.3');
        const input = page.locator('main input[placeholder*="Type your answer"]').first();
        await input.waitFor({ state: 'visible' });
        assert.equal(await input.isVisible(), true, 'Expected 1.3 exercise input to be visible');
        await input.click();
        await page.keyboard.press('ArrowRight');
        await page.waitForTimeout(100);
        assert.ok((await page.locator('main').innerText()).includes('1.3'), 'ArrowRight inside input unexpectedly changed section');

        await openNavTab(page, 'fullQuiz');
        const quizModal = page.locator('[data-quiz-module="true"]');
        // Verify WordLookupPopup blocks ArrowRight and closes cleanly on Escape without advancing
        let clickableWord = quizModal.locator('.quiz-question-header h2 span.border-dotted').filter({ hasText: /[A-Za-z]{2,}/ }).first();
        for (let tries = 0; tries < 10 && (await clickableWord.count()) === 0; tries++) {
          await skipQuizQuestion(page);
          clickableWord = quizModal.locator('.quiz-question-header h2 span.border-dotted').filter({ hasText: /[A-Za-z]{2,}/ }).first();
        }
        await clickableWord.waitFor({ state: 'visible' });
        await clickableWord.click();
        const wordPopup = page.locator('[data-word-lookup-popup="true"]');
        await wordPopup.waitFor({ state: 'visible' });
        const beforePopup = await getQuizProgress(page);
        await page.keyboard.press('ArrowRight');
        await page.waitForTimeout(100);
        assert.equal(await wordPopup.isVisible(), true, 'Expected WordLookupPopup to stay open on ArrowRight');
        assert.equal((await getQuizProgress(page)).current, beforePopup.current, 'Expected ArrowRight blocked while WordLookupPopup is open');

        await page.keyboard.press('Escape');
        await wordPopup.waitFor({ state: 'hidden' });
        assert.equal(await quizModal.isVisible(), true, 'Expected Escape on WordLookupPopup not to close QuizModule');
        assert.equal((await getQuizProgress(page)).current, beforePopup.current, 'Expected Escape on WordLookupPopup not to advance question');

        // Click non-interactive modal header text so focus is inside the modal (not on the header <button> or clickable <h2> word spans)
        await quizModal.locator('.quiz-modal-header h3').click();
        const before = await getQuizProgress(page);
        await page.keyboard.press('ArrowRight');
        await page.waitForTimeout(100);
        const after = await getQuizProgress(page);
        assert.equal(after.current, before.current + 1, 'Expected ArrowRight in QuizModule to advance question only');
        await closeQuizModal(page);
        assert.ok((await page.locator('main').innerText()).includes('1.3'), 'ArrowRight inside QuizModule must not change background section');
      });
    }
  },
  {
    id: 'T2-50',
    tier: 'Tier 2',
    feature: 'F-10',
    title: 'Resize transition 1280x800 -> 390x844 -> 1280x800 updates section bar cleanly',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-50', viewport: CONFIG.viewports.desktop }, async ({ page }) => {
        await waitForAppReady(page);
        await openChapter(page, 1);
        assert.equal(await isMobileSectionBarVisible(page), false, 'Expected desktop pill bar at 1280x800');

        await page.setViewportSize(CONFIG.viewports.mobile);
        await page.waitForTimeout(250);
        assert.equal(await isMobileSectionBarVisible(page), true, 'Expected mobile section bar at 390x844');

        await page.setViewportSize(CONFIG.viewports.desktop);
        await page.waitForTimeout(250);
        assert.equal(await isMobileSectionBarVisible(page), false, 'Expected desktop pill bar restored at 1280x800');
      });
    }
  },

  // ======================== Dutch Speech Offline & Undefined Web Speech Boundaries (M4) ========================
  {
    id: 'T2-51',
    tier: 'Tier 2',
    feature: 'F-04',
    title: 'Custom word Dutch speech speaks via Tier 3 offline-dutch-tts (/tts/nl.json) with 0 English fallback',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(
        browser,
        baseUrl,
        {
          testId: 'T2-51',
          setupContext: async (context, page) => {
            await installEnglishOnlySpeechMock(context);
            return attachSpeechNetworkTracker(page);
          }
        },
        async ({ page, setupResult: tracker }) => {
          await waitForAppReady(page);
          const customWord = 'ziekenhuisapothekersassistent';
          await searchDesktop(page, customWord);
          const dropdown = page.locator('header div.shadow-2xl').filter({ hasText: 'Just mark the word' });
          await dropdown.waitFor({ state: 'visible' });
          await dropdown.locator('button:has(i.fa-check)').first().click();

          const addModal = page.locator('div.fixed:has-text("Add Word")');
          await addModal.waitFor({ state: 'visible' });
          await addModal.locator('input[placeholder*="English meaning"]').fill('hospital pharmacy assistant');
          await addModal.locator('button[type="submit"]').click();
          await addModal.waitFor({ state: 'hidden' });

          await openNavTab(page, 'flashcards');
          await page.locator('main button:has-text("My Word Pool")').click();
          await page.locator(`main .flashcard-front h3:has-text("${customWord}")`).waitFor({ state: 'visible' });

          const speakBtn = page.locator('main .flashcard-front button:has(i.fa-volume-high)').first();
          await speakBtn.click();

          const hasWebAudio = await page.evaluate(
            () => typeof window.AudioContext === 'function' || typeof window.webkitAudioContext === 'function'
          );

          if (hasWebAudio) {
            const telemetry = await waitForDutchSpeechEvent(page, {
              event: 'dutchSpeechStarted',
              tier: 'offline-dutch-tts',
              minCount: 1,
              timeout: 15000
            });
            await assertDutchSpeechResult(telemetry, tracker, {
              expectedTier: 'offline-dutch-tts',
              requireOfflineTtsAssets: true,
              baseUrl
            });
          } else {
            await page.waitForFunction(
              () => {
                const hist = Array.isArray(window.__dutchSpeechHistory) ? window.__dutchSpeechHistory : [];
                return hist.some(
                  (e) =>
                    e &&
                    ((e.event === 'dutchSpeechStarted' && e.tier === 'offline-dutch-tts') ||
                      e.event === 'dutchSpeechError')
                );
              },
              null,
              { timeout: 15000 }
            );
            const telemetry = await getSpeechTelemetry(page);
            assert.equal(
              telemetry.englishSpeakCalls,
              0,
              `Expected 0 calls to English speechSynthesis.speak(), got ${telemetry.englishSpeakCalls}`
            );
            assert.equal(
              tracker.externalTtsRequests.length,
              0,
              `Expected 0 external TTS requests, got: ${tracker.externalTtsRequests.join(', ')}`
            );
            const hasNl = tracker.ttsResponses.some((r) => r.url.includes('/tts/nl.json') && r.status === 200);
            const hasCfg = tracker.ttsResponses.some((r) => r.url.includes('/tts/mespeak_config.json') && r.status === 200);
            assert.ok(
              hasNl && hasCfg,
              `Expected HTTP 200 for /tts/nl.json and /tts/mespeak_config.json, got: ${JSON.stringify(tracker.ttsResponses)}`
            );
            const hasValidOutcome = telemetry.history.some(
              (e) =>
                e &&
                e.lang === 'nl-NL' &&
                ((e.event === 'dutchSpeechStarted' && e.tier === 'offline-dutch-tts') ||
                  e.event === 'dutchSpeechError')
            );
            assert.ok(
              hasValidOutcome,
              `Expected offline-dutch-tts start or Tier 4 dutchSpeechError (lang nl-NL), got: ${JSON.stringify(telemetry.history)}`
            );
          }
        }
      );
    }
  },
  {
    id: 'T2-52',
    tier: 'Tier 2',
    feature: 'F-07',
    title: 'Luisteren & custom-word Dutch speech work cleanly even when window.speechSynthesis is undefined',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(
        browser,
        baseUrl,
        {
          testId: 'T2-52',
          seedStorage: {
            globalWordPool: {
              stethoscooptestwoord: {
                id: 'custom_synth_undef',
                nl: 'stethoscooptestwoord',
                en: 'stethoscope test word',
                tr: 'stetoskop test kelimesi',
                status: 'unknown'
              }
            }
          },
          setupContext: async (context, page) => {
            await installEnglishOnlySpeechMock(context, { disableSpeechSynthesis: true });
            return attachSpeechNetworkTracker(page);
          }
        },
        async ({ page, setupResult: tracker }) => {
          await waitForAppReady(page);
          await openNavTab(page, 'fullQuiz');
          await filterQuizByTag(page, 'luisteren');
          const info = await findQuizQuestion(page, q => q.hasAudioPrompt, 10);
          assert.ok(info, 'Expected Luisteren question with audio prompt');

          const modal = page.locator('[data-quiz-module="true"]');
          const listenBtn = modal.locator('button').filter({ hasText: /^(?:Listen|Stop)$/ }).first();
          await listenBtn.click();
          const stopBtn = modal.locator('button').filter({ hasText: /^Stop$/ }).first();
          await stopBtn.waitFor({ state: 'visible' });

          const t1 = await waitForDutchSpeechEvent(page, {
            event: 'dutchSpeechStarted',
            tier: 'bundled-speech-audio',
            minCount: 1
          });
          await assertDutchSpeechResult(t1, tracker, {
            expectedTier: 'bundled-speech-audio',
            requireSpriteMp3: true,
            baseUrl
          });

          if (await stopBtn.isVisible().catch(() => false)) {
            await stopBtn.click();
          }
          await modal.locator('button').filter({ hasText: /^Listen$/ }).first().waitFor({ state: 'visible' });
          await closeQuizModal(page);

          // Verify Tier 3 offline-dutch-tts also works when window.speechSynthesis is undefined
          await openNavTab(page, 'flashcards');
          await page.locator('main button:has-text("My Word Pool")').click();
          await page.locator('main .flashcard-front button:has(i.fa-volume-high)').first().click();

          const hasWebAudio = await page.evaluate(
            () => typeof window.AudioContext === 'function' || typeof window.webkitAudioContext === 'function'
          );

          if (hasWebAudio) {
            const t3 = await waitForDutchSpeechEvent(page, {
              event: 'dutchSpeechStarted',
              tier: 'offline-dutch-tts',
              minCount: 1,
              timeout: 15000
            });
            await assertDutchSpeechResult(t3, tracker, {
              expectedTier: 'offline-dutch-tts',
              requireOfflineTtsAssets: true,
              baseUrl
            });
          } else {
            await page.waitForFunction(
              () => {
                const hist = Array.isArray(window.__dutchSpeechHistory) ? window.__dutchSpeechHistory : [];
                return hist.some(
                  (e) =>
                    e &&
                    ((e.event === 'dutchSpeechStarted' && e.tier === 'offline-dutch-tts') ||
                      e.event === 'dutchSpeechError')
                );
              },
              null,
              { timeout: 15000 }
            );
            const t3 = await getSpeechTelemetry(page);
            assert.equal(
              t3.englishSpeakCalls,
              0,
              `Expected 0 calls to English speechSynthesis.speak(), got ${t3.englishSpeakCalls}`
            );
            assert.equal(
              tracker.externalTtsRequests.length,
              0,
              `Expected 0 external TTS requests, got: ${tracker.externalTtsRequests.join(', ')}`
            );
            const hasNl = tracker.ttsResponses.some((r) => r.url.includes('/tts/nl.json') && r.status === 200);
            const hasCfg = tracker.ttsResponses.some((r) => r.url.includes('/tts/mespeak_config.json') && r.status === 200);
            assert.ok(
              hasNl && hasCfg,
              `Expected HTTP 200 for /tts/nl.json and /tts/mespeak_config.json, got: ${JSON.stringify(tracker.ttsResponses)}`
            );
            const hasValidOutcome = t3.history.some(
              (e) =>
                e &&
                e.lang === 'nl-NL' &&
                ((e.event === 'dutchSpeechStarted' && e.tier === 'offline-dutch-tts') ||
                  e.event === 'dutchSpeechError')
            );
            assert.ok(
              hasValidOutcome,
              `Expected offline-dutch-tts start or Tier 4 dutchSpeechError (lang nl-NL), got: ${JSON.stringify(t3.history)}`
            );
          }
        }
      );
    }
  },

  // ======================== QuizModule Multi-Filter & Responsive Boundaries (R1/R2/R3) ========================
  {
    id: 'T2-53',
    tier: 'Tier 2',
    feature: 'F-07',
    title: 'QuizModule TR multi-filter boundaries: case-insensitive dedup, Weakest+Unseen OR union & empty-deck Clear Filters',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T2-53' }, async ({ page }) => {
        await waitForAppReady(page);
        await setLanguageViaModal(page, 'tr');
        await openNavTab(page, 'fullQuiz');

        const modal = page.locator('[data-quiz-module="true"]');
        const header = modal.locator('.quiz-modal-header');

        // Verify TR header counter (Soru X / Y) & Zorluk + quality indicator without active filters
        const counter = header.locator('[data-testid="quiz-question-counter"]').first();
        await counter.waitFor({ state: 'visible' });
        assert.match((await counter.innerText()).trim(), /^Soru\s+1\s*\/\s*\d+$/i);
        await header.locator('button:has-text("Zorluk:")').first().waitFor({ state: 'visible' });
        await header.locator('[data-testid="question-quality-bar"]').first().waitFor({ state: 'visible' });

        // Submit uppercase tag (#SUMMARY_CH1) then lowercase (#summary_ch1): must deduplicate case-insensitively
        await filterQuizByTag(page, 'SUMMARY_CH1');
        const tagInput = header.locator('input[placeholder="etiket..."]');
        await tagInput.fill('summary_ch1');
        await tagInput.press('Enter');
        await page.waitForFunction(() => {
          const inp = document.querySelector('[data-quiz-module="true"] .quiz-modal-header input[placeholder="etiket..."]');
          return Boolean(inp && inp.value === '');
        });

        const summaryChips = header
          .locator('span')
          .filter({ has: page.locator('span', { hasText: /^#summary_ch1$/i }) })
          .filter({ has: page.locator('button') });
        assert.equal(await summaryChips.count(), 1, 'Expected case-insensitive tag deduplication (single #summary_ch1 chip)');

        // Combine Çözülmeyenler (Unseen) + Zorlanılanlar (Weakest): OR within statusFilters keeps deck non-empty
        await header.locator('button:has-text("Çözülmeyenler")').click();
        const chipUnseen = header.locator('span').filter({ hasText: /^Çözülmeyenler$/ }).filter({ has: page.locator('button') }).first();
        await chipUnseen.waitFor({ state: 'visible' });

        await header.locator('button:has-text("Zorlanılanlar")').click();
        const chipWeak = header.locator('span').filter({ hasText: /^Zorlanılanlar$/ }).filter({ has: page.locator('button') }).first();
        await chipWeak.waitFor({ state: 'visible' });

        const combinedProg = await getQuizProgress(page);
        assert.ok(combinedProg && combinedProg.total > 0, 'Expected Weakest + Unseen OR union to remain non-empty');

        // Remove ONLY Çözülmeyenler via chip 'x'; Zorlanılanlar + #summary_ch1 remain -> 0 weak questions -> empty state
        await chipUnseen.locator('button').click();
        await modal.locator(':is(h2, h3):has-text("Soru Bulunamadı")').waitFor({ state: 'visible' });

        // Empty-deck Filtreleri Temizle restores full deck and clears Aktif Filtreler
        await modal.locator('button:has-text("Filtreleri Temizle")').click();
        await modal.locator('.quiz-question-header').waitFor({ state: 'visible' });
        assert.equal(await header.locator('text=Aktif Filtreler:').isVisible().catch(() => false), false, 'Expected Aktif Filtreler hidden after Filtreleri Temizle');
        const restoredProg = await getQuizProgress(page);
        assert.ok(restoredProg && restoredProg.total > combinedProg.total, 'Expected full deck restored after Filtreleri Temizle');
      });
    }
  },
  {
    id: 'T2-54',
    tier: 'Tier 2',
    feature: 'F-07×F-10',
    title: 'QuizModule Mobile 390x844 TR multi-chip wrapping & HomeView OR-scope narrowing (0 overflow)',
    run: async ({ browser, baseUrl }) => {
      // 1. Mobile 390x844 TR multi-chip wrapping (tag + status + difficulty)
      await runWithContext(browser, baseUrl, { testId: 'T2-54-mobile', viewport: CONFIG.viewports.mobile }, async ({ page }) => {
        await waitForAppReady(page);
        await setLanguageViaModal(page, 'tr');
        await openNavTab(page, 'fullQuiz');

        const modal = page.locator('[data-quiz-module="true"]');
        const header = modal.locator('.quiz-modal-header');

        await filterQuizByTag(page, 'summary_ch1');
        await header.locator('button:has-text("Çözülmeyenler")').click();

        const diffText = await header.locator('button:has-text("Zorluk:")').first().innerText();
        const diffMatch = diffText.match(/(\d)\/5/);
        assert.ok(diffMatch, `Expected Zorluk: X/5 text, got "${diffText}"`);
        const lvl = Number(diffMatch[1]);
        await selectQuizDifficulty(page, lvl);

        // Verify all 3 chips are rendered without horizontal overflow
        const layout = await page.evaluate(() => {
          const root = document.querySelector('[data-quiz-module="true"]');
          const hdr = root?.querySelector('.quiz-modal-header');
          const prog = hdr?.nextElementSibling;
          if (!hdr || !prog) return null;
          const counter = hdr.querySelector('[data-testid="quiz-question-counter"]');
          const flag = hdr.querySelector('button i.fa-flag')?.closest('button');
          const close = hdr.querySelector('button[title="Kapat"], button[title="Close"]');
          const diff = Array.from(hdr.querySelectorAll('button')).find(b => /^(?:Zorluk:|Diff:)/.test((b.innerText || '').trim()));
          const quality = hdr.querySelector('[data-testid="question-quality-bar"]');
          const chips = Array.from(hdr.querySelectorAll('span')).filter(sp => sp.querySelector('button'));

          const r = (el) => el ? el.getBoundingClientRect() : null;
          return {
            counter: r(counter),
            flag: r(flag),
            close: r(close),
            diff: r(diff),
            quality: r(quality),
            progress: r(prog),
            chips: chips.map(c => ({ text: (c.innerText || '').trim(), rect: c.getBoundingClientRect() }))
          };
        });

        assert.ok(layout && layout.counter && layout.flag && layout.close && layout.diff && layout.quality, 'Missing expected header elements on mobile TR');
        assert.equal(layout.chips.length, 3, `Expected 3 active filter chips on mobile TR, got ${JSON.stringify(layout.chips.map(c => c.text))}`);
        assert.ok(layout.counter.right <= layout.flag.left + 2, 'Expected Soru counter left of flag on mobile TR');
        assert.ok(layout.close.right <= 390, `Close button overflowed 390px: ${layout.close.right}`);
        assert.ok(layout.diff.bottom <= layout.progress.top + 2, 'Expected Zorluk above progress bar on mobile TR');
        assert.ok(layout.quality.bottom <= layout.progress.top + 2 && layout.quality.right <= 390, 'Expected quality bar within 390px and above progress bar');
        for (const c of layout.chips) {
          assert.ok(c.rect.left >= 0 && c.rect.right <= 390, `Chip "${c.text}" overflowed 390px: ${JSON.stringify(c.rect)}`);
          assert.ok(c.rect.bottom <= layout.progress.top + 2, `Chip "${c.text}" must sit above progress bar`);
        }
        await assertNoHorizontalOverflow(page, 'Mobile 390x844 TR multi-chip QuizModule');

        await header.locator('button:text-is("Temizle")').click();
        await header.locator('text=Aktif Filtreler:').waitFor({ state: 'hidden' });
      });

      // 2. HomeView multi-tag OR-scope launch narrowing & Clear restoring full deck
      await runWithContext(browser, baseUrl, { testId: 'T2-54-scope' }, async ({ page }) => {
        await waitForAppReady(page);
        await openHomeTab(page, 'questions');
        const ch1Card = page.locator('main div.grid > div.rounded-2xl').filter({ hasText: 'Welkom' }).first();
        await ch1Card.locator('button:has-text("Practice Topic")').click();
        await waitForQuizModal(page);

        const launchProg = await getQuizProgress(page);
        assert.ok(launchProg && launchProg.total > 5, `Expected Chapter 1 quiz > 5 questions, got ${launchProg?.total}`);

        await filterQuizByTag(page, 'summary_ch1');
        const narrowedProg = await getQuizProgress(page);
        assert.ok(
          narrowedProg && narrowedProg.total > 0 && narrowedProg.total <= launchProg.total,
          `Expected narrowing Chapter 1 launch with #summary_ch1 (${narrowedProg?.total} <= ${launchProg.total})`
        );

        await clearQuizFiltersIfAny(page);
        const clearedProg = await getQuizProgress(page);
        assert.ok(clearedProg && clearedProg.total >= launchProg.total, 'Expected Clear to restore full deck');
      });
    }
  }
];

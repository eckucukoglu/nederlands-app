import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { CONFIG, ROOT_DIR } from '../config.mjs';
import { runWithContext } from '../lib/browser.mjs';
import {
  waitForAppReady,
  openAuthModal,
  closeAuthModal,
  setLanguageViaModal,
  setSpeechSpeedViaModal,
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
  toggleSectionComplete
} from '../lib/helpers.mjs';
import {
  assertNoHorizontalOverflow,
  assertAssetHttpOk,
  assertQuizVisualRendered,
  readDashboardStats,
  getLocalStorageJson
} from '../lib/opaque-assert.mjs';

export const tier1Tests = [
  // ======================== F-01: Bilingual UI & Persistence ========================
  {
    id: 'T1-01',
    tier: 'Tier 1',
    feature: 'F-01',
    title: 'Default language boot (EN) & Dashboard render',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-01' }, async ({ page }) => {
        await waitForAppReady(page);
        await page.locator('main h2:has-text("Mijn Dashboard")').waitFor({ state: 'visible' });
        const body = await page.locator('main').innerText();
        assert.ok(body.includes('Course Progress'), 'Expected EN label "Course Progress" on fresh boot');
        assert.ok(body.includes('Overview & Metrics'), 'Expected EN tab "Overview & Metrics" on fresh boot');
        const lang = await page.evaluate(() => window.localStorage.getItem('appLanguage'));
        assert.ok(lang === null || lang === 'en', `Expected default appLanguage null or "en", got ${lang}`);
      });
    }
  },
  {
    id: 'T1-02',
    tier: 'Tier 1',
    feature: 'F-01',
    title: 'Switch language EN -> TR via Settings modal',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-02' }, async ({ page }) => {
        await waitForAppReady(page);
        await setLanguageViaModal(page, 'tr');
        const body = await page.locator('main').innerText();
        assert.ok(body.includes('Kitap İlerlemesi'), 'Expected TR label "Kitap İlerlemesi"');
        assert.ok(body.includes('Genel Bakış & Metrikler'), 'Expected TR tab "Genel Bakış & Metrikler"');
      });
    }
  },
  {
    id: 'T1-03',
    tier: 'Tier 1',
    feature: 'F-01',
    title: 'Language preference persists across reload',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-03' }, async ({ page }) => {
        await waitForAppReady(page);
        await setLanguageViaModal(page, 'tr');
        await page.reload({ waitUntil: 'domcontentloaded' });
        await waitForAppReady(page);
        const body = await page.locator('main').innerText();
        assert.ok(body.includes('Mijn Dashboard'), 'Expected Mijn Dashboard after reload');
        assert.ok(body.includes('Uygulama Kullanım Kılavuzu'), 'Expected TR guide heading after reload');
      });
    }
  },
  {
    id: 'T1-04',
    tier: 'Tier 1',
    feature: 'F-01',
    title: 'Switch language TR -> EN updates Header & Guide',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-04', seedStorage: { appLanguage: 'tr' } }, async ({ page }) => {
        await waitForAppReady(page);
        await setLanguageViaModal(page, 'en');
        const body = await page.locator('main').innerText();
        assert.ok(body.includes('App Guide & Helpful Tips'), 'Expected EN guide heading after switching back to EN');
        const chapterBtnText = await page.locator('header button[title="Change Chapter"]').innerText();
        assert.ok(chapterBtnText.includes('Chapter'), `Expected EN Chapter button label, got "${chapterBtnText}"`);
      });
    }
  },
  {
    id: 'T1-05',
    tier: 'Tier 1',
    feature: 'F-01',
    title: 'Speech speed slider persists in Settings modal',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-05' }, async ({ page }) => {
        await waitForAppReady(page);
        await setSpeechSpeedViaModal(page, 0.8);
        await openAuthModal(page);
        const modalText = await page.locator('div.fixed').innerText();
        assert.ok(modalText.includes('0.80x'), `Expected "0.80x" in Auth modal, got: ${modalText}`);
        await closeAuthModal(page);

        await page.reload({ waitUntil: 'domcontentloaded' });
        await waitForAppReady(page);
        await openAuthModal(page);
        const reloadedText = await page.locator('div.fixed').innerText();
        assert.ok(reloadedText.includes('0.80x'), 'Expected "0.80x" to persist across reload');
      });
    }
  },

  // ======================== F-02: 18-Chapter Learning Flow ========================
  {
    id: 'T1-06',
    tier: 'Tier 1',
    feature: 'F-02',
    title: 'Chapter menu lists all 18 chapters & opens Ch1',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-06' }, async ({ page }) => {
        await waitForAppReady(page);
        const trigger = page.locator('header button[title="Change Chapter"]');
        await trigger.click();
        const dropdown = trigger.locator('..').locator('div.absolute');
        await dropdown.waitFor({ state: 'visible' });
        const count = await dropdown.locator('button').count();
        assert.equal(count, CONFIG.cardinalities.chapters, `Expected ${CONFIG.cardinalities.chapters} chapters in dropdown, got ${count}`);
        await dropdown.locator('button').first().click();
        await page.locator('main h3:has-text("Dialoog Lezen en Luisteren")').waitFor({ state: 'visible' });
      });
    }
  },
  {
    id: 'T1-07',
    tier: 'Tier 1',
    feature: 'F-02',
    title: 'Dialogue section (1.1) renders speakers, translations & word popup',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-07' }, async ({ page }) => {
        await waitForAppReady(page);
        await openChapter(page, 1);
        await openSection(page, '1.1');
        await page.locator('main h3:has-text("Dialoog Lezen en Luisteren")').waitFor({ state: 'visible' });

        const dottedWord = page.locator('main span[style*="dotted"]').first();
        await dottedWord.waitFor({ state: 'visible' });
        await dottedWord.click();

        const popup = page.locator('body > div.fixed.z-50').first();
        await popup.waitFor({ state: 'visible' });
        const hasCheck = await popup.locator('button:has(i.fa-check)').count();
        const hasXmark = await popup.locator('button:has(i.fa-xmark)').count();
        assert.ok(hasCheck > 0 && hasXmark > 0, 'Expected Known/Unknown action buttons inside dialogue word popup');
      });
    }
  },
  {
    id: 'T1-08',
    tier: 'Tier 1',
    feature: 'F-02',
    title: 'Vocabulary section (1.2) grouping & status filter',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-08' }, async ({ page }) => {
        await waitForAppReady(page);
        await openChapter(page, 1);
        await openSection(page, '1.2');
        await page.locator('main h1:has-text("Chapter 1 - Vocabulary")').waitFor({ state: 'visible' });

        await page.locator('main button:has-text("Functional")').click();
        await page.locator('main button:has-text("Contextual")').click();
        await page.locator('main button:has-text("Alphabetical")').click();

        // Click first word card in grid (excluding header/controls)
        const firstWordCard = page.locator('main div.cursor-pointer').filter({ has: page.locator('h3, h4, span') }).nth(1);
        // More robust: click any word card inside the vocabulary grid
        const wordCards = page.locator('main .grid div.cursor-pointer');
        assert.ok((await wordCards.count()) > 0, 'Expected vocabulary word cards to render in 1.2');
        await wordCards.first().click();

        const knowBtn = page.locator('body > div.fixed.z-50 button:has-text("I know")');
        await knowBtn.waitFor({ state: 'visible' });
        await knowBtn.click();

        const statusSelect = page.locator('main select').first();
        await statusSelect.selectOption('known');
        assert.ok((await wordCards.count()) >= 1, 'Expected at least 1 known word card after filtering by "known"');
      });
    }
  },
  {
    id: 'T1-09',
    tier: 'Tier 1',
    feature: 'F-02',
    title: 'Exercise section (1.3 / ExerciseEngine) verify & toast',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-09' }, async ({ page }) => {
        await waitForAppReady(page);
        await openChapter(page, 1);
        await openSection(page, '1.3');
        const verifyBtn = page.locator('main button:has-text("Verify Answers")');
        await verifyBtn.waitFor({ state: 'visible' });

        const firstInput = page.locator('main input[placeholder*="Type your answer"]').first();
        if (await firstInput.isVisible().catch(() => false)) {
          await firstInput.fill('test');
        } else {
          const firstOpt = page.locator('main div.grid button').first();
          await firstOpt.click();
        }
        await verifyBtn.click();

        const body = await page.locator('main').innerText();
        assert.ok(body.includes('Juist') || body.includes('Onjuist'), 'Expected Juist/Onjuist inline feedback after Verify Answers');
        const saved = await getLocalStorageJson(page, 'sectionExerciseResult_1.3');
        assert.ok(saved && typeof saved.total === 'number', 'Expected sectionExerciseResult_1.3 saved in localStorage');
      });
    }
  },
  {
    id: 'T1-10',
    tier: 'Tier 1',
    feature: 'F-02',
    title: 'Reading (Reading-1) & On-Class (On-Class-1) sections + complete/fav',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-10' }, async ({ page }) => {
        await waitForAppReady(page);
        await openChapter(page, 1);
        await openSection(page, 'Reading-1');
        await page.locator('main button:has-text("Play Full Text")').waitFor({ state: 'visible' });

        await openSection(page, 'On-Class-1');
        await page.locator('main h2:has-text("Chapter 1 - Chapter Summary")').waitFor({ state: 'visible' });

        await toggleSectionComplete(page);
        const favBtn = page.locator('main button[title="Add to favorites"], main button:has(i.fa-star)').first();
        await favBtn.click();
        const noteInput = page.locator('main input[placeholder*="note"], main input[placeholder*="Notun"]').first();
        await noteInput.waitFor({ state: 'visible' });
        await noteInput.fill('Review');
        await noteInput.press('Enter');

        const completed = await getLocalStorageJson(page, 'completedSections', {});
        const favorites = await getLocalStorageJson(page, 'favoriteSections', {});
        assert.equal(completed['On-Class-1'], true, 'Expected On-Class-1 marked completed');
        assert.equal(favorites['On-Class-1'], 'Review', 'Expected On-Class-1 favorite note "Review" saved');
      });
    }
  },

  // ======================== F-03: Flashcards Study & Pools ========================
  {
    id: 'T1-11',
    tier: 'Tier 1',
    feature: 'F-03',
    title: 'Open Flashcards & switch across 3 top-level pools',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-11' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'flashcards');
        await page.locator('main button:has-text("Book\'s Word Pool")').click();
        const bookCardText = await page.locator('main .flashcard').innerText();
        assert.ok(!bookCardText.includes('Geen woorden'), 'Book\'s Word Pool should be non-empty');

        await page.locator('main button:has-text("Chapter Words")').click();
        await page.locator('main button:has-text("Dialogue (Unknowns)")').waitFor({ state: 'visible' });

        await page.locator('main button:has-text("My Word Pool")').click();
        const emptyText = await page.locator('main .flashcard').innerText();
        assert.ok(emptyText.includes('Geen woorden'), 'Empty My Word Pool should show "Geen woorden"');
      });
    }
  },
  {
    id: 'T1-12',
    tier: 'Tier 1',
    feature: 'F-03',
    title: 'Book\'s Word Pool card flip reveals translation & example',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-12' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'flashcards');
        await page.locator('main button:has-text("Book\'s Word Pool")').click();
        const card = page.locator('main .flashcard');
        await card.click();
        const hasFlipped = await card.evaluate(el => el.classList.contains('flipped'));
        assert.equal(hasFlipped, true, 'Expected .flashcard to gain .flipped class on click');
        const backText = await card.locator('.flashcard-back').innerText();
        assert.ok(backText.trim().length > 5, 'Expected translation & content on flashcard back');
      });
    }
  },
  {
    id: 'T1-13',
    tier: 'Tier 1',
    feature: 'F-03',
    title: 'Flashcards Know / Don\'t Know updates session & history counters',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-13' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'flashcards');
        await page.locator('main button:has-text("Book\'s Word Pool")').click();
        await page.locator('main button:has-text("Know")').last().click();
        await page.locator('main button:has-text("Don\'t Know")').click();

        const body = await page.locator('main').innerText();
        assert.ok(/Card:\s*3\s*\//.test(body), `Expected card index to advance to 3, body: ${body.slice(0, 400)}`);
        const stats = await getLocalStorageJson(page, 'flashcardStats', {});
        assert.ok(Object.keys(stats).length >= 2, 'Expected flashcardStats updated for studied cards');
      });
    }
  },
  {
    id: 'T1-14',
    tier: 'Tier 1',
    feature: 'F-03',
    title: 'Flip Cards (reverse mode) swaps front to EN/TR & back to NL',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-14' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'flashcards');
        await page.locator('main button:has-text("Book\'s Word Pool")').click();
        await page.locator('main button:has-text("Flip Cards")').click();
        const frontBadge = await page.locator('main .flashcard-front').innerText();
        assert.ok(frontBadge.includes('ENGLISH / TURKISH') || frontBadge.includes('English / Turkish'), `Expected reversed front badge, got: ${frontBadge}`);
      });
    }
  },
  {
    id: 'T1-15',
    tier: 'Tier 1',
    feature: 'F-03',
    title: 'Shuffle & Chapter Words (All Words) deck navigation',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-15' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'flashcards');
        await page.locator('main button:has-text("Book\'s Word Pool")').click();
        await page.locator('main button:has-text("Shuffle")').click();
        const textAfterShuffle = await page.locator('main').innerText();
        assert.ok(/Card:\s*1\s*\/\s*\d+/.test(textAfterShuffle), 'Expected Card: 1 / N after Shuffle');

        await page.locator('main button:has-text("Chapter Words")').click();
        await page.locator('main button:has-text("All Words")').click();
        const cardText = await page.locator('main .flashcard-front').innerText();
        assert.ok(!cardText.includes('Geen woorden'), 'Expected Chapter Words -> All Words to load chapter vocabulary');
      });
    }
  },

  // ======================== F-04: Global Dictionary Search ========================
  {
    id: 'T1-16',
    tier: 'Tier 1',
    feature: 'F-04',
    title: 'Desktop search finds Dutch word (dokter)',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-16' }, async ({ page }) => {
        await waitForAppReady(page);
        await searchDesktop(page, 'dokter');
        const dropdown = page.locator('header div.shadow-2xl').filter({ hasText: 'Just mark the word' });
        await dropdown.waitFor({ state: 'visible' });
        const text = await dropdown.innerText();
        assert.ok(text.toLowerCase().includes('dokter'), `Expected "dokter" in search results, got: ${text}`);
        assert.ok((await dropdown.locator('i.fa-volume-high').count()) > 0, 'Expected TTS button in search results');
      });
    }
  },
  {
    id: 'T1-17',
    tier: 'Tier 1',
    feature: 'F-04',
    title: 'Reverse search by English meaning (teacher)',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-17' }, async ({ page }) => {
        await waitForAppReady(page);
        await searchDesktop(page, 'teacher');
        const dropdown = page.locator('header div.shadow-2xl').filter({ hasText: 'Just mark the word' });
        await dropdown.waitFor({ state: 'visible' });
        const text = (await dropdown.innerText()).toLowerCase();
        assert.ok(text.includes('docent') || text.includes('leraar'), `Expected Dutch match for "teacher", got: ${text}`);
      });
    }
  },
  {
    id: 'T1-18',
    tier: 'Tier 1',
    feature: 'F-04',
    title: 'Reverse search by Turkish meaning (doktor)',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-18' }, async ({ page }) => {
        await waitForAppReady(page);
        await searchDesktop(page, 'doktor');
        const dropdown = page.locator('header div.shadow-2xl').filter({ hasText: 'Just mark the word' });
        await dropdown.waitFor({ state: 'visible' });
        const text = (await dropdown.innerText()).toLowerCase();
        assert.ok(text.includes('dokter') || text.includes('huisarts'), `Expected Dutch match for "doktor", got: ${text}`);
      });
    }
  },
  {
    id: 'T1-19',
    tier: 'Tier 1',
    feature: 'F-04',
    title: 'Mark dictionary search result as Known shows toast',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-19' }, async ({ page }) => {
        await waitForAppReady(page);
        await searchDesktop(page, 'huis');
        const dropdown = page.locator('header div.shadow-2xl').filter({ hasText: 'Just mark the word' });
        await dropdown.waitFor({ state: 'visible' });
        await dropdown.locator('button:has(i.fa-check)').first().click();
        const toast = page.locator('div.fixed.bottom-6');
        await toast.waitFor({ state: 'visible' });
        const toastText = await toast.innerText();
        assert.ok(toastText.toLowerCase().includes('known') || toastText.toLowerCase().includes('biliyorum'), `Unexpected toast: ${toastText}`);
      });
    }
  },
  {
    id: 'T1-20',
    tier: 'Tier 1',
    feature: 'F-04',
    title: 'Clear search input & close dropdown on outside click',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-20' }, async ({ page }) => {
        await waitForAppReady(page);
        await searchDesktop(page, 'huis');
        const dropdown = page.locator('header div.shadow-2xl').filter({ hasText: 'Just mark the word' });
        await dropdown.waitFor({ state: 'visible' });

        const clearBtn = page.locator('header form button:has(i.fa-xmark)');
        await clearBtn.click();
        const val = await page.locator('header input[placeholder*="Search dictionary"]').inputValue();
        assert.equal(val, '', 'Expected search input cleared');
        await page.locator('main').click({ position: { x: 20, y: 20 } });
        await dropdown.waitFor({ state: 'hidden' });
      });
    }
  },

  // ======================== F-05: Grammar 14 Topics & Quiz ========================
  {
    id: 'T1-21',
    tier: 'Tier 1',
    feature: 'F-05',
    title: 'Grammar view loads topic 1 & opens dropdown listing all 14 topics',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-21' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'grammar');
        const dropdownTrigger = page.locator('main button').filter({ hasText: /Personal Pronouns|Zamirler/ }).first();
        await dropdownTrigger.click();
        const items = page.locator('main input[placeholder*="Search grammar"], main input[placeholder*="Gramer konularında"]').locator('../../..').locator('button').filter({ hasText: /\S+/ });
        // Count topic rows inside dropdown list container
        const topicButtons = page.locator('main div.z-50 div.overflow-y-auto button');
        const count = await topicButtons.count();
        assert.equal(count, CONFIG.cardinalities.grammarTopics, `Expected ${CONFIG.cardinalities.grammarTopics} grammar topics, got ${count}`);
      });
    }
  },
  {
    id: 'T1-22',
    tier: 'Tier 1',
    feature: 'F-05',
    title: 'Grammar Next/Previous buttons navigate topics sequentially',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-22' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'grammar');
        await page.locator('main h3:has-text("Personal Pronouns")').waitFor({ state: 'visible' });
        await page.locator('main button[title="Next topic"]').click();
        await page.locator('main h3:has-text("Word Order")').waitFor({ state: 'visible' });
        await page.locator('main button[title="Previous topic"]').click();
        await page.locator('main h3:has-text("Personal Pronouns")').waitFor({ state: 'visible' });
      });
    }
  },
  {
    id: 'T1-23',
    tier: 'Tier 1',
    feature: 'F-05',
    title: 'Grammar dropdown search filters topics by keyword (Bijzin)',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-23' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'grammar');
        await page.locator('main button').filter({ hasText: /Personal Pronouns|Zamirler/ }).first().click();
        const search = page.locator('main input[placeholder*="Search grammar"], main input[placeholder*="Gramer konularında"]');
        await search.fill('Bijzin');
        const matches = page.locator('main div.z-50 div.overflow-y-auto button');
        assert.equal(await matches.count(), 1, 'Expected 1 grammar topic matching "Bijzin"');
        await matches.first().click();
        await page.locator('main h3:has-text("Subclauses")').waitFor({ state: 'visible' });
      });
    }
  },
  {
    id: 'T1-24',
    tier: 'Tier 1',
    feature: 'F-05',
    title: 'Grammar bilingual theory tables switch TR <-> EN',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-24' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'grammar');
        const enText = await page.locator('main').innerText();
        assert.ok(enText.includes('Personal Pronouns'), 'Expected EN grammar title');
        await setLanguageViaModal(page, 'tr');
        const trText = await page.locator('main').innerText();
        assert.ok(trText.includes('Zamirler'), 'Expected TR grammar title after switching language to TR');
      });
    }
  },
  {
    id: 'T1-25',
    tier: 'Tier 1',
    feature: 'F-05',
    title: 'Grammar Practice Topic button launches QuizModule',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-25' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'grammar');
        await page.locator('main button:has-text("Practice Topic")').first().click();
        await waitForQuizModal(page);
        const prog = await getQuizProgress(page);
        assert.ok(prog && prog.total > 0, 'Expected non-empty quiz deck from Grammar Practice Topic');
      });
    }
  },

  // ======================== F-06: Irregular Verbs (130) & Quiz ========================
  {
    id: 'T1-26',
    tier: 'Tier 1',
    feature: 'F-06',
    title: 'Irregular Verbs loads 130 verb cards',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-26' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'verbs');
        const cards = page.locator('main div.grid > div.bg-slate-800.rounded-2xl');
        const count = await cards.count();
        assert.equal(count, CONFIG.cardinalities.irregularVerbs, `Expected ${CONFIG.cardinalities.irregularVerbs} irregular verb cards, got ${count}`);
        const firstCardText = (await cards.first().innerText()).toUpperCase();
        assert.ok(firstCardText.includes('IMPERFECTUM') && firstCardText.includes('PERFECTUM'), 'Expected Imperfectum and Perfectum columns on verb card');
      });
    }
  },
  {
    id: 'T1-27',
    tier: 'Tier 1',
    feature: 'F-06',
    title: 'Irregular Verbs search filters by Dutch infinitive (spreken)',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-27' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'verbs');
        await page.locator('main input[placeholder*="Search by Dutch"]').fill('spreken');
        const cards = page.locator('main div.grid > div.bg-slate-800.rounded-2xl');
        assert.ok((await cards.count()) >= 1 && (await cards.count()) <= 3, 'Expected narrowed results for "spreken"');
        const text = await cards.first().innerText();
        assert.ok(text.includes('sprak') && text.includes('gesproken'), `Expected conjugated forms for spreken, got: ${text}`);
      });
    }
  },
  {
    id: 'T1-28',
    tier: 'Tier 1',
    feature: 'F-06',
    title: 'Irregular Verbs search filters by English/Turkish (swim / konuşmak)',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-28' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'verbs');
        const input = page.locator('main input[placeholder*="Search by Dutch"]');
        await input.fill('konuşmak');
        let text = await page.locator('main div.grid').first().innerText();
        assert.ok(text.includes('spreken'), 'Expected "spreken" when searching "konuşmak"');

        await input.fill('swim');
        text = await page.locator('main div.grid').first().innerText();
        assert.ok(text.includes('zwemmen'), 'Expected "zwemmen" when searching "swim"');
      });
    }
  },
  {
    id: 'T1-29',
    tier: 'Tier 1',
    feature: 'F-06',
    title: 'Irregular Verbs star pinning moves verb to top & shows divider',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-29' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'verbs');
        const cards = page.locator('main div.grid > div.bg-slate-800.rounded-2xl');
        const fifthTitle = (await cards.nth(4).locator('h3').innerText()).trim();
        await cards.nth(4).locator('button[title="Pin to top"]').click();

        const firstAfterPin = (await cards.first().locator('h3').innerText()).trim();
        assert.equal(firstAfterPin, fifthTitle, 'Expected pinned verb to move to index 0');
        await page.locator('main div.grid:has-text("Other Verbs")').waitFor({ state: 'visible' });

        await page.reload({ waitUntil: 'domcontentloaded' });
        await waitForAppReady(page);
        await openNavTab(page, 'verbs');
        const firstAfterReload = (await cards.first().locator('h3').innerText()).trim();
        assert.equal(firstAfterReload, fifthTitle, 'Expected starred verb to remain pinned after reload');
      });
    }
  },
  {
    id: 'T1-30',
    tier: 'Tier 1',
    feature: 'F-06',
    title: 'Irregular Verbs Practice launches QuizModule',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-30' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'verbs');
        await page.locator('main button:has-text("Practice")').first().click();
        await waitForQuizModal(page);
        const text = await page.locator('[data-quiz-module="true"]').innerText();
        assert.ok(text.includes('#irregular_verbs'), 'Expected #irregular_verbs tag in launched QuizModule');
      });
    }
  },

  // ======================== F-07: Multi-Format Quiz Engine ========================
  {
    id: 'T1-31',
    tier: 'Tier 1',
    feature: 'F-07',
    title: 'QuizModule multiple_choice answer check & explanation',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-31' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'fullQuiz');
        const mcInfo = await findQuizQuestion(page, q => q.format === 'multiple_choice', 30);
        assert.ok(mcInfo, 'Could not find a multiple_choice question within 30 skips');

        const modal = page.locator('[data-quiz-module="true"]');
        await modal.locator('button:has(span:text-is("A"))').first().click();
        const feedback = modal.locator('h4').filter({ hasText: /Correct!|Incorrect/ });
        await feedback.waitFor({ state: 'visible' });
        const expVisible = await modal.locator('i.fa-lightbulb').count();
        assert.ok(expVisible > 0, 'Expected non-empty explanation box with lightbulb icon');
      });
    }
  },
  {
    id: 'T1-32',
    tier: 'Tier 1',
    feature: 'F-07',
    title: 'QuizModule matching slot placement, Clear/Reset & Check',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-32' }, async ({ page }) => {
        await waitForAppReady(page);
        await openHomeTab(page, 'questions');
        const matchingCard = page.locator('main div.rounded-2xl').filter({ hasText: 'Matching & Pairs' }).first();
        await matchingCard.locator('button:has-text("Practice Topic")').click();
        await waitForQuizModal(page);

        const modal = page.locator('[data-quiz-module="true"]');
        const poolChips = modal.locator('div.sticky button').filter({ hasNotText: /Reset|Sıfırla/ });
        const firstWord = (await poolChips.first().innerText()).trim();
        await poolChips.first().click();

        const checkBtn = modal.locator('button').filter({ hasText: /^\s*Check(?:\s*\(\d+\/\d+\))?\s*$/ });
        assert.ok((await checkBtn.innerText()).includes('(1/'), 'Expected Check (1/N) after placing 1 word');
        await checkBtn.click();

        const feedback = await modal.locator('h4').filter({ hasText: /Correct!|Incorrect/ }).innerText();
        assert.ok(feedback.length > 0 && firstWord.length > 0, 'Expected matching feedback after Check');
      });
    }
  },
  {
    id: 'T1-33',
    tier: 'Tier 1',
    feature: 'F-07',
    title: 'QuizModule fill_in text input & Check submission',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-33' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'fullQuiz');
        const info = await findQuizQuestionAcrossTags(
          page,
          q => q.format === 'fill_in',
          ['grammar_tenses', 'grammar_forms', 'grammar_syntax', 'irregular_verbs']
        );
        assert.ok(info, 'Expected at least one fill_in question across grammar/verb decks');

        const modal = page.locator('[data-quiz-module="true"]');
        const input = modal.locator('input[type="text"]').filter({ hasNot: modal.locator('.quiz-modal-header input') }).last();
        await input.fill('dummy');
        await modal.locator('button').filter({ hasText: /^\s*Check(?:\s*\(\d+\/\d+\))?\s*$/ }).click();
        await modal.locator('h4').filter({ hasText: /Correct!|Incorrect/ }).waitFor({ state: 'visible' });
      });
    }
  },
  {
    id: 'T1-34',
    tier: 'Tier 1',
    feature: 'F-07',
    title: 'QuizModule image_multiple_choice & image_fill_in render & submit',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-34' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'fullQuiz');
        const imgMc = await findQuizQuestionAcrossTags(page, q => q.format === 'image_multiple_choice');
        assert.ok(imgMc, 'M1/M3 Contract Gap: No image_multiple_choice question found in QuizModule deck');
        await assertQuizVisualRendered(page);
        const modal = page.locator('[data-quiz-module="true"]');
        await modal.locator('button:has(span:text-is("A"))').first().click();
        await modal.locator('h4').filter({ hasText: /Correct!|Incorrect/ }).waitFor({ state: 'visible' });

        await closeQuizModal(page);
        await openNavTab(page, 'fullQuiz');
        const imgFill = await findQuizQuestionAcrossTags(page, q => q.format === 'image_fill_in');
        assert.ok(imgFill, 'M1/M3 Contract Gap: No image_fill_in question found in QuizModule deck');
        await assertQuizVisualRendered(page);
        const input = modal.locator('input[type="text"]').last();
        await input.fill('test');
        await modal.locator('button').filter({ hasText: /^\s*Check(?:\s*\(\d+\/\d+\))?\s*$/ }).click();
        await modal.locator('h4').filter({ hasText: /Correct!|Incorrect/ }).waitFor({ state: 'visible' });
      });
    }
  },
  {
    id: 'T1-35',
    tier: 'Tier 1',
    feature: 'F-07',
    title: 'QuizModule Luisteren audio prompt button & caption toggle + filters',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-35' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'fullQuiz');
        const modal = page.locator('[data-quiz-module="true"]');

        // 1. Filters: Unseen, Difficulty 1/5, Clear Filter, #summary_ch1, Skip
        await modal.locator('button:has-text("Unseen")').click();
        const progUnseen = await getQuizProgress(page);
        assert.ok(progUnseen && progUnseen.total > 0, 'Expected Unseen filter to return questions');

        await selectQuizDifficulty(page, 1);
        const diffProg = await getQuizProgress(page);
        assert.ok(diffProg && diffProg.total > 0, 'Expected Difficulty 1/5 filter to return questions');

        await modal.locator('button:has-text("Diff:")').click();
        await modal.locator('button:has-text("Clear Filter")').click();

        await filterQuizByTag(page, 'summary_ch1');
        const tagProg = await getQuizProgress(page);
        assert.ok(tagProg && tagProg.total > 1, 'Expected #summary_ch1 filter to return >1 questions');
        await skipQuizQuestion(page);
        const afterSkip = await getQuizProgress(page);
        assert.equal(afterSkip?.current, tagProg.current + 1, 'Expected Skip to advance Question counter');

        // 2. Locate Luisteren question across topic tags and test Listen, speed toggle, Show/Hide Transcript, Don't know
        const audioQ = await findQuizQuestionAcrossTags(
          page,
          q => q.hasAudioPrompt,
          ['summary_ch1', 'summary_ch2', 'summary_ch3', 'dialogues_reading', 'grammar_tenses']
        );
        assert.ok(audioQ, 'M1/M3 Contract Gap: No Luisteren audioText prompt button rendered in QuizModule');

        assert.equal(await modal.locator('text=Audio Transcript:').isVisible().catch(() => false), false, 'Transcript must be hidden initially');
        const listenBtn = modal.locator('button').filter({ hasText: /^(?:Listen|Stop)$/ }).first();
        await listenBtn.click();
        const stopBtn = modal.locator('button').filter({ hasText: /^Stop$/ }).first();
        if (await stopBtn.isVisible().catch(() => false)) {
          await stopBtn.click();
        }

        const speedBtn = modal.locator('button').filter({ hasText: /^(?:1\.0x|0\.8x)$/ }).first();
        await speedBtn.click();
        assert.ok((await speedBtn.innerText()).includes('0.8x'), 'Expected playback speed toggle to 0.8x');

        await modal.locator('button:has-text("Show Transcript")').click();
        await modal.locator('text=Audio Transcript:').waitFor({ state: 'visible' });
        await modal.locator('button:has-text("Hide Transcript")').click();
        await modal.locator('text=Audio Transcript:').waitFor({ state: 'hidden' });

        await modal.locator('button:has-text("Don\'t know")').click();
        await modal.locator('h4:has-text("Incorrect")').waitFor({ state: 'visible' });
        await modal.locator('text=Audio Transcript:').waitFor({ state: 'visible' });

        // 3. Verify Result summary screen on a small filtered slice
        await clearQuizFiltersIfAny(page);
        await filterQuizByTag(page, 'summary_ch1');
        let sliceProg = await getQuizProgress(page);
        for (const lvl of [5, 4, 3, 2, 1]) {
          await selectQuizDifficulty(page, lvl);
          const p = await getQuizProgress(page);
          if (p && p.total > 0) {
            sliceProg = p;
            break;
          }
          await clearQuizFiltersIfAny(page);
          await filterQuizByTag(page, 'summary_ch1');
        }
        assert.ok(sliceProg && sliceProg.total > 0, 'Expected non-empty slice to verify Result summary');
        for (let i = 0; i <= sliceProg.total + 2; i++) {
          if (await modal.locator('h2:has-text("Quiz Completed!")').isVisible().catch(() => false)) break;
          await skipQuizQuestion(page);
          await page.waitForTimeout(10);
        }
        await modal.locator('h2:has-text("Quiz Completed!")').waitFor({ state: 'visible' });
        await modal.locator('button:has-text("Close and Return")').waitFor({ state: 'visible' });
      });
    }
  },

  // ======================== F-08: Visuals & Media Integrity ========================
  {
    id: 'T1-36',
    tier: 'Tier 1',
    feature: 'F-08',
    title: 'All public/images/quiz/* files return HTTP 200 & valid SVG/image',
    run: async ({ baseUrl }) => {
      const quizImgDir = path.join(ROOT_DIR, 'public', 'images', 'quiz');
      assert.ok(fs.existsSync(quizImgDir), `Missing M3 directory: ${quizImgDir}`);
      const files = fs.readdirSync(quizImgDir).filter(f => /\.(svg|png|jpe?g|webp)$/i.test(f));
      assert.ok(files.length > 0, `No quiz image files found in ${quizImgDir}`);
      for (const file of files) {
        await assertAssetHttpOk(baseUrl, `/images/quiz/${file}`, {
          expectedMimePrefixes: ['image/']
        });
      }
    }
  },
  {
    id: 'T1-37',
    tier: 'Tier 1',
    feature: 'F-08',
    title: 'Rendered image_multiple_choice visual passes naturalWidth > 0',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-37' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'fullQuiz');
        const found = await findQuizQuestionAcrossTags(page, q => q.format === 'image_multiple_choice');
        assert.ok(found, 'M1/M3 Contract Gap: No image_multiple_choice question found to validate visual rendering');
        await assertQuizVisualRendered(page);
      });
    }
  },
  {
    id: 'T1-38',
    tier: 'Tier 1',
    feature: 'F-08',
    title: 'Rendered image_fill_in visual passes naturalWidth > 0 & non-spoiling alt',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-38' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'fullQuiz');
        const found = await findQuizQuestionAcrossTags(page, q => q.format === 'image_fill_in');
        assert.ok(found, 'M1/M3 Contract Gap: No image_fill_in question found to validate alt & visual');
        const modal = page.locator('[data-quiz-module="true"]');
        await modal.locator('button:has-text("Don\'t know")').click();
        const ansText = await getFeedbackCorrectAnswer(modal);
        assert.ok(ansText.length > 0, 'Expected non-empty feedback answer badge for image_fill_in');
        await assertQuizVisualRendered(page, { forbiddenAnswer: ansText });
      });
    }
  },
  {
    id: 'T1-39',
    tier: 'Tier 1',
    feature: 'F-08',
    title: 'All 36 public/audio/{dialogues,reading}/ch1..18.mp3 return HTTP 200',
    run: async ({ baseUrl }) => {
      let checked = 0;
      for (let ch = 1; ch <= CONFIG.cardinalities.chapters; ch++) {
        await assertAssetHttpOk(baseUrl, `/audio/dialogues/ch${ch}.mp3`, { expectedMimePrefixes: ['audio/'] });
        await assertAssetHttpOk(baseUrl, `/audio/reading/ch${ch}.mp3`, { expectedMimePrefixes: ['audio/'] });
        checked += 2;
      }
      assert.equal(checked, CONFIG.cardinalities.audioMp3Total);
    }
  },
  {
    id: 'T1-40',
    tier: 'Tier 1',
    feature: 'F-08',
    title: 'Studio audio player on Ch1 Dialogue & Reading plays without errors',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-40' }, async ({ page }) => {
        await waitForAppReady(page);
        await openChapter(page, 1);
        await openSection(page, '1.1');
        await page.locator('main button:has-text("Play All")').click();
        await page.waitForTimeout(300);
        await page.locator('main button:has-text("Stop")').click().catch(() => {});

        await openSection(page, 'Reading-1');
        await page.locator('main button:has-text("Play Full Text")').click();
        await page.waitForTimeout(300);
        await page.locator('main button:has-text("Stop")').click().catch(() => {});
      });
    }
  },

  // ======================== F-09: Progress, XP & Persistence ========================
  {
    id: 'T1-41',
    tier: 'Tier 1',
    feature: 'F-09',
    title: 'Initial clean state shows 0 XP & %0 Level 1',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-41' }, async ({ page }) => {
        await waitForAppReady(page);
        await expandProgressAccordion(page);
        const stats = await readDashboardStats(page);
        assert.equal(stats.totalXP, 0);
        assert.equal(stats.overallProgress, 0);
        assert.equal(stats.level, 1);
        assert.equal(stats.sectionsXP, 0);
        assert.equal(stats.wordsXP, 0);
        assert.equal(stats.questionsXP, 0);
      });
    }
  },
  {
    id: 'T1-42',
    tier: 'Tier 1',
    feature: 'F-09',
    title: 'Completing a section increases Sections XP & persists reload',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-42' }, async ({ page }) => {
        await waitForAppReady(page);
        await openChapter(page, 1);
        await openSection(page, '1.1');
        await toggleSectionComplete(page);

        await goHome(page);
        await expandProgressAccordion(page);
        const stats = await readDashboardStats(page);
        assert.ok(stats.sectionsXP > 0, `Expected Sections XP > 0, got ${stats.sectionsXP}`);

        await page.reload({ waitUntil: 'domcontentloaded' });
        await waitForAppReady(page);
        await goHome(page);
        await expandProgressAccordion(page);
        const reloaded = await readDashboardStats(page);
        assert.equal(reloaded.sectionsXP, stats.sectionsXP, 'Expected Sections XP to persist after reload');
      });
    }
  },
  {
    id: 'T1-43',
    tier: 'Tier 1',
    feature: 'F-09',
    title: 'Answering a quiz question updates quizHistory & Quizzes XP',
    run: async ({ browser, baseUrl }) => {
      // Probe 1 MC question in #summary_ch1 + diff so we can select its exact correct answer in the main context
      let probe = null;
      await runWithContext(browser, baseUrl, { testId: 'T1-43-probe' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'fullQuiz');
        await filterQuizByTag(page, 'summary_ch1');
        const modal = page.locator('[data-quiz-module="true"]');
        let chosenDiff = null;
        let mc = null;
        for (const lvl of [1, 2, 3, 4]) {
          await selectQuizDifficulty(page, lvl);
          const p = await getQuizProgress(page);
          if (p && p.total > 0) {
            mc = await findQuizQuestion(page, q => q.format === 'multiple_choice', Math.max(0, p.total - 1));
            if (mc) {
              chosenDiff = lvl;
              break;
            }
          }
          await clearQuizFiltersIfAny(page);
          await filterQuizByTag(page, 'summary_ch1');
        }
        assert.ok(mc && chosenDiff !== null, 'Expected a multiple_choice question in summary_ch1 slice');
        await modal.locator('button:has-text("Don\'t know")').click();
        const correct = await getFeedbackCorrectAnswer(modal);
        assert.ok(correct.length > 0, 'Expected non-empty feedback answer');
        probe = { qText: mc.questionText, optKey: [...mc.options].sort().join('|'), correct, chosenDiff };
      });
      assert.ok(probe, 'Failed to probe an MC question for T1-43');

      await runWithContext(browser, baseUrl, { testId: 'T1-43' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'fullQuiz');
        await filterQuizByTag(page, 'summary_ch1');
        await selectQuizDifficulty(page, probe.chosenDiff);
        const prog = await getQuizProgress(page);
        const mc = await findQuizQuestion(
          page,
          q => q.format === 'multiple_choice' && q.questionText === probe.qText && [...q.options].sort().join('|') === probe.optKey,
          Math.max(0, (prog?.total || 60) - 1)
        );
        assert.ok(mc, 'Could not locate probed multiple_choice question');
        const modal = page.locator('[data-quiz-module="true"]');
        await clickExactMcOption(modal, probe.correct);
        await modal.locator('h4:has-text("Correct!")').waitFor({ state: 'visible' });
        await closeQuizModal(page);

        const hist = await getLocalStorageJson(page, 'quizHistory', {});
        assert.equal(Object.keys(hist).length, 1, 'Expected 1 entry in quizHistory');

        await page.reload({ waitUntil: 'domcontentloaded' });
        await waitForAppReady(page);
        await expandProgressAccordion(page);
        const stats = await readDashboardStats(page);
        assert.ok(stats.questionsXP > 0 && stats.totalXP > 0, `Expected questionsXP > 0 and totalXP > 0 after answering a quiz question correctly, got ${JSON.stringify(stats)}`);
      });
    }
  },
  {
    id: 'T1-44',
    tier: 'Tier 1',
    feature: 'F-09',
    title: 'Answering Flashcards updates Words/Flashcards XP while Sections & Quizzes stay 0',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-44' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'flashcards');
        await page.locator('main button:has-text("Book\'s Word Pool")').click();
        for (let i = 0; i < 5; i++) {
          await page.locator('main button:has-text("Know")').last().click();
        }
        await goHome(page);
        await expandProgressAccordion(page);
        const stats = await readDashboardStats(page);
        assert.ok(stats.wordsXP > 0, `Expected wordsXP > 0 after 5 flashcards, got ${stats.wordsXP}`);
        assert.equal(stats.sectionsXP, 0, 'Expected sectionsXP to remain 0');
        assert.equal(stats.questionsXP, 0, 'Expected questionsXP to remain 0');
      });
    }
  },
  {
    id: 'T1-45',
    tier: 'Tier 1',
    feature: 'F-09',
    title: '10,000 XP Info modal displays 3 pillars & anti-inflation formula',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-45' }, async ({ page }) => {
        await waitForAppReady(page);
        await page.locator('button[aria-label="Progress Math Information"]').click();
        const modal = page.locator('div.fixed:has-text("10,000 XP Progress & Scoring System")');
        await modal.waitFor({ state: 'visible' });
        const text = await modal.innerText();
        assert.ok(
          text.includes('3,500 XP') &&
          text.includes('3,000 XP') &&
          text.includes('2,800') &&
          text.includes('2,000') &&
          text.includes('2,200') &&
          text.includes('10,000 XP'),
          `Expected EN comma-formatted XP numbers in Info modal, got: ${text}`
        );
        assert.ok(
          !/\b(?:3\.500|3\.000|2\.800|2\.000|2\.200|10\.000)\b/.test(text),
          `Unexpected dot-formatted thousands in EN Info modal: ${text}`
        );
        await modal.locator('button:has-text("Got it, Thanks")').click();
        await modal.waitFor({ state: 'hidden' });
      });
    }
  },

  // ======================== F-10: Responsive Layout ========================
  {
    id: 'T1-46',
    tier: 'Tier 1',
    feature: 'F-10',
    title: 'Desktop 1280x800 Dashboard & Chapter views have 0 horizontal overflow',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-46', viewport: CONFIG.viewports.desktop }, async ({ page }) => {
        await waitForAppReady(page);
        await assertNoHorizontalOverflow(page, 'Desktop HomeView');
        await openChapter(page, 1);
        await openSection(page, '1.1');
        await assertNoHorizontalOverflow(page, 'Desktop 1.1');
        await openSection(page, '1.2');
        await assertNoHorizontalOverflow(page, 'Desktop 1.2');
        await openNavTab(page, 'grammar');
        await assertNoHorizontalOverflow(page, 'Desktop Grammar');
        await openNavTab(page, 'verbs');
        await assertNoHorizontalOverflow(page, 'Desktop IrregularVerbs');
        await openNavTab(page, 'flashcards');
        await assertNoHorizontalOverflow(page, 'Desktop Flashcards');
      });
    }
  },
  {
    id: 'T1-47',
    tier: 'Tier 1',
    feature: 'F-10',
    title: 'Mobile 390x844 Dashboard & Chapter views have 0 horizontal overflow',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-47', viewport: CONFIG.viewports.mobile }, async ({ page }) => {
        await waitForAppReady(page);
        await assertNoHorizontalOverflow(page, 'Mobile HomeView overview');
        await openHomeTab(page, 'chapters');
        await assertNoHorizontalOverflow(page, 'Mobile HomeView chapters');
        await openHomeTab(page, 'vocabulary');
        await assertNoHorizontalOverflow(page, 'Mobile HomeView vocabulary');
        await openHomeTab(page, 'questions');
        await assertNoHorizontalOverflow(page, 'Mobile HomeView questions');

        await openChapter(page, 1);
        await openSection(page, '1.1');
        await assertNoHorizontalOverflow(page, 'Mobile 1.1');
        await openNavTab(page, 'grammar');
        await assertNoHorizontalOverflow(page, 'Mobile Grammar');
        await openNavTab(page, 'verbs');
        await assertNoHorizontalOverflow(page, 'Mobile IrregularVerbs');
        await openNavTab(page, 'flashcards');
        await assertNoHorizontalOverflow(page, 'Mobile Flashcards');
      });
    }
  },
  {
    id: 'T1-48',
    tier: 'Tier 1',
    feature: 'F-10',
    title: 'Mobile 390x844 section progress bar opens & switches sections',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-48', viewport: CONFIG.viewports.mobile }, async ({ page }) => {
        await waitForAppReady(page);
        await openChapter(page, 1);
        await openSection(page, '1.2');
        await page.locator('main h1:has-text("Chapter 1 - Vocabulary")').waitFor({ state: 'visible' });
        await assertNoHorizontalOverflow(page, 'Mobile 1.2 after section switch');
      });
    }
  },
  {
    id: 'T1-49',
    tier: 'Tier 1',
    feature: 'F-10',
    title: 'Mobile 390x844 QuizModule modal fits viewport & options are clickable',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-49', viewport: CONFIG.viewports.mobile }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'fullQuiz');
        const modalCard = page.locator('[data-quiz-module="true"] > div').first();
        const box = await modalCard.boundingBox();
        assert.ok(box && box.width <= 390 && box.height <= 844, `Quiz modal box overflows 390x844: ${JSON.stringify(box)}`);
        const mc = await findQuizQuestion(page, q => q.format === 'multiple_choice', 25);
        assert.ok(mc, 'Expected multiple_choice question on mobile');
        await page.locator('[data-quiz-module="true"] button:has(span:text-is("A"))').first().click();
        await page.locator('[data-quiz-module="true"] h4').filter({ hasText: /Correct!|Incorrect/ }).waitFor({ state: 'visible' });
        await closeQuizModal(page);
      });
    }
  },
  {
    id: 'T1-50',
    tier: 'Tier 1',
    feature: 'F-10',
    title: 'Mobile 390x844 Search modal opens, searches, and closes',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T1-50', viewport: CONFIG.viewports.mobile }, async ({ page }) => {
        await waitForAppReady(page);
        await searchMobile(page, 'dag');
        const mobileModal = page.locator('div.sm\\:hidden.fixed').filter({ hasText: 'Search Dictionary' });
        await mobileModal.waitFor({ state: 'visible' });
        const text = (await mobileModal.innerText()).toLowerCase();
        assert.ok(text.includes('dag'), 'Expected "dag" results in mobile search modal');
        await mobileModal.locator('button:has(i.fa-xmark)').first().click();
        await mobileModal.waitFor({ state: 'hidden' });
      });
    }
  }
];

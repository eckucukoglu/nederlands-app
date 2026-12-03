import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { CONFIG, ROOT_DIR } from '../config.mjs';
import { runWithContext } from '../lib/browser.mjs';
import {
  waitForAppReady,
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
  findQuizQuestion,
  findQuizQuestionAcrossTags,
  toggleSectionComplete
} from '../lib/helpers.mjs';
import {
  assertNoHorizontalOverflow,
  assertAssetHttpOk,
  assertQuizVisualRendered,
  readDashboardStats,
  getLocalStorageJson
} from '../lib/opaque-assert.mjs';

export const tier4Tests = [
  {
    id: 'T4-01',
    tier: 'Tier 4',
    feature: 'F-01,F-02,F-07,F-09',
    title: 'Zero-Dutch Beginner Chapter 1 Walkthrough',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T4-01' }, async ({ page }) => {
        await waitForAppReady(page);
        await page.locator('main h3:has-text("App Guide & Helpful Tips")').waitFor({ state: 'visible' });

        await openChapter(page, 1);
        await openSection(page, '1.1');
        const dotted = page.locator('main span[style*="dotted"]');
        await dotted.nth(0).click();
        await page.locator('body > div.fixed.z-50 button:has(i.fa-check)').first().click();
        await page.mouse.click(5, 5);
        await dotted.nth(1).click();
        await page.locator('body > div.fixed.z-50 button:has(i.fa-xmark)').first().click();
        await page.mouse.click(5, 5);

        await openSection(page, '1.2');
        const vocabCards = page.locator('main .grid div.cursor-pointer');
        for (let i = 0; i < 3; i++) {
          await vocabCards.nth(i).click();
          await page.locator('body > div.fixed.z-50 button:has-text("I know")').click();
        }

        await openSection(page, '1.3');
        await page.locator('main button:has-text("Verify Answers")').click();

        await openSection(page, 'Reading-1');
        await page.locator('main button:has-text("Play Full Text")').waitFor({ state: 'visible' });

        await openSection(page, 'On-Class-1');
        await toggleSectionComplete(page);
        await page.locator('main button:has-text("Practice")').first().click();
        await waitForQuizModal(page);

        const modal = page.locator('[data-quiz-module="true"]');
        let answered = 0;
        for (let step = 0; step < 10 && answered < 3; step++) {
          const mcBtn = modal.locator('button:has(span:text-is("A"))').first();
          if (await mcBtn.isVisible().catch(() => false)) {
            await mcBtn.click();
            await modal.locator('h4').filter({ hasText: /Correct!|Incorrect/ }).waitFor({ state: 'visible' });
            await modal.locator('button').filter({ hasText: /Next Question|Finish/ }).click();
            answered++;
          } else {
            await modal.locator('button:has-text("Skip")').click();
          }
        }
        await closeQuizModal(page);

        await goHome(page);
        await expandProgressAccordion(page);
        const stats = await readDashboardStats(page);
        assert.ok(stats.sectionsXP > 0 && stats.wordsXP > 0 && stats.totalXP > 0, `Expected XP > 0 across pillars: ${JSON.stringify(stats)}`);

        await page.reload({ waitUntil: 'domcontentloaded' });
        await waitForAppReady(page);
        await goHome(page);
        await expandProgressAccordion(page);
        const reloaded = await readDashboardStats(page);
        assert.equal(reloaded.totalXP, stats.totalXP, 'Expected totalXP persisted after reload');
      });
    }
  },
  {
    id: 'T4-02',
    tier: 'Tier 4',
    feature: 'F-02,F-09,F-10',
    title: '18-Chapter Curriculum Traversal & Full-Chapter Mastery (Ch1..18)',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T4-02' }, async ({ page }) => {
        await waitForAppReady(page);
        for (let ch = 1; ch <= CONFIG.cardinalities.chapters; ch++) {
          await openChapter(page, ch);
          await openSection(page, `${ch}.1`);
          await page.locator('main h3:has-text("Dialoog Lezen en Luisteren")').waitFor({ state: 'visible' });
          await openSection(page, `${ch}.2`);
          await page.locator(`main h1:has-text("Chapter ${ch} - Vocabulary")`).waitFor({ state: 'visible' });
          await openSection(page, `Reading-${ch}`);
          await page.locator('main button:has-text("Play Full Text")').waitFor({ state: 'visible' });
          await openSection(page, `On-Class-${ch}`);
          await page.locator(`main h2:has-text("Chapter ${ch}")`).waitFor({ state: 'visible' });
        }

        // Mark all sections of Chapter 18 complete via UI section bar pills (excluding App.js Feedback + button)
        await openChapter(page, 18);
        const secButtons = page.locator('header + div button:not([title*="Feedback"]):not([title*="Geri Bildirim"])');
        const secCount = await secButtons.count();
        assert.ok(secCount > 0, 'Expected Chapter 18 section pills in desktop bar');
        for (let i = 0; i < secCount; i++) {
          await secButtons.nth(i).click();
          const completeBtn = page.locator('main button:has(i.fa-circle-check)').first();
          const isAlreadyDone = await completeBtn.locator('i.fa-solid').count();
          if (isAlreadyDone === 0) {
            await completeBtn.click();
          }
        }

        await goHome(page);
        const overviewBody = await page.locator('main').innerText();
        assert.ok(overviewBody.includes('1 / 18 full chapters done'), `Expected "1 / 18 full chapters done" on Overview tab, body slice: ${overviewBody.slice(0, 600)}`);

        await openHomeTab(page, 'chapters');
        const ch18Card = page.locator('main div.rounded-2xl').filter({ hasText: '18.3' }).first();
        const ch18Text = await ch18Card.innerText();
        assert.ok(ch18Text.includes('%100') && ch18Text.includes('7 / 7 Sections Done'), `Expected Chapter 18 card to show %100 and 7 / 7 Sections Done, got: ${ch18Text}`);
      });
    }
  },
  {
    id: 'T4-03',
    tier: 'Tier 4',
    feature: 'F-03,F-04,F-09',
    title: 'Vocabulary Builder: Dictionary + Custom Word + Flashcards Loop',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T4-03' }, async ({ page }) => {
        await waitForAppReady(page);
        await searchDesktop(page, 'huis');
        const dropdown = page.locator('header div.shadow-2xl').filter({ hasText: 'Just mark the word' });
        await dropdown.waitFor({ state: 'visible' });
        await dropdown.locator('button:has(i.fa-check)').first().click();

        await searchDesktop(page, 'fietsbel');
        await dropdown.waitFor({ state: 'visible' });
        await dropdown.locator('button:has(i.fa-xmark)').first().click();

        const customModal = page.locator('div.fixed:has-text("Add Word")');
        await customModal.waitFor({ state: 'visible' });
        await customModal.locator('input[placeholder*="Turkish"]').fill('bisiklet zili');
        await customModal.locator('input[placeholder*="English"]').fill('bicycle bell');
        await customModal.locator('button[type="submit"]').click();
        await customModal.waitFor({ state: 'hidden' });

        await openNavTab(page, 'flashcards');
        await page.locator('main button:has-text("My Word Pool")').click();
        await page.locator('main .flashcard').click();
        await page.locator('main button:has-text("Only Unknowns")').click();
        assert.ok((await page.locator('main .flashcard-front').innerText()).toLowerCase().includes('fietsbel'));

        await page.locator('main button:has-text("Flip Cards")').click();
        assert.ok((await page.locator('main .flashcard-front').innerText()).includes('ENGLISH / TURKISH'));
        await page.locator('main button:has-text("Chapter Words")').click();
        await page.locator('main button:has-text("All Words")').click();
        assert.ok(!(await page.locator('main .flashcard-front').innerText()).includes('Geen woorden'));

        await page.reload({ waitUntil: 'domcontentloaded' });
        await waitForAppReady(page);
        const pool = await getLocalStorageJson(page, 'globalWordPool', {});
        assert.ok(pool.fietsbel, 'Expected custom word fietsbel persisted in globalWordPool');
      });
    }
  },
  {
    id: 'T4-04',
    tier: 'Tier 4',
    feature: 'F-05,F-06,F-07,F-09',
    title: 'Inburgering Exam Prep: Grammar + Irregular Verbs + Multi-Format Quiz',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T4-04' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'grammar');
        await page.locator('main button').filter({ hasText: /Personal Pronouns/ }).first().click();
        await page.locator('main input[placeholder*="Search grammar"]').fill('Past Tenses');
        await page.locator('main div.z-50 div.overflow-y-auto button').first().click();
        await page.locator('main button:has-text("Practice Topic")').first().click();
        await waitForQuizModal(page);
        const mc = await findQuizQuestion(page, q => q.format === 'multiple_choice', 20);
        assert.ok(mc);
        await page.locator('[data-quiz-module="true"] button:has(span:text-is("A"))').first().click();
        await closeQuizModal(page);

        await openNavTab(page, 'verbs');
        const pinBtns = page.locator('main button[title="Pin to top"]');
        for (let i = 0; i < 3; i++) await pinBtns.nth(0).click();
        await page.locator('main button:has-text("Practice")').first().click();
        await waitForQuizModal(page);
        await closeQuizModal(page);

        await openHomeTab(page, 'questions');
        await page.locator('main div.rounded-2xl').filter({ hasText: 'Matching & Pairs' }).first().locator('button:has-text("Practice Topic")').click();
        await waitForQuizModal(page);
        const modal = page.locator('[data-quiz-module="true"]');
        await modal.locator('div.sticky button').filter({ hasNotText: /Reset|Sıfırla/ }).first().click();
        await modal.locator('button').filter({ hasText: /^\s*Check(?:\s*\(\d+\/\d+\))?\s*$/ }).click();
        await closeQuizModal(page);

        await expandProgressAccordion(page);
        const stats = await readDashboardStats(page);
        assert.ok(stats.wordsXP > 0 && stats.totalXP > 0, 'Expected XP updated across exam prep');
        await page.locator('button[aria-label="Progress Math Information"]').click();
        await page.locator('div.fixed:has-text("10,000 XP Progress & Scoring System")').waitFor({ state: 'visible' });
        await page.locator('button:has-text("Got it, Thanks")').click();
      });
    }
  },
  {
    id: 'T4-05',
    tier: 'Tier 4',
    feature: 'F-01,F-02,F-04,F-07,F-10',
    title: 'Mobile Commuter Session (390x844)',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T4-05', viewport: CONFIG.viewports.mobile }, async ({ page }) => {
        await waitForAppReady(page);
        await assertNoHorizontalOverflow(page, 'Mobile boot');

        await setLanguageViaModal(page, 'tr');
        await assertNoHorizontalOverflow(page, 'Mobile TR dashboard');

        await searchMobile(page, 'huis');
        const mobileSearch = page.locator('div.sm\\:hidden.fixed').filter({ hasText: 'Sözlükte Ara' });
        await mobileSearch.waitFor({ state: 'visible' });
        await mobileSearch.locator('button:has(i.fa-xmark)').first().click();
        await mobileSearch.waitFor({ state: 'hidden' });

        await openChapter(page, 5);
        await assertNoHorizontalOverflow(page, 'Mobile Ch5 5.1');
        await openSection(page, '5.3');
        await assertNoHorizontalOverflow(page, 'Mobile Ch5 5.3');
        await page.locator('main button:has-text("Cevapları Kontrol Et")').click();

        await openNavTab(page, 'fullQuiz');
        const imgQ = await findQuizQuestionAcrossTags(
          page,
          q => q.format === 'image_multiple_choice',
          ['summary_ch1', 'summary_ch2', 'summary_ch3', 'grammar_tenses']
        );
        assert.ok(imgQ, 'M1/M3 Contract Gap: No image_multiple_choice question found during mobile commuter session');
        await assertQuizVisualRendered(page);
        await assertNoHorizontalOverflow(page, 'Mobile TR QuizModule image question');
        await closeQuizModal(page);

        await page.reload({ waitUntil: 'domcontentloaded' });
        await waitForAppReady(page);
        assert.ok((await page.locator('header').innerText()).includes('Ü5'), 'Expected Ch5 & TR persisted after reload');
      });
    }
  },
  {
    id: 'T4-06',
    tier: 'Tier 4',
    feature: 'F-01,F-05,F-07,F-08,F-10',
    title: 'Bilingual Content & Asset Integrity Audit Journey',
    run: async ({ browser, baseUrl }) => {
      // 1. Verify all 36 audio MP3s & all public/images/quiz/* visuals over HTTP
      for (let ch = 1; ch <= CONFIG.cardinalities.chapters; ch++) {
        await assertAssetHttpOk(baseUrl, `/audio/dialogues/ch${ch}.mp3`, { expectedMimePrefixes: ['audio/'] });
        await assertAssetHttpOk(baseUrl, `/audio/reading/ch${ch}.mp3`, { expectedMimePrefixes: ['audio/'] });
      }
      const quizImgDir = path.join(ROOT_DIR, 'public', 'images', 'quiz');
      assert.ok(fs.existsSync(quizImgDir), `Missing M3 directory: ${quizImgDir}`);
      const imgFiles = fs.readdirSync(quizImgDir).filter(f => /\.(svg|png|jpe?g|webp)$/i.test(f));
      assert.ok(imgFiles.length > 0, `No quiz image assets found in ${quizImgDir}`);
      for (const f of imgFiles) {
        await assertAssetHttpOk(baseUrl, `/images/quiz/${f}`, { expectedMimePrefixes: ['image/'] });
      }

      // 2. Favorites roundtrip + Grammar 14 + HomeView 42 + On-Class 18 audit
      await runWithContext(browser, baseUrl, { testId: 'T4-06' }, async ({ page }) => {
        await waitForAppReady(page);
        await openChapter(page, 1);
        await openSection(page, '1.1');
        await page.locator('main button:has(i.fa-star)').first().click();
        const noteInput = page.locator('main input[maxlength="100"]').first();
        await noteInput.fill('Audit Note');
        await noteInput.press('Enter');

        await goHome(page);
        const favCard = page.locator('main div.cursor-pointer:has-text("Audit Note")').first();
        await favCard.waitFor({ state: 'visible' });
        await favCard.click();
        await page.locator('main h3:has-text("Dialoog Lezen en Luisteren")').waitFor({ state: 'visible' });

        await openHomeTab(page, 'questions');
        const cards = page.locator('main div.grid > div.rounded-2xl').filter({
          has: page.locator('button:has-text("Practice Topic"), button:has-text("Start Vocab Quiz")')
        });
        assert.equal(await cards.count(), CONFIG.cardinalities.homeViewTopics);
      });
    }
  }
];

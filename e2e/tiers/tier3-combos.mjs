import assert from 'node:assert/strict';
import { CONFIG } from '../config.mjs';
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
  assertQuizVisualRendered,
  readDashboardStats,
  getLocalStorageJson
} from '../lib/opaque-assert.mjs';

export const tier3Tests = [
  {
    id: 'T3-01',
    tier: 'Tier 3',
    feature: 'F-01×F-07',
    title: 'Mid-quiz TR <-> EN language switch preserves quiz progress',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T3-01' }, async ({ page }) => {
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

        await modal.locator('button:has(span:text-is("A"))').first().click();
        await modal.locator('h4').filter({ hasText: /Correct!|Incorrect/ }).waitFor({ state: 'visible' });
        await closeQuizModal(page);

        await setLanguageViaModal(page, 'tr');
        await openNavTab(page, 'fullQuiz');
        await filterQuizByTag(page, 'summary_ch1');
        await selectQuizDifficulty(page, chosenDiff);
        const prog2 = await getQuizProgress(page);
        const sameQ = await findQuizQuestion(page, q => q.questionText === mc.questionText, Math.max(0, (prog2?.total || 60) - 1));
        assert.ok(sameQ, 'Expected previously answered question in summary_ch1 deck');
        const modalText = await modal.innerText();
        assert.ok(modalText.includes('Bu Soru:'), 'Expected TR quiz label "Bu Soru:"');
        assert.ok(/Bu Soru:\s*(?:1\s*\|\s*0|0\s*\|\s*1)/.test(modalText), `Expected persisted question stat 1|0 or 0|1, got: ${modalText.slice(0, 250)}`);
      });
    }
  },
  {
    id: 'T3-02',
    tier: 'Tier 3',
    feature: 'F-01×F-02',
    title: 'NON_CHAPTER_VIEWS -> Change Chapter & mid-chapter TR <-> EN switch preserves Ch9 9.1',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T3-02' }, async ({ page }) => {
        await waitForAppReady(page);
        // Verify NON_CHAPTER_VIEWS navigation: Ch 1 -> Irregular Verbs -> Change Chapter -> Ch 1
        await openChapter(page, 1);
        await openSection(page, '1.1');
        await page.locator('main h3:has-text("Dialoog Lezen en Luisteren")').waitFor({ state: 'visible' });
        await openNavTab(page, 'verbs');
        await openChapter(page, 1);
        await page.locator('main h3:has-text("Dialoog Lezen en Luisteren")').waitFor({ state: 'visible' });
        assert.equal(
          await page.locator('main h2').filter({ hasText: /Irregular Verbs|Onregelmatige Werkwoorden/ }).count(),
          0,
          'Expected Change Chapter -> Ch 1 from Irregular Verbs to exit NON_CHAPTER_VIEWS and land on Ch 1'
        );

        await openChapter(page, 9);
        await openSection(page, '9.1');
        await page.locator('main h3:has-text("Dialoog Lezen en Luisteren")').waitFor({ state: 'visible' });

        await setLanguageViaModal(page, 'tr');
        const headerBtn = await page.locator('header button[title="Bölüm Değiştir"]').innerText();
        assert.ok(headerBtn.includes('Ünite 9'), `Expected active chapter 9 preserved in TR, got: ${headerBtn}`);
        await page.locator('main button:has-text("Diyaloğu Dinle")').waitFor({ state: 'visible' });
      });
    }
  },
  {
    id: 'T3-03',
    tier: 'Tier 3',
    feature: 'F-07×F-10',
    title: 'HomeView 42 topic cards count parity with QuizModule deck',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T3-03' }, async ({ page }) => {
        await waitForAppReady(page);
        await openHomeTab(page, 'questions');

        const cards = page.locator('main div.grid > div.rounded-2xl').filter({
          has: page.locator('button:has-text("Practice Topic"), button:has-text("Start Vocab Quiz")')
        });
        const cardCount = await cards.count();
        assert.equal(cardCount, CONFIG.cardinalities.homeViewTopics, `Expected ${CONFIG.cardinalities.homeViewTopics} HomeView topic cards, got ${cardCount}`);

        const mismatches = [];
        for (let i = 0; i < cardCount; i++) {
          const card = cards.nth(i);
          const cardText = await card.innerText();
          const titleLine = cardText.split('\n').find(Boolean) || `Card #${i + 1}`;
          const m = cardText.match(/\/\s*(\d+)/);
          const cardTotal = m ? Number(m[1]) : 0;

          await card.locator('button').last().click();
          await waitForQuizModal(page);
          const prog = await getQuizProgress(page);
          const modalTotal = prog ? prog.total : 0;
          if (modalTotal !== cardTotal || modalTotal < CONFIG.cardinalities.minQuestionsPerSubTag) {
            mismatches.push(`${titleLine}: card=${cardTotal}, modal=${modalTotal}`);
          }
          await closeQuizModal(page);
        }
        assert.equal(mismatches.length, 0, `HomeView topic parity/min-5 mismatches (${mismatches.length}): ${mismatches.slice(0, 8).join('; ')}`);
      });
    }
  },
  {
    id: 'T3-04',
    tier: 'Tier 3',
    feature: 'F-05×F-07',
    title: 'Grammar 14 topics -> Practice Topic deck & tag parity',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T3-04' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'grammar');
        const failures = [];
        for (let i = 0; i < CONFIG.cardinalities.grammarTopics; i++) {
          await page.locator('main button:has-text("Practice Topic")').first().click();
          await waitForQuizModal(page);
          const prog = await getQuizProgress(page);
          const tagCount = await page.locator('[data-quiz-module="true"] .quiz-question-header button').filter({ hasText: /^#/ }).count();
          if (!prog || prog.total < CONFIG.cardinalities.minQuestionsPerSubTag || tagCount === 0) {
            failures.push(`Topic ${i + 1}: total=${prog?.total || 0}, tags=${tagCount}`);
          }
          await closeQuizModal(page);
          if (i < CONFIG.cardinalities.grammarTopics - 1) {
            await page.locator('main button[title="Next topic"]').click();
          }
        }
        assert.equal(failures.length, 0, `Grammar quiz parity failures: ${failures.join('; ')}`);
      });
    }
  },
  {
    id: 'T3-05',
    tier: 'Tier 3',
    feature: 'F-06×F-09',
    title: 'Irregular Verbs star pinning & quiz completion -> Dashboard XP',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T3-05' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'verbs');
        const pinBtns = page.locator('main button[title="Pin to top"]');
        await pinBtns.nth(0).click();
        await pinBtns.nth(1).click();

        await page.locator('main button:has-text("Practice")').first().click();
        await waitForQuizModal(page);
        const mc = await findQuizQuestion(page, q => q.format === 'multiple_choice' || q.format === 'fill_in', 20);
        assert.ok(mc);
        const modal = page.locator('[data-quiz-module="true"]');
        if (mc.format === 'multiple_choice') {
          await modal.locator('button:has(span:text-is("A"))').first().click();
        } else {
          await modal.locator('input[type="text"]').last().fill('sprak');
          await modal.locator('button').filter({ hasText: /^\s*Check(?:\s*\(\d+\/\d+\))?\s*$/ }).click();
        }
        await modal.locator('h4').filter({ hasText: /Correct!|Incorrect/ }).waitFor({ state: 'visible' });
        await closeQuizModal(page);

        await goHome(page);
        await expandProgressAccordion(page);
        const dashText = await page.locator('main').innerText();
        assert.ok(/Starred Irregular Verbs\s+2/.test(dashText) || /Starred Verbs:\s+2/.test(dashText), 'Expected 2 starred irregular verbs on Dashboard');
        const stats = await readDashboardStats(page);
        assert.ok(stats.wordsXP > 0, 'Expected wordsXP > 0 from starred verbs');
      });
    }
  },
  {
    id: 'T3-06',
    tier: 'Tier 3',
    feature: 'F-02×F-07',
    title: 'On-Class Summary (On-Class-1..18) Practice -> summary_chX parity',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T3-06' }, async ({ page }) => {
        await waitForAppReady(page);
        const failures = [];
        for (let ch = 1; ch <= CONFIG.cardinalities.chapters; ch++) {
          await openChapter(page, ch);
          await openSection(page, `On-Class-${ch}`);
          await page.locator('main button:has-text("Practice")').first().click();
          await waitForQuizModal(page);
          const prog = await getQuizProgress(page);
          const text = await page.locator('[data-quiz-module="true"]').innerText();
          if (!prog || prog.total < CONFIG.cardinalities.minQuestionsPerSubTag || !text.includes(`#summary_ch${ch}`)) {
            failures.push(`On-Class-${ch}: total=${prog?.total || 0}`);
          }
          await closeQuizModal(page);
        }
        assert.equal(failures.length, 0, `On-Class summary quiz parity failures: ${failures.join('; ')}`);
      });
    }
  },
  {
    id: 'T3-07',
    tier: 'Tier 3',
    feature: 'F-02×F-09',
    title: 'ExerciseEngine verify + section complete -> Dashboard Sections XP',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T3-07' }, async ({ page }) => {
        await waitForAppReady(page);
        await openChapter(page, 1);
        await openSection(page, '1.1');
        await toggleSectionComplete(page);

        await openSection(page, '1.3');
        await page.locator('main button:has-text("Verify Answers")').click();
        await toggleSectionComplete(page);

        await openHomeTab(page, 'chapters');
        await expandProgressAccordion(page);
        const stats = await readDashboardStats(page);
        assert.ok(stats.sectionsXP > 0, 'Expected sectionsXP > 0 after completing 1.1 and 1.3');
        const ch1Card = page.locator('main div.rounded-2xl').filter({ hasText: 'Welkom' }).first();
        assert.ok((await ch1Card.innerText()).includes('2 /'), 'Expected Ch1 completed count >= 2');
      });
    }
  },
  {
    id: 'T3-08',
    tier: 'Tier 3',
    feature: 'F-02×F-03×F-09',
    title: 'VocabularySection Known marking -> Flashcards & Dashboard Vocab XP',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T3-08' }, async ({ page }) => {
        await waitForAppReady(page);
        await openChapter(page, 1);
        await openSection(page, '1.2');
        const cards = page.locator('main .grid div.cursor-pointer');
        for (let i = 0; i < 3; i++) {
          await cards.nth(i).click();
          const knowBtn = page.locator('body > div.fixed.z-50 button:has-text("I know")');
          await knowBtn.waitFor({ state: 'visible' });
          await knowBtn.click();
        }

        await openHomeTab(page, 'vocabulary');
        const ch1Text = await page.locator('main div.rounded-2xl').filter({ hasText: 'Welkom' }).first().innerText();
        assert.ok(ch1Text.includes('3'), `Expected 3 mastered words on Ch1 vocab card, got: ${ch1Text}`);

        await openNavTab(page, 'flashcards');
        await page.locator('main button:has-text("My Word Pool")').click();
        const front = await page.locator('main .flashcard-front').innerText();
        assert.ok(!front.includes('Geen woorden'), 'Expected marked words in Flashcards My Word Pool');
      });
    }
  },
  {
    id: 'T3-09',
    tier: 'Tier 3',
    feature: 'F-02×F-03',
    title: 'Dialogue (1.1) & Reading (Reading-1) Unknown marking -> Flashcards',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T3-09' }, async ({ page }) => {
        await waitForAppReady(page);
        await openChapter(page, 1);
        await openSection(page, '1.1');
        await page.locator('main span[style*="dotted"]').first().click();
        const dlgPopup = page.locator('body > div.fixed.z-50').first();
        await dlgPopup.locator('button:has(i.fa-xmark)').first().click();
        await page.mouse.click(5, 5);

        await openSection(page, 'Reading-1');
        await page.locator('main span[style*="dotted"]').first().click();
        const readPopup = page.locator('body > div.fixed.z-50').first();
        await readPopup.locator('button:has(i.fa-xmark)').first().click();
        await page.mouse.click(5, 5);

        await openNavTab(page, 'flashcards');
        await page.locator('main button:has-text("Chapter Words")').click();
        await page.locator('main button:has-text("Dialogue (Unknowns)")').click();
        assert.ok(!(await page.locator('main .flashcard-front').innerText()).includes('Geen woorden'), 'Expected dialogue unknown in Flashcards');
        await page.locator('main button:has-text("Reading (Unknowns)")').click();
        assert.ok(!(await page.locator('main .flashcard-front').innerText()).includes('Geen woorden'), 'Expected reading unknown in Flashcards');
      });
    }
  },
  {
    id: 'T3-10',
    tier: 'Tier 3',
    feature: 'F-04×F-03×F-09',
    title: 'Global Dictionary Search Known -> Flashcards Pool & Vocab XP',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T3-10' }, async ({ page }) => {
        await waitForAppReady(page);
        for (const word of ['koffie', 'thee']) {
          await searchDesktop(page, word);
          const dropdown = page.locator('header div.shadow-2xl').filter({ hasText: 'Just mark the word' });
          await dropdown.waitFor({ state: 'visible' });
          await dropdown.locator('button:has(i.fa-check)').first().click();
          const customModal = page.locator('div.fixed:has-text("Add Word")');
          if (await customModal.isVisible().catch(() => false)) {
            await customModal.locator('input[placeholder*="Turkish"]').fill(`${word} tr`);
            await customModal.locator('input[placeholder*="English"]').fill(`${word} en`);
            await customModal.locator('button[type="submit"]').click();
            await customModal.waitFor({ state: 'hidden' });
          }
        }
        await page.locator('main').click({ position: { x: 10, y: 10 } });

        await expandProgressAccordion(page);
        const stats = await readDashboardStats(page);
        assert.ok(stats.wordsXP > 0, `Expected wordsXP > 0 after marking >= 2 context words Known, got ${stats.wordsXP}`);

        await openNavTab(page, 'flashcards');
        await page.locator('main button:has-text("My Word Pool")').click();
        const frontText = (await page.locator('main .flashcard-front').innerText()).toLowerCase();
        assert.ok(
          (frontText.includes('koffie') || frontText.includes('thee')) && frontText.includes('known'),
          `Expected koffie/thee + Known badge in My Word Pool, got: ${frontText}`
        );
      });
    }
  },
  {
    id: 'T3-11',
    tier: 'Tier 3',
    feature: 'F-07×F-09',
    title: 'Matching (5x weight) vs Multiple Choice (1x weight) XP delta',
    run: async ({ browser, baseUrl }) => {
      // Probe 1 matching question in a scoped slice (#summary_ch1) and map each visible stem -> answer
      let matchProbe = null;
      await runWithContext(browser, baseUrl, { testId: 'T3-11-probe' }, async ({ page }) => {
        await waitForAppReady(page);
        await openHomeTab(page, 'questions');
        await page.locator('main div.rounded-2xl').filter({ hasText: 'Matching & Pairs' }).first().locator('button:has-text("Practice Topic")').click();
        await waitForQuizModal(page);
        const modal = page.locator('[data-quiz-module="true"]');

        let usedTag = 'summary_ch1';
        await filterQuizByTag(page, usedTag);
        if (!(await getQuizProgress(page))) {
          usedTag = null;
          await clearQuizFiltersIfAny(page);
        }

        const mInfo = await inspectQuizQuestion(page);
        assert.equal(mInfo.format, 'matching', `Expected matching question in T3-11-probe, got ${mInfo.format}`);
        await modal.locator('button:has-text("Don\'t know")').click();
        await modal.locator('h4:has-text("Incorrect")').waitFor({ state: 'visible' });

        const stemAnswers = await modal.evaluate((root) => {
          const rows = Array.from(root.querySelectorAll('div.space-y-2 > div'));
          return rows.map(row => {
            const body = row.querySelector('div.flex-1');
            const badge = row.querySelector('span.bg-emerald-950.border-emerald-500');
            const clone = body ? body.cloneNode(true) : null;
            if (clone) {
              clone.querySelectorAll('button').forEach(b => b.replaceWith('___'));
              clone.querySelectorAll('span.bg-emerald-950').forEach(s => s.remove());
            }
            const stem = (clone ? clone.textContent : row.innerText).replace(/\s+/g, ' ').trim();
            const answer = (badge?.innerText || '').trim();
            return { stem, answer };
          }).filter(x => x.answer);
        });
        matchProbe = { fingerprint: mInfo.matchingFingerprint, usedTag, stemAnswers };
      });
      assert.ok(matchProbe && matchProbe.stemAnswers.length >= 2 && matchProbe.fingerprint, 'Failed to probe matching fingerprint & stem->answer map');

      // Probe 1 MC question in a small slice (#summary_ch1 + diff)
      let mcProbe = null;
      await runWithContext(browser, baseUrl, { testId: 'T3-11-mcprobe' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'fullQuiz');
        await filterQuizByTag(page, 'summary_ch1');
        const modal = page.locator('[data-quiz-module="true"]');
        let chosenDiff = null;
        let mc = null;
        for (const lvl of [2, 3, 1, 4]) {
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
        assert.ok(mc && chosenDiff !== null, 'Failed to probe MC question in summary_ch1 slice');
        await modal.locator('button:has-text("Don\'t know")').click();
        const correct = await getFeedbackCorrectAnswer(modal);
        assert.ok(correct.length > 0, 'Expected non-empty feedback answer for MC probe');
        mcProbe = { qText: mc.questionText, optKey: [...mc.options].sort().join('|'), correct, chosenDiff };
      });

      // Context A: 1 clean MC correct
      let mcXP = 0;
      await runWithContext(browser, baseUrl, { testId: 'T3-11-A' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'fullQuiz');
        await filterQuizByTag(page, 'summary_ch1');
        await selectQuizDifficulty(page, mcProbe.chosenDiff);
        const progA = await getQuizProgress(page);
        const found = await findQuizQuestion(
          page,
          q => q.format === 'multiple_choice' && q.questionText === mcProbe.qText && [...q.options].sort().join('|') === mcProbe.optKey,
          Math.max(0, (progA?.total || 60) - 1)
        );
        assert.ok(found, 'Could not locate probed MC question in Context A');
        const modal = page.locator('[data-quiz-module="true"]');
        await clickExactMcOption(modal, mcProbe.correct);
        await modal.locator('h4:has-text("Correct!")').waitFor({ state: 'visible' });
        await closeQuizModal(page);
        await expandProgressAccordion(page);
        mcXP = (await readDashboardStats(page)).questionsXP;
      });

      // Context B: 1 clean Matching correct (matching stems regardless of QuizModule shuffle order)
      let matchXP = 0;
      await runWithContext(browser, baseUrl, { testId: 'T3-11-B' }, async ({ page }) => {
        await waitForAppReady(page);
        await openHomeTab(page, 'questions');
        await page.locator('main div.rounded-2xl').filter({ hasText: 'Matching & Pairs' }).first().locator('button:has-text("Practice Topic")').click();
        await waitForQuizModal(page);
        if (matchProbe.usedTag) {
          await filterQuizByTag(page, matchProbe.usedTag);
        }
        const progB = await getQuizProgress(page);
        const found = await findQuizQuestion(
          page,
          q => q.format === 'matching' && q.matchingFingerprint === matchProbe.fingerprint,
          Math.max(0, (progB?.total || 80) - 1)
        );
        assert.ok(found, 'Could not locate probed Matching question by fingerprint in Context B');
        const modal = page.locator('[data-quiz-module="true"]');

        const renderedStems = await modal.evaluate((root) => {
          return Array.from(root.querySelectorAll('div.space-y-2 > div')).map(row => {
            const body = row.querySelector('div.flex-1');
            const clone = body ? body.cloneNode(true) : null;
            if (clone) {
              clone.querySelectorAll('button').forEach(b => b.replaceWith('___'));
              clone.querySelectorAll('span.bg-emerald-950').forEach(s => s.remove());
            }
            return (clone ? clone.textContent : row.innerText).replace(/\s+/g, ' ').trim();
          });
        });

        const remainingPairs = [...matchProbe.stemAnswers];
        const rows = modal.locator('div.space-y-2 > div');
        for (let r = 0; r < renderedStems.length; r++) {
          const stem = renderedStems[r];
          const pairIdx = remainingPairs.findIndex(p => p.stem === stem);
          assert.ok(pairIdx >= 0, `Could not map visible matching stem "${stem}" to probed answers`);
          const ans = remainingPairs.splice(pairIdx, 1)[0].answer;
          // Click row's blank slot first so placement targets this exact shuffled row
          await rows.nth(r).locator('button').first().click();
          const escaped = ans.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const chip = modal.locator('div.sticky button[data-used="false"]').filter({ hasText: new RegExp(`^${escaped}$`) }).first();
          await chip.click();
        }
        await modal.locator('button').filter({ hasText: /^\s*Check(?:\s*\(\d+\/\d+\))?\s*$/ }).click();
        await modal.locator('h4:has-text("Correct!")').waitFor({ state: 'visible' });
        await closeQuizModal(page);
        await expandProgressAccordion(page);
        matchXP = (await readDashboardStats(page)).questionsXP;
      });

      assert.ok(matchXP > mcXP && matchXP >= mcXP * 3, `Expected Matching 5x XP (${matchXP}) > MC XP (${mcXP}) and >= 3x`);
    }
  },
  {
    id: 'T3-12',
    tier: 'Tier 3',
    feature: 'F-01×F-07×F-08×F-10',
    title: 'Pairwise matrix: Mobile 390x844 + TR + image_multiple_choice + Luisteren',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T3-12', viewport: CONFIG.viewports.mobile }, async ({ page }) => {
        await waitForAppReady(page);
        await setLanguageViaModal(page, 'tr');
        await openNavTab(page, 'fullQuiz');
        const imgQ = await findQuizQuestionAcrossTags(
          page,
          q => q.format === 'image_multiple_choice',
          ['summary_ch1', 'summary_ch2', 'summary_ch3', 'grammar_tenses']
        );
        assert.ok(imgQ, 'M1/M3 Contract Gap: No image_multiple_choice question found on mobile TR');
        await assertQuizVisualRendered(page);
        await assertNoHorizontalOverflow(page, 'Mobile TR image quiz');
      });
    }
  },
  {
    id: 'T3-13',
    tier: 'Tier 3',
    feature: 'F-02×F-09',
    title: '<5% to >=5% progress threshold flips Dashboard Guide/Progress accordions',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T3-13-fresh' }, async ({ page }) => {
        await waitForAppReady(page);
        const stats = await readDashboardStats(page);
        assert.ok(stats.overallProgress < 5, `Expected fresh progress < 5%, got ${stats.overallProgress}%`);
        const body = await page.locator('main').innerText();
        assert.ok(body.includes('1. Interactive Dialogues'), 'Expected App Guide auto-expanded at < 5%');
      });

      const completed = {};
      for (let ch = 1; ch <= 8; ch++) {
        completed[`${ch}.1`] = true;
        completed[`${ch}.2`] = true;
        completed[`Reading-${ch}`] = true;
        completed[`On-Class-${ch}`] = true;
      }
      await runWithContext(browser, baseUrl, {
        testId: 'T3-13',
        seedStorage: { completedSections: completed }
      }, async ({ page }) => {
        await waitForAppReady(page);
        const stats = await readDashboardStats(page);
        assert.ok(stats.overallProgress >= 5, `Expected seeded progress >= 5%, got ${stats.overallProgress}%`);
        const body = await page.locator('main').innerText();
        assert.ok(!body.includes('1. Interactive Dialogues'), 'Expected App Guide auto-collapsed at >= 5%');
      });
    }
  },
  {
    id: 'T3-14',
    tier: 'Tier 3',
    feature: 'F-07×F-10',
    title: 'QuizModule end-of-quiz wrongTagsCloud pill re-filters deck',
    run: async ({ browser, baseUrl }) => {
      await runWithContext(browser, baseUrl, { testId: 'T3-14' }, async ({ page }) => {
        await waitForAppReady(page);
        await openNavTab(page, 'fullQuiz');
        const modal = page.locator('[data-quiz-module="true"]');
        // Filter by Difficulty 5/5 + summary_ch1 for a tiny deck we can finish quickly
        await filterQuizByTag(page, 'summary_ch1');
        await selectQuizDifficulty(page, 5);

        let prog = await getQuizProgress(page);
        if (!prog) {
          // Empty deck unmounts header/Diff: button -> Clear Filters and re-filter summary_ch1 before fallback 3/5
          await modal.locator('button:has-text("Clear Filters")').click();
          await filterQuizByTag(page, 'summary_ch1');
          await selectQuizDifficulty(page, 3);
          prog = await getQuizProgress(page);
        }
        assert.ok(prog && prog.total > 0, 'Expected non-empty summary_ch1 slice for T3-14');

        // Mark first question wrong via Don't know, skip remaining
        await modal.locator('button:has-text("Don\'t know")').click();
        await modal.locator('button').filter({ hasText: /Next Question|Finish/ }).click();
        for (let i = 0; i <= prog.total + 2; i++) {
          const finished = await modal.locator('h2:has-text("Quiz Completed!")').isVisible().catch(() => false);
          if (finished) break;
          await skipQuizQuestion(page);
          await page.waitForTimeout(15);
        }
        await modal.locator('h2:has-text("Quiz Completed!")').waitFor({ state: 'visible' });
        const wrongTagBtn = modal.locator('button:has-text("#")').first();
        await wrongTagBtn.waitFor({ state: 'visible' });
        const clickedTag = (await wrongTagBtn.locator('span').first().innerText()).trim();
        await wrongTagBtn.click();

        const restartedText = await modal.innerText();
        assert.ok(restartedText.includes(clickedTag), `Expected restarted quiz filtered to ${clickedTag}`);
      });
    }
  }
];

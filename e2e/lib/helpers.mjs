import assert from 'node:assert/strict';
import { CONFIG } from '../config.mjs';
import { assertAssetHttpOk } from './opaque-assert.mjs';

export async function waitForAppReady(page) {
  await page.waitForSelector('header', { state: 'visible', timeout: CONFIG.timeouts.bootMs });
  await page.waitForFunction(
    () => !document.body.innerText.includes('Yükleniyor / Loading...'),
    null,
    { timeout: CONFIG.timeouts.bootMs }
  );
}

export async function openAuthModal(page) {
  const btn = page.locator('header button[title="Account & Sync"], header button[title="Hesap ve Senkronizasyon"]');
  await btn.waitFor({ state: 'visible' });
  await btn.click();
  await page.locator('button:text-is("TR")').waitFor({ state: 'visible' });
}

export async function closeAuthModal(page, { viaBackdrop = false } = {}) {
  if (viaBackdrop) {
    await page.mouse.click(5, 5);
  } else {
    const closeBtn = page.locator('div.fixed button[title="Close"], div.fixed button[title="Kapat"]').first();
    await closeBtn.click();
  }
  await page.locator('button:text-is("TR")').waitFor({ state: 'hidden' });
}

export async function setLanguageViaModal(page, targetLang, { closeViaBackdrop = false } = {}) {
  await openAuthModal(page);
  const label = targetLang.toUpperCase();
  await page.locator(`button:text-is("${label}")`).click();
  await closeAuthModal(page, { viaBackdrop: closeViaBackdrop });
}

export async function setSpeechSpeedViaModal(page, rate) {
  await openAuthModal(page);
  const slider = page.locator('input.analog-speed-slider').last();
  await slider.waitFor({ state: 'visible' });
  await slider.fill(String(rate));
  await slider.dispatchEvent('change');
  await closeAuthModal(page);
}

export async function goHome(page) {
  const dashHeading = page.locator('main h2:has-text("Mijn Dashboard")');
  if (await dashHeading.isVisible().catch(() => false)) {
    return;
  }
  const logo = page.locator('header div.cursor-pointer.group').first();
  await logo.click();
  await dashHeading.waitFor({ state: 'visible' });
}

export async function openChapter(page, chapterNum) {
  const trigger = page.locator('header button[title="Change Chapter"], header button[title="Bölüm Değiştir"]');
  await trigger.click();
  const dropdown = trigger.locator('..').locator('div.absolute');
  await dropdown.waitFor({ state: 'visible' });
  const item = dropdown.locator('button').filter({
    has: page.locator('span.font-bold', { hasText: new RegExp(`^(?:Chapter|Ünite)\\s+${chapterNum}$`) })
  }).first();
  await item.click();
  await dropdown.waitFor({ state: 'hidden' });
}

export async function isMobileSectionBarVisible(page) {
  const mobileBarBtn = page.locator('header ~ div button').filter({ hasText: /\d+\s*\/\s*\d+/ }).first();
  return mobileBarBtn.isVisible().catch(() => false);
}

export async function openSection(page, sectionId) {
  const isDialogue = sectionId.endsWith('.1');
  const isVocab = sectionId.endsWith('.2');
  const isReading = sectionId.startsWith('Reading-');
  const isSummary = sectionId.startsWith('On-Class-');

  const mobileBarVisible = await isMobileSectionBarVisible(page);
  if (mobileBarVisible) {
    const mobileToggle = page.locator('header ~ div button').filter({ hasText: /\d+\s*\/\s*\d+/ }).first();
    await mobileToggle.click();
    const dropdown = page.locator('header ~ div div.absolute.z-50').first();
    await dropdown.waitFor({ state: 'visible' });

    let targetBtn;
    if (isDialogue) {
      targetBtn = dropdown.locator('button').filter({ hasText: /Dialogue|Diyalog/ }).first();
    } else if (isVocab) {
      targetBtn = dropdown.locator('button').filter({ hasText: /Vocabulary/ }).first();
    } else if (isReading) {
      targetBtn = dropdown.locator('button').filter({ hasText: /Reading Comprehension|Okuma & Anlama/ }).first();
    } else if (isSummary) {
      targetBtn = dropdown.locator('button').filter({ hasText: /Summary|Özet/ }).first();
    } else {
      targetBtn = dropdown.locator('button').filter({ hasText: new RegExp(`\\b${sectionId.replace('.', '\\.')}\\b`) }).first();
    }
    await targetBtn.click();
    await dropdown.waitFor({ state: 'hidden' });
    return;
  }

  const desktopBar = page.locator('header + div');
  let pillBtn;
  if (isDialogue) {
    pillBtn = desktopBar.locator('button').filter({ hasText: /^(?:Dialogue|Diyalog)$/ }).first();
  } else if (isVocab) {
    pillBtn = desktopBar.locator('button').filter({ hasText: /^Vocabulary/ }).first();
  } else if (isReading) {
    pillBtn = desktopBar.locator('button').filter({ hasText: /^(?:Reading|Okuma)/ }).first();
  } else if (isSummary) {
    pillBtn = desktopBar.locator('button').filter({ hasText: /^(?:Summary|Özet)/ }).first();
  } else {
    pillBtn = desktopBar.locator('button').filter({ hasText: new RegExp(`^${sectionId.replace('.', '\\.')}$`) }).first();
  }
  await pillBtn.click();
}

export async function openNavTab(page, tab) {
  const alreadyVisibleChecks = {
    flashcards: () => page.locator('main h2:has-text("Vocabulaire Flashcards")').isVisible().catch(() => false),
    grammar: () => page.locator('main input[placeholder*="Search grammar"], main input[placeholder*="Gramer konularında"], main button[title="Next topic"], main button[title="Previous topic"]').first().isVisible().catch(() => false),
    verbs: () => page.locator('main h2').filter({ hasText: /Irregular Verbs|Onregelmatige Werkwoorden/ }).isVisible().catch(() => false)
  };
  if (alreadyVisibleChecks[tab] && (await alreadyVisibleChecks[tab]())) {
    return;
  }

  const titleSelectors = {
    fullQuiz: 'header button[title="Full Quiz Mode"], header button[title="Genel Sınav & Full Quiz"]',
    flashcards: 'header button[title="Flashcards"]',
    grammar: 'header button[title="Grammar Reference"], header button[title="Gramer Referansı"]',
    verbs: 'header button[title="Irregular Verbs"], header button[title="Düzensiz Fiiller"]'
  };
  const sel = titleSelectors[tab];
  assert.ok(sel, `Unknown nav tab: ${tab}`);
  await page.locator(sel).click();
  if (tab === 'fullQuiz') {
    await page.locator('[data-quiz-module="true"]').waitFor({ state: 'visible' });
  } else if (tab === 'flashcards') {
    await page.locator('main h2:has-text("Vocabulaire Flashcards")').waitFor({ state: 'visible' });
  } else if (tab === 'grammar') {
    await page.locator('main button[title="Next topic"], main button[title="Sonraki konu"], main button[title*="Previous topic"], main button[title*="İlk konu"]').first().waitFor({ state: 'visible' });
  } else if (tab === 'verbs') {
    await page.locator('main h2').filter({ hasText: /Irregular Verbs|Onregelmatige Werkwoorden/ }).waitFor({ state: 'visible' });
  }
}

export async function openHomeTab(page, tab) {
  await goHome(page);
  const tabBar = page.locator('main div.border-b.border-slate-800').filter({
    has: page.locator('button', { hasText: /Overview|Genel Bakış/ })
  }).first();
  const patterns = {
    overview: /Overview|Genel Bakış/,
    chapters: /Chapters|Bölümler/,
    vocabulary: /Vocabulary|Kelimeler/,
    questions: /Questions|Sorular/
  };
  const btn = tabBar.locator('button').filter({ hasText: patterns[tab] }).first();
  await btn.click();
}

export async function expandProgressAccordion(page) {
  const viewDetails = page.locator('main').locator('text=/View Details|Detayları Gör/').first();
  if (await viewDetails.isVisible().catch(() => false)) {
    await viewDetails.click();
    await page.locator('main').locator('text=/Section Score:|Bölüm Puanı:/').waitFor({ state: 'visible' });
  }
}

export async function searchDesktop(page, query) {
  const input = page.locator('header input[placeholder*="Search dictionary"], header input[placeholder*="Sözlükte ara"]');
  const wrapper = input.locator('../..');
  const isExpanded = await wrapper.evaluate((el) => {
    const rect = el.getBoundingClientRect();
    const cs = window.getComputedStyle(el);
    return rect.width >= 150 && parseFloat(cs.opacity || '0') >= 0.99;
  }).catch(() => false);

  if (!isExpanded) {
    const searchBtn = page.locator('header button[title="Search Dictionary"], header button[title="Sözlükte Ara"]');
    await searchBtn.click();
    await page.waitForFunction(
      () => {
        const inp = document.querySelector('header input[placeholder*="Search dictionary"], header input[placeholder*="Sözlükte ara"]');
        const wrap = inp?.parentElement?.parentElement;
        if (!wrap) return false;
        const rect = wrap.getBoundingClientRect();
        const cs = window.getComputedStyle(wrap);
        return rect.width >= 150 && cs.opacity === '1';
      }
    );
  }
  await input.fill(query);
  await input.press('Enter');
}

export async function searchMobile(page, query) {
  const searchBtn = page.locator('header button[title="Search Dictionary"], header button[title="Sözlükte Ara"]');
  await searchBtn.click();
  const input = page.locator('input[placeholder*="Type a word"], input[placeholder*="Kelime yaz"]');
  await input.waitFor({ state: 'visible' });
  await input.fill(query);
  await input.press('Enter');
}

export async function waitForQuizModal(page) {
  const modal = page.locator('[data-quiz-module="true"]');
  await modal.waitFor({ state: 'visible' });
  return modal;
}

export async function closeQuizModal(page) {
  const modal = page.locator('[data-quiz-module="true"]');
  if (await modal.isVisible().catch(() => false)) {
    const closeBtn = modal.locator('button[title="Close"], button[title="Kapat"], button:has-text("Close and Return"), button:has-text("Kapat ve Dön"), button:has-text("Close"), button:has-text("Kapat")').first();
    await closeBtn.click();
    await modal.waitFor({ state: 'hidden' });
  }
}

export async function getQuizProgress(page) {
  const modal = page.locator('[data-quiz-module="true"]');
  const text = await modal.innerText();
  const m = text.match(/(?:Question|Soru)\s+(\d+)\s*\/\s*(\d+)/i);
  if (!m) return null;
  return { current: Number(m[1]), total: Number(m[2]) };
}

async function snapshotQuizState(page) {
  return page.evaluate(() => {
    const root = document.querySelector('[data-quiz-module="true"]');
    if (!root) return { total: null, sig: '' };
    const text = root.innerText || '';
    const m = text.match(/(?:Question|Soru)\s+(\d+)\s*\/\s*(\d+)/i);
    const total = m ? Number(m[2]) : null;
    const qHeader = root.querySelector('.quiz-question-header');
    const contentArea = qHeader?.parentElement || root;
    const sig = `${total ?? 'none'}::${(qHeader?.innerText || '').trim()}::${(contentArea.innerText || '').slice(0, 300)}`;
    return { total, sig };
  });
}

export async function filterQuizByTag(page, tag) {
  const modal = page.locator('[data-quiz-module="true"]');
  const cleanTag = String(tag).replace(/^#/, '').trim();
  assert.ok(cleanTag.length > 0, 'filterQuizByTag requires a non-empty tag');
  const before = await snapshotQuizState(page);
  const input = modal.locator('input[placeholder="tag..."], input[placeholder="etiket..."]');
  await input.fill(cleanTag);
  const submitBtn = input.locator('xpath=ancestor::form[1]//button[@type="submit"]');
  if (await submitBtn.isVisible().catch(() => false)) {
    await submitBtn.click();
  } else {
    await input.press('Enter');
  }

  // Phase 1: Wait until active filter chip (or empty state) is committed in .quiz-modal-header
  await page.waitForFunction(
    (expectedTag) => {
      const root = document.querySelector('[data-quiz-module="true"]');
      if (!root) return false;
      const text = root.innerText || '';
      if (text.includes('No Questions Found') || text.includes('Soru Bulunamadı')) {
        return true;
      }
      const header = root.querySelector('.quiz-modal-header');
      if (!header) return false;
      const tagInput = header.querySelector('input[placeholder="tag..."], input[placeholder="etiket..."]');
      if (tagInput && tagInput.value !== '') return false;
      const target = expectedTag.toLowerCase();
      const removeBtns = Array.from(header.querySelectorAll('button[title]'));
      const hasChipBtn = removeBtns.some(btn => (btn.getAttribute('title') || '').toLowerCase().includes(`"${target}"`));
      const hasChipSpan = Array.from(header.querySelectorAll('span')).some(
        sp => (sp.textContent || '').trim().toLowerCase() === `#${target}` && sp.parentElement?.querySelector('button[title]')
      );
      return hasChipBtn || hasChipSpan;
    },
    cleanTag
  );

  // Phase 2: Wait until React's useEffect deck rebuild also commits (total changes or deck resets/reshuffles)
  await page.waitForFunction(
    ({ expectedTag, prevTotal, prevSig }) => {
      const root = document.querySelector('[data-quiz-module="true"]');
      if (!root) return false;
      const text = root.innerText || '';
      if (text.includes('No Questions Found') || text.includes('Soru Bulunamadı')) {
        return true;
      }
      const m = text.match(/(?:Question|Soru)\s+(\d+)\s*\/\s*(\d+)/i);
      if (!m) return false;
      const cur = Number(m[1]);
      const tot = Number(m[2]);
      if (prevTotal !== null && tot !== prevTotal) {
        return cur === 1;
      }
      const qHeader = root.querySelector('.quiz-question-header');
      const contentArea = qHeader?.parentElement || root;
      const curSig = `${tot}::${(qHeader?.innerText || '').trim()}::${(contentArea.innerText || '').slice(0, 300)}`;
      const qTags = Array.from(root.querySelectorAll('.quiz-question-header button'))
        .map(b => (b.innerText || '').trim().toLowerCase());
      return cur === 1 && curSig !== prevSig && qTags.includes(`#${expectedTag.toLowerCase()}`);
    },
    { expectedTag: cleanTag, prevTotal: before.total, prevSig: before.sig },
    { timeout: 2500 }
  ).catch(() => {});
}

export async function skipQuizQuestion(page) {
  const modal = page.locator('[data-quiz-module="true"]');
  const prev = await getQuizProgress(page);
  const skipBtn = modal.locator('button').filter({ hasText: /^(?:Skip|Soruyu Geç)/ }).first();
  await skipBtn.click();
  if (prev) {
    await page.waitForFunction(
      (prevCur) => {
        const root = document.querySelector('[data-quiz-module="true"]');
        if (!root) return false;
        const text = root.innerText || '';
        if (text.includes('Quiz Completed!') || text.includes('Test Tamamlandı!') || text.includes('No Questions Found') || text.includes('Soru Bulunamadı')) {
          return true;
        }
        const m = text.match(/(?:Question|Soru)\s+(\d+)\s*\/\s*(\d+)/i);
        return Boolean(m && Number(m[1]) !== prevCur);
      },
      prev.current
    ).catch(() => {});
  }
}

export async function inspectQuizQuestion(page) {
  const modal = page.locator('[data-quiz-module="true"]');
  return modal.evaluate((root) => {
    const text = root.innerText;
    const isEmpty = text.includes('No Questions Found') || text.includes('Soru Bulunamadı');
    const isFinished = text.includes('Quiz Completed!') || text.includes('Test Tamamlandı!');
    if (isEmpty || isFinished) {
      return { format: isFinished ? 'finished' : 'empty', isEmpty, isFinished };
    }

    const qHeader = root.querySelector('.quiz-question-header');
    const qTitleEl = qHeader?.querySelector('h2');
    const questionText = qTitleEl?.innerText?.trim() || '';

    const tags = Array.from(root.querySelectorAll('.quiz-question-header button'))
      .map(b => b.innerText.trim())
      .filter(t => t.startsWith('#'))
      .map(t => t.slice(1));

    const contentArea = root.querySelector('.quiz-question-header')?.parentElement || root;
    const hasWordPool = text.includes('Word Pool') || text.includes('Kelime Havuzu');

    const imgs = Array.from(contentArea.querySelectorAll('img'));
    const largeSvgs = Array.from(contentArea.querySelectorAll('svg')).filter(svg => {
      const r = svg.getBoundingClientRect();
      return r.width >= 60 || r.height >= 60;
    });
    const hasVisual = imgs.length > 0 || largeSvgs.length > 0;

    // Exclude header tag search input
    const textInputs = Array.from(contentArea.querySelectorAll('input[type="text"], input:not([type])'))
      .filter(inp => !inp.closest('.quiz-modal-header'));

    const mcOptionButtons = Array.from(contentArea.querySelectorAll('button')).filter(btn => {
      const firstSpan = btn.querySelector('span');
      const letter = firstSpan?.innerText?.trim();
      return letter && ['A', 'B', 'C', 'D'].includes(letter);
    });
    const options = mcOptionButtons.map(btn => {
      const spans = btn.querySelectorAll('span');
      return (spans[1]?.innerText || btn.innerText || '').trim();
    });

    const audioBtn = Array.from(contentArea.querySelectorAll('button')).find(btn => {
      if (btn.closest('.quiz-modal-header') || btn.closest('.quiz-question-header')) return false;
      const firstSpan = btn.querySelector('span')?.innerText?.trim();
      if (firstSpan && ['A', 'B', 'C', 'D'].includes(firstSpan)) return false;
      const txt = (btn.innerText || '').trim();
      return !!btn.querySelector('.fa-volume-high') || /^(?:listen|stop|dinle|durdur)$/i.test(txt);
    });

    let matchingFingerprint = null;
    if (hasWordPool) {
      const poolWords = Array.from(contentArea.querySelectorAll('div.sticky button'))
        .map(b => b.innerText.trim())
        .filter(t => t && !/^(Reset|Sıfırla)$/i.test(t))
        .sort();
      const stems = Array.from(contentArea.querySelectorAll('div.space-y-2 > div')).map(row => {
        const body = row.querySelector('div.flex-1');
        if (!body) return row.innerText.replace(/\s+/g, ' ').trim();
        const clone = body.cloneNode(true);
        clone.querySelectorAll('button').forEach(b => b.replaceWith('___'));
        clone.querySelectorAll('span.bg-emerald-950').forEach(s => s.remove());
        return clone.textContent.replace(/\s+/g, ' ').trim();
      }).sort();
      matchingFingerprint = `${poolWords.join('|')}||${stems.join('||')}`;
    }

    let format = 'unknown';
    if (hasWordPool) format = 'matching';
    else if (hasVisual && textInputs.length > 0) format = 'image_fill_in';
    else if (hasVisual && mcOptionButtons.length >= 2) format = 'image_multiple_choice';
    else if (textInputs.length > 0) format = 'fill_in';
    else if (mcOptionButtons.length >= 2) format = 'multiple_choice';

    return {
      format,
      questionText,
      tags,
      options,
      matchingFingerprint,
      hasVisual,
      imgCount: imgs.length,
      svgCount: largeSvgs.length,
      inputCount: textInputs.length,
      optionCount: mcOptionButtons.length,
      hasAudioPrompt: Boolean(audioBtn)
    };
  });
}

export async function findQuizQuestion(page, predicate, maxSkips = 35) {
  for (let i = 0; i <= maxSkips; i++) {
    const info = await inspectQuizQuestion(page);
    if (info.isEmpty || info.isFinished) return null;
    if (predicate(info)) return info;
    if (i < maxSkips) {
      await skipQuizQuestion(page);
    }
  }
  return null;
}

export async function clearQuizFiltersIfAny(page) {
  const modal = page.locator('[data-quiz-module="true"]');
  const emptyClear = modal.locator('button:has-text("Clear Filters"), button:has-text("Filtreleri Temizle")').first();
  if (await emptyClear.isVisible().catch(() => false)) {
    await emptyClear.click();
    await modal.locator('.quiz-question-header, h2:has-text("Quiz Completed!"), h2:has-text("Test Tamamlandı!")').first().waitFor({ state: 'visible' });
    return;
  }
  let clearedAny = false;
  const before = await snapshotQuizState(page);
  const tagClear = modal.locator('button:text-is("Clear"), button:text-is("Temizle")').first();
  if (await tagClear.isVisible().catch(() => false)) {
    clearedAny = true;
    await tagClear.click();
    await tagClear.waitFor({ state: 'hidden' });
  }
  const diffBtn = modal.locator('button:has-text("Diff:"), button:has-text("Zorluk:")').first();
  if (await diffBtn.isVisible().catch(() => false)) {
    const ringClass = await diffBtn.getAttribute('class').catch(() => '');
    if (ringClass && ringClass.includes('ring-2')) {
      clearedAny = true;
      await diffBtn.click();
      const clearDiff = modal.locator('button:has-text("Clear Filter"), button:has-text("Filtreyi Kaldır")').first();
      if (await clearDiff.isVisible().catch(() => false)) {
        await clearDiff.click();
        await page.waitForFunction(() => {
          const root = document.querySelector('[data-quiz-module="true"]');
          if (!root) return false;
          const btn = Array.from(root.querySelectorAll('button')).find(b => /^(?:Diff:|Zorluk:)/.test((b.innerText || '').trim()));
          return !btn || !(btn.className || '').includes('ring-2');
        });
      } else {
        await diffBtn.click();
      }
    }
  }
  if (clearedAny && before.total !== null) {
    await page.waitForFunction(
      (prevTotal) => {
        const root = document.querySelector('[data-quiz-module="true"]');
        if (!root) return false;
        const m = (root.innerText || '').match(/(?:Question|Soru)\s+(\d+)\s*\/\s*(\d+)/i);
        return Boolean(m && Number(m[1]) === 1 && Number(m[2]) !== prevTotal);
      },
      before.total,
      { timeout: 1500 }
    ).catch(() => {});
  }
}

export async function selectQuizDifficulty(page, level) {
  const modal = page.locator('[data-quiz-module="true"]');
  const before = await snapshotQuizState(page);
  const diffBtn = modal.locator('button:has-text("Diff:"), button:has-text("Zorluk:")').first();
  await diffBtn.click();
  await modal.locator(`div.z-50 button:has-text("${level}/5")`).first().click();

  // Phase 1: Wait for dropdown close & ring-2 (or empty state)
  await page.waitForFunction(() => {
    const root = document.querySelector('[data-quiz-module="true"]');
    if (!root) return false;
    const text = root.innerText || '';
    if (text.includes('No Questions Found') || text.includes('Soru Bulunamadı')) return true;
    const menu = root.querySelector('div.z-50');
    const btn = Array.from(root.querySelectorAll('button')).find(b => /^(?:Diff:|Zorluk:)/.test((b.innerText || '').trim()));
    return !menu && Boolean(btn && (btn.className || '').includes('ring-2'));
  });

  // Phase 2: Wait for useEffect deck rebuild (total changes or empty state)
  await page.waitForFunction(
    ({ lvl, prevTotal, prevSig }) => {
      const root = document.querySelector('[data-quiz-module="true"]');
      if (!root) return false;
      const text = root.innerText || '';
      if (text.includes('No Questions Found') || text.includes('Soru Bulunamadı')) return true;
      const m = text.match(/(?:Question|Soru)\s+(\d+)\s*\/\s*(\d+)/i);
      if (!m) return false;
      const cur = Number(m[1]);
      const tot = Number(m[2]);
      if (prevTotal !== null && tot !== prevTotal) {
        return cur === 1;
      }
      const mHeader = root.querySelector('.quiz-modal-header');
      const qHeader = root.querySelector('.quiz-question-header');
      const contentArea = qHeader?.parentElement || root;
      const curSig = `${tot}::${(qHeader?.innerText || '').trim()}::${(contentArea.innerText || '').slice(0, 300)}`;
      return cur === 1 && curSig !== prevSig && (mHeader?.innerText || '').includes(`${lvl}/5`);
    },
    { lvl: level, prevTotal: before.total, prevSig: before.sig },
    { timeout: 2500 }
  ).catch(() => {});
}

export async function findQuizQuestionAcrossTags(
  page,
  predicate,
  candidateTags = ['summary_ch1', 'summary_ch2', 'summary_ch3', 'grammar_tenses', 'irregular_verbs'],
  maxSkipsPerTag = 150
) {
  for (const tag of candidateTags) {
    await clearQuizFiltersIfAny(page);
    await filterQuizByTag(page, tag);
    const prog = await getQuizProgress(page);
    if (prog && prog.total > 0) {
      const limit = Math.min(prog.total - 1, maxSkipsPerTag);
      const found = await findQuizQuestion(page, predicate, limit);
      if (found) return found;
    }
  }
  await clearQuizFiltersIfAny(page);
  return findQuizQuestion(page, predicate, 150);
}

export async function getFeedbackCorrectAnswer(modal) {
  // Scope strictly to the feedback answer row ("Correct answer:" / "Doğru cevap:") so header badges (e.g. Spreken skill pill, Quality Gem) are never matched.
  const badge = modal
    .locator('div:has(> span:text-is("Correct answer:")) > span.text-emerald-300.font-bold, div:has(> span:text-is("Doğru cevap:")) > span.text-emerald-300.font-bold')
    .first();
  await badge.waitFor({ state: 'visible' });
  return (await badge.innerText()).trim();
}

export async function clickExactMcOption(modal, expectedText) {
  const target = expectedText.trim();
  const clicked = await modal.evaluate((root, txt) => {
    const contentArea = root.querySelector('.quiz-question-header')?.parentElement || root;
    const mcButtons = Array.from(contentArea.querySelectorAll('button')).filter(btn => {
      const firstSpan = btn.querySelector('span');
      const letter = firstSpan?.innerText?.trim();
      return letter && ['A', 'B', 'C', 'D'].includes(letter);
    });
    const match = mcButtons.find(btn => {
      const spans = btn.querySelectorAll('span');
      const optText = (spans[1]?.innerText || '').trim();
      return optText === txt;
    });
    if (!match) return false;
    match.click();
    return true;
  }, target);
  assert.ok(clicked, `Could not find exact MC option button matching "${target}"`);
}

export async function toggleSectionComplete(page) {
  const btn = page.locator('main button[title*="completed"], main button[title*="Tamamlandı"], main button:has(i.fa-circle-check)').first();
  await btn.click();
}

export async function installEnglishOnlySpeechMock(contextOrPage, { disableSpeechSynthesis = false } = {}) {
  await contextOrPage.addInitScript(({ disable }) => {
    window.__e2eEnglishSpeakCalls = 0;
    window.__e2eCapturedUtterances = [];
    window.__e2eSpeechEvents = [];

    const recordEvent = (ev) => {
      try {
        window.__e2eSpeechEvents.push({
          ...(ev && ev.detail ? ev.detail : {}),
          event: ev?.type || 'unknown'
        });
      } catch {
        // ignore
      }
    };
    window.addEventListener('dutchSpeechStarted', recordEvent);
    window.addEventListener('dutchSpeechEnded', recordEvent);
    window.addEventListener('dutchSpeechError', recordEvent);

    if (disable) {
      try {
        Object.defineProperty(window, 'speechSynthesis', {
          configurable: true,
          enumerable: true,
          get: () => undefined
        });
      } catch {
        // ignore non-configurable host property
      }
      return;
    }

    const englishVoices = [
      {
        lang: 'en-US',
        name: 'Microsoft David',
        voiceURI: 'Microsoft David',
        default: true,
        localService: true
      }
    ];
    const listeners = new Set();
    const mockSynth = {
      speaking: false,
      pending: false,
      paused: false,
      onvoiceschanged: null,
      getVoices: () => englishVoices.map(v => ({ ...v })),
      speak: (utterance) => {
        window.__e2eEnglishSpeakCalls += 1;
        window.__e2eCapturedUtterances.push({
          text: utterance?.text || '',
          lang: utterance?.lang || '',
          voiceName: utterance?.voice?.name || '',
          voiceLang: utterance?.voice?.lang || '',
          rate: utterance?.rate ?? null
        });
      },
      cancel: () => {},
      pause: () => {},
      resume: () => {},
      addEventListener: (type, fn) => {
        if (type === 'voiceschanged' && typeof fn === 'function') listeners.add(fn);
      },
      removeEventListener: (type, fn) => {
        listeners.delete(fn);
      },
      dispatchEvent: () => true
    };

    let defined = false;
    try {
      Object.defineProperty(window, 'speechSynthesis', {
        configurable: true,
        enumerable: true,
        get: () => mockSynth
      });
      defined = window.speechSynthesis?.getVoices?.()?.[0]?.lang === 'en-US';
    } catch {
      defined = false;
    }

    if (!defined && window.speechSynthesis) {
      const target = window.speechSynthesis;
      try {
        Object.defineProperty(target, 'getVoices', { configurable: true, value: mockSynth.getVoices });
        Object.defineProperty(target, 'speak', { configurable: true, value: mockSynth.speak });
        Object.defineProperty(target, 'cancel', { configurable: true, value: mockSynth.cancel });
      } catch {
        try {
          target.getVoices = mockSynth.getVoices;
          target.speak = mockSynth.speak;
          target.cancel = mockSynth.cancel;
        } catch {
          // ignore
        }
      }
      const proto = Object.getPrototypeOf(target);
      if (proto && (!target.getVoices || target.getVoices()?.[0]?.lang !== 'en-US')) {
        try {
          Object.defineProperty(proto, 'getVoices', { configurable: true, value: mockSynth.getVoices });
          Object.defineProperty(proto, 'speak', { configurable: true, value: mockSynth.speak });
          Object.defineProperty(proto, 'cancel', { configurable: true, value: mockSynth.cancel });
        } catch {
          // ignore
        }
      }
    }

    if (typeof window.SpeechSynthesisUtterance === 'undefined') {
      window.SpeechSynthesisUtterance = function SpeechSynthesisUtterance(text) {
        this.text = text || '';
        this.lang = '';
        this.voice = null;
        this.rate = 1;
        this.pitch = 1;
        this.volume = 1;
      };
    }
  }, { disable: disableSpeechSynthesis });
}

export function attachSpeechNetworkTracker(page) {
  const tracker = {
    requests: [],
    externalTtsRequests: [],
    spriteResponses: [],
    ttsResponses: []
  };

  page.on('request', (req) => {
    const url = req.url();
    tracker.requests.push(url);
    if (/translate\.google\.com|translate_tts/i.test(url)) {
      tracker.externalTtsRequests.push(url);
    }
  });

  page.on('response', (res) => {
    const url = res.url();
    const status = res.status();
    const headers = res.headers();
    const contentType = (headers['content-type'] || '').toLowerCase();

    if (/\/audio\/speech\/sprite_[^/]+\.mp3(?:\?|$)/i.test(url)) {
      tracker.spriteResponses.push({ url, status, contentType });
    }
    if (/\/tts\/(?:nl|mespeak_config)\.json(?:\?|$)/i.test(url)) {
      tracker.ttsResponses.push({ url, status, contentType });
    }
  });

  return tracker;
}

export async function getSpeechTelemetry(page) {
  return page.evaluate(() => ({
    englishSpeakCalls: window.__e2eEnglishSpeakCalls || 0,
    capturedUtterances: Array.isArray(window.__e2eCapturedUtterances) ? window.__e2eCapturedUtterances : [],
    lastEvent: window.__dutchSpeechLastEvent || null,
    history: Array.isArray(window.__dutchSpeechHistory) ? window.__dutchSpeechHistory : [],
    capturedEvents: Array.isArray(window.__e2eSpeechEvents) ? window.__e2eSpeechEvents : []
  }));
}

export async function waitForDutchSpeechEvent(
  page,
  { event = 'dutchSpeechStarted', tier = null, minCount = 1, timeout = 12000 } = {}
) {
  await page.waitForFunction(
    ({ evName, expectedTier, minLen }) => {
      const hist = Array.isArray(window.__dutchSpeechHistory) ? window.__dutchSpeechHistory : [];
      const matching = hist.filter(
        (entry) => entry && entry.event === evName && (!expectedTier || entry.tier === expectedTier)
      );
      return matching.length >= minLen;
    },
    { evName: event, expectedTier: tier, minLen: minCount },
    { timeout }
  );
  return getSpeechTelemetry(page);
}

export async function assertDutchSpeechResult(
  telemetry,
  tracker,
  {
    expectedTier = 'bundled-speech-audio',
    expectedRate = null,
    requireSpriteMp3 = false,
    requireOfflineTtsAssets = false,
    baseUrl = null
  } = {}
) {
  assert.equal(
    telemetry.englishSpeakCalls,
    0,
    `Expected 0 calls to English speechSynthesis.speak(), got ${telemetry.englishSpeakCalls}: ${JSON.stringify(telemetry.capturedUtterances)}`
  );
  assert.equal(
    tracker.externalTtsRequests.length,
    0,
    `Expected 0 external TTS requests, got: ${tracker.externalTtsRequests.join(', ')}`
  );

  const matchingStarted = telemetry.history.filter(
    (e) => e && e.event === 'dutchSpeechStarted' && e.tier === expectedTier
  );
  assert.ok(
    matchingStarted.length > 0,
    `Expected dutchSpeechStarted with tier="${expectedTier}", got history: ${JSON.stringify(telemetry.history)}`
  );

  const latest = matchingStarted[matchingStarted.length - 1];
  assert.equal(latest.lang, 'nl-NL', `Expected lang="nl-NL", got "${latest.lang}"`);

  if (expectedRate !== null) {
    assert.ok(
      Math.abs(Number(latest.rate) - expectedRate) < 0.01,
      `Expected speech rate=${expectedRate}, got ${latest.rate}`
    );
  }

  if (requireSpriteMp3) {
    const okSprite = tracker.spriteResponses.some(
      (r) => r.status === 200 && r.contentType.includes('audio/mpeg')
    );
    if (!okSprite && baseUrl && typeof latest.assetUrl === 'string' && /\/audio\/speech\/sprite_[^/]+\.mp3/i.test(latest.assetUrl)) {
      await assertAssetHttpOk(baseUrl, latest.assetUrl, { expectedMimePrefixes: ['audio/mpeg'] });
    } else {
      assert.ok(
        okSprite,
        `Expected HTTP 200 audio/mpeg response for /audio/speech/sprite_*.mp3, got: ${JSON.stringify(tracker.spriteResponses)}`
      );
    }
  }

  if (requireOfflineTtsAssets) {
    const hasNl = tracker.ttsResponses.some((r) => r.url.includes('/tts/nl.json') && r.status === 200);
    const hasCfg = tracker.ttsResponses.some((r) => r.url.includes('/tts/mespeak_config.json') && r.status === 200);
    assert.ok(
      hasNl && hasCfg,
      `Expected HTTP 200 for /tts/nl.json and /tts/mespeak_config.json, got: ${JSON.stringify(tracker.ttsResponses)}`
    );
  }
}

import assert from 'node:assert/strict';

export async function assertNoHorizontalOverflow(page, label = 'page') {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth
  }));
  assert.ok(
    metrics.scrollWidth <= metrics.innerWidth,
    `Horizontal overflow on ${label}: scrollWidth=${metrics.scrollWidth} > innerWidth=${metrics.innerWidth}`
  );
}

export async function assertAssetHttpOk(baseUrl, assetPath, { expectedMimePrefixes = [] } = {}) {
  const url = `${baseUrl.replace(/\/+$/, '')}${assetPath.startsWith('/') ? '' : '/'}${assetPath}`;
  const res = await fetch(url);
  assert.equal(res.status, 200, `Expected HTTP 200 for ${url}, got ${res.status}`);
  const contentType = (res.headers.get('content-type') || '').toLowerCase();
  if (expectedMimePrefixes.length > 0) {
    const matches = expectedMimePrefixes.some(p => contentType.includes(p));
    assert.ok(matches, `Unexpected Content-Type "${contentType}" for ${url} (expected ${expectedMimePrefixes.join(' or ')})`);
  }
  const buf = await res.arrayBuffer();
  assert.ok(buf.byteLength > 0, `Asset ${url} returned 0 bytes`);
  return { url, contentType, byteLength: buf.byteLength };
}

export async function assertQuizVisualRendered(page, { forbiddenAnswer = null } = {}) {
  const quizModal = page.locator('[data-quiz-module="true"]');
  await quizModal.waitFor({ state: 'visible' });

  const imgCount = await quizModal.locator('img').count();
  if (imgCount > 0) {
    await quizModal.locator('img').first().waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
  }

  await quizModal.evaluate(async (root) => {
    const imgs = Array.from(root.querySelectorAll('img'));
    if (imgs.length === 0) return;
    await Promise.all(
      imgs.map((img) => {
        if (img.complete) return Promise.resolve(true);
        return new Promise((resolve) => {
          const timer = setTimeout(() => resolve(img.complete), 5000);
          const done = (ok) => {
            clearTimeout(timer);
            resolve(ok);
          };
          img.addEventListener('load', () => done(true), { once: true });
          img.addEventListener('error', () => done(false), { once: true });
        });
      })
    );
  });

  const info = await quizModal.evaluate((root, forbidden) => {
    const imgs = Array.from(root.querySelectorAll('img')).map(img => {
      const rect = img.getBoundingClientRect();
      const cs = window.getComputedStyle(img);
      return {
        kind: 'img',
        src: img.getAttribute('src') || '',
        alt: img.getAttribute('alt') || '',
        complete: img.complete,
        naturalWidth: img.naturalWidth,
        display: cs.display,
        visibility: cs.visibility,
        opacity: parseFloat(cs.opacity || '1'),
        width: rect.width,
        height: rect.height,
        right: rect.right
      };
    });

    const svgs = Array.from(root.querySelectorAll('svg'))
      .filter(svg => {
        const rect = svg.getBoundingClientRect();
        return rect.width >= 60 || rect.height >= 60;
      })
      .map(svg => {
        const rect = svg.getBoundingClientRect();
        const cs = window.getComputedStyle(svg);
        return {
          kind: 'svg',
          alt: svg.getAttribute('aria-label') || svg.querySelector('title')?.textContent || '',
          display: cs.display,
          visibility: cs.visibility,
          opacity: parseFloat(cs.opacity || '1'),
          width: rect.width,
          height: rect.height,
          right: rect.right
        };
      });

    return { imgs, svgs, innerWidth: window.innerWidth, forbidden };
  }, forbiddenAnswer);

  const totalVisuals = info.imgs.length + info.svgs.length;
  assert.ok(totalVisuals > 0, 'Expected a contextual <img> or large <svg> visual inside QuizModule, found none.');

  for (const img of info.imgs) {
    assert.ok(img.complete && img.naturalWidth > 0, `Broken quiz <img>: src="${img.src}" complete=${img.complete} naturalWidth=${img.naturalWidth}`);
    assert.notEqual(img.display, 'none', `Quiz <img> has display:none (${img.src})`);
    assert.ok(img.opacity > 0, `Quiz <img> has opacity 0 (${img.src})`);
    assert.ok(img.height >= 60, `Quiz <img> height too small (${img.height}px) for ${img.src}`);
    assert.ok(img.alt.trim().length > 0, `Quiz <img> missing non-empty alt attribute (${img.src})`);
    if (forbiddenAnswer && forbiddenAnswer.trim().length > 1) {
      assert.ok(
        !img.alt.toLowerCase().includes(forbiddenAnswer.trim().toLowerCase()),
        `Quiz <img> alt "${img.alt}" spoils correct answer "${forbiddenAnswer}"`
      );
    }
  }

  for (const svg of info.svgs) {
    assert.notEqual(svg.display, 'none', 'Quiz <svg> has display:none');
    assert.ok(svg.opacity > 0, 'Quiz <svg> has opacity 0');
    assert.ok(svg.width >= 100 && svg.height >= 80, `Quiz <svg> bbox too small: ${svg.width}x${svg.height}`);
  }

  return info;
}

export async function readDashboardStats(page) {
  return page.evaluate(() => {
    const bodyText = document.body.innerText;
    const totalXpMatch = bodyText.match(/([\d.,]+)\s*XP/);
    const totalXP = totalXpMatch ? Number(totalXpMatch[1].replace(/[.,]/g, '')) : null;
    const pctMatch = bodyText.match(/%(\d+)/);
    const overallProgress = pctMatch ? Number(pctMatch[1]) : null;
    const levelMatch = bodyText.match(/(?:Level|Seviye)\s+(\d+)/i);
    const level = levelMatch ? Number(levelMatch[1]) : null;

    const sectionMatch = bodyText.match(/(?:Section Score:|Bölüm Puanı:)\s*([\d.,]+)\s*\/\s*3[.,]500\s*XP/i);
    const wordsMatch = bodyText.match(/(?:Vocab Score:|Kelime Puanı:)\s*([\d.,]+)\s*\/\s*3[.,]500\s*XP/i);
    const quizMatch = bodyText.match(/(?:Quiz Score:|Soru Puanı:)\s*([\d.,]+)\s*\/\s*3[.,]000\s*XP/i);

    const parseNum = (m) => (m ? Number(m[1].replace(/[.,]/g, '')) : null);

    return {
      totalXP,
      overallProgress,
      level,
      sectionsXP: parseNum(sectionMatch),
      wordsXP: parseNum(wordsMatch),
      questionsXP: parseNum(quizMatch)
    };
  });
}

export async function getLocalStorageJson(page, key, fallback = null) {
  return page.evaluate(({ k, fb }) => {
    const raw = window.localStorage.getItem(k);
    if (raw === null) return fb;
    try {
      return JSON.parse(raw);
    } catch {
      return raw;
    }
  }, { k: key, fb: fallback });
}

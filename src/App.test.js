import { render, screen, fireEvent, within } from '@testing-library/react';
import { APP_VERSION } from './version';
import { STUDIO_AUDIO_DATA } from './data/studioAudio';
import { quizQuestions } from './data/quizData';
import App, { escapeRegExp, searchGlobalVocabulary } from './App';
import { onAuthStateChanged } from './firebase';

jest.mock('./firebase', () => ({
  auth: { currentUser: null },
  isSignInWithEmailLink: jest.fn(() => false),
  signInWithEmailLink: jest.fn(),
  onAuthStateChanged: jest.fn(() => jest.fn()),
  handleUserSyncOnLogin: jest.fn(),
  pullFromCloud: jest.fn(),
  syncToCloud: jest.fn(),
  toggleReportQuestion: jest.fn(),
}));

test('app version is defined and matches semantic versioning format', () => {
  expect(APP_VERSION).toMatch(/^v\d+\.\d+\.\d+$/);
  expect(APP_VERSION).toBe('v0.1.26');
});

test('studio audio data contains Chapter 1 lines and paragraphs timestamps', () => {
  expect(STUDIO_AUDIO_DATA.dialogues[1]).toBeDefined();
  expect(STUDIO_AUDIO_DATA.dialogues[1].audioSrc).toContain('ch1.mp3');
  expect(STUDIO_AUDIO_DATA.dialogues[1].lines.length).toBe(20);

  expect(STUDIO_AUDIO_DATA.reading[1]).toBeDefined();
  expect(STUDIO_AUDIO_DATA.reading[1].audioSrc).toContain('ch1.mp3');
  expect(STUDIO_AUDIO_DATA.reading[1].paragraphs.length).toBe(4);
});

test('studio audio data covers all 18 chapters for both dialogues and reading passages', () => {
  for (let ch = 1; ch <= 18; ch++) {
    expect(STUDIO_AUDIO_DATA.dialogues[ch]).toBeDefined();
    expect(STUDIO_AUDIO_DATA.dialogues[ch].audioSrc).toContain(`ch${ch}.mp3`);
    expect(STUDIO_AUDIO_DATA.dialogues[ch].lines.length).toBeGreaterThan(0);
    expect(STUDIO_AUDIO_DATA.dialogues[ch].totalDuration).toBeGreaterThan(10);

    expect(STUDIO_AUDIO_DATA.reading[ch]).toBeDefined();
    expect(STUDIO_AUDIO_DATA.reading[ch].audioSrc).toContain(`ch${ch}.mp3`);
    expect(STUDIO_AUDIO_DATA.reading[ch].paragraphs.length).toBe(4);
    expect(STUDIO_AUDIO_DATA.reading[ch].totalDuration).toBeGreaterThan(10);
  }
});

test('authentic vocabulary quiz questions exist for each chapter with both vocabulary and summary_chX tags', () => {
  for (let ch = 1; ch <= 18; ch++) {
    const vocabQuestions = quizQuestions.filter(
      q => q.tags && q.tags.includes('vocabulary') && q.tags.includes(`summary_ch${ch}`)
    );
    expect(vocabQuestions.length).toBeGreaterThanOrEqual(15);
  }
});

describe('Global vocabulary search regex safety', () => {
  test('escapeRegExp escapes all regex metacharacters', () => {
    expect(escapeRegExp('?[(*+')).toBe('\\?\\[\\(\\*\\+');
    expect(escapeRegExp('a.u.b.')).toBe('a\\.u\\.b\\.');
  });

  test('searchGlobalVocabulary handles ?[(*+ without throwing or logging console.error', () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    try {
      const results = searchGlobalVocabulary('?[(*+');
      expect(errorSpy).not.toHaveBeenCalled();
      expect(results).toHaveLength(1);
      expect(results[0]).toMatchObject({
        nl: '?[(*+',
        isCustom: true,
      });
    } finally {
      errorSpy.mockRestore();
    }
  });

  test('searchGlobalVocabulary preserves whole-word boundary matching for alphanumeric queries', () => {
    const results = searchGlobalVocabulary('huis');
    expect(results.length).toBeGreaterThan(0);
    // Exact / whole-word matches ('het huis' / 'huis') rank ahead of compounds like 'huisarts'
    expect(results[0].nl.toLowerCase()).toMatch(/\bhuis\b/);
    // Substring-only compound words without standalone 'huis' should not pass \bhuis\b when whole-word matches exist
    const hasCompoundOnly = results.some(r => r.nl.toLowerCase() === 'huisarts' && !/\bhuis\b/i.test(`${r.nl} ${r.en || ''} ${r.tr || ''}`));
    expect(hasCompoundOnly).toBe(false);
  });

  test('searchGlobalVocabulary matches literal metacharacters like a.u.b. without wildcard false positives', () => {
    const miniDict = [
      { nl: 'axuybZ', en: 'nonsense', tr: 'saçma', example: '' },
      { nl: 'a.u.b.', en: 'please', tr: 'lütfen', example: 'Een koffie, a.u.b.' },
    ];
    const results = searchGlobalVocabulary('a.u.b.', {
      vocab: miniDict,
      dictionary: [],
      fallbackDict: {},
    });
    expect(results).toHaveLength(1);
    expect(results[0].nl).toBe('a.u.b.');
  });

  test('M2: searchGlobalVocabulary returns bilingual { en, tr } entries from shared fallbackDictionary (e.g. dag, aardbeien)', () => {
    const dagResults = searchGlobalVocabulary('dag', {
      vocab: [],
      dictionary: [],
    });
    expect(dagResults).toHaveLength(1);
    expect(dagResults[0]).toMatchObject({
      nl: 'dag',
      en: 'day / hello',
      tr: 'gün / merhaba',
      isCustom: false,
    });

    const strawberryResults = searchGlobalVocabulary('aardbeien', {
      vocab: [],
      dictionary: [],
    });
    expect(strawberryResults).toHaveLength(1);
    expect(strawberryResults[0]).toMatchObject({
      nl: 'aardbeien',
      en: 'strawberries',
      tr: 'çilekler',
      isCustom: false,
    });

    const protoResults = searchGlobalVocabulary('toString', {
      vocab: [],
      dictionary: [],
    });
    expect(protoResults).toHaveLength(1);
    expect(protoResults[0].isCustom).toBe(true);
  });
});

describe('App header TR | EN language pill (M3)', () => {
  beforeEach(() => {
    localStorage.clear();
    onAuthStateChanged.mockImplementation((_auth, cb) => {
      if (typeof cb === 'function') cb(null);
      return jest.fn();
    });
  });

  test('renders single-button TR | EN pill in header that switches UI language without matching button:text-is("TR"/"EN")', () => {
    localStorage.setItem('appLanguage', 'en');
    render(<App />);

    const headerToggle = screen.getByTestId('header-lang-toggle');
    expect(headerToggle.tagName).toBe('BUTTON');
    expect(headerToggle).toHaveTextContent('TR');
    expect(headerToggle).toHaveTextContent('EN');

    // No standalone TR / EN buttons rendered outside AuthModal
    const allButtons = screen.getAllByRole('button');
    expect(allButtons.some(b => b.textContent.trim() === 'TR')).toBe(false);
    expect(allButtons.some(b => b.textContent.trim() === 'EN')).toBe(false);

    // Switch to TR via header pill
    fireEvent.click(within(headerToggle).getByText('TR'));
    expect(localStorage.getItem('appLanguage')).toBe('tr');
    expect(screen.getByText(/Dersler, kelimeler ve soru istatistiklerinizin/i)).toBeInTheDocument();

    // Switch back to EN via dashboard pill
    const dashboardToggle = screen.getByTestId('dashboard-lang-toggle');
    fireEvent.click(within(dashboardToggle).getByText('EN'));
    expect(localStorage.getItem('appLanguage')).toBe('en');
    expect(screen.getByText(/Balanced progress across sections, vocabulary, and questions/i)).toBeInTheDocument();
  });
});

describe('Chapter selector navigation from non-chapter views', () => {
  beforeEach(() => {
    localStorage.clear();
    onAuthStateChanged.mockImplementation((_auth, cb) => {
      if (typeof cb === 'function') cb(null);
      return jest.fn();
    });
  });

  test('navigating Chapter 1 -> Irregular Verbs -> Chapter Selector -> Chapter 1 lands on Chapter 1 section content', () => {
    localStorage.setItem('appLanguage', 'en');
    render(<App />);

    // Open Chapter 1 via Chapter Selector
    fireEvent.click(screen.getByTitle('Change Chapter'));
    fireEvent.click(screen.getByRole('button', { name: /Chapter 1\s+Welkom/i }));
    expect(screen.getByText('Dialoog Lezen en Luisteren')).toBeInTheDocument();

    // Navigate to Irregular Verbs (and verify Grammar / Flashcards also don't trap Chapter Selector)
    fireEvent.click(screen.getByTitle('Irregular Verbs'));
    expect(screen.getByRole('heading', { level: 2, name: /Irregular Verbs/i })).toBeInTheDocument();
    expect(localStorage.getItem('lastVisitedTab_1')).toBe('1.1');

    // Open Chapter Selector and click Chapter 1 -> must land back on Chapter 1 section content, NOT Irregular Verbs
    fireEvent.click(screen.getByTitle('Change Chapter'));
    fireEvent.click(screen.getByRole('button', { name: /Chapter 1\s+Welkom/i }));
    expect(screen.getByText('Dialoog Lezen en Luisteren')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 2, name: /Irregular Verbs/i })).not.toBeInTheDocument();

    // Also verify Grammar -> Chapter Selector -> Chapter 1
    fireEvent.click(screen.getByTitle('Grammar Reference'));
    expect(localStorage.getItem('lastVisitedTab_1')).toBe('1.1');
    fireEvent.click(screen.getByTitle('Change Chapter'));
    fireEvent.click(screen.getByRole('button', { name: /Chapter 1\s+Welkom/i }));
    expect(screen.getByText('Dialoog Lezen en Luisteren')).toBeInTheDocument();

    // Also verify Flashcards -> Chapter Selector -> Chapter 1
    fireEvent.click(screen.getByTitle('Flashcards'));
    expect(screen.getByRole('heading', { level: 2, name: /Vocabulaire Flashcards/i })).toBeInTheDocument();
    expect(localStorage.getItem('lastVisitedTab_1')).toBe('1.1');
    fireEvent.click(screen.getByTitle('Change Chapter'));
    fireEvent.click(screen.getByRole('button', { name: /Chapter 1\s+Welkom/i }));
    expect(screen.getByText('Dialoog Lezen en Luisteren')).toBeInTheDocument();
  });
});

describe('Corrupt localStorage and stale tab ID resilience', () => {
  beforeEach(() => {
    localStorage.clear();
    onAuthStateChanged.mockImplementation((_auth, cb) => {
      if (typeof cb === 'function') cb(null);
      return jest.fn();
    });
  });

  test('boots cleanly and navigates Dialogue, Irregular Verbs, and Flashcards when storage keys contain corrupt or wrong-type JSON', () => {
    localStorage.setItem('appLanguage', 'en');
    localStorage.setItem('globalWordPool', '{broken_json');
    localStorage.setItem('questionStats', '{broken_json');
    localStorage.setItem('starredIrregularVerbs', JSON.stringify({ not: 'an_array' }));
    localStorage.setItem('flashcardStats', JSON.stringify(['not', 'an_object']));
    localStorage.setItem('dialogueWordStatuses_1', '{broken_json');
    localStorage.setItem('readingUnknowns_1', JSON.stringify({ not: 'array' }));
    localStorage.setItem('dialogueUnknowns_1', '123');

    render(<App />);
    expect(screen.getByTestId('dashboard-lang-toggle')).toBeInTheDocument();

    // Open Chapter 1 Dialogue (1.1) with corrupt questionStats
    fireEvent.click(screen.getByTitle('Change Chapter'));
    fireEvent.click(screen.getByRole('button', { name: /Chapter 1\s+Welkom/i }));
    expect(screen.getByText('Dialoog Lezen en Luisteren')).toBeInTheDocument();

    // Open Irregular Verbs with wrong-type starredIrregularVerbs
    fireEvent.click(screen.getByTitle('Irregular Verbs'));
    expect(screen.getByRole('heading', { level: 2, name: /Irregular Verbs/i })).toBeInTheDocument();

    // Open Flashcards with wrong-type flashcardStats & globalWordPool
    fireEvent.click(screen.getByTitle('Flashcards'));
    expect(screen.getByRole('heading', { level: 2, name: /Vocabulaire Flashcards/i })).toBeInTheDocument();
  });

  test('invalid lastVisitedTab_1 with completed data falls back to 1.1 and never renders blank <main>', () => {
    localStorage.setItem('appLanguage', 'en');
    localStorage.setItem('lastVisitedChapter', '1');
    localStorage.setItem('lastVisitedTab_1', 'nonexistent_section_id');
    localStorage.setItem('completedSections', JSON.stringify({ '1.1': true }));

    render(<App />);
    const main = screen.getByRole('main');
    expect(main).toBeInTheDocument();
    expect(main).not.toBeEmptyDOMElement();
    expect(screen.getByText('Dialoog Lezen en Luisteren')).toBeInTheDocument();
  });

  test('invalid lastVisitedTab_1 without data falls back to home dashboard', () => {
    localStorage.setItem('appLanguage', 'en');
    localStorage.setItem('lastVisitedChapter', '1');
    localStorage.setItem('lastVisitedTab_1', 'nonexistent_section_id');

    render(<App />);
    expect(screen.getByTestId('dashboard-lang-toggle')).toBeInTheDocument();
  });

  test('invalid lastTabBeforeHome falls back to valid chapter section when returning from Home', () => {
    localStorage.setItem('appLanguage', 'en');
    localStorage.setItem('lastVisitedChapter', '1');
    localStorage.setItem('lastTabBeforeHome', 'nonexistent_section_id');

    render(<App />);
    expect(screen.getByTestId('dashboard-lang-toggle')).toBeInTheDocument();

    // Click app title to toggle from Home to lastTabBeforeHome
    fireEvent.click(screen.getByRole('heading', { level: 1, name: /Nederlands in Gang/i }));
    expect(screen.getByText('Dialoog Lezen en Luisteren')).toBeInTheDocument();
  });

  test('searchGlobalVocabulary and <App /> handle non-string en/tr/example in globalWordPool and nested favoriteSections objects without crashing', () => {
    const malformedPool = {
      badEn: { nl: 'xyzprobe', en: 123, tr: { a: 1 }, example: ['bad'], status: 'known' },
    };

    const fallbackResults = searchGlobalVocabulary('zzzznonexistent', {
      vocab: [],
      dictionary: [],
      customPool: malformedPool,
      fallbackDict: {},
    });
    expect(fallbackResults).toHaveLength(1);
    expect(fallbackResults[0].nl).toBe('zzzznonexistent');

    const exactResults = searchGlobalVocabulary('xyzprobe', {
      vocab: [],
      dictionary: [],
      customPool: malformedPool,
      fallbackDict: {},
    });
    expect(exactResults).toHaveLength(1);
    expect(exactResults[0]).toMatchObject({
      nl: 'xyzprobe',
      en: '',
      tr: '',
      example: '',
    });

    localStorage.setItem('appLanguage', 'en');
    localStorage.setItem('globalWordPool', JSON.stringify(malformedPool));
    localStorage.setItem('favoriteSections', JSON.stringify({ '1.1': { nested: 'obj' } }));
    localStorage.setItem('lastVisitedChapter', '1');
    localStorage.setItem('lastVisitedTab_1', '1.1');

    render(<App />);
    expect(screen.getByRole('main')).toBeInTheDocument();

    // Search for both malformed word and fallback word via header search input
    fireEvent.click(screen.getByTitle('Search Dictionary'));
    const searchInput = screen.getByPlaceholderText(/Search dictionary/i);
    fireEvent.change(searchInput, { target: { value: 'xyzprobe' } });
    fireEvent.submit(searchInput);
    expect(screen.getByRole('heading', { level: 3, name: 'xyzprobe' })).toBeInTheDocument();

    fireEvent.change(searchInput, { target: { value: 'zzzznonexistent' } });
    fireEvent.submit(searchInput);
    expect(screen.getByRole('heading', { level: 3, name: 'zzzznonexistent' })).toBeInTheDocument();
  });
});


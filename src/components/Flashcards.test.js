import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Flashcards, { resolveFlashcardWord } from './Flashcards';
import { vocabulary } from '../data';
import { LanguageProvider } from '../contexts/LanguageContext';

import { speakDutch, cancelDutchSpeech, getSpeechRate } from '../utils/speech';

jest.mock('../utils/speech', () => ({
  speakDutch: jest.fn(),
  cancelDutchSpeech: jest.fn(),
  getSpeechRate: jest.fn(() => 0.9),
}));

describe('Flashcards homograph resolution and bilingual rendering', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
    getSpeechRate.mockReturnValue(0.9);
  });

  afterEach(() => {
    localStorage.clear();
  });

  test('resolveFlashcardWord resolves all 6 homograph collisions to their exact globalDictionary entries', () => {
    const cases = [
      {
        id: '1_86',
        nl: 'het is',
        expectedTr: 'dir, dır',
        expectedEn: 'it is',
        expectedExample: 'Het is pauze.',
      },
      {
        id: '4_60',
        nl: 'zeg',
        expectedTr: 'ya, doğrusu',
        expectedEn: '(interjection)',
        expectedExample: 'Dat is lang geleden, zeg.',
      },
      {
        id: '9_42',
        nl: 'lijkt op (lijken op)',
        expectedTr: 'benziyor',
        expectedEn: 'looks like',
        expectedExample: 'Het lijkt op een allergie.',
      },
      {
        id: '11_45',
        nl: 'het bijbaantje',
        expectedTr: 'ek iş, yarı zamanlı iş',
        expectedEn: 'job on the side, part-time job',
        expectedExample: 'Een gewoon bijbaantje?',
      },
      {
        id: '11_75',
        nl: 'zich voelen',
        expectedTr: 'hissetmek (kendini)',
        expectedEn: 'feel',
        expectedExample: 'Ik voel me hier helemaal thuis.',
      },
      {
        id: '13_66',
        nl: 'jongen (het jong)',
        expectedTr: 'yavrular (hayvan)',
        expectedEn: 'litter (young animals)',
        expectedExample: 'Onze poes heeft jongen gekregen.',
      },
    ];

    cases.forEach(({ id, nl, expectedTr, expectedEn, expectedExample }) => {
      const chapterEntry = vocabulary.find(w => w.id === id);
      expect(chapterEntry).toBeDefined();
      expect(chapterEntry.nl).toBe(nl);

      const resolvedFromChapter = resolveFlashcardWord(chapterEntry);
      expect(resolvedFromChapter.tr).toBe(expectedTr);

      const resolvedFromBare = resolveFlashcardWord({ id, nl });
      expect(resolvedFromBare.tr).toBe(expectedTr);
      expect(resolvedFromBare.en).toBe(expectedEn);
      expect(resolvedFromBare.example).toBe(expectedExample);
    });
  });

  test('resolveFlashcardWord resolves 1_27 ("ben je (zijn)") to "-sin" distinct from 1_8 ("ben (zijn)")', () => {
    const entry1_8 = vocabulary.find(w => w.id === '1_8');
    const entry1_27 = vocabulary.find(w => w.id === '1_27');
    expect(entry1_8).toBeDefined();
    expect(entry1_27).toBeDefined();
    expect(entry1_8.nl).toBe('ben (zijn)');
    expect(entry1_27.nl).toBe('ben je (zijn)');

    const resolved1_8 = resolveFlashcardWord(entry1_8);
    expect(resolved1_8.tr).toContain('-im');

    const resolved1_27 = resolveFlashcardWord({
      id: '1_27',
      chapter: 1,
      nl: 'ben je (zijn)',
      en: 'are',
      example: 'Waar ben je?',
    });
    expect(resolved1_27.tr).toContain('-sin');
    expect(resolved1_27.tr).not.toContain('-im');

    const resolvedFromChapter = resolveFlashcardWord(entry1_27);
    expect(resolvedFromChapter.tr).toContain('-sin');
    expect(resolvedFromChapter.tr).not.toContain('-im');
  });

  test('resolveFlashcardWord still falls back to stripped-article/parenthetical match when no exact match exists', () => {
    const resolved = resolveFlashcardWord({ id: 'fallback_test', nl: 'de auto' });
    expect(resolved.tr).toBeTruthy();
    expect(resolved.en).toBeTruthy();
  });

  test('renders <Flashcards chapter={13} /> cleanly in English without Turkish UI leaks', () => {
    localStorage.setItem('appLanguage', 'en');
    render(
      <LanguageProvider>
        <Flashcards chapter={13} />
      </LanguageProvider>
    );

    expect(screen.getByText(/Chapter Words/i)).toBeInTheDocument();
    expect(screen.getByText(/Click to translate/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Speak/i)).toHaveLength(2);
    expect(screen.queryByText(/\bOku\b/)).not.toBeInTheDocument();
  });

  test('renders <Flashcards chapter={13} /> in Turkish with corrected phrasing', () => {
    localStorage.setItem('appLanguage', 'tr');
    render(
      <LanguageProvider>
        <Flashcards chapter={13} />
      </LanguageProvider>
    );

    expect(screen.getByText(/Çeviri için tıkla veya/i)).toBeInTheDocument();
    expect(screen.getByText(/\bOku\b/)).toBeInTheDocument();
  });

  test('resolveFlashcardWord and <Flashcards /> handle non-string en/tr/example/id without TypeError or React Error #31', () => {
    const resolvedMalformed = resolveFlashcardWord({
      id: 999,
      nl: 'xyzprobe',
      en: 123,
      tr: { a: 1 },
      example: ['bad'],
    });
    expect(resolvedMalformed.nl).toBe('xyzprobe');
    expect(resolvedMalformed.en).toBe('');
    expect(resolvedMalformed.tr).toBe('');
    expect(resolvedMalformed.example).toBe('');

    localStorage.setItem('appLanguage', 'en');
    localStorage.setItem(
      'globalWordPool',
      JSON.stringify({
        badEn: { nl: 'xyzprobe', en: 123, tr: { a: 1 }, example: ['bad'], status: 'known', id: { nested: 1 } },
      })
    );
    localStorage.setItem(
      'dialogueUnknowns_1',
      JSON.stringify([{ nl: 'xyzprobe_diag', en: 456, tr: { b: 2 }, example: ['bad2'] }])
    );

    render(
      <LanguageProvider>
        <Flashcards initialChapter={1} />
      </LanguageProvider>
    );

    expect(screen.getByRole('heading', { level: 3, name: 'xyzprobe' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Chapter Words/i }));
    fireEvent.click(screen.getByRole('button', { name: /Dialogue \(Unknowns\)/i }));
    expect(screen.getByRole('heading', { level: 3, name: 'xyzprobe_diag' })).toBeInTheDocument();
  });

  test('Dutch card pronunciation calls speakDutch even when window.speechSynthesis is undefined', () => {
    const originalSpeechSynthesis = window.speechSynthesis;
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      writable: true,
      value: undefined,
    });

    try {
      localStorage.setItem('appLanguage', 'en');
      localStorage.setItem(
        'globalWordPool',
        JSON.stringify({
          huis: { id: 'w_huis', nl: 'het huis', en: 'the house', tr: 'ev' },
        })
      );

      render(
        <LanguageProvider>
          <Flashcards initialChapter={1} />
        </LanguageProvider>
      );

      const emptyTextButtons = screen
        .getAllByRole('button')
        .filter((btn) => btn.textContent.trim() === '');
      expect(emptyTextButtons.length).toBeGreaterThanOrEqual(1);
      fireEvent.click(emptyTextButtons[0]);
      expect(speakDutch).toHaveBeenCalledWith('het huis');

      speakDutch.mockClear();
      fireEvent.keyDown(window, { key: 'ArrowDown' });
      expect(speakDutch).toHaveBeenCalledWith('het huis');
    } finally {
      Object.defineProperty(window, 'speechSynthesis', {
        configurable: true,
        writable: true,
        value: originalSpeechSynthesis,
      });
    }
  });

  test('flipping to !showingDutch calls cancelDutchSpeech without crashing when window.speechSynthesis is undefined', () => {
    const originalSpeechSynthesis = window.speechSynthesis;
    const originalUtterance = global.SpeechSynthesisUtterance;
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      writable: true,
      value: undefined,
    });
    global.SpeechSynthesisUtterance = undefined;

    try {
      localStorage.setItem('appLanguage', 'en');
      localStorage.setItem(
        'globalWordPool',
        JSON.stringify({
          huis: { id: 'w_huis', nl: 'het huis', en: 'the house', tr: 'ev' },
        })
      );

      render(
        <LanguageProvider>
          <Flashcards initialChapter={1} />
        </LanguageProvider>
      );

      // Flip card to show English/Turkish translation (!showingDutch)
      fireEvent.click(screen.getByRole('heading', { level: 3, name: 'het huis' }));
      expect(screen.getByRole('heading', { level: 3, name: 'the house' })).toBeInTheDocument();

      cancelDutchSpeech.mockClear();
      speakDutch.mockClear();

      // Press ArrowDown to trigger speakWord() on the non-Dutch side
      fireEvent.keyDown(window, { key: 'ArrowDown' });
      expect(cancelDutchSpeech).toHaveBeenCalledTimes(1);
      expect(speakDutch).not.toHaveBeenCalled();
    } finally {
      Object.defineProperty(window, 'speechSynthesis', {
        configurable: true,
        writable: true,
        value: originalSpeechSynthesis,
      });
      global.SpeechSynthesisUtterance = originalUtterance;
    }
  });

  test('flipping to !showingDutch selects matching speechLang voice when speechSynthesis is available', () => {
    const originalSpeechSynthesis = window.speechSynthesis;
    const originalUtterance = global.SpeechSynthesisUtterance;
    const mockSpeak = jest.fn();
    const mockCancel = jest.fn();
    const enVoice = { lang: 'en-US', name: 'English US' };
    const trVoice = { lang: 'tr-TR', name: 'Turkish TR' };

    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      writable: true,
      value: {
        cancel: mockCancel,
        speak: mockSpeak,
        getVoices: jest.fn(() => [trVoice, enVoice]),
      },
    });
    global.SpeechSynthesisUtterance = function MockUtterance(text) {
      this.text = text;
      this.lang = '';
      this.rate = 1;
      this.voice = null;
    };

    try {
      localStorage.setItem('appLanguage', 'en');
      localStorage.setItem(
        'globalWordPool',
        JSON.stringify({
          huis: { id: 'w_huis', nl: 'het huis', en: 'the house', tr: 'ev' },
        })
      );

      render(
        <LanguageProvider>
          <Flashcards initialChapter={1} />
        </LanguageProvider>
      );

      fireEvent.keyDown(window, { key: 'ArrowUp' });
      fireEvent.keyDown(window, { key: 'ArrowDown' });

      expect(cancelDutchSpeech).toHaveBeenCalledTimes(1);
      expect(mockCancel).toHaveBeenCalledTimes(1);
      expect(mockSpeak).toHaveBeenCalledTimes(1);
      const spokenUtterance = mockSpeak.mock.calls[0][0];
      expect(spokenUtterance.text).toBe('the house');
      expect(spokenUtterance.lang).toBe('en-US');
      expect(spokenUtterance.voice).toBe(enVoice);
      expect(spokenUtterance.rate).toBe(0.9);
    } finally {
      Object.defineProperty(window, 'speechSynthesis', {
        configurable: true,
        writable: true,
        value: originalSpeechSynthesis,
      });
      global.SpeechSynthesisUtterance = originalUtterance;
    }
  });

  test('flashcard-front and flashcard-back toggle pointer-events classes based on isFlipped so back face does not intercept front clicks', () => {
    localStorage.setItem('appLanguage', 'en');
    localStorage.setItem(
      'globalWordPool',
      JSON.stringify({
        huis: { id: 'w_huis', nl: 'het huis', en: 'the house', tr: 'ev' },
      })
    );

    render(
      <LanguageProvider>
        <Flashcards initialChapter={1} />
      </LanguageProvider>
    );

    const frontFace = screen.getByTestId('flashcard-front');
    const backFace = screen.getByTestId('flashcard-back');

    expect(frontFace).toHaveClass('pointer-events-auto');
    expect(frontFace).not.toHaveClass('pointer-events-none');
    expect(backFace).toHaveClass('pointer-events-none');
    expect(backFace).not.toHaveClass('pointer-events-auto');

    // Flip card
    fireEvent.click(screen.getByRole('heading', { level: 3, name: 'het huis' }));

    expect(frontFace).toHaveClass('pointer-events-none');
    expect(frontFace).not.toHaveClass('pointer-events-auto');
    expect(backFace).toHaveClass('pointer-events-auto');
    expect(backFace).not.toHaveClass('pointer-events-none');
  });
});

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import IrregularVerbs, { irregularVerbsData } from './IrregularVerbs';
import { LanguageProvider } from '../contexts/LanguageContext';
import { speakDutch } from '../utils/speech';

jest.mock('../utils/speech', () => ({
  speakDutch: jest.fn(),
}));

jest.mock('./QuizModule', () => function MockQuizModule() {
  return <div data-testid="mock-quiz-module" />;
});

const renderVerbs = (lang = 'en') => {
  localStorage.setItem('appLanguage', lang);
  return render(
    <LanguageProvider>
      <IrregularVerbs />
    </LanguageProvider>
  );
};

describe('IrregularVerbs data and UI', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  afterEach(() => {
    localStorage.clear();
  });

  test('preserves all 130 verbs, counts, boundary entries, and provides 390 EN/TR translations', () => {
    expect(irregularVerbsData).toHaveLength(130);
    expect(irregularVerbsData.filter((v) => Boolean(v.dialogueCore))).toHaveLength(55);
    expect(irregularVerbsData.filter((v) => Boolean(v.freq))).toHaveLength(107);

    irregularVerbsData.forEach((verb) => {
      expect(verb.ex).toBeDefined();
      expect(verb.exEn).toBeDefined();
      expect(verb.exTr).toBeDefined();

      ['pres', 'imp', 'perf'].forEach((tense) => {
        expect(typeof verb.ex[tense]).toBe('string');
        expect(verb.ex[tense].trim().length).toBeGreaterThan(0);

        expect(typeof verb.exEn[tense]).toBe('string');
        expect(verb.exEn[tense].trim().length).toBeGreaterThan(0);

        expect(typeof verb.exTr[tense]).toBe('string');
        expect(verb.exTr[tense].trim().length).toBeGreaterThan(0);
      });
    });

    const plegen = irregularVerbsData.find((v) => v.inf === 'plegen');
    expect(plegen).toBeDefined();
    expect(plegen.perf).toBe('---');
    expect(plegen.ex.perf).toBe('---');
    expect(plegen.exEn.perf).toBe('---');
    expect(plegen.exTr.perf).toBe('---');

    const zullen = irregularVerbsData.find((v) => v.inf === 'zullen');
    expect(zullen).toBeDefined();
    expect(zullen.perf).toBe('---');
    expect(zullen.aux).toBe('-');
    expect(zullen.ex.perf).toBe('Geen perfectum vorm.');
    expect(zullen.exEn.perf).toBe('No perfect tense form.');
    expect(zullen.exTr.perf).toBe('Perfectum çekimi yoktur.');

    const jagen = irregularVerbsData.find((v) => v.inf === 'jagen');
    expect(jagen).toBeDefined();
    expect(JSON.stringify(jagen)).toContain('jaagt');
    expect(JSON.stringify(jagen)).not.toContain('jagt');
  });

  test('keeps h3 text purely as the verb infinitive and places speakDutch button outside h3', () => {
    renderVerbs('en');

    const headings = screen.getAllByRole('heading', { level: 3 });
    expect(headings).toHaveLength(130);
    expect(headings[0].textContent.trim()).toBe('aandoen');
    expect(headings[0].querySelector('button')).toBeNull();

    const pinButtons = screen.getAllByTitle('Pin to top');
    expect(pinButtons).toHaveLength(130);

    fireEvent.click(screen.getByRole('button', { name: 'Listen to aandoen forms' }));
    expect(speakDutch).toHaveBeenCalledWith('aandoen, deed aan, deden aan, aangedaan');
  });

  test('speaks only verb.inf for boundary verbs without perfectum and omits example audio on non-speakable perf rows', () => {
    renderVerbs('en');

    const searchInput = screen.getByPlaceholderText(/Search by Dutch/i);
    fireEvent.change(searchInput, { target: { value: 'plegen' } });

    fireEvent.click(screen.getByRole('button', { name: 'Listen to plegen forms' }));
    expect(speakDutch).toHaveBeenCalledWith('plegen');

    expect(screen.getByRole('button', { name: 'Listen: Hij pleegt vroeg op te staan.' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Listen: Hij placht vaak te wandelen.' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Listen: ---' })).toBeNull();

    fireEvent.change(searchInput, { target: { value: 'zullen' } });
    fireEvent.click(screen.getByRole('button', { name: 'Listen to zullen forms' }));
    expect(speakDutch).toHaveBeenCalledWith('zullen');
    expect(screen.queryByRole('button', { name: 'Listen: Geen perfectum vorm.' })).toBeNull();
    expect(screen.getByText('No perfect tense form.')).toBeInTheDocument();
  });

  test('plays example sentence audio on click and renders active language translations (EN / TR)', () => {
    const { unmount } = renderVerbs('en');

    const searchInput = screen.getByPlaceholderText(/Search by Dutch/i);
    fireEvent.change(searchInput, { target: { value: 'aandoen' } });

    expect(screen.getByText('I put on a coat.')).toBeInTheDocument();
    expect(screen.getByText('He put on a coat.')).toBeInTheDocument();
    expect(screen.getByText('I have put on a coat.')).toBeInTheDocument();
    expect(screen.queryByText('Bir ceket giyiyorum.')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Listen: Ik doe een jas aan.' }));
    expect(speakDutch).toHaveBeenCalledWith('Ik doe een jas aan.');

    unmount();

    renderVerbs('tr');
    const trSearch = screen.getByPlaceholderText(/Hollandaca, İngilizce veya Türkçe ara/i);
    fireEvent.change(trSearch, { target: { value: 'zullen' } });

    expect(screen.getByText('Seni yarın arayacağım.')).toBeInTheDocument();
    expect(screen.getByText('Perfectum çekimi yoktur.')).toBeInTheDocument();
    expect(screen.queryByText('No perfect tense form.')).toBeNull();
  });
});

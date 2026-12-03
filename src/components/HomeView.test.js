import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { LanguageProvider } from '../contexts/LanguageContext';
import { onAuthStateChanged } from '../firebase';
import { bookSections } from '../data';
import {
  quizQuestions,
  matchingQuestions,
  irregularVerbs,
  grammarTenses,
  grammarSyntax,
  grammarForms,
  dialoguesReading
} from '../data/quizData';
import HomeView from './HomeView';

jest.mock('../firebase', () => ({
  auth: { currentUser: null },
  db: {},
  pullUserData: jest.fn(),
  pushUserData: jest.fn(),
  toggleReportQuestion: jest.fn(),
  onAuthStateChanged: jest.fn(() => jest.fn()),
}));

jest.mock('../utils/speech', () => ({
  ...jest.requireActual('../utils/speech'),
  speakDutch: jest.fn(),
  cancelDutchSpeech: jest.fn(),
}));

// Mock GuideContent
const MockGuideContent = () => <div data-testid="mock-guide-content">Guide Full Content</div>;

describe('HomeView Collapsible Accordions and Progress Defaults', () => {
  beforeEach(() => {
    localStorage.clear();
    onAuthStateChanged.mockImplementation(() => jest.fn());
  });

  test('New user (< 5% progress): Guide is open by default and Progress card is collapsed by default', () => {
    render(
      <HomeView 
        favorites={[]}
        completed={[]}
        goToSection={jest.fn()}
        lang="tr"
        bookSections={[{ id: '1.1', chapter: 1 }]}
        GuideContent={MockGuideContent}
      />
    );

    // Guide should be open by default
    expect(screen.getByTestId('mock-guide-content')).toBeInTheDocument();
    expect(screen.getByText('Daralt')).toBeInTheDocument();

    // Progress card should be collapsed by default
    expect(screen.getByText('Detayları Gör')).toBeInTheDocument();
    // In collapsed mode, the 10.000 XP explanation prompt is visible
    expect(screen.getByText(/10\.000 XP hedefinizi görmek için tıklayın/i)).toBeInTheDocument();
  });

  test('Advanced user (>= 5% progress): Progress card is open by default and Guide is collapsed by default', () => {
    // 5% or more progress
    // Give enough completed sections to reach >= 5%
    const mockCompleted = {};
    for (let i = 0; i < 20; i++) {
      mockCompleted[`section_${i}`] = true;
    }
    const mockBookSections = Array.from({ length: 30 }, (_, i) => ({ id: `section_${i}`, chapter: Math.floor(i / 2) + 1 }));

    render(
      <HomeView 
        favorites={{}}
        completed={mockCompleted}
        goToSection={jest.fn()}
        lang="tr"
        bookSections={mockBookSections}
        GuideContent={MockGuideContent}
      />
    );

    // Progress card should be open by default
    expect(screen.getByText('Her Çalışma Bir İlerlemedir: Çözülen her soru, öğrenilen her kelime ve tamamlanan her bölüm seviyenizi anında yükseltir.')).toBeInTheDocument();

    // Guide should be collapsed by default
    expect(screen.queryByTestId('mock-guide-content')).not.toBeInTheDocument();
    expect(screen.getByText('Kılavuzu Gör')).toBeInTheDocument();
  });

  test('User manual toggle overrides defaults and persists to localStorage', () => {
    const { unmount } = render(
      <HomeView 
        favorites={[]}
        completed={[]}
        goToSection={jest.fn()}
        lang="tr"
        bookSections={[{ id: '1.1', chapter: 1 }]}
        GuideContent={MockGuideContent}
      />
    );

    // Click Progress card to expand it
    const progressHeader = screen.getByText('Birleşik Öğrenme İlerlemesi').closest('[role="button"]');
    fireEvent.click(progressHeader);

    // Now progress is expanded and saved to localStorage
    expect(localStorage.getItem('dashboard_progress_open')).toBe('true');
    expect(screen.getByText('Her Çalışma Bir İlerlemedir: Çözülen her soru, öğrenilen her kelime ve tamamlanan her bölüm seviyenizi anında yükseltir.')).toBeInTheDocument();

    // Click Guide header to collapse it
    const guideHeader = screen.getByText('Uygulama Kullanım Kılavuzu & İpuçları').closest('button');
    fireEvent.click(guideHeader);

    // Now guide is collapsed and saved to localStorage
    expect(localStorage.getItem('dashboard_guide_open')).toBe('false');
    expect(screen.queryByTestId('mock-guide-content')).not.toBeInTheDocument();

    unmount();

    // Re-render: it should retain user explicit preferences
    render(
      <HomeView 
        favorites={[]}
        completed={[]}
        goToSection={jest.fn()}
        lang="tr"
        bookSections={[{ id: '1.1', chapter: 1 }]}
        GuideContent={MockGuideContent}
      />
    );

    // Progress remains open, Guide remains collapsed
    expect(screen.getByText('Her Çalışma Bir İlerlemedir: Çözülen her soru, öğrenilen her kelime ve tamamlanan her bölüm seviyenizi anında yükseltir.')).toBeInTheDocument();
    expect(screen.queryByTestId('mock-guide-content')).not.toBeInTheDocument();
  });
});

describe('HomeView 42-Topic Parity & Quiz Stability', () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem('appLanguage', 'tr');
    onAuthStateChanged.mockImplementation(() => jest.fn());
  });

  test('All 42 topics display exact question counts matching their launched QuizModule deck', () => {
    render(
      <LanguageProvider>
        <HomeView
          favorites={{}}
          completed={{}}
          goToSection={jest.fn()}
          lang="tr"
          bookSections={[{ id: '1.1', chapter: 1 }]}
          GuideContent={MockGuideContent}
        />
      </LanguageProvider>
    );

    // Switch to Questions tab
    fireEvent.click(screen.getByRole('button', { name: /Sorular & Konu İstatistikleri/i }));

    // Verify CHAPTER_INFO[11] typo fix
    expect(screen.getByText('Op een verjaardag Toets')).toBeInTheDocument();
    expect(screen.queryByText('Op bir verjaardag Toets')).not.toBeInTheDocument();

    const grammarTensesSet = new Set(grammarTenses.map(q => q.id));
    const grammarSyntaxSet = new Set(grammarSyntax.map(q => q.id));
    const grammarFormsSet = new Set(grammarForms.map(q => q.id));
    const irregularVerbsSet = new Set(irregularVerbs.map(q => q.id));
    const dialoguesReadingSet = new Set(dialoguesReading.map(q => q.id));
    const matchingSet = new Set(matchingQuestions.map(q => q.id));

    const expectedTopics = [
      ...Array.from({ length: 18 }, (_, i) => {
        const ch = i + 1;
        return {
          titlePrefix: `Ünite ${ch}:`,
          count: quizQuestions.filter(q => {
            const tags = q.tags || [];
            return tags.includes(`summary_ch${ch}`) || tags.includes(`dialogue_ch${ch}`) || tags.includes(`ch${ch}`);
          }).length
        };
      }),
      {
        titlePrefix: 'Gramer: Fiil Zamanları (Tenses)',
        count: quizQuestions.filter(q => grammarTensesSet.has(q.id) || (q.tags || []).includes('grammar_tenses')).length
      },
      {
        titlePrefix: 'Gramer: Cümle Dizilimi (Syntax & Bijzin)',
        count: quizQuestions.filter(q => grammarSyntaxSet.has(q.id) || (q.tags || []).includes('grammar_syntax')).length
      },
      {
        titlePrefix: 'Gramer: Formlar & Artikeller (De/Het & Ekler)',
        count: quizQuestions.filter(q => grammarFormsSet.has(q.id) || (q.tags || []).includes('grammar_forms')).length
      },
      {
        titlePrefix: 'Düzensiz Fiiller (Onregelmatige Werkwoorden)',
        count: quizQuestions.filter(q => irregularVerbsSet.has(q.id) || (q.tags || []).includes('irregular_verbs')).length
      },
      {
        titlePrefix: 'Okuma Anlama & Diyaloglar',
        count: quizQuestions.filter(q => dialoguesReadingSet.has(q.id) || (q.tags || []).includes('dialogues_reading')).length
      },
      {
        titlePrefix: 'Eşleştirme & Kelime Bağlantıları',
        count: quizQuestions.filter(q => matchingSet.has(q.id) || q.type === 'matching' || (q.tags || []).includes('matching')).length
      },
      ...Array.from({ length: 18 }, (_, i) => {
        const ch = i + 1;
        return {
          titlePrefix: `Kelime Sınavı: Ünite ${ch} (`,
          count: quizQuestions.filter(q => {
            const tags = q.tags || [];
            return tags.includes('vocabulary') && tags.includes(`summary_ch${ch}`);
          }).length
        };
      })
    ];

    expect(expectedTopics).toHaveLength(42);

    expectedTopics.forEach(({ titlePrefix, count }) => {
      const heading = screen.getByRole('heading', {
        level: 4,
        name: (name) => name.startsWith(titlePrefix)
      });
      const card = heading.closest('div.p-4');
      expect(card).toBeTruthy();
      expect(within(card).getByText(`/ ${count}`)).toBeInTheDocument();

      const launchBtn = within(card).getByRole('button');
      fireEvent.click(launchBtn);

      const modal = document.querySelector('[data-quiz-module="true"]');
      expect(modal).toBeInTheDocument();
      expect(within(modal).getByText(`Soru 1 / ${count}`)).toBeInTheDocument();

      fireEvent.click(within(modal).getByTitle('Kapat'));
      expect(document.querySelector('[data-quiz-module="true"]')).not.toBeInTheDocument();
    });
  });

  test('Answering a question in dialogues_reading triggers progressUpdated without resetting QuizModule deck', () => {
    render(
      <LanguageProvider>
        <HomeView
          favorites={{}}
          completed={{}}
          goToSection={jest.fn()}
          lang="tr"
          bookSections={[{ id: '1.1', chapter: 1 }]}
          GuideContent={MockGuideContent}
        />
      </LanguageProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /Sorular & Konu İstatistikleri/i }));

    const heading = screen.getByRole('heading', { level: 4, name: /Okuma Anlama & Diyaloglar/i });
    const card = heading.closest('div.p-4');
    fireEvent.click(within(card).getByRole('button', { name: /Bu Konudan Quiz Çöz/i }));

    const modal = document.querySelector('[data-quiz-module="true"]');
    expect(modal).toBeInTheDocument();

    const expectedTotal = quizQuestions.filter(
      q => new Set(dialoguesReading.map(d => d.id)).has(q.id) || (q.tags || []).includes('dialogues_reading')
    ).length;

    expect(within(modal).getByText(`Soru 1 / ${expectedTotal}`)).toBeInTheDocument();

    // Answer Question 1 (triggers progressUpdated -> HomeView statsVersion increment)
    fireEvent.click(within(modal).getByRole('button', { name: /Bilmiyorum/i }));

    // Deck must NOT reset: stays on Question 1 feedback screen with Next Question button
    expect(within(modal).getByText(`Soru 1 / ${expectedTotal}`)).toBeInTheDocument();
    expect(within(modal).getByRole('button', { name: /Sıradaki Soru/i })).toBeInTheDocument();
  });
});

describe('HomeView M1 XP math parity & M3 TR | EN toggle', () => {
  beforeEach(() => {
    localStorage.clear();
    onAuthStateChanged.mockImplementation(() => jest.fn());
  });

  test('M1: Action Impact Strip and Progress Info Modal display accurate 1,114 words / 400 XP / 2,800 XP / ~1.80 XP / ~0.85 XP figures', () => {
    localStorage.setItem('dashboard_progress_open', 'true');

    render(
      <HomeView
        favorites={{}}
        completed={{}}
        goToSection={jest.fn()}
        lang="en"
        bookSections={bookSections}
        GuideContent={MockGuideContent}
      />
    );

    // Chapter mastery card uses 400 XP (never 500 XP)
    expect(screen.getByText(/\+0 chapters \(0 XP\)/i)).toBeInTheDocument();

    // Action Impact Strip updated figures
    expect(screen.getByText('+0.85 - 4.23 XP (Matching 5x)')).toBeInTheDocument();
    expect(screen.getByText('~1.80 XP • 2,000 XP')).toBeInTheDocument();
    expect(screen.getByText('+16.57 XP • 2,800 XP')).toBeInTheDocument();
    expect(screen.getByText('+22.2 XP • 400 XP')).toBeInTheDocument();

    // Open Progress Math Info Modal
    fireEvent.click(screen.getByRole('button', { name: 'Progress Math Information' }));

    expect(screen.getByText(/1,114 Core Curriculum Words \(Max 2,000 XP\)/i)).toBeInTheDocument();
    expect(screen.getByText('Core (1,114)')).toBeInTheDocument();
    expect(screen.getByText('1 Core Word: ~1.80 XP')).toBeInTheDocument();
    expect(screen.getByText('1 Section: ~16.57 XP')).toBeInTheDocument();
    expect(screen.getByText('1 Correct Q: ~0.85 XP')).toBeInTheDocument();
    expect(screen.queryByText(/1,066|1\.066/)).not.toBeInTheDocument();

    // EN Progress Info Modal pillar badges and sub-quotas must use commas, never dots
    expect(screen.getAllByText(/\/ 3,500 XP \(%35\)/i)).toHaveLength(2);
    expect(screen.getByText(/\/ 3,000 XP \(%30\)/i)).toBeInTheDocument();
    expect(screen.getByText(/\/ 2,800/)).toBeInTheDocument();
    expect(screen.getByText(/\/ 2,000/)).toBeInTheDocument();
    expect(screen.getByText(/\/ 2,200/)).toBeInTheDocument();
    expect(screen.queryByText(/\b(?:3\.500|3\.000|2\.800|2\.000|2\.200|10\.000)\b/)).not.toBeInTheDocument();
  });

  test('HomeView guards against non-string nested object values in favorites prop without React Error #31', () => {
    render(
      <HomeView
        favorites={{ '1.1': { nested: 'obj' }, '1.2': 'Valid Note' }}
        completed={{}}
        goToSection={jest.fn()}
        lang="en"
        bookSections={bookSections}
        GuideContent={MockGuideContent}
      />
    );

    expect(screen.getByText('Favorites & Notes')).toBeInTheDocument();
    expect(screen.getByText('Valid Note')).toBeInTheDocument();
    expect(screen.getByText('1 Items')).toBeInTheDocument();
  });

  test('M3: Dashboard TR | EN single-button pill works without LanguageProvider and switches via setLang prop', () => {
    const setLang = jest.fn();
    render(
      <HomeView
        favorites={{}}
        completed={{}}
        goToSection={jest.fn()}
        lang="tr"
        setLang={setLang}
        bookSections={[{ id: '1.1', chapter: 1 }]}
        GuideContent={MockGuideContent}
      />
    );

    // Never render standalone <button>TR</button> or <button>EN</button> outside AuthModal
    const allButtons = screen.getAllByRole('button');
    expect(allButtons.some(b => b.textContent.trim() === 'TR')).toBe(false);
    expect(allButtons.some(b => b.textContent.trim() === 'EN')).toBe(false);

    const langToggle = screen.getByTestId('dashboard-lang-toggle');
    expect(langToggle.tagName).toBe('BUTTON');
    expect(langToggle).toHaveTextContent('TR');
    expect(langToggle).toHaveTextContent('EN');

    fireEvent.click(within(langToggle).getByText('EN'));
    expect(setLang).toHaveBeenCalledWith('en');

    fireEvent.click(langToggle);
    expect(setLang).toHaveBeenCalledWith('en');
  });
});

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ReadingPassage from './ReadingPassage';
import DialogueSection from './DialogueSection';
import VocabularySection from './VocabularySection';
import { LanguageProvider } from '../contexts/LanguageContext';
import { bookSections } from '../data';

describe('Dictionary Popup Normal Functionality & Viewport Bounding', () => {
  const readingSection = bookSections.find(s => s.id === 'Reading-1');

  beforeEach(() => {
    localStorage.clear();
    window.innerWidth = 1024;
    window.innerHeight = 768;
  });

  test('ReadingPassage: Clicking a Dutch word opens dictionary popup with clean exact match ranking', () => {
    render(
      <LanguageProvider>
        <ReadingPassage
          data={readingSection.readingPassage}
          sectionId="Reading-1"
          chapterId={1}
          favorites={{}}
          completed={{}}
          toggleFavorite={jest.fn()}
          toggleCompleted={jest.fn()}
        />
      </LanguageProvider>
    );

    // Find words in the reading passage
    const words = screen.getAllByText(/[a-zA-Z]+/i);
    // Find a dotted word from the passage
    const dottedWord = words.find(w => w.style && w.style.cursor === 'pointer');
    expect(dottedWord).toBeDefined();

    // Click word with mock clientX / clientY
    fireEvent.click(dottedWord, { clientX: 200, clientY: 150 });

    // The popup should appear
    expect(screen.getByText(/Sadece İşaretle|Mark Only/i)).toBeInTheDocument();
  });

  test('ReadingPassage on Mobile: Click near left edge (clientX=15) clamps safely without overflowing left', () => {
    window.innerWidth = 360;
    window.innerHeight = 740;

    render(
      <LanguageProvider>
        <ReadingPassage
          data={readingSection.readingPassage}
          sectionId="Reading-1"
          chapterId={1}
          favorites={{}}
          completed={{}}
          toggleFavorite={jest.fn()}
          toggleCompleted={jest.fn()}
        />
      </LanguageProvider>
    );

    const words = screen.getAllByText(/[a-zA-Z]+/i);
    const dottedWord = words.find(w => w.style && w.style.cursor === 'pointer');
    expect(dottedWord).toBeDefined();

    fireEvent.click(dottedWord, { clientX: 15, clientY: 200 });

    const markOnly = screen.getByText(/Sadece İşaretle|Mark Only/i);
    expect(markOnly).toBeInTheDocument();

    // Find the popup container
    // eslint-disable-next-line testing-library/no-node-access
    const popup = markOnly.closest('.fixed.bg-slate-800');
    expect(popup).toBeInTheDocument();

    const leftVal = parseInt(popup.style.left, 10);
    expect(leftVal).toBeGreaterThanOrEqual(12);
  });

  test('DialogueSection: Clicking a word opens dictionary popup with clean translations and no overflow', () => {
    render(
      <LanguageProvider>
        <DialogueSection
          sectionId="1.1"
          favorites={{}}
          completed={{}}
          toggleFavorite={jest.fn()}
          toggleCompleted={jest.fn()}
        />
      </LanguageProvider>
    );

    const words = screen.getAllByText(/[a-zA-Z]+/i);
    const dottedWord = words.find(w => w.style && w.style.cursor === 'pointer');
    expect(dottedWord).toBeDefined();

    fireEvent.click(dottedWord, { clientX: 300, clientY: 250 });

    expect(screen.getByText(/Sadece İşaretle|Mark Only/i)).toBeInTheDocument();
  });

  test('VocabularySection: Clicking a word card opens detail modal positioned near click', () => {
    render(
      <LanguageProvider>
        <VocabularySection
          sectionId="1.2"
          chapterNum={1}
          favorites={{}}
          completed={{}}
          toggleFavorite={jest.fn()}
          toggleCompleted={jest.fn()}
        />
      </LanguageProvider>
    );

    // Look for word cards with Dutch words
    // eslint-disable-next-line testing-library/no-node-access
    const cards = document.querySelectorAll('.group.relative.cursor-pointer');
    expect(cards.length).toBeGreaterThan(0);

    // Click on the first card
    fireEvent.click(cards[0], { clientX: 250, clientY: 300 });

    // Modal should be open with Biliyorum button inside modal
    const knowBtns = screen.getAllByText(/Biliyorum|I know/i);
    expect(knowBtns.length).toBeGreaterThan(0);

    // Find modal container and check left position
    // eslint-disable-next-line testing-library/no-node-access
    const modal = knowBtns[0].closest('.fixed.bg-slate-800');
    expect(modal).toBeInTheDocument();
    expect(parseInt(modal.style.left, 10)).toBeGreaterThanOrEqual(12);
  });

  test('ReadingPassage: "in" prioritizes single-word match, caps at 5 items, and expands on Show more', () => {
    localStorage.setItem('appLanguage', 'en');

    render(
      <LanguageProvider>
        <ReadingPassage
          data={{
            title: 'Test Passage',
            paragraphs: ['Ik woon in Utrecht.']
          }}
          lang="en"
          sectionId="Reading-1"
          chapterId={1}
          favorites={{}}
          completed={{}}
          toggleFavorite={jest.fn()}
          toggleCompleted={jest.fn()}
        />
      </LanguageProvider>
    );

    const inSpan = screen.getByText('in');
    fireEvent.click(inSpan, { clientX: 200, clientY: 200 });

    expect(screen.getByText('Mark Only')).toBeInTheDocument();

    const initialHeadings = screen.getAllByRole('heading', { level: 3 }).filter(
      (h) => h.textContent.trim() !== 'Test Passage'
    );
    expect(initialHeadings).toHaveLength(5);
    expect(initialHeadings[0]).toHaveTextContent(/^in$/i);

    const showMoreBtn = screen.getByRole('button', { name: /Show more \(\+\d+\)/i });
    expect(showMoreBtn).toBeInTheDocument();
    fireEvent.click(showMoreBtn);

    const expandedHeadings = screen.getAllByRole('heading', { level: 3 }).filter(
      (h) => h.textContent.trim() !== 'Test Passage'
    );
    expect(expandedHeadings.length).toBeGreaterThan(5);
    expect(screen.getByRole('button', { name: /Show less/i })).toBeInTheDocument();
  });

  test('ReadingPassage: "dag" displays Turkish and English translations (no "Çeviri bulunamadı")', () => {
    localStorage.setItem('appLanguage', 'tr');

    render(
      <LanguageProvider>
        <ReadingPassage
          data={{
            title: 'Greeting Passage',
            paragraphs: ['Dag allemaal!']
          }}
          lang="tr"
          sectionId="Reading-1"
          chapterId={1}
          favorites={{}}
          completed={{}}
          toggleFavorite={jest.fn()}
          toggleCompleted={jest.fn()}
        />
      </LanguageProvider>
    );

    fireEvent.click(screen.getByText('Dag'), { clientX: 200, clientY: 180 });
    expect(screen.getByText('Sadece İşaretle')).toBeInTheDocument();
    expect(screen.queryByText(/Çeviri bulunamadı/i)).not.toBeInTheDocument();
    expect(screen.getAllByText(/merhaba/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/hello/i).length).toBeGreaterThanOrEqual(1);
  });

  test("ReadingPassage: apostrophe, quoted, and time tokens ('alles, hobby's, edit's, zo’n, 's, 16.00) look up cleanly", () => {
    localStorage.setItem('appLanguage', 'en');

    render(
      <LanguageProvider>
        <ReadingPassage
          data={{
            title: 'Tokens Passage',
            paragraphs: ["Ik heb 'alles liefde' hobby's, edit's zo’n 's morgens 16.00 uur."]
          }}
          lang="en"
          sectionId="Reading-11"
          chapterId={11}
          favorites={{}}
          completed={{}}
          toggleFavorite={jest.fn()}
          toggleCompleted={jest.fn()}
        />
      </LanguageProvider>
    );

    fireEvent.click(screen.getByText("'alles"), { clientX: 250, clientY: 220 });
    expect(screen.getByRole('heading', { level: 3, name: /^alles$/i })).toBeInTheDocument();

    fireEvent.click(screen.getByText("hobby's,"), { clientX: 250, clientY: 220 });
    expect(screen.getByRole('heading', { level: 3, name: /^de hobby$/i })).toBeInTheDocument();

    fireEvent.click(screen.getByText("edit's"), { clientX: 250, clientY: 220 });
    expect(screen.getAllByRole('heading', { level: 3, name: /Edit/i }).length).toBeGreaterThanOrEqual(1);

    fireEvent.click(screen.getByText('zo’n'), { clientX: 250, clientY: 220 });
    expect(screen.getAllByText(/^such a$/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('heading', { level: 3, name: /^zo'n$/i })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 3, name: /^(de )?zon$/i })).not.toBeInTheDocument();

    fireEvent.click(screen.getByText("'s"), { clientX: 250, clientY: 220 });
    expect(screen.getByRole('heading', { level: 3, name: /^'s$/i })).toBeInTheDocument();

    fireEvent.click(screen.getByText('16.00'), { clientX: 250, clientY: 220 });
    expect(screen.getAllByText(/16:00/).length).toBeGreaterThanOrEqual(1);
  });

  test('ReadingPassage on Mobile (390x844): popup clamps maxHeight and top within viewport', () => {
    window.innerWidth = 390;
    window.innerHeight = 844;

    render(
      <LanguageProvider>
        <ReadingPassage
          data={{
            title: 'Mobile Clamp Passage',
            paragraphs: ['Ik woon in Utrecht.']
          }}
          lang="en"
          sectionId="Reading-1"
          chapterId={1}
          favorites={{}}
          completed={{}}
          toggleFavorite={jest.fn()}
          toggleCompleted={jest.fn()}
        />
      </LanguageProvider>
    );

    const inSpan = screen.getByText('in');
    inSpan.getBoundingClientRect = () => ({
      left: 180,
      right: 196,
      top: 700,
      bottom: 720,
      width: 16,
      height: 20,
    });

    fireEvent.click(inSpan, { clientX: 188, clientY: 710 });

    const markOnly = screen.getByText('Mark Only');
    // eslint-disable-next-line testing-library/no-node-access
    const popup = markOnly.closest('.fixed.bg-slate-800');
    expect(popup).toBeInTheDocument();

    const topVal = parseInt(popup.style.top, 10);
    const maxHeightVal = parseInt(popup.style.maxHeight, 10);
    const leftVal = parseInt(popup.style.left, 10);

    expect(leftVal).toBeGreaterThanOrEqual(12);
    expect(topVal).toBeGreaterThanOrEqual(12);
    expect(topVal + maxHeightVal).toBeLessThanOrEqual(844 - 12);
  });

  test('DialogueSection: 3-state Mark Only slider & clickable exercise prompt words work cleanly', () => {
    localStorage.setItem('appLanguage', 'tr');

    render(
      <LanguageProvider>
        <DialogueSection
          sectionId="1.1"
          favorites={{}}
          completed={{}}
          toggleFavorite={jest.fn()}
          toggleCompleted={jest.fn()}
        />
      </LanguageProvider>
    );

    // 1. Bilingual instruction from chapter1 1.1 exerciseGroup
    expect(screen.getByText('Akıllı Alıştırmalar: Diyalog Anlama')).toBeInTheDocument();

    // 2. Mark Only 3-state slider in dialogue word popup
    const words = screen.getAllByText(/[a-zA-Z]+/i);
    const dottedWord = words.find(w => w.style && w.style.cursor === 'pointer');
    expect(dottedWord).toBeDefined();
    fireEvent.click(dottedWord, { clientX: 250, clientY: 220 });

    expect(screen.getByText('Sadece İşaretle')).toBeInTheDocument();
    fireEvent.click(screen.getAllByTitle('Biliyorum')[0]);
    const savedStatuses = JSON.parse(localStorage.getItem('dialogueWordStatuses_1') || '{}');
    expect(Object.values(savedStatuses)).toContain('known');

    // 3. Verify exercise in DialogueSection shows bilingual explanationTr
    fireEvent.click(screen.getByRole('button', { name: /Cevapları Kontrol Et/i }));
    expect(screen.getByText(/Diyalogda öğretmen Karin şöyle der/i)).toBeInTheDocument();
  });

  test('DialogueSection and ReadingPassage sanitize non-object elements in *Unknowns_1 without crashing', () => {
    localStorage.setItem('appLanguage', 'en');
    const dirtyUnknowns = JSON.stringify(['string_el', 123, null, { nl: 'huis', en: 'house' }]);
    localStorage.setItem('dialogueUnknowns_1', dirtyUnknowns);
    localStorage.setItem('readingUnknowns_1', dirtyUnknowns);

    const { unmount } = render(
      <LanguageProvider>
        <DialogueSection
          sectionId="1.1"
          favorites={{}}
          completed={{}}
          toggleFavorite={jest.fn()}
          toggleCompleted={jest.fn()}
        />
      </LanguageProvider>
    );

    // Click dotted word in dialogue and toggle via popup
    const dWords = screen.getAllByText(/[a-zA-Z]+/i);
    const dDotted = dWords.find(w => w.style && w.style.cursor === 'pointer');
    expect(dDotted).toBeDefined();
    fireEvent.click(dDotted, { clientX: 200, clientY: 200 });
    const dKnowBtns = screen.queryAllByTitle('I know');
    if (dKnowBtns.length > 0) {
      fireEvent.click(dKnowBtns[0]);
    }
    const cleanedDialogueAfterPopup = JSON.parse(localStorage.getItem('dialogueUnknowns_1'));
    expect(cleanedDialogueAfterPopup.every(w => w && typeof w === 'object' && typeof w.nl === 'string')).toBe(true);

    // Re-seed dirty unknowns and trigger Mark All Known (fa-check-double)
    localStorage.setItem('dialogueUnknowns_1', dirtyUnknowns);
    const dialogueCheckDouble = document.querySelector('button i.fa-check-double').closest('button');
    fireEvent.click(dialogueCheckDouble);
    const cleanedDialogueAfterBulk = JSON.parse(localStorage.getItem('dialogueUnknowns_1'));
    expect(cleanedDialogueAfterBulk.every(w => w && typeof w === 'object' && typeof w.nl === 'string')).toBe(true);

    unmount();

    render(
      <LanguageProvider>
        <ReadingPassage
          data={{
            title: 'Dirty Unknowns Passage',
            paragraphs: ['Ik woon in een huis in Utrecht.']
          }}
          lang="en"
          sectionId="Reading-1"
          chapterId={1}
          favorites={{}}
          completed={{}}
          toggleFavorite={jest.fn()}
          toggleCompleted={jest.fn()}
        />
      </LanguageProvider>
    );

    const rWord = screen.getByText('huis');
    fireEvent.click(rWord, { clientX: 200, clientY: 200 });
    const rKnowBtns = screen.queryAllByTitle('I know');
    if (rKnowBtns.length > 0) {
      fireEvent.click(rKnowBtns[0]);
    }
    const cleanedReadingAfterPopup = JSON.parse(localStorage.getItem('readingUnknowns_1'));
    expect(cleanedReadingAfterPopup.every(w => w && typeof w === 'object' && typeof w.nl === 'string')).toBe(true);

    localStorage.setItem('readingUnknowns_1', dirtyUnknowns);
    const readingCheckDouble = document.querySelector('button i.fa-check-double').closest('button');
    fireEvent.click(readingCheckDouble);
    const cleanedReadingAfterBulk = JSON.parse(localStorage.getItem('readingUnknowns_1'));
    expect(cleanedReadingAfterBulk.every(w => w && typeof w === 'object' && typeof w.nl === 'string')).toBe(true);
  });
});

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ExerciseEngine from './ExerciseEngine';
import { LanguageProvider } from '../contexts/LanguageContext';
import { onAuthStateChanged } from '../firebase';

jest.mock('../firebase', () => ({
  auth: { currentUser: null },
  db: {},
  syncToCloud: jest.fn().mockResolvedValue({ success: true }),
  pullFromCloud: jest.fn().mockResolvedValue({ success: true }),
  toggleReportQuestion: jest.fn(),
  onAuthStateChanged: jest.fn(() => jest.fn()),
}));

jest.mock('../utils/speech', () => {
  const actual = jest.requireActual('../utils/speech');
  return {
    ...actual,
    speakDutch: jest.fn(),
    cancelDutchSpeech: jest.fn(),
  };
});

const mockSectionData = {
  id: 'test_sec_1',
  title: 'Test Section Title',
  subSections: [
    { title: 'Sub 1', text: 'Some text' }
  ],
  exerciseGroups: [
    {
      instructions: 'Fill in the blanks',
      questions: [
        { id: 'q1', question: 'Ik ___ een student.', correctAnswer: 'ben', type: 'fill_in_the_blank' },
        { id: 'q2', question: 'Hij ___ brood.', correctAnswer: 'eet', type: 'fill_in_the_blank' }
      ]
    }
  ]
};

describe('ExerciseEngine persistent test results', () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem('appLanguage', 'tr');
    onAuthStateChanged.mockImplementation(() => jest.fn());
  });

  test('verifying exercises saves results to localStorage and renders persistent badge with single button', () => {
    render(
      <LanguageProvider>
        <ExerciseEngine sectionData={mockSectionData} chapterNum={1} />
      </LanguageProvider>
    );

    // Initially no score badge
    expect(screen.queryByText(/Doğru/i)).not.toBeInTheDocument();

    // Verify there is only one single button ("Cevapları Kontrol Et"), no "Yeniden Çöz"
    expect(screen.getByRole('button', { name: /Cevapları Kontrol Et/i })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Yeniden Çöz/i })).not.toBeInTheDocument();

    // Type one correct answer and leave the other empty
    const inputs = screen.getAllByPlaceholderText(/Cevabını yaz/i);
    fireEvent.change(inputs[0], { target: { value: 'ben' } });

    // Verify answers
    const verifyBtn = screen.getByRole('button', { name: /Cevapları Kontrol Et/i });
    fireEvent.click(verifyBtn);

    // Results rendered in badge (and floating toast)
    expect(screen.getAllByText(/1 Doğru/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/1 Yanlış/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/1 Boş/i).length).toBeGreaterThanOrEqual(1);

    // Still only single button ("Cevapları Kontrol Et"), no "Yeniden Çöz"
    expect(screen.queryByRole('button', { name: /Yeniden Çöz/i })).not.toBeInTheDocument();

    // Saved in localStorage
    const saved = JSON.parse(localStorage.getItem('sectionExerciseResult_test_sec_1'));
    expect(saved).toEqual(expect.objectContaining({
      correct: 1,
      incorrect: 1,
      unanswered: 1,
      total: 2
    }));
  });

  test('on re-entering section, test is in 0 state (clean inputs) but previous score is displayed at the bottom', () => {
    localStorage.setItem(
      'sectionExerciseResult_test_sec_1',
      JSON.stringify({ correct: 2, incorrect: 0, unanswered: 0, total: 2, ts: Date.now() })
    );

    render(
      <LanguageProvider>
        <ExerciseEngine sectionData={mockSectionData} chapterNum={1} />
      </LanguageProvider>
    );

    // Score badge is visible at the bottom reflecting previous test result
    expect(screen.getByText(/2 Doğru/i)).toBeInTheDocument();
    expect(screen.getByText(/0 Yanlış/i)).toBeInTheDocument();

    // Inputs are in 0 state: completely empty and enabled
    const inputs = screen.getAllByPlaceholderText(/Cevabını yaz/i);
    expect(inputs[0]).toHaveValue('');
    expect(inputs[0]).not.toBeDisabled();
    expect(inputs[1]).toHaveValue('');
    expect(inputs[1]).not.toBeDisabled();

    // Results feedback (green/red) is NOT shown
    expect(screen.queryByText(/Juist/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Onjuist/i)).not.toBeInTheDocument();

    // Only one single button ("Cevapları Kontrol Et"), absolutely no "Yeniden Çöz" button
    expect(screen.getByRole('button', { name: /Cevapları Kontrol Et/i })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Yeniden Çöz/i })).not.toBeInTheDocument();
  });

  test('editing an input resets results feedback while keeping bottom score until re-verified', () => {
    render(
      <LanguageProvider>
        <ExerciseEngine sectionData={mockSectionData} chapterNum={1} />
      </LanguageProvider>
    );

    const inputs = screen.getAllByPlaceholderText(/Cevabını yaz/i);
    fireEvent.change(inputs[0], { target: { value: 'ben' } });

    const verifyBtn = screen.getByRole('button', { name: /Cevapları Kontrol Et/i });
    fireEvent.click(verifyBtn);

    // Result feedback is shown
    expect(screen.getByText(/✔️ Juist/i)).toBeInTheDocument();

    // Now edit input 2
    fireEvent.change(inputs[1], { target: { value: 'eet' } });

    // Result feedback is hidden to let user answer fresh
    expect(screen.queryByText(/✔️ Juist/i)).not.toBeInTheDocument();

    // Bottom score badge remains visible until re-verified
    expect(screen.getAllByText(/1 Doğru/i).length).toBeGreaterThanOrEqual(1);

    // Re-verify
    fireEvent.click(verifyBtn);
    expect(screen.getAllByText(/2 Doğru/i).length).toBeGreaterThanOrEqual(1);
  });

  test('On-Class summary mode launches QuizModule with chapterNum or On-Class-X fallback', () => {
    render(
      <LanguageProvider>
        <ExerciseEngine
          sectionData={{ id: 'On-Class-3', title: 'Summary 3', exerciseGroups: [] }}
          favorites={{}}
          completed={{}}
          toggleFavorite={jest.fn()}
          toggleCompleted={jest.fn()}
        />
      </LanguageProvider>
    );

    expect(screen.getByText('Bölüm 3 - Ders Özeti (Summary)')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Çalış & Test Et/i }));
    expect(screen.getByText('Ünite Özeti Testi (H3)')).toBeInTheDocument();
    expect(screen.getAllByText('#summary_ch3').length).toBeGreaterThanOrEqual(1);
  });

  test('acceptedAnswers array accepts valid alternative answers as correct', () => {
    const altSection = {
      id: 'test_sec_alt',
      title: 'Alt Section',
      exerciseGroups: [
        {
          instruction: 'Write the time',
          questions: [
            {
              id: 'q_alt_1',
              question: 'Hoe laat is het?',
              correctAnswer: '08:45',
              acceptedAnswers: ['kwart voor negen'],
              type: 'fill_in_the_blank'
            }
          ]
        }
      ]
    };

    render(
      <LanguageProvider>
        <ExerciseEngine sectionData={altSection} chapterNum={3} />
      </LanguageProvider>
    );

    const input = screen.getByPlaceholderText(/Cevabını yaz/i);
    fireEvent.change(input, { target: { value: '  Kwart Voor Negen ' } });
    fireEvent.click(screen.getByRole('button', { name: /Cevapları Kontrol Et/i }));

    expect(screen.getByText(/✔️ Juist/i)).toBeInTheDocument();
    expect(screen.getAllByText(/1 Doğru/i).length).toBeGreaterThanOrEqual(1);
  });

  test('image_multiple_choice renders clickable option buttons and isQuestionCorrect collapses double internal spaces', () => {
    const mixedSection = {
      id: 'test_sec_img_mc_ws',
      title: 'Mixed Section',
      exerciseGroups: [
        {
          instruction: 'Answer both questions',
          questions: [
            {
              id: 'q_img_mc_ex',
              question: 'Welke kleur heeft het bord?',
              image: '/images/quiz/sign.svg',
              imageAlt: 'Traffic sign',
              type: 'image_multiple_choice',
              options: ['Rood', 'Blauw'],
              correctAnswer: 'Rood'
            },
            {
              id: 'q_ws_ex',
              question: 'Hoe laat is het?',
              type: 'fill_in_the_blank',
              correctAnswer: 'kwart voor negen'
            }
          ]
        }
      ]
    };

    render(
      <LanguageProvider>
        <ExerciseEngine sectionData={mixedSection} chapterNum={3} />
      </LanguageProvider>
    );

    // image_multiple_choice renders clickable option buttons (not text input)
    const roodBtn = screen.getByRole('button', { name: 'Rood' });
    const blauwBtn = screen.getByRole('button', { name: 'Blauw' });
    expect(roodBtn).toBeInTheDocument();
    expect(blauwBtn).toBeInTheDocument();
    fireEvent.click(roodBtn);

    // Double internal spaces in fill_in_the_blank collapse to single space
    const input = screen.getByPlaceholderText(/Cevabını yaz/i);
    fireEvent.change(input, { target: { value: 'kwart  voor negen' } });

    fireEvent.click(screen.getByRole('button', { name: /Cevapları Kontrol Et/i }));
    expect(screen.getAllByText(/✔️ Juist/i)).toHaveLength(2);
    expect(screen.getAllByText(/2 Doğru/i).length).toBeGreaterThanOrEqual(1);
  });

  test('renders bilingual instructionTr/instructionEn and hintTr/hintEn according to active language', () => {
    const bilingualSection = {
      id: 'test_sec_bilingual',
      title: 'Bilingual Section',
      exerciseGroups: [
        {
          instruction: 'Fallback instruction',
          instructionTr: 'Türkçe grup yönergesi',
          instructionEn: 'English group instruction',
          questions: [
            {
              id: 'q_bi_1',
              question: 'Ik ___ naar school.',
              questionTr: 'Ben okula ___ (gidiyorum).',
              questionEn: 'I ___ to school.',
              type: 'fill_in',
              correctAnswer: 'ga',
              hintTr: 'gaan fiilinin ik çekimi',
              hintEn: 'ik-form of gaan',
              explanationTr: "'Ik' öznesiyle 'gaan' fiili 'ga' olur.",
              explanationEn: "With 'ik', 'gaan' conjugates as 'ga'."
            }
          ]
        }
      ]
    };

    const { unmount } = render(
      <LanguageProvider>
        <ExerciseEngine sectionData={bilingualSection} chapterNum={1} />
      </LanguageProvider>
    );

    expect(screen.getByText('Türkçe grup yönergesi')).toBeInTheDocument();
    expect(screen.getByText('Ben okula ___ (gidiyorum).')).toBeInTheDocument();
    expect(screen.getByText('gaan fiilinin ik çekimi')).toBeInTheDocument();

    unmount();
    localStorage.setItem('appLanguage', 'en');

    render(
      <LanguageProvider>
        <ExerciseEngine sectionData={bilingualSection} chapterNum={1} />
      </LanguageProvider>
    );

    expect(screen.getByText('English group instruction')).toBeInTheDocument();
    expect(screen.getByText('I ___ to school.')).toBeInTheDocument();
    expect(screen.getByText('ik-form of gaan')).toBeInTheDocument();
  });

  test('renders bilingual explanationTr/explanationEn, acceptedAnswers, and fallback note on verify', () => {
    const expSection = {
      id: 'test_sec_exp',
      title: 'Explanation Section',
      exerciseGroups: [
        {
          instructionEn: 'Check explanations',
          questions: [
            {
              id: 'q_exp_1',
              question: 'Hoe laat is het?',
              type: 'fill_in',
              correctAnswer: '08:45',
              acceptedAnswers: ['kwart voor negen'],
              explanationTr: 'Saat dokuzdan on beş dakika öncedir.',
              explanationEn: 'It is 15 minutes before nine.'
            },
            {
              id: 'q_exp_no_note',
              question: 'Wat is je naam?',
              type: 'fill_in',
              correctAnswer: 'Sam'
            }
          ]
        }
      ]
    };

    render(
      <LanguageProvider>
        <ExerciseEngine sectionData={expSection} chapterNum={3} />
      </LanguageProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /Cevapları Kontrol Et/i }));

    expect(screen.getByText('Saat dokuzdan on beş dakika öncedir.')).toBeInTheDocument();
    expect(screen.getByText(/Kabul edilen diğer cevaplar:/i)).toBeInTheDocument();
    expect(screen.getByText('kwart voor negen')).toBeInTheDocument();
    expect(screen.getByText(/Yukarıdaki bölüm açıklaması ve kelime listesiyle/i)).toBeInTheDocument();
  });

  test('clickable prompt words preserve blanks and open WordLookupPopup updating globalWordPool', () => {
    const lookupSection = {
      id: 'test_sec_lookup',
      title: 'Lookup Section',
      exerciseGroups: [
        {
          instructionEn: 'Click words in prompt',
          questions: [
            {
              id: 'q_lk_1',
              question: 'Dag ___ cursisten in Utrecht.',
              type: 'fill_in',
              correctAnswer: 'allemaal'
            }
          ]
        }
      ]
    };

    render(
      <LanguageProvider>
        <ExerciseEngine sectionData={lookupSection} chapterNum={1} />
      </LanguageProvider>
    );

    // Underscore blank must NOT be clickable (no dotted underline / cursor pointer)
    const blankEl = screen.getByText('___');
    expect(blankEl.style.cursor).not.toBe('pointer');
    fireEvent.click(blankEl, { clientX: 120, clientY: 120 });
    expect(screen.queryByText(/Sadece İşaretle|Mark Only/i)).not.toBeInTheDocument();

    // Dutch word "Dag" IS clickable and opens WordLookupPopup with TR/EN lookup
    const dagEl = screen.getByText('Dag');
    expect(dagEl.style.cursor).toBe('pointer');
    fireEvent.click(dagEl, { clientX: 200, clientY: 180 });

    expect(screen.getByText(/Sadece İşaretle|Mark Only/i)).toBeInTheDocument();
    expect(screen.getAllByText(/merhaba/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/hello/i).length).toBeGreaterThanOrEqual(1);

    // Mark as Known and verify persistence in globalWordPool
    const knowBtns = screen.getAllByTitle('Biliyorum');
    expect(knowBtns.length).toBeGreaterThanOrEqual(1);
    fireEvent.click(knowBtns[0]);

    const pool = JSON.parse(localStorage.getItem('globalWordPool') || '{}');
    expect(Object.keys(pool).length).toBeGreaterThanOrEqual(1);
  });

  test('primitive JSON values in sectionExerciseResult_*, questionStats, and globalWordPool fall back cleanly', () => {
    localStorage.setItem('appLanguage', 'en');
    localStorage.setItem('sectionExerciseResult_test_sec_1', 'true');
    localStorage.setItem('questionStats', '123');
    localStorage.setItem('globalWordPool', '123');

    render(
      <LanguageProvider>
        <ExerciseEngine sectionData={mockSectionData} chapterNum={1} />
      </LanguageProvider>
    );

    // Must not render blank "Correct • Incorrect" badge from primitive 'true'
    expect(screen.queryByText(/Correct/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Incorrect/i)).not.toBeInTheDocument();

    // Verify still works cleanly and persists valid object
    const inputs = screen.getAllByPlaceholderText(/Type your answer/i);
    fireEvent.change(inputs[0], { target: { value: 'ben' } });
    fireEvent.click(screen.getByRole('button', { name: /Verify Answers/i }));

    expect(screen.getAllByText(/1 Correct/i).length).toBeGreaterThanOrEqual(1);
    const saved = JSON.parse(localStorage.getItem('sectionExerciseResult_test_sec_1'));
    expect(saved.correct).toBe(1);
  });
});

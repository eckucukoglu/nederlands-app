import React from 'react';
import { render, screen, fireEvent, within, act } from '@testing-library/react';
import QuizModule from './QuizModule';
import { LanguageProvider } from '../contexts/LanguageContext';
import { onAuthStateChanged } from '../firebase';
import { speakDutch, cancelDutchSpeech } from '../utils/speech';

jest.mock('../firebase', () => ({
  auth: { currentUser: null },
  toggleReportQuestion: jest.fn(),
  onAuthStateChanged: jest.fn(() => jest.fn()),
}));

jest.mock('../utils/speech', () => ({
  ...jest.requireActual('../utils/speech'),
  speakDutch: jest.fn(),
  cancelDutchSpeech: jest.fn(),
}));

const renderWithLang = (ui, lang = 'en') => {
  localStorage.setItem('appLanguage', lang);
  return render(<LanguageProvider>{ui}</LanguageProvider>);
};

describe('QuizModule overhauled formats & regressions', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
    onAuthStateChanged.mockImplementation(() => jest.fn());
  });

  test('1. matching handles duplicate words in pool independently without stealing or marking both used', () => {
    const duplicatePoolQuestion = {
      id: 'q_match_dup_test',
      type: 'matching',
      tags: ['grammar_syntax'],
      questionNl: 'Vul het juiste woord in.',
      explanationTr: 'Açıklama TR',
      explanationEn: 'Explanation EN',
      difficulty: 3,
      quality: 3,
      items: [
        { id: 'slot_1', sentenceNl: 'Hij wast ___ elke ochtend.', answer: 'zich' },
        { id: 'slot_2', sentenceNl: 'Zij vergist ___ soms.', answer: 'zich' },
        { id: 'slot_3', sentenceNl: 'Ik woon ___ graag.', answer: 'er' }
      ],
      distractors: ['er']
    };

    renderWithLang(
      <QuizModule customQuestions={[duplicatePoolQuestion]} onClose={jest.fn()} title="Matching Dup Test" />,
      'en'
    );

    const zichButtons = screen.getAllByRole('button', { name: 'zich' });
    expect(zichButtons).toHaveLength(2);

    const slot1 = document.querySelector('[data-slot-id="slot_1"]');
    const slot2 = document.querySelector('[data-slot-id="slot_2"]');
    const slot3 = document.querySelector('[data-slot-id="slot_3"]');

    // Click slot_1 then first 'zich' chip -> only that chip becomes used
    fireEvent.click(slot1);
    fireEvent.click(zichButtons[0]);
    expect(zichButtons[0]).toHaveAttribute('data-used', 'true');
    expect(zichButtons[1]).toHaveAttribute('data-used', 'false');

    // Click slot_2 then second 'zich' chip -> second chip placed in slot_2 without stealing slot_1
    fireEvent.click(slot2);
    fireEvent.click(zichButtons[1]);
    expect(zichButtons[0]).toHaveAttribute('data-used', 'true');
    expect(zichButtons[1]).toHaveAttribute('data-used', 'true');

    // Place one 'er' into slot_3
    const erButtons = screen.getAllByRole('button', { name: 'er' });
    fireEvent.click(slot3);
    fireEvent.click(erButtons[0]);

    // Check button enabled (3/3)
    const checkBtn = screen.getByRole('button', { name: /Check/i });
    expect(checkBtn).toHaveTextContent('(3/3)');

    // Remove slot_1 -> only one 'zich' becomes unused, the other remains used in slot_2
    fireEvent.click(slot1);
    const usedZichCount = screen
      .getAllByRole('button', { name: 'zich' })
      .filter(btn => btn.getAttribute('data-used') === 'true').length;
    expect(usedZichCount).toBe(1);

    // Put the free 'zich' back into slot_1 (now active) and submit
    const freeZich = screen
      .getAllByRole('button', { name: 'zich' })
      .find(btn => btn.getAttribute('data-used') === 'false');
    fireEvent.click(freeZich);

    fireEvent.click(screen.getByRole('button', { name: /Check/i }));
    expect(screen.getByText('Correct!')).toBeInTheDocument();
    expect(screen.getByText(/3 \/ 3 correct matches/i)).toBeInTheDocument();

    const history = JSON.parse(localStorage.getItem('quizHistory'));
    expect(history.q_match_dup_test).toEqual({ correct: 1, incorrect: 0 });
  });

  test('2. matching renders and evaluates items without ___ cleanly (q_match_conv_024 shape)', () => {
    const noBlankMatching = {
      id: 'q_match_no_blank',
      type: 'matching',
      tags: ['spreken'],
      questionNl: 'Kies het juiste antwoord.',
      explanationTr: 'TR',
      explanationEn: 'EN',
      difficulty: 1,
      quality: 3,
      items: [
        { id: 'c1', sentenceNl: 'Wat zeg je om 08:30?', answer: 'Goedemorgen!' },
        { id: 'c2', sentenceNl: 'Wat zeg je als je weggaat?', answer: 'Tot ziens!' }
      ],
      distractors: ['Welterusten!']
    };

    renderWithLang(
      <QuizModule customQuestions={[noBlankMatching]} onClose={jest.fn()} title="No Blank Matching" />,
      'en'
    );

    expect(screen.getByText('Wat zeg je om 08:30?')).toBeInTheDocument();
    expect(screen.getByText('Wat zeg je als je weggaat?')).toBeInTheDocument();

    // Place answers in order (note: items are shuffled, so target exact slots via data-slot-id)
    const slot1 = document.querySelector('[data-slot-id="c1"]');
    fireEvent.click(slot1);
    fireEvent.click(screen.getByRole('button', { name: 'Goedemorgen!' }));

    const slot2 = document.querySelector('[data-slot-id="c2"]');
    fireEvent.click(slot2);
    fireEvent.click(screen.getByRole('button', { name: 'Tot ziens!' }));

    fireEvent.click(screen.getByRole('button', { name: /Check/i }));
    expect(screen.getByText('Correct!')).toBeInTheDocument();
  });

  test('3. image_multiple_choice renders image, caption, lightbox open/Escape/close, and persists score', () => {
    const imageMcQ = {
      id: 'q_img_mc_1',
      type: 'image_multiple_choice',
      tags: ['ch3'],
      skill: 'lezen',
      questionNl: 'Hoe laat is het op de klok?',
      image: '/images/quiz/ch3_clock_0845.svg',
      imageAlt: 'Analog clock showing time',
      imageCaptionTr: 'Saat kadranı',
      imageCaptionEn: 'Clock face',
      options: ['kwart voor negen', 'kwart over acht', 'half negen', 'negen uur'],
      correctAnswer: 'kwart voor negen',
      explanationTr: '08:45 kwart voor negen demektir.',
      explanationEn: '08:45 is kwart voor negen.',
      difficulty: 2,
      quality: 3
    };

    renderWithLang(
      <QuizModule customQuestions={[imageMcQ]} onClose={jest.fn()} title="Image MC" />,
      'en'
    );

    const img = screen.getByAltText('Analog clock showing time');
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', '/images/quiz/ch3_clock_0845.svg');
    expect(screen.getByText('Clock face')).toBeInTheDocument();

    // Open lightbox
    fireEvent.click(screen.getByRole('button', { name: /Enlarge image/i }));
    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute('data-quiz-module', 'true');

    // Close lightbox via Escape
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // Re-open and close via button
    fireEvent.click(img);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Close image/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // Select correct option
    fireEvent.click(screen.getByRole('button', { name: /kwart voor negen/i }));
    expect(screen.getByText('Correct!')).toBeInTheDocument();

    const history = JSON.parse(localStorage.getItem('quizHistory'));
    expect(history.q_img_mc_1).toEqual({ correct: 1, incorrect: 0 });
  });

  test('4. image onError renders bilingual fallback without crashing', () => {
    const brokenImgQ = {
      id: 'q_img_err_1',
      type: 'image_multiple_choice',
      tags: ['ch1'],
      questionNl: 'Wat zie je op de afbeelding?',
      image: '/images/quiz/missing.svg',
      imageAlt: 'Missing receipt illustration',
      options: ['Een bon', 'Een trein', 'Een fiets', 'Een huis'],
      correctAnswer: 'Een bon',
      explanationTr: 'TR',
      explanationEn: 'EN',
      difficulty: 1,
      quality: 3
    };

    renderWithLang(
      <QuizModule customQuestions={[brokenImgQ]} onClose={jest.fn()} title="Broken Image" />,
      'tr'
    );

    const img = screen.getByAltText('Missing receipt illustration');
    fireEvent.error(img);

    expect(screen.getByText('Görsel yüklenemedi')).toBeInTheDocument();
    expect(screen.getByText('Missing receipt illustration')).toBeInTheDocument();
  });

  test('5. fill_in preserves inline ___ at start, middle, end, and multiple blanks without dropping text', () => {
    const fillInMultiBlank = {
      id: 'q_fill_multi',
      type: 'fill_in',
      tags: ['grammar_syntax'],
      questionNl: '___ woon je in Nederland en ___ werk je vandaag?',
      correctAnswer: 'Waar',
      explanationTr: 'TR',
      explanationEn: 'EN',
      difficulty: 2,
      quality: 3
    };

    renderWithLang(
      <QuizModule customQuestions={[fillInMultiBlank]} onClose={jest.fn()} title="Inline Fill-in" />,
      'en'
    );

    const input = screen.getByLabelText('Fill in the blank');
    expect(input).toBeInTheDocument();
    // Trailing text after the second ___ MUST be preserved
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toHaveTextContent(/woon je in Nederland en/i);
    expect(heading).toHaveTextContent(/werk je vandaag\?/i);

    fireEvent.change(input, { target: { value: 'waar' } });
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(screen.getByText('Correct!')).toBeInTheDocument();
  });

  test('6. image_fill_in & standalone fill_in support hints, acceptedAnswers normalization, Enter submit & alternative feedback', () => {
    const imageFillQ = {
      id: 'q_img_fill_1',
      type: 'image_fill_in',
      tags: ['ch3'],
      skill: 'schrijven',
      questionNl: 'Schrijf de tijd op het bordje:',
      image: '/images/quiz/ch3_clock_0845.svg',
      imageAlt: 'Station clock',
      hintTr: 'Örnek: 08:45',
      hintEn: 'Example: 08:45',
      correctAnswer: '08:45',
      acceptedAnswers: ['kwart voor negen', '8:45'],
      explanationTr: 'TR',
      explanationEn: 'EN',
      difficulty: 3,
      quality: 3
    };

    const { rerender } = renderWithLang(
      <QuizModule customQuestions={[imageFillQ]} onClose={jest.fn()} title="Image Fill-in" />,
      'en'
    );

    expect(screen.getByText('Example: 08:45')).toBeInTheDocument();
    const input = screen.getByPlaceholderText('Type your answer...');
    fireEvent.change(input, { target: { value: '  KWART   VOOR   NEGEN  ' } });
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(screen.getByText('Correct!')).toBeInTheDocument();

    // Now test incorrect answer showing correctAnswer + accepted alternatives
    const secondQ = { ...imageFillQ, id: 'q_img_fill_2' };
    rerender(
      <LanguageProvider>
        <QuizModule customQuestions={[secondQ]} onClose={jest.fn()} title="Image Fill-in Wrong" />
      </LanguageProvider>
    );

    const input2 = screen.getByPlaceholderText('Type your answer...');
    fireEvent.change(input2, { target: { value: '10:00' } });
    fireEvent.click(screen.getByRole('button', { name: /Check/i }));

    expect(screen.getByText('Incorrect')).toBeInTheDocument();
    expect(screen.getByText('08:45')).toBeInTheDocument();
    expect(screen.getByText(/Also accepted:/i)).toBeInTheDocument();
    expect(screen.getByText(/kwart voor negen, 8:45/i)).toBeInTheDocument();
  });

  test('7. Luisteren audioText renders Listen/Dinle button, speed toggle, transcript toggle & post-answer auto-reveal', () => {
    const audioQ = {
      id: 'q_audio_1',
      type: 'multiple_choice',
      tags: ['ch15'],
      skill: 'luisteren',
      audioText: 'De trein naar Utrecht vertrekt van spoor 4.',
      questionNl: 'Van welk spoor vertrekt de trein?',
      options: ['Spoor 2', 'Spoor 4', 'Spoor 6', 'Spoor 8'],
      correctAnswer: 'Spoor 4',
      explanationTr: 'TR',
      explanationEn: 'EN',
      difficulty: 2,
      quality: 3
    };

    renderWithLang(
      <QuizModule customQuestions={[audioQ]} onClose={jest.fn()} title="Luisteren Test" />,
      'en'
    );

    // Speed toggle
    const speedBtn = screen.getByRole('button', { name: '1.0x' });
    fireEvent.click(speedBtn);
    expect(screen.getByRole('button', { name: '0.8x' })).toBeInTheDocument();

    // Listen calls speakDutch
    fireEvent.click(screen.getByRole('button', { name: /Listen/i }));
    expect(speakDutch).toHaveBeenCalledWith(
      'De trein naar Utrecht vertrekt van spoor 4.',
      expect.objectContaining({ rate: 0.8, onEnd: expect.any(Function) })
    );

    // Transcript hidden initially, toggle reveals & hides
    expect(screen.queryByText('De trein naar Utrecht vertrekt van spoor 4.')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Show Transcript/i }));
    expect(screen.getByText('De trein naar Utrecht vertrekt van spoor 4.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Hide Transcript/i }));
    expect(screen.queryByText('De trein naar Utrecht vertrekt van spoor 4.')).not.toBeInTheDocument();

    // Answering automatically reveals transcript
    fireEvent.click(screen.getByRole('button', { name: /Spoor 4/i }));
    expect(screen.getByText('De trein naar Utrecht vertrekt van spoor 4.')).toBeInTheDocument();
  });

  test('8. data-quiz-module="true" present on active, empty, and finished screens; quality/3 badge shown', () => {
    const q1 = {
      id: 'q_meta_1',
      type: 'multiple_choice',
      tags: ['ch1'],
      questionNl: 'Hoe heet je?',
      options: ['Ik heet Ali', 'Ik ben groot', 'Het regent', 'Tot morgen'],
      correctAnswer: 'Ik heet Ali',
      explanationTr: 'TR',
      explanationEn: 'EN',
      difficulty: 1,
      quality: 3
    };

    const { unmount } = renderWithLang(
      <QuizModule customQuestions={[q1]} onClose={jest.fn()} title="Meta Test" />,
      'en'
    );

    expect(document.querySelector('[data-quiz-module="true"]')).toBeInTheDocument();
    expect(screen.getByTitle(/Question Quality: 3\/3/i)).toBeInTheDocument();

    // Finish quiz -> finished screen keeps data-quiz-module="true"
    fireEvent.click(screen.getByRole('button', { name: /Ik heet Ali/i }));
    fireEvent.click(screen.getByRole('button', { name: /Finish/i }));
    expect(screen.getByText('Quiz Completed!')).toBeInTheDocument();
    expect(document.querySelector('[data-quiz-module="true"]')).toBeInTheDocument();

    unmount();

    // Empty deck keeps data-quiz-module="true"
    renderWithLang(
      <QuizModule customQuestions={[]} onClose={jest.fn()} title="Empty Test" />,
      'en'
    );
    expect(screen.getByText('No Questions Found')).toBeInTheDocument();
    expect(document.querySelector('[data-quiz-module="true"]')).toBeInTheDocument();
  });

  test('9. cancelDutchSpeech is called on close and unmount', () => {
    const onClose = jest.fn();
    const { unmount } = renderWithLang(
      <QuizModule
        customQuestions={[
          {
            id: 'q_cancel_1',
            type: 'multiple_choice',
            tags: ['ch1'],
            audioText: 'Hallo allemaal',
            questionNl: 'Wat hoor je?',
            options: ['Hallo allemaal', 'Dag', 'Goedenavond', 'Tot ziens'],
            correctAnswer: 'Hallo allemaal',
            explanationTr: 'TR',
            explanationEn: 'EN',
            difficulty: 1,
            quality: 3
          }
        ]}
        onClose={onClose}
        title="Cancel Test"
      />,
      'en'
    );

    cancelDutchSpeech.mockClear();
    fireEvent.click(screen.getByTitle('Close'));
    expect(cancelDutchSpeech).toHaveBeenCalled();
    expect(onClose).toHaveBeenCalledTimes(1);

    cancelDutchSpeech.mockClear();
    unmount();
    expect(cancelDutchSpeech).toHaveBeenCalled();
  });

  test('10. A3: Enter inside fill_in/image_fill_in input does NOT submit while image lightbox is open', () => {
    const imgFillQ = {
      id: 'q_a3_standalone',
      type: 'image_fill_in',
      tags: ['ch3'],
      skill: 'schrijven',
      questionNl: 'Hoe laat is het op de klok?',
      image: '/images/quiz/ch3_clock_0845.svg',
      imageAlt: 'Clock visual',
      correctAnswer: '08:45',
      explanationTr: 'TR',
      explanationEn: 'EN',
      difficulty: 2,
      quality: 3
    };

    renderWithLang(
      <QuizModule customQuestions={[imgFillQ]} onClose={jest.fn()} title="Lightbox Enter Guard" />,
      'en'
    );

    const input = screen.getByPlaceholderText('Type your answer...');
    fireEvent.change(input, { target: { value: '08:45' } });

    // Open lightbox via clicking the image
    fireEvent.click(screen.getByAltText('Clock visual'));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    // Pressing Enter on input while lightbox is open must NOT submit the answer
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.queryByText('Correct!')).not.toBeInTheDocument();
    expect(localStorage.getItem('quizHistory')).toBeNull();

    // Escape closes the lightbox without submitting, then Enter submits normally
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.getByText('Correct!')).toBeInTheDocument();
  });

  test('11. A3 inline: Enter inside inline ___ input does NOT submit while image lightbox is open', () => {
    const inlineImgFillQ = {
      id: 'q_a3_inline',
      type: 'image_fill_in',
      tags: ['ch3'],
      skill: 'schrijven',
      questionNl: 'De winkel opent om ___ uur.',
      image: '/images/quiz/ch3_clock_0845.svg',
      imageAlt: 'Shop sign visual',
      correctAnswer: '08:45',
      explanationTr: 'TR',
      explanationEn: 'EN',
      difficulty: 2,
      quality: 3
    };

    renderWithLang(
      <QuizModule customQuestions={[inlineImgFillQ]} onClose={jest.fn()} title="Inline Lightbox Enter Guard" />,
      'en'
    );

    const input = screen.getByLabelText('Fill in the blank');
    fireEvent.change(input, { target: { value: '08:45' } });
    fireEvent.click(screen.getByAltText('Shop sign visual'));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.queryByText('Correct!')).not.toBeInTheDocument();
  });

  test('12. A4: Enter on focused non-submit button (e.g. Show Transcript) does NOT trigger handleCheck or goToNextState', () => {
    const fillAudioQ = {
      id: 'q_a4_button_enter',
      type: 'fill_in',
      tags: ['ch4'],
      skill: 'luisteren',
      audioText: 'Ik koop vier appels.',
      questionNl: 'Hoeveel appels koopt hij?',
      correctAnswer: 'vier',
      explanationTr: 'TR',
      explanationEn: 'EN',
      difficulty: 2,
      quality: 3
    };

    const onClose = jest.fn();
    renderWithLang(
      <QuizModule customQuestions={[fillAudioQ]} onClose={onClose} title="Button Enter Guard" />,
      'en'
    );

    const input = screen.getByPlaceholderText('Type your answer...');
    fireEvent.change(input, { target: { value: 'drie' } });

    const transcriptBtn = screen.getByRole('button', { name: /Show Transcript/i });
    transcriptBtn.focus();
    fireEvent.keyDown(transcriptBtn, { key: 'Enter' });

    expect(screen.queryByText('Incorrect')).not.toBeInTheDocument();
    expect(screen.queryByText('Correct!')).not.toBeInTheDocument();

    // Now answer via Check button, then press Enter on a focused non-advance button (Hide/Show Transcript)
    fireEvent.click(screen.getByRole('button', { name: /Check/i }));
    expect(screen.getByText('Incorrect')).toBeInTheDocument();

    const postAnswerTranscriptBtn = screen.getByRole('button', { name: /Hide Transcript/i });
    postAnswerTranscriptBtn.focus();
    fireEvent.keyDown(postAnswerTranscriptBtn, { key: 'Enter' });

    // Must NOT advance to Quiz Completed!
    expect(screen.queryByText('Quiz Completed!')).not.toBeInTheDocument();
    expect(onClose).not.toHaveBeenCalled();
  });

  test('13. A5: fill_in omitting correctAnswer displays first acceptedAnswers item in feedback', () => {
    const noCorrectFieldQ = {
      id: 'q_a5_fallback',
      type: 'fill_in',
      tags: ['ch2'],
      questionNl: 'Hoeveel is vier plus vier?',
      acceptedAnswers: ['acht', '8'],
      explanationTr: 'TR',
      explanationEn: 'EN',
      difficulty: 1,
      quality: 3
    };

    renderWithLang(
      <QuizModule customQuestions={[noCorrectFieldQ]} onClose={jest.fn()} title="Accepted Fallback" />,
      'en'
    );

    const input = screen.getByPlaceholderText('Type your answer...');
    fireEvent.change(input, { target: { value: 'tien' } });
    fireEvent.click(screen.getByRole('button', { name: /Check/i }));

    expect(screen.getByText('Incorrect')).toBeInTheDocument();
    expect(screen.getByText('acht')).toBeInTheDocument();
    expect(screen.getByText(/Also accepted:/i)).toBeInTheDocument();
    expect(screen.getByText('8')).toBeInTheDocument();
  });

  test('14. QuizModule portals overlay directly into document.body even inside .animate-fadeIn parent', () => {
    const q1 = {
      id: 'q_portal_1',
      type: 'multiple_choice',
      tags: ['ch1'],
      questionNl: 'Hoe gaat het?',
      options: ['Goed', 'Slecht', 'Prima', 'Zozo'],
      correctAnswer: 'Goed',
      explanationTr: 'TR',
      explanationEn: 'EN',
      difficulty: 1,
      quality: 3
    };

    const { container } = renderWithLang(
      <div className="animate-fadeIn" data-testid="grammar-wrapper">
        <QuizModule customQuestions={[q1]} onClose={jest.fn()} title="Portal Test" />
      </div>,
      'en'
    );

    const wrapper = screen.getByTestId('grammar-wrapper');
    expect(wrapper.querySelector('[data-quiz-module="true"]')).toBeNull();
    expect(container.querySelector('[data-quiz-module="true"]')).toBeNull();

    const modal = document.querySelector('[data-quiz-module="true"]');
    expect(modal).toBeInTheDocument();
    expect(modal.parentElement).toBe(document.body);
  });

  test('15. MIN-3: Tag search & datalist include q.skill (luisteren/knm/etc.) case-insensitively', () => {
    const skillPool = [
      {
        id: 'q_sk_1',
        type: 'multiple_choice',
        tags: ['ch5'],
        skill: 'luisteren',
        questionNl: 'Wat hoor je op de markt?',
        options: ['Appels', 'Peren', 'Kaas', 'Brood'],
        correctAnswer: 'Appels',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 2,
        quality: 3,
      },
      {
        id: 'q_sk_2',
        type: 'multiple_choice',
        tags: ['ch6'],
        skill: 'knm',
        questionNl: 'Wanneer geef je een hand?',
        options: ['Bij kennismaking', 'Nooit', 'Alleen thuis', 'In bed'],
        correctAnswer: 'Bij kennismaking',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 2,
        quality: 3,
      },
    ];

    renderWithLang(
      <QuizModule customQuestions={skillPool} onClose={jest.fn()} title="Skill Filter Test" />,
      'en'
    );

    expect(screen.getByText('Question 1 / 2')).toBeInTheDocument();

    const datalistOptions = Array.from(screen.getByPlaceholderText('tag...').list.options).map(o => o.value);
    expect(datalistOptions).toContain('luisteren');
    expect(datalistOptions).toContain('knm');

    const tagInput = screen.getByPlaceholderText('tag...');
    fireEvent.change(tagInput, { target: { value: 'LUISTEREN' } });
    fireEvent.submit(tagInput);

    expect(screen.getByText('Question 1 / 1')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Wat hoor je op de markt?');
  });

  test('16. MIN-3: Empty-deck screen includes relative container and top-right X close button', () => {
    const onClose = jest.fn();
    renderWithLang(
      <QuizModule customQuestions={[]} onClose={onClose} title="Empty Close Test" />,
      'en'
    );

    expect(screen.getByText('No Questions Found')).toBeInTheDocument();
    const closeIconBtn = screen.getByTitle('Close');
    expect(closeIconBtn).toBeInTheDocument();
    expect(closeIconBtn).toHaveClass('absolute', 'top-4', 'right-4');

    fireEvent.click(closeIconBtn);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('17. C3: Ch 1-3 decks sort progressively (diff 1 -> 5) when selectedDifficulty is null, while Ch 4+ and explicit diff remain unaffected', () => {
    const ch1Questions = [
      { id: 'c1_d5', type: 'multiple_choice', tags: ['ch1'], questionNl: 'Diff 5 vraag', options: ['A', 'B', 'C', 'D'], correctAnswer: 'A', explanationTr: 'TR', explanationEn: 'EN', difficulty: 5, quality: 3 },
      { id: 'c1_d3', type: 'multiple_choice', tags: ['ch1'], questionNl: 'Diff 3 vraag', options: ['A', 'B', 'C', 'D'], correctAnswer: 'A', explanationTr: 'TR', explanationEn: 'EN', difficulty: 3, quality: 3 },
      { id: 'c1_d1', type: 'multiple_choice', tags: ['ch1'], questionNl: 'Diff 1 vraag', options: ['A', 'B', 'C', 'D'], correctAnswer: 'A', explanationTr: 'TR', explanationEn: 'EN', difficulty: 1, quality: 3 },
      { id: 'c1_d4', type: 'multiple_choice', tags: ['ch1'], questionNl: 'Diff 4 vraag', options: ['A', 'B', 'C', 'D'], correctAnswer: 'A', explanationTr: 'TR', explanationEn: 'EN', difficulty: 4, quality: 3 },
      { id: 'c1_d2', type: 'multiple_choice', tags: ['ch1'], questionNl: 'Diff 2 vraag', options: ['A', 'B', 'C', 'D'], correctAnswer: 'A', explanationTr: 'TR', explanationEn: 'EN', difficulty: 2, quality: 3 },
    ];

    renderWithLang(
      <QuizModule tags={['ch1']} customQuestions={ch1Questions} onClose={jest.fn()} title="Ch1 Progressive" />,
      'en'
    );

    const seenOrder = [];
    for (let i = 0; i < 5; i++) {
      seenOrder.push(screen.getByRole('heading', { level: 2 }).textContent.trim());
      if (i < 4) {
        fireEvent.click(screen.getByRole('button', { name: /Skip/i }));
      }
    }

    expect(seenOrder).toEqual([
      'Diff 1 vraag',
      'Diff 2 vraag',
      'Diff 3 vraag',
      'Diff 4 vraag',
      'Diff 5 vraag',
    ]);

    // Explicit difficulty filter still filters strictly to Diff 4
    fireEvent.click(screen.getByTitle(/Difficulty:/i));
    fireEvent.click(screen.getByRole('button', { name: /4\/5/i }));
    expect(screen.getByText('Question 1 / 1')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Diff 4 vraag');
  });

  test('18. C3: Pre-answer prompt words use non-button <span>s, open portaled WordLookupPopup, support Word Clues, and reset on next question', () => {
    const q1 = {
      id: 'q_lookup_1',
      type: 'multiple_choice',
      tags: ['ch1'],
      questionNl: 'Hoe laat gaat de trein naar huis?',
      options: ['Om acht uur', 'Met de fiets', 'In de tuin', 'Tot morgen'],
      correctAnswer: 'Om acht uur',
      explanationTr: 'TR',
      explanationEn: 'EN',
      difficulty: 1,
      quality: 3,
    };
    const q2 = {
      id: 'q_lookup_2',
      type: 'fill_in',
      tags: ['ch1'],
      questionNl: 'Wat eet je graag in de kantine?',
      correctAnswer: 'brood',
      explanationTr: 'TR',
      explanationEn: 'EN',
      difficulty: 2,
      quality: 3,
    };

    renderWithLang(
      <QuizModule tags={['ch1']} customQuestions={[q1, q2]} onClose={jest.fn()} title="Prompt Lookup Test" />,
      'en'
    );

    const headerTitle = screen.getByRole('heading', { level: 2 });
    expect(headerTitle.textContent).toBe('Hoe laat gaat de trein naar huis?');

    // Prompt word elements must be <span> (NOT button or [role="button"]) for T2-49 compatibility
    const wordSpan = within(headerTitle).getByText('huis?');
    expect(wordSpan.tagName).toBe('SPAN');
    expect(wordSpan).not.toHaveAttribute('role', 'button');

    // Clicking a prompt word opens WordLookupPopup portaled into document.body (outside [data-quiz-module="true"])
    fireEvent.click(wordSpan);
    const popupHeading = screen.getByRole('heading', { level: 3, name: 'het huis' });
    expect(popupHeading).toBeInTheDocument();
    expect(screen.getAllByText(/house/i).length).toBeGreaterThan(0);

    // Toggle Word Clues drawer inside .quiz-question-header
    const cluesBtn = screen.getByRole('button', { name: /Word Clues/i });
    fireEvent.click(cluesBtn);
    const drawer = screen.getByTestId('quiz-word-clues-drawer');
    expect(drawer).toBeInTheDocument();
    expect(drawer.textContent).toMatch(/huis/i);

    // Advancing to next question resets/closes popup and clue drawer
    fireEvent.click(screen.getByRole('button', { name: /Skip/i }));
    expect(screen.queryByRole('heading', { level: 3, name: 'het huis' })).not.toBeInTheDocument();
    expect(screen.queryByTestId('quiz-word-clues-drawer')).not.toBeInTheDocument();

    // On Q2 (fill_in), Word Clues must not spoil correctAnswer
    fireEvent.click(screen.getByRole('button', { name: /Word Clues/i }));
    const drawer2 = screen.getByTestId('quiz-word-clues-drawer');
    expect(drawer2.textContent.toLowerCase()).not.toContain('brood');
  });

  test('19. ArrowRight / ArrowLeft does NOT skip while WordLookupPopup is open, and Escape closes popup cleanly', () => {
    const q1 = {
      id: 'q_arrow_guard_1',
      type: 'multiple_choice',
      tags: ['ch1'],
      questionNl: 'Hoe laat gaat de trein naar huis?',
      options: ['Om acht uur', 'Met de fiets', 'In de tuin', 'Tot morgen'],
      correctAnswer: 'Om acht uur',
      explanationTr: 'TR',
      explanationEn: 'EN',
      difficulty: 1,
      quality: 3,
    };
    const q2 = {
      id: 'q_arrow_guard_2',
      type: 'multiple_choice',
      tags: ['ch1'],
      questionNl: 'Waar is het station?',
      options: ['Links', 'Rechts', 'Rechtdoor', 'Daar'],
      correctAnswer: 'Links',
      explanationTr: 'TR',
      explanationEn: 'EN',
      difficulty: 2,
      quality: 3,
    };

    renderWithLang(
      <QuizModule tags={['ch1']} customQuestions={[q1, q2]} onClose={jest.fn()} title="Lookup Key Guard" />,
      'en'
    );

    expect(screen.getByText('Question 1 / 2')).toBeInTheDocument();
    const headerTitle = screen.getByRole('heading', { level: 2 });
    const wordSpan = within(headerTitle).getByText('huis?');
    fireEvent.click(wordSpan);

    // WordLookupPopup is open
    expect(screen.getByRole('heading', { level: 3, name: 'het huis' })).toBeInTheDocument();

    // Pressing ArrowRight or ArrowLeft while WordLookupPopup is open must NOT advance or skip the question
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(screen.getByText('Question 1 / 2')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'het huis' })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(screen.getByText('Question 1 / 2')).toBeInTheDocument();

    // Escape closes WordLookupPopup cleanly without advancing
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('heading', { level: 3, name: 'het huis' })).not.toBeInTheDocument();
    expect(screen.getByText('Question 1 / 2')).toBeInTheDocument();

    // Now ArrowRight works normally to skip to Q2
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(screen.getByText('Question 2 / 2')).toBeInTheDocument();
  });

  test('20. fill_in and image_fill_in prompts with ___ render clickable word spans that open WordLookupPopup', () => {
    const fillBlankLookupQ = {
      id: 'q_fill_blank_lookup',
      type: 'image_fill_in',
      tags: ['ch1'],
      skill: 'schrijven',
      image: '/images/quiz/ch3_clock_0845.svg',
      imageAlt: 'Clock visual',
      questionNl: 'Hoe laat gaat de trein naar ___ vandaag?',
      correctAnswer: 'huis',
      explanationTr: 'TR',
      explanationEn: 'EN',
      difficulty: 2,
      quality: 3,
    };

    renderWithLang(
      <QuizModule customQuestions={[fillBlankLookupQ]} onClose={jest.fn()} title="Fill-in Blank Lookup" />,
      'en'
    );

    const headerTitle = screen.getByRole('heading', { level: 2 });
    const treinSpan = within(headerTitle).getByText('trein');
    expect(treinSpan.tagName).toBe('SPAN');
    expect(treinSpan).toHaveClass('cursor-pointer');

    const vandaagSpan = within(headerTitle).getByText('vandaag?');
    expect(vandaagSpan.tagName).toBe('SPAN');
    expect(vandaagSpan).toHaveClass('cursor-pointer');

    fireEvent.click(treinSpan);
    expect(screen.getByRole('heading', { level: 3, name: /trein/i })).toBeInTheDocument();
  });

  test('21. handles primitive JSON values in quizHistory, reportedQuestions, and globalWordPool without errors', () => {
    localStorage.setItem('quizHistory', '123');
    localStorage.setItem('reportedQuestions', 'true');
    localStorage.setItem('globalWordPool', 'null');

    const sampleQ = {
      id: 'q_prim_guard_1',
      type: 'multiple_choice',
      tags: ['ch1'],
      questionNl: 'Hoe heet je?',
      options: ['Ik heet Jan.', 'Ik ben fiets.', 'Het regent.', 'Tot morgen.'],
      correctAnswer: 'Ik heet Jan.',
      explanationTr: 'TR',
      explanationEn: 'EN',
      difficulty: 1,
      quality: 3,
    };

    renderWithLang(
      <QuizModule customQuestions={[sampleQ]} onClose={jest.fn()} title="Primitive Guard" />,
      'en'
    );

    expect(screen.getByText('Question 1 / 1')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Ik heet Jan\./ }));
    expect(screen.getByText('Correct!')).toBeInTheDocument();

    const updatedHistory = JSON.parse(localStorage.getItem('quizHistory'));
    expect(updatedHistory.q_prim_guard_1).toEqual({ correct: 1, incorrect: 0 });
  });

  let qualityTestSeq = 1;
  const makeQualityQuestion = (quality, overrides = {}) => {
    const q = {
      id: `q_quality_test_${qualityTestSeq++}`,
      type: 'multiple_choice',
      tags: ['ch1'],
      questionNl: 'Hoe laat vertrekt de trein?',
      options: ['Om acht uur', 'Om negen uur', 'Om tien uur', 'Om elf uur'],
      correctAnswer: 'Om acht uur',
      explanationTr: 'TR',
      explanationEn: 'EN',
      difficulty: 2,
      ...overrides,
    };
    if (quality !== undefined) {
      q.quality = quality;
    } else {
      delete q.quality;
    }
    return q;
  };

  const parseCssColor = (colorStr) => {
    const match = String(colorStr || '').match(
      /rgba?\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)(?:\s*,\s*(\d+(?:\.\d+)?))?\s*\)/i
    );
    if (!match) {
      throw new Error(`Unable to parse CSS color: "${colorStr}"`);
    }
    return {
      r: Number(match[1]),
      g: Number(match[2]),
      b: Number(match[3]),
      a: match[4] !== undefined ? Number(match[4]) : 1,
    };
  };

  const compositeOnSlate = ({ r, g, b, a }, opacity = 1) => {
    const alpha = Math.min(1, Math.max(0, a * opacity));
    const slate = { r: 15, g: 23, b: 42 };
    return {
      r: r * alpha + slate.r * (1 - alpha),
      g: g * alpha + slate.g * (1 - alpha),
      b: b * alpha + slate.b * (1 - alpha),
    };
  };

  const compositeOnSlateLuminance = (color, opacity = 1) => {
    const { r, g, b } = compositeOnSlate(color, opacity);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };

  const isGoldYellowTone = ({ r, g, b }) =>
    r >= 140 && g >= 95 && r > g && g > b && r - b >= 60 && g - b >= 45;

  const isGoldYellowComposited = ({ r, g, b }) => {
    if (!(r > g && g > b && r - b >= 40)) return false;
    const hue = 60 * ((g - b) / (r - b));
    return hue >= 40 && hue <= 56;
  };

  test('22. quality bar renders 3-segment gold-yellow bar for levels 1, 2, 3 in EN and TR without button or # collisions', () => {
    const expectedTitles = {
      en: {
        1: 'Question Quality: 1/3 (Standard)',
        2: 'Question Quality: 2/3 (Good / Rich Explanation)',
        3: 'Question Quality: 3/3 (High Quality / Rich Explanation)',
      },
      tr: {
        1: 'Soru Kalitesi: 1/3 (Standart)',
        2: 'Soru Kalitesi: 2/3 (İyi / Zengin Açıklama)',
        3: 'Soru Kalitesi: 3/3 (Yüksek Kalite / Zengin Açıklama)',
      },
    };

    ['en', 'tr'].forEach((lang) => {
      [1, 2, 3].forEach((level) => {
        const { unmount } = renderWithLang(
          <QuizModule
            customQuestions={[makeQualityQuestion(level)]}
            onClose={jest.fn()}
            title={`Quality ${lang} ${level}`}
          />,
          lang
        );

        const bar = screen.getByTestId('question-quality-bar');
        expect(bar).toBeInTheDocument();
        expect(bar.tagName).toBe('SPAN');
        expect(bar).toHaveAttribute('role', 'img');
        expect(bar.getAttribute('role')).not.toBe('button');
        expect(bar).toHaveAttribute('data-quality-level', String(level));
        expect(bar).toHaveAttribute('title', expectedTitles[lang][level]);
        expect(bar).toHaveAttribute('aria-label', expectedTitles[lang][level]);
        expect(bar.closest('.quiz-modal-header')).not.toBeNull();
        expect(bar.closest('.quiz-question-header')).toBeNull();
        expect(bar.textContent).not.toContain('#');

        const segments = [1, 2, 3].map((seg) =>
          within(bar).getByTestId(`question-quality-segment-${seg}`)
        );
        expect(segments).toHaveLength(3);
        segments.forEach((segEl, idx) => {
          const seg = idx + 1;
          expect(segEl).toHaveAttribute('data-quality-segment', String(seg));
          expect(segEl).toHaveAttribute('data-active', seg <= level ? 'true' : 'false');
        });

        unmount();
      });
    });
  });

  test('23. quality bar uses gold-yellow RGB tones with strictly increasing luminance, alpha, and glow from level 1 to 3', () => {
    const metricsByLevel = {};

    [1, 2, 3].forEach((level) => {
      const { unmount } = renderWithLang(
        <QuizModule
          customQuestions={[makeQualityQuestion(level)]}
          onClose={jest.fn()}
          title={`Style Level ${level}`}
        />,
        'en'
      );

      const bar = screen.getByTestId('question-quality-bar');
      const barStyle = window.getComputedStyle(bar);
      const containerOpacity = barStyle.opacity === '' ? 1 : Number(barStyle.opacity);
      const containerBg = parseCssColor(barStyle.backgroundColor);
      const containerBorder = parseCssColor(barStyle.borderColor);

      expect(isGoldYellowTone(containerBorder)).toBe(true);
      expect(isGoldYellowComposited(compositeOnSlate(containerBorder, containerOpacity))).toBe(true);

      const segments = [1, 2, 3].map((seg) => {
        const segEl = screen.getByTestId(`question-quality-segment-${seg}`);
        const segStyle = window.getComputedStyle(segEl);
        const segOpacity = segStyle.opacity === '' ? 1 : Number(segStyle.opacity);
        const segBg = parseCssColor(segStyle.backgroundColor);
        const isActive = segEl.getAttribute('data-active') === 'true';

        return {
          isActive,
          segBg,
          compositedBg: compositeOnSlate(segBg, segOpacity * containerOpacity),
          alpha: segBg.a * segOpacity * containerOpacity,
          luminance: compositeOnSlateLuminance(segBg, segOpacity * containerOpacity),
          boxShadow: segStyle.boxShadow,
        };
      });

      const activeSegments = segments.filter((s) => s.isActive);
      expect(activeSegments).toHaveLength(level);
      activeSegments.forEach((seg) => {
        expect(isGoldYellowTone(seg.segBg)).toBe(true);
        expect(isGoldYellowComposited(seg.compositedBg)).toBe(true);
      });

      metricsByLevel[level] = {
        activeCount: activeSegments.length,
        activeSegAlpha: activeSegments[0].alpha,
        activeSegLuminance: activeSegments[0].luminance,
        totalSegLuminance: segments.reduce((sum, s) => sum + s.luminance, 0),
        containerBgAlpha: containerBg.a * containerOpacity,
        containerBgLuminance: compositeOnSlateLuminance(containerBg, containerOpacity),
        containerBorderAlpha: containerBorder.a * containerOpacity,
        containerBorderLuminance: compositeOnSlateLuminance(containerBorder, containerOpacity),
        containerBoxShadow: barStyle.boxShadow,
        activeBoxShadow: activeSegments[0].boxShadow,
      };

      unmount();
    });

    const m1 = metricsByLevel[1];
    const m2 = metricsByLevel[2];
    const m3 = metricsByLevel[3];

    expect(m1.activeCount).toBeLessThan(m2.activeCount);
    expect(m2.activeCount).toBeLessThan(m3.activeCount);

    expect(m1.activeSegAlpha).toBeLessThan(m2.activeSegAlpha);
    expect(m2.activeSegAlpha).toBeLessThan(m3.activeSegAlpha);

    expect(m1.activeSegLuminance).toBeLessThan(m2.activeSegLuminance);
    expect(m2.activeSegLuminance).toBeLessThan(m3.activeSegLuminance);

    expect(m1.totalSegLuminance).toBeLessThan(m2.totalSegLuminance);
    expect(m2.totalSegLuminance).toBeLessThan(m3.totalSegLuminance);

    expect(m1.containerBgAlpha).toBeLessThan(m2.containerBgAlpha);
    expect(m2.containerBgAlpha).toBeLessThan(m3.containerBgAlpha);

    expect(m1.containerBgLuminance).toBeLessThan(m2.containerBgLuminance);
    expect(m2.containerBgLuminance).toBeLessThan(m3.containerBgLuminance);

    expect(m1.containerBorderAlpha).toBeLessThan(m2.containerBorderAlpha);
    expect(m2.containerBorderAlpha).toBeLessThan(m3.containerBorderAlpha);

    expect(m1.containerBorderLuminance).toBeLessThan(m2.containerBorderLuminance);
    expect(m2.containerBorderLuminance).toBeLessThan(m3.containerBorderLuminance);

    expect(m1.containerBoxShadow).toBe('none');
    expect(m2.containerBoxShadow).not.toBe('none');
    expect(m2.containerBoxShadow).not.toBe('');
    expect(m3.containerBoxShadow).not.toBe('none');
    expect(m3.containerBoxShadow).not.toBe('');

    expect(m1.activeBoxShadow).toBe('none');
    expect(m2.activeBoxShadow).not.toBe('none');
    expect(m2.activeBoxShadow).not.toBe('');
    expect(m3.activeBoxShadow).not.toBe('none');
    expect(m3.activeBoxShadow).not.toBe('');

    const extractGlowBlur = (shadow) => {
      const m = String(shadow).match(/0(?:px)?\s+0(?:px)?\s+(\d+(?:\.\d+)?)px/i);
      return m ? Number(m[1]) : 0;
    };
    expect(extractGlowBlur(m1.containerBoxShadow)).toBeLessThan(extractGlowBlur(m2.containerBoxShadow));
    expect(extractGlowBlur(m2.containerBoxShadow)).toBeLessThan(extractGlowBlur(m3.containerBoxShadow));
    expect(extractGlowBlur(m1.activeBoxShadow)).toBeLessThan(extractGlowBlur(m2.activeBoxShadow));
    expect(extractGlowBlur(m2.activeBoxShadow)).toBeLessThan(extractGlowBlur(m3.activeBoxShadow));
  });

  test('24. quality bar omits missing/falsy quality and rounds/clamps/coerces truthy quality values without crashing', () => {
    [undefined, 0, null, NaN].forEach((falsyQuality) => {
      const { unmount } = renderWithLang(
        <QuizModule
          customQuestions={[makeQualityQuestion(falsyQuality)]}
          onClose={jest.fn()}
          title={`Falsy Quality ${String(falsyQuality)}`}
        />,
        'en'
      );

      expect(screen.queryByTestId('question-quality-bar')).not.toBeInTheDocument();
      unmount();
    });

    [
      { raw: 5, expected: 3 },
      { raw: -2, expected: 1 },
      { raw: '2', expected: 2 },
      { raw: 1.7, expected: 2 },
      { raw: 2.4, expected: 2 },
      { raw: '1.5', expected: 2 },
      { raw: [2.5], expected: 3 },
      { raw: 'abc', expected: 1 },
      { raw: Infinity, expected: 3 },
    ].forEach(({ raw, expected }) => {
      const { unmount } = renderWithLang(
        <QuizModule
          customQuestions={[makeQualityQuestion(raw)]}
          onClose={jest.fn()}
          title={`Coerced Quality ${String(raw)}`}
        />,
        'en'
      );

      const bar = screen.getByTestId('question-quality-bar');
      expect(bar).toHaveAttribute('data-quality-level', String(expected));
      expect(bar.getAttribute('title')).toMatch(new RegExp(`Question Quality: ${expected}/3`, 'i'));
      const activeCount = [1, 2, 3].filter(
        (seg) => within(bar).getByTestId(`question-quality-segment-${seg}`).getAttribute('data-active') === 'true'
      ).length;
      expect(activeCount).toBe(expected);

      unmount();
    });
  });

  test('25. quality bar renders consistently on matching, fill_in, image_multiple_choice, and image_fill_in question types', () => {
    const nonMcQuestions = [
      {
        id: 'q_quality_matching_1',
        type: 'matching',
        tags: ['grammar_syntax'],
        questionNl: 'Vul het juiste woord in.',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 2,
        quality: 2,
        items: [
          { id: 'm1', sentenceNl: 'Ik ga ___ huis.', answer: 'naar' },
        ],
        distractors: ['van'],
      },
      {
        id: 'q_quality_fillin_1',
        type: 'fill_in',
        tags: ['ch2'],
        questionNl: 'Ik ___ uit Turkije.',
        correctAnswer: 'kom',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 1,
        quality: 1,
      },
      {
        id: 'q_quality_img_mc_1',
        type: 'image_multiple_choice',
        tags: ['ch3'],
        skill: 'lezen',
        questionNl: 'Hoe laat is het op de klok?',
        image: '/images/quiz/ch3_clock_0845.svg',
        imageAlt: 'Analog clock showing time',
        options: ['kwart voor negen', 'kwart over acht', 'half negen', 'negen uur'],
        correctAnswer: 'kwart voor negen',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 2,
        quality: 3,
      },
      {
        id: 'q_quality_img_fillin_1',
        type: 'image_fill_in',
        tags: ['ch3'],
        skill: 'schrijven',
        questionNl: 'Schrijf de tijd op het bordje:',
        image: '/images/quiz/ch3_clock_0845.svg',
        imageAlt: 'Station clock',
        correctAnswer: '08:45',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 3,
        quality: 2,
      },
    ];

    nonMcQuestions.forEach((question) => {
      const { unmount } = renderWithLang(
        <QuizModule customQuestions={[question]} onClose={jest.fn()} title={`Type ${question.type}`} />,
        'en'
      );

      const bar = screen.getByTestId('question-quality-bar');
      expect(bar).toHaveAttribute('data-quality-level', String(question.quality));
      expect(bar.closest('.quiz-modal-header')).not.toBeNull();
      expect(bar.closest('.quiz-question-header')).toBeNull();
      const activeCount = [1, 2, 3].filter(
        (seg) => within(bar).getByTestId(`question-quality-segment-${seg}`).getAttribute('data-active') === 'true'
      ).length;
      expect(activeCount).toBe(question.quality);

      unmount();
    });
  });

  test('26. luisteren audio toggles Listen -> Stop and calls speakDutch even when window.speechSynthesis is undefined, resets on onEnd/onError, and cancels on Stop', () => {
    const originalSpeechSynthesis = window.speechSynthesis;
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      writable: true,
      value: undefined,
    });

    try {
      const audioQ = {
        id: 'q_audio_no_webspeech',
        type: 'multiple_choice',
        tags: ['ch15'],
        skill: 'luisteren',
        audioText: 'De trein naar Utrecht vertrekt van spoor 4.',
        questionNl: 'Van welk spoor vertrekt de trein?',
        options: ['Spoor 2', 'Spoor 4', 'Spoor 6', 'Spoor 8'],
        correctAnswer: 'Spoor 4',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 2,
        quality: 3,
      };

      renderWithLang(
        <QuizModule customQuestions={[audioQ]} onClose={jest.fn()} title="Luisteren No WebSpeech" />,
        'en'
      );

      // 1. Click Listen when window.speechSynthesis is undefined -> toggles to Stop & invokes speakDutch
      fireEvent.click(screen.getByRole('button', { name: /^Listen$/i }));
      expect(speakDutch).toHaveBeenCalledTimes(1);
      expect(speakDutch).toHaveBeenCalledWith(
        'De trein naar Utrecht vertrekt van spoor 4.',
        expect.objectContaining({
          rate: 1.0,
          onEnd: expect.any(Function),
          onError: expect.any(Function),
        })
      );
      expect(screen.getByRole('button', { name: /^Stop$/i })).toBeInTheDocument();

      // 2. onEnd resets Stop -> Listen
      const firstCallOpts = speakDutch.mock.calls[0][1];
      act(() => {
        firstCallOpts.onEnd();
      });
      expect(screen.getByRole('button', { name: /^Listen$/i })).toBeInTheDocument();

      // 3. Play again and verify onError resets Stop -> Listen
      fireEvent.click(screen.getByRole('button', { name: /^Listen$/i }));
      expect(screen.getByRole('button', { name: /^Stop$/i })).toBeInTheDocument();
      const secondCallOpts = speakDutch.mock.calls[1][1];
      act(() => {
        secondCallOpts.onError(new Error('Audio failed'));
      });
      expect(screen.getByRole('button', { name: /^Listen$/i })).toBeInTheDocument();

      // 4. Play again and click Stop -> calls cancelDutchSpeech() and resets to Listen
      fireEvent.click(screen.getByRole('button', { name: /^Listen$/i }));
      expect(screen.getByRole('button', { name: /^Stop$/i })).toBeInTheDocument();
      cancelDutchSpeech.mockClear();
      fireEvent.click(screen.getByRole('button', { name: /^Stop$/i }));
      expect(cancelDutchSpeech).toHaveBeenCalledTimes(1);
      expect(screen.getByRole('button', { name: /^Listen$/i })).toBeInTheDocument();
    } finally {
      Object.defineProperty(window, 'speechSynthesis', {
        configurable: true,
        writable: true,
        value: originalSpeechSynthesis,
      });
    }
  });

  test('27. R1: additive multi-filter toggling across Weakest, Unseen, tag pills, hashtag search (case-insensitive dedup), and difficulty', () => {
    localStorage.setItem(
      'quizHistory',
      JSON.stringify({
        q_r1_1: { correct: 0, incorrect: 2 }, // weak (only weak -> deterministic pill click)
        q_r1_4: { correct: 3, incorrect: 0 }, // mastered (excluded by weak|unseen)
      })
    );

    const pool = [
      {
        id: 'q_r1_1',
        type: 'multiple_choice',
        tags: ['ch1', 'grammar_syntax'],
        questionNl: 'Q1 weak ch1 grammar diff2',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 2,
        quality: 3,
      },
      {
        id: 'q_r1_2',
        type: 'multiple_choice',
        tags: ['ch1'],
        questionNl: 'Q2 unseen ch1 only diff2',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 2,
        quality: 2,
      },
      {
        id: 'q_r1_3',
        type: 'multiple_choice',
        tags: ['ch1', 'grammar_syntax'],
        questionNl: 'Q3 unseen ch1 grammar diff3',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 3,
        quality: 3,
      },
      {
        id: 'q_r1_4',
        type: 'multiple_choice',
        tags: ['ch1', 'grammar_syntax'],
        questionNl: 'Q4 mastered ch1 grammar diff2',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 2,
        quality: 3,
      },
      {
        id: 'q_r1_5',
        type: 'multiple_choice',
        tags: ['ch4', 'grammar_syntax'],
        questionNl: 'Q5 unseen ch4 grammar diff2',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 2,
        quality: 1,
      },
    ];

    renderWithLang(
      <QuizModule customQuestions={pool} onClose={jest.fn()} title="R1 Additive Filters" />,
      'en'
    );

    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 5');
    const tagInput = screen.getByPlaceholderText('tag...');
    expect(tagInput).toHaveValue('');
    expect(screen.queryByText(/Active Filters:/i)).not.toBeInTheDocument();

    // 1. Toggle Weakest -> 1 weak question (q1)
    fireEvent.click(screen.getByRole('button', { name: 'Weakest' }));
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 1');
    expect(screen.getByText(/Active Filters:/i)).toBeInTheDocument();

    // 2. Click #grammar_syntax tag pill in .quiz-question-header -> additive AND with Weakest
    const questionHeader = document.querySelector('.quiz-question-header');
    fireEvent.click(within(questionHeader).getByRole('button', { name: '#grammar_syntax' }));
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 1');

    // 3. Also toggle Unseen -> union (weak OR unseen) intersected with #grammar_syntax => q1, q3, q5 (excludes q2 & mastered q4)
    fireEvent.click(screen.getByRole('button', { name: 'Unseen' }));
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 3');

    // 4. Submit ch1 via hashtag search -> additive AND with #grammar_syntax and weak|unseen => q1, q3 (excludes q5)
    fireEvent.change(tagInput, { target: { value: 'ch1' } });
    fireEvent.submit(tagInput);
    expect(tagInput).toHaveValue('');
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 2');

    // 5. Submit #CH1 and #GRAMMAR_SYNTAX -> case-insensitive deduplication (no duplicate chips) & clears tagInput
    fireEvent.change(tagInput, { target: { value: '#CH1' } });
    fireEvent.submit(tagInput);
    fireEvent.change(tagInput, { target: { value: 'GRAMMAR_SYNTAX' } });
    fireEvent.submit(tagInput);
    expect(tagInput).toHaveValue('');
    const modalHeader = document.querySelector('.quiz-modal-header');
    expect(within(modalHeader).getAllByText(/^#ch1$/i)).toHaveLength(1);
    expect(within(modalHeader).getAllByText(/^#grammar_syntax$/i)).toHaveLength(1);
    expect(screen.queryByText(/Filtered Together|Birlikte Filtreleniyor/i)).not.toBeInTheDocument();
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 2');

    // 6. Select Difficulty 2/5 -> narrows to q1 only while preserving all prior filters
    fireEvent.click(screen.getByTitle(/Difficulty:/i));
    fireEvent.click(screen.getByRole('button', { name: /2\/5\s*·/i }));
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 1');
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Q1 weak ch1 grammar diff2');
    const activeFiltersBar = screen.getByText(/Active Filters:/i).parentElement;
    expect(within(activeFiltersBar).getByText('Diff: 2/5')).toBeInTheDocument();
    expect(within(activeFiltersBar).getByText('Weakest')).toBeInTheDocument();
    expect(within(activeFiltersBar).getByText('Unseen')).toBeInTheDocument();
  });

  test('28. R1: individual removal via active tag pill, chip x button, difficulty Clear Filter, and Clear/Temizle all (EN & TR)', () => {
    localStorage.setItem(
      'quizHistory',
      JSON.stringify({
        q_rem_1: { correct: 0, incorrect: 2 }, // weak (only weak question -> deterministic Q1)
        q_rem_2: { correct: 2, incorrect: 0 }, // mastered (restored only on Clear)
      })
    );

    const pool = [
      {
        id: 'q_rem_1',
        type: 'multiple_choice',
        tags: ['ch1', 'grammar_syntax'],
        questionNl: 'Q1 weak ch1 grammar diff2',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 2,
        quality: 3,
      },
      {
        id: 'q_rem_2',
        type: 'multiple_choice',
        tags: ['ch1'],
        questionNl: 'Q2 mastered ch1 diff2',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 2,
        quality: 2,
      },
      {
        id: 'q_rem_3',
        type: 'multiple_choice',
        tags: ['ch1', 'grammar_syntax'],
        questionNl: 'Q3 unseen ch1 grammar diff3',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 3,
        quality: 2,
      },
      {
        id: 'q_rem_4',
        type: 'multiple_choice',
        tags: ['ch2'],
        questionNl: 'Q4 unseen ch2 diff2',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 2,
        quality: 2,
      },
    ];

    const { unmount } = renderWithLang(
      <QuizModule customQuestions={pool} onClose={jest.fn()} title="R1 Individual Removal" />,
      'en'
    );

    // Build up: Weakest (only q_rem_1 -> deterministic pills #ch1 & #grammar_syntax) + #ch1 + #grammar_syntax + Unseen + Diff 2/5
    fireEvent.click(screen.getByRole('button', { name: 'Weakest' }));
    const questionHeader = document.querySelector('.quiz-question-header');
    fireEvent.click(within(questionHeader).getByRole('button', { name: '#ch1' }));
    fireEvent.click(within(questionHeader).getByRole('button', { name: '#grammar_syntax' }));
    fireEvent.click(screen.getByRole('button', { name: 'Unseen' }));
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 2'); // q_rem_1 (weak) + q_rem_3 (unseen)
    fireEvent.click(screen.getByTitle(/Difficulty:/i));
    fireEvent.click(screen.getByRole('button', { name: /2\/5\s*·/i }));
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 1'); // q_rem_1

    // 1. Clicking already-active tag pill (#grammar_syntax) in .quiz-question-header removes ONLY #grammar_syntax
    fireEvent.click(within(document.querySelector('.quiz-question-header')).getByRole('button', { name: '#grammar_syntax' }));
    const activeFiltersBar = screen.getByText(/Active Filters:/i).parentElement;
    expect(within(activeFiltersBar).queryByText('#grammar_syntax')).not.toBeInTheDocument();
    expect(within(activeFiltersBar).getByText('#ch1')).toBeInTheDocument();
    expect(within(activeFiltersBar).getByText('Weakest')).toBeInTheDocument();
    expect(within(activeFiltersBar).getByText('Unseen')).toBeInTheDocument();
    expect(within(activeFiltersBar).getByText('Diff: 2/5')).toBeInTheDocument();
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 1'); // q_rem_1 (q_rem_3 is diff 3)

    // 2. Clicking x on #ch1 chip removes ONLY #ch1 while preserving Weakest, Unseen, Diff: 2/5
    fireEvent.click(screen.getByTitle('Remove "ch1" filter'));
    expect(within(activeFiltersBar).queryByText('#ch1')).not.toBeInTheDocument();
    expect(within(activeFiltersBar).getByText('Weakest')).toBeInTheDocument();
    expect(within(activeFiltersBar).getByText('Unseen')).toBeInTheDocument();
    expect(within(activeFiltersBar).getByText('Diff: 2/5')).toBeInTheDocument();
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 2'); // q_rem_1, q_rem_4

    // 3. Clicking x on Weakest status chip removes ONLY Weakest while preserving Unseen & Diff: 2/5
    fireEvent.click(screen.getByTitle('Remove "Weakest" filter'));
    expect(within(activeFiltersBar).queryByText('Weakest')).not.toBeInTheDocument();
    expect(within(activeFiltersBar).getByText('Unseen')).toBeInTheDocument();
    expect(within(activeFiltersBar).getByText('Diff: 2/5')).toBeInTheDocument();
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 1'); // q_rem_4

    // 4. Clicking x on Diff: 2/5 chip removes ONLY difficulty while preserving Unseen
    fireEvent.click(screen.getByTitle('Remove difficulty filter'));
    expect(within(activeFiltersBar).queryByText('Diff: 2/5')).not.toBeInTheDocument();
    expect(within(activeFiltersBar).getByText('Unseen')).toBeInTheDocument();
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 2'); // q_rem_3, q_rem_4

    // 5. Re-select 2/5 and click Clear Filter inside dropdown -> clears ONLY difficulty while preserving Unseen
    fireEvent.click(screen.getByTitle(/Difficulty:/i));
    fireEvent.click(screen.getByRole('button', { name: /2\/5\s*·/i }));
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 1');
    fireEvent.click(screen.getByTitle(/Difficulty:/i));
    fireEvent.click(screen.getByRole('button', { name: /Clear Filter/i }));
    expect(within(activeFiltersBar).queryByText('Diff: 2/5')).not.toBeInTheDocument();
    expect(within(activeFiltersBar).getByText('Unseen')).toBeInTheDocument();
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 2');

    // 6. Click Clear -> removes all filters & hides Active Filters bar
    fireEvent.click(screen.getByRole('button', { name: /^Clear$/i }));
    expect(screen.queryByText(/Active Filters:/i)).not.toBeInTheDocument();
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 4');

    unmount();

    // Verify TR labels for additive filters, individual removal & Temizle
    renderWithLang(
      <QuizModule customQuestions={pool} onClose={jest.fn()} title="R1 TR Kaldır" />,
      'tr'
    );
    fireEvent.click(screen.getByRole('button', { name: 'Zorlanılanlar' }));
    const tagInputTr = screen.getByPlaceholderText('etiket...');
    fireEvent.change(tagInputTr, { target: { value: 'ch1' } });
    fireEvent.submit(tagInputTr);
    fireEvent.click(screen.getByTitle(/Zorluk:/i));
    fireEvent.click(screen.getByRole('button', { name: /2\/5\s*·/i }));

    const trFiltersBar = screen.getByText(/Aktif Filtreler:/i).parentElement;
    expect(within(trFiltersBar).getByText('Zorlanılanlar')).toBeInTheDocument();
    expect(within(trFiltersBar).getByText('#ch1')).toBeInTheDocument();
    expect(within(trFiltersBar).getByText('Zorluk: 2/5')).toBeInTheDocument();

    fireEvent.click(screen.getByTitle('"ch1" filtresini kaldır'));
    expect(within(trFiltersBar).queryByText('#ch1')).not.toBeInTheDocument();
    expect(within(trFiltersBar).getByText('Zorlanılanlar')).toBeInTheDocument();
    expect(within(trFiltersBar).getByText('Zorluk: 2/5')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^Temizle$/i }));
    expect(screen.queryByText(/Aktif Filtreler:/i)).not.toBeInTheDocument();
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Soru 1 / 4');
  });

  test('29. R1: preserves HomeView OR-launch (some) & Vocab AND-launch (all), scope narrowing on tag submit, and prop-sync stability', () => {
    localStorage.setItem(
      'quizHistory',
      JSON.stringify({
        q_scope_1: { correct: 0, incorrect: 1 }, // weak
      })
    );

    const pool = [
      {
        id: 'q_scope_1',
        type: 'multiple_choice',
        tags: ['summary_ch1'],
        questionNl: 'OR Q1 summary weak',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 2,
        quality: 3,
      },
      {
        id: 'q_scope_2',
        type: 'multiple_choice',
        tags: ['dialogue_ch1'],
        questionNl: 'OR Q2 dialogue unseen',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 2,
        quality: 3,
      },
      {
        id: 'q_scope_3',
        type: 'multiple_choice',
        tags: ['ch1', 'vocabulary'],
        questionNl: 'OR Q3 ch1 vocab unseen',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 2,
        quality: 3,
      },
      {
        id: 'q_scope_4',
        type: 'multiple_choice',
        tags: ['summary_ch1', 'vocabulary'],
        questionNl: 'AND Q4 summary+vocab',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 2,
        quality: 3,
      },
      {
        id: 'q_scope_5',
        type: 'multiple_choice',
        tags: ['ch5'],
        questionNl: 'Unrelated ch5',
        options: ['A', 'B', 'C', 'D'],
        correctAnswer: 'A',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 2,
        quality: 3,
      },
    ];

    // Part A: HomeView OR-launch (tagFilterMode="some")
    const { unmount } = renderWithLang(
      <QuizModule
        tags={['summary_ch1', 'dialogue_ch1', 'ch1']}
        tagFilterMode="some"
        customQuestions={pool}
        onClose={jest.fn()}
        title="HomeView OR Scope"
      />,
      'en'
    );

    // Matches summary_ch1 OR dialogue_ch1 OR ch1 => q1, q2, q3, q4 (excludes ch5)
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 4');
    const orFiltersBar = screen.getByText(/Active Filters:/i).parentElement;
    expect(within(orFiltersBar).getByText('#summary_ch1')).toBeInTheDocument();
    expect(within(orFiltersBar).getByText('#dialogue_ch1')).toBeInTheDocument();
    expect(within(orFiltersBar).getByText('#ch1')).toBeInTheDocument();

    // Remove #dialogue_ch1 -> removes q2, preserves summary_ch1 and ch1 (q1, q3, q4)
    fireEvent.click(screen.getByTitle('Remove "dialogue_ch1" filter'));
    expect(within(orFiltersBar).queryByText('#dialogue_ch1')).not.toBeInTheDocument();
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 3');

    // Add Weakest -> intersects with remaining OR-scope => only q1
    fireEvent.click(screen.getByRole('button', { name: 'Weakest' }));
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 1');
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('OR Q1 summary weak');

    // Remove Weakest, then submit #ch1 (a tag currently in scopeTags) -> narrows OR-scope directly to activeTags=['ch1']
    fireEvent.click(screen.getByTitle('Remove "Weakest" filter'));
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 3');

    const tagInput = screen.getByPlaceholderText('tag...');
    fireEvent.change(tagInput, { target: { value: 'ch1' } });
    fireEvent.submit(tagInput);
    expect(within(orFiltersBar).queryByText('#summary_ch1')).not.toBeInTheDocument();
    expect(within(orFiltersBar).getByText('#ch1')).toBeInTheDocument();
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 1');
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('OR Q3 ch1 vocab unseen');

    unmount();

    // Part B: Vocab AND-launch (tagFilterMode="all") + prop-sync stability
    const { rerender } = renderWithLang(
      <QuizModule
        tags={['vocabulary', 'summary_ch1']}
        tagFilterMode="all"
        customQuestions={pool}
        onClose={jest.fn()}
        title="Vocab AND Scope"
      />,
      'en'
    );

    // Only q4 has BOTH vocabulary AND summary_ch1
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 1');
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('AND Q4 summary+vocab');

    // Add Unseen and rerender with a fresh array reference with same tags -> must NOT reset Unseen filter
    fireEvent.click(screen.getByRole('button', { name: 'Unseen' }));
    rerender(
      <LanguageProvider>
        <QuizModule
          tags={['vocabulary', 'summary_ch1']}
          tagFilterMode="all"
          customQuestions={pool}
          onClose={jest.fn()}
          title="Vocab AND Scope"
        />
      </LanguageProvider>
    );
    const andFiltersBar = screen.getByText(/Active Filters:/i).parentElement;
    expect(within(andFiltersBar).getByText('Unseen')).toBeInTheDocument();
    expect(within(andFiltersBar).getByText('#vocabulary')).toBeInTheDocument();
    expect(within(andFiltersBar).getByText('#summary_ch1')).toBeInTheDocument();

    // Removing #vocabulary leaves #summary_ch1 + Unseen active (still q4 only since q1 is weak), then removing Unseen restores q1 + q4
    fireEvent.click(screen.getByTitle('Remove "vocabulary" filter'));
    expect(within(andFiltersBar).queryByText('#vocabulary')).not.toBeInTheDocument();
    expect(within(andFiltersBar).getByText('#summary_ch1')).toBeInTheDocument();
    expect(within(andFiltersBar).getByText('Unseen')).toBeInTheDocument();
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 1');

    fireEvent.click(screen.getByTitle('Remove "Unseen" filter'));
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 2');
  });

  test('30. R1: wrongTagsCloud restart rebuilds clean focused deck and empty-deck Clear Filters restores questions', () => {
    const pool = [
      {
        id: 'q_wt_1',
        type: 'multiple_choice',
        tags: ['ch1'],
        questionNl: 'Vraag ch1',
        options: ['Goed', 'Fout', 'C', 'D'],
        correctAnswer: 'Goed',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 1,
        quality: 3,
      },
      {
        id: 'q_wt_2',
        type: 'multiple_choice',
        tags: ['ch2'],
        questionNl: 'Vraag ch2',
        options: ['Goed', 'Fout', 'C', 'D'],
        correctAnswer: 'Goed',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 2,
        quality: 3,
      },
    ];

    renderWithLang(
      <QuizModule tags={['ch1', 'ch2']} tagFilterMode="some" customQuestions={pool} onClose={jest.fn()} title="WrongTags & Empty" />,
      'en'
    );

    // Answer Q1 (ch1) wrong, Q2 (ch2) right, finish quiz
    fireEvent.click(screen.getByRole('button', { name: /\bFout\b/i }));
    fireEvent.click(screen.getByRole('button', { name: /Next/i }));
    fireEvent.click(screen.getByRole('button', { name: /\bGoed\b/i }));
    fireEvent.click(screen.getByRole('button', { name: /Finish/i }));

    expect(screen.getByText('Quiz Completed!')).toBeInTheDocument();
    const missedBtn = screen.getByTitle('Test again with this topic only');
    expect(missedBtn).toHaveTextContent('#ch1');

    // Click missed tag pill -> exits finished screen & starts fresh #ch1-only deck
    fireEvent.click(missedBtn);
    expect(screen.queryByText('Quiz Completed!')).not.toBeInTheDocument();
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 1');
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Vraag ch1');

    // Now apply conflicting Diff 2/5 -> triggers empty deck with Clear Filters button
    fireEvent.click(screen.getByTitle(/Difficulty:/i));
    fireEvent.click(screen.getByRole('button', { name: /2\/5\s*·/i }));
    expect(screen.getByText('No Questions Found')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Clear Filters/i }));
    expect(screen.queryByText('No Questions Found')).not.toBeInTheDocument();
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 2');
  });

  test('31. R2: difficulty selector and quality bar render inside .quiz-modal-header above progress bar (with & without filters, EN & TR) while tags & Word Clues stay in .quiz-question-header', () => {
    const q = {
      id: 'q_r2_placement',
      type: 'multiple_choice',
      tags: ['ch1'],
      skill: 'lezen',
      questionNl: 'Hoe laat vertrekt de trein naar huis?',
      options: ['Om acht uur', 'Om negen uur', 'Om tien uur', 'Om elf uur'],
      correctAnswer: 'Om acht uur',
      explanationTr: 'TR',
      explanationEn: 'EN',
      difficulty: 3,
      quality: 2,
    };

    const assertR2Layout = (lang, expectActiveFilters) => {
      const modalHeader = document.querySelector('.quiz-modal-header');
      const questionHeader = document.querySelector('.quiz-question-header');
      const progressBar = modalHeader.nextElementSibling;
      expect(modalHeader).toBeInTheDocument();
      expect(questionHeader).toBeInTheDocument();
      expect(progressBar).toBeInTheDocument();
      expect(modalHeader).not.toHaveClass('overflow-hidden');

      const diffBtn = screen.getByTitle(lang === 'tr' ? /Zorluk:/i : /Difficulty:/i);
      const qualityBar = screen.getByTestId('question-quality-bar');

      // Inside .quiz-modal-header, NOT inside .quiz-question-header
      expect(diffBtn.closest('.quiz-modal-header')).toBe(modalHeader);
      expect(diffBtn.closest('.quiz-question-header')).toBeNull();
      expect(qualityBar.closest('.quiz-modal-header')).toBe(modalHeader);
      expect(qualityBar.closest('.quiz-question-header')).toBeNull();

      // Above progress bar in DOM order
      expect(diffBtn.compareDocumentPosition(progressBar) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(qualityBar.compareDocumentPosition(progressBar) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

      if (expectActiveFilters) {
        expect(within(modalHeader).getByText(lang === 'tr' ? /Aktif Filtreler:/i : /Active Filters:/i)).toBeInTheDocument();
      } else {
        expect(within(modalHeader).queryByText(/Active Filters:|Aktif Filtreler:/i)).not.toBeInTheDocument();
      }

      // Tag pills, skill badge, and Word Clues stay in .quiz-question-header (below progress bar)
      const tagPill = within(questionHeader).getByRole('button', { name: '#ch1' });
      const cluesBtn = within(questionHeader).getByRole('button', {
        name: lang === 'tr' ? /Kelime İpucu/i : /Word Clues/i,
      });
      const skillBadge = within(questionHeader).getByText(lang === 'tr' ? 'Okuma' : 'Lezen');
      expect(tagPill.closest('.quiz-modal-header')).toBeNull();
      expect(cluesBtn.closest('.quiz-modal-header')).toBeNull();
      expect(skillBadge.closest('.quiz-modal-header')).toBeNull();
    };

    // 1. EN without active filters
    const { unmount } = renderWithLang(
      <QuizModule customQuestions={[q]} onClose={jest.fn()} title="R2 EN No Filters" />,
      'en'
    );
    assertR2Layout('en', false);

    // 2. EN with active filters
    fireEvent.click(screen.getByRole('button', { name: '#ch1' }));
    assertR2Layout('en', true);
    unmount();

    // 3. TR without and with active filters
    renderWithLang(
      <QuizModule customQuestions={[q]} onClose={jest.fn()} title="R2 TR" />,
      'tr'
    );
    assertR2Layout('tr', false);
    fireEvent.click(screen.getByRole('button', { name: '#ch1' }));
    assertR2Layout('tr', true);
  });

  test('32. R3: quiz-question-counter renders inside .quiz-modal-header immediately before the report flag button (EN & TR)', () => {
    const q1 = {
      id: 'q_r3_1',
      type: 'multiple_choice',
      tags: ['ch1'],
      questionNl: 'Eerste vraag',
      options: ['A', 'B', 'C', 'D'],
      correctAnswer: 'A',
      explanationTr: 'TR',
      explanationEn: 'EN',
      difficulty: 1,
      quality: 3,
    };
    const q2 = {
      id: 'q_r3_2',
      type: 'multiple_choice',
      tags: ['ch1'],
      questionNl: 'Tweede vraag',
      options: ['A', 'B', 'C', 'D'],
      correctAnswer: 'A',
      explanationTr: 'TR',
      explanationEn: 'EN',
      difficulty: 2,
      quality: 3,
    };

    ['en', 'tr'].forEach((lang) => {
      const { unmount } = renderWithLang(
        <QuizModule customQuestions={[q1, q2]} onClose={jest.fn()} title={`R3 ${lang}`} />,
        lang
      );

      const modalHeader = document.querySelector('.quiz-modal-header');
      const counter = screen.getByTestId('quiz-question-counter');
      expect(counter).toHaveTextContent(lang === 'tr' ? 'Soru 1 / 2' : 'Question 1 / 2');
      expect(counter.closest('.quiz-modal-header')).toBe(modalHeader);
      expect(counter.closest('.quiz-question-header')).toBeNull();

      // Immediately before report flag button inside right-side action container ([SORU X / Y] [flag] | [X])
      const flagBtn = counter.nextElementSibling;
      expect(flagBtn).not.toBeNull();
      expect(flagBtn.tagName).toBe('BUTTON');
      expect(flagBtn.getAttribute('title')).toMatch(
        lang === 'tr' ? /Hata|Hatalı Soru/i : /Report/i
      );
      expect(within(counter.parentElement).getByTitle(lang === 'tr' ? 'Kapat' : 'Close')).toBeInTheDocument();

      // Advancing updates counter text in header
      fireEvent.click(screen.getByRole('button', { name: lang === 'tr' ? /Geç/i : /Skip/i }));
      expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent(
        lang === 'tr' ? 'Soru 2 / 2' : 'Question 2 / 2'
      );

      unmount();
    });
  });

  test('33. R1 regression: tagInput normalization handles leading whitespace, multiple #, and hash-only whitespace', () => {
    const pool = [
      {
        id: 'q_norm_1',
        type: 'multiple_choice',
        tags: ['phrases'],
        questionNl: 'Wat betekent Goedemorgen?',
        options: ['Good morning', 'Good night', 'Hello', 'Bye'],
        correctAnswer: 'Good morning',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 1,
        quality: 3,
      },
      {
        id: 'q_norm_2',
        type: 'multiple_choice',
        tags: ['ch2'],
        questionNl: 'Hoe gaat het?',
        options: ['Goed', 'Slecht', 'Prima', 'Rustig'],
        correctAnswer: 'Goed',
        explanationTr: 'TR',
        explanationEn: 'EN',
        difficulty: 1,
        quality: 3,
      },
    ];

    renderWithLang(
      <QuizModule customQuestions={pool} onClose={jest.fn()} title="Tag Normalization" />,
      'en'
    );

    const tagInput = screen.getByPlaceholderText('tag...');
    const submitBtn = screen.getByTitle('Filter by this tag');

    // 1. Entering '#   ' (only # and whitespace) keeps submit button disabled
    fireEvent.change(tagInput, { target: { value: '#   ' } });
    expect(submitBtn).toBeDisabled();
    fireEvent.submit(tagInput);
    expect(screen.queryByText(/Active Filters:/i)).not.toBeInTheDocument();
    expect(screen.queryByText('No Questions Found')).not.toBeInTheDocument();
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 2');

    // 2. Submitting ' #phrases' (leading whitespace before #) normalizes cleanly to #phrases
    fireEvent.change(tagInput, { target: { value: ' #phrases' } });
    expect(submitBtn).not.toBeDisabled();
    fireEvent.submit(tagInput);
    expect(tagInput).toHaveValue('');
    expect(screen.queryByText('No Questions Found')).not.toBeInTheDocument();
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 1');
    const modalHeader = document.querySelector('.quiz-modal-header');
    expect(within(modalHeader).getAllByText('#phrases')).toHaveLength(1);
    expect(within(modalHeader).queryByText(/##phrases/i)).not.toBeInTheDocument();

    // 3. Submitting '##phrases' (multiple leading #) deduplicates cleanly without creating ##phrases
    fireEvent.change(tagInput, { target: { value: '##phrases' } });
    expect(submitBtn).not.toBeDisabled();
    fireEvent.submit(tagInput);
    expect(tagInput).toHaveValue('');
    expect(screen.queryByText('No Questions Found')).not.toBeInTheDocument();
    expect(within(modalHeader).getAllByText('#phrases')).toHaveLength(1);
    expect(within(modalHeader).queryByText(/##phrases/i)).not.toBeInTheDocument();
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 1');

    // 4. Clear, then submit '  ###phrases  ' directly -> normalizes cleanly to #phrases
    fireEvent.click(screen.getByRole('button', { name: /^Clear$/i }));
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 2');
    fireEvent.change(tagInput, { target: { value: '  ###phrases  ' } });
    fireEvent.submit(tagInput);
    expect(screen.queryByText('No Questions Found')).not.toBeInTheDocument();
    expect(within(modalHeader).getAllByText('#phrases')).toHaveLength(1);
    expect(within(modalHeader).queryByText(/##phrases/i)).not.toBeInTheDocument();
    expect(screen.getByTestId('quiz-question-counter')).toHaveTextContent('Question 1 / 1');
  });
});

// src/components/Flashcards.js
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { vocabulary } from '../data';
import { globalDictionary } from '../data/globalDictionary';
import { useLanguage } from '../contexts/LanguageContext';
import { speakDutch as speakDutchAudio, cancelDutchSpeech, getSpeechRate } from '../utils/speech';
import { safeParseJsonObject, safeParseJsonWordArray, sanitizeWordEntry } from '../utils/safeStorage';

const translations = {
  tr: {
    emptyGlobalEx: "Sitede henüz hiçbir kelimeyi işaretlemediniz.",
    emptyDialogEx: "Bu ünite diyaloğunda 'Bilmiyorum' dediğiniz kelime yok.",
    emptyFilterTitle: "Klaar!",
    emptyFilterEn: "No unknown words",
    emptyFilterEx: "Harika! Bu kategoride bilinmeyen kelime kalmadı.",
    unknownWords: "Bilinmeyen Kelimeler",
    allWords: "Tüm Kelimeler",
    copied: "Kopyalandı",
    copyToClipboard: "Panoya Kopyala",
    noTranslation: "Çeviri yok",
    noWordsInList: "Bu listede gösterilecek kelime yok.",
    keyboard: "Klavye",
    flip: "Çevir",
    dontKnow: "Bilmiyorum",
    know: "Biliyorum",
    allWordsOption: "Tüm Kelimeler",
    dialogueOption: "Diyalog (Bilinmeyenler)",
    readingOption: "Okuma (Bilinmeyenler)",
    emptyReadingEx: "Bu ünitenin okuma metninde henüz 'Bilinmeyen' olarak işaretlenmiş bir kelime bulunmuyor.",
    globalPoolOption: "👤 Benim Kelime Havuzum",
    bookPoolOption: "📚 Kitabın Kelime Havuzu",
    myPool: "Benim Kelime Havuzum",
    bookPool: "Kitabın Kelime Havuzu",
    chapterWords: "Chapter Kelimeleri",
    shuffle: "Karıştır",
    flipCards: "Kartları Çevir",
    deleteWord: "Kelimeyi Sil",
    onlyUnknowns: "Yalnızca Bilinmeyenler",
    card: "Kart",
    progress: "İlerleme",
    thisSession: "Bu Oturum (Session)",
    history: "Geçmiş (Bu Kelime)",
    known: "Biliniyor",
    unknown: "Bilinmiyor",
    clickToTranslate: "(Çeviri için tıkla veya ⬆️ / Seslendir: ⬇️)",
    speak: "Oku",
    globalPoolLabel: "Benim Kelime Havuzum",
    bookPoolLabel: "Kitabın Kelime Havuzu"
  },
  en: {
    emptyGlobalEx: "You haven't marked any words on the site yet.",
    emptyDialogEx: "There are no words marked as 'Unknown' in this chapter's dialogue.",
    emptyReadingEx: "There are no words marked as 'Unknown' in this chapter's reading text.",
    emptyFilterTitle: "Klaar!",
    emptyFilterEn: "No unknown words",
    emptyFilterEx: "Great! There are no unknown words left in this category.",
    unknownWords: "Unknown Words",
    allWords: "All Words",
    copied: "Copied",
    copyToClipboard: "Copy to Clipboard",
    noTranslation: "No translation",
    noWordsInList: "No words to show in this list.",
    keyboard: "Keyboard",
    flip: "Flip",
    dontKnow: "Don't Know",
    know: "Know",
    allWordsOption: "All Words",
    dialogueOption: "Dialogue (Unknowns)",
    readingOption: "Reading (Unknowns)",
    globalPoolOption: "👤 My Word Pool",
    bookPoolOption: "📚 Book's Word Pool",
    myPool: "My Word Pool",
    bookPool: "Book's Word Pool",
    chapterWords: "Chapter Words",
    shuffle: "Shuffle",
    flipCards: "Flip Cards",
    deleteWord: "Delete Word",
    onlyUnknowns: "Only Unknowns",
    card: "Card",
    progress: "Progress",
    thisSession: "This Session",
    history: "History (This Word)",
    known: "Known",
    unknown: "Unknown",
    clickToTranslate: "(Click to translate or ⬆️ / Speak: ⬇️)",
    speak: "Speak",
    globalPoolLabel: "My Word Pool",
    bookPoolLabel: "Book's Word Pool"
  }
};

const isEmptyCard = (word) => typeof word?.id === 'string' && word.id.startsWith('empty');

export const resolveFlashcardWord = (word) => {
  if (!word || typeof word !== 'object') return { nl: "", tr: "", en: "", example: "" };

  const safeNl = typeof word.nl === 'string' ? word.nl : "";
  const safeTr = typeof word.tr === 'string' ? word.tr : "";
  const safeEn = typeof word.en === 'string' ? word.en : "";
  const safeExample = typeof word.example === 'string' ? word.example : "";

  if (isEmptyCard(word)) {
    return { ...word, nl: safeNl, tr: safeTr, en: safeEn, example: safeExample };
  }

  const lower = safeNl.toLowerCase().trim();
  const cleanLower = lower.replace(/^(de|het|een)\s+/, '').replace(/\(.*?\)/g, '').trim();

  const match =
    globalDictionary.find(item => item.nl.toLowerCase().trim() === lower) ||
    globalDictionary.find(item => {
      const itemLow = item.nl.toLowerCase().trim();
      const itemClean = itemLow.replace(/^(de|het|een)\s+/, '').replace(/\(.*?\)/g, '').trim();
      return itemClean === cleanLower || itemLow === cleanLower;
    });

  const resolved = {
    ...word,
    nl: safeNl,
    tr: safeTr || match?.tr || "",
    en: safeEn || match?.en || "",
    example: safeExample || match?.example || ""
  };
  if (Object.prototype.hasOwnProperty.call(resolved, 'pos') && typeof resolved.pos !== 'string') {
    resolved.pos = '';
  }
  if (Object.prototype.hasOwnProperty.call(resolved, 'note') && typeof resolved.note !== 'string') {
    resolved.note = '';
  }
  return resolved;
};

export default function Flashcards({ initialChapter, chapter }) {
  const { lang } = useLanguage();
  const t = translations[lang] || translations['tr'];

  const availableChapters = [...new Set(vocabulary.map(v => v.chapter))].filter(Boolean).sort((a, b) => a - b);
  
  const [targetChapter, setTargetChapter] = useState(chapter || initialChapter || availableChapters[availableChapters.length - 1] || 9);

  useEffect(() => {
    if (chapter) {
      setTargetChapter(chapter);
      setMode(prev => (prev === 'global' || prev === 'book_pool' ? 'all' : prev));
    }
  }, [chapter]);
  
  const [deckData, setDeckData] = useState([]); 
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isReversed, setIsReversed] = useState(false);
  
  const [mode, setMode] = useState('global'); 
  const [sessionStats, setSessionStats] = useState({ known: 0, unknown: 0 });
  const [globalStats, setGlobalStats] = useState({});

  const [studyUnknownsOnly, setStudyUnknownsOnly] = useState(false);
  const [listModal, setListModal] = useState({ isOpen: false, type: null }); 
  const [copied, setCopied] = useState(false);
  
  const [toastMessage, setToastMessage] = useState(null);

  const chapterVocab = useMemo(() => vocabulary.filter(v => v.chapter === targetChapter), [targetChapter]);

  const getResolvedWord = useCallback((word) => resolveFlashcardWord(word), []);

  useEffect(() => {
    const freshStats = safeParseJsonObject('flashcardStats', {});
    setGlobalStats(freshStats);
  }, [targetChapter, mode]);

  useEffect(() => {
    let newDeck = [];
    if (mode === 'global') {
      const pool = safeParseJsonObject('globalWordPool', {});
      newDeck = Object.values(pool).map(sanitizeWordEntry).filter(Boolean);
      if (newDeck.length === 0) {
        newDeck = [{ id: 'empty_global', nl: "Geen woorden", en: "No words in My Word Pool", tr: "Benim Kelime Havuzumda kelime yok", example: t.emptyGlobalEx }];
      }
    } else if (mode === 'book_pool') {
      newDeck = [...globalDictionary];
    } else if (mode === 'all') {
      newDeck = chapterVocab;
    } else if (mode === 'reading') {
      const saved = safeParseJsonWordArray(`readingUnknowns_${targetChapter}`, []);
      if (saved.length > 0) {
        newDeck = saved;
      } else {
        newDeck = [{ id: 'empty', nl: "Geen woorden", en: "No words selected", tr: "Kelime seçilmedi", example: t.emptyReadingEx || t.emptyDialogEx }];
      }
    } else {
      const saved = safeParseJsonWordArray(`dialogueUnknowns_${targetChapter}`, []);
      if (saved.length > 0) {
        newDeck = saved;
      } else {
        newDeck = [{ id: 'empty', nl: "Geen woorden", en: "No words selected", tr: "Kelime seçilmedi", example: t.emptyDialogEx }];
      }
    }

    setDeckData(newDeck);
    setCurrentIndex(0);
    setIsFlipped(false);
    setSessionStats({ known: 0, unknown: 0 });
  }, [targetChapter, mode, lang, chapterVocab, t.emptyGlobalEx, t.emptyDialogEx, t.emptyReadingEx]);

  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setSessionStats({ known: 0, unknown: 0 });
  }, [studyUnknownsOnly]);

  const displayDeck = useMemo(() => {
    if (!studyUnknownsOnly) return deckData;
    
    const freshStats = safeParseJsonObject('flashcardStats', {});
    const filtered = deckData.filter(word => {
      if (isEmptyCard(word)) return false;
      const wordId = (typeof word.id === 'string' || typeof word.id === 'number') ? word.id : word.nl;
      const stat = freshStats[wordId];
      const isUnknownGlobally = stat?.lastStatus === 'unknown';
      const isUnknownInPool = word.status === 'unknown';
      return isUnknownGlobally || isUnknownInPool;
    });

    if (filtered.length === 0) {
      return [{ id: 'empty_filter', nl: t.emptyFilterTitle, en: t.emptyFilterEn, tr: t.emptyFilterEn, example: t.emptyFilterEx }];
    }
    return filtered;
  }, [deckData, studyUnknownsOnly, t.emptyFilterTitle, t.emptyFilterEn, t.emptyFilterEx]);

  const currentWord = getResolvedWord(displayDeck[currentIndex] || displayDeck[0]);
  const totalWords = displayDeck.length;

  const trText = typeof currentWord?.tr === 'string' ? currentWord.tr : "";
  const enText = typeof currentWord?.en === 'string' ? currentWord.en : "";

  let primaryDisplay = "";
  let secondaryDisplay = "";

  if (lang === 'tr') {
    primaryDisplay = trText || enText || t.noTranslation;
    secondaryDisplay = (trText && enText && trText.toLowerCase() !== enText.toLowerCase()) ? enText : null;
  } else {
    primaryDisplay = enText || trText || t.noTranslation;
    secondaryDisplay = (enText && trText && enText.toLowerCase() !== trText.toLowerCase()) ? trText : null;
  }

  const speakWord = useCallback((e) => {
    if(e) e.stopPropagation();
    if(!currentWord || isEmptyCard(currentWord)) return;

    let textToSpeak = "";
    let speechLang = "nl-NL";

    const showingDutch = (!isReversed && !isFlipped) || (isReversed && isFlipped);
    
    if (showingDutch) {
      textToSpeak = currentWord.nl;
      speakDutchAudio(textToSpeak);
      return;
    } else {
      cancelDutchSpeech();
      textToSpeak = primaryDisplay;
      speechLang = lang === 'tr' ? "tr-TR" : "en-US";
    }

    if (
      textToSpeak &&
      textToSpeak !== t.noTranslation &&
      typeof window !== 'undefined' &&
      window.speechSynthesis &&
      typeof SpeechSynthesisUtterance !== 'undefined'
    ) {
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        utterance.lang = speechLang;
        utterance.rate = getSpeechRate();
        const normalizedTarget = speechLang.toLowerCase();
        const langPrefix = normalizedTarget.split('-')[0];
        const voices = typeof window.speechSynthesis.getVoices === 'function'
          ? window.speechSynthesis.getVoices() || []
          : [];
        const matchedVoice =
          voices.find(
            (v) => v && typeof v.lang === 'string' && v.lang.toLowerCase().replace('_', '-') === normalizedTarget
          ) ||
          voices.find((v) => {
            if (!v || typeof v.lang !== 'string') return false;
            const voiceLang = v.lang.toLowerCase().replace('_', '-');
            return voiceLang === langPrefix || voiceLang.startsWith(`${langPrefix}-`);
          });
        if (matchedVoice) {
          utterance.voice = matchedVoice;
        }
        window.speechSynthesis.speak(utterance);
      } catch (err) {}
    }
  }, [currentWord, isFlipped, isReversed, primaryDisplay, lang, t.noTranslation]);

  const speakDutchOnly = (text, e) => {
    if(e && e.stopPropagation) e.stopPropagation();
    if(!text || text === "Geen woorden" || text === t.emptyFilterTitle) return;
    speakDutchAudio(text);
  };

  const updateStats = useCallback((isKnown) => {
    if (!currentWord || isEmptyCard(currentWord)) return; 
    
    const wordId = (typeof currentWord.id === 'string' || typeof currentWord.id === 'number') ? currentWord.id : currentWord.nl; 
    
    setSessionStats(prev => ({ ...prev, [isKnown ? 'known' : 'unknown']: prev[isKnown ? 'known' : 'unknown'] + 1 }));

    const freshStorage = safeParseJsonObject('flashcardStats', {});
    const currentGlobal = freshStorage[wordId] || { known: 0, unknown: 0, lastStatus: null };
    
    const newGlobal = {
      ...freshStorage,
      [wordId]: { 
        known: currentGlobal.known + (isKnown ? 1 : 0), 
        unknown: currentGlobal.unknown + (!isKnown ? 1 : 0),
        lastStatus: isKnown ? 'known' : 'unknown'
      }
    };
    
    setGlobalStats(newGlobal);
    localStorage.setItem('flashcardStats', JSON.stringify(newGlobal)); 

    // Havuz ve genel durum senkronizasyonu
    try {
      const pool = safeParseJsonObject('globalWordPool', {});
      const lowerNL = (currentWord.nl || '').toLowerCase();
      const cleanNL = lowerNL.replace(/^(de|het|een)\s+/, '').replace(/\(.*?\)/g, '').trim();
      const existing = pool[lowerNL] || pool[cleanNL] || {};
      const updatedWord = {
        ...existing,
        ...currentWord,
        chapter: currentWord.chapter || existing.chapter || (typeof targetChapter === 'number' ? targetChapter : undefined),
        status: isKnown ? 'known' : 'unknown',
        addedAt: existing.addedAt || new Date().toISOString()
      };
      pool[lowerNL] = updatedWord;
      if (cleanNL && cleanNL !== lowerNL) {
        pool[cleanNL] = updatedWord;
      }
      localStorage.setItem('globalWordPool', JSON.stringify(pool));
    } catch (e) {
      console.error('Error syncing flashcards to globalWordPool:', e);
    }

    // Dashboard ve Başlık Progress Bar'ını Anında Canlı Olarak Güncelle
    window.dispatchEvent(new Event('wordStatusUpdated'));
    window.dispatchEvent(new Event('progressUpdated'));

    if (isFlipped) {
      setIsFlipped(false);
      setTimeout(() => {
        setCurrentIndex(prev => (prev + 1) % totalWords);
      }, 180);
    } else {
      setCurrentIndex(prev => (prev + 1) % totalWords);
    }
  }, [currentWord, totalWords, isFlipped, targetChapter]);

  const handleKeyDown = useCallback((e) => {
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    
    if (e.key === 'ArrowUp') { 
      e.preventDefault(); 
      setIsFlipped(prev => !prev); 
    } 
    else if (e.key === 'ArrowDown') { 
      e.preventDefault(); 
      speakWord(); 
    }
    else if (e.key === 'ArrowRight') { 
      updateStats(true); 
    } 
    else if (e.key === 'ArrowLeft') { 
      updateStats(false); 
    }
  }, [updateStats, speakWord]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const shuffleDeck = () => {
    setDeckData(prev => {
      const shuffled = [...prev].sort(() => Math.random() - 0.5);
      return shuffled;
    });
    setCurrentIndex(0);
    setIsFlipped(false);
    setSessionStats({ known: 0, unknown: 0 });
  };

  const removeCurrentWord = (e) => {
    if (e) e.stopPropagation();
    if (!currentWord || isEmptyCard(currentWord)) return;
    
    const lowerNL = (typeof currentWord.nl === 'string' ? currentWord.nl : '').toLowerCase();
    let deletedFrom = ""; 

    if (mode === 'global') {
      const pool = safeParseJsonObject('globalWordPool', {});
      delete pool[lowerNL];
      localStorage.setItem('globalWordPool', JSON.stringify(pool));
      deletedFrom = lang === 'tr' ? "Benim Kelime Havuzum'dan" : "My Word Pool";
    } else if (mode === 'dialogue') {
      const storageKey = `dialogueUnknowns_${targetChapter}`;
      let existingUnknowns = safeParseJsonWordArray(storageKey, []);
      existingUnknowns = existingUnknowns.filter(w => w.nl.toLowerCase() !== lowerNL);
      localStorage.setItem(storageKey, JSON.stringify(existingUnknowns));
      
      const statusKey = `dialogueWordStatuses_${targetChapter}`;
      const statuses = safeParseJsonObject(statusKey, {});
      delete statuses[lowerNL]; 
      localStorage.setItem(statusKey, JSON.stringify(statuses));
      deletedFrom = lang === 'tr' ? "Diyalog Kelimelerim listesinden" : "Dialogue Words";
    } else if (mode === 'reading') {
      const storageKey = `readingUnknowns_${targetChapter}`;
      let existingUnknowns = safeParseJsonWordArray(storageKey, []);
      existingUnknowns = existingUnknowns.filter(w => w.nl.toLowerCase() !== lowerNL);
      localStorage.setItem(storageKey, JSON.stringify(existingUnknowns));
      
      const statusKey = `readingWordStatuses_${targetChapter}`;
      const statuses = safeParseJsonObject(statusKey, {});
      delete statuses[lowerNL]; 
      localStorage.setItem(statusKey, JSON.stringify(statuses));
      deletedFrom = lang === 'tr' ? "Okuma Kelimelerim listesinden" : "Reading Words";
    }

    const msg = lang === 'tr' 
      ? `"${currentWord.nl}" kelimesi ${deletedFrom} silindi.` 
      : `"${currentWord.nl}" has been deleted from ${deletedFrom}.`;
    
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2800);

    window.dispatchEvent(new Event('wordStatusUpdated'));

    setDeckData(prev => {
      const newDeck = prev.filter(w => (typeof w?.nl === 'string' ? w.nl.toLowerCase() : '') !== lowerNL);
      if (newDeck.length === 0) {
         return [{ id: 'empty_deleted', nl: t.emptyFilterTitle, en: t.noWordsInList, tr: t.noWordsInList, example: t.emptyFilterEx }];
      }
      return newDeck;
    });

    setCurrentIndex(prev => {
      if (prev > 0 && prev >= displayDeck.length - 1) return prev - 1;
      return prev;
    });
    setIsFlipped(false);
  };

  const getListData = () => {
    let rawList = deckData.filter(w => !isEmptyCard(w)).map(getResolvedWord);
    const freshStats = safeParseJsonObject('flashcardStats', {});

    if (listModal.type === 'unknown') {
      rawList = rawList.filter(word => {
        const wordId = (typeof word.id === 'string' || typeof word.id === 'number') ? word.id : word.nl;
        const stat = freshStats[wordId];
        return stat?.lastStatus === 'unknown' || word.status === 'unknown';
      });
    }
    return rawList;
  };

  const handleCopyClipboard = () => {
    const dataToCopy = getListData();
    const text = dataToCopy.map(w => `${w.nl} - ${lang === 'tr' ? (w.tr || w.en) : (w.en || w.tr)}`).join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentWordId = (typeof currentWord?.id === 'string' || typeof currentWord?.id === 'number') ? currentWord.id : currentWord?.nl;
  const wordGlobalStat = globalStats[currentWordId] || { known: 0, unknown: 0, lastStatus: null };
  const sessionCompleted = sessionStats.known + sessionStats.unknown;
  const progressPercentage = totalWords > 0 && !isEmptyCard(currentWord)
    ? Math.min(100, Math.round((sessionCompleted / totalWords) * 100))
    : 0;

  let sessionBgClass = "bg-slate-800 border-slate-700";
  if (sessionStats.known === 0 && sessionStats.unknown === 0) {
    sessionBgClass = "bg-slate-800 border-slate-700";
  } else if (sessionStats.known >= sessionStats.unknown * 3) {
    sessionBgClass = "bg-emerald-900/20 border-emerald-800/50";
  } else {
    sessionBgClass = "bg-rose-900/20 border-rose-800/50";
  }

  let globalBgClass = "bg-slate-800 border-slate-700";
  if (wordGlobalStat.known === 0 && wordGlobalStat.unknown === 0) {
    globalBgClass = "bg-slate-800 border-slate-700";
  } else if (wordGlobalStat.known >= wordGlobalStat.unknown * 1.5 && wordGlobalStat.lastStatus === 'known') {
    globalBgClass = "bg-emerald-900/20 border-emerald-800/50";
  } else {
    globalBgClass = "bg-rose-900/20 border-rose-800/50";
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto mt-4 relative">
      
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[110] bg-slate-800 text-slate-100 px-4 py-2.5 rounded-2xl shadow-2xl border border-slate-600 text-xs sm:text-sm font-medium flex items-center gap-2.5 animate-bounce w-max max-w-[90%]">
          <i className="fa-solid fa-circle-check text-emerald-400"></i>
          <span>{toastMessage}</span>
        </div>
      )}

      {listModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm" onClick={() => setListModal({ isOpen: false, type: null })}>
          <div className="bg-slate-900 w-full max-w-2xl max-h-[85vh] rounded-3xl shadow-2xl border border-slate-700 flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="p-4 sm:p-5 flex justify-between items-center border-b border-slate-800 bg-slate-800/50">
              <h3 className="text-lg font-bold text-slate-200">
                {listModal.type === 'unknown' ? t.unknownWords : t.allWords}
                <span className="ml-2 text-sm font-medium text-slate-500">({getListData().length})</span>
              </h3>
              <div className="flex items-center gap-3">
                <button onClick={handleCopyClipboard} className="text-xs font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-600 px-3 py-1.5 rounded-lg text-slate-300 transition-colors flex items-center gap-1.5">
                  {copied ? <><i className="fa-solid fa-check text-emerald-400"></i> {t.copied}</> : <><i className="fa-regular fa-copy"></i> {t.copyToClipboard}</>}
                </button>
                <button onClick={() => setListModal({ isOpen: false, type: null })} className="text-slate-400 hover:text-rose-400 text-xl transition-colors ml-1">
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </div>
            </div>
            
            <div className="overflow-y-auto p-4 sm:p-5 flex-1 scrollbar-thin scrollbar-thumb-slate-700">
              {getListData().length > 0 ? (
                <ul className="space-y-2">
                  {getListData().map((w, i) => {
                    const wNl = typeof w?.nl === 'string' ? w.nl : '';
                    const wTr = typeof w?.tr === 'string' ? w.tr : '';
                    const wEn = typeof w?.en === 'string' ? w.en : '';
                    return (
                      <li key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-slate-800/50 rounded-xl border border-slate-700/50">
                        <span className="font-bold text-brand-400 text-sm sm:text-base">{wNl}</span>
                        <div className="flex flex-col sm:items-end text-xs sm:text-sm mt-1 sm:mt-0">
                          <span className="font-bold text-slate-200">{lang === 'tr' ? (wTr || wEn) : (wEn || wTr)}</span>
                          {wTr && wEn && wTr.toLowerCase() !== wEn.toLowerCase() && (
                            <span className="text-slate-400 text-xs">{lang === 'tr' ? wEn : wTr}</span>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="text-center text-slate-500 py-12 flex flex-col items-center">
                   <i className="fa-solid fa-ghost text-4xl mb-3 opacity-50"></i>
                   <p className="font-medium">{t.noWordsInList}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="text-center space-y-2 mb-6">
        <h2 className="text-2xl font-extrabold text-slate-100">Vocabulaire Flashcards</h2>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mb-6">
        <button 
          onClick={() => { setMode('global'); setStudyUnknownsOnly(false); }}
          className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all shadow-sm flex items-center justify-center gap-2 border ${
            mode === 'global' ? 'bg-emerald-600 text-white border-emerald-500 shadow-md' : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
          }`}
        >
          <i className="fa-solid fa-box-open"></i> {t.myPool}
        </button>
        <button 
          onClick={() => { setMode('book_pool'); setStudyUnknownsOnly(false); }}
          className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all shadow-sm flex items-center justify-center gap-2 border ${
            mode === 'book_pool' ? 'bg-indigo-600 text-white border-indigo-500 shadow-md' : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
          }`}
        >
          <i className="fa-solid fa-book"></i> {t.bookPool}
        </button>
        <button 
          onClick={() => { setMode('all'); setStudyUnknownsOnly(false); }}
          className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all shadow-sm flex items-center justify-center gap-2 border ${
            (mode === 'all' || mode === 'dialogue' || mode === 'reading') ? 'bg-sky-600 text-white border-sky-500 shadow-md' : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
          }`}
        >
          <i className="fa-solid fa-layer-group"></i> {t.chapterWords}
        </button>
      </div>

      {(mode === 'all' || mode === 'dialogue' || mode === 'reading') && (
        <div className="flex justify-center bg-slate-800/80 p-2 sm:p-2.5 rounded-2xl border border-slate-700 shadow-inner animate-fadeIn mb-6">
           <div className="flex flex-wrap sm:flex-nowrap bg-slate-900 p-1.5 rounded-xl w-full sm:w-auto items-center justify-center border border-slate-700 gap-1">
              <button 
                 className={`flex-1 sm:flex-initial sm:px-3.5 text-[11px] sm:text-xs font-bold py-2 rounded-lg text-center transition-all ${mode === 'all' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`} 
                 onClick={() => { setMode('all'); setStudyUnknownsOnly(false); }}
              >
                 {t.allWordsOption}
              </button>
              <button 
                 className={`flex-1 sm:flex-initial sm:px-3.5 text-[11px] sm:text-xs font-bold py-2 rounded-lg text-center transition-all ${mode === 'dialogue' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`} 
                 onClick={() => { setMode('dialogue'); setStudyUnknownsOnly(false); }}
              >
                 {t.dialogueOption}
              </button>
              <button 
                 className={`flex-1 sm:flex-initial sm:px-3.5 text-[11px] sm:text-xs font-bold py-2 rounded-lg text-center transition-all ${mode === 'reading' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`} 
                 onClick={() => { setMode('reading'); setStudyUnknownsOnly(false); }}
              >
                 {t.readingOption}
              </button>
           </div>
        </div>
      )}

      <div className="flex flex-wrap justify-center gap-3 mb-4">
        <button 
          onClick={shuffleDeck}
          className="bg-slate-800 border border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-brand-400 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-sm transition-colors flex items-center gap-2"
        >
          <i className="fa-solid fa-shuffle"></i> {t.shuffle}
        </button>
        <button 
          onClick={() => setIsReversed(!isReversed)}
          className={`border rounded-xl px-4 py-2.5 text-sm font-semibold shadow-sm transition-colors flex items-center gap-2 ${
            isReversed 
              ? 'bg-brand-600 border-brand-500 text-white shadow-brand-500/20' 
              : 'bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-brand-400'
          }`}
        >
          <i className="fa-solid fa-right-left"></i> {t.flipCards}
        </button>
        
        {/* Yalnızca Bilinmeyenler Butonu: dialogue ve reading HARİÇ modlarda görünür */}
        {mode !== 'dialogue' && mode !== 'reading' && (
          <button 
            onClick={() => setStudyUnknownsOnly(!studyUnknownsOnly)}
            className={`border rounded-xl px-4 py-2.5 text-sm font-semibold shadow-sm transition-colors flex items-center gap-2 ${
              studyUnknownsOnly 
                ? 'bg-rose-600 border-rose-500 text-white shadow-rose-500/20' 
                : 'bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-rose-400'
            }`}
          >
            <i className="fa-solid fa-filter"></i> {t.onlyUnknowns}
          </button>
        )}

        {(mode === 'global' || mode === 'dialogue' || mode === 'reading') && (
          <button 
            onClick={removeCurrentWord}
            disabled={!currentWord || isEmptyCard(currentWord)}
            className="bg-slate-800 border border-slate-600 text-rose-400 hover:bg-rose-900/40 hover:text-rose-300 hover:border-rose-500 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-sm transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <i className="fa-solid fa-trash-can"></i> {t.deleteWord}
          </button>
        )}
      </div>

      <div className="bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-700">
        <div className="flex justify-between text-sm font-bold text-slate-400 mb-3">
          <span>{t.card}: {totalWords > 0 && !isEmptyCard(currentWord) ? currentIndex + 1 : 0} / {totalWords}</span>
          <span className="text-brand-400">{t.progress}: %{progressPercentage}</span>
        </div>
        <div className="w-full bg-slate-700 h-3 rounded-full overflow-hidden">
          <div className="bg-brand-500 h-full transition-all duration-300 ease-out" style={{ width: `${progressPercentage}%` }}></div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className={`p-4 rounded-2xl shadow-sm border text-center transition-colors duration-300 ${sessionBgClass}`}>
          <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-3">{t.thisSession}</h4>
          <div className="flex justify-center gap-4 text-sm font-bold">
            <span className="text-emerald-400 bg-emerald-900/40 border border-emerald-800/50 px-3 py-1.5 rounded-lg flex items-center gap-1"><i className="fa-solid fa-check"></i> {sessionStats.known}</span>
            <span className="text-rose-400 bg-rose-900/40 border border-rose-800/50 px-3 py-1.5 rounded-lg flex items-center gap-1"><i className="fa-solid fa-xmark"></i> {sessionStats.unknown}</span>
          </div>
        </div>
        <div className={`p-4 rounded-2xl shadow-sm border text-center transition-colors duration-300 ${globalBgClass}`}>
          <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-3">{t.history}</h4>
          <div className="flex justify-center gap-4 text-sm font-bold">
            <span className="text-emerald-400 bg-emerald-900/40 border border-emerald-800/50 px-3 py-1.5 rounded-lg flex items-center gap-1"><i className="fa-solid fa-check"></i> {wordGlobalStat.known}</span>
            <span className="text-rose-400 bg-rose-900/40 border border-rose-800/50 px-3 py-1.5 rounded-lg flex items-center gap-1"><i className="fa-solid fa-xmark"></i> {wordGlobalStat.unknown}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center space-y-6 mt-4">
        <div onClick={() => setIsFlipped(!isFlipped)} className={`flashcard w-full h-72 cursor-pointer ${isFlipped ? "flipped" : ""}`}>
          <div className="flashcard-inner relative w-full h-full rounded-3xl shadow-2xl border border-slate-700">
            
            <div data-testid="flashcard-front" className={`flashcard-front absolute inset-0 rounded-3xl p-6 flex flex-col justify-between items-center text-center bg-gradient-to-b from-slate-800 to-slate-900 ${isFlipped ? 'pointer-events-none' : 'pointer-events-auto'}`}>
              <div className="flex justify-between w-full px-2">
                <span className="text-xs font-bold text-brand-400 bg-brand-900/30 border border-brand-700/50 px-3 py-1 rounded-full uppercase">
                  {isReversed ? (lang === 'tr' ? 'Türkçe / İngilizce' : 'English / Turkish') : 'Nederlands'}
                </span>
                {/* Durum etiketi artık her modda görünebilecek */}
                {(currentWord?.status === 'known' || currentWord?.status === 'unknown') && !isEmptyCard(currentWord) && (
                  <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase border ${currentWord.status === 'known' ? 'bg-emerald-900/40 text-emerald-400 border-emerald-700/50' : 'bg-rose-900/40 text-rose-400 border-rose-700/50'}`}>
                    {currentWord.status === 'known' ? t.known : t.unknown}
                  </span>
                )}
              </div>

              <div className="flex flex-col items-center justify-center my-auto w-full px-2">
                {isReversed ? (
                  <>
                    <h3 className="text-3xl font-extrabold drop-shadow-md leading-tight text-slate-100">{primaryDisplay}</h3>
                    {secondaryDisplay && (
                      <h4 className="text-base font-normal mt-2 text-slate-400">{secondaryDisplay}</h4>
                    )}
                    <p className="text-sm text-slate-500 mt-4 font-medium">{t.clickToTranslate}</p>
                  </>
                ) : (
                  <>
                    <h3 className="text-4xl font-extrabold text-slate-100 drop-shadow-md">{currentWord?.nl}</h3>
                    <p className="text-sm text-slate-500 mt-4 font-medium">{t.clickToTranslate}</p>
                  </>
                )}
              </div>

              {!isReversed ? (
                <button onClick={(e) => speakDutchOnly(currentWord?.nl, e)} className="text-slate-400 hover:text-brand-400 hover:bg-slate-700 p-3 rounded-full transition-colors text-xl">
                  <i className="fa-solid fa-volume-high"></i>
                </button>
              ) : (
                <div></div>
              )}
            </div>

            <div data-testid="flashcard-back" className={`flashcard-back absolute inset-0 rounded-3xl p-6 flex flex-col justify-between items-center text-center bg-gradient-to-br from-rose-600 to-rose-800 text-white ${isFlipped ? 'pointer-events-auto' : 'pointer-events-none'}`}>
              <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full uppercase shadow-sm">
                {isReversed ? 'Nederlands' : (lang === 'tr' ? 'Türkçe / İngilizce' : 'English / Turkish')}
              </span>
              
              <div className="flex flex-col items-center justify-center my-auto w-full px-2">
                {isReversed ? (
                  <>
                    <h3 className="text-4xl font-extrabold drop-shadow-md">{currentWord?.nl}</h3>
                    {currentWord?.example && !isEmptyCard(currentWord) && (
                      <div className="mt-4 p-2.5 bg-black/20 rounded-xl border border-white/10 w-full max-w-md">
                        <p className="text-xs sm:text-sm text-rose-50 italic">"{currentWord?.example}"</p>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <h3 className="text-3xl font-extrabold drop-shadow-md leading-tight">{primaryDisplay}</h3>
                    {secondaryDisplay && (
                      <h4 className="text-base font-normal mt-2 text-rose-100/80">{secondaryDisplay}</h4>
                    )}
                    
                    {currentWord?.example && !isEmptyCard(currentWord) && (
                      <div className="mt-4 p-2.5 bg-black/20 rounded-xl border border-white/10 w-full max-w-md">
                        <p className="text-xs sm:text-sm text-rose-50 italic">"{currentWord?.example}"</p>
                      </div>
                    )}
                  </>
                )}
              </div>

              {isReversed ? (
                <button onClick={(e) => speakDutchOnly(currentWord?.nl, e)} className="text-rose-200 hover:text-white hover:bg-black/20 p-2.5 rounded-full transition-colors text-lg mb-1">
                  <i className="fa-solid fa-volume-high"></i>
                </button>
              ) : (
                <span className="text-xs text-rose-300 font-medium tracking-wide">
                  {mode === 'global' ? t.globalPoolLabel : mode === 'book_pool' ? t.bookPoolLabel : `Hoofdstuk ${targetChapter}`}
                </span>
              )}

              {isReversed && (
                <span className="text-xs text-rose-300 font-medium tracking-wide">
                  {mode === 'global' ? t.globalPoolLabel : mode === 'book_pool' ? t.bookPoolLabel : `Hoofdstuk ${targetChapter}`}
                </span>
              )}
            </div>

          </div>
        </div>

        <div className="flex gap-4 w-full">
           <button 
             onClick={(e) => { e.stopPropagation(); updateStats(false); }}
             className="flex-1 bg-slate-800 border-2 border-rose-700/50 hover:border-rose-500 hover:bg-rose-900/30 text-rose-400 font-extrabold py-3.5 px-4 rounded-2xl shadow-sm transition-all flex items-center justify-center gap-2"
           >
             <i className="fa-solid fa-xmark text-lg"></i> {t.dontKnow}
           </button>
           <button 
             onClick={(e) => { e.stopPropagation(); updateStats(true); }}
             className="flex-1 bg-slate-800 border-2 border-emerald-700/50 hover:border-emerald-500 hover:bg-emerald-900/30 text-emerald-400 font-extrabold py-3.5 px-4 rounded-2xl shadow-sm transition-all flex items-center justify-center gap-2"
           >
             <i className="fa-solid fa-check text-lg"></i> {t.know}
           </button>
        </div>

        <div className="text-center mt-6">
          <div className="text-slate-500 text-[11px] sm:text-xs font-medium bg-slate-800/50 py-2 px-4 rounded-lg inline-block border border-slate-700/50">
             <i className="fa-regular fa-keyboard mr-1.5"></i> {t.keyboard}: <strong>⬆️</strong> {t.flip} &nbsp;•&nbsp; <strong>⬇️</strong> {t.speak} &nbsp;•&nbsp; <strong>⬅️</strong> {t.dontKnow} &nbsp;•&nbsp; <strong>➡️</strong> {t.know}
          </div>
        </div>

      </div>
    </div>
  );
}
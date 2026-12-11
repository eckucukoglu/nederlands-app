import React, { useState, useEffect, useRef, useCallback } from 'react';
import { vocabulary, dialogues, bookSections } from '../data';
import { globalDictionary } from '../data/globalDictionary'; 
import { useLanguage } from '../contexts/LanguageContext'; 
import { 
  speakDutch as speakDutchAudio, 
  speakDutchWithHighlight, 
  parseTextTokens, 
  getSpeechRate, 
  setSpeechRate, 
  cancelDutchSpeech 
} from '../utils/speech'; 
import { STUDIO_AUDIO_DATA } from '../data/studioAudio'; 
import ExerciseResultToast from './ExerciseResultToast'; 
import WordLookupPopup from './WordLookupPopup';
import { lookupWordMatches, getFallbackEntry, escapeRegExp } from '../utils/dictionaryLookup';
import { safeParseJsonObject, safeParseJsonWordArray } from '../utils/safeStorage';

const normalizeExerciseAnswer = (value) =>
  String(value || '').trim().replace(/\s+/g, ' ').toLowerCase();

const isQuestionCorrect = (userAns, q) => {
  const norm = normalizeExerciseAnswer(userAns);
  if (!norm || !q) return false;
  const valid = [
    q.correctAnswer,
    ...(Array.isArray(q.acceptedAnswers) ? q.acceptedAnswers : [])
  ]
    .filter(val => val !== null && val !== undefined && String(val).trim() !== '')
    .map(a => normalizeExerciseAnswer(a));
  return valid.includes(norm);
};

const resolveExerciseAssetUrl = (path) => {
  if (!path || typeof path !== 'string') return '';
  if (/^(https?:|data:|blob:)/i.test(path)) return path;
  const prefix = process.env.PUBLIC_URL || '';
  if (prefix && path.startsWith(prefix)) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${prefix}${normalized}`;
};

const resolveAudioAbsoluteUrl = (rawUrl) => {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  try {
    if (typeof window !== 'undefined' && window.location?.href) {
      return new URL(rawUrl, window.location.href).href;
    }
  } catch (e) {}
  return rawUrl;
};

const seekAndPlayAudio = (audio, src, seekStart, rate, isCancelled, onFail) => {
  if (!audio || isCancelled()) return;

  const resolvedSrc = resolveAudioAbsoluteUrl(src);
  const currentUrl = resolveAudioAbsoluteUrl(audio.currentSrc || audio.src);
  if (!currentUrl || currentUrl !== resolvedSrc) {
    audio.src = src;
  }

  let fallbackTriggered = false;
  const triggerFallback = () => {
    if (fallbackTriggered || isCancelled()) return;
    fallbackTriggered = true;
    if (audio._cleanupMetaListener) {
      audio._cleanupMetaListener();
      audio._cleanupMetaListener = null;
    }
    audio.onended = null;
    audio.ontimeupdate = null;
    audio.onerror = null;
    onFail();
  };

  const applySeekAndRate = () => {
    if (isCancelled() || fallbackTriggered) return;
    try {
      const targetSeek = Math.max(0, Number.isFinite(seekStart) ? seekStart : 0);
      const clampedSeek = (Number.isFinite(audio.duration) && audio.duration > 0)
        ? Math.min(targetSeek, audio.duration)
        : targetSeek;
      audio.currentTime = clampedSeek;
    } catch (e) {}
    try {
      audio.playbackRate = rate;
    } catch (e) {}
  };

  if (audio._cleanupMetaListener) {
    audio._cleanupMetaListener();
    audio._cleanupMetaListener = null;
  }

  if (audio.readyState >= 1) {
    applySeekAndRate();
  } else {
    try {
      audio.playbackRate = rate;
    } catch (e) {}
    const onLoadedMetadata = () => {
      if (typeof audio.removeEventListener === 'function') {
        audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      }
      if (audio._cleanupMetaListener === cleanupMeta) {
        audio._cleanupMetaListener = null;
      }
      applySeekAndRate();
    };
    const cleanupMeta = () => {
      if (typeof audio.removeEventListener === 'function') {
        audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      }
    };
    audio._cleanupMetaListener = cleanupMeta;
    if (typeof audio.addEventListener === 'function') {
      audio.addEventListener('loadedmetadata', onLoadedMetadata, { once: true });
    }
  }

  audio.onerror = triggerFallback;

  try {
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(triggerFallback);
    }
  } catch (err) {
    triggerFallback();
  }
};

const speakerColorPalette = [
  { bg: "bg-slate-800/50", border: "border-slate-500", text: "text-slate-400" },     
  { bg: "bg-teal-900/20", border: "border-teal-600", text: "text-teal-400" },        
  { bg: "bg-indigo-900/20", border: "border-indigo-500", text: "text-indigo-400" },  
  { bg: "bg-rose-900/20", border: "border-rose-600", text: "text-rose-400" },        
  { bg: "bg-amber-900/20", border: "border-amber-600", text: "text-amber-400" },     
  { bg: "bg-purple-900/20", border: "border-purple-500", text: "text-purple-400" }   
];

export default function DialogueSection({ sectionId, favorites, toggleFavorite, completed, toggleCompleted }) {
  const { lang } = useLanguage();
  const isTr = lang === 'tr';
  const chapterId = sectionId.split('.')[0];
  const sectionData = bookSections.find(s => s.id === sectionId);
  
  const [selectedWords, setSelectedWords] = useState(null);
  const [popupAnchor, setPopupAnchor] = useState(null);
  const [clickedWordRaw, setClickedWordRaw] = useState("");
  
  const [showFavInput, setShowFavInput] = useState(false);
  const [favNote, setFavNote] = useState("");
  
  const [wordStatuses, setWordStatuses] = useState(() =>
    safeParseJsonObject(`dialogueWordStatuses_${chapterId}`, {})
  );

  const [answers, setAnswers] = useState({});
  const [savedResult, setSavedResult] = useState(() =>
    safeParseJsonObject(`sectionExerciseResult_${sectionId}`, null)
  );
  const [showResults, setShowResults] = useState(false);
  const [activeToast, setActiveToast] = useState(null);
  const [qStats, setQStats] = useState(() => safeParseJsonObject('questionStats', {}));
  const [currentSpeechRate, setCurrentSpeechRate] = useState(getSpeechRate());
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [playingLineIdx, setPlayingLineIdx] = useState(null);
  const [activeWordIdx, setActiveWordIdx] = useState(null);
  const [activeSentenceIdx, setActiveSentenceIdx] = useState(null);

  const playAllSessionRef = useRef(0);
  const playAllTimeoutRef = useRef(null);

  const activeDialogue = dialogues[sectionId] || [];
  const isFav = favorites && favorites[sectionId];
  const isComp = completed && completed[sectionId];

  const uniqueSpeakers = [...new Set(activeDialogue.map(line => line.speaker))];
  
  const getSpeakerStyle = (speakerName) => {
    const index = uniqueSpeakers.indexOf(speakerName);
    return speakerColorPalette[index % speakerColorPalette.length];
  };

  useEffect(() => {
    const handleRateUpdate = (e) => {
      setCurrentSpeechRate(e.detail || getSpeechRate());
    };
    window.addEventListener('speechRateChanged', handleRateUpdate);
    return () => window.removeEventListener('speechRateChanged', handleRateUpdate);
  }, []);

  useEffect(() => {
    const fetchStatuses = () => {
      setWordStatuses(safeParseJsonObject(`dialogueWordStatuses_${chapterId}`, {}));
    };
    fetchStatuses();
    window.addEventListener('wordStatusUpdated', fetchStatuses);
    return () => window.removeEventListener('wordStatusUpdated', fetchStatuses);
  }, [chapterId]);

  const studioAudioRef = useRef(null);

  const chNum = parseInt(chapterId, 10);
  const studioDialogue = (STUDIO_AUDIO_DATA.dialogues[chNum]?.sectionId === sectionId) 
    ? STUDIO_AUDIO_DATA.dialogues[chNum] 
    : null;

  const stopPlayingAll = useCallback(() => {
    // 1. Session ID'yi artırarak devam eden veya tetiklenecek sonraki adımları derhal geçersiz kıl
    playAllSessionRef.current += 1;

    // 2. Satırlar arası bekleme timer'ını temizle
    if (playAllTimeoutRef.current) {
      clearTimeout(playAllTimeoutRef.current);
      playAllTimeoutRef.current = null;
    }

    // 3. Stüdyo ses oynatıcıyı derhal durdur ve sıfırla
    if (studioAudioRef.current) {
      try {
        if (studioAudioRef.current._cleanupMetaListener) {
          studioAudioRef.current._cleanupMetaListener();
          studioAudioRef.current._cleanupMetaListener = null;
        }
        studioAudioRef.current.pause();
        studioAudioRef.current.onended = null;
        studioAudioRef.current.ontimeupdate = null;
        studioAudioRef.current.onerror = null;
      } catch (e) {}
    }

    // 4. Web Speech API konuşmasını derhal durdur
    cancelDutchSpeech();

    // 5. State'leri sıfırla
    setIsPlayingAll(false);
    setPlayingLineIdx(null);
    setActiveWordIdx(null);
    setActiveSentenceIdx(null);
  }, []);

  // Bileşen kapandığında veya sayfa değiştiğinde konuşmayı kes
  useEffect(() => {
    return () => {
      stopPlayingAll();
    };
  }, [stopPlayingAll]);

  useEffect(() => {
    setAnswers({});
    setShowResults(false);
    setSavedResult(safeParseJsonObject(`sectionExerciseResult_${sectionId}`, null));
    setActiveToast(null);
    setSelectedWords(null);
    setPopupAnchor(null);
    setClickedWordRaw("");
    stopPlayingAll();
  }, [sectionId, stopPlayingAll]);

  const handleSpeechRateChange = (e) => {
    const newRate = parseFloat(e.target.value);
    if (!isNaN(newRate)) {
      setCurrentSpeechRate(newRate);
      setSpeechRate(newRate);
      if (studioAudioRef.current) {
        studioAudioRef.current.playbackRate = newRate;
      }
    }
  };

  const resetSpeechRate = (e) => {
    if (e && e.stopPropagation) e.stopPropagation();
    setCurrentSpeechRate(1.0);
    setSpeechRate(1.0);
    if (studioAudioRef.current) {
      studioAudioRef.current.playbackRate = 1.0;
    }
  };

  const playWebSpeechSingleLine = (idx, line, currentSession) => {
    speakDutchWithHighlight(line.text, {
      speaker: line.speaker,
      rate: currentSpeechRate,
      onWord: (wIdx) => {
        if (playAllSessionRef.current === currentSession) {
          setActiveWordIdx(wIdx);
        }
      },
      onSentence: (sIdx) => {
        if (playAllSessionRef.current === currentSession) {
          setActiveSentenceIdx(sIdx);
        }
      },
      onEnd: () => {
        if (playAllSessionRef.current === currentSession) {
          setPlayingLineIdx(null);
          setActiveWordIdx(null);
          setActiveSentenceIdx(null);
        }
      },
      onError: () => {
        if (playAllSessionRef.current === currentSession) {
          setPlayingLineIdx(null);
          setActiveWordIdx(null);
          setActiveSentenceIdx(null);
        }
      }
    });
  };

  const handlePlaySingleLine = (idx, line, e) => {
    if (e && e.stopPropagation) e.stopPropagation();
    if (playingLineIdx === idx) {
      stopPlayingAll();
      return;
    }

    stopPlayingAll();
    const currentSession = ++playAllSessionRef.current;
    setPlayingLineIdx(idx);
    setIsPlayingAll(false);

    // EĞER BÖLÜM İÇİN DOĞAL STÜDYO KAYDI VARSA, DOĞRUDAN O SATIRIN ZAMAN ARALIĞINI DİNLET
    if (studioDialogue && studioDialogue.lines) {
      const lineTimingIdx = studioDialogue.lines.findIndex(l => l.idx === idx);
      const lineTiming = lineTimingIdx !== -1 ? studioDialogue.lines[lineTimingIdx] : null;
      if (lineTiming) {
        if (!studioAudioRef.current) {
          studioAudioRef.current = new Audio();
        }
        const audio = studioAudioRef.current;
        const prevTiming = lineTimingIdx > 0 ? studioDialogue.lines[lineTimingIdx - 1] : null;
        // MP3 çerçeve eşleme (seek jitter) ve ses donanımı başlangıç gecikmesinde ilk kelimenin
        // ilk hecesinin kesilmemesi için önceki satırın bitişinden sonraki sessizlik aralığından (150ms geriden) başlat
        const seekStart = prevTiming
          ? Math.max(prevTiming.end + 0.05, lineTiming.start - 0.15)
          : 0;

        const nextTiming = studioDialogue.lines[lineTimingIdx + 1];
        // Doğal ses sönümlemesi ve son kelimelerin kesilmemesi için:
        // Eğer sonraki satır varsa, sonraki satır başlamadan önceki sessizlik aralığına kadar çal.
        // Eğer son satır ise, dosya sonuna veya satır sonundan +0.6 saniye sonrasına kadar çal.
        const stopAt = nextTiming
          ? Math.max(lineTiming.end, nextTiming.start - 0.06)
          : (audio.duration ? Math.min(lineTiming.end + 0.60, audio.duration) : lineTiming.end + 0.60);

        const tokens = parseTextTokens(line.text);

        audio.ontimeupdate = () => {
          if (playAllSessionRef.current !== currentSession) return;
          const cur = audio.currentTime;
          const effectiveStopAt = nextTiming
            ? stopAt
            : (Number.isFinite(audio.duration) && audio.duration > 0
                ? Math.min(lineTiming.end + 0.60, audio.duration)
                : stopAt);

          // Bu satırın bitiş saniyesine (stopAt eşiğine) ulaşıldıysa durdur
          if (cur >= effectiveStopAt) {
            audio.pause();
            if (playAllSessionRef.current === currentSession) {
              setPlayingLineIdx(null);
              setActiveWordIdx(null);
              setActiveSentenceIdx(null);
            }
            return;
          }

          // Satır içi kelime ve cümle ışıklandırma
          if (tokens.length > 0) {
            const lineElapsed = cur - lineTiming.start;
            const lineDur = Math.max(0.1, lineTiming.end - lineTiming.start);
            const progress = Math.min(Math.max(lineElapsed / lineDur, 0), 1);
            const tokenTargetIdx = Math.min(Math.floor(progress * tokens.length), tokens.length - 1);
            setActiveWordIdx(tokenTargetIdx);
            if (tokens[tokenTargetIdx]) {
              setActiveSentenceIdx(tokens[tokenTargetIdx].sentenceIndex);
            }
          }
        };

        audio.onended = () => {
          if (playAllSessionRef.current === currentSession) {
            setPlayingLineIdx(null);
            setActiveWordIdx(null);
            setActiveSentenceIdx(null);
          }
        };

        seekAndPlayAudio(
          audio,
          studioDialogue.audioSrc,
          seekStart,
          currentSpeechRate,
          () => playAllSessionRef.current !== currentSession,
          () => playWebSpeechSingleLine(idx, line, currentSession)
        );
        return;
      }
    }

    playWebSpeechSingleLine(idx, line, currentSession);
  };

  const speakDutch = (text, e, speaker, idx) => {
    if (typeof idx === 'number') {
      const line = activeDialogue[idx] || { text, speaker };
      handlePlaySingleLine(idx, line, e);
    } else {
      if (e && e.stopPropagation) e.stopPropagation();
      stopPlayingAll();
      speakDutchAudio(text, { speaker, rate: currentSpeechRate });
    }
  };

  const playWebSpeechDialogue = (currentSession) => {
    let index = 0;

    const playNext = () => {
      if (playAllSessionRef.current !== currentSession) return;

      if (index >= activeDialogue.length) {
        setIsPlayingAll(false);
        setPlayingLineIdx(null);
        setActiveWordIdx(null);
        setActiveSentenceIdx(null);
        cancelDutchSpeech();
        return;
      }

      setPlayingLineIdx(index);
      const lineEl = document.getElementById(`dialogue-line-${index}`);
      if (lineEl) {
        lineEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      const line = activeDialogue[index];
      index++;

      speakDutchWithHighlight(line.text, {
        speaker: line.speaker,
        rate: currentSpeechRate,
        onWord: (wIdx) => {
          if (playAllSessionRef.current === currentSession) {
            setActiveWordIdx(wIdx);
          }
        },
        onSentence: (sIdx) => {
          if (playAllSessionRef.current === currentSession) {
            setActiveSentenceIdx(sIdx);
          }
        },
        onEnd: () => {
          if (playAllSessionRef.current !== currentSession) return;
          setActiveWordIdx(null);
          setActiveSentenceIdx(null);
          if (playAllTimeoutRef.current) clearTimeout(playAllTimeoutRef.current);
          playAllTimeoutRef.current = setTimeout(() => {
            if (playAllSessionRef.current !== currentSession) return;
            playNext();
          }, 450);
        },
        onError: () => {
          if (playAllSessionRef.current !== currentSession) return;
          playAllSessionRef.current += 1;
          if (playAllTimeoutRef.current) {
            clearTimeout(playAllTimeoutRef.current);
            playAllTimeoutRef.current = null;
          }
          setIsPlayingAll(false);
          setPlayingLineIdx(null);
          setActiveWordIdx(null);
          setActiveSentenceIdx(null);
        }
      });
    };

    playNext();
  };

  const handlePlayAllDialogue = (e) => {
    if (e && e.stopPropagation) e.stopPropagation();
    if (isPlayingAll) {
      stopPlayingAll();
      return;
    }

    if (!activeDialogue || activeDialogue.length === 0) return;

    // Önceki herhangi bir seslendirme veya timer'ı tamamen temizle
    stopPlayingAll();

    const currentSession = ++playAllSessionRef.current;
    setIsPlayingAll(true);

    // 1. EĞER BÖLÜM İÇİN DOĞAL STÜDYO KAYDI VARSA (Örn. Hoofdstuk 1)
    if (studioDialogue && studioDialogue.lines && studioDialogue.lines.length > 0) {
      if (!studioAudioRef.current) {
        studioAudioRef.current = new Audio();
      }
      const audio = studioAudioRef.current;

      const lines = studioDialogue.lines;

      audio.ontimeupdate = () => {
        if (playAllSessionRef.current !== currentSession) return;
        const cur = audio.currentTime;

        // cur saniyesinin ait olduğu satırı bul
        const currentLineTiming = lines.find(l => cur >= l.start && cur < l.end);
        if (currentLineTiming) {
          const lIdx = currentLineTiming.idx;
          setPlayingLineIdx(prevIdx => {
            if (prevIdx !== lIdx) {
              const lineEl = document.getElementById(`dialogue-line-${lIdx}`);
              if (lineEl) {
                lineEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
              }
              return lIdx;
            }
            return prevIdx;
          });

          // Satır içindeki kelimeleri ve cümleyi senkronize ışıklandır
          const lineData = activeDialogue[lIdx];
          if (lineData && lineData.text) {
            const tokens = parseTextTokens(lineData.text);
            if (tokens.length > 0) {
              const lineElapsed = cur - currentLineTiming.start;
              const lineDur = Math.max(0.1, currentLineTiming.end - currentLineTiming.start);
              const progress = Math.min(Math.max(lineElapsed / lineDur, 0), 1);
              const tokenTargetIdx = Math.min(Math.floor(progress * tokens.length), tokens.length - 1);
              setActiveWordIdx(tokenTargetIdx);
              if (tokens[tokenTargetIdx]) {
                setActiveSentenceIdx(tokens[tokenTargetIdx].sentenceIndex);
              }
            }
          }
        }
      };

      audio.onended = () => {
        if (playAllSessionRef.current === currentSession) {
          setIsPlayingAll(false);
          setPlayingLineIdx(null);
          setActiveWordIdx(null);
          setActiveSentenceIdx(null);
        }
      };

      seekAndPlayAudio(
        audio,
        studioDialogue.audioSrc,
        0,
        currentSpeechRate,
        () => playAllSessionRef.current !== currentSession,
        () => playWebSpeechDialogue(currentSession)
      );
      return;
    }

    // 2. STÜDYO KAYDI OLMAYAN BÖLÜMLER İÇİN WEB SPEECH MOTORU
    playWebSpeechDialogue(currentSession);
  };

// --- YENİ EKLENEN BULK (TOPLU) İŞARETLEME FONKSİYONU ---
  const handleMarkLineAsKnown = (e, cleanWords) => {
    e.stopPropagation();

    const allVocab = [...vocabulary, ...globalDictionary];
    const uniqueVocabMap = new Map();
    allVocab.forEach(item => uniqueVocabMap.set(item.nl.toLowerCase(), item));

    const pool = safeParseJsonObject('globalWordPool', {});
    const storageKey = `dialogueUnknowns_${chapterId}`;
    let existingUnknowns = safeParseJsonWordArray(storageKey, []);
    const newStatuses = { ...wordStatuses };
    let hasChanges = false;

    cleanWords.forEach(cleanWord => {
      if (!cleanWord) return;
      if (newStatuses[cleanWord] === 'known') return; // Zaten biliniyorsa geç

      let wordObj = null;

      // 1. Önce tam eşleşme ara (Exact match)
      if (uniqueVocabMap.has(cleanWord)) {
        wordObj = uniqueVocabMap.get(cleanWord);
      } else {
        // 2. "de", "het", "een" gibi article ile başlayanları ara
        const articleMatch = allVocab.find(v => 
          v.nl.toLowerCase() === `de ${cleanWord}` || 
          v.nl.toLowerCase() === `het ${cleanWord}` || 
          v.nl.toLowerCase() === `een ${cleanWord}`
        );

        if (articleMatch) {
          wordObj = articleMatch;
        } else {
          // 3. Parantez içi veya cümle içi kelimeleri regex ile ara (örn: "gedroomd (dromen)")
          try {
            const escaped = escapeRegExp(cleanWord);
            const startsWord = /^\w/.test(cleanWord);
            const endsWord = /\w$/.test(cleanWord);
            const left = startsWord ? '\\b' : '(?:^|[\\s.,?!:;–—"“”()[\\]/])';
            const right = endsWord ? '\\b' : '(?=$|[\\s.,?!:;–—"“”()[\\]/])';
            const regex = new RegExp(`${left}${escaped}${right}`, 'i');
            const boundaryMatch = allVocab.find(v => regex.test(v.nl));
            if (boundaryMatch) {
              wordObj = boundaryMatch;
            }
          } catch(err) { console.error(err); }
        }
      }

      // 4. Eğer sözlükte hiç yoksa, fallback listesine bak (bağlaçlar vb.)
      if (!wordObj) {
        const fallback = getFallbackEntry(cleanWord);
        if (fallback) {
          wordObj = {
            nl: cleanWord,
            en: fallback.en,
            tr: fallback.tr,
            example: "Uit de dialoog",
            chapter: chapterId
          };
        }
      }

      // Eğer geçerli bir sözlük/fallback kelimesi bulunduysa listeye ekle
      if (wordObj) {
        hasChanges = true;
        const entryWithChapter = {
          ...wordObj,
          chapter: chapterId,
          status: 'known',
          addedAt: new Date().toISOString()
        };
        pool[wordObj.nl.toLowerCase()] = entryWithChapter;
        existingUnknowns = existingUnknowns.filter(w => w.nl.toLowerCase() !== wordObj.nl.toLowerCase());
        
        newStatuses[cleanWord] = 'known';
        
        const lowerNL = wordObj.nl.toLowerCase();
        newStatuses[lowerNL] = 'known';
        
        if (lowerNL.includes('(')) {
          const parts = lowerNL.split('(');
          const mainPart = parts[0].trim();
          const insideParen = parts[1].replace(')', '').trim();
          if (mainPart) newStatuses[mainPart] = 'known';
          if (insideParen) newStatuses[insideParen] = 'known';
        }

        const articleMatch = lowerNL.match(/^(de|het|een)\s+(.+)$/);
        if (articleMatch) {
          newStatuses[articleMatch[2].trim()] = 'known';
        }
      }
    });

    if (hasChanges) {
      localStorage.setItem('globalWordPool', JSON.stringify(pool));
      localStorage.setItem(storageKey, JSON.stringify(existingUnknowns));
      localStorage.setItem(`dialogueWordStatuses_${chapterId}`, JSON.stringify(newStatuses));
      setWordStatuses(newStatuses);
      window.dispatchEvent(new Event('wordStatusUpdated'));
      window.dispatchEvent(new Event('progressUpdated'));
    }
  };
  // -------------------------------------------------------

  const openLookupForWord = (e, cleanWord, contextExample) => {
    e.stopPropagation();
    if (!cleanWord) return;
    setClickedWordRaw(cleanWord);

    const targetRect = e.currentTarget?.getBoundingClientRect?.();
    setPopupAnchor({
      clickX: e.clientX,
      clickY: e.clientY,
      targetRect: targetRect ? {
        left: targetRect.left,
        right: targetRect.right,
        top: targetRect.top,
        bottom: targetRect.bottom,
        width: targetRect.width,
        height: targetRect.height
      } : null
    });

    const matches = lookupWordMatches(cleanWord, {
      vocab: vocabulary,
      dictionary: globalDictionary,
      chapterId,
      isTr,
      contextExample: contextExample || (isTr ? 'Diyalogdan' : 'Uit de dialoog')
    });

    setSelectedWords(matches);
  };

  const handleWordClick = (e, wordIndex, cleanWords, contextExample) => {
    openLookupForWord(e, cleanWords[wordIndex], contextExample);
  };

  const renderClickableQuestion = (questionText) => {
    if (!questionText || typeof questionText !== 'string') return questionText;
    const tokens = parseTextTokens(questionText);
    if (tokens.length === 0) return questionText;

    const nodes = [];
    let cursor = 0;

    tokens.forEach((token, idx) => {
      if (token.startChar > cursor) {
        nodes.push(questionText.slice(cursor, token.startChar));
      }
      const isBlank = /_{2,}/.test(token.raw);
      const hasWordChar = /[a-zA-ZÀ-ÿ0-9]/.test(token.clean);

      if (isBlank || !hasWordChar) {
        nodes.push(token.raw);
      } else {
        const status = wordStatuses[token.clean];
        let wordColor = 'inherit';
        if (status === 'known') wordColor = '#34d399';
        if (status === 'unknown') wordColor = '#fb7185';

        nodes.push(
          <span
            key={`dq-tok-${idx}-${token.startChar}`}
            style={{
              color: wordColor,
              textDecoration: 'underline',
              textDecorationStyle: 'dotted',
              cursor: 'pointer'
            }}
            onClick={(e) => openLookupForWord(e, token.clean, questionText)}
            className="transition-colors duration-150 rounded-sm hover:text-brand-300"
          >
            {token.raw}
          </span>
        );
      }
      cursor = token.endChar;
    });

    if (cursor < questionText.length) {
      nodes.push(questionText.slice(cursor));
    }

    return nodes;
  };

  const saveToGlobalPool = (wordObj, status) => {
    const pool = safeParseJsonObject('globalWordPool', {});
    if (status === undefined) {
      delete pool[wordObj.nl.toLowerCase()];
    } else {
      pool[wordObj.nl.toLowerCase()] = {
        ...wordObj,
        chapter: chapterId,
        status,
        addedAt: new Date().toISOString()
      };
    }
    localStorage.setItem('globalWordPool', JSON.stringify(pool));
    window.dispatchEvent(new Event('wordStatusUpdated'));
    window.dispatchEvent(new Event('progressUpdated'));
  };

  const handleWordKnowledge = (wordObj, isKnown) => {
    const storageKey = `dialogueUnknowns_${chapterId}`;
    const existingUnknowns = safeParseJsonWordArray(storageKey, []);
    let updatedUnknowns;

    if (!isKnown) {
      if (!existingUnknowns.some(w => w.nl === wordObj.nl)) updatedUnknowns = [...existingUnknowns, wordObj];
      else updatedUnknowns = existingUnknowns;
    } else {
      updatedUnknowns = existingUnknowns.filter(w => w.nl !== wordObj.nl);
    }
    localStorage.setItem(storageKey, JSON.stringify(updatedUnknowns));

    saveToGlobalPool(wordObj, isKnown ? 'known' : 'unknown');

    const keysToUpdate = new Set();
    const lowerNL = wordObj.nl.toLowerCase();
    keysToUpdate.add(lowerNL);
    
    if (lowerNL.includes('(')) {
      const parts = lowerNL.split('(');
      const mainPart = parts[0].trim();
      const insideParen = parts[1].replace(')', '').trim();
      if (mainPart) keysToUpdate.add(mainPart);
      if (insideParen) keysToUpdate.add(insideParen);
    }

    const articleMatch = lowerNL.match(/^(de|het|een)\s+(.+)$/);
    if (articleMatch) {
      keysToUpdate.add(articleMatch[2].trim());
    }

    if (clickedWordRaw) {
      keysToUpdate.add(clickedWordRaw);
    }

    const newStatuses = { ...wordStatuses };
    keysToUpdate.forEach(key => {
      newStatuses[key] = isKnown ? 'known' : 'unknown';
    });

    setWordStatuses(newStatuses);
    localStorage.setItem(`dialogueWordStatuses_${chapterId}`, JSON.stringify(newStatuses));
    window.dispatchEvent(new Event('wordStatusUpdated'));
    setSelectedWords(null);
  };

  const handleRawWordToggle = (direction, e) => {
    e.stopPropagation();
    if (!clickedWordRaw) return;

    const currentStatus = wordStatuses[clickedWordRaw];
    let newStatus;

    if (direction === 'left') {
      if (currentStatus === 'known') newStatus = undefined; 
      else newStatus = 'unknown'; 
    } else if (direction === 'right') {
      if (currentStatus === 'unknown') newStatus = undefined; 
      else newStatus = 'known'; 
    }

    const storageKey = `dialogueUnknowns_${chapterId}`;
    const existingUnknowns = safeParseJsonWordArray(storageKey, []);
    let updatedUnknowns = existingUnknowns;

    if (newStatus === 'unknown') {
      if (!existingUnknowns.some(w => w.nl === clickedWordRaw)) {
        updatedUnknowns = [...existingUnknowns, {
          nl: clickedWordRaw, 
          en: "Not found in dictionary", 
          tr: "Sözlükte bulunamadı",
          example: "Manually marked by the user."
        }];
      }
    } else {
      updatedUnknowns = existingUnknowns.filter(w => w.nl !== clickedWordRaw);
    }
    localStorage.setItem(storageKey, JSON.stringify(updatedUnknowns));

    const wordObj = {
      nl: clickedWordRaw,
      en: "Not found in dictionary",
      tr: "Sözlükte bulunamadı",
      example: "Manually marked by the user."
    };
    saveToGlobalPool(wordObj, newStatus);

    const newStatuses = { ...wordStatuses };
    if (newStatus === undefined) {
      delete newStatuses[clickedWordRaw];
    } else {
      newStatuses[clickedWordRaw] = newStatus;
    }
    setWordStatuses(newStatuses);
    localStorage.setItem(`dialogueWordStatuses_${chapterId}`, JSON.stringify(newStatuses));
    window.dispatchEvent(new Event('wordStatusUpdated'));
  };

  const handleStarClick = (e) => {
    e.stopPropagation();
    if (isFav) toggleFavorite(sectionId, null);
    else setShowFavInput(true);
  };

  const saveFavorite = (e) => {
    e.stopPropagation();
    toggleFavorite(sectionId, favNote.trim() || (lang === 'tr' ? "Önemli Bölüm" : "Important Section"));
    setShowFavInput(false);
    setFavNote("");
  };

  const handleAnswerChange = (qId, value) => {
    setAnswers(prev => ({ ...prev, [qId]: value }));
    if (showResults) {
      setShowResults(false);
    }
  };

  const handleVerify = () => {
    setShowResults(true);
    const newStats = { ...qStats };
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;
    let total = 0;

    const groups = sectionData?.exerciseGroups || [];
    groups.forEach(group => {
      group.questions.forEach(q => {
        total += 1;
        const userAns = answers[q.id]?.toLowerCase().trim() || "";
        const isCorrect = isQuestionCorrect(userAns, q);
        if (!userAns) {
          unanswered += 1;
          incorrect += 1;
        } else if (isCorrect) {
          correct += 1;
        } else {
          incorrect += 1;
        }
        if (userAns !== "") {
          const current = newStats[q.id] || { correct: 0, incorrect: 0 };
          newStats[q.id] = {
            correct: current.correct + (isCorrect ? 1 : 0),
            incorrect: current.incorrect + (!isCorrect ? 1 : 0)
          };
        }
      });
    });
    setQStats(newStats);
    try {
      localStorage.setItem('questionStats', JSON.stringify(newStats));
    } catch (e) {}

    const resultData = { correct, incorrect, unanswered, total, ts: Date.now() };
    setSavedResult(resultData);
    try {
      localStorage.setItem(`sectionExerciseResult_${sectionId}`, JSON.stringify(resultData));
    } catch (e) {}
    setActiveToast(resultData);
  };

  return (
    <div className="space-y-6" onClick={() => { setSelectedWords(null); setShowFavInput(false); }}>
      
      {/* 1. DİYALOG ALANI */}
      <div className="bg-slate-900 rounded-2xl p-6 shadow-lg border border-slate-700 relative">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-2">
          <div className="flex items-center space-x-2">
            <i className="fa-solid fa-comments text-brand-400 text-lg"></i>
            <div>
              <h3 className="text-lg font-bold text-slate-100 leading-tight">Dialoog Lezen en Luisteren</h3>
              {isFav && typeof favorites?.[sectionId] === 'string' && favorites[sectionId] && (
                <span className="text-xs text-amber-400 font-medium flex items-center gap-1 mt-0.5">
                  <i className="fa-solid fa-star text-[10px]"></i> {favorites[sectionId]}
                </span>
              )}
            </div>
          </div>

          <div className="relative flex items-center space-x-2 sm:space-x-3 self-end sm:self-center">
            {/* TÜM DİYALOĞU OYNAT / DURDUR BUTONU */}
            {activeDialogue.length > 0 && (
              <button 
                onClick={handlePlayAllDialogue}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all shadow-sm ${
                  isPlayingAll 
                    ? 'bg-rose-900/50 text-rose-300 border-rose-600/80 shadow-rose-950/50' 
                    : 'bg-slate-800 text-brand-300 hover:text-white hover:bg-slate-700 border-slate-600'
                }`}
                title={isPlayingAll 
                  ? (lang === 'tr' ? 'Okumayı Durdur' : 'Stop Playing') 
                  : (lang === 'tr' ? 'Tüm Diyaloğu Karşılıklı Dinle' : 'Listen to Full Dialogue')}
              >
                <i className={`fa-solid ${isPlayingAll ? 'fa-stop text-rose-400' : 'fa-play text-brand-400 text-[10px]'}`}></i>
                <span className="hidden sm:inline">{isPlayingAll ? (lang === 'tr' ? 'Durdur' : 'Stop') : (lang === 'tr' ? 'Diyaloğu Dinle' : 'Play All')}</span>
              </button>
            )}

            {/* ANALOG SES HIZI KONTROLÜ (SLIDER / PITCH FADER) */}
            <div 
              className="flex items-center gap-1.5 sm:gap-2 bg-slate-950/70 border border-slate-700/80 hover:border-slate-600 rounded-xl px-2 py-1 shadow-inner transition-colors group select-none"
              title={lang === 'tr' ? `Konuşma Hızı: ${Number(currentSpeechRate).toFixed(2)}x (Kaydırarak ayarla, 1.0x için tıkla)` : `Speech Speed: ${Number(currentSpeechRate).toFixed(2)}x (Slide to adjust, click 1.0x to reset)`}
            >
              <i className="fa-solid fa-gauge-high text-teal-400 text-[11px] flex-shrink-0 group-hover:scale-110 transition-transform"></i>
              
              <input 
                type="range"
                min="0.6"
                max="1.4"
                step="0.05"
                value={currentSpeechRate}
                onChange={handleSpeechRateChange}
                className="analog-speed-slider w-14 sm:w-20 md:w-24 h-1.5 cursor-ew-resize flex-shrink-0"
              />

              <button 
                type="button"
                onClick={resetSpeechRate}
                title={lang === 'tr' ? "1.00x normal hıza sıfırla" : "Reset to 1.00x"}
                className="font-mono text-[10px] sm:text-[11px] font-extrabold text-teal-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-teal-500/60 px-1.5 py-0.5 rounded transition-all shadow-sm active:scale-95 flex-shrink-0"
              >
                {Number(currentSpeechRate).toFixed(2)}x
              </button>
            </div>

            <button onClick={(e) => { e.stopPropagation(); toggleCompleted(sectionId); }} className="text-xl transition-transform hover:scale-110 focus:outline-none ml-1">
              {isComp ? (
                <i className="fa-solid fa-circle-check text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.6)]"></i>
              ) : (
                <i className="fa-regular fa-circle-check text-slate-500 hover:text-emerald-400 transition-colors"></i>
              )}
            </button>

            <div className="flex items-center">
              <button onClick={handleStarClick} className="text-xl transition-transform hover:scale-110 focus:outline-none cursor-pointer">
                {isFav ? (
                  <i className="fa-solid fa-star text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"></i>
                ) : (
                  <i className="fa-regular fa-star text-slate-500 hover:text-amber-400 transition-colors"></i>
                )}
              </button>
            </div>

            {showFavInput && (
              <div className="flex items-center gap-1.5 bg-slate-900 border border-amber-500/50 p-1 rounded-xl shadow-lg animate-fadeIn" onClick={e => e.stopPropagation()}>
                <input
                  autoFocus
                  maxLength={100}
                  value={favNote}
                  onChange={e => setFavNote(e.target.value)}
                  onKeyDown={e => { 
                    if (e.key === 'Enter') saveFavorite(e); 
                    if (e.key === 'Escape') setShowFavInput(false);
                  }}
                  placeholder={lang === 'tr' ? "Notun (max 100 kar.)..." : "Your note (max 100 char.)..."}
                  className="bg-transparent text-slate-200 text-xs px-2.5 py-1 w-36 sm:w-44 focus:outline-none placeholder-slate-500"
                />
                <button onClick={saveFavorite} className="bg-amber-600 hover:bg-amber-500 text-white px-2 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center justify-center shadow-sm">
                  <i className="fa-solid fa-check"></i>
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-3">
          {activeDialogue.map((line, idx) => {
            const isLinePlaying = playingLineIdx === idx;

            // Anlatı ara geçişi / zaman atlaması kontrolü (örn. "Verteller: (...)")
            if (line.text.trim() === '(...)' || line.text.trim() === '...') {
              return (
                <div 
                  id={`dialogue-line-${idx}`}
                  key={idx} 
                  className={`py-2 px-4 rounded-xl flex items-center justify-center gap-3 text-xs text-slate-500 italic transition-all ${
                    isLinePlaying ? 'bg-amber-950/30 text-amber-300 ring-1 ring-amber-500/50' : ''
                  }`}
                >
                  <div className="h-px bg-slate-700/60 flex-1 max-w-[80px]"></div>
                  <span className="flex items-center gap-1.5 select-none font-medium text-[11px] text-slate-400">
                    <i className="fa-solid fa-hourglass-half text-[10px] text-slate-500"></i>
                    {lang === 'tr' ? 'kısa ara / sahne geçişi' : 'brief pause / transition'}
                  </span>
                  <div className="h-px bg-slate-700/60 flex-1 max-w-[80px]"></div>
                </div>
              );
            }

            const tokens = parseTextTokens(line.text);
            const cleanWords = tokens.map(t => t.clean);
            
            // Cümle bazlı gruplama
            const sentenceGroups = [];
            tokens.forEach((token, tokenIdx) => {
              const sIdx = token.sentenceIndex;
              if (!sentenceGroups[sIdx]) sentenceGroups[sIdx] = [];
              sentenceGroups[sIdx].push({ ...token, globalIndex: tokenIdx });
            });

            const style = getSpeakerStyle(line.speaker);

            const translationText = typeof line.translation === 'object' 
              ? line.translation[lang] || line.translation.tr 
              : line.translation;
              
            const flag = lang === 'tr' ? '🇹🇷' : '🇬🇧';

            return (
              <div 
                id={`dialogue-line-${idx}`}
                key={idx} 
                className={`p-3.5 rounded-xl flex items-start space-x-3 transition-all ${style.bg} border-l-4 ${style.border} ${
                  isLinePlaying 
                    ? 'ring-2 ring-amber-400/90 border-l-amber-400 bg-slate-800/95 shadow-[0_0_25px_rgba(251,191,36,0.25)] scale-[1.01]' 
                    : ''
                }`}
              >
                {/* --- DİNLEME VE TOPLU İŞARETLEME BUTONLARI --- */}
                <div className="flex flex-col gap-2 flex-shrink-0 mt-0.5">
                  <button 
                    onClick={(e) => handlePlaySingleLine(idx, line, e)} 
                    className={`border p-2 rounded-lg shadow-sm transition ${
                      isLinePlaying 
                        ? 'bg-amber-500 border-amber-300 text-slate-950 font-bold shadow-md shadow-amber-500/40 scale-105' 
                        : 'bg-slate-800 border-slate-600 hover:bg-slate-700 text-brand-400'
                    }`} 
                    title={isLinePlaying ? (lang === 'tr' ? 'Durdur' : 'Stop') : (lang === 'tr' ? 'Dinle' : 'Listen')}
                  >
                    <i className={`fa-solid ${isLinePlaying ? 'fa-stop text-slate-950' : 'fa-volume-high'}`}></i>
                  </button>
                  <button 
                    onClick={(e) => handleMarkLineAsKnown(e, cleanWords)} 
                    className="bg-slate-800 border border-slate-600 p-2 rounded-lg shadow-sm hover:bg-emerald-900/40 hover:border-emerald-500 hover:text-emerald-400 text-slate-500 transition" 
                    title={lang === 'tr' ? 'Tüm cümleyi biliyorum olarak işaretle' : 'Mark all words as known'}
                  >
                    <i className="fa-solid fa-check-double text-sm"></i>
                  </button>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className={`font-bold text-xs uppercase tracking-wider ${style.text}`}>
                      {line.speaker}
                    </span>
                    {isLinePlaying && (
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-amber-300 bg-amber-950/70 px-2.5 py-0.5 rounded-full border border-amber-600/60 shadow-[0_0_10px_rgba(245,158,11,0.25)] animate-pulse">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_5px_#fbbf24]"></span>
                        <span>{lang === 'tr' ? 'Seslendiriliyor...' : 'Playing...'}</span>
                      </span>
                    )}
                  </div>

                  <p className="text-sm font-semibold text-slate-200 leading-relaxed">
                    {sentenceGroups.map((group, sIdx) => {
                      const isSentenceActive = isLinePlaying && activeSentenceIdx === sIdx;
                      return (
                        <span 
                          key={sIdx}
                          className={`transition-colors duration-200 rounded-lg inline ${
                            isSentenceActive 
                              ? 'bg-amber-500/15 text-slate-100 px-1 py-0.5' 
                              : ''
                          }`}
                        >
                          {group.map((token) => {
                            const i = token.globalIndex;
                            const isWordActive = isLinePlaying && activeWordIdx === i;

                            let status = wordStatuses[token.clean]; 
                            if (!status) {
                              const checkPhrases = [
                                [[i-4, i-3, i-2, i-1, i], [i-3, i-2, i-1, i, i+1], [i-2, i-1, i, i+1, i+2], [i-1, i, i+1, i+2, i+3], [i, i+1, i+2, i+3, i+4]],
                                [[i-3, i-2, i-1, i], [i-2, i-1, i, i+1], [i-1, i, i+1, i+2], [i, i+1, i+2, i+3]],
                                [[i-2, i-1, i], [i-1, i, i+1], [i, i+1, i+2]],
                                [[i-1, i], [i, i+1]]
                              ];

                              for (const grp of checkPhrases) {
                                for (const indices of grp) {
                                  if (indices.every(idx => idx >= 0 && idx < cleanWords.length)) {
                                    const phrase = indices.map(idx => cleanWords[idx]).join(' ');
                                    if (wordStatuses[phrase]) {
                                      status = wordStatuses[phrase];
                                      break;
                                    }
                                  }
                                }
                                if (status) break;
                              }
                            }

                            let wordColor = 'inherit';
                            if (status === 'known') wordColor = '#34d399'; 
                            if (status === 'unknown') wordColor = '#fb7185';

                            return (
                              <React.Fragment key={i}>
                                <span 
                                  style={{ 
                                    color: isWordActive ? '#09090b' : wordColor, 
                                    textDecoration: isWordActive ? 'none' : 'underline', 
                                    textDecorationStyle: 'dotted', 
                                    cursor: 'pointer' 
                                  }} 
                                  onClick={(e) => handleWordClick(e, i, cleanWords, line.text)}
                                  className={`transition-colors duration-150 rounded-sm ${
                                    isWordActive 
                                      ? 'bg-amber-400 text-slate-950' 
                                      : 'hover:text-indigo-300'
                                  }`}
                                >
                                  {token.raw}
                                </span>
                                {' '}
                              </React.Fragment>
                            );
                          })}
                        </span>
                      );
                    })}
                  </p>
                  <p className="text-xs text-slate-400 mt-1 italic">{flag} {translationText}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. TEORİ / GRAMER ALANI */}
      {sectionData?.theory && (
        <div className="bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-700 animate-fadeIn">
          <div className="text-slate-300 leading-relaxed font-medium">
            {typeof sectionData.theory === 'function' ? sectionData.theory(lang) : sectionData.theory}
          </div>
        </div>
      )}

      {/* 3. EGZERSİZ ALANI */}
      {sectionData?.exerciseGroups && sectionData.exerciseGroups.length > 0 && (
        <div className="bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-700 space-y-6 animate-fadeIn">
          <h3 className="text-xl font-bold text-slate-100 border-b border-slate-700 pb-2 mb-4 flex items-center space-x-2">
            <i className="fa-solid fa-pen-to-square text-brand-400"></i>
            <span>{lang === 'tr' ? 'Bölüm Soruları' : 'Section Questions'}</span>
          </h3>

          {sectionData.exerciseGroups.map((group, gIdx) => {
            const groupInstruction =
              (isTr
                ? (group.instructionTr || group.instructionEn)
                : (group.instructionEn || group.instructionTr)) ||
              group.instruction ||
              group.instructions;

            return (
            <div key={gIdx} className="space-y-6 mb-8">
              <h4 className="font-bold text-brand-400 border-b border-slate-700/50 pb-2 flex items-center space-x-2">
                <i className="fa-solid fa-circle-question text-xs text-brand-400/70"></i>
                <span>{groupInstruction}</span>
              </h4>

              {group.questions.filter(q => q && q.question).map((q, idx) => {
                const userAns = answers[q.id];
                const isCorrect = isQuestionCorrect(userAns, q);
                const localizedQuestion = isTr ? (q.questionTr || q.questionEn) : (q.questionEn || q.questionTr);
                const fillInHint = isTr ? (q.hintTr || q.hintEn) : (q.hintEn || q.hintTr);
                const primaryCorrect = q.correctAnswer || (Array.isArray(q.acceptedAnswers) ? q.acceptedAnswers[0] : '') || '';
                const altAccepted = (Array.isArray(q.acceptedAnswers) ? q.acceptedAnswers : []).filter(
                  (ans) =>
                    ans !== null &&
                    ans !== undefined &&
                    String(ans).trim() !== '' &&
                    normalizeExerciseAnswer(ans) !== normalizeExerciseAnswer(primaryCorrect)
                );
                const explanationText = isTr
                  ? (q.explanationTr || q.explanationEn)
                  : (q.explanationEn || q.explanationTr);
                const fallbackExplanation = isTr
                  ? 'İpucu: Yukarıdaki bölüm açıklaması ve kelime listesiyle bu cümledeki dil bilgisini kontrol edin.'
                  : 'Note: Review the section grammar notes and vocabulary above for this sentence pattern.';

                return (
                  <div key={q.id} className="p-4 rounded-xl border border-slate-700 bg-slate-900/50 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-extrabold text-xs bg-slate-700 text-slate-300 px-2.5 py-1 rounded-md">Q{idx + 1}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-slate-200 break-words">
                          {renderClickableQuestion(q.question)}
                        </p>
                        {localizedQuestion && localizedQuestion !== q.question && (
                          <p className="text-xs text-slate-400 italic mt-1 break-words">
                            {localizedQuestion}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        aria-label={isTr ? 'Sesli dinle' : 'Listen'}
                        onClick={(e) => speakDutch(q.audioText || q.question, e)}
                        className="text-slate-500 hover:text-brand-400 text-xs transition-colors cursor-pointer"
                      >
                        <i className="fa-solid fa-volume-high"></i>
                      </button>
                    </div>

                    {q.image && (
                      <div className="rounded-xl overflow-hidden border border-slate-700/80 bg-slate-950/60 p-2 flex justify-center">
                        <img
                          src={resolveExerciseAssetUrl(q.image)}
                          alt={q.imageAlt || ''}
                          className="max-h-56 w-auto object-contain rounded-lg"
                          loading="lazy"
                        />
                      </div>
                    )}

                    <div className="pt-1">
                      {(q.type === 'multiple_choice' || q.type === 'image_multiple_choice') ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {(q.options || []).map((opt, oIdx) => {
                            let btnClass = "bg-slate-800 border-slate-600 text-slate-300 hover:border-brand-500 hover:bg-slate-700";
                            if (userAns === opt) btnClass = "bg-brand-600 text-white border-brand-500 shadow-sm";
                            if (showResults) {
                              if (opt === q.correctAnswer) btnClass = "bg-emerald-600 text-white border-emerald-500 font-bold";
                              else if (userAns === opt && !isCorrect) btnClass = "bg-rose-600 text-white border-rose-500";
                            }
                            return (
                              <button type="button" key={`${opt}_${oIdx}`} onClick={() => handleAnswerChange(q.id, opt)} className={`p-3 rounded-lg border text-xs text-left font-medium transition-all flex items-center justify-between gap-2 ${btnClass}`}>
                                <span className="break-words">{opt}</span>
                                {showResults && opt === q.correctAnswer && <i className="fa-solid fa-circle-check text-emerald-200 text-sm flex-shrink-0"></i>}
                                {showResults && userAns === opt && !isCorrect && <i className="fa-solid fa-circle-xmark text-rose-200 text-sm flex-shrink-0"></i>}
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <div>
                          <input 
                            type="text" 
                            placeholder={isTr ? "Cevabını yaz..." : "Type your answer..."} 
                            value={userAns || ''} 
                            onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                            className="p-3 w-full max-w-sm text-sm rounded-xl border border-slate-600 bg-slate-900 text-slate-200 placeholder-slate-500 focus:ring-2 focus:ring-brand-500 outline-none"
                          />
                          {fillInHint && (
                            <div className="mt-2 inline-flex items-start gap-1.5 px-2.5 py-1 rounded-lg bg-amber-950/30 border border-amber-700/40 text-amber-200/90 text-[11px] leading-snug">
                              <i className="fa-solid fa-circle-info text-amber-400 mt-0.5 flex-shrink-0 text-[10px]"></i>
                              <span>
                                <strong className="text-amber-300 mr-1">{isTr ? 'İpucu:' : 'Hint:'}</strong>
                                {fillInHint}
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {showResults && (
                      <div className={`p-3 rounded-lg text-xs leading-relaxed ${isCorrect ? "bg-emerald-900/30 text-emerald-300 border border-emerald-800" : "bg-rose-900/30 text-rose-300 border border-rose-800"}`}>
                        <div>
                          <span className="font-bold">{isCorrect ? (isTr ? "✔️ Juist! (Doğru)" : "✔️ Juist! (Correct)") : (isTr ? "❌ Onjuist. (Yanlış)" : "❌ Onjuist. (Incorrect)")} </span>
                          {!isCorrect && (
                            <span>
                              {isTr ? "Doğru cevap (Het goede antwoord is): " : "The correct answer is (Het goede antwoord is): "}
                              <strong className="text-white">{primaryCorrect}</strong>
                            </span>
                          )}
                        </div>
                        {!isCorrect && altAccepted.length > 0 && (
                          <div className="mt-1 text-[11px] opacity-90">
                            <span>{isTr ? 'Kabul edilen diğer cevaplar:' : 'Also accepted:'} </span>
                            <strong className="text-white">{altAccepted.join(', ')}</strong>
                          </div>
                        )}
                        <div className="mt-2 pt-2 border-t border-slate-700/60 flex items-start gap-2 text-slate-200/90 italic">
                          <i className="fa-solid fa-lightbulb text-amber-400 mt-0.5 flex-shrink-0 text-xs"></i>
                          <span>{explanationText || fallbackExplanation}</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            );
          })}

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-700">
            {savedResult ? (
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800/90 border border-slate-700 text-xs font-bold shadow-sm animate-fadeIn">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <i className="fa-solid fa-circle-check"></i> {savedResult.correct} {lang === 'tr' ? 'Doğru' : 'Correct'}
                </span>
                <span className="text-slate-600">•</span>
                <span className="flex items-center gap-1.5 text-rose-400">
                  <i className="fa-solid fa-circle-xmark"></i> {savedResult.incorrect} {lang === 'tr' ? 'Yanlış' : 'Incorrect'}
                </span>
                {savedResult.unanswered > 0 && (
                  <>
                    <span className="text-slate-600">•</span>
                    <span className="flex items-center gap-1 text-slate-400 font-medium">
                      {savedResult.unanswered} {lang === 'tr' ? 'Boş' : 'Empty'}
                    </span>
                  </>
                )}
              </div>
            ) : <div className="hidden sm:block"></div>}
            <button onClick={handleVerify} className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-sm font-bold shadow-lg transition cursor-pointer">
              {lang === 'tr' ? 'Cevapları Kontrol Et' : 'Verify Answers'}
            </button>
          </div>
        </div>
      )}

      {/* FLOATING TEST DEĞERLENDİRME BİLDİRİMİ */}
      <ExerciseResultToast 
        stats={activeToast} 
        lang={lang} 
        onClose={() => setActiveToast(null)} 
      />

      {/* 4. MODALS (Kelime Çeviri) */}
      <WordLookupPopup
        words={selectedWords}
        anchorRect={popupAnchor}
        onClose={() => setSelectedWords(null)}
        onSpeak={(nlWord, e) => speakDutch(nlWord, e)}
        onToggleKnown={handleWordKnowledge}
        wordStatuses={wordStatuses}
        clickedWordRaw={clickedWordRaw}
        onRawWordToggle={handleRawWordToggle}
        accentColor="brand"
        lang={lang}
        isTr={isTr}
        maxInitialItems={5}
        zIndexClass="z-50"
      />
    </div>
  );
}
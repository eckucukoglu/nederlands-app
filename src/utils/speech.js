// src/utils/speech.js
import {
  canDecodeOrPlayAudio,
  clearBundledAudioCache,
  getBundledAudioInfo,
  getSharedAudioElement,
  hasBundledSpeechAudio,
  pauseSharedAudioElementIfCreated,
  playBundledAudioClip,
  stopBundledAudioPlayback,
} from './bundledSpeechAudio';
import {
  isOfflineDutchTtsSupported,
  resetOfflineDutchTtsForTests,
  speakWithOfflineDutchTts,
  stopOfflineDutchTts,
} from './offlineDutchTts';

// Varsayılan konuşma hızı: 1.0x (Orijinal doğal konuşma hızı, ses kalitesi ve netlik için en ideali)
const DEFAULT_SPEECH_RATE = 1.0;

const getPublicUrlPrefix = () => {
  if (typeof process !== 'undefined' && process.env && process.env.PUBLIC_URL) {
    return process.env.PUBLIC_URL;
  }
  return '';
};

const emitSpeechEvent = (eventName, detail = {}) => {
  if (typeof window === 'undefined') return;
  const payload = {
    ...detail,
    event: eventName,
    timestamp: Date.now(),
  };
  if (!Array.isArray(window.__dutchSpeechHistory)) {
    window.__dutchSpeechHistory = [];
  }
  window.__dutchSpeechHistory.push(payload);
  if (window.__dutchSpeechHistory.length > 20) {
    window.__dutchSpeechHistory.splice(0, window.__dutchSpeechHistory.length - 20);
  }
  window.__dutchSpeechLastEvent = payload;
  try {
    window.dispatchEvent(new CustomEvent(eventName, { detail: payload }));
  } catch (e) {}
};

export const getSpeechRate = () => {
  if (typeof window === 'undefined') return DEFAULT_SPEECH_RATE;
  const saved = localStorage.getItem('speechRate');
  if (saved) {
    const parsed = parseFloat(saved);
    if (!isNaN(parsed) && parsed >= 0.5 && parsed <= 2.0) {
      return parsed;
    }
  }
  return DEFAULT_SPEECH_RATE;
};

export const setSpeechRate = (rate) => {
  if (typeof window === 'undefined') return DEFAULT_SPEECH_RATE;
  const validRate = Math.min(Math.max(parseFloat(rate) || DEFAULT_SPEECH_RATE, 0.5), 2.0);
  localStorage.setItem('speechRate', validRate.toString());
  window.dispatchEvent(new CustomEvent('speechRateChanged', { detail: validRate }));
  return validRate;
};

// Sistemdeki mevcut sesleri al
let cachedVoices = [];
const voicePollTimers = [];

export const getVoices = () => {
  if (typeof window === 'undefined' || !window.speechSynthesis) return [];
  const currentVoices = window.speechSynthesis.getVoices();
  if (currentVoices && currentVoices.length > 0) {
    cachedVoices = currentVoices;
    return currentVoices;
  }
  return cachedVoices;
};

// Tarayıcı sesleri hazır olduğunda önbelleği derhal güncelle
if (typeof window !== 'undefined' && window.speechSynthesis) {
  const updateVoices = () => {
    try {
      const v = window.speechSynthesis.getVoices();
      if (v && v.length > 0) cachedVoices = v;
    } catch (e) {}
  };
  updateVoices();
  if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = updateVoices;
  }
  try {
    window.speechSynthesis.addEventListener('voiceschanged', updateVoices);
  } catch (e) {}
  // Farklı tarayıcılarda (Chrome/Safari) asenkron ilk yüklemeyi yakalamak için kademeli yoklama
  [50, 150, 400, 1000].forEach((delay) => {
    const t = setTimeout(updateVoices, delay);
    if (t && typeof t.unref === 'function') t.unref();
    voicePollTimers.push(t);
  });
}

// Bir sesin kesinlikle Hollandaca olup olmadığını denetle (İngilizce ve diğer tüm yabancı sesleri reddeder)
export const isRealDutchVoice = (voice) => {
  if (!voice || typeof voice !== 'object') return false;
  const l = (voice.lang || '').toLowerCase().replace('_', '-').trim();
  const n = (voice.name || '').toLowerCase();

  // Dil kodu mevcutsa yalnızca gerçek Hollandaca/Flaman kodları (nl*, nld*) kabul edilir
  if (l) {
    return l.startsWith('nl') || l.startsWith('nld');
  }

  // Dil kodu boşsa yalnızca adı açıkça Hollandaca olan ve "english" içermeyen ses kabul edilir
  return (n.includes('nederlands') || n.includes('flemish') || n.includes('dutch')) && !n.includes('english');
};

// En kaliteli, doğal ve insansı Hollandaca sesleri filtrele ve puanla
export const getDutchVoices = () => {
  const voices = getVoices();
  if (!voices || voices.length === 0) return [];

  const dutchVoices = voices.filter(isRealDutchVoice);

  return dutchVoices.sort((a, b) => {
    const score = (voice) => {
      let s = 100;
      const n = (voice.name || '').toLowerCase();
      const l = (voice.lang || '').toLowerCase().replace('_', '-');

      // 1. En Üst Seviye: Modern Neural / Natural Online Sesler (Edge, Azure Neural)
      if (n.includes('natural') || n.includes('neural')) s += 120;
      if (n.includes('online')) s += 40;

      // 2. Apple Siri & Premium / Enhanced Sesleri (Safari, iOS, macOS)
      if (n.includes('siri')) s += 100;
      if (n.includes('premium')) s += 90;
      if (n.includes('enhanced')) s += 80;

      // 3. Google Yüksek Kaliteli Bulut & WaveNet Sesleri (Chrome Desktop & Android)
      if (n.includes('google')) s += 70;
      if (n.includes('wavenet') || n.includes('network')) s += 50;

      // 4. Standart Hollanda Aksanı (nl-NL standardı, Belçika flaman yerine öncelikli)
      if (l === 'nl-nl' || l === 'nl') s += 20;
      if (l === 'nl-be') s += 10;
      if (voice.default) s += 5;

      // 5. Mekanik / Düşük Kaliteli Sesleri Güçlü Şekilde Geriye At
      if (n.includes('compact')) s -= 50;
      if (
        n.includes('espeak') ||
        n.includes('festival') ||
        n.includes('mbrola') ||
        n.includes('flite') ||
        n.includes('speech-dispatcher')
      ) {
        s -= 400;
      }

      return s;
    };
    return score(b) - score(a);
  });
};

export const canUseDutchWebSpeech = () =>
  typeof window !== 'undefined' &&
  Boolean(window.speechSynthesis) &&
  typeof SpeechSynthesisUtterance !== 'undefined' &&
  getDutchVoices().length > 0;

// Konuşmacının adından veya rolünden cinsiyet tespiti
export const detectSpeakerGender = (speakerName = '') => {
  if (!speakerName) return 'neutral';

  const raw = speakerName.trim().toLowerCase();
  const normalized = raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  const words = normalized.split(/[\s,/-]+/);

  const femaleRoles = [
    'vrouw', 'mevrouw', 'meisje', 'moeder', 'dochter', 'zus', 'oma', 'tante',
    'vriendin', 'serveerster', 'verkoopster', 'caissiere', 'doktersassistente',
    'assistente', 'buurvrouw', 'dame', 'lerares', 'studente', 'vrouwen', 'dames',
  ];

  const maleRoles = [
    'man', 'meneer', 'jongen', 'vader', 'zoon', 'broer', 'opa', 'oom',
    'vriend', 'ober', 'verkoper', 'makelaar', 'fietsenmaker', 'huisarts',
    'dokter', 'arts', 'politieagent', 'agent', 'portier', 'buschauffeur',
    'buurman', 'heer', 'docent', 'cursist', 'leraar', 'student', 'verteller',
    'voorbijganger', 'mannen', 'heren',
  ];

  const femaleNames = new Set([
    'amira', 'anna', 'anouk', 'ayse', 'christine', 'colette', 'claire', 'edit', 'elena',
    'ellen', 'emma', 'eva', 'fatima', 'fenna', 'fleur', 'janine', 'karin', 'kirsten',
    'laura', 'lisa', 'lotte', 'maria', 'marit', 'ning', 'patricia', 'sandra',
    'sanne', 'sarah', 'saskia', 'selin', 'sophie', 'susy', 'tina', 'charlotte', 'willeke',
    'inge', 'danielle', 'esther', 'monique', 'astrid', 'bianca',
  ]);

  const maleNames = new Set([
    'andres', 'arthur', 'bart', 'bas', 'bert', 'bram', 'daan', 'dijs',
    'finn', 'frank', 'hans', 'jan', 'jasper', 'lars', 'levi', 'luc',
    'lucas', 'maarten', 'milan', 'paul', 'peter', 'ruben', 'sam', 'sem',
    'tjeerd', 'tom', 'xander', 'willem', 'johan', 'thijs', 'stefan', 'koen',
    'mark', 'arjan', 'dennis', 'tim', 'jeroen', 'sander', 'erik', 'kevin',
  ]);

  for (const role of femaleRoles) {
    if (words.includes(role) || normalized.includes(role)) return 'female';
  }
  for (const role of maleRoles) {
    if (words.includes(role) || normalized.includes(role)) return 'male';
  }

  for (const w of words) {
    if (femaleNames.has(w)) return 'female';
    if (maleNames.has(w)) return 'male';
  }

  return 'neutral';
};

export const getSpeakerVoiceConfig = (speakerName = '') => {
  const gender = detectSpeakerGender(speakerName);
  const dutchVoices = getDutchVoices();
  const selectedVoice = dutchVoices.length > 0 ? dutchVoices[0] : null;
  const pitch = 1.0;

  return { pitch, voice: selectedVoice, gender };
};

// Çöp toplayıcının (GC) konuşma devam ederken utterance nesnesini silmesini engelleyen güçlü referans kümesi
const activeUtterances = new Set();
if (typeof window !== 'undefined') {
  window._activeDutchUtterances = activeUtterances;
}

let currentHighlightSession = 0;
let unpauseWatchdogTimer = null;

const startUnpauseWatchdog = () => {
  if (unpauseWatchdogTimer) clearInterval(unpauseWatchdogTimer);
  unpauseWatchdogTimer = setInterval(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      if (window.speechSynthesis.speaking && window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    }
  }, 1000);
  if (unpauseWatchdogTimer && typeof unpauseWatchdogTimer.unref === 'function') {
    unpauseWatchdogTimer.unref();
  }
};

const stopUnpauseWatchdog = () => {
  if (unpauseWatchdogTimer) {
    clearInterval(unpauseWatchdogTimer);
    unpauseWatchdogTimer = null;
  }
};

export const getSharedAudio = () => getSharedAudioElement();

// Legacy pure URL helper kept exported only for unit test backwards compatibility; never called at runtime.
export const getDutchAudioUrl = (text) => {
  if (!text) return '';
  return `https://translate.google.com/translate_tts?ie=UTF-8&tl=nl&client=tw-ob&q=${encodeURIComponent(text)}`;
};

// Seslendirmeyi anında durdurma fonksiyonu
export const cancelDutchSpeech = () => {
  currentHighlightSession++;
  stopUnpauseWatchdog();
  activeUtterances.clear();
  stopBundledAudioPlayback();
  stopOfflineDutchTts();

  if (typeof window !== 'undefined') {
    pauseSharedAudioElementIfCreated();
    if (window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
  }
};

export const resetSpeechStateForTests = () => {
  cancelDutchSpeech();
  while (voicePollTimers.length > 0) {
    const timer = voicePollTimers.pop();
    clearTimeout(timer);
  }
  cachedVoices = [];
  activeUtterances.clear();
  clearBundledAudioCache();
  resetOfflineDutchTtsForTests();
  if (typeof window !== 'undefined') {
    window.__dutchSpeechHistory = [];
    window.__dutchSpeechLastEvent = null;
  }
};

// Kelime tokenını noktalama işaretlerinden temizle (iç kesme işaretlerini, 's ön ekini ve HH.MM saatlerini koru)
export const cleanTextToken = (raw) => {
  if (!raw || typeof raw !== 'string') return '';
  let s = raw.trim().replace(/[’‘]/g, "'");
  s = s.replace(/^[.,?!:;–—"“”()[\]…]+/, '').replace(/[.,?!:;–—"“”()[\]…]+$/, '');
  if (/^'s$/i.test(s)) {
    return "'s";
  }
  s = s.replace(/^'+/, '').replace(/'+$/, '');
  return s.toLowerCase();
};

// Metni kelime ve cümle tokenlarına ayırarak karakter konumlarını hesapla
export const parseTextTokens = (text) => {
  if (!text || typeof text !== 'string') return [];
  const tokens = [];
  let currentSentence = 0;
  const regex = /\S+/g;
  let match;

  while ((match = regex.exec(text)) !== null) {
    const raw = match[0];
    const startChar = match.index;
    const endChar = match.index + raw.length;
    const clean = cleanTextToken(raw);

    tokens.push({
      raw,
      clean,
      startChar,
      endChar,
      sentenceIndex: currentSentence,
    });

    if (/[.!?]+["'”’]?$/.test(raw)) {
      currentSentence++;
    }
  }

  return tokens;
};

// Karakter indeksine göre en uygun kelime token indeksini bul
export const findTokenIndexAtChar = (tokens, charIndex) => {
  if (!tokens || tokens.length === 0) return -1;
  for (let i = 0; i < tokens.length; i++) {
    const nextStart = i < tokens.length - 1 ? tokens[i + 1].startChar : tokens[i].endChar + 9999;
    if (charIndex >= tokens[i].startChar && charIndex < nextStart) {
      return i;
    }
  }
  let closest = 0;
  let minDiff = Infinity;
  for (let i = 0; i < tokens.length; i++) {
    const diff = Math.abs(tokens[i].startChar - charIndex);
    if (diff < minDiff) {
      minDiff = diff;
      closest = i;
    }
  }
  return closest;
};

// Uzun metinleri ve paragrafları tarayıcının 15 saniyelik kesilme sınırına takılmayacak
// doğal cümle ve cümlecik parçalarına bölen akıllı bölme fonksiyonu
export const buildSpeechChunks = (text, tokens, maxChunkLength = 160) => {
  if (!tokens || tokens.length === 0) {
    if (!text || !text.trim()) return [];
    return [{
      sentenceIndex: 0,
      text: text.trim(),
      startChar: 0,
      endChar: text.length,
      startTokenIdx: 0,
      endTokenIdx: 0,
    }];
  }

  const sentences = [];
  tokens.forEach((t, idx) => {
    const sIdx = t.sentenceIndex;
    if (!sentences[sIdx]) sentences[sIdx] = [];
    sentences[sIdx].push({ ...t, tokenIdx: idx });
  });

  const chunks = [];

  sentences.forEach((sTokens, sIdx) => {
    if (!sTokens || sTokens.length === 0) return;

    const sStartChar = sTokens[0].startChar;
    const sEndChar = sTokens[sTokens.length - 1].endChar;
    const sText = text.substring(sStartChar, sEndChar);

    if (sText.length <= maxChunkLength && sTokens.length <= 22) {
      chunks.push({
        sentenceIndex: sIdx,
        text: sText,
        startChar: sStartChar,
        endChar: sEndChar,
        startTokenIdx: sTokens[0].tokenIdx,
        endTokenIdx: sTokens[sTokens.length - 1].tokenIdx,
      });
      return;
    }

    let currentChunkTokens = [];
    let currentStartChar = sTokens[0].startChar;

    for (let i = 0; i < sTokens.length; i++) {
      const t = sTokens[i];
      currentChunkTokens.push(t);
      const curLength = t.endChar - currentStartChar;
      const isClauseBoundary = /[;,:\-–—]$/.test(t.raw) || (t.raw.endsWith(',') && curLength > 50);
      const isTooLong = curLength >= maxChunkLength && i < sTokens.length - 1;

      if ((isClauseBoundary && curLength > 40) || isTooLong) {
        const cEndChar = t.endChar;
        chunks.push({
          sentenceIndex: sIdx,
          text: text.substring(currentStartChar, cEndChar),
          startChar: currentStartChar,
          endChar: cEndChar,
          startTokenIdx: currentChunkTokens[0].tokenIdx,
          endTokenIdx: currentChunkTokens[currentChunkTokens.length - 1].tokenIdx,
        });
        currentChunkTokens = [];
        if (i + 1 < sTokens.length) {
          currentStartChar = sTokens[i + 1].startChar;
        }
      }
    }

    if (currentChunkTokens.length > 0) {
      const lastToken = currentChunkTokens[currentChunkTokens.length - 1];
      chunks.push({
        sentenceIndex: sIdx,
        text: text.substring(currentStartChar, lastToken.endChar),
        startChar: currentStartChar,
        endChar: lastToken.endChar,
        startTokenIdx: currentChunkTokens[0].tokenIdx,
        endTokenIdx: lastToken.tokenIdx,
      });
    }
  });

  return chunks;
};

const PUNCTUATION_ONLY_REGEX = /^[\s().,?!–—…_:;\-[\]"'“”‘’]+$/;

// Seslendirmeyi 3 katmanlı Hollandaca ses hattı + kelime/cümle vurgulama ile yürüten ana fonksiyon
export const speakDutchWithHighlight = (text, options = {}) => {
  if (typeof window === 'undefined') {
    if (options.onEnd) options.onEnd();
    return { cancel: () => {} };
  }
  if (!text || typeof text !== 'string') {
    if (options.onEnd) options.onEnd();
    return { cancel: () => {} };
  }

  const trimmed = text.trim();
  if (!trimmed || PUNCTUATION_ONLY_REGEX.test(trimmed)) {
    if (options.onEnd) options.onEnd();
    return { cancel: () => {} };
  }

  const tokens = parseTextTokens(text);
  const chunks = buildSpeechChunks(text, tokens);

  if (chunks.length === 0) {
    if (options.onEnd) options.onEnd();
    return { cancel: () => {} };
  }

  // Önceki seslendirmeyi durdur ve yeni oturum başlat
  cancelDutchSpeech();
  const sessionId = currentHighlightSession;

  let currentChunkTimers = null;
  let interChunkTimer = null;
  let currentWordIdx = -1;
  let currentSentIdx = -1;
  let lastTier = null;
  let lastAssetUrl = null;

  const emitWord = (idx) => {
    if (sessionId !== currentHighlightSession) return;
    if (idx === currentWordIdx) return;
    currentWordIdx = idx;

    if (options.onWord) {
      options.onWord(idx, idx !== null && idx >= 0 ? tokens[idx] : null);
    }

    if (idx !== null && idx >= 0 && tokens[idx]) {
      const sIdx = tokens[idx].sentenceIndex;
      if (sIdx !== currentSentIdx) {
        currentSentIdx = sIdx;
        if (options.onSentence) options.onSentence(sIdx);
      }
    } else {
      if (currentSentIdx !== null) {
        currentSentIdx = null;
        if (options.onSentence) options.onSentence(null);
      }
    }
  };

  const cleanup = () => {
    if (currentChunkTimers) {
      currentChunkTimers();
      currentChunkTimers = null;
    }
    if (interChunkTimer) {
      clearTimeout(interChunkTimer);
      interChunkTimer = null;
    }
    stopUnpauseWatchdog();
    emitWord(null);
  };

  const currentRate = options.rate !== undefined ? options.rate : getSpeechRate();
  const { pitch, voice } = getSpeakerVoiceConfig(options.speaker);
  const currentPitch = options.pitch !== undefined ? options.pitch : pitch;

  const startWordHighlighter = (startTime, totalDurationMs, chunkText, chunkTokens, baseTokenIdx, setTimers) => {
    if (!chunkTokens || chunkTokens.length === 0) return;
    const safeDurMs = Math.max(100, Number(totalDurationMs) || 500);
    const charsPerSec = Math.max(1, chunkText.length) / (safeDurMs / 1000);
    let cumulative = 0;
    const wordTimes = chunkTokens.map((t, idx) => {
      const nextStart = idx < chunkTokens.length - 1 ? chunkTokens[idx + 1].startChar : t.endChar;
      const spanLen = Math.max(t.raw.length, nextStart - t.startChar);
      let duration = (spanLen / charsPerSec) * 1000;
      if (/[;,:\-–—]$/.test(t.raw)) duration += 120;
      else if (/[.!?]$/.test(t.raw)) duration += 200;
      const startMs = cumulative;
      cumulative += duration;
      return { tokenIdx: baseTokenIdx + idx, startMs };
    });

    const intervalId = setInterval(() => {
      if (sessionId !== currentHighlightSession) {
        clearInterval(intervalId);
        return;
      }
      const elapsed = Date.now() - startTime;
      let targetIdx = baseTokenIdx;
      for (let i = 0; i < wordTimes.length; i++) {
        if (elapsed >= wordTimes[i].startMs) {
          targetIdx = wordTimes[i].tokenIdx;
        } else {
          break;
        }
      }
      if (targetIdx >= currentWordIdx) {
        emitWord(targetIdx);
      }
    }, 35);
    if (typeof intervalId.unref === 'function') intervalId.unref();
    setTimers(intervalId);
  };

  const triggerTier4Error = (failedText, errOrReason) => {
    if (sessionId !== currentHighlightSession) return;
    cleanup();
    const err =
      errOrReason instanceof Error
        ? errOrReason
        : new Error(typeof errOrReason === 'string' ? errOrReason : 'No Dutch audio runtime available');
    const reason =
      err.name === 'NotAllowedError'
        ? 'autoplay-blocked'
        : err.code || 'no-dutch-audio-available';

    emitSpeechEvent('dutchSpeechError', {
      text: failedText,
      reason,
      message: err.message,
      rate: currentRate,
      lang: 'nl-NL',
    });

    if (typeof options.onError === 'function') {
      options.onError(err);
    } else if (typeof options.onEnd === 'function') {
      options.onEnd();
    }
  };

  const playChunk = (index, skipTier1 = false, initialPriorErr = null) => {
    if (sessionId !== currentHighlightSession) return;

    if (index >= chunks.length) {
      cleanup();
      emitSpeechEvent('dutchSpeechEnded', {
        text: trimmed,
        tier: lastTier,
        assetUrl: lastAssetUrl,
        rate: currentRate,
        lang: 'nl-NL',
      });
      if (options.onEnd) options.onEnd();
      return;
    }

    const chunk = chunks[index];
    const chunkTokens = tokens.slice(chunk.startTokenIdx, chunk.endTokenIdx + 1);

    if (options.onSentence) {
      currentSentIdx = chunk.sentenceIndex;
      options.onSentence(chunk.sentenceIndex);
    }
    if (chunk.startTokenIdx !== undefined && chunk.startTokenIdx >= 0) {
      emitWord(chunk.startTokenIdx);
    }

    let chunkTimer = null;
    let watchdogTimer = null;
    let hasAdvanced = false;

    const clearCurrentTimers = () => {
      if (chunkTimer) {
        clearInterval(chunkTimer);
        chunkTimer = null;
      }
      if (watchdogTimer) {
        clearTimeout(watchdogTimer);
        watchdogTimer = null;
      }
    };
    currentChunkTimers = clearCurrentTimers;

    const advanceToNextChunk = () => {
      if (hasAdvanced) return;
      hasAdvanced = true;
      clearCurrentTimers();
      if (sessionId !== currentHighlightSession) return;

      if (index + 1 >= chunks.length) {
        cleanup();
        emitSpeechEvent('dutchSpeechEnded', {
          text: trimmed,
          tier: lastTier,
          assetUrl: lastAssetUrl,
          rate: currentRate,
          lang: 'nl-NL',
        });
        if (options.onEnd) options.onEnd();
        return;
      }

      const lastToken = chunkTokens[chunkTokens.length - 1];
      const lastRaw = lastToken ? lastToken.raw : '';
      let pauseDuration = 320;
      if (/[?!]/.test(lastRaw)) {
        pauseDuration = 380;
      } else if (/[,;:]/.test(lastRaw)) {
        pauseDuration = 200;
      }

      const scaledPause = Math.round(pauseDuration / Math.max(0.7, Math.min(1.5, currentRate)));
      interChunkTimer = setTimeout(() => {
        interChunkTimer = null;
        if (sessionId !== currentHighlightSession) return;
        playChunk(index + 1);
      }, scaledPause);
      if (typeof interChunkTimer.unref === 'function') interChunkTimer.unref();
    };

    const runWordHighlighter = (startTime, totalDurationMs) => {
      startWordHighlighter(
        startTime,
        totalDurationMs,
        chunk.text,
        chunkTokens,
        chunk.startTokenIdx,
        (intervalId) => {
          chunkTimer = intervalId;
        }
      );
    };

    // Tier 3: Self-Contained Offline Dutch Synthesizer (mespeak 'nl')
    const attemptTier3 = (priorErr) => {
      if (sessionId !== currentHighlightSession) return;
      if (!isOfflineDutchTtsSupported()) {
        triggerTier4Error(chunk.text, priorErr || 'no-dutch-audio-available');
        return;
      }

      speakWithOfflineDutchTts(chunk.text, {
        rate: currentRate,
        pitch: currentPitch,
        isCancelled: () => sessionId !== currentHighlightSession,
        onStart: (effectiveDurationMs) => {
          if (sessionId !== currentHighlightSession) return;
          lastTier = 'offline-dutch-tts';
          lastAssetUrl = `${getPublicUrlPrefix()}/tts/nl.json`;
          emitSpeechEvent('dutchSpeechStarted', {
            text: chunk.text,
            tier: 'offline-dutch-tts',
            rate: currentRate,
            lang: 'nl-NL',
            assetUrl: lastAssetUrl,
          });
          if (index === 0 && options.onStart) options.onStart();
          runWordHighlighter(Date.now(), effectiveDurationMs);
        },
        onEnd: () => {
          advanceToNextChunk();
        },
        onError: (err) => {
          triggerTier4Error(chunk.text, err || priorErr);
        },
      });
    };

    // Tier 2: Verified Native Dutch Web Speech API (NEVER called if no Dutch voice exists)
    const attemptTier2 = (priorErr) => {
      if (sessionId !== currentHighlightSession) return;
      if (!canUseDutchWebSpeech() || !voice || !isRealDutchVoice(voice)) {
        attemptTier3(priorErr);
        return;
      }

      startUnpauseWatchdog();

      const utterance = new SpeechSynthesisUtterance(chunk.text);
      utterance.volume = 1.0;
      utterance.rate = currentRate;
      utterance.pitch = currentPitch;
      utterance.voice = voice;
      utterance.lang = voice.lang || 'nl-NL';

      activeUtterances.add(utterance);

      const maxExpectedMs = Math.max(3000, (chunk.text.length / (7 * currentRate)) * 1000 + 3000);
      watchdogTimer = setTimeout(() => {
        if (sessionId !== currentHighlightSession) return;
        if (activeUtterances.has(utterance)) {
          activeUtterances.delete(utterance);
          advanceToNextChunk();
        }
      }, maxExpectedMs);
      if (typeof watchdogTimer.unref === 'function') watchdogTimer.unref();

      utterance.onstart = () => {
        if (sessionId !== currentHighlightSession) return;
        lastTier = 'web-speech-dutch';
        lastAssetUrl = null;
        emitSpeechEvent('dutchSpeechStarted', {
          text: chunk.text,
          tier: 'web-speech-dutch',
          rate: currentRate,
          lang: utterance.lang || 'nl-NL',
          assetUrl: null,
          voiceName: voice.name || '',
        });
        if (index === 0 && options.onStart) options.onStart();
        const estDurationMs = Math.max(700, (chunk.text.length / (13.5 * currentRate)) * 1000);
        runWordHighlighter(Date.now(), estDurationMs);
      };

      utterance.onboundary = (e) => {
        if (sessionId !== currentHighlightSession) return;
        if (e.name && e.name !== 'word') return;
        clearCurrentTimers();
        const charIdx = e.charIndex !== undefined ? e.charIndex : 0;
        for (let i = 0; i < chunkTokens.length; i++) {
          const localStart = chunkTokens[i].startChar - chunk.startChar;
          const nextLocalStart =
            i < chunkTokens.length - 1
              ? chunkTokens[i + 1].startChar - chunk.startChar
              : Infinity;

          if (charIdx >= localStart && charIdx < nextLocalStart) {
            const targetIdx = chunk.startTokenIdx + i;
            if (targetIdx >= currentWordIdx) {
              emitWord(targetIdx);
            }
            break;
          }
        }
      };

      utterance.onend = () => {
        activeUtterances.delete(utterance);
        advanceToNextChunk();
      };

      utterance.onerror = (e) => {
        activeUtterances.delete(utterance);
        clearCurrentTimers();
        if (e && (e.error === 'interrupted' || e.error === 'canceled')) {
          cleanup();
          return;
        }
        attemptTier3(new Error(e && e.error ? `Web Speech error: ${e.error}` : 'Web Speech error'));
      };

      try {
        window.speechSynthesis.speak(utterance);
      } catch (err) {
        activeUtterances.delete(utterance);
        clearCurrentTimers();
        attemptTier3(err);
      }
    };

    // Tier 1: Local Bundled Curriculum Dutch Audio Sprites
    const bundledClip =
      !skipTier1 && canDecodeOrPlayAudio() && hasBundledSpeechAudio(chunk.text)
        ? getBundledAudioInfo(chunk.text)
        : null;

    if (bundledClip) {
      playBundledAudioClip(bundledClip, {
        rate: currentRate,
        isCancelled: () => sessionId !== currentHighlightSession,
        onStart: (effectiveDurationMs) => {
          if (sessionId !== currentHighlightSession) return;
          lastTier = 'bundled-speech-audio';
          lastAssetUrl = bundledClip.spriteUrl;
          emitSpeechEvent('dutchSpeechStarted', {
            text: chunk.text,
            tier: 'bundled-speech-audio',
            rate: currentRate,
            lang: 'nl-NL',
            assetUrl: bundledClip.spriteUrl,
          });
          if (index === 0 && options.onStart) options.onStart();
          runWordHighlighter(Date.now(), effectiveDurationMs);
        },
        onEnd: () => {
          advanceToNextChunk();
        },
        onError: (err) => {
          clearCurrentTimers();
          attemptTier2(err);
        },
      });
      return;
    }

    attemptTier2(initialPriorErr);
  };

  // Single-clip fast path: play full bundled clip directly when exact/trimmed text matches manifest
  const singleClip =
    canDecodeOrPlayAudio() && hasBundledSpeechAudio(trimmed)
      ? getBundledAudioInfo(trimmed)
      : null;

  if (singleClip) {
    let singleClipTimer = null;
    currentChunkTimers = () => {
      if (singleClipTimer) {
        clearInterval(singleClipTimer);
        singleClipTimer = null;
      }
    };

    playBundledAudioClip(singleClip, {
      rate: currentRate,
      isCancelled: () => sessionId !== currentHighlightSession,
      onStart: (effectiveDurationMs) => {
        if (sessionId !== currentHighlightSession) return;
        lastTier = 'bundled-speech-audio';
        lastAssetUrl = singleClip.spriteUrl;
        emitSpeechEvent('dutchSpeechStarted', {
          text: trimmed,
          tier: 'bundled-speech-audio',
          rate: currentRate,
          lang: 'nl-NL',
          assetUrl: singleClip.spriteUrl,
        });
        if (options.onStart) options.onStart();
        if (tokens.length > 0) {
          if (options.onSentence) {
            currentSentIdx = tokens[0].sentenceIndex;
            options.onSentence(tokens[0].sentenceIndex);
          }
          emitWord(0);
          startWordHighlighter(
            Date.now(),
            effectiveDurationMs,
            trimmed,
            tokens,
            0,
            (intervalId) => {
              singleClipTimer = intervalId;
            }
          );
        }
      },
      onEnd: () => {
        if (sessionId !== currentHighlightSession) return;
        cleanup();
        emitSpeechEvent('dutchSpeechEnded', {
          text: trimmed,
          tier: lastTier,
          assetUrl: lastAssetUrl,
          rate: currentRate,
          lang: 'nl-NL',
        });
        if (options.onEnd) options.onEnd();
      },
      onError: (err) => {
        if (sessionId !== currentHighlightSession) return;
        cleanup();
        playChunk(0, true, err);
      },
    });
  } else {
    playChunk(0);
  }

  return {
    cancel: () => {
      if (sessionId === currentHighlightSession) {
        currentHighlightSession++;
      }
      cleanup();
      cancelDutchSpeech();
    },
  };
};

// Standart konuşma fonksiyonu (kelime veya metin seslendirmeleri)
export const speakDutch = (text, options = {}) => {
  if (typeof window === 'undefined') {
    if (options.onEnd) options.onEnd();
    return { cancel: () => {} };
  }
  if (!text || typeof text !== 'string') {
    if (options.onEnd) options.onEnd();
    return { cancel: () => {} };
  }

  let cleanText = text.trim();

  if (!options.onBoundary && !options.onWord) {
    cleanText = cleanText.replace(/_+/g, ' ').replace(/\s+/g, ' ').trim();
    if (/\([^)]*\)/.test(cleanText)) {
      cleanText = cleanText.replace(/\s*\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
    }
  }

  if (!cleanText || PUNCTUATION_ONLY_REGEX.test(cleanText)) {
    if (options.onEnd) options.onEnd();
    return { cancel: () => {} };
  }

  return speakDutchWithHighlight(cleanText, options);
};

// Hız ve ses testi için örnek cümle
export const testDutchSpeech = (customRate) => {
  const testPhrases = [
    'Goedemorgen! Hoe gaat het met u?',
    'Welkom in Nederland, laten we samen oefenen.',
    'Hallo! Dit is een test voor de uitspraak.',
  ];
  const phrase = testPhrases[Math.floor(Math.random() * testPhrases.length)];
  return speakDutch(phrase, { rate: customRate, speaker: 'Emma' });
};

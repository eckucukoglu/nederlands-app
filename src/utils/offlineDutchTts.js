// src/utils/offlineDutchTts.js
import {
  canDecodeOrPlayAudio,
  ensureAudioContextUnlocked,
  getLastAudioUnlockState,
  getSharedAudioElement,
  unlockAudioContext,
} from './bundledSpeechAudio';

const MAX_WAV_CACHE_ENTRIES = 100;
const PUNCTUATION_ONLY_REGEX = /^[\s().,?!–—…_:;\-[\]"'“”‘’]+$/;

let initPromise = null;
let meSpeakReady = false;
let meSpeakInstance = null;
let activeOfflinePlayback = null;
const synthesizedWavCache = new Map();

const hasNonZeroPcm = (wavBytes) => {
  if (!wavBytes || wavBytes.length <= 44) return false;
  for (let i = 44; i + 1 < wavBytes.length; i += 2) {
    if (wavBytes[i] !== 0 || wavBytes[i + 1] !== 0) {
      return true;
    }
  }
  if ((wavBytes.length - 44) % 2 === 1 && wavBytes[wavBytes.length - 1] !== 0) {
    return true;
  }
  return false;
};

const getPublicUrlPrefix = () => {
  if (typeof process !== 'undefined' && process.env && process.env.PUBLIC_URL) {
    return process.env.PUBLIC_URL;
  }
  return '';
};

const clampRate = (rate) => {
  const parsed = Number(rate);
  if (!Number.isFinite(parsed) || parsed <= 0) return 1.0;
  return Math.min(Math.max(parsed, 0.5), 2.0);
};

const toEspeakPitch = (pitch) => {
  const parsed = Number(pitch);
  if (!Number.isFinite(parsed) || parsed <= 0) return 50;
  return Math.round(Math.min(Math.max(parsed * 50, 0), 99));
};

export const isOfflineDutchTtsSupported = () => {
  if (typeof window === 'undefined') return false;
  if (canDecodeOrPlayAudio()) return true;
  if (typeof window.Audio === 'function') {
    try {
      const audio = new window.Audio();
      return (
        typeof audio.canPlayType === 'function' &&
        (audio.canPlayType('audio/wav') !== '' || audio.canPlayType('audio/mpeg') !== '')
      );
    } catch (e) {
      return false;
    }
  }
  return false;
};

const loadOfflineMeSpeak = () => {
  if (meSpeakReady && meSpeakInstance) {
    return Promise.resolve(meSpeakInstance);
  }
  if (initPromise) {
    return initPromise;
  }

  initPromise = (async () => {
    if (typeof fetch !== 'function') {
      throw new Error('fetch API unavailable for offline Dutch TTS assets');
    }
    const prefix = getPublicUrlPrefix();
    const configFetchPromise = fetch(`${prefix}/tts/mespeak_config.json`);
    const voiceFetchPromise = fetch(`${prefix}/tts/nl.json`);

    // Remap mespeak's top-level window.addEventListener('unload', ...) to 'pagehide'
    // so modern Chromium does not log a Permissions-Policy violation console error.
    const hasWindowAddEventListener =
      typeof window !== 'undefined' && typeof window.addEventListener === 'function';
    const originalAddEventListener = hasWindowAddEventListener ? window.addEventListener : null;
    const hadOwnAddEventListener =
      hasWindowAddEventListener && Object.prototype.hasOwnProperty.call(window, 'addEventListener');

    if (hasWindowAddEventListener) {
      try {
        window.addEventListener = function patchedMeSpeakAddEventListener(type, listener, options) {
          if (type === 'unload') {
            return originalAddEventListener.call(this, 'pagehide', listener, options);
          }
          return originalAddEventListener.apply(this, arguments);
        };
      } catch (e) {}
    }

    let mod;
    try {
      mod = await import('mespeak');
    } finally {
      if (hasWindowAddEventListener) {
        try {
          if (hadOwnAddEventListener) {
            window.addEventListener = originalAddEventListener;
          } else {
            delete window.addEventListener;
          }
        } catch (e) {
          try {
            window.addEventListener = originalAddEventListener;
          } catch (e2) {}
        }
      }
    }

    const [configRes, voiceRes] = await Promise.all([
      configFetchPromise,
      voiceFetchPromise,
    ]);

    if (!configRes || !configRes.ok) {
      throw new Error(`Failed to fetch mespeak config (${configRes ? configRes.status : 'unknown'})`);
    }
    if (!voiceRes || !voiceRes.ok) {
      throw new Error(`Failed to fetch Dutch mespeak voice (${voiceRes ? voiceRes.status : 'unknown'})`);
    }

    const [configObj, nlVoiceObj] = await Promise.all([
      configRes.json(),
      voiceRes.json(),
    ]);

    const meSpeak = mod && mod.default ? mod.default : mod;
    if (
      !meSpeak ||
      typeof meSpeak.loadConfig !== 'function' ||
      typeof meSpeak.loadVoice !== 'function' ||
      typeof meSpeak.speak !== 'function'
    ) {
      throw new Error('Invalid mespeak synthesizer module');
    }

    meSpeak.loadConfig(configObj);
    meSpeak.loadVoice(nlVoiceObj);
    if (typeof meSpeak.setDefaultVoice === 'function') {
      meSpeak.setDefaultVoice('nl');
    }

    meSpeakInstance = meSpeak;
    meSpeakReady = true;
    return meSpeak;
  })().catch((err) => {
    initPromise = null;
    meSpeakReady = false;
    meSpeakInstance = null;
    throw err;
  });

  return initPromise;
};

const decodeWavBuffer = (ctx, wavBuffer) => {
  let settled = false;
  return new Promise((resolve, reject) => {
    const onSuccess = (decoded) => {
      if (!settled) {
        settled = true;
        resolve(decoded);
      }
    };
    const onFailure = (err) => {
      if (!settled) {
        settled = true;
        reject(err instanceof Error ? err : new Error(err ? String(err) : 'WAV decode failed'));
      }
    };

    try {
      const maybePromise =
        ctx.decodeAudioData.length >= 2
          ? ctx.decodeAudioData(wavBuffer, onSuccess, onFailure)
          : ctx.decodeAudioData(wavBuffer);

      if (maybePromise && typeof maybePromise.then === 'function') {
        maybePromise.then(onSuccess, onFailure);
      } else if (ctx.decodeAudioData.length < 2 && maybePromise === undefined) {
        ctx.decodeAudioData(wavBuffer, onSuccess, onFailure);
      }
    } catch (err) {
      onFailure(err);
    }
  });
};

const cleanupOfflinePlayback = (playback) => {
  if (!playback) return;
  if (playback.safetyTimer) {
    clearTimeout(playback.safetyTimer);
    playback.safetyTimer = null;
  }
  if (playback.source) {
    try {
      playback.source.onended = null;
    } catch (e) {}
    try {
      playback.source.stop();
    } catch (e) {}
    try {
      playback.source.disconnect();
    } catch (e) {}
    playback.source = null;
  }
  if (playback.audio) {
    const audio = playback.audio;
    if (playback.loadedMetadataHandler && typeof audio.removeEventListener === 'function') {
      audio.removeEventListener('loadedmetadata', playback.loadedMetadataHandler);
    }
    if (playback.endedHandler && typeof audio.removeEventListener === 'function') {
      audio.removeEventListener('ended', playback.endedHandler);
    }
    if (playback.errorHandler && typeof audio.removeEventListener === 'function') {
      audio.removeEventListener('error', playback.errorHandler);
    }
    try {
      if (audio.onended === playback.endedHandler) audio.onended = null;
      if (audio.onerror === playback.errorHandler) audio.onerror = null;
      audio.pause();
    } catch (e) {}
    playback.audio = null;
  }
  if (playback.objectUrl && typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
    try {
      URL.revokeObjectURL(playback.objectUrl);
    } catch (e) {}
    playback.objectUrl = null;
  }
};

export const stopOfflineDutchTts = () => {
  if (!activeOfflinePlayback) return;
  const playback = activeOfflinePlayback;
  activeOfflinePlayback = null;
  playback.stopped = true;
  cleanupOfflinePlayback(playback);
};

export const resetOfflineDutchTtsForTests = () => {
  stopOfflineDutchTts();
  synthesizedWavCache.clear();
  initPromise = null;
  meSpeakReady = false;
  meSpeakInstance = null;
};

const playWavViaHtml5Audio = (wavBuffer, safeRate, isCancelled, onStart, onEnd, onError) => {
  if (
    typeof window === 'undefined' ||
    typeof Blob !== 'function' ||
    typeof URL === 'undefined' ||
    typeof URL.createObjectURL !== 'function'
  ) {
    if (!isCancelled()) onError?.(new Error('Blob/URL API unavailable for offline WAV playback'));
    return;
  }

  const audio = getSharedAudioElement() || (typeof window.Audio === 'function' ? new window.Audio() : null);
  if (!audio) {
    if (!isCancelled()) onError?.(new Error('HTMLAudioElement unavailable for offline WAV playback'));
    return;
  }

  const blob = new Blob([wavBuffer], { type: 'audio/wav' });
  const objectUrl = URL.createObjectURL(blob);

  const playback = {
    audio,
    objectUrl,
    stopped: false,
    safetyTimer: null,
    loadedMetadataHandler: null,
    endedHandler: null,
    errorHandler: null,
  };
  activeOfflinePlayback = playback;

  let settled = false;
  let started = false;
  const isAborted = () => playback.stopped || isCancelled();

  const finishSuccess = () => {
    if (settled) return;
    settled = true;
    const wasAborted = isAborted();
    if (activeOfflinePlayback === playback) activeOfflinePlayback = null;
    cleanupOfflinePlayback(playback);
    if (!wasAborted) {
      onEnd?.();
    }
  };

  const finishError = (err) => {
    if (settled) return;
    settled = true;
    const wasAborted = isAborted();
    if (activeOfflinePlayback === playback) activeOfflinePlayback = null;
    cleanupOfflinePlayback(playback);
    if (!wasAborted) {
      onError?.(err instanceof Error ? err : new Error(err ? String(err) : 'Offline WAV playback failed'));
    }
  };

  const beginPlaybackTiming = () => {
    if (started || settled || isAborted()) return;
    started = true;
    try {
      audio.playbackRate = safeRate;
    } catch (e) {}
    const durSec = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 1.5;
    const effectiveDurationMs = Math.max(150, (durSec * 1000) / safeRate);
    onStart?.(effectiveDurationMs);
    const safetyMs = Math.max(1000, effectiveDurationMs + 2500);
    playback.safetyTimer = setTimeout(finishSuccess, safetyMs);
    if (typeof playback.safetyTimer.unref === 'function') playback.safetyTimer.unref();
  };

  playback.loadedMetadataHandler = () => {
    if (settled || isAborted()) return;
    try {
      audio.playbackRate = safeRate;
    } catch (e) {}
    beginPlaybackTiming();
  };

  playback.endedHandler = () => finishSuccess();

  playback.errorHandler = (event) => {
    const mediaErr = audio.error || (event && event.error);
    finishError(
      mediaErr instanceof Error
        ? mediaErr
        : new Error(mediaErr && mediaErr.message ? mediaErr.message : 'Offline WAV audio element error')
    );
  };

  if (typeof audio.addEventListener === 'function') {
    audio.addEventListener('loadedmetadata', playback.loadedMetadataHandler, { once: true });
    audio.addEventListener('ended', playback.endedHandler);
    audio.addEventListener('error', playback.errorHandler);
  } else {
    audio.onended = playback.endedHandler;
    audio.onerror = playback.errorHandler;
  }

  audio.src = objectUrl;
  if (audio.readyState >= 1) {
    beginPlaybackTiming();
  }

  try {
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(
        () => {
          if (settled || isAborted()) return;
          if (!started) {
            beginPlaybackTiming();
          }
        },
        (err) => finishError(err)
      );
    } else if (!started && audio.readyState >= 1) {
      beginPlaybackTiming();
    }
  } catch (err) {
    finishError(err);
  }
};

export const speakWithOfflineDutchTts = async (
  text,
  { rate = 1.0, pitch = 1.0, isCancelled = () => false, onStart, onEnd, onError } = {}
) => {
  stopOfflineDutchTts();

  // Synchronously unlock AudioContext BEFORE any await (import/fetch)
  const ctx = unlockAudioContext();
  const unlockState = getLastAudioUnlockState();

  const sanitizedText = String(text || '')
    .replace(/_+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!sanitizedText || PUNCTUATION_ONLY_REGEX.test(sanitizedText)) {
    if (!isCancelled()) onEnd?.();
    return;
  }

  const safeRate = clampRate(rate);
  const espeakPitch = toEspeakPitch(pitch);
  const cacheKey = `${sanitizedText}|${espeakPitch}`;

  let wavBuffer;
  const cachedWavBytes = synthesizedWavCache.get(cacheKey);
  if (cachedWavBytes) {
    synthesizedWavCache.delete(cacheKey);
    synthesizedWavCache.set(cacheKey, cachedWavBytes);
    wavBuffer = cachedWavBytes.slice().buffer;
  } else {
    let meSpeak;
    try {
      meSpeak = await loadOfflineMeSpeak();
    } catch (err) {
      if (!isCancelled()) {
        onError?.(err instanceof Error ? err : new Error(String(err)));
      }
      return;
    }

    if (isCancelled()) return;

    try {
      const raw = meSpeak.speak(sanitizedText, {
        rawdata: 'array',
        voice: 'nl',
        pitch: espeakPitch,
      });
      if (!raw || raw.length < 44) {
        throw new Error('Invalid offline Dutch TTS WAV output');
      }
      const wavBytes = new Uint8Array(raw);
      if (!hasNonZeroPcm(wavBytes)) {
        throw new Error('Offline Dutch TTS produced silent PCM audio');
      }
      if (synthesizedWavCache.size >= MAX_WAV_CACHE_ENTRIES) {
        const oldestKey = synthesizedWavCache.keys().next().value;
        if (oldestKey !== undefined) {
          synthesizedWavCache.delete(oldestKey);
        }
      }
      synthesizedWavCache.set(cacheKey, wavBytes);
      wavBuffer = wavBytes.slice().buffer;
    } catch (err) {
      if (!isCancelled()) {
        onError?.(err instanceof Error ? err : new Error(String(err)));
      }
      return;
    }
  }

  if (isCancelled()) return;

  if (ctx && typeof ctx.decodeAudioData === 'function' && typeof ctx.createBufferSource === 'function') {
    try {
      await ensureAudioContextUnlocked(ctx, unlockState);
    } catch (resumeError) {
      if (!isCancelled()) {
        onError?.(resumeError instanceof Error ? resumeError : new Error(String(resumeError)));
      }
      return;
    }

    if (isCancelled()) return;

    let audioBuffer;
    try {
      audioBuffer = await decodeWavBuffer(ctx, wavBuffer.slice(0));
    } catch (err) {
      if (isCancelled()) return;
      playWavViaHtml5Audio(wavBuffer, safeRate, isCancelled, onStart, onEnd, onError);
      return;
    }

    if (isCancelled()) return;

    const playback = {
      source: null,
      stopped: false,
      safetyTimer: null,
    };
    activeOfflinePlayback = playback;

    let settled = false;
    const finish = (isErr, err) => {
      if (settled) return;
      settled = true;
      const wasAborted = playback.stopped || isCancelled();
      if (activeOfflinePlayback === playback) activeOfflinePlayback = null;
      cleanupOfflinePlayback(playback);
      if (!wasAborted) {
        if (isErr) onError?.(err);
        else onEnd?.();
      }
    };

    try {
      const source = ctx.createBufferSource();
      playback.source = source;
      source.buffer = audioBuffer;
      if (source.playbackRate) {
        source.playbackRate.value = safeRate;
      }
      source.connect(ctx.destination);

      const durSec =
        typeof audioBuffer.duration === 'number' && audioBuffer.duration > 0
          ? audioBuffer.duration
          : Math.max(0.4, sanitizedText.length / 13.5);
      const effectiveDurationMs = Math.max(150, (durSec * 1000) / safeRate);

      source.onended = () => finish(false);

      onStart?.(effectiveDurationMs);
      if (playback.stopped || isCancelled()) {
        finish(false);
        return;
      }

      const safetyMs = Math.max(1000, effectiveDurationMs + 2500);
      playback.safetyTimer = setTimeout(() => finish(false), safetyMs);
      if (typeof playback.safetyTimer.unref === 'function') playback.safetyTimer.unref();

      source.start(0);
    } catch (err) {
      finish(true, err instanceof Error ? err : new Error(String(err)));
    }
    return;
  }

  playWavViaHtml5Audio(wavBuffer, safeRate, isCancelled, onStart, onEnd, onError);
};

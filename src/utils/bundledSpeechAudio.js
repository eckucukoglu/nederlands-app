// src/utils/bundledSpeechAudio.js
import speechAudioManifest from '../data/speechAudioManifest.json';
import { normalizeSpeechKey, stripSpeechOuterPunctuation } from './speechKey';

let sharedAudioContext = null;
let sharedAudioElement = null;
const spriteBufferCache = new Map();
let activePlayback = null;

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

export const getSharedAudioContext = () => {
  if (typeof window === 'undefined') return null;
  if (sharedAudioContext) return sharedAudioContext;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (typeof AudioCtx !== 'function') return null;
  try {
    sharedAudioContext = new AudioCtx();
  } catch (e) {
    sharedAudioContext = null;
  }
  return sharedAudioContext;
};

let lastResumeError = null;
let lastUnlockState = { promise: null, error: null };

export const unlockAudioContext = () => {
  const ctx = getSharedAudioContext();
  if (!ctx) {
    lastUnlockState = { promise: null, error: null };
    return null;
  }
  lastResumeError = null;
  const state = { promise: null, error: null };
  try {
    if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
      const res = ctx.resume();
      if (res && typeof res.then === 'function') {
        state.promise = res.then(
          () => undefined,
          (err) => {
            const normalized =
              err instanceof Error ? err : new Error(String(err || 'AudioContext resume blocked'));
            lastResumeError = normalized;
            state.error = normalized;
            throw normalized;
          }
        );
        state.promise.catch(() => {});
      }
    }
  } catch (err) {
    const normalized = err instanceof Error ? err : new Error(String(err));
    lastResumeError = normalized;
    state.error = normalized;
  }
  lastUnlockState = state;
  return ctx;
};

export const getLastAudioUnlockError = () => lastResumeError;

export const getLastAudioUnlockState = () => lastUnlockState;

export const ensureAudioContextUnlocked = async (ctx, unlockState) => {
  if (!ctx) return;
  if (unlockState && unlockState.error) {
    throw unlockState.error;
  }
  if (unlockState && unlockState.promise) {
    await unlockState.promise;
    if (ctx.state === 'suspended') {
      const err = new Error('AudioContext remained suspended after resume');
      err.name = 'NotAllowedError';
      throw err;
    }
  }
};

export const getSharedAudioElement = () => {
  if (typeof window === 'undefined' || typeof window.Audio !== 'function') return null;
  if (!sharedAudioElement) {
    try {
      sharedAudioElement = new window.Audio();
      sharedAudioElement.preload = 'auto';
    } catch (e) {
      sharedAudioElement = null;
    }
  }
  return sharedAudioElement;
};

export const pauseSharedAudioElementIfCreated = () => {
  if (!sharedAudioElement) return;
  try {
    if (!sharedAudioElement.paused && typeof sharedAudioElement.pause === 'function') {
      sharedAudioElement.pause();
    }
  } catch (e) {}
};

export const canDecodeOrPlayAudio = () => {
  if (typeof window === 'undefined') return false;
  if (
    typeof window.AudioContext === 'function' ||
    typeof window.webkitAudioContext === 'function'
  ) {
    return true;
  }
  if (typeof window.Audio === 'function') {
    try {
      const audio = new window.Audio();
      return typeof audio.canPlayType === 'function' && audio.canPlayType('audio/mpeg') !== '';
    } catch (e) {
      return false;
    }
  }
  return false;
};

export const lookupSpeechManifestEntry = (text) => {
  if (!text || typeof text !== 'string') return null;
  const entries = speechAudioManifest && speechAudioManifest.entries;
  if (!entries) return null;

  const exactKey = normalizeSpeechKey(text);
  if (!exactKey) return null;
  if (Object.prototype.hasOwnProperty.call(entries, exactKey)) {
    return entries[exactKey];
  }

  const punctTrimmed = exactKey.replace(
    /^[.,?!:;–—()[\]…"'“”]+|[.,?!:;–—()[\]…"'“”]+$/g,
    ''
  );
  if (punctTrimmed && Object.prototype.hasOwnProperty.call(entries, punctTrimmed)) {
    return entries[punctTrimmed];
  }

  const outerStripped = stripSpeechOuterPunctuation(text);
  if (outerStripped && Object.prototype.hasOwnProperty.call(entries, outerStripped)) {
    return entries[outerStripped];
  }

  if (/\([^)]*\)/.test(text)) {
    const withoutParens = text.replace(/\s*\([^)]*\)/g, '').trim();
    if (withoutParens) {
      const parenKey = normalizeSpeechKey(withoutParens);
      if (parenKey && Object.prototype.hasOwnProperty.call(entries, parenKey)) {
        return entries[parenKey];
      }
      const parenOuter = stripSpeechOuterPunctuation(withoutParens);
      if (parenOuter && Object.prototype.hasOwnProperty.call(entries, parenOuter)) {
        return entries[parenOuter];
      }
    }
  }

  return null;
};

export const hasBundledSpeechAudio = (text) => Boolean(lookupSpeechManifestEntry(text));

export const getBundledAudioInfo = (text) => {
  const entry = lookupSpeechManifestEntry(text);
  if (!Array.isArray(entry) || entry.length < 3) return null;

  const [spriteIndex, startSec, endSec] = entry;
  const sprites = speechAudioManifest && speechAudioManifest.sprites;
  if (!Array.isArray(sprites) || typeof sprites[spriteIndex] !== 'string') {
    return null;
  }

  const start = Number(startSec);
  const end = Number(endSec);
  if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || end <= start) {
    return null;
  }

  return {
    spriteUrl: `${getPublicUrlPrefix()}${sprites[spriteIndex]}`,
    startSec: start,
    endSec: end,
    durationSec: end - start,
  };
};

const decodeAudioBuffer = (ctx, arrayBuffer) => {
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
        reject(err instanceof Error ? err : new Error(err ? String(err) : 'decodeAudioData failed'));
      }
    };

    try {
      const maybePromise =
        ctx.decodeAudioData.length >= 2
          ? ctx.decodeAudioData(arrayBuffer, onSuccess, onFailure)
          : ctx.decodeAudioData(arrayBuffer);

      if (maybePromise && typeof maybePromise.then === 'function') {
        maybePromise.then(onSuccess, onFailure);
      } else if (ctx.decodeAudioData.length < 2 && maybePromise === undefined) {
        ctx.decodeAudioData(arrayBuffer, onSuccess, onFailure);
      }
    } catch (err) {
      onFailure(err);
    }
  });
};

const loadSpriteAudioBuffer = (ctx, spriteUrl) => {
  if (spriteBufferCache.has(spriteUrl)) {
    return spriteBufferCache.get(spriteUrl);
  }

  const fetchPromise = (async () => {
    if (typeof fetch !== 'function') {
      throw new Error('fetch API unavailable for bundled speech audio');
    }
    const response = await fetch(spriteUrl);
    if (!response || !response.ok) {
      throw new Error(`Failed to fetch speech sprite (${response ? response.status : 'unknown'})`);
    }
    const arrayBuffer = await response.arrayBuffer();
    return decodeAudioBuffer(ctx, arrayBuffer);
  })().catch((err) => {
    if (spriteBufferCache.get(spriteUrl) === fetchPromise) {
      spriteBufferCache.delete(spriteUrl);
    }
    throw err;
  });

  spriteBufferCache.set(spriteUrl, fetchPromise);
  return fetchPromise;
};

const isSameAudioSrc = (audio, targetUrl) => {
  if (!audio || !targetUrl) return false;
  try {
    const attrSrc = typeof audio.getAttribute === 'function' ? audio.getAttribute('src') : null;
    if (attrSrc === targetUrl) return true;
    const current = audio.currentSrc || audio.src || '';
    if (!current) return false;
    if (current === targetUrl) return true;
    if (typeof window !== 'undefined' && window.location && window.location.href) {
      const resolvedTarget = new URL(targetUrl, window.location.href).href;
      const resolvedCurrent = new URL(current, window.location.href).href;
      return resolvedTarget === resolvedCurrent;
    }
  } catch (e) {}
  return false;
};

const cleanupPlaybackState = (playback) => {
  if (!playback) return;
  if (playback.safetyTimer) {
    clearTimeout(playback.safetyTimer);
    playback.safetyTimer = null;
  }
  if (playback.endTimer) {
    clearTimeout(playback.endTimer);
    playback.endTimer = null;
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
    if (playback.timeUpdateHandler && typeof audio.removeEventListener === 'function') {
      audio.removeEventListener('timeupdate', playback.timeUpdateHandler);
    }
    if (playback.endedHandler && typeof audio.removeEventListener === 'function') {
      audio.removeEventListener('ended', playback.endedHandler);
    }
    if (playback.errorHandler && typeof audio.removeEventListener === 'function') {
      audio.removeEventListener('error', playback.errorHandler);
    }
    try {
      if (audio.ontimeupdate === playback.timeUpdateHandler) audio.ontimeupdate = null;
      if (audio.onended === playback.endedHandler) audio.onended = null;
      if (audio.onerror === playback.errorHandler) audio.onerror = null;
      audio.pause();
    } catch (e) {}
    playback.audio = null;
  }
};

export const stopBundledAudioPlayback = () => {
  if (!activePlayback) return;
  const playback = activePlayback;
  activePlayback = null;
  playback.stopped = true;
  cleanupPlaybackState(playback);
};

export const clearBundledAudioCache = () => {
  stopBundledAudioPlayback();
  spriteBufferCache.clear();
  sharedAudioContext = null;
  sharedAudioElement = null;
  lastResumeError = null;
  lastUnlockState = { promise: null, error: null };
};

const playViaHtml5Audio = (clipInfo, safeRate, isCancelled, onStart, onEnd, onError) => {
  const audio = getSharedAudioElement();
  if (!audio) {
    const err = new Error('HTMLAudioElement unavailable for bundled speech playback');
    if (!isCancelled()) onError?.(err);
    return;
  }

  const playback = {
    audio,
    stopped: false,
    safetyTimer: null,
    endTimer: null,
    loadedMetadataHandler: null,
    timeUpdateHandler: null,
    endedHandler: null,
    errorHandler: null,
  };
  activePlayback = playback;

  let settled = false;
  let started = false;

  const isAborted = () => playback.stopped || isCancelled();

  const finishSuccess = () => {
    if (settled) return;
    settled = true;
    const wasAborted = isAborted();
    if (activePlayback === playback) activePlayback = null;
    cleanupPlaybackState(playback);
    if (!wasAborted) {
      onEnd?.();
    }
  };

  const finishError = (err) => {
    if (settled) return;
    settled = true;
    const wasAborted = isAborted();
    if (activePlayback === playback) activePlayback = null;
    cleanupPlaybackState(playback);
    if (!wasAborted) {
      onError?.(err instanceof Error ? err : new Error(err ? String(err) : 'Audio playback error'));
    }
  };

  const beginTiming = () => {
    if (started || settled || isAborted()) return;
    started = true;
    const effectiveDurationMs = Math.max(50, (clipInfo.durationSec * 1000) / safeRate);
    onStart?.(effectiveDurationMs);
    const safetyMs = Math.max(500, effectiveDurationMs + 2500);
    playback.safetyTimer = setTimeout(finishSuccess, safetyMs);
    if (typeof playback.safetyTimer.unref === 'function') playback.safetyTimer.unref();
  };

  const applySeekAndRate = () => {
    if (settled || isAborted()) return;
    try {
      const maxDur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : Infinity;
      const seekTarget = Math.min(Math.max(0, clipInfo.startSec), maxDur);
      audio.currentTime = seekTarget;
      audio.playbackRate = safeRate;
    } catch (e) {}
    beginTiming();
  };

  playback.loadedMetadataHandler = () => {
    if (settled || isAborted()) return;
    applySeekAndRate();
  };

  playback.timeUpdateHandler = () => {
    if (settled || isAborted()) return;
    if (started && !audio.seeking && audio.currentTime >= clipInfo.endSec - 0.02) {
      finishSuccess();
    }
  };

  playback.endedHandler = () => {
    finishSuccess();
  };

  playback.errorHandler = (event) => {
    const mediaErr = audio.error || (event && event.error);
    finishError(
      mediaErr instanceof Error
        ? mediaErr
        : new Error(mediaErr && mediaErr.message ? mediaErr.message : 'HTML5 audio decode/load error')
    );
  };

  if (typeof audio.addEventListener === 'function') {
    audio.addEventListener('loadedmetadata', playback.loadedMetadataHandler, { once: true });
    audio.addEventListener('timeupdate', playback.timeUpdateHandler);
    audio.addEventListener('ended', playback.endedHandler);
    audio.addEventListener('error', playback.errorHandler);
  } else {
    audio.ontimeupdate = playback.timeUpdateHandler;
    audio.onended = playback.endedHandler;
    audio.onerror = playback.errorHandler;
  }

  if (!isSameAudioSrc(audio, clipInfo.spriteUrl)) {
    audio.src = clipInfo.spriteUrl;
  }

  if (audio.readyState >= 1) {
    applySeekAndRate();
  }

  try {
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(
        () => {
          if (settled || isAborted()) return;
          if (!started && audio.readyState >= 1) {
            applySeekAndRate();
          } else if (!started) {
            beginTiming();
          }
        },
        (err) => {
          finishError(err);
        }
      );
    } else if (!started && audio.readyState >= 1) {
      applySeekAndRate();
    }
  } catch (err) {
    finishError(err);
  }
};

export const playBundledAudioClip = async (
  clipInfo,
  { rate = 1.0, isCancelled = () => false, onStart, onEnd, onError } = {}
) => {
  if (!clipInfo || !clipInfo.spriteUrl || !(clipInfo.durationSec > 0)) {
    if (!isCancelled()) onError?.(new Error('Invalid bundled audio clip info'));
    return;
  }

  const safeRate = clampRate(rate);
  stopBundledAudioPlayback();

  // Synchronously unlock AudioContext before any await so user-gesture activation persists
  const ctx = unlockAudioContext();
  const unlockState = getLastAudioUnlockState();

  if (ctx && typeof ctx.decodeAudioData === 'function' && typeof ctx.createBufferSource === 'function') {
    let audioBuffer;
    try {
      audioBuffer = await loadSpriteAudioBuffer(ctx, clipInfo.spriteUrl);
    } catch (err) {
      if (isCancelled()) return;
      if (typeof window !== 'undefined' && typeof window.Audio === 'function') {
        playViaHtml5Audio(clipInfo, safeRate, isCancelled, onStart, onEnd, onError);
        return;
      }
      onError?.(err instanceof Error ? err : new Error(String(err)));
      return;
    }

    if (isCancelled()) return;
    try {
      await ensureAudioContextUnlocked(ctx, unlockState);
    } catch (resumeError) {
      if (!isCancelled()) {
        onError?.(resumeError instanceof Error ? resumeError : new Error(String(resumeError)));
      }
      return;
    }
    if (isCancelled()) return;

    const playback = {
      source: null,
      stopped: false,
      safetyTimer: null,
      endTimer: null,
    };
    activePlayback = playback;

    let settled = false;
    const finish = (isErr, err) => {
      if (settled) return;
      settled = true;
      const wasAborted = playback.stopped || isCancelled();
      if (activePlayback === playback) activePlayback = null;
      cleanupPlaybackState(playback);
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

      const availableDur =
        typeof audioBuffer.duration === 'number' && audioBuffer.duration > clipInfo.startSec
          ? Math.min(clipInfo.durationSec, audioBuffer.duration - clipInfo.startSec)
          : clipInfo.durationSec;
      const effectiveClipDuration = Math.max(0.05, availableDur);
      const effectiveDurationMs = Math.max(50, (effectiveClipDuration * 1000) / safeRate);

      source.onended = () => finish(false);

      // Start safety timeout inside onStart phase (after fetch + decodeAudioData)
      onStart?.(effectiveDurationMs);
      if (playback.stopped || isCancelled()) {
        finish(false);
        return;
      }

      const safetyMs = Math.max(500, effectiveDurationMs + 2500);
      playback.safetyTimer = setTimeout(() => finish(false), safetyMs);
      if (typeof playback.safetyTimer.unref === 'function') playback.safetyTimer.unref();

      source.start(0, clipInfo.startSec, effectiveClipDuration);
    } catch (err) {
      finish(true, err instanceof Error ? err : new Error(String(err)));
    }
    return;
  }

  playViaHtml5Audio(clipInfo, safeRate, isCancelled, onStart, onEnd, onError);
};

// src/utils/speech.test.js
import meSpeak from 'mespeak';
import {
  cleanTextToken,
  parseTextTokens,
  findTokenIndexAtChar,
  buildSpeechChunks,
  detectSpeakerGender,
  isRealDutchVoice,
  canUseDutchWebSpeech,
  getDutchAudioUrl,
  speakDutch,
  speakDutchWithHighlight,
  cancelDutchSpeech,
  resetSpeechStateForTests,
} from './speech';
import {
  clearBundledAudioCache,
  getBundledAudioInfo,
  hasBundledSpeechAudio,
  lookupSpeechManifestEntry,
} from './bundledSpeechAudio';
import {
  isOfflineDutchTtsSupported,
  resetOfflineDutchTtsForTests,
  speakWithOfflineDutchTts,
} from './offlineDutchTts';

jest.mock('mespeak', () => ({
  loadConfig: jest.fn(),
  loadVoice: jest.fn(),
  setDefaultVoice: jest.fn(),
  speak: jest.fn(),
}));

const createValidWavBytes = (length = 64) => {
  const arr = new Array(length).fill(0);
  // "RIFF"
  arr[0] = 0x52;
  arr[1] = 0x49;
  arr[2] = 0x46;
  arr[3] = 0x46;
  // Non-zero 16-bit PCM sample in payload
  if (length > 45) {
    arr[44] = 0x34;
    arr[45] = 0x12;
  }
  return arr;
};

describe('Speech Synthesis Robustness & Chunking Tests', () => {
  const originalSpeechSynthesis = window.speechSynthesis;
  const originalSpeechSynthesisUtterance = global.SpeechSynthesisUtterance;
  const originalAudioContext = window.AudioContext;
  const originalWebkitAudioContext = window.webkitAudioContext;
  const originalAudio = window.Audio;
  const originalFetch = global.fetch;
  const originalCreateObjectURL = URL.createObjectURL;
  const originalRevokeObjectURL = URL.revokeObjectURL;

  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
    resetSpeechStateForTests();
    clearBundledAudioCache();
    resetOfflineDutchTtsForTests();
  });

  afterEach(() => {
    resetSpeechStateForTests();
    clearBundledAudioCache();
    resetOfflineDutchTtsForTests();

    if (originalSpeechSynthesis === undefined) {
      delete window.speechSynthesis;
    } else {
      window.speechSynthesis = originalSpeechSynthesis;
    }

    if (originalSpeechSynthesisUtterance === undefined) {
      delete global.SpeechSynthesisUtterance;
    } else {
      global.SpeechSynthesisUtterance = originalSpeechSynthesisUtterance;
    }

    if (originalAudioContext === undefined) {
      delete window.AudioContext;
    } else {
      window.AudioContext = originalAudioContext;
    }

    if (originalWebkitAudioContext === undefined) {
      delete window.webkitAudioContext;
    } else {
      window.webkitAudioContext = originalWebkitAudioContext;
    }

    if (originalAudio === undefined) {
      delete window.Audio;
    } else {
      window.Audio = originalAudio;
    }

    global.fetch = originalFetch;
    URL.createObjectURL = originalCreateObjectURL;
    URL.revokeObjectURL = originalRevokeObjectURL;
  });

  const sampleLongText =
    'Het is maandagochtend negen uur en de cursus Nederlands begint. ' +
    'De docent staat voor de klas en zegt: "Goedemorgen allemaal, welkom in Utrecht!" ' +
    'De docent heet meneer De Vries en hij komt uit Nederland. ' +
    'In het lokaal zitten veertien cursisten uit verschillende landen. ' +
    'De cursisten luisteren aandachtig naar de docent.';

  test('parseTextTokens generates valid tokens with character offsets and sentence indices', () => {
    const tokens = parseTextTokens(sampleLongText);
    expect(tokens.length).toBeGreaterThan(30);

    for (let i = 0; i < tokens.length - 1; i++) {
      expect(tokens[i].startChar).toBeLessThan(tokens[i].endChar);
      expect(tokens[i].endChar).toBeLessThanOrEqual(tokens[i + 1].startChar);
      expect(tokens[i].sentenceIndex).toBeLessThanOrEqual(tokens[i + 1].sentenceIndex);
    }

    const lastToken = tokens[tokens.length - 1];
    expect(lastToken.sentenceIndex).toBeGreaterThanOrEqual(4);
  });

  test('buildSpeechChunks divides long text into chunks preventing the 15-second browser cutoff', () => {
    const tokens = parseTextTokens(sampleLongText);
    const chunks = buildSpeechChunks(sampleLongText, tokens, 140);

    expect(chunks.length).toBeGreaterThanOrEqual(4);

    chunks.forEach((chunk) => {
      expect(chunk.text.length).toBeLessThan(180);
      expect(chunk.startTokenIdx).toBeLessThanOrEqual(chunk.endTokenIdx);
      expect(chunk.startChar).toBeLessThan(chunk.endChar);
      expect(chunk.sentenceIndex).toBeDefined();
    });

    const allChunkTokenIndices = [];
    chunks.forEach((chunk) => {
      for (let t = chunk.startTokenIdx; t <= chunk.endTokenIdx; t++) {
        allChunkTokenIndices.push(t);
      }
    });

    expect(allChunkTokenIndices.length).toBe(tokens.length);
    for (let i = 0; i < tokens.length; i++) {
      expect(allChunkTokenIndices[i]).toBe(i);
    }
  });

  test('buildSpeechChunks handles single short sentence without unnecessary splits', () => {
    const short = 'Hallo, hoe gaat het?';
    const tokens = parseTextTokens(short);
    const chunks = buildSpeechChunks(short, tokens, 160);

    expect(chunks.length).toBe(1);
    expect(chunks[0].text).toBe(short);
    expect(chunks[0].startTokenIdx).toBe(0);
    expect(chunks[0].endTokenIdx).toBe(tokens.length - 1);
  });

  test('findTokenIndexAtChar accurately maps character offsets to tokens', () => {
    const text = 'Hallo allemaal in Utrecht.';
    const tokens = parseTextTokens(text);

    expect(findTokenIndexAtChar(tokens, 0)).toBe(0);
    expect(findTokenIndexAtChar(tokens, 6)).toBe(1);
    expect(findTokenIndexAtChar(tokens, 15)).toBe(2);
    expect(findTokenIndexAtChar(tokens, 18)).toBe(3);
  });

  test('detectSpeakerGender correctly identifies male, female, and neutral roles', () => {
    expect(detectSpeakerGender('Selin')).toBe('female');
    expect(detectSpeakerGender('Lucas')).toBe('male');
    expect(detectSpeakerGender('Mevrouw De Vries')).toBe('female');
    expect(detectSpeakerGender('Dokter Jansen')).toBe('male');
    expect(detectSpeakerGender('Verteller')).toBe('male');
    expect(detectSpeakerGender('Onbekend')).toBe('neutral');
  });

  test('isRealDutchVoice strictly identifies genuine Dutch voices and rejects ALL non-Dutch voices', () => {
    expect(isRealDutchVoice({ lang: 'nl-NL', name: 'Google Nederlands' })).toBe(true);
    expect(isRealDutchVoice({ lang: 'nl_BE', name: 'Ellen' })).toBe(true);
    expect(isRealDutchVoice({ lang: 'nl', name: 'Colette' })).toBe(true);
    expect(isRealDutchVoice({ lang: 'nld', name: 'Flemish Speaker' })).toBe(true);
    expect(isRealDutchVoice({ lang: '', name: 'Google Nederlands' })).toBe(true);

    expect(isRealDutchVoice({ lang: 'en-US', name: 'Microsoft David' })).toBe(false);
    expect(isRealDutchVoice({ lang: 'en-US', name: 'English (Dutch Antilles)' })).toBe(false);
    expect(isRealDutchVoice({ lang: 'en-GB', name: 'Google UK English' })).toBe(false);
    expect(isRealDutchVoice({ lang: 'tr-TR', name: 'Yelda' })).toBe(false);
    expect(isRealDutchVoice({ lang: 'de-DE', name: 'Google Deutsch' })).toBe(false);
    expect(isRealDutchVoice({ lang: 'pt-BR', name: 'Dutch Voice' })).toBe(false);
    expect(isRealDutchVoice({ lang: 'pl-PL', name: 'Nederlands' })).toBe(false);
    expect(isRealDutchVoice({ lang: 'ru-RU', name: 'Flemish' })).toBe(false);
    expect(isRealDutchVoice({ lang: '', name: 'English (Dutch)' })).toBe(false);
    expect(isRealDutchVoice(null)).toBe(false);
    expect(isRealDutchVoice(undefined)).toBe(false);
  });

  test('getDutchAudioUrl generates valid Google Dutch audio streaming URL with tl=nl', () => {
    const url = getDutchAudioUrl('Goedemorgen, hoe gaat het?');
    expect(url).toContain('https://translate.google.com/translate_tts');
    expect(url).toContain('tl=nl');
    expect(url).toContain('client=tw-ob');
    expect(url).toContain('q=Goedemorgen%2C%20hoe%20gaat%20het%3F');
  });

  test('speakDutch only speaks once per word without duplicate playback', () => {
    const speakMock = jest.fn();
    const cancelMock = jest.fn();

    global.SpeechSynthesisUtterance = function (text) {
      this.text = text;
      this.volume = 1.0;
      this.rate = 1.0;
      this.pitch = 1.0;
      this.lang = 'nl-NL';
    };

    window.speechSynthesis = {
      speak: speakMock,
      cancel: cancelMock,
      getVoices: jest.fn().mockReturnValue([{ lang: 'nl-NL', name: 'Google Nederlands' }]),
      speaking: false,
      paused: false,
    };

    speakDutch('welkom');

    expect(speakMock).toHaveBeenCalledTimes(1);
    expect(speakMock.mock.calls[0][0].text).toBe('welkom');
  });

  test('cleanTextToken normalizes curly apostrophes, strips outer quotes, and preserves internal apostrophes, leading \'s, and HH.MM times', () => {
    expect(cleanTextToken("'alles")).toBe('alles');
    expect(cleanTextToken("liefde'")).toBe('liefde');
    expect(cleanTextToken("'zomerhitte'")).toBe('zomerhitte');
    expect(cleanTextToken('‘zomerhitte’')).toBe('zomerhitte');
    expect(cleanTextToken("hobby's")).toBe("hobby's");
    expect(cleanTextToken("edit's")).toBe("edit's");
    expect(cleanTextToken("Edit's")).toBe("edit's");
    expect(cleanTextToken('zo’n')).toBe("zo'n");
    expect(cleanTextToken('zo‘n')).toBe("zo'n");
    expect(cleanTextToken("'s")).toBe("'s");
    expect(cleanTextToken('‘s')).toBe("'s");
    expect(cleanTextToken('"\'s"')).toBe("'s");
    expect(cleanTextToken('16.00')).toBe('16.00');
    expect(cleanTextToken('20.15.')).toBe('20.15');
    expect(cleanTextToken('(16.00),')).toBe('16.00');

    const tokens = parseTextTokens("'s morgens om 16.00 heb ik zo’n zin in hobby's en 'zomerhitte'.");
    expect(tokens.map((t) => t.clean)).toEqual([
      "'s", 'morgens', 'om', '16.00', 'heb', 'ik', "zo'n", 'zin', 'in', "hobby's", 'en', 'zomerhitte',
    ]);
  });

  test('NEVER calls window.speechSynthesis.speak when only English/non-Dutch voices or [] exist', () => {
    const speakMock = jest.fn();
    const onError = jest.fn();
    const onEnd = jest.fn();

    global.SpeechSynthesisUtterance = function (text) {
      this.text = text;
    };
    window.speechSynthesis = {
      speak: speakMock,
      cancel: jest.fn(),
      getVoices: jest.fn().mockReturnValue([
        { lang: 'en-US', name: 'Microsoft David Desktop' },
        { lang: 'en-GB', name: 'Microsoft Hazel Desktop' },
      ]),
      speaking: false,
      paused: false,
    };

    expect(canUseDutchWebSpeech()).toBe(false);

    speakDutch('Goedemorgen, hoe gaat het?', { onError, onEnd });

    expect(speakMock).not.toHaveBeenCalled();
    expect(onError).toHaveBeenCalledTimes(1);
    expect(onEnd).not.toHaveBeenCalled();

    // Also verify empty getVoices() [] never calls speechSynthesis.speak
    window.speechSynthesis.getVoices.mockReturnValue([]);
    resetSpeechStateForTests();
    const onEndOnly = jest.fn();
    speakDutch('welkom', { onEnd: onEndOnly });
    expect(speakMock).not.toHaveBeenCalled();
    expect(onEndOnly).toHaveBeenCalledTimes(1);
  });

  test('bundled manifest lookup handles exact, punctuation-trimmed, and parenthetical forms', () => {
    expect(hasBundledSpeechAudio('welkom')).toBe(true);
    expect(hasBundledSpeechAudio('WELKOM!')).toBe(true);
    expect(hasBundledSpeechAudio('ben (zijn)')).toBe(true);
    expect(lookupSpeechManifestEntry("'s morgens")).toBeTruthy();

    const info = getBundledAudioInfo('welkom');
    expect(info).toEqual(
      expect.objectContaining({
        spriteUrl: expect.stringMatching(/^\/audio\/speech\/sprite_\d+\.mp3$/),
        startSec: expect.any(Number),
        endSec: expect.any(Number),
        durationSec: expect.any(Number),
      })
    );
    expect(info.durationSec).toBeGreaterThan(0);
  });

  test('Tier 1 plays bundled audio via AudioContext at custom rate, unlocks synchronously, and cancels cleanly without firing onEnd', async () => {
    const resumeCallsAtFetchTime = [];
    const mockSource = {
      buffer: null,
      playbackRate: { value: 1 },
      connect: jest.fn(),
      start: jest.fn(),
      stop: jest.fn(),
      disconnect: jest.fn(),
      onended: null,
    };
    const mockCtx = {
      state: 'suspended',
      destination: {},
      resume: jest.fn(async () => {
        mockCtx.state = 'running';
      }),
      decodeAudioData: jest.fn().mockResolvedValue({ duration: 30 }),
      createBufferSource: jest.fn(() => mockSource),
    };
    window.AudioContext = jest.fn(() => mockCtx);

    global.fetch = jest.fn(async () => {
      resumeCallsAtFetchTime.push(mockCtx.resume.mock.calls.length);
      return {
        ok: true,
        arrayBuffer: async () => new ArrayBuffer(16),
      };
    });

    const speakMock = jest.fn();
    window.speechSynthesis = {
      speak: speakMock,
      cancel: jest.fn(),
      getVoices: jest.fn().mockReturnValue([{ lang: 'en-US', name: 'Microsoft David' }]),
    };

    const onStart = jest.fn();
    const onEnd = jest.fn();
    const onWord = jest.fn();
    const onSentence = jest.fn();

    speakDutchWithHighlight('Goedemorgen! Hoe gaat het met u?', {
      rate: 0.8,
      onStart,
      onEnd,
      onWord,
      onSentence,
    });

    // Synchronous AudioContext.resume() must be called BEFORE fetch completes
    expect(mockCtx.resume).toHaveBeenCalledTimes(1);

    await new Promise((r) => setTimeout(r, 20));

    expect(resumeCallsAtFetchTime[0]).toBe(1);
    expect(speakMock).not.toHaveBeenCalled();
    expect(mockSource.playbackRate.value).toBeCloseTo(0.8);
    expect(mockSource.start).toHaveBeenCalledWith(0, expect.any(Number), expect.any(Number));
    expect(onStart).toHaveBeenCalledTimes(1);
    expect(onWord).toHaveBeenCalled();
    expect(onSentence).toHaveBeenCalledWith(0);
    expect(window.__dutchSpeechLastEvent).toEqual(
      expect.objectContaining({
        event: 'dutchSpeechStarted',
        tier: 'bundled-speech-audio',
        lang: 'nl-NL',
        rate: 0.8,
      })
    );

    // Finish naturally via onended
    mockSource.onended();
    expect(onEnd).toHaveBeenCalledTimes(1);
    expect(window.__dutchSpeechLastEvent).toEqual(
      expect.objectContaining({
        event: 'dutchSpeechEnded',
        tier: 'bundled-speech-audio',
        lang: 'nl-NL',
      })
    );

    // Now test immediate cancelDutchSpeech()
    const onEndAfterCancel = jest.fn();
    speakDutch('welkom', { rate: 1.25, onEnd: onEndAfterCancel });
    await new Promise((r) => setTimeout(r, 20));
    expect(typeof mockSource.onended).toBe('function');

    cancelDutchSpeech();
    expect(mockSource.onended).toBeNull();
    expect(mockSource.stop).toHaveBeenCalled();
    expect(mockSource.disconnect).toHaveBeenCalled();
    expect(onEndAfterCancel).not.toHaveBeenCalled();
  });

  test('Tier 1 falls back to HTML5 Audio element when AudioContext is absent or decodeAudioData fails, without reassigning identical src', async () => {
    // 1) AudioContext present but decodeAudioData fails -> falls back to HTML5 Audio
    const mockCtx = {
      state: 'running',
      destination: {},
      decodeAudioData: jest.fn().mockRejectedValue(new Error('decode failed')),
      createBufferSource: jest.fn(),
    };
    window.AudioContext = jest.fn(() => mockCtx);
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      arrayBuffer: async () => new ArrayBuffer(16),
    });

    const listeners = {};
    let currentAttrSrc = '';
    const srcAssignments = [];
    const mockAudio = {
      preload: 'none',
      readyState: 0,
      duration: 700,
      currentTime: 0,
      playbackRate: 1.0,
      play: jest.fn().mockResolvedValue(undefined),
      pause: jest.fn(),
      canPlayType: jest.fn().mockReturnValue('probably'),
      addEventListener: jest.fn((evt, fn) => {
        listeners[evt] = fn;
      }),
      removeEventListener: jest.fn((evt) => {
        delete listeners[evt];
      }),
      getAttribute: jest.fn(() => currentAttrSrc),
    };
    Object.defineProperty(mockAudio, 'src', {
      get: () => currentAttrSrc,
      set: (val) => {
        srcAssignments.push(val);
        currentAttrSrc = val;
      },
    });
    window.Audio = jest.fn(() => mockAudio);

    const onStart = jest.fn();
    const onEnd = jest.fn();
    speakDutch('welkom', { rate: 0.8, onStart, onEnd });

    await new Promise((r) => setTimeout(r, 20));

    expect(srcAssignments.length).toBe(1);
    expect(mockAudio.play).toHaveBeenCalledTimes(1);

    // Simulate loadedmetadata arriving after play()
    mockAudio.readyState = 1;
    listeners.loadedmetadata();

    const clipInfo = getBundledAudioInfo('welkom');
    expect(mockAudio.currentTime).toBeCloseTo(clipInfo.startSec);
    expect(mockAudio.playbackRate).toBeCloseTo(0.8);
    expect(onStart).toHaveBeenCalledTimes(1);

    // Advance time past endSec via timeupdate -> triggers onEnd and pauses
    mockAudio.currentTime = clipInfo.endSec;
    listeners.timeupdate();
    expect(onEnd).toHaveBeenCalledTimes(1);
    expect(mockAudio.pause).toHaveBeenCalled();

    // 2) Second clip in same sprite does NOT reassign audio.src
    // Find another key in the same sprite (e.g., sprite index 0 key 'aan' vs 'a')
    // Clear AudioContext so HTML5 fallback runs directly
    clearBundledAudioCache();
    delete window.AudioContext;
    const sameSpriteAssignments = [];
    const sameSpriteAudio = {
      readyState: 1,
      duration: 600,
      currentTime: 0,
      playbackRate: 1,
      play: jest.fn().mockResolvedValue(undefined),
      pause: jest.fn(),
      canPlayType: jest.fn().mockReturnValue('probably'),
      addEventListener: jest.fn((evt, fn) => {
        listeners[evt] = fn;
      }),
      removeEventListener: jest.fn(),
    };
    let sameSrc = '';
    Object.defineProperty(sameSpriteAudio, 'src', {
      get: () => sameSrc,
      set: (val) => {
        sameSpriteAssignments.push(val);
        sameSrc = val;
      },
    });
    window.Audio = jest.fn(() => sameSpriteAudio);

    speakDutch('aan', { rate: 1.0 });
    speakDutch('aandacht', { rate: 1.0 });
    expect(sameSpriteAssignments.length).toBe(1);
  });

  test('Tier 3 offline mespeak Dutch TTS speaks arbitrary dynamic Dutch strings when nl-* voices are absent', async () => {
    const mockSource = {
      buffer: null,
      playbackRate: { value: 1 },
      connect: jest.fn(),
      start: jest.fn(),
      stop: jest.fn(),
      disconnect: jest.fn(),
      onended: null,
    };
    const mockCtx = {
      state: 'suspended',
      destination: {},
      resume: jest.fn(async () => {
        mockCtx.state = 'running';
      }),
      decodeAudioData: jest.fn().mockResolvedValue({ duration: 1.2 }),
      createBufferSource: jest.fn(() => mockSource),
    };
    window.AudioContext = jest.fn(() => mockCtx);

    const speakMock = jest.fn();
    window.speechSynthesis = {
      speak: speakMock,
      cancel: jest.fn(),
      getVoices: jest.fn().mockReturnValue([{ lang: 'en-US', name: 'Microsoft David' }]),
    };

    const configData = { config: 'cfg' };
    const voiceData = { voice_id: 'nl', voice: 'nl-data' };
    global.fetch = jest.fn(async (url) => {
      if (String(url).includes('mespeak_config.json')) {
        return { ok: true, json: async () => configData };
      }
      if (String(url).includes('nl.json')) {
        return { ok: true, json: async () => voiceData };
      }
      return { ok: false, status: 404 };
    });

    meSpeak.speak.mockReturnValue(createValidWavBytes(128));

    expect(isOfflineDutchTtsSupported()).toBe(true);

    const dynamicPhrase = 'Mijn aangepaste dynamische Nederlandse zin 98765';
    expect(hasBundledSpeechAudio(dynamicPhrase)).toBe(false);

    const onStart = jest.fn();
    const onEnd = jest.fn();
    speakDutch(dynamicPhrase, { rate: 1.15, onStart, onEnd });

    // Synchronous unlock happens before async import/fetch
    expect(mockCtx.resume).toHaveBeenCalledTimes(1);

    await new Promise((r) => setTimeout(r, 30));

    expect(speakMock).not.toHaveBeenCalled();
    expect(meSpeak.loadConfig).toHaveBeenCalledWith(configData);
    expect(meSpeak.loadVoice).toHaveBeenCalledWith(voiceData);
    expect(meSpeak.speak).toHaveBeenCalledWith(
      dynamicPhrase,
      expect.objectContaining({ rawdata: 'array', voice: 'nl' })
    );
    expect(mockCtx.decodeAudioData).toHaveBeenCalledWith(expect.any(ArrayBuffer));
    expect(mockSource.playbackRate.value).toBeCloseTo(1.15);
    expect(mockSource.start).toHaveBeenCalledWith(0);
    expect(onStart).toHaveBeenCalledTimes(1);
    expect(window.__dutchSpeechLastEvent).toEqual(
      expect.objectContaining({
        event: 'dutchSpeechStarted',
        tier: 'offline-dutch-tts',
        lang: 'nl-NL',
        rate: 1.15,
      })
    );

    mockSource.onended();
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  test('Tier 3 offline mespeak falls back to Blob WAV ObjectURL on HTMLAudioElement when decodeAudioData fails and revokes ObjectURL', async () => {
    const mockCtx = {
      state: 'running',
      destination: {},
      decodeAudioData: jest.fn().mockRejectedValue(new Error('decode unsupported')),
      createBufferSource: jest.fn(),
    };
    window.AudioContext = jest.fn(() => mockCtx);

    const listeners = {};
    const mockAudio = {
      readyState: 1,
      duration: 1.0,
      playbackRate: 1.0,
      src: '',
      play: jest.fn().mockResolvedValue(undefined),
      pause: jest.fn(),
      addEventListener: jest.fn((evt, fn) => {
        listeners[evt] = fn;
      }),
      removeEventListener: jest.fn(),
    };
    window.Audio = jest.fn(() => mockAudio);
    URL.createObjectURL = jest.fn(() => 'blob:http://localhost/offline-wav-1');
    URL.revokeObjectURL = jest.fn();

    global.fetch = jest.fn(async (url) => ({
      ok: true,
      json: async () => (String(url).includes('nl.json') ? { voice_id: 'nl' } : { config: 'c' }),
    }));
    meSpeak.speak.mockReturnValue(createValidWavBytes(96));

    const onEnd = jest.fn();
    speakDutch('Unieke dynamische woordcombinatie', { rate: 0.9, onEnd });

    await new Promise((r) => setTimeout(r, 30));

    expect(URL.createObjectURL).toHaveBeenCalledTimes(1);
    expect(mockAudio.src).toBe('blob:http://localhost/offline-wav-1');
    expect(mockAudio.playbackRate).toBeCloseTo(0.9);
    expect(mockAudio.play).toHaveBeenCalledTimes(1);

    listeners.ended();
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:http://localhost/offline-wav-1');
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  test('Tier 4 handles NotAllowedError / decode failure cleanly via onError without English fallback or double onEnd', async () => {
    const notAllowed = new Error('play() failed because the user did not interact with the document first');
    notAllowed.name = 'NotAllowedError';

    const mockAudio = {
      readyState: 1,
      duration: 100,
      currentTime: 0,
      playbackRate: 1,
      src: '',
      canPlayType: jest.fn().mockReturnValue('probably'),
      play: jest.fn().mockRejectedValue(notAllowed),
      pause: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    };
    window.Audio = jest.fn(() => mockAudio);

    const speakMock = jest.fn();
    window.speechSynthesis = {
      speak: speakMock,
      cancel: jest.fn(),
      getVoices: jest.fn().mockReturnValue([{ lang: 'en-US', name: 'Microsoft David' }]),
    };

    // Fail mespeak fetch as well so Tier 3 fails/reaches Tier 4 cleanly
    global.fetch = jest.fn().mockRejectedValue(notAllowed);

    const speechErrorEvents = [];
    const listener = (e) => speechErrorEvents.push(e.detail);
    window.addEventListener('dutchSpeechError', listener);

    const onError = jest.fn();
    const onEnd = jest.fn();

    speakDutch('welkom', { onError, onEnd });
    await new Promise((r) => setTimeout(r, 30));

    window.removeEventListener('dutchSpeechError', listener);

    expect(speakMock).not.toHaveBeenCalled();
    expect(onError).toHaveBeenCalledTimes(1);
    expect(onEnd).not.toHaveBeenCalled();
    expect(speechErrorEvents.length).toBe(1);
    expect(speechErrorEvents[0].lang).toBe('nl-NL');
  });

  test('speakDutch sanitizes fill-in-the-blank underscores and skips empty/underscore-only inputs', () => {
    const speakMock = jest.fn();
    global.SpeechSynthesisUtterance = function (text) {
      this.text = text;
    };
    window.speechSynthesis = {
      speak: speakMock,
      cancel: jest.fn(),
      getVoices: jest.fn().mockReturnValue([{ lang: 'nl-NL', name: 'Google Nederlands' }]),
    };

    speakDutch('De patiënt heeft ________ koorts.');
    expect(speakMock).toHaveBeenCalledTimes(1);
    expect(speakMock.mock.calls[0][0].text).toBe('De patiënt heeft koorts.');

    speakMock.mockClear();
    const onEnd = jest.fn();
    speakDutch('________', { onEnd });
    expect(speakMock).not.toHaveBeenCalled();
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  test('Tier 3 offline mespeak import does not register an unload listener on window and restores addEventListener', async () => {
    const registeredEvents = [];
    const originalAdd = window.addEventListener;
    const spyAdd = jest.fn((type, listener, options) => {
      registeredEvents.push(type);
      return originalAdd.call(window, type, listener, options);
    });
    window.addEventListener = spyAdd;

    const mockSource = {
      buffer: null,
      playbackRate: { value: 1 },
      connect: jest.fn(),
      start: jest.fn(),
      stop: jest.fn(),
      disconnect: jest.fn(),
      onended: null,
    };
    window.AudioContext = jest.fn(() => ({
      state: 'running',
      destination: {},
      decodeAudioData: jest.fn().mockResolvedValue({ duration: 0.5 }),
      createBufferSource: jest.fn(() => mockSource),
    }));
    global.fetch = jest.fn(async (url) => ({
      ok: true,
      json: async () => (String(url).includes('nl.json') ? { voice_id: 'nl' } : { config: 'c' }),
    }));

    let isolatedSpeak;
    let isolatedReset;
    const savedMockMeSpeak = meSpeak;
    try {
      jest.resetModules();
      jest.doMock('mespeak', () => {
        window.addEventListener('unload', () => {}, false);
        return {
          loadConfig: jest.fn(),
          loadVoice: jest.fn(),
          setDefaultVoice: jest.fn(),
          speak: jest.fn(() => createValidWavBytes(64)),
        };
      });
      const mod = require('./offlineDutchTts');
      isolatedSpeak = mod.speakWithOfflineDutchTts;
      isolatedReset = mod.resetOfflineDutchTtsForTests;

      await isolatedSpeak('aangepastwoord', { rate: 1.0 });

      expect(registeredEvents).not.toContain('unload');
      expect(registeredEvents).toContain('pagehide');
      expect(window.addEventListener).toBe(spyAdd);
    } finally {
      if (isolatedReset) isolatedReset();
      jest.resetModules();
      jest.doMock('mespeak', () => savedMockMeSpeak);
      window.addEventListener = originalAdd;
    }
  });

  test('Tier 3 clones wavBuffer via slice(0) before decodeAudioData so Blob fallback retains intact WAV bytes', async () => {
    const decodeInputs = [];
    const mockCtx = {
      state: 'running',
      destination: {},
      decodeAudioData: jest.fn(async (buf) => {
        // Simulate browser detaching/zeroing the buffer it received before rejecting
        new Uint8Array(buf).fill(0);
        decodeInputs.push(buf);
        throw new Error('decode failed');
      }),
      createBufferSource: jest.fn(),
    };
    window.AudioContext = jest.fn(() => mockCtx);

    const listeners = {};
    const mockAudio = {
      readyState: 1,
      duration: 1.0,
      playbackRate: 1.0,
      src: '',
      play: jest.fn().mockResolvedValue(undefined),
      pause: jest.fn(),
      addEventListener: jest.fn((evt, fn) => {
        listeners[evt] = fn;
      }),
      removeEventListener: jest.fn(),
    };
    window.Audio = jest.fn(() => mockAudio);

    let capturedBlobBytes = null;
    URL.createObjectURL = jest.fn((blob) => {
      capturedBlobBytes = blob;
      return 'blob:http://localhost/sliced-wav';
    });
    URL.revokeObjectURL = jest.fn();

    global.fetch = jest.fn(async (url) => ({
      ok: true,
      json: async () => (String(url).includes('nl.json') ? { voice_id: 'nl' } : { config: 'c' }),
    }));
    meSpeak.speak.mockReturnValue(createValidWavBytes(64));

    const onEnd = jest.fn();
    speakDutch('Kloonbare dynamische testzin', { onEnd });

    await new Promise((r) => setTimeout(r, 30));

    expect(decodeInputs.length).toBe(1);
    expect(URL.createObjectURL).toHaveBeenCalledTimes(1);
    expect(capturedBlobBytes).toBeInstanceOf(Blob);
    expect(capturedBlobBytes.size).toBe(64);
    const ab = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsArrayBuffer(capturedBlobBytes);
    });
    const view = new Uint8Array(ab);
    // Original WAV header & PCM payload must still be intact despite decodeAudioData zeroing its slice
    expect(view[0]).toBe(0x52);
    expect(view[44]).toBe(0x34);
    expect(view[45]).toBe(0x12);

    listeners.ended();
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  test('Tier 3 reuses bounded WAV cache for repeated phrases, evicts past 100 entries, and rejects all-zero silent PCM', async () => {
    const mockSource = {
      buffer: null,
      playbackRate: { value: 1 },
      connect: jest.fn(),
      start: jest.fn(),
      stop: jest.fn(),
      disconnect: jest.fn(),
      onended: null,
    };
    const mockCtx = {
      state: 'running',
      destination: {},
      decodeAudioData: jest.fn().mockResolvedValue({ duration: 0.6 }),
      createBufferSource: jest.fn(() => mockSource),
    };
    window.AudioContext = jest.fn(() => mockCtx);
    global.fetch = jest.fn(async (url) => ({
      ok: true,
      json: async () => (String(url).includes('nl.json') ? { voice_id: 'nl' } : { config: 'c' }),
    }));
    meSpeak.speak.mockReturnValue(createValidWavBytes(64));

    // 1) Repeated phrase hits cache on second invocation
    await speakWithOfflineDutchTts('herhaalde zin', { rate: 1.0 });
    mockSource.onended();
    await speakWithOfflineDutchTts('herhaalde zin', { rate: 1.2 });
    mockSource.onended();
    expect(meSpeak.speak).toHaveBeenCalledTimes(1);

    // 2) Filling >100 unique entries evicts the oldest entry ('herhaalde zin')
    for (let i = 0; i < 100; i++) {
      await speakWithOfflineDutchTts(`unieke zin ${i}`, { rate: 1.0 });
      mockSource.onended();
    }
    expect(meSpeak.speak).toHaveBeenCalledTimes(101);

    await speakWithOfflineDutchTts('herhaalde zin', { rate: 1.0 });
    mockSource.onended();
    expect(meSpeak.speak).toHaveBeenCalledTimes(102);

    // 3) All-zero silent PCM WAV is rejected via onError and not cached
    const silentWav = new Array(64).fill(0);
    silentWav[0] = 0x52;
    silentWav[1] = 0x49;
    silentWav[2] = 0x46;
    silentWav[3] = 0x46;
    meSpeak.speak.mockReturnValue(silentWav);

    const onError = jest.fn();
    const onEnd = jest.fn();
    await speakWithOfflineDutchTts('stille uitvoer', { onError, onEnd });
    expect(onError).toHaveBeenCalledTimes(1);
    expect(onError.mock.calls[0][0].message).toMatch(/silent PCM/i);
    expect(onEnd).not.toHaveBeenCalled();

    // Calling again should re-attempt synthesis rather than serving cached silent audio
    await speakWithOfflineDutchTts('stille uitvoer', { onError });
    expect(onError).toHaveBeenCalledTimes(2);
  });

  test('Tier 1 and Tier 3 reject with NotAllowedError when AudioContext stays suspended after real resume promise resolves', async () => {
    const mockCtx = {
      state: 'suspended',
      destination: {},
      resume: jest.fn().mockResolvedValue(undefined), // resolves without moving state to 'running'
      decodeAudioData: jest.fn().mockResolvedValue({ duration: 10 }),
      createBufferSource: jest.fn(),
    };
    window.AudioContext = jest.fn(() => mockCtx);
    window.speechSynthesis = {
      speak: jest.fn(),
      cancel: jest.fn(),
      getVoices: jest.fn().mockReturnValue([]),
    };
    global.fetch = jest.fn(async (url) => {
      if (String(url).includes('mespeak_config.json')) return { ok: true, json: async () => ({ config: 'c' }) };
      if (String(url).includes('nl.json')) return { ok: true, json: async () => ({ voice_id: 'nl' }) };
      return { ok: true, arrayBuffer: async () => new ArrayBuffer(16) };
    });
    meSpeak.speak.mockReturnValue(createValidWavBytes(64));

    const onTier1Error = jest.fn();
    speakDutch('welkom', { onError: onTier1Error });
    await new Promise((r) => setTimeout(r, 30));
    expect(onTier1Error).toHaveBeenCalledTimes(1);
    expect(onTier1Error.mock.calls[0][0].name).toBe('NotAllowedError');
    expect(mockCtx.createBufferSource).not.toHaveBeenCalled();

    const onTier3Error = jest.fn();
    await speakWithOfflineDutchTts('aangepaste zin', { onError: onTier3Error });
    expect(onTier3Error).toHaveBeenCalledTimes(1);
    expect(onTier3Error.mock.calls[0][0].name).toBe('NotAllowedError');
    expect(mockCtx.createBufferSource).not.toHaveBeenCalled();
  });

  test('Tier 1 HTML5 fallback ignores timeupdate while audio.seeking is true during sprite reuse', () => {
    delete window.AudioContext;
    const listeners = {};
    const mockAudio = {
      readyState: 1,
      duration: 700,
      currentTime: 500, // lingering position from previous clip
      seeking: true,
      playbackRate: 1,
      src: '',
      canPlayType: jest.fn().mockReturnValue('probably'),
      play: jest.fn().mockResolvedValue(undefined),
      pause: jest.fn(),
      addEventListener: jest.fn((evt, fn) => {
        listeners[evt] = fn;
      }),
      removeEventListener: jest.fn(),
    };
    window.Audio = jest.fn(() => mockAudio);

    const onStart = jest.fn();
    const onEnd = jest.fn();
    speakDutch('aan', { rate: 1.0, onStart, onEnd });

    expect(onStart).toHaveBeenCalledTimes(1);

    // Simulate stale high currentTime firing timeupdate while seek is still in progress
    const aanClip = getBundledAudioInfo('aan');
    mockAudio.currentTime = aanClip.endSec + 50;
    mockAudio.seeking = true;
    listeners.timeupdate();
    expect(onEnd).not.toHaveBeenCalled();

    // Once seeking completes and playback reaches clip endSec, finish cleanly
    mockAudio.seeking = false;
    mockAudio.currentTime = aanClip.endSec;
    listeners.timeupdate();
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  test('punctuation-only inputs such as "-", ":", and "[...]" skip TTS cleanly via onEnd', async () => {
    const speakMock = jest.fn();
    window.speechSynthesis = {
      speak: speakMock,
      cancel: jest.fn(),
      getVoices: jest.fn().mockReturnValue([{ lang: 'nl-NL', name: 'Google Nederlands' }]),
    };

    for (const token of ['-', ':', '[...]', '–', '"..."']) {
      const onEndSpeak = jest.fn();
      speakDutch(token, { onEnd: onEndSpeak });
      expect(onEndSpeak).toHaveBeenCalledTimes(1);

      const onEndHighlight = jest.fn();
      speakDutchWithHighlight(token, { onEnd: onEndHighlight });
      expect(onEndHighlight).toHaveBeenCalledTimes(1);

      const onEndOffline = jest.fn();
      await speakWithOfflineDutchTts(token, { onEnd: onEndOffline });
      expect(onEndOffline).toHaveBeenCalledTimes(1);
    }

    expect(speakMock).not.toHaveBeenCalled();
    expect(meSpeak.speak).not.toHaveBeenCalled();
  });
});

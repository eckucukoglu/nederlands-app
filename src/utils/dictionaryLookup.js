// src/utils/dictionaryLookup.js
import { WORD_METADATA } from '../data/vocabCategories';
import { cleanTextToken } from './speech';

export const fallbackDictionary = {
  "de": { en: "the", tr: "belirli tanımlık (de)" },
  "een": { en: "a / an", tr: "bir (belirsiz tanımlık)" },
  "het": { en: "the / it", tr: "belirli tanımlık / o (het)" },
  "ik": { en: "I", tr: "ben" },
  "u": { en: "you (formal)", tr: "siz (resmi)" },
  "we": { en: "we", tr: "biz" },
  "ze": { en: "they / she", tr: "onlar / o (kadın)" },
  "mijn": { en: "my", tr: "benim" },
  "uw": { en: "your (formal)", tr: "sizin (resmi)" },
  "is": { en: "is", tr: "-dir / var (zijn)" },
  "zijn": { en: "are / to be / his", tr: "olmak / -dirler / onun" },
  "ben": { en: "am", tr: "-im (ben / zijn)" },
  "heeft": { en: "has", tr: "sahip / var (hij/zij/u)" },
  "hebt": { en: "have", tr: "sahipsin / var (jij)" },
  "hebben": { en: "have / to have", tr: "sahip olmak / var" },
  "heb": { en: "have", tr: "sahibim / var (ik)" },
  "kunt": { en: "can", tr: "-ebilirsiniz / yapabilirsiniz (kunnen)" },
  "wil": { en: "want", tr: "istiyorum / istiyor (willen)" },
  "wat": { en: "what", tr: "ne" },
  "waar": { en: "where / true", tr: "nerede / doğru" },
  "wanneer": { en: "when", tr: "ne zaman" },
  "hoe": { en: "how", tr: "nasıl" },
  "waarom": { en: "why", tr: "neden / niçin" },
  "nou": { en: "well", tr: "şey / peki / hadi" },
  "hoef": { en: "need to", tr: "gerek / zorunda (hoeven)" },
  "niet": { en: "not", tr: "değil / -ma/-me" },
  "te": { en: "to / too", tr: "-mek için / fazla" },
  "vragen": { en: "ask / questions", tr: "sormak / sorular" },
  "hier": { en: "here", tr: "burada / buraya" },
  "komt": { en: "comes", tr: "geliyor (komen)" },
  "doen": { en: "do / to do", tr: "yapmak" },
  "nee": { en: "no", tr: "hayır" },
  "dat": { en: "that", tr: "şu / o / ki" },
  "wel": { en: "indeed / well / surely", tr: "elbette / gerçekten / ama (olumlu pekiştirme)" },
  "er": { en: "there", tr: "orada / oraya (belirsiz özne)" },
  "aan": { en: "on / at / to", tr: "üzerinde / -e / açık" },
  "hand": { en: "hand", tr: "el" },
  "ziet": { en: "see / sees", tr: "görüyor / görüyorsun (zien)" },
  "zit": { en: "sit / is", tr: "oturuyor / bulunuyor (zitten)" },
  "onder": { en: "under / covered in", tr: "altında / kaplı" },
  "rode": { en: "red", tr: "kırmızı" },
  "zitten": { en: "sit / are", tr: "oturmak / bulunmak" },
  "op": { en: "on / at / up", tr: "üzerinde / -de / bitmiş" },
  "en": { en: "and", tr: "ve" },
  "alleen": { en: "only / alone", tr: "sadece / yalnız" },
  "maar": { en: "but / just", tr: "ama / fakat / sadece" },
  "niets": { en: "nothing", tr: "hiçbir şey" },
  "sinds": { en: "since", tr: "-den beri" },
  "vertellen": { en: "tell", tr: "anlatmak / söylemek" },
  "gisteren": { en: "yesterday", tr: "dün" },
  "met": { en: "with", tr: "ile / birlikte" },
  "huis": { en: "house", tr: "ev" },
  "naar": { en: "to / towards", tr: "-e / -a (yönelme)" },
  "nog": { en: "still / yet / more", tr: "hâlâ / daha / henüz" },
  "biertje": { en: "beer", tr: "bira (küçük/bir adet)" },
  "iets": { en: "something", tr: "bir şey" },
  "eigenlijk": { en: "actually", tr: "aslında" },
  "dagen": { en: "days", tr: "günler" },
  "o": { en: "oh", tr: "aa / oh" },
  "ja": { en: "yes", tr: "evet" },
  "in": { en: "in", tr: "içinde / -de / -da" },
  "weekend": { en: "weekend", tr: "hafta sonu" },
  "heel": { en: "very / whole", tr: "çok / bütün" },
  "veel": { en: "much / many", tr: "çok / fazla" },
  "aardbeien": { en: "strawberries", tr: "çilekler" },
  "tuin": { en: "garden", tr: "bahçe" },
  "meer": { en: "more", tr: "daha fazla" },
  "dan": { en: "than / then", tr: "-den (karşılaştırma) / o zaman" },
  "jaar": { en: "year", tr: "yıl / sene" },
  "andere": { en: "other", tr: "diğer / başka" },
  "verder": { en: "further", tr: "daha ileri / devam" },
  "mee": { en: "along / with", tr: "birlikte / beraber" },
  "graag": { en: "gladly / please", tr: "memnuniyetle / severek / lütfen" },
  "voor": { en: "for / in front of / before", tr: "için / önünde / önce" },
  "volgende": { en: "next", tr: "gelecek / sonraki" },
  "week": { en: "week", tr: "hafta" },
  "nieuwe": { en: "new", tr: "yeni" },
  "maken": { en: "make", tr: "yapmak" },
  "bedankt": { en: "thanks", tr: "teşekkürler" },
  "tot": { en: "until / see you", tr: "-e kadar / görüşmek üzere" },
  "beetje": { en: "a bit", tr: "biraz" },
  "van": { en: "from / of", tr: "-den / -in (aitlik)" },
  "onze": { en: "our", tr: "bizim" },
  "zeg": { en: "say", tr: "söyle / ya / bakar mısın" },
  "je": { en: "you / your", tr: "sen / senin" },
  "heet": { en: "is called / hot", tr: "adı ... / sıcak" },
  "ook": { en: "also / too", tr: "de / da / ayrıca" },
  "erg": { en: "very / bad", tr: "çok / kötü" },
  "sorry": { en: "sorry", tr: "üzgünüm / pardon" },
  "zegt": { en: "says", tr: "söylüyor (zeggen)" },
  "oud": { en: "old", tr: "eski / yaşlı" },
  "dus": { en: "so / therefore", tr: "yani / bu yüzden" },
  "bent": { en: "are", tr: "-sin / -siniz (jij/u bent)" },
  "hij": { en: "he / it", tr: "o (erkek)" },
  "prima": { en: "fine / great", tr: "harika / gayet iyi" },
  "misschien": { en: "maybe", tr: "belki" },
  "even": { en: "just / briefly", tr: "biraz / kısaca / şöyle bir" },
  "kijken": { en: "look / watch", tr: "bakmak / izlemek" },
  "vanmorgen": { en: "this morning", tr: "bu sabah" },
  "goed": { en: "good / well", tr: "iyi / güzel" },
  "zal": { en: "will / shall", tr: "-ecek / -acak (zullen)" },
  "hele": { en: "whole / very", tr: "bütün / çok" },
  "weer": { en: "again / weather", tr: "tekrar / yine / hava" },
  "als": { en: "like / as / if / when", tr: "gibi / olarak / eğer / -dığında" },
  "nieuw": { en: "new", tr: "yeni" },
  "woorden": { en: "words", tr: "kelimeler" },
  "morgen": { en: "tomorrow / morning", tr: "yarın / sabah" },
  "overmorgen": { en: "the day after tomorrow", tr: "yarından sonraki gün / öbür gün" },
  "dag": { en: "day / hello", tr: "gün / merhaba" },
  "'s": { en: "genitive prefix (e.g., 's morgens = in the morning)", tr: "iyelik ön eki (örn. 's morgens = sabahları)" },
};

export const escapeRegExp = (str) => String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const normalizeLookupQuery = (rawWord) => {
  if (!rawWord || typeof rawWord !== 'string') return '';
  if (!/\s/.test(rawWord.trim())) {
    return cleanTextToken(rawWord);
  }
  let s = rawWord.trim().replace(/[’‘]/g, "'");
  s = s.replace(/^[.,?!:;–—"“”()[\]…]+/, '').replace(/[.,?!:;–—"“”()[\]…]+$/, '');
  if (/^'s$/i.test(s)) return "'s";
  s = s.replace(/^'+/, '').replace(/'+$/, '');
  return s.toLowerCase();
};

export const getFallbackEntry = (word) => {
  const clean = normalizeLookupQuery(word);
  if (!clean) return null;
  if (Object.prototype.hasOwnProperty.call(fallbackDictionary, clean)) {
    return { ...fallbackDictionary[clean] };
  }
  return null;
};

const buildWordMatchRegex = (term) => {
  const escaped = escapeRegExp(term);
  const startsWord = /^\w/.test(term);
  const endsWord = /\w$/.test(term);
  const left = startsWord ? '\\b' : '(?:^|[\\s.,?!:;–—"“”()[\\]/])';
  const right = endsWord ? '\\b' : '(?=$|[\\s.,?!:;–—"“”()[\\]/])';
  return new RegExp(`${left}${escaped}${right}`, 'i');
};

const formatTimeEntry = (cleanWord, { isTr, contextExample } = {}) => {
  const match = cleanWord.match(/^(\d{1,2})\.(\d{2})$/);
  if (!match) return null;
  const hours = parseInt(match[1], 10);
  const mins = parseInt(match[2], 10);
  if (hours < 0 || hours > 23 || mins < 0 || mins > 59) return null;

  const hh = String(hours).padStart(2, '0');
  const mm = match[2];
  const periodEn = hours >= 12 ? 'PM' : 'AM';
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;

  let trPeriod = '';
  if (hours < 6) trPeriod = 'gece';
  else if (hours < 12) trPeriod = 'sabah';
  else if (hours < 18) trPeriod = 'öğleden sonra';
  else trPeriod = 'akşam';

  return {
    nl: cleanWord,
    en: `Time: ${hh}:${mm} (${hour12}:${mm} ${periodEn})`,
    tr: `Saat: ${hh}:${mm} (${trPeriod} ${hour12}:${mm})`,
    example: contextExample || (isTr ? `Het is ${cleanWord} uur. (Saat ${hh}:${mm}.)` : `Het is ${cleanWord} uur.`),
    isTime: true,
  };
};

const getNormalizedHeadwordParts = (nl) => {
  const low = String(nl || '').replace(/[’‘]/g, "'").toLowerCase().trim();
  const lowNoApos = low.replace(/'/g, '');
  const headword = low.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  const headwordWords = headword.split(' ').filter(Boolean);
  return { low, lowNoApos, headword, headwordWords };
};

const isCoreSingleWordMatch = (item, targetWord) => {
  const t = targetWord.toLowerCase();
  const tNoApos = t.replace(/'/g, '');
  const { low, lowNoApos, headword, headwordWords } = getNormalizedHeadwordParts(item.nl);

  if (low === t || lowNoApos === tNoApos) return true;
  if (
    headwordWords.length === 2 &&
    /^(de|het|een)$/.test(headwordWords[0]) &&
    (headwordWords[1] === t || headwordWords[1].replace(/'/g, '') === tNoApos)
  ) {
    return true;
  }
  if (headwordWords.length === 1 && (headword === t || headword.replace(/'/g, '') === tNoApos)) {
    return true;
  }
  return false;
};

const scoreMatch = (item, targetWord, { chapterId, isPluralFallback = false } = {}) => {
  const t = targetWord.toLowerCase();
  const tNoApos = t.replace(/'/g, '');
  const { low, lowNoApos, headword, headwordWords } = getNormalizedHeadwordParts(item.nl);

  const isSingleWord = headwordWords.length === 1;
  const isArticlePlusSingleWord =
    headwordWords.length === 2 &&
    /^(de|het|een)$/.test(headwordWords[0]) &&
    (headwordWords[1] === t || headwordWords[1].replace(/'/g, '') === tNoApos);

  let score = 0;

  if (low === t || lowNoApos === tNoApos) {
    score = 1000;
  } else if (isArticlePlusSingleWord) {
    score = 950;
  } else if (isSingleWord && (headword === t || headword.replace(/'/g, '') === tNoApos)) {
    score = 900;
  } else if (
    isSingleWord &&
    (low.includes(`(${t})`) ||
      low.includes(`(de ${t})`) ||
      low.includes(`(het ${t})`) ||
      low.includes(`(een ${t})`))
  ) {
    score = 800;
  } else if (isSingleWord) {
    score = 600;
  } else if (low.startsWith(`${t} (`) || lowNoApos.startsWith(`${tNoApos} (`)) {
    score = 450;
  } else if (low.startsWith(`${t} `) || lowNoApos.startsWith(`${tNoApos} `)) {
    score = 400;
  } else {
    score = 200 - Math.min(low.length, 80);
  }

  if (chapterId != null && !Number.isNaN(Number(chapterId)) && Number(item.chapter) === Number(chapterId)) {
    score += 25;
  }

  if (isPluralFallback) {
    score -= 10;
  }

  return score;
};

export const lookupWordMatches = (
  rawWord,
  {
    vocab = [],
    dictionary = [],
    chapterId,
    isTr = false,
    contextExample,
  } = {}
) => {
  const cleanWord = normalizeLookupQuery(rawWord);
  if (!cleanWord) return [];

  // 1. Numeric time token (e.g. 16.00, 20.15)
  const timeEntry = formatTimeEntry(cleanWord, { isTr, contextExample });
  if (timeEntry) {
    return [timeEntry];
  }

  // 2. Deduplicate and enrich vocab + dictionary entries
  const allVocab = [
    ...(Array.isArray(vocab) ? vocab : []),
    ...(Array.isArray(dictionary) ? dictionary : []),
  ];
  const uniqueVocabMap = new Map();

  allVocab.forEach((item) => {
    if (!item || !item.nl) return;
    const key = String(item.nl).replace(/[’‘]/g, "'").toLowerCase().trim();
    const metaTr = item.id && WORD_METADATA[item.id] ? WORD_METADATA[item.id].tr : '';
    const fb = getFallbackEntry(item.nl);
    const enriched = {
      ...item,
      en: item.en || (fb ? fb.en : ''),
      tr: item.tr || metaTr || (fb ? fb.tr : ''),
    };

    const existing = uniqueVocabMap.get(key);
    if (!existing) {
      uniqueVocabMap.set(key, enriched);
    } else {
      uniqueVocabMap.set(key, {
        ...existing,
        ...enriched,
        chapter: existing.chapter ?? enriched.chapter,
        en: enriched.en || existing.en,
        tr: enriched.tr || existing.tr,
        example: enriched.example || existing.example,
      });
    }
  });

  const uniqueVocab = Array.from(uniqueVocabMap.values());

  // 3. Word-boundary matching for primary token
  const primaryRegex = buildWordMatchRegex(cleanWord);
  const scoredCandidates = new Map();

  const addCandidate = (item, targetTerm, isPluralFallback) => {
    const key = String(item.nl).replace(/[’‘]/g, "'").toLowerCase().trim();
    const candidateScore = scoreMatch(item, targetTerm, { chapterId, isPluralFallback });
    const prev = scoredCandidates.get(key);
    if (!prev || candidateScore > prev.score) {
      scoredCandidates.set(key, { item, score: candidateScore });
    }
  };

  uniqueVocab.forEach((v) => {
    const normalizedNl = String(v.nl).replace(/[’‘]/g, "'");
    const noAposNl = normalizedNl.replace(/'/g, '');
    if (primaryRegex.test(normalizedNl) || (cleanWord.indexOf("'") === -1 && primaryRegex.test(noAposNl))) {
      addCandidate(v, cleanWord, false);
    }
  });

  // 4. Trailing-'s plural / possessive singular fallback (hobby's -> hobby, edit's -> edit, paprika's -> paprika, collega's -> collega)
  const hasApostropheS = cleanWord.endsWith("'s") && cleanWord.length > 3;
  const baseWord = hasApostropheS ? cleanWord.slice(0, -2) : '';

  if (baseWord) {
    const baseRegex = buildWordMatchRegex(baseWord);
    uniqueVocab.forEach((v) => {
      const normalizedNl = String(v.nl).replace(/[’‘]/g, "'");
      const noAposNl = normalizedNl.replace(/'/g, '');
      if (baseRegex.test(normalizedNl) || baseRegex.test(noAposNl)) {
        addCandidate(v, baseWord, true);
      }
    });
  }

  let results = Array.from(scoredCandidates.values());

  // 5. Fallback dictionary enrichment if no core single-word match exists
  const directFallback = getFallbackEntry(cleanWord);
  const baseFallback = baseWord ? getFallbackEntry(baseWord) : null;

  if (directFallback && !results.some((r) => isCoreSingleWordMatch(r.item, cleanWord))) {
    const fbItem = {
      nl: cleanWord,
      en: directFallback.en,
      tr: directFallback.tr,
      example: contextExample || (isTr ? 'Metinden' : 'From context'),
      isFallback: true,
    };
    addCandidate(fbItem, cleanWord, false);
    results = Array.from(scoredCandidates.values());
  } else if (results.length === 0 && baseFallback) {
    const fbItem = {
      nl: baseWord,
      en: baseFallback.en,
      tr: baseFallback.tr,
      example: contextExample || (isTr ? 'Metinden' : 'From context'),
      isFallback: true,
    };
    addCandidate(fbItem, baseWord, true);
    results = Array.from(scoredCandidates.values());
  }

  // 6. Loose substring fallback only if nothing matched yet and query is reasonably specific
  if (results.length === 0 && cleanWord.length >= 4) {
    uniqueVocab.forEach((v) => {
      const low = String(v.nl).replace(/[’‘]/g, "'").toLowerCase();
      if (low.includes(cleanWord)) {
        addCandidate(v, cleanWord, false);
      } else if (baseWord && baseWord.length >= 4 && low.includes(baseWord)) {
        addCandidate(v, baseWord, true);
      }
    });
    results = Array.from(scoredCandidates.values());
  }

  // 7. Clean not-found entry when completely unknown
  if (results.length === 0) {
    return [{
      nl: cleanWord,
      en: 'Translation not available',
      tr: 'Çeviri bulunamadı',
      example: contextExample || (isTr ? 'Sözlükte bulunamadı' : 'Not found in dictionary'),
      isCustom: true,
    }];
  }

  results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.item.nl.length - b.item.nl.length;
  });

  return results.map((r) => r.item);
};

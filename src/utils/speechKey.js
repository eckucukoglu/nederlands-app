// Shared speech manifest key normalization for both Node generator scripts (CJS)
// and browser/CRA Webpack ESM consumers (`import { normalizeSpeechKey } from './speechKey'`).

const OUTER_PUNCT_NON_APOS_START = /^[.,?!:;–—()[\]…"“”]+/;
const OUTER_PUNCT_NON_APOS_END = /[.,?!:;–—()[\]…"“”]+$/;
const OUTER_PUNCT_ALL_START = /^[.,?!:;–—()[\]…"“”'‘’]+/;
const OUTER_PUNCT_ALL_END = /[.,?!:;–—()[\]…"“”'‘’]+$/;

function normalizeSpeechKey(text) {
  if (typeof text !== 'string') return '';
  return text
    .trim()
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

function stripSpeechOuterPunctuation(text) {
  const normalized = normalizeSpeechKey(text);
  if (!normalized) return '';
  const withoutQuotesAndPunct = normalized
    .replace(OUTER_PUNCT_NON_APOS_START, '')
    .replace(OUTER_PUNCT_NON_APOS_END, '')
    .trim();
  if (/^'s(?:\s|$)/.test(withoutQuotesAndPunct)) {
    return withoutQuotesAndPunct.replace(/'s\s+/g, "'s ").replace(/'+$/, '');
  }
  return withoutQuotesAndPunct
    .replace(OUTER_PUNCT_ALL_START, '')
    .replace(OUTER_PUNCT_ALL_END, '')
    .trim();
}

module.exports = {
  normalizeSpeechKey,
  stripSpeechOuterPunctuation,
};

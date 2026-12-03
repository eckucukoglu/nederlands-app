// src/utils/safeStorage.js

/**
 * Safely reads and JSON-parses a key from localStorage.
 * Returns `fallback` when localStorage is unavailable, the key is missing/empty,
 * JSON parsing fails, or the parsed value is null/undefined.
 */
export function safeParseJson(key, fallback = null) {
  try {
    if (typeof localStorage === 'undefined' || !localStorage) {
      return fallback;
    }
    const raw = localStorage.getItem(key);
    if (raw === null || raw === '') {
      return fallback;
    }
    const parsed = JSON.parse(raw);
    return parsed === null || parsed === undefined ? fallback : parsed;
  } catch (e) {
    return fallback;
  }
}

/**
 * Safely reads and parses a plain JSON object from localStorage.
 * Rejects arrays, primitives, and null, returning `fallback` (default `{}`).
 */
export function safeParseJsonObject(key, fallback = {}) {
  const parsed = safeParseJson(key, null);
  if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
    return parsed;
  }
  return fallback;
}

/**
 * Safely reads and parses a JSON array from localStorage.
 * Rejects plain objects, primitives, and null, returning `fallback` (default `[]`).
 */
export function safeParseJsonArray(key, fallback = []) {
  const parsed = safeParseJson(key, null);
  if (Array.isArray(parsed)) {
    return parsed;
  }
  return fallback;
}

/**
 * Sanitizes a single word entry object (requiring a string `nl` property).
 * Coerces any present non-string `en`, `tr`, `example`, `pos`, `note` fields to `""`
 * so downstream `.toLowerCase()` calls and JSX rendering never throw.
 * Returns `null` if the entry is not a plain object with a string `nl`.
 */
export function sanitizeWordEntry(w) {
  if (!w || typeof w !== 'object' || Array.isArray(w) || typeof w.nl !== 'string') {
    return null;
  }
  const sanitized = { ...w, nl: w.nl };
  ['en', 'tr', 'example', 'pos', 'note'].forEach((field) => {
    if (Object.prototype.hasOwnProperty.call(sanitized, field) && typeof sanitized[field] !== 'string') {
      sanitized[field] = '';
    }
  });
  return sanitized;
}

/**
 * Safely reads and sanitizes an array of word objects (requiring a string `nl` property)
 * from localStorage. Drops null, primitives, nested arrays, and malformed elements,
 * and coerces non-string `en`/`tr`/`example`/`pos`/`note` fields to empty strings.
 */
export function safeParseJsonWordArray(key, fallback = []) {
  const arr = safeParseJsonArray(key, null);
  if (!Array.isArray(arr)) {
    return fallback;
  }
  return arr.map(sanitizeWordEntry).filter(Boolean);
}

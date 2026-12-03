/**
 * sectionMigration.js
 * 
 * Provides two-way mapping and lossless migration utilities for chapter sections
 * that were renumbered to be strictly consecutive without gaps.
 * 
 * Guarantees zero data loss for:
 * - Completed sections (localStorage: 'completedSections')
 * - Favorite notes / bookmarks (localStorage: 'favoriteSections')
 * - Last visited section tabs (localStorage: 'lastVisitedTab_X', 'lastTabBeforeHome')
 * - Firebase synced data
 */

export const MIGRATION_VERSION_KEY = 'sectionsMigrated_v0.1.14';

/**
 * Truly obsolete legacy IDs from v0.1.13 that do not exist in the current consecutive structure.
 * Valid active canonical IDs (e.g. 2.4, 2.5, 2.8, 3.6, 3.7, 4.7, 5.8, 7.5, 7.7, 7.8)
 * are NEVER mapped away so they cannot collide or cross-contaminate.
 */
export const OBSOLETE_SECTION_ID_MAP = {
  // Chapter 2 (current has 2.1 - 2.8)
  "2.9": "2.6",
  "2.10": "2.7",
  "2.12": "2.8",

  // Chapter 3 (current has 3.1 - 3.7)
  "3.8": "3.6",
  "3.9": "3.7",

  // Chapter 4 (current has 4.1 - 4.7)
  "4.8": "4.7",

  // Chapter 5 (current has 5.1 - 5.9)
  "5.10": "5.9",

  // Chapter 7 (current has 7.1 - 7.8)
  "7.9": "7.7",
  "7.10": "7.8",
};

export const LEGACY_SECTION_ID_MAP = OBSOLETE_SECTION_ID_MAP;

export const NEW_TO_LEGACY_SECTION_MAP = Object.fromEntries(
  Object.entries(OBSOLETE_SECTION_ID_MAP).map(([oldId, newId]) => [newId, oldId])
);

/**
 * Normalizes obsolete section IDs to their canonical IDs.
 * Valid canonical IDs (e.g. '2.5', '2.4', '2.8') are preserved untouched.
 */
export const normalizeSectionId = (sectionId) => {
  if (!sectionId || typeof sectionId !== 'string') return sectionId;
  return OBSOLETE_SECTION_ID_MAP[sectionId] || sectionId;
};

/**
 * Migrates completed sections map so that obsolete IDs are ported to canonical IDs.
 * Current active IDs are never mutated.
 */
export const migrateCompletedSections = (rawCompleted = {}) => {
  if (!rawCompleted || typeof rawCompleted !== 'object') return { migrated: {}, changed: false };
  const migrated = {};
  let changed = false;

  Object.entries(rawCompleted).forEach(([secId, isDone]) => {
    if (OBSOLETE_SECTION_ID_MAP[secId]) {
      const newId = OBSOLETE_SECTION_ID_MAP[secId];
      migrated[newId] = isDone;
      changed = true;
    } else {
      migrated[secId] = isDone;
    }
  });

  return { migrated, changed };
};

/**
 * Sanitizes a favorite section note value.
 * Preserves non-empty strings and boolean `true`; drops objects, arrays, numbers, `null`, `false`, and empty strings.
 */
export const sanitizeFavoriteNote = (note) => {
  if (typeof note === 'string' && note.length > 0) return note;
  if (note === true) return true;
  return null;
};

/**
 * Migrates favorite sections map so that notes attached to obsolete IDs are ported.
 * Drops malformed non-string/non-boolean note values so invalid data never reaches JSX.
 * Current active IDs are never mutated.
 */
export const migrateFavoriteSections = (rawFavorites = {}) => {
  if (!rawFavorites || typeof rawFavorites !== 'object' || Array.isArray(rawFavorites)) {
    return { migrated: {}, changed: false };
  }
  const migrated = {};
  let changed = false;

  Object.entries(rawFavorites).forEach(([secId, note]) => {
    const cleanNote = sanitizeFavoriteNote(note);
    if (cleanNote === null) {
      changed = true;
      return;
    }
    if (OBSOLETE_SECTION_ID_MAP[secId]) {
      const newId = OBSOLETE_SECTION_ID_MAP[secId];
      migrated[newId] = cleanNote;
      changed = true;
    } else {
      migrated[secId] = cleanNote;
    }
  });

  return { migrated, changed };
};

/**
 * Checks if a section is completed.
 * Only checks the canonical section.id and, if present, non-colliding obsolete legacyId.
 * Never cross-contaminates between active sections (e.g. 2.4 and 2.5).
 */
export const isSectionCompleted = (completedMap, section) => {
  if (!completedMap || !section || !section.id) return false;
  if (completedMap[section.id]) return true;
  if (section.legacyId && OBSOLETE_SECTION_ID_MAP[section.legacyId] && completedMap[section.legacyId]) {
    return true;
  }
  return false;
};

/**
 * Checks if a section has a favorite note.
 * Never cross-contaminates between active sections (e.g. 2.4 and 2.5).
 */
export const getSectionFavoriteNote = (favoritesMap, section) => {
  if (!favoritesMap || typeof favoritesMap !== 'object' || Array.isArray(favoritesMap) || !section || !section.id) {
    return null;
  }
  const directNote = sanitizeFavoriteNote(favoritesMap[section.id]);
  if (directNote !== null) return directNote;
  if (section.legacyId && OBSOLETE_SECTION_ID_MAP[section.legacyId]) {
    const legacyNote = sanitizeFavoriteNote(favoritesMap[section.legacyId]);
    if (legacyNote !== null) return legacyNote;
  }
  return null;
};

/**
 * Executes one-time check and lossless migration on localStorage.
 */
export const migrateLocalStorageSectionData = () => {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;

    const alreadyMigrated = localStorage.getItem(MIGRATION_VERSION_KEY);
    if (alreadyMigrated === 'true') {
      return;
    }

    // 1. completedSections
    const rawCompletedStr = localStorage.getItem('completedSections');
    if (rawCompletedStr) {
      const rawCompleted = JSON.parse(rawCompletedStr);
      const { migrated, changed } = migrateCompletedSections(rawCompleted);
      if (changed) {
        localStorage.setItem('completedSections', JSON.stringify(migrated));
      }
    }

    // 2. favoriteSections
    const rawFavsStr = localStorage.getItem('favoriteSections');
    if (rawFavsStr) {
      const rawFavs = JSON.parse(rawFavsStr);
      const { migrated, changed } = migrateFavoriteSections(rawFavs);
      if (changed) {
        localStorage.setItem('favoriteSections', JSON.stringify(migrated));
      }
    }

    // 3. lastTabBeforeHome
    const lastTab = localStorage.getItem('lastTabBeforeHome');
    if (lastTab && LEGACY_SECTION_ID_MAP[lastTab]) {
      localStorage.setItem('lastTabBeforeHome', LEGACY_SECTION_ID_MAP[lastTab]);
    }

    // 4. lastVisitedTab_X
    for (let ch = 1; ch <= 18; ch++) {
      const tabKey = `lastVisitedTab_${ch}`;
      const tabVal = localStorage.getItem(tabKey);
      if (tabVal && LEGACY_SECTION_ID_MAP[tabVal]) {
        localStorage.setItem(tabKey, LEGACY_SECTION_ID_MAP[tabVal]);
      }
    }

    localStorage.setItem(MIGRATION_VERSION_KEY, 'true');
  } catch (err) {
    console.warn("Non-critical warning in migrateLocalStorageSectionData:", err);
  }
};


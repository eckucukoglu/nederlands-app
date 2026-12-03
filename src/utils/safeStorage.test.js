import { safeParseJson, safeParseJsonObject, safeParseJsonArray, safeParseJsonWordArray, sanitizeWordEntry } from './safeStorage';

describe('safeStorage helpers', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    jest.restoreAllMocks();
    localStorage.clear();
  });

  test('safeParseJson returns fallback for missing, empty, null, or malformed JSON', () => {
    expect(safeParseJson('missing_key', { ok: true })).toEqual({ ok: true });

    localStorage.setItem('empty_key', '');
    expect(safeParseJson('empty_key', 'fallback')).toBe('fallback');

    localStorage.setItem('null_key', 'null');
    expect(safeParseJson('null_key', 'fallback')).toBe('fallback');

    localStorage.setItem('bad_key', '{malformed_json');
    expect(safeParseJson('bad_key', { safe: 1 })).toEqual({ safe: 1 });
  });

  test('safeParseJson preserves valid falsy primitives like 0 and false', () => {
    localStorage.setItem('zero_key', '0');
    localStorage.setItem('false_key', 'false');
    expect(safeParseJson('zero_key', 99)).toBe(0);
    expect(safeParseJson('false_key', true)).toBe(false);
  });

  test('safeParseJsonObject validates plain objects and rejects arrays, primitives, and corrupt JSON', () => {
    localStorage.setItem('valid_obj', JSON.stringify({ gaan: { status: 'known' } }));
    expect(safeParseJsonObject('valid_obj')).toEqual({ gaan: { status: 'known' } });

    localStorage.setItem('arr_val', JSON.stringify(['a', 'b']));
    expect(safeParseJsonObject('arr_val')).toEqual({});

    localStorage.setItem('str_val', JSON.stringify('hello'));
    expect(safeParseJsonObject('str_val')).toEqual({});

    localStorage.setItem('num_val', '42');
    expect(safeParseJsonObject('num_val')).toEqual({});

    localStorage.setItem('corrupt_obj', '{bad');
    expect(safeParseJsonObject('corrupt_obj', { fallback: true })).toEqual({ fallback: true });
  });

  test('safeParseJsonArray validates arrays and rejects plain objects, primitives, and corrupt JSON', () => {
    localStorage.setItem('valid_arr', JSON.stringify(['zijn', 'hebben']));
    expect(safeParseJsonArray('valid_arr')).toEqual(['zijn', 'hebben']);

    localStorage.setItem('obj_val', JSON.stringify({ not: 'array' }));
    expect(safeParseJsonArray('obj_val')).toEqual([]);

    localStorage.setItem('bool_val', 'true');
    expect(safeParseJsonArray('bool_val')).toEqual([]);

    localStorage.setItem('corrupt_arr', '[broken');
    expect(safeParseJsonArray('corrupt_arr', ['default'])).toEqual(['default']);
  });

  test('returns fallback when localStorage.getItem throws', () => {
    jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError: storage disabled');
    });

    expect(safeParseJson('any', 'fallback')).toBe('fallback');
    expect(safeParseJsonObject('any', { safe: true })).toEqual({ safe: true });
    expect(safeParseJsonArray('any', ['safe'])).toEqual(['safe']);
    expect(safeParseJsonWordArray('any', [{ nl: 'safe' }])).toEqual([{ nl: 'safe' }]);
  });

  test('safeParseJsonWordArray filters out null, primitives, arrays, and objects without string nl', () => {
    localStorage.setItem(
      'dialogueUnknowns_1',
      JSON.stringify([
        'string_el',
        123,
        true,
        null,
        ['nested'],
        { en: 'missing nl' },
        { nl: 42 },
        { nl: 'huis', en: 'house' },
      ])
    );

    expect(safeParseJsonWordArray('dialogueUnknowns_1')).toEqual([{ nl: 'huis', en: 'house' }]);

    localStorage.setItem('readingUnknowns_1', '123');
    expect(safeParseJsonWordArray('readingUnknowns_1')).toEqual([]);

    localStorage.setItem('readingUnknowns_1', 'true');
    expect(safeParseJsonWordArray('readingUnknowns_1')).toEqual([]);

    localStorage.setItem('readingUnknowns_1', 'null');
    expect(safeParseJsonWordArray('readingUnknowns_1')).toEqual([]);

    localStorage.setItem('readingUnknowns_1', '{bad_json');
    expect(safeParseJsonWordArray('readingUnknowns_1', [{ nl: 'fallback' }])).toEqual([{ nl: 'fallback' }]);
  });

  test('safeParseJsonObject with null fallback rejects primitive JSON values (123, true, null, string, array)', () => {
    localStorage.setItem('sectionExerciseResult_1.3', '123');
    expect(safeParseJsonObject('sectionExerciseResult_1.3', null)).toBeNull();

    localStorage.setItem('sectionExerciseResult_1.3', 'true');
    expect(safeParseJsonObject('sectionExerciseResult_1.3', null)).toBeNull();

    localStorage.setItem('sectionExerciseResult_1.3', 'null');
    expect(safeParseJsonObject('sectionExerciseResult_1.3', null)).toBeNull();

    localStorage.setItem('sectionExerciseResult_1.3', '"abc"');
    expect(safeParseJsonObject('sectionExerciseResult_1.3', null)).toBeNull();

    localStorage.setItem('sectionExerciseResult_1.3', '[]');
    expect(safeParseJsonObject('sectionExerciseResult_1.3', null)).toBeNull();
  });

  test('sanitizeWordEntry and safeParseJsonWordArray coerce non-string en/tr/example/pos/note to empty strings', () => {
    expect(sanitizeWordEntry(null)).toBeNull();
    expect(sanitizeWordEntry(['bad'])).toBeNull();
    expect(sanitizeWordEntry({ nl: 123, en: 'bad' })).toBeNull();
    expect(
      sanitizeWordEntry({
        nl: 'xyzprobe',
        en: 123,
        tr: { a: 1 },
        example: ['bad'],
        pos: false,
        note: null,
        status: 'known',
      })
    ).toEqual({
      nl: 'xyzprobe',
      en: '',
      tr: '',
      example: '',
      pos: '',
      note: '',
      status: 'known',
    });

    localStorage.setItem(
      'dialogueUnknowns_1',
      JSON.stringify([
        { nl: 'xyzprobe', en: 123, tr: { a: 1 }, example: ['bad'] },
        { nl: 'huis', en: 'house', tr: 'ev' },
      ])
    );
    expect(safeParseJsonWordArray('dialogueUnknowns_1')).toEqual([
      { nl: 'xyzprobe', en: '', tr: '', example: '' },
      { nl: 'huis', en: 'house', tr: 'ev' },
    ]);
  });
});

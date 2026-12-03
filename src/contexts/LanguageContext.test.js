import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { LanguageProvider, useLanguage } from './LanguageContext';

const TestConsumer = () => {
  const { lang, setLang, t } = useLanguage();
  return (
    <div>
      <span data-testid="lang">{lang}</span>
      <span data-testid="placeholder">{t('searchPlaceholder')}</span>
      <span data-testid="missing-key">{t('nonExistentUiKey')}</span>
      <span data-testid="proto-tostring">{String(t('toString'))}</span>
      <span data-testid="proto-constructor">{String(t('constructor'))}</span>
      <span data-testid="proto-hasown">{String(t('hasOwnProperty'))}</span>
      <button type="button" onClick={() => setLang('tr')}>Set TR</button>
      <button type="button" onClick={() => setLang('fr')}>Set FR</button>
    </div>
  );
};

describe('LanguageContext', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  test('defaults to en when localStorage is empty', () => {
    render(
      <LanguageProvider>
        <TestConsumer />
      </LanguageProvider>
    );

    expect(screen.getByTestId('lang').textContent).toBe('en');
    expect(screen.getByTestId('placeholder').textContent).toBe('Search dictionary...');
    expect(screen.getByTestId('missing-key').textContent).toBe('nonExistentUiKey');
    expect(localStorage.getItem('appLanguage')).toBe('en');
  });

  test('normalizes invalid localStorage.appLanguage ("de") to "en" without crashing', () => {
    localStorage.setItem('appLanguage', 'de');

    render(
      <LanguageProvider>
        <TestConsumer />
      </LanguageProvider>
    );

    expect(screen.getByTestId('lang').textContent).toBe('en');
    expect(screen.getByTestId('placeholder').textContent).toBe('Search dictionary...');
    expect(localStorage.getItem('appLanguage')).toBe('en');
  });

  test('preserves valid "tr" language from localStorage', () => {
    localStorage.setItem('appLanguage', 'tr');

    render(
      <LanguageProvider>
        <TestConsumer />
      </LanguageProvider>
    );

    expect(screen.getByTestId('lang').textContent).toBe('tr');
    expect(screen.getByTestId('placeholder').textContent).toBe('Sözlükte ara...');
    expect(localStorage.getItem('appLanguage')).toBe('tr');
  });

  test('normalizes invalid setLang("fr") calls back to "en" and never persists "fr"', () => {
    localStorage.setItem('appLanguage', 'tr');

    render(
      <LanguageProvider>
        <TestConsumer />
      </LanguageProvider>
    );

    expect(screen.getByTestId('lang').textContent).toBe('tr');
    fireEvent.click(screen.getByText('Set FR'));
    expect(screen.getByTestId('lang').textContent).toBe('en');
    expect(screen.getByTestId('placeholder').textContent).toBe('Search dictionary...');
    expect(localStorage.getItem('appLanguage')).toBe('en');
  });

  test('guards Object.prototype keys like toString, constructor, and hasOwnProperty', () => {
    render(
      <LanguageProvider>
        <TestConsumer />
      </LanguageProvider>
    );

    expect(screen.getByTestId('proto-tostring').textContent).toBe('toString');
    expect(screen.getByTestId('proto-constructor').textContent).toBe('constructor');
    expect(screen.getByTestId('proto-hasown').textContent).toBe('hasOwnProperty');
  });
});

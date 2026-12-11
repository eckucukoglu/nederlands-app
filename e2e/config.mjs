import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const ROOT_DIR = path.resolve(__dirname, '..');
export const E2E_DIR = __dirname;
export const RESULTS_DIR = path.join(E2E_DIR, 'results');
export const SCREENSHOTS_DIR = path.join(RESULTS_DIR, 'screenshots');

export const CONFIG = {
  chromePath: process.env.E2E_CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  defaultBrowser: process.env.E2E_BROWSER || 'chromium',
  supportedBrowsers: ['chromium', 'firefox', 'webkit'],
  defaultBaseUrl: process.env.E2E_BASE_URL || 'http://127.0.0.1:3000',
  viewports: {
    desktop: { width: 1280, height: 800 },
    mobile: { width: 390, height: 844 }
  },
  timeouts: {
    bootMs: 25000,
    actionMs: 12000,
    serverReadyMs: 120000,
    testMs: 120000
  },
  cardinalities: {
    chapters: 18,
    grammarTopics: 14,
    homeViewTopics: 42,
    irregularVerbs: 130,
    audioDialogueMp3s: 18,
    audioReadingMp3s: 18,
    audioMp3Total: 36,
    minQuestionsPerSubTag: 5,
    maxXP: 10000,
    pillarCaps: {
      sections: 3500,
      words: 3500,
      questions: 3000
    }
  },
  features: {
    'F-01': 'Bilingual UI & Language Persistence (TR/EN, speed slider)',
    'F-02': '18-Chapter Learning Flow & Section Navigation',
    'F-03': 'Flashcards Study Modes & Word Pools',
    'F-04': 'Global Multilingual Dictionary Search & Custom Word',
    'F-05': 'Grammar Reference (14 Topics) & Topic Quizzes',
    'F-06': 'Irregular Verbs (130 Verbs), Pinning & Quiz',
    'F-07': 'Multi-Format Quiz Engine & Luisteren Audio + Filters',
    'F-08': 'Contextual Visuals & Audio Integrity',
    'F-09': 'Progress, 10,000 XP Scoring & localStorage Persistence',
    'F-10': 'Responsive Layout (1280x800 / 390x844) & Cross-Feature Parity'
  }
};

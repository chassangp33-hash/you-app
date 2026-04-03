export interface OnboardingAnswers {
  q1: string; q2: string; q3: string; q4: string; q5: string;
  q6: string; q7: string; q8: string; q9: string; q10: string;
}

export interface CVData {
  prenom: string; poste: string; ville: string; email: string; linkedin: string;
  accroche: string;
  experiences: { titre: string; entreprise: string; dates: string; description: string }[];
  formations: { diplome: string; ecole: string; annee: string }[];
  competencesTech: string[];
  langues: string; interets: string;
}

export interface GamificationData {
  xp: number;
  badges: string[];
  quizzesCompleted: string[];
  sectionsVisited: string[];
}

export interface JournalEntry {
  id: string; date: string; content: string;
}

const ONBOARDING_KEY = 'yoou_onboarding';
const CV_KEY = 'yoou_cv';
const GAMIFICATION_KEY = 'yoou_gamification';
const JOURNAL_KEY = 'yoou_journal';

export function getOnboarding(): OnboardingAnswers | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(ONBOARDING_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as OnboardingAnswers;
  } catch {
    return null;
  }
}

export function setOnboarding(data: OnboardingAnswers): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(ONBOARDING_KEY, JSON.stringify(data));
  } catch {
    // silently fail
  }
}

export function getCV(): CVData | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(CV_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as CVData;
  } catch {
    return null;
  }
}

export function setCV(data: CVData): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(CV_KEY, JSON.stringify(data));
  } catch {
    // silently fail
  }
}

export function getGamification(): GamificationData {
  if (typeof window === 'undefined') {
    return { xp: 0, badges: [], quizzesCompleted: [], sectionsVisited: [] };
  }
  try {
    const raw = localStorage.getItem(GAMIFICATION_KEY);
    if (!raw) return { xp: 0, badges: [], quizzesCompleted: [], sectionsVisited: [] };
    return JSON.parse(raw) as GamificationData;
  } catch {
    return { xp: 0, badges: [], quizzesCompleted: [], sectionsVisited: [] };
  }
}

export function setGamification(data: GamificationData): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(GAMIFICATION_KEY, JSON.stringify(data));
  } catch {
    // silently fail
  }
}

export function getJournal(): JournalEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(JOURNAL_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as JournalEntry[];
  } catch {
    return [];
  }
}

export function setJournal(entries: JournalEntry[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(JOURNAL_KEY, JSON.stringify(entries));
  } catch {
    // silently fail
  }
}

export function clearAll(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(ONBOARDING_KEY);
    localStorage.removeItem(CV_KEY);
    localStorage.removeItem(GAMIFICATION_KEY);
    localStorage.removeItem(JOURNAL_KEY);
  } catch {
    // silently fail
  }
}

import { getGamification, setGamification } from './storage';

export const XP_REWARDS = {
  quizCompleted: 50,
  sectionVisited: 10,
  cvCompleted: 100,
  journalEntry: 20,
};

export const BADGES: Record<string, { id: string; label: string; description: string }> = {
  first_quiz: { id: 'first_quiz', label: 'Premier quiz', description: 'Tu as complété ton premier quiz' },
  profile_done: { id: 'profile_done', label: 'Profil complet', description: 'Onboarding complété' },
  cv_builder: { id: 'cv_builder', label: 'CV prêt', description: 'CV créé et sauvegardé' },
  explorer: { id: 'explorer', label: 'Explorateur', description: '5 sections visitées' },
};

export function addXP(amount: number): void {
  if (typeof window === 'undefined') return;
  const data = getGamification();
  data.xp += amount;
  setGamification(data);
}

export function unlockBadge(badgeId: string): void {
  if (typeof window === 'undefined') return;
  const data = getGamification();
  if (!data.badges.includes(badgeId)) {
    data.badges.push(badgeId);
    setGamification(data);
  }
}

export function markQuizCompleted(quizId: string): void {
  if (typeof window === 'undefined') return;
  const data = getGamification();
  if (!data.quizzesCompleted.includes(quizId)) {
    data.quizzesCompleted.push(quizId);
    data.xp += XP_REWARDS.quizCompleted;
    if (data.quizzesCompleted.length === 1) {
      if (!data.badges.includes('first_quiz')) {
        data.badges.push('first_quiz');
      }
    }
    setGamification(data);
  }
}

export function markSectionVisited(sectionId: string): void {
  if (typeof window === 'undefined') return;
  const data = getGamification();
  if (!data.sectionsVisited.includes(sectionId)) {
    data.sectionsVisited.push(sectionId);
    data.xp += XP_REWARDS.sectionVisited;
    if (data.sectionsVisited.length >= 5 && !data.badges.includes('explorer')) {
      data.badges.push('explorer');
    }
    setGamification(data);
  }
}

export function getLevelFromXP(xp: number): { level: number; label: string; nextLevelXP: number } {
  const levels = [
    { level: 1, label: 'Débutant', nextLevelXP: 100 },
    { level: 2, label: 'Curieux', nextLevelXP: 250 },
    { level: 3, label: 'Explorateur', nextLevelXP: 500 },
    { level: 4, label: 'Aventurier', nextLevelXP: 900 },
    { level: 5, label: 'Expert', nextLevelXP: 9999 },
  ];
  for (let i = levels.length - 1; i >= 0; i--) {
    const prev = i === 0 ? 0 : levels[i - 1].nextLevelXP;
    if (xp >= prev) {
      return levels[i];
    }
  }
  return levels[0];
}

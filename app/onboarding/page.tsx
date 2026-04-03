'use client';

import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Sparkles } from 'lucide-react';
import { setOnboarding, OnboardingAnswers } from '@/lib/storage';
import { markQuizCompleted, unlockBadge, addXP } from '@/lib/gamification';
import QuizStep from '@/components/ui/QuizStep';

const QUESTIONS = [
  { id: 'q1', question: 'Tu es plutôt...', options: ['Créatif', 'Analytique', 'Relationnel', 'Organisé'] },
  { id: 'q2', question: 'Ce qui compte le plus pour toi au travail ?', options: ['Liberté', 'Impact', 'Stabilité', 'Évolution'] },
  { id: 'q3', question: 'Tu apprends mieux...', options: ['En faisant', 'En lisant', 'En échangeant', 'En observant'] },
  { id: 'q4', question: 'Tu te vois plutôt dans...', options: ['Grande entreprise', 'Startup', 'Indépendant', 'Associatif'] },
  { id: 'q5', question: 'Ton rapport au travail en équipe ?', options: ["J'adore", 'Ça dépend', 'Je préfère seul'] },
  { id: 'q6', question: 'Ta plus grande force selon tes proches ?', options: ['Empathie', 'Créativité', 'Rigueur', 'Leadership'] },
  { id: 'q7', question: 'Ce que tu fais quand tu as du temps libre ?', options: ['Créer', 'Analyser', 'Socialiser', 'Organiser'] },
  { id: 'q8', question: 'Tu es motivé par...', options: ['Les défis', "L'utilité", 'La reconnaissance', 'La routine'] },
  { id: 'q9', question: "Ton niveau d'études actuel ?", options: ['Bac', 'Bac+1', 'Bac+2', 'Bac+3 et plus'] },
  { id: 'q10', question: 'Tu cherches plutôt...', options: ['Stage', 'Alternance', 'Emploi', 'Je ne sais pas encore'] },
] as const;

type QuestionId = typeof QUESTIONS[number]['id'];

export default function OnboardingPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Partial<Record<QuestionId, string>>>({});

  const current = QUESTIONS[currentIndex];

  function handleSelect(option: string) {
    const newAnswers = { ...answers, [current.id]: option };
    setAnswers(newAnswers);

    if (currentIndex < QUESTIONS.length - 1) {
      setTimeout(() => setCurrentIndex(currentIndex + 1), 150);
    } else {
      const finalAnswers = newAnswers as OnboardingAnswers;
      setOnboarding(finalAnswers);
      markQuizCompleted('onboarding');
      unlockBadge('profile_done');
      addXP(50);
      router.push('/dashboard');
    }
  }

  function handlePrev() {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-lg">
        <div className="flex items-center justify-center gap-2 mb-8">
          <Sparkles size={24} strokeWidth={1.5} className="text-yoou-rose" />
          <h1 className="text-xl font-bold text-nuit">Découvre ton profil</h1>
        </div>

        <AnimatePresence mode="wait">
          <QuizStep
            key={currentIndex}
            question={current.question}
            options={[...current.options]}
            selected={answers[current.id] ?? null}
            onSelect={handleSelect}
            step={currentIndex + 1}
            total={QUESTIONS.length}
          />
        </AnimatePresence>

        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full transition-all ${
              currentIndex === 0
                ? 'text-nuit/20 cursor-not-allowed'
                : 'text-nuit/60 hover:text-nuit hover:bg-nuit/5'
            }`}
          >
            Précédent
          </button>

          {answers[current.id] && currentIndex < QUESTIONS.length - 1 && (
            <button
              onClick={() => handleSelect(answers[current.id]!)}
              className="bg-gradient-to-r from-yoou-rose to-mandarine text-white font-bold rounded-full px-6 py-2 text-sm hover:shadow-md transition-all"
            >
              Suivant
            </button>
          )}

          {answers[current.id] && currentIndex === QUESTIONS.length - 1 && (
            <button
              onClick={() => handleSelect(answers[current.id]!)}
              className="bg-gradient-to-r from-yoou-rose to-mandarine text-white font-bold rounded-full px-6 py-2 text-sm hover:shadow-md transition-all"
            >
              Voir mon tableau de bord
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

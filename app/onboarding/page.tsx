'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { setOnboarding, OnboardingAnswers } from '@/lib/storage';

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
  const [direction, setDirection] = useState(1);

  const current = QUESTIONS[currentIndex];
  const progress = ((currentIndex) / QUESTIONS.length) * 100;

  function handleSelect(option: string) {
    const newAnswers = { ...answers, [current.id]: option };
    setAnswers(newAnswers);

    if (currentIndex < QUESTIONS.length - 1) {
      setDirection(1);
      setTimeout(() => setCurrentIndex(currentIndex + 1), 150);
    } else {
      const finalAnswers = newAnswers as OnboardingAnswers;
      setOnboarding(finalAnswers);
      router.push('/profil');
    }
  }

  function handlePrev() {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex(currentIndex - 1);
    }
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-lg">
        {/* Stepper */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-nuit/60">
              Question {currentIndex + 1} sur {QUESTIONS.length}
            </span>
            <span className="text-sm font-semibold text-coral">
              {Math.round(((currentIndex + 1) / QUESTIONS.length) * 100)}%
            </span>
          </div>
          <div className="h-2 bg-nuit/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-coral to-mandarine rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((currentIndex + 1) / QUESTIONS.length) * 100}%` }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />
          </div>
          {/* Dots */}
          <div className="flex gap-1.5 mt-3 justify-center">
            {QUESTIONS.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i < currentIndex
                    ? 'bg-coral w-4'
                    : i === currentIndex
                    ? 'bg-mandarine w-6'
                    : 'bg-nuit/20 w-1.5'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Question card */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: direction * 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -50 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="bg-white rounded-2xl shadow-sm p-6 md:p-8"
          >
            <h2 className="text-xl md:text-2xl font-bold text-nuit mb-6 text-center">
              {current.question}
            </h2>

            <div className="flex flex-col gap-3">
              {current.options.map((option) => {
                const isSelected = answers[current.id] === option;
                return (
                  <button
                    key={option}
                    onClick={() => handleSelect(option)}
                    className={`w-full text-left px-5 py-4 rounded-2xl border-2 font-semibold text-base transition-all duration-200 ${
                      isSelected
                        ? 'border-coral bg-coral/10 text-coral'
                        : 'border-nuit/10 bg-creme text-nuit hover:border-coral hover:bg-coral/5 hover:text-coral'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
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
            ← Précédent
          </button>

          {answers[current.id] && currentIndex < QUESTIONS.length - 1 && (
            <button
              onClick={() => handleSelect(answers[current.id]!)}
              className="bg-gradient-to-r from-coral to-mandarine text-white font-bold rounded-full px-6 py-2 text-sm hover:shadow-md transition-all"
            >
              Suivant →
            </button>
          )}

          {answers[current.id] && currentIndex === QUESTIONS.length - 1 && (
            <button
              onClick={() => handleSelect(answers[current.id]!)}
              className="bg-gradient-to-r from-coral to-mandarine text-white font-bold rounded-full px-6 py-2 text-sm hover:shadow-md transition-all"
            >
              Voir mon profil ✨
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

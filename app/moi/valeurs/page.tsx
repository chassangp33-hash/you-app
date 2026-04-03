'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, CheckCircle } from 'lucide-react';
import QuizStep from '@/components/ui/QuizStep';
import Badge from '@/components/ui/Badge';
import { markQuizCompleted } from '@/lib/gamification';

const QUESTIONS = [
  { id: 'q1', question: 'Qu\'est-ce qui te rend fier·e de ton travail ?', options: ['Créer quelque chose d\'unique', 'Résoudre un problème difficile', 'Aider une personne concrètement', 'Mener un projet à terme'] },
  { id: 'q2', question: 'Si tu pouvais changer une chose dans le monde du travail ?', options: ['Plus de liberté créative', 'Plus de transparence', 'Plus de solidarité', 'Plus d\'organisation'] },
  { id: 'q3', question: 'Ce qui te manque dans un travail sans intérêt ?', options: ['L\'expression de soi', 'La stimulation intellectuelle', 'Le lien humain', 'La structure claire'] },
  { id: 'q4', question: 'Tu travailles mieux quand...', options: ['On te laisse libre', 'Tu as des données claires', 'Tu collabores', 'Tu as un planning précis'] },
  { id: 'q5', question: 'Ce qui t\'énerve dans un manager ?', options: ['Le manque de vision', 'Le manque de logique', 'Le manque d\'empathie', 'Le manque de rigueur'] },
  { id: 'q6', question: 'Ton rapport à l\'argent dans le travail ?', options: ['Un outil de liberté', 'Une juste récompense', 'Moins important que l\'impact', 'Un indicateur de réussite'] },
  { id: 'q7', question: 'Ce qui t\'attire dans un projet ?', options: ['Son côté innovant', 'Sa complexité', 'Son impact social', 'Sa clarté des objectifs'] },
  { id: 'q8', question: 'Tu es le plus motivé·e par...', options: ['Créer et innover', 'Apprendre et maîtriser', 'Aider et connecter', 'Planifier et accomplir'] },
  { id: 'q9', question: 'Ce que tu défends en cas de conflit d\'équipe ?', options: ['La créativité de la solution', 'La logique du raisonnement', 'L\'harmonie du groupe', 'Le respect des engagements'] },
  { id: 'q10', question: 'Ton idéal de vie professionnelle ?', options: ['Créer ta propre marque', 'Être expert·e reconnu·e', 'Avoir un impact humain fort', 'Gérer des équipes efficacement'] },
];

const VALEURS_MAP: Record<number, string[]> = {
  0: ['Créativité', 'Liberté', 'Expression', 'Innovation'],
  1: ['Excellence', 'Intelligence', 'Rigueur', 'Apprentissage'],
  2: ['Solidarité', 'Empathie', 'Impact humain', 'Bienveillance'],
  3: ['Organisation', 'Fiabilité', 'Efficacité', 'Accomplissement'],
};

const COLORS: ('coral' | 'mandarine' | 'soleil' | 'yoou-rose' | 'nuit')[] = ['yoou-rose', 'coral', 'mandarine', 'soleil', 'nuit'];

type Answers = Partial<Record<string, number>>;

function computeValeurs(answers: Answers): string[] {
  const scores: Record<string, number> = {};
  Object.values(answers).forEach((val) => {
    if (val !== undefined) {
      const valeurs = VALEURS_MAP[val] || [];
      valeurs.forEach((v) => { scores[v] = (scores[v] || 0) + 1; });
    }
  });
  return Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([v]) => v);
}

export default function ValeursPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [result, setResult] = useState<string[] | null>(null);

  const current = QUESTIONS[currentIndex];

  function handleSelect(option: string) {
    const idx = QUESTIONS[currentIndex].options.indexOf(option);
    const newAnswers = { ...answers, [current.id]: idx };
    setAnswers(newAnswers);
    if (currentIndex < QUESTIONS.length - 1) {
      setTimeout(() => setCurrentIndex(currentIndex + 1), 150);
    } else {
      markQuizCompleted('valeurs');
      setResult(computeValeurs(newAnswers));
    }
  }

  if (result) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Heart size={48} strokeWidth={1.5} className="text-yoou-rose" />
          </div>
          <h1 className="text-3xl font-extrabold text-nuit mb-2">Tes 5 valeurs clés</h1>
          <p className="text-nuit/60 font-medium">Ce sont elles qui guident tes choix et tes priorités</p>
        </motion.div>

        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <div className="flex flex-wrap gap-3 justify-center">
            {result.map((valeur, i) => (
              <motion.div
                key={valeur}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <Badge label={valeur} color={COLORS[i % COLORS.length]} icon={<CheckCircle size={14} strokeWidth={1.5} />} />
              </motion.div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="font-bold text-nuit mb-4">Qu&apos;est-ce que ça signifie ?</h2>
          <ul className="flex flex-col gap-3">
            {result.map((valeur) => (
              <li key={valeur} className="flex items-start gap-3">
                <Heart size={16} strokeWidth={1.5} className="text-yoou-rose mt-0.5 shrink-0" />
                <span className="text-nuit/80 font-medium">
                  <span className="font-bold text-nuit">{valeur}</span> est au cœur de qui tu es
                </span>
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={() => { setResult(null); setCurrentIndex(0); setAnswers({}); }}
          className="mt-6 w-full text-center text-sm text-nuit/50 hover:text-nuit font-semibold transition-colors"
        >
          Recommencer le quiz
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Heart size={28} strokeWidth={1.5} className="text-yoou-rose" />
        <h1 className="text-2xl font-bold text-nuit">Mes valeurs</h1>
      </div>
      <AnimatePresence mode="wait">
        <QuizStep
          key={currentIndex}
          question={current.question}
          options={[...current.options]}
          selected={answers[current.id] !== undefined ? current.options[answers[current.id]!] : null}
          onSelect={handleSelect}
          step={currentIndex + 1}
          total={QUESTIONS.length}
        />
      </AnimatePresence>
      <div className="mt-4">
        <button
          onClick={() => currentIndex > 0 && setCurrentIndex(currentIndex - 1)}
          disabled={currentIndex === 0}
          className="text-sm font-semibold px-4 py-2 rounded-full text-nuit/50 hover:text-nuit hover:bg-nuit/5 disabled:opacity-30 transition-all"
        >
          Précédent
        </button>
      </div>
    </div>
  );
}

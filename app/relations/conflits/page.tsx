'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Shield, CheckCircle } from 'lucide-react';
import QuizStep from '@/components/ui/QuizStep';
import Badge from '@/components/ui/Badge';
import { markQuizCompleted } from '@/lib/gamification';

const QUESTIONS = [
  { id: 'q1', question: 'Quand une tension éclate au travail, tu...', options: ['Cherches à en parler directement', 'Prends du recul et attends que ça se calme', 'Proposes une solution qui satisfait tout le monde'] },
  { id: 'q2', question: 'Face à un désaccord profond, tu...', options: ['Défends ta position fermement', 'Laisses tomber plutôt que de créer des frictions', 'Cherches ce que vous avez en commun'] },
  { id: 'q3', question: 'Ton réflexe dans un conflit d\'équipe ?', options: ['Exprimer clairement ton point de vue', 'Ne pas te mêler si ce n\'est pas ton problème', 'Proposer de se parler tous ensemble'] },
  { id: 'q4', question: 'Quand on te dit quelque chose d\'injuste, tu...', options: ['Réponds immédiatement et sans détour', 'Tu encaisses sans rien dire sur le moment', 'Demandes à en reparler dans un moment calme'] },
  { id: 'q5', question: 'Pour toi, résoudre un conflit c\'est...', options: ['Établir les faits et trouver qui a tort/raison', 'Passer à autre chose le plus vite possible', 'Que tout le monde en ressorte grandi'] },
  { id: 'q6', question: 'Après un conflit résolu, tu...', options: ['Tu passes à autre chose directement', 'Tu rumines encore un peu', 'Tu en parles avec la personne pour avancer'] },
];

const STYLES = [
  {
    id: 'assertif',
    label: 'Collaboratif & Assertif',
    description: 'Tu abordas les conflits directement et tu cherches des solutions gagnant-gagnant. Tu es à l\'aise avec la confrontation constructive.',
    conseils: ['Attention à ne pas imposer ta vision — laisse les autres s\'exprimer', 'Ta franchise est un atout quand elle est tempérée par l\'écoute', 'Utilise des formulations en "je" pour éviter les malentendus'],
    color: 'coral' as const,
  },
  {
    id: 'evitant',
    label: 'Évitant',
    description: 'Tu préfères l\'harmonie à la confrontation. Tu peux laisser des tensions non résolues pour éviter les frictions.',
    conseils: ['Certains conflits ne se résolvent pas seuls — ose initier la conversation', 'Exprimer tes besoins n\'est pas de l\'égoïsme', 'Commence par de petits désaccords pour t\'entraîner'],
    color: 'mandarine' as const,
  },
  {
    id: 'collaboratif',
    label: 'Collaboratif',
    description: 'Tu crois profondément que les conflits peuvent renforcer les relations s\'ils sont bien gérés. Tu cherches la compréhension mutuelle.',
    conseils: ['Continue à créer des espaces de dialogue — c\'est ta grande force', 'Sois patient·e avec les profils plus directs ou évitants', 'Tu peux parfois trancher même sans consensus total'],
    color: 'nuit' as const,
  },
];

function computeStyle(answers: Partial<Record<string, number>>): typeof STYLES[number] {
  const scores = { assertif: 0, evitant: 0, collaboratif: 0 };
  const mapping: Record<number, keyof typeof scores> = { 0: 'assertif', 1: 'evitant', 2: 'collaboratif' };
  Object.values(answers).forEach((val) => {
    if (val !== undefined) scores[mapping[val] || 'assertif']++;
  });
  const best = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  return STYLES.find((s) => s.id === best) || STYLES[0];
}

export default function ConflitsPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Partial<Record<string, number>>>({});
  const [result, setResult] = useState<typeof STYLES[number] | null>(null);

  const current = QUESTIONS[currentIndex];

  function handleSelect(option: string) {
    const idx = QUESTIONS[currentIndex].options.indexOf(option);
    const newAnswers = { ...answers, [current.id]: idx };
    setAnswers(newAnswers);
    if (currentIndex < QUESTIONS.length - 1) {
      setTimeout(() => setCurrentIndex(currentIndex + 1), 150);
    } else {
      markQuizCompleted('conflits');
      setResult(computeStyle(newAnswers));
    }
  }

  if (result) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <Shield size={48} strokeWidth={1.5} className="text-coral mx-auto mb-4" />
          <h1 className="text-3xl font-extrabold text-nuit mb-2">{result.label}</h1>
          <p className="text-nuit/60 font-medium max-w-lg mx-auto">{result.description}</p>
        </motion.div>
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-4">
          <h2 className="font-bold text-nuit mb-4">Conseils personnalisés</h2>
          <ul className="flex flex-col gap-3">
            {result.conseils.map((c) => (
              <li key={c} className="flex items-start gap-3">
                <CheckCircle size={18} strokeWidth={1.5} className="text-coral mt-0.5 shrink-0" />
                <span className="text-nuit/80 font-medium">{c}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex justify-center">
          <Badge label={result.label} color={result.color} />
        </div>
        <button onClick={() => { setResult(null); setCurrentIndex(0); setAnswers({}); }} className="mt-6 w-full text-center text-sm text-nuit/50 hover:text-nuit font-semibold">Recommencer</button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Shield size={28} strokeWidth={1.5} className="text-coral" />
        <h1 className="text-2xl font-bold text-nuit">Gestion des conflits</h1>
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
        <button onClick={() => currentIndex > 0 && setCurrentIndex(currentIndex - 1)} disabled={currentIndex === 0} className="text-sm font-semibold px-4 py-2 rounded-full text-nuit/50 hover:text-nuit hover:bg-nuit/5 disabled:opacity-30 transition-all">Précédent</button>
      </div>
    </div>
  );
}

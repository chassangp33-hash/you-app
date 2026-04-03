'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Brain, CheckCircle } from 'lucide-react';
import QuizStep from '@/components/ui/QuizStep';
import Badge from '@/components/ui/Badge';
import { markQuizCompleted } from '@/lib/gamification';

const QUESTIONS = [
  { id: 'q1', question: 'En soirée, tu préfères...', options: ['Être au centre de l\'attention', 'Observer et écouter', 'Animer des discussions de groupe', 'Rester en petit comité'] },
  { id: 'q2', question: 'Face à un problème, tu...', options: ['Cherches une solution logique', 'Fais confiance à ton intuition', 'En parles autour de toi', 'Listes les étapes à suivre'] },
  { id: 'q3', question: 'Tu te sens le plus à l\'aise quand...', options: ['Tu crées quelque chose de nouveau', 'Tu résous un problème complexe', 'Tu aides quelqu\'un', 'Tu gères un projet de A à Z'] },
  { id: 'q4', question: 'Ton rapport au planning ?', options: ['J\'improvise, c\'est plus fun', 'Je planifie tout à l\'avance', 'Ça dépend du contexte', 'Je préfère les routines claires'] },
  { id: 'q5', question: 'Ce qui t\'attire le plus dans un métier ?', options: ['La créativité et l\'expression', 'L\'analyse et la précision', 'Le contact humain', 'L\'organisation et la gestion'] },
  { id: 'q6', question: 'Quand tu prends une décision importante, tu...', options: ['Suis ton cœur', 'Analyses les données', 'Demandes l\'avis de proches', 'Fais une liste de pros/cons'] },
  { id: 'q7', question: 'Tu préfères travailler...', options: ['Seul·e sur un projet créatif', 'Seul·e sur un projet technique', 'En équipe avec de l\'entraide', 'En équipe structurée'] },
  { id: 'q8', question: 'Ce que tu lis ou consommes en dehors du travail ?', options: ['Art, design, fiction', 'Science, tech, philo', 'Développement perso, psycho', 'Business, organisation, productivité'] },
  { id: 'q9', question: 'Face à un changement inattendu, tu...', options: ['Es excité·e par les nouvelles possibilités', 'Analyses les impacts', 'Cherches le soutien de ton entourage', 'Établis un nouveau plan rapidement'] },
  { id: 'q10', question: 'Ce qui t\'épuise le plus ?', options: ['La routine et la répétition', 'L\'incertitude et le flou', 'L\'isolement prolongé', 'Le désordre et l\'improvisation'] },
  { id: 'q11', question: 'Ton rapport à l\'erreur ?', options: ['C\'est une source d\'inspiration', 'Je l\'analyse pour ne pas la répéter', 'J\'en parle pour en tirer des leçons', 'Je réajuste mon plan'] },
  { id: 'q12', question: 'Ce que les autres apprécient chez toi ?', options: ['Ton originalité', 'Ta rigueur', 'Ta bienveillance', 'Ta fiabilité'] },
];

type AnswerId = 'q1' | 'q2' | 'q3' | 'q4' | 'q5' | 'q6' | 'q7' | 'q8' | 'q9' | 'q10' | 'q11' | 'q12';
type Answers = Partial<Record<AnswerId, number>>;

const ARCHETYPES = [
  {
    id: 'createur',
    label: 'Le Créateur',
    description: 'Tu penses par images, par idées, par émotions. Tu as besoin de t\'exprimer et de créer. Tu apportes une touche unique à tout ce que tu fais.',
    pointsForts: ['Pensée originale et hors du commun', 'Capacité à imaginer ce qui n\'existe pas encore', 'Sensibilité et intuition développées'],
    color: 'yoou-rose' as const,
  },
  {
    id: 'analytique',
    label: "L'Analytique",
    description: 'Tu es logique, précis·e et orienté·e résultats. Tu adores comprendre les mécanismes en profondeur et tu prends des décisions éclairées.',
    pointsForts: ['Résolution de problèmes complexes', 'Rigueur et précision dans le travail', 'Capacité à analyser avant d\'agir'],
    color: 'coral' as const,
  },
  {
    id: 'connecteur',
    label: 'Le Connecteur',
    description: 'Tu es orienté·e vers les autres, empathique et fédérateur·trice. Tu crées des liens solides et tu fais avancer les collectifs.',
    pointsForts: ['Intelligence émotionnelle et relationnelle', 'Écoute active et empathie', 'Capacité à créer de la cohésion'],
    color: 'mandarine' as const,
  },
  {
    id: 'organisateur',
    label: "L'Organisateur",
    description: 'Tu es le moteur qui structure tout. Tu planifies, tu priorises, tu exécutes. On peut compter sur toi pour tenir les délais et les engagements.',
    pointsForts: ['Gestion de projet et de priorités', 'Fiabilité et constance', 'Capacité à transformer les idées en actions'],
    color: 'nuit' as const,
  },
];

function computeArchetype(answers: Answers): typeof ARCHETYPES[number] {
  const scores = { createur: 0, analytique: 0, connecteur: 0, organisateur: 0 };
  const mapping: Record<number, keyof typeof scores> = { 0: 'createur', 1: 'analytique', 2: 'connecteur', 3: 'organisateur' };
  Object.values(answers).forEach((val) => {
    if (val !== undefined) {
      const key = mapping[val];
      if (key) scores[key]++;
    }
  });
  const best = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  return ARCHETYPES.find((a) => a.id === best) || ARCHETYPES[0];
}

export default function PersonnalitePage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [result, setResult] = useState<typeof ARCHETYPES[number] | null>(null);

  const current = QUESTIONS[currentIndex];

  function handleSelect(option: string) {
    const idx = QUESTIONS[currentIndex].options.indexOf(option);
    const newAnswers = { ...answers, [current.id]: idx } as Answers;
    setAnswers(newAnswers);

    if (currentIndex < QUESTIONS.length - 1) {
      setTimeout(() => setCurrentIndex(currentIndex + 1), 150);
    } else {
      markQuizCompleted('personnalite');
      setResult(computeArchetype(newAnswers));
    }
  }

  if (result) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <CheckCircle size={48} strokeWidth={1.5} className="text-yoou-rose" />
          </div>
          <h1 className="text-3xl font-extrabold text-nuit mb-2">Tu es {result.label}</h1>
          <p className="text-nuit/60 font-medium max-w-lg mx-auto">{result.description}</p>
        </motion.div>

        <div className="bg-white rounded-2xl shadow-sm p-6 mb-4">
          <h2 className="font-bold text-nuit mb-4">Tes 3 points forts</h2>
          <ul className="flex flex-col gap-3">
            {result.pointsForts.map((pf) => (
              <li key={pf} className="flex items-start gap-3">
                <CheckCircle size={18} strokeWidth={1.5} className="text-yoou-rose mt-0.5 shrink-0" />
                <span className="text-nuit/80 font-medium">{pf}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-center">
          <Badge label={result.label} color={result.color} />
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
        <Brain size={28} strokeWidth={1.5} className="text-yoou-rose" />
        <h1 className="text-2xl font-bold text-nuit">Ma personnalité</h1>
      </div>
      <AnimatePresence mode="wait">
        <QuizStep
          key={currentIndex}
          question={current.question}
          options={[...current.options]}
          selected={answers[current.id as AnswerId] !== undefined ? current.options[answers[current.id as AnswerId]!] : null}
          onSelect={handleSelect}
          step={currentIndex + 1}
          total={QUESTIONS.length}
        />
      </AnimatePresence>
      <div className="mt-4 flex justify-start">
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

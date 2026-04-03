'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Target, CheckCircle, ChevronRight } from 'lucide-react';
import QuizStep from '@/components/ui/QuizStep';
import Badge from '@/components/ui/Badge';
import Link from 'next/link';
import { markQuizCompleted } from '@/lib/gamification';

const QUESTIONS = [
  { id: 'q1', question: 'Qu\'est-ce qui t\'attire le plus ?', options: ['Créer des choses visuelles ou artistiques', 'Analyser des données et résoudre des problèmes', 'Aider ou accompagner des personnes', 'Gérer, organiser, piloter'] },
  { id: 'q2', question: 'Dans quelle ambiance tu t\'épanouis le mieux ?', options: ['Agence créative ou studio', 'Entreprise tech ou laboratoire', 'Hôpital, école, ONG', 'Cabinet, collectivité, grande structure'] },
  { id: 'q3', question: 'Quel type de tâches te donne de l\'énergie ?', options: ['Concevoir, dessiner, écrire, filmer', 'Coder, analyser, modéliser', 'Écouter, conseiller, former', 'Planifier, coordonner, budgéter'] },
  { id: 'q4', question: 'Ton rapport aux outils numériques ?', options: ['Création : Figma, Canva, Premiere', 'Dev/Data : Python, Excel, SQL', 'Communication : Zoom, Google Meet', 'Gestion : Notion, Asana, Excel'] },
  { id: 'q5', question: 'Ce qui te pose problème dans le monde professionnel ?', options: ['L\'uniformité et le manque de créativité', 'Le flou et l\'absence de données fiables', 'L\'indifférence aux gens', 'Le désordre et le manque d\'organisation'] },
  { id: 'q6', question: 'Ton meilleur projet de lycée ou d\'études ?', options: ['Un projet créatif (exposé, journal, vidéo)', 'Un projet scientifique ou technologique', 'Un projet solidaire ou humanitaire', 'Un projet de gestion ou d\'entreprise'] },
  { id: 'q7', question: 'Si tu devais choisir une mission ?', options: ['Créer une campagne publicitaire originale', 'Optimiser un algorithme ou une base de données', 'Accompagner des jeunes en difficulté', 'Restructurer l\'organisation d\'une entreprise'] },
  { id: 'q8', question: 'Quel secteur t\'inspire le plus ?', options: ['Culture, médias, design, mode', 'Technologie, recherche, ingénierie', 'Éducation, santé, social, environnement', 'Finance, RH, logistique, commerce'] },
  { id: 'q9', question: 'Tu préfères un travail qui...', options: ['Change et évolue constamment', 'Requiert expertise et précision', 'A un impact humain direct', 'A des résultats mesurables et concrets'] },
  { id: 'q10', question: 'Ce que tes proches diraient de tes talents ?', options: ['Tu as un sens esthétique développé', 'Tu es très logique et précis·e', 'Tu es à l\'écoute et bienveillant·e', 'Tu es organisé·e et fiable'] },
  { id: 'q11', question: 'En dehors du travail, tu passes du temps à...', options: ['Créer : photo, musique, écriture, dessin', 'Apprendre : podcasts tech, tutos, livres', 'Donner : bénévolat, aide aux proches', 'Gérer : budget, agenda, projets perso'] },
  { id: 'q12', question: 'Ton rapport à l\'argent dans le choix de carrière ?', options: ['Je préfère un métier passion même moins payé', 'Je veux un secteur porteur et bien rémunéré', 'L\'impact social prime sur le salaire', 'Je veux de la stabilité et une bonne rémunération'] },
  { id: 'q13', question: 'L\'environnement de travail idéal ?', options: ['Espace créatif et stimulant visuellement', 'Bureau calme avec de bons outils numériques', 'Terrain ou contact direct avec les gens', 'Bureau structuré avec processus clairs'] },
  { id: 'q14', question: 'Ce que tu lirais dans un magazine ?', options: ['Tendances créa, mode, culture', 'Tech, sciences, IA, startups', 'Société, environnement, éducation', 'Business, management, finance'] },
  { id: 'q15', question: 'La compétence que tu voudrais maîtriser ?', options: ['La direction artistique', 'La data analyse ou le développement', 'La psychologie ou l\'accompagnement', 'La gestion de projet ou le marketing'] },
  { id: 'q16', question: 'Face à un problème en équipe, ton rôle naturel ?', options: ['Proposer des idées nouvelles', 'Analyser la situation avec des données', 'Maintenir la cohésion et l\'écoute', 'Structurer le plan d\'action'] },
  { id: 'q17', question: 'Quelle matière scolaire tu as préféré ?', options: ['Arts plastiques, lettres, langues', 'Maths, physique, informatique', 'SVT, SES, histoire, philo', 'Éco-gestion, commerce, droit'] },
  { id: 'q18', question: 'Ton rapport à la hiérarchie ?', options: ['Je préfère l\'autonomie créative', 'Je veux évoluer vers l\'expertise', 'Je veux un manager bienveillant', 'Je veux un cadre clair et évoluer'] },
  { id: 'q19', question: 'Si tu pouvais interviewer une personnalité, tu choisirais...', options: ['Un·e artiste ou créateur·trice', 'Un·e ingénieur·e ou chercheur·se', 'Un·e activiste ou éducateur·trice', 'Un·e entrepreneur·e ou dirigeant·e'] },
  { id: 'q20', question: 'Dans 10 ans, tu te vois...', options: ['Avoir créé quelque chose qui te ressemble', 'Être expert·e reconnu·e dans ton domaine', 'Avoir eu un impact sur des vies', 'Avoir bâti quelque chose de solide et durable'] },
];

const FAMILLES = [
  {
    id: 'creatif',
    label: 'Métiers du Numérique & Créatif',
    description: 'Design, UX/UI, communication, marketing digital, journalisme, production audiovisuelle — des métiers où tu crées et tu exprimes.',
    metiers: ['Designer graphique', 'Chef de projet digital', 'Community manager', 'Directeur·trice artistique', 'Journaliste multimédia', 'UX designer', 'Motion designer'],
    formation: ['BTS Communication', 'Bachelor Design', 'BUT MMI', 'Licence Arts / Lettres', 'École de communication'],
    color: 'yoou-rose' as const,
  },
  {
    id: 'tech',
    label: 'Métiers du Numérique & Tech',
    description: 'Développement, data, cybersécurité, IA, systèmes — des métiers à fort potentiel où tu résous des problèmes complexes.',
    metiers: ['Développeur·se web/mobile', 'Data analyste', 'Ingénieur·e IA', 'Product manager', 'Cybersécurité', 'DevOps', 'Data scientist'],
    formation: ['BUT Informatique', 'Licence Informatique', 'École d\'ingénieurs', 'Bac+2 Dev', 'Formations certifiantes'],
    color: 'coral' as const,
  },
  {
    id: 'social',
    label: 'Métiers du Social & de l\'Humain',
    description: 'Éducation, santé, social, environnement, psychologie — des métiers où tu accompagnes, tu formes, tu soignes.',
    metiers: ['Éducateur·trice spécialisé·e', 'Assistant·e social·e', 'Infirmier·e', 'Psychologue', 'Formateur·trice', 'Animateur·trice', 'Chargé·e de mission RSE'],
    formation: ['BTS SP3S', 'Licence STAPS', 'DEUST', 'Licence Psychologie', 'BPJEPS', 'IUT Carrières sociales'],
    color: 'mandarine' as const,
  },
  {
    id: 'gestion',
    label: 'Métiers du Commerce & de la Gestion',
    description: 'RH, finance, logistique, commerce, management — des métiers où tu organises, tu pilotes, tu développes.',
    metiers: ['Chargé·e RH', 'Contrôleur·se de gestion', 'Commercial·e', 'Responsable logistique', 'Chef·fe de projet', 'Consultant·e', 'Manager'],
    formation: ['BTS Gestion / Commerce', 'BUT GEA / TC', 'Licence Pro Management', 'École de commerce', 'IAE'],
    color: 'nuit' as const,
  },
];

function computeFamilles(answers: Partial<Record<string, number>>): [typeof FAMILLES[number], typeof FAMILLES[number], typeof FAMILLES[number]] {
  const scores = { creatif: 0, tech: 0, social: 0, gestion: 0 };
  const keys: (keyof typeof scores)[] = ['creatif', 'tech', 'social', 'gestion'];
  Object.values(answers).forEach((val) => {
    if (val !== undefined && val >= 0 && val < 4) scores[keys[val]]++;
  });
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  return [
    FAMILLES.find((f) => f.id === sorted[0][0])!,
    FAMILLES.find((f) => f.id === sorted[1][0])!,
    FAMILLES.find((f) => f.id === sorted[2][0])!,
  ];
}

export default function QuizMetiersPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Partial<Record<string, number>>>({});
  const [result, setResult] = useState<[typeof FAMILLES[number], typeof FAMILLES[number], typeof FAMILLES[number]] | null>(null);

  const current = QUESTIONS[currentIndex];

  function handleSelect(option: string) {
    const idx = QUESTIONS[currentIndex].options.indexOf(option);
    const newAnswers = { ...answers, [current.id]: idx };
    setAnswers(newAnswers);
    if (currentIndex < QUESTIONS.length - 1) {
      setTimeout(() => setCurrentIndex(currentIndex + 1), 150);
    } else {
      markQuizCompleted('quiz-metiers');
      setResult(computeFamilles(newAnswers));
    }
  }

  if (result) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <Target size={48} strokeWidth={1.5} className="text-coral mx-auto mb-4" />
          <h1 className="text-3xl font-extrabold text-nuit mb-2">Tes 3 familles de métiers</h1>
          <p className="text-nuit/60 font-medium">Basé sur ton profil et tes préférences</p>
        </motion.div>
        <div className="flex flex-col gap-5 mb-6">
          {result.map((famille, i) => (
            <motion.div
              key={famille.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl shadow-sm p-6"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-7 h-7 rounded-full bg-coral/10 flex items-center justify-center text-coral font-bold text-sm">#{i + 1}</span>
                <Badge label={famille.label} color={famille.color} />
              </div>
              <p className="text-nuit/70 font-medium mb-4 text-sm">{famille.description}</p>
              <div className="mb-3">
                <p className="text-xs font-bold text-nuit/40 uppercase tracking-wide mb-2">Métiers types</p>
                <div className="flex flex-wrap gap-1.5">
                  {famille.metiers.map((m) => (
                    <span key={m} className="bg-creme text-nuit/70 text-xs font-medium px-2.5 py-1 rounded-full">{m}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-bold text-nuit/40 uppercase tracking-wide mb-2">Formations</p>
                <div className="flex flex-wrap gap-1.5">
                  {famille.formation.map((f) => (
                    <span key={f} className="bg-coral/5 text-coral text-xs font-medium px-2.5 py-1 rounded-full">{f}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <Link href="/avenir/cv" className="flex items-center justify-center gap-2 bg-gradient-to-r from-yoou-rose to-mandarine text-white font-bold rounded-full px-8 py-4 hover:shadow-md transition-all">
          Créer mon CV maintenant
          <ChevronRight size={18} strokeWidth={1.5} />
        </Link>
        <button onClick={() => { setResult(null); setCurrentIndex(0); setAnswers({}); }} className="mt-4 w-full text-center text-sm text-nuit/50 hover:text-nuit font-semibold">Recommencer le quiz</button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Target size={28} strokeWidth={1.5} className="text-coral" />
        <h1 className="text-2xl font-bold text-nuit">Quiz métiers</h1>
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

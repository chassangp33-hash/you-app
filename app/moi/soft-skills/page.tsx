'use client';

import { useEffect, useState } from 'react';
import { Star, Copy, CheckCircle } from 'lucide-react';
import { getOnboarding } from '@/lib/storage';
import { generateProfile } from '@/lib/profile';
import Badge from '@/components/ui/Badge';

const SKILL_DETAILS: Record<string, { cvFormulation: string; entretienFormulation: string }> = {
  'Empathie': {
    cvFormulation: 'Capacité d\'écoute active et d\'adaptation aux besoins de l\'interlocuteur',
    entretienFormulation: 'Je suis quelqu\'un de très à l\'écoute. J\'ai naturellement tendance à comprendre les besoins des autres avant d\'agir.',
  },
  'Créativité': {
    cvFormulation: 'Aptitude à proposer des solutions innovantes et des approches originales',
    entretienFormulation: 'J\'apporte toujours une perspective créative. J\'aime penser hors des sentiers battus pour trouver des solutions qui sortent du lot.',
  },
  'Rigueur': {
    cvFormulation: 'Souci du détail et capacité à produire un travail précis et fiable',
    entretienFormulation: 'Je suis très rigoureux·se dans mon travail. Je vérifie, je structure, et je m\'assure que rien ne passe à travers les mailles.',
  },
  'Leadership': {
    cvFormulation: 'Capacité à fédérer une équipe autour d\'objectifs communs et à impulser une dynamique',
    entretienFormulation: 'J\'aime prendre des initiatives et embarquer les autres dans une vision. Je sais écouter et motiver ceux qui m\'entourent.',
  },
  'Pensée créative': {
    cvFormulation: 'Aptitude à générer des idées originales et des solutions créatives',
    entretienFormulation: 'Ma force, c\'est de trouver des angles inattendus. Je ne me contente pas des réponses évidentes.',
  },
  'Esprit analytique': {
    cvFormulation: 'Capacité d\'analyse logique et de résolution de problèmes complexes',
    entretienFormulation: 'Face à un problème, je décompose, j\'analyse et je prends des décisions basées sur des données concrètes.',
  },
  'Communication': {
    cvFormulation: 'Aisance relationnelle et capacité à s\'exprimer clairement à l\'oral et à l\'écrit',
    entretienFormulation: 'Je communique facilement, que ce soit à l\'écrit ou à l\'oral. Je sais adapter mon discours à mon interlocuteur.',
  },
  'Organisation': {
    cvFormulation: 'Maîtrise de la gestion du temps, des priorités et de la planification de projets',
    entretienFormulation: 'Je suis quelqu\'un de très organisé·e. Je planifie, j\'anticipe et je m\'assure que les projets avancent dans les délais.',
  },
  "Apprentissage par l'action": {
    cvFormulation: 'Capacité d\'apprentissage rapide par la pratique et l\'expérimentation',
    entretienFormulation: 'J\'apprends en faisant. Je n\'hésite pas à me lancer et à ajuster en cours de route.',
  },
  "Capacité d'auto-formation": {
    cvFormulation: 'Autonomie dans l\'apprentissage et curiosité intellectuelle autodidacte',
    entretienFormulation: 'Je suis quelqu\'un qui se forme de lui-même. Quand quelque chose m\'intéresse, je trouve les ressources pour maîtriser le sujet.',
  },
  'Écoute active': {
    cvFormulation: 'Attention soutenue portée aux besoins et feedbacks des interlocuteurs',
    entretienFormulation: 'J\'écoute vraiment. Je prends le temps de comprendre avant de répondre, ce qui me permet de mieux cerner les attentes.',
  },
  'Observation fine': {
    cvFormulation: 'Sens de l\'observation et capacité à identifier des signaux faibles',
    entretienFormulation: 'Je suis un·e fin·e observateur·trice. Je perçois des détails que les autres n\'ont pas encore vus.',
  },
  'Expression créative': {
    cvFormulation: 'Aptitude à traduire des idées en contenus ou productions créatives',
    entretienFormulation: 'Je transforme mes idées en créations concrètes. C\'est ma façon de communiquer et d\'apporter de la valeur.',
  },
  'Curiosité intellectuelle': {
    cvFormulation: 'Soif d\'apprendre et capacité à approfondir des sujets complexes',
    entretienFormulation: 'Je suis naturellement curieux·se. J\'aime comprendre les sujets en profondeur, pas seulement en surface.',
  },
  'Intelligence sociale': {
    cvFormulation: 'Aisance relationnelle et capacité à créer et maintenir des liens professionnels de qualité',
    entretienFormulation: 'Je crée facilement du lien avec les gens. Je m\'adapte aux personnalités et je sais comment mettre les gens à l\'aise.',
  },
  'Sens de la planification': {
    cvFormulation: 'Aptitude à structurer des projets, définir des étapes et assurer le suivi',
    entretienFormulation: 'Je planifie naturellement. Dès qu\'un projet démarre, j\'établis une roadmap et je m\'assure qu\'on reste sur les rails.',
  },
};

const DEFAULT_SKILLS = ['Empathie', 'Communication', 'Curiosité intellectuelle', 'Organisation', 'Écoute active'];

export default function SoftSkillsPage() {
  const [skills, setSkills] = useState<string[]>(DEFAULT_SKILLS);
  const [copiedSkill, setCopiedSkill] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const answers = getOnboarding();
    if (answers) {
      const profile = generateProfile(answers);
      setSkills(profile.softSkills.slice(0, 5));
    }
    setMounted(true);
  }, []);

  function copyToClipboard(text: string, skillId: string) {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedSkill(skillId);
      setTimeout(() => setCopiedSkill(null), 2000);
    });
  }

  if (!mounted) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-2">
        <Star size={28} strokeWidth={1.5} className="text-yoou-rose" />
        <h1 className="text-2xl font-bold text-nuit">Mes soft skills</h1>
      </div>
      <p className="text-nuit/50 mb-8 ml-11">Formulations prêtes à copier pour ton CV et tes entretiens</p>

      <div className="flex flex-col gap-5">
        {skills.map((skill, i) => {
          const details = SKILL_DETAILS[skill] || {
            cvFormulation: `Compétence clé : ${skill}`,
            entretienFormulation: `${skill} est l'une de mes forces principales.`,
          };
          return (
            <div key={skill} className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <Badge label={skill} color={['yoou-rose', 'coral', 'mandarine', 'soleil', 'nuit'][i % 5] as 'yoou-rose'} />
              </div>

              <div className="mb-4">
                <p className="text-xs font-bold text-nuit/40 uppercase tracking-wide mb-2">Pour ton CV</p>
                <div className="bg-creme rounded-xl p-3 flex items-start justify-between gap-3">
                  <p className="text-sm text-nuit font-medium flex-1">{details.cvFormulation}</p>
                  <button
                    onClick={() => copyToClipboard(details.cvFormulation, `cv-${skill}`)}
                    className="shrink-0 text-nuit/30 hover:text-coral transition-colors"
                  >
                    {copiedSkill === `cv-${skill}` ? <CheckCircle size={16} strokeWidth={1.5} className="text-coral" /> : <Copy size={16} strokeWidth={1.5} />}
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-nuit/40 uppercase tracking-wide mb-2">En entretien</p>
                <div className="bg-creme rounded-xl p-3 flex items-start justify-between gap-3">
                  <p className="text-sm text-nuit font-medium flex-1 italic">&ldquo;{details.entretienFormulation}&rdquo;</p>
                  <button
                    onClick={() => copyToClipboard(details.entretienFormulation, `entretien-${skill}`)}
                    className="shrink-0 text-nuit/30 hover:text-coral transition-colors"
                  >
                    {copiedSkill === `entretien-${skill}` ? <CheckCircle size={16} strokeWidth={1.5} className="text-coral" /> : <Copy size={16} strokeWidth={1.5} />}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

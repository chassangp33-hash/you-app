'use client';

import { useEffect, useState } from 'react';
import { PenLine, Copy, CheckCircle } from 'lucide-react';
import { getOnboarding, getCV } from '@/lib/storage';
import { generateProfile } from '@/lib/profile';

type TemplateType = 'stage' | 'alternance' | 'emploi';

function buildTemplate(type: TemplateType, prenom: string, poste: string, archetype: string, valeur: string, softSkill: string): string {
  const greetings: Record<TemplateType, string> = {
    stage: 'Madame, Monsieur,',
    alternance: 'Madame, Monsieur,',
    emploi: 'Madame, Monsieur,',
  };

  const intros: Record<TemplateType, string> = {
    stage: `Je me permets de vous contacter afin de solliciter un stage au sein de votre structure. ${prenom ? `Prénommé·e ${prenom}, je` : 'Je'} suis actuellement en formation et je cherche à mettre en pratique mes compétences dans un environnement professionnel stimulant.`,
    alternance: `Je vous contacte pour vous faire part de mon intérêt pour un contrat en alternance${poste ? ` en tant que ${poste}` : ''} au sein de votre équipe. Cette modalité me permettrait d\'allier apprentissage théorique et expérience concrète.`,
    emploi: `Votre offre d\'emploi${poste ? ` pour le poste de ${poste}` : ''} a retenu toute mon attention. Convaincu·e que mon profil correspond à vos attentes, je souhaite vous présenter ma candidature.`,
  };

  return `${greetings[type]}

${intros[type]}

Mon profil ${archetype.toLowerCase()} me permet d\'apporter une vraie valeur ajoutée à vos équipes. Je suis profondément attaché·e à la valeur de ${valeur.toLowerCase()}, ce qui guide chacune de mes décisions professionnelles.

Ma principale force est ${softSkill.toLowerCase()}, une compétence que j\'ai développée au fil de mes expériences et que je suis impatient·e de mettre au service de vos projets.

Je suis convaincu·e que cette opportunité nous permettrait de travailler ensemble à des projets qui ont du sens, et je serais ravi·e de vous présenter mon parcours lors d\'un entretien.

Dans l\'attente de vous lire,

Cordialement,
${prenom || 'Prénom'}`;
}

const TEMPLATE_LABELS: Record<TemplateType, string> = {
  stage: 'Stage',
  alternance: 'Alternance',
  emploi: 'Emploi',
};

export default function LettreMotivPage() {
  const [activeType, setActiveType] = useState<TemplateType>('stage');
  const [content, setContent] = useState('');
  const [copied, setCopied] = useState(false);
  const [prenom, setPrenom] = useState('');
  const [poste, setPoste] = useState('');
  const [archetype, setArchetype] = useState('créatif');
  const [valeur, setValeur] = useState('liberté');
  const [softSkill, setSoftSkill] = useState('empathie');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const answers = getOnboarding();
    const cv = getCV();
    let a = 'créatif', v = 'liberté', s = 'empathie';
    if (answers) {
      const profile = generateProfile(answers);
      a = profile.archetype;
      v = profile.valeurs[0] || v;
      s = profile.softSkills[0] || s;
      setArchetype(a);
      setValeur(v);
      setSoftSkill(s);
    }
    if (cv) {
      setPrenom(cv.prenom);
      setPoste(cv.poste);
    }
    setContent(buildTemplate(activeType, cv?.prenom || '', cv?.poste || '', a, v, s));
    setMounted(true);
  }, []);

  useEffect(() => {
    setContent(buildTemplate(activeType, prenom, poste, archetype, valeur, softSkill));
  }, [activeType, prenom, poste, archetype, valeur, softSkill]);

  function handleCopy() {
    navigator.clipboard.writeText(content).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  }

  if (!mounted) return null;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <PenLine size={28} strokeWidth={1.5} className="text-coral" />
        <div>
          <h1 className="text-2xl font-bold text-nuit">Lettre de motivation</h1>
          <p className="text-sm text-nuit/50">3 templates personnalisés depuis ton profil</p>
        </div>
      </div>

      <div className="flex gap-2 mb-6">
        {(Object.keys(TEMPLATE_LABELS) as TemplateType[]).map((type) => (
          <button
            key={type}
            onClick={() => setActiveType(type)}
            className={`px-5 py-2 rounded-full font-bold text-sm transition-all ${activeType === type ? 'bg-coral text-white' : 'bg-white text-nuit/50 hover:text-nuit border-2 border-nuit/10'}`}
          >
            {TEMPLATE_LABELS[type]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="text-xs font-bold text-nuit/40 uppercase tracking-wide mb-1 block">Prénom</label>
          <input className="w-full border-2 border-nuit/10 rounded-xl px-3 py-2 text-nuit font-medium text-sm focus:outline-none focus:border-coral" value={prenom} onChange={(e) => setPrenom(e.target.value)} placeholder="Ton prénom" />
        </div>
        <div>
          <label className="text-xs font-bold text-nuit/40 uppercase tracking-wide mb-1 block">Poste visé</label>
          <input className="w-full border-2 border-nuit/10 rounded-xl px-3 py-2 text-nuit font-medium text-sm focus:outline-none focus:border-coral" value={poste} onChange={(e) => setPoste(e.target.value)} placeholder="Ex: Designer UX" />
        </div>
        <div className="flex items-end">
          <button onClick={handleCopy} className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-yoou-rose to-mandarine text-white font-bold rounded-full px-5 py-2.5 text-sm hover:shadow-md transition-all">
            {copied ? <CheckCircle size={16} strokeWidth={1.5} /> : <Copy size={16} strokeWidth={1.5} />}
            {copied ? 'Copié !' : 'Copier'}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full h-[500px] resize-none p-6 text-nuit font-medium text-sm leading-relaxed rounded-2xl focus:outline-none"
          style={{ fontFamily: 'Nunito, sans-serif' }}
        />
      </div>

      <p className="text-xs text-nuit/30 font-medium mt-3 text-center">Personnalise librement ce template — il est à toi !</p>
    </div>
  );
}

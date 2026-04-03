'use client';

import { useState } from 'react';
import { Network, CheckCircle, ChevronRight } from 'lucide-react';

const templates = [
  {
    titre: 'Prise de contact après une rencontre',
    contexte: 'Tu as croisé quelqu\'un en événement, en cours, ou en entretien.',
    message: `Bonjour [Prénom],

Ravi(e) d'avoir échangé avec vous [hier / lors de l'événement X]. Votre parcours en [domaine] m'a vraiment inspiré(e).

Je me permets de vous ajouter ici pour rester en contact.

À bientôt,
[Ton prénom]`,
  },
  {
    titre: 'Sollicitation pour un conseil',
    contexte: 'Tu contactes quelqu\'un qui travaille dans un domaine qui t\'intéresse.',
    message: `Bonjour [Prénom],

Je suis [ton prénom], étudiant(e) en [formation] et en réflexion sur mon orientation vers [secteur/métier].

Votre parcours chez [entreprise] m'intéresse beaucoup. Seriez-vous disponible pour un échange de 20 minutes afin de me partager votre expérience ?

Je m'adapte entièrement à vos disponibilités.

Merci d'avance,
[Ton prénom]`,
  },
  {
    titre: 'Candidature spontanée via LinkedIn',
    contexte: 'Tu veux contacter un recruteur ou responsable RH directement.',
    message: `Bonjour [Prénom],

Je vous contacte car [entreprise] m'attire particulièrement pour [raison précise — projet, valeurs, secteur].

Je suis actuellement à la recherche d'un(e) [stage/alternance/emploi] en [domaine] et je pense pouvoir apporter [compétence/valeur].

Seriez-vous disponible pour un échange rapide ?

Je joins mon profil LinkedIn et reste à votre disposition.

Cordialement,
[Ton prénom]`,
  },
];

const conseils = [
  'Personnalise chaque message — ne copie-colle jamais sans adapter',
  'Commence par ton réseau proche : famille, profs, anciens camarades',
  'Commente les posts avant d\'envoyer un message — ça crée un contexte',
  'Fixe-toi un objectif : 3 messages envoyés cette semaine',
  'Après chaque échange, envoie un message de remerciement',
];

export default function ReseautagePage() {
  const [copied, setCopied] = useState<number | null>(null);
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  const copy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopied(idx);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-2">
        <Network size={28} strokeWidth={1.5} className="text-coral" />
        <h1 className="text-2xl font-bold text-nuit">Développer son réseau</h1>
      </div>
      <p className="text-nuit/50 mb-8 ml-11">Sans se sentir faux — templates prêts à l&apos;emploi</p>

      <div className="space-y-5 mb-8">
        {templates.map((t, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-sm p-5">
            <h2 className="font-bold text-nuit mb-1">{t.titre}</h2>
            <p className="text-xs text-nuit/50 mb-3">{t.contexte}</p>
            <pre className="text-sm text-nuit/80 whitespace-pre-wrap bg-creme rounded-xl p-4 font-sans leading-relaxed">
              {t.message}
            </pre>
            <button
              onClick={() => copy(t.message, i)}
              className="mt-3 text-xs font-semibold text-coral hover:text-coral/70 transition-colors"
            >
              {copied === i ? '✓ Copié !' : 'Copier ce message'}
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-5 mb-6">
        <h2 className="font-bold text-nuit mb-4">Ton défi de la semaine</h2>
        <p className="text-sm text-nuit/60 mb-4">Coche au fur et à mesure :</p>
        {['Envoie 1 message de prise de contact', 'Commente le post d\'un professionnel de ton secteur', 'Ajoute 3 nouvelles personnes sur LinkedIn'].map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-3 py-3 border-b border-nuit/5 last:border-0 cursor-pointer"
            onClick={() => setChecked((prev) => ({ ...prev, [i]: !prev[i] }))}
          >
            <CheckCircle
              size={20}
              strokeWidth={1.5}
              className={checked[i] ? 'text-coral flex-shrink-0' : 'text-nuit/20 flex-shrink-0'}
            />
            <span className={`text-sm ${checked[i] ? 'line-through text-nuit/40' : 'text-nuit/80'}`}>{item}</span>
          </div>
        ))}
      </div>

      <div className="bg-coral/10 rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <ChevronRight size={18} strokeWidth={1.5} className="text-coral" />
          <span className="font-bold text-nuit text-sm">Conseils clés</span>
        </div>
        <ul className="space-y-2">
          {conseils.map((c, i) => (
            <li key={i} className="text-sm text-nuit/70 flex items-start gap-2">
              <ChevronRight size={14} strokeWidth={1.5} className="text-coral mt-0.5 flex-shrink-0" />
              {c}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

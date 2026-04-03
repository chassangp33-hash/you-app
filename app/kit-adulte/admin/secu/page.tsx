'use client';

import { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';

const FAQ = [
  {
    q: 'Comment je m\'affilie à la sécurité sociale ?',
    r: 'Si tu es salarié·e, ton employeur te déclare automatiquement. Si tu es étudiant·e, l\'affiliation se fait via ton université ou directement sur ameli.fr. Si tu n\'as jamais eu de numéro de sécu, fais une demande sur ameli.fr.',
  },
  {
    q: 'Comment obtenir ma carte Vitale ?',
    r: 'Crée ton espace sur ameli.fr, complète ton profil et demande la création ou le renouvellement de ta carte Vitale. Elle arrive en 3-6 semaines. En attendant, utilise ton attestation de droits (téléchargeable sur ameli.fr).',
  },
  {
    q: 'Qu\'est-ce que la complémentaire santé / mutuelle ?',
    r: 'La sécu rembourse une partie des frais médicaux. La complémentaire (mutuelle) rembourse tout ou partie du reste à charge. Tu peux bénéficier de la CSS (Complémentaire Santé Solidaire) si tes revenus sont faibles.',
  },
  {
    q: 'Comment voir mes remboursements ?',
    r: 'Sur ameli.fr ou l\'application ameli, tu accèdes à l\'historique de tous tes remboursements et relevés de soins.',
  },
  {
    q: 'Je change de région — que se passe-t-il pour ma sécu ?',
    r: 'Ta couverture reste valable partout en France. Mets juste à jour ton adresse sur ameli.fr pour recevoir tes documents au bon endroit.',
  },
  {
    q: 'La CSS (ancienne CMU-C) — comment y avoir droit ?',
    r: 'Si tes revenus sont inférieurs à environ 1 000€/mois, tu peux bénéficier de la Complémentaire Santé Solidaire gratuite ou quasi-gratuite. Fais la demande sur ameli.fr ou en CPAM.',
  },
  {
    q: 'Comment déclarer un médecin traitant ?',
    r: 'Demande à ton médecin de te déclarer comme médecin traitant lors d\'une consultation. Tu peux aussi le faire directement sur ameli.fr dans la section "Mon médecin traitant".',
  },
  {
    q: 'Je suis encore rattaché·e à la sécu de mes parents — quand dois-je me détacher ?',
    r: 'Tu es automatiquement rattaché·e comme "ayant droit" de tes parents jusqu\'à 20 ans, ou jusqu\'à 24 ans si tu es étudiant·e. Tu peux choisir de t\'affilier toi-même dès que tu travailles.',
  },
];

const LIENS = [
  { label: 'ameli.fr — Mon espace assuré', url: 'https://www.ameli.fr' },
  { label: 'CSS / Complémentaire Santé Solidaire', url: 'https://www.complementaire-sante-solidaire.gouv.fr' },
  { label: 'Trouver une CPAM près de chez moi', url: 'https://www.ameli.fr/assure/adresses-et-contacts' },
];

export default function SecuPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <BookOpen size={28} strokeWidth={1.5} className="text-coral" />
        <div>
          <h1 className="text-2xl font-bold text-nuit">Sécurité sociale</h1>
          <p className="text-sm text-nuit/50">FAQ — Tes droits et remboursements</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm divide-y divide-nuit/5 mb-6 overflow-hidden">
        {FAQ.map((item, i) => (
          <div key={i}>
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between gap-3 p-5 text-left hover:bg-nuit/5 transition-colors"
            >
              <span className="font-bold text-nuit text-sm">{item.q}</span>
              {open === i ? <ChevronUp size={18} strokeWidth={1.5} className="text-coral shrink-0" /> : <ChevronDown size={18} strokeWidth={1.5} className="text-nuit/30 shrink-0" />}
            </button>
            {open === i && (
              <div className="px-5 pb-5">
                <p className="text-sm text-nuit/70 font-medium">{item.r}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="font-bold text-nuit mb-4">Liens utiles</h2>
        <div className="flex flex-col gap-3">
          {LIENS.map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-semibold text-coral hover:text-mandarine transition-colors">
              <ExternalLink size={14} strokeWidth={1.5} />
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

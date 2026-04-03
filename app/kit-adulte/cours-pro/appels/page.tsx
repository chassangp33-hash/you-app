'use client';

import { useState } from 'react';
import { Phone, ChevronRight, CheckCircle } from 'lucide-react';

const steps = [
  {
    title: 'Avant l\'appel — Prépare-toi',
    items: [
      'Note le nom de la personne à qui tu veux parler',
      'Prépare ton pitch en 3 phrases : qui tu es, pourquoi tu appelles, ce que tu demandes',
      'Aie un stylo et du papier à portée de main',
      'Choisis un endroit calme, sans bruit de fond',
    ],
  },
  {
    title: 'Au téléphone — Le script',
    items: [
      '"Bonjour, je suis [Prénom Nom], étudiant en [formation] / en recherche de [stage/emploi]."',
      '"Je vous contacte car [raison précise — j\'ai vu votre annonce / votre entreprise m\'intéresse pour…]."',
      '"Est-ce que vous avez quelques minutes pour que je vous présente mon profil ?"',
      'Si oui → enchaîne avec ton pitch. Si non → demande un meilleur moment.',
    ],
  },
  {
    title: 'Conclure l\'appel',
    items: [
      'Résume ce qui a été dit ou convenu',
      '"Je vous envoie mon CV par email dans la journée."',
      'Note le nom, email et téléphone de ton interlocuteur',
      'Remercie chaleureusement avant de raccrocher',
    ],
  },
];

export default function AppelsPro() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (key: string) =>
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-2">
        <Phone size={28} strokeWidth={1.5} className="text-coral" />
        <h1 className="text-2xl font-bold text-nuit">Passer des appels pro</h1>
      </div>
      <p className="text-nuit/50 mb-8 ml-11">Un script simple pour ne plus stresser avant de décrocher</p>

      <div className="space-y-6">
        {steps.map((step, si) => (
          <div key={si} className="bg-white rounded-2xl shadow-sm p-5">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-7 h-7 rounded-full bg-coral text-white text-sm font-bold flex items-center justify-center">
                {si + 1}
              </span>
              <h2 className="font-bold text-nuit">{step.title}</h2>
            </div>
            <ul className="space-y-3">
              {step.items.map((item, ii) => {
                const key = `${si}-${ii}`;
                return (
                  <li
                    key={ii}
                    className="flex items-start gap-3 cursor-pointer"
                    onClick={() => toggle(key)}
                  >
                    <CheckCircle
                      size={20}
                      strokeWidth={1.5}
                      className={checked[key] ? 'text-coral mt-0.5 flex-shrink-0' : 'text-nuit/20 mt-0.5 flex-shrink-0'}
                    />
                    <span className={`text-sm ${checked[key] ? 'line-through text-nuit/40' : 'text-nuit/80'}`}>
                      {item}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-coral/10 rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-2">
          <ChevronRight size={18} strokeWidth={1.5} className="text-coral" />
          <span className="font-bold text-nuit text-sm">Conseil</span>
        </div>
        <p className="text-sm text-nuit/70">
          La première fois, c&apos;est normal d&apos;avoir le cœur qui bat. Entraîne-toi à voix haute avant d&apos;appeler — ça change tout.
        </p>
      </div>
    </div>
  );
}

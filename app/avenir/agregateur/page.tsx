'use client';

import { useState } from 'react';
import { Search, ExternalLink } from 'lucide-react';

type TypeOffre = 'stage' | 'alternance' | 'emploi' | 'tous';
type Secteur = 'tous' | 'numerique' | 'commerce' | 'social' | 'creatif' | 'ingenierie';

interface Plateforme {
  nom: string;
  description: string;
  types: TypeOffre[];
  secteurs: Secteur[];
  color: string;
  buildUrl: (type: TypeOffre, secteur: Secteur, localisation: string) => string;
}

const PLATEFORMES: Plateforme[] = [
  {
    nom: 'Indeed',
    description: 'Le moteur de recherche d\'emploi le plus utilisé en France',
    types: ['stage', 'alternance', 'emploi', 'tous'],
    secteurs: ['tous', 'numerique', 'commerce', 'social', 'creatif', 'ingenierie'],
    color: 'bg-blue-500',
    buildUrl: (type, _, loc) => `https://fr.indeed.com/emplois?q=${type === 'tous' ? '' : type}&l=${encodeURIComponent(loc)}`,
  },
  {
    nom: 'Welcome to the Jungle',
    description: 'Les meilleures offres startups et scale-ups',
    types: ['stage', 'alternance', 'emploi', 'tous'],
    secteurs: ['tous', 'numerique', 'commerce', 'creatif'],
    color: 'bg-emerald-600',
    buildUrl: (type, _, loc) => `https://www.welcometothejungle.com/fr/jobs?refinementList%5Bcontract_type_names.fr%5D%5B0%5D=${type === 'stage' ? 'Stage' : type === 'alternance' ? 'Alternance' : 'CDI'}`,
  },
  {
    nom: 'LinkedIn Jobs',
    description: 'Réseau professionnel mondial, idéal pour le networking',
    types: ['stage', 'alternance', 'emploi', 'tous'],
    secteurs: ['tous', 'numerique', 'commerce', 'creatif', 'ingenierie'],
    color: 'bg-blue-700',
    buildUrl: (type, _, loc) => `https://www.linkedin.com/jobs/search/?keywords=${type === 'tous' ? '' : type}&location=${encodeURIComponent(loc)}`,
  },
  {
    nom: 'HelloWork',
    description: 'Plateforme française pour jeunes diplômés',
    types: ['stage', 'alternance', 'emploi', 'tous'],
    secteurs: ['tous', 'numerique', 'commerce', 'social'],
    color: 'bg-orange-500',
    buildUrl: (type, _, loc) => `https://www.hellowork.com/fr-fr/emplois.html?k=${type === 'tous' ? '' : type}&l=${encodeURIComponent(loc)}`,
  },
  {
    nom: 'JobTeaser',
    description: 'Dédié aux étudiants et jeunes diplômés',
    types: ['stage', 'alternance', 'tous'],
    secteurs: ['tous', 'numerique', 'commerce', 'creatif'],
    color: 'bg-purple-600',
    buildUrl: (type, _, loc) => `https://www.jobteaser.com/fr/job-offers?contract_type=${type === 'stage' ? 'internship' : type === 'alternance' ? 'apprenticeship' : ''}&city=${encodeURIComponent(loc)}`,
  },
  {
    nom: 'APEC',
    description: 'Pour les cadres et jeunes diplômés bac+4/5',
    types: ['emploi', 'tous'],
    secteurs: ['tous', 'numerique', 'commerce', 'ingenierie'],
    color: 'bg-red-600',
    buildUrl: (_, __, loc) => `https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=&lieu=${encodeURIComponent(loc)}`,
  },
];

const TYPE_LABELS: Record<TypeOffre, string> = {
  tous: 'Tous les types',
  stage: 'Stage',
  alternance: 'Alternance',
  emploi: 'Emploi CDI/CDD',
};

const SECTEUR_LABELS: Record<Secteur, string> = {
  tous: 'Tous les secteurs',
  numerique: 'Numérique & Tech',
  commerce: 'Commerce & Gestion',
  social: 'Social & Éducation',
  creatif: 'Créatif & Communication',
  ingenierie: 'Ingénierie',
};

export default function AggregateurPage() {
  const [type, setType] = useState<TypeOffre>('tous');
  const [secteur, setSecteur] = useState<Secteur>('tous');
  const [localisation, setLocalisation] = useState('Paris');

  const filtered = PLATEFORMES.filter((p) =>
    (type === 'tous' || p.types.includes(type)) &&
    (secteur === 'tous' || p.secteurs.includes(secteur))
  );

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Search size={28} strokeWidth={1.5} className="text-coral" />
        <div>
          <h1 className="text-2xl font-bold text-nuit">Agrégateur d&apos;offres</h1>
          <p className="text-sm text-nuit/50">Accède aux meilleures plateformes d&apos;emploi en un clic</p>
        </div>
      </div>

      {/* Filtres */}
      <div className="bg-white rounded-2xl shadow-sm p-5 mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="text-xs font-bold text-nuit/40 uppercase tracking-wide mb-1.5 block">Type d&apos;offre</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as TypeOffre)}
              className="w-full border-2 border-nuit/10 rounded-xl px-3 py-2.5 text-nuit font-semibold text-sm focus:outline-none focus:border-coral bg-white"
            >
              {(Object.keys(TYPE_LABELS) as TypeOffre[]).map((t) => (
                <option key={t} value={t}>{TYPE_LABELS[t]}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-nuit/40 uppercase tracking-wide mb-1.5 block">Secteur</label>
            <select
              value={secteur}
              onChange={(e) => setSecteur(e.target.value as Secteur)}
              className="w-full border-2 border-nuit/10 rounded-xl px-3 py-2.5 text-nuit font-semibold text-sm focus:outline-none focus:border-coral bg-white"
            >
              {(Object.keys(SECTEUR_LABELS) as Secteur[]).map((s) => (
                <option key={s} value={s}>{SECTEUR_LABELS[s]}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-nuit/40 uppercase tracking-wide mb-1.5 block">Localisation</label>
            <input
              value={localisation}
              onChange={(e) => setLocalisation(e.target.value)}
              className="w-full border-2 border-nuit/10 rounded-xl px-3 py-2.5 text-nuit font-semibold text-sm focus:outline-none focus:border-coral"
              placeholder="Paris, Lyon, Remote..."
            />
          </div>
        </div>
      </div>

      {/* Résultats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filtered.map((plateforme) => (
          <a
            key={plateforme.nom}
            href={plateforme.buildUrl(type, secteur, localisation)}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-2xl shadow-sm p-5 flex items-start gap-4 hover:shadow-md transition-shadow group"
          >
            <div className={`w-12 h-12 ${plateforme.color} rounded-xl flex items-center justify-center text-white font-extrabold text-lg shrink-0`}>
              {plateforme.nom.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold text-nuit">{plateforme.nom}</h3>
                <ExternalLink size={16} strokeWidth={1.5} className="text-nuit/30 group-hover:text-coral transition-colors shrink-0" />
              </div>
              <p className="text-sm text-nuit/60 font-medium mt-0.5">{plateforme.description}</p>
            </div>
          </a>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-2 text-center py-12 text-nuit/30">
            <Search size={40} strokeWidth={1} className="mx-auto mb-3" />
            <p className="font-medium">Aucune plateforme pour ces filtres</p>
          </div>
        )}
      </div>
    </div>
  );
}

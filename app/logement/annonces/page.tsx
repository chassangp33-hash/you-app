'use client';

import { useState } from 'react';
import { MapPin, ExternalLink, Search } from 'lucide-react';

const PLATEFORMES = [
  { nom: 'HousingAnywhere', description: 'Logements meublés pour étudiants et jeunes actifs', color: 'bg-blue-500', buildUrl: (ville: string) => `https://housinganywhere.com/s/${encodeURIComponent(ville)}` },
  { nom: 'Lokaviz', description: 'Le site des résidences universitaires et logements étudiants CROUS', color: 'bg-green-600', buildUrl: (_: string) => 'https://trouverunlogement.lescrous.fr/' },
  { nom: 'PAP Coloc', description: 'Colocation de particulier à particulier, sans frais d\'agence', color: 'bg-orange-500', buildUrl: (ville: string) => `https://www.pap.fr/annonce/colocation-${encodeURIComponent(ville.toLowerCase())}` },
  { nom: 'SeLoger', description: 'Toutes les annonces de location en France', color: 'bg-red-500', buildUrl: (ville: string) => `https://www.seloger.com/list.htm?types=1&natures=1&places=[{ci:${encodeURIComponent(ville)}}]` },
  { nom: 'Le Bon Coin', description: 'Locations de particuliers et professionnels', color: 'bg-orange-600', buildUrl: (ville: string) => `https://www.leboncoin.fr/recherche?category=10&locations=${encodeURIComponent(ville)}` },
  { nom: 'Immojeune', description: 'Spécialisé dans les logements pour jeunes de moins de 30 ans', color: 'bg-purple-600', buildUrl: (ville: string) => `https://www.immojeune.com/location/${encodeURIComponent(ville.toLowerCase())}.html` },
];

const CONSEILS = [
  'Commence ta recherche 2-3 mois avant ton emménagement',
  'Privilégie les logements avec bail étudiant de 9 mois si tu es en études',
  'N\'oublie pas de demander une attestation de responsabilité civile',
  'Vérifie le DPE (Diagnostic de Performance Énergétique) pour anticiper les charges',
  'Rejoins les groupes Facebook de ta ville pour les bonnes affaires',
];

export default function AnnoncesPage() {
  const [ville, setVille] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSearch() {
    if (ville.trim()) setSubmitted(true);
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <MapPin size={28} strokeWidth={1.5} className="text-soleil" />
        <div>
          <h1 className="text-2xl font-bold text-nuit">Trouver un logement</h1>
          <p className="text-sm text-nuit/50">Les meilleures plateformes pour ta recherche</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-5 mb-6">
        <label className="text-xs font-bold text-nuit/40 uppercase tracking-wide mb-2 block">Ta ville de recherche</label>
        <div className="flex gap-3">
          <input
            value={ville}
            onChange={(e) => setVille(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="flex-1 border-2 border-nuit/10 rounded-xl px-4 py-3 text-nuit font-semibold focus:outline-none focus:border-soleil text-sm"
            placeholder="Ex: Paris, Lyon, Bordeaux..."
          />
          <button
            onClick={handleSearch}
            className="flex items-center gap-2 bg-gradient-to-r from-yoou-rose to-mandarine text-white font-bold rounded-full px-5 py-2.5 text-sm hover:shadow-md transition-all"
          >
            <Search size={16} strokeWidth={1.5} />
            Chercher
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {PLATEFORMES.map((p) => (
          <a
            key={p.nom}
            href={p.buildUrl(submitted ? ville : '')}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-2xl shadow-sm p-5 flex items-start gap-4 hover:shadow-md transition-shadow group"
          >
            <div className={`w-12 h-12 ${p.color} rounded-xl flex items-center justify-center text-white font-extrabold text-lg shrink-0`}>
              {p.nom.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold text-nuit text-sm">{p.nom}</h3>
                <ExternalLink size={14} strokeWidth={1.5} className="text-nuit/30 group-hover:text-coral transition-colors shrink-0" />
              </div>
              <p className="text-xs text-nuit/60 font-medium mt-0.5">{p.description}</p>
            </div>
          </a>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-5">
        <h2 className="font-bold text-nuit mb-4">Conseils de recherche</h2>
        <ul className="flex flex-col gap-3">
          {CONSEILS.map((c) => (
            <li key={c} className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-soleil mt-2 shrink-0" />
              <span className="text-sm text-nuit/70 font-medium">{c}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

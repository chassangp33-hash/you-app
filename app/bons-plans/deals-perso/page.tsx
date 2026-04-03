'use client';

import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { getOnboarding } from '@/lib/storage';
import Badge from '@/components/ui/Badge';
import Link from 'next/link';

interface Deal {
  titre: string;
  desc: string;
  url: string;
  badge: string;
  color: 'coral' | 'mandarine' | 'yoou-rose' | 'soleil';
}

const DEALS_BY_PROFILE: Record<string, Deal[]> = {
  'Créatif': [
    { titre: 'Adobe Creative Cloud Étudiant', desc: '65% de réduction sur la suite Adobe pour étudiants', url: 'https://www.adobe.com/fr/creativecloud/students.html', badge: '-65%', color: 'yoou-rose' },
    { titre: 'Canva Pro Étudiant', desc: 'Canva Pro gratuit pour les étudiants', url: 'https://www.canva.com/education/', badge: 'Gratuit', color: 'coral' },
    { titre: 'Skillshare', desc: 'Cours créatifs en ligne, 1 mois gratuit', url: 'https://www.skillshare.com', badge: '1 mois gratuit', color: 'mandarine' },
  ],
  'Analytique': [
    { titre: 'GitHub Student Pack', desc: 'Outils de développement gratuits pour étudiants', url: 'https://education.github.com/pack', badge: 'Gratuit', color: 'nuit' as 'soleil' },
    { titre: 'Notion Pro Étudiant', desc: 'Notion Pro gratuit avec une adresse étudiante', url: 'https://www.notion.so/product/notion-for-education', badge: 'Gratuit', color: 'coral' },
    { titre: 'Coursera for Campus', desc: 'Accès à des certifications reconnues en data et tech', url: 'https://www.coursera.org/campus', badge: 'Certifications', color: 'mandarine' },
  ],
  'Relationnel': [
    { titre: 'LinkedIn Premium Étudiant', desc: '6 mois gratuits pour développer ton réseau pro', url: 'https://www.linkedin.com/premium/', badge: '6 mois gratuits', color: 'yoou-rose' },
    { titre: 'Meetup Pro', desc: 'Rejoins des groupes et événements dans ta ville', url: 'https://www.meetup.com', badge: 'Networking', color: 'mandarine' },
    { titre: 'Eventbrite', desc: 'Événements gratuits ou à prix réduit près de chez toi', url: 'https://www.eventbrite.fr', badge: 'Événements', color: 'coral' },
  ],
  'Organisé': [
    { titre: 'Notion Pro Étudiant', desc: 'Gestion de projets et notes ultra-organisées', url: 'https://www.notion.so/product/notion-for-education', badge: 'Gratuit', color: 'coral' },
    { titre: 'Todoist Premium', desc: 'Gestionnaire de tâches puissant, réduction étudiant', url: 'https://todoist.com/fr/', badge: 'Productivité', color: 'mandarine' },
    { titre: 'Trello Étudiant', desc: 'Gestion de projets visuelle et collaborative', url: 'https://trello.com/fr', badge: 'Gratuit', color: 'yoou-rose' },
  ],
};

const DEFAULT_DEALS: Deal[] = [
  { titre: 'Isic Card', desc: 'La carte internationale étudiant — réductions dans 150 pays', url: 'https://www.isic.fr', badge: 'International', color: 'coral' },
  { titre: 'Amazon Prime Étudiant', desc: '6 mois gratuits puis 50% de réduction', url: 'https://www.amazon.fr/prime', badge: '6 mois gratuits', color: 'mandarine' },
  { titre: 'Spotify Duo / Famille', desc: 'Partage l\'abonnement à 2 ou en famille pour diviser le prix', url: 'https://www.spotify.com/fr/', badge: 'Partage', color: 'yoou-rose' },
];

export default function DealsPersoPage() {
  const [profil, setProfil] = useState<string>('');
  const [deals, setDeals] = useState<Deal[]>(DEFAULT_DEALS);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const answers = getOnboarding();
    if (answers?.q1) {
      setProfil(answers.q1);
      const profilDeals = DEALS_BY_PROFILE[answers.q1] || [];
      setDeals([...profilDeals, ...DEFAULT_DEALS]);
    }
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Sparkles size={28} strokeWidth={1.5} className="text-yoou-rose" />
        <div>
          <h1 className="text-2xl font-bold text-nuit">Deals personnalisés</h1>
          <p className="text-sm text-nuit/50">
            {profil ? `Sélectionnés pour ton profil ${profil.toLowerCase()}` : 'Configure ton profil pour des recommandations personnalisées'}
          </p>
        </div>
      </div>

      {!profil && (
        <div className="bg-coral/5 rounded-2xl p-5 mb-6 flex items-center justify-between gap-4">
          <p className="text-sm font-medium text-nuit/70">Fais l&apos;onboarding pour recevoir des deals personnalisés selon ton profil.</p>
          <Link href="/onboarding" className="shrink-0 bg-gradient-to-r from-yoou-rose to-mandarine text-white font-bold rounded-full px-4 py-2 text-sm">
            Commencer
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {deals.map((deal, i) => (
          <a key={i} href={deal.url} target="_blank" rel="noopener noreferrer" className="bg-white rounded-2xl shadow-sm p-5 flex items-start gap-4 hover:shadow-md transition-shadow group">
            <div className="w-12 h-12 bg-yoou-rose/10 rounded-xl flex items-center justify-center shrink-0">
              <Sparkles size={22} strokeWidth={1.5} className="text-yoou-rose" />
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-bold text-nuit">{deal.titre}</h3>
                  <p className="text-sm text-nuit/60 font-medium mt-0.5">{deal.desc}</p>
                </div>
                <Badge label={deal.badge} color={deal.color} />
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

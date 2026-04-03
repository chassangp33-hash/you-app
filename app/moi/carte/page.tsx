'use client';

import { useEffect, useState } from 'react';
import { UserCheck, User, Heart, Star, Briefcase, GraduationCap } from 'lucide-react';
import { getOnboarding } from '@/lib/storage';
import { generateProfile, Profile } from '@/lib/profile';
import Badge from '@/components/ui/Badge';
import Link from 'next/link';

const DEFAULT_PROFILE: Profile = {
  titre: 'Profil Créatif & Empathique',
  valeurs: ['Liberté', 'Innovation', 'Collaboration', 'Utilité sociale'],
  softSkills: ['Empathie', 'Pensée créative', 'Écoute active', 'Expression créative'],
  paragraphe: 'Tu avances avec authenticité et tu as tout ce qu\'il faut pour construire un parcours qui te ressemble.',
  archetype: 'Le Créateur',
  pointsForts: ['Tu penses hors des sentiers battus', 'Tu apportes des idées fraîches', 'Tu t\'adaptes avec imagination'],
};

const ONBOARDING_LABELS: Record<string, Record<string, string>> = {
  q9: { 'Bac': 'Bac', 'Bac+1': 'Bac +1', 'Bac+2': 'Bac +2', 'Bac+3 et plus': 'Bac +3 et plus' },
  q10: { 'Stage': 'Stage', 'Alternance': 'Alternance', 'Emploi': 'Emploi', 'Je ne sais pas encore': 'En exploration' },
};

export default function CartePage() {
  const [profile, setProfile] = useState<Profile>(DEFAULT_PROFILE);
  const [niveau, setNiveau] = useState('');
  const [recherche, setRecherche] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const answers = getOnboarding();
    if (answers) {
      setProfile(generateProfile(answers));
      setNiveau(ONBOARDING_LABELS.q9[answers.q9] || answers.q9);
      setRecherche(ONBOARDING_LABELS.q10[answers.q10] || answers.q10);
    }
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <UserCheck size={28} strokeWidth={1.5} className="text-yoou-rose" />
        <h1 className="text-2xl font-bold text-nuit">Ma carte identité</h1>
      </div>

      <div className="bg-gradient-to-br from-yoou-rose/10 via-white to-mandarine/10 rounded-2xl shadow-sm border border-yoou-rose/20 p-6 mb-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-yoou-rose to-mandarine flex items-center justify-center">
            <User size={32} strokeWidth={1.5} className="text-white" />
          </div>
          <div>
            <p className="text-lg font-extrabold text-nuit">{profile.archetype}</p>
            <p className="text-sm text-nuit/50 font-medium">{profile.titre}</p>
          </div>
        </div>

        <p className="text-nuit/70 font-medium text-sm leading-relaxed mb-6">{profile.paragraphe}</p>

        <div className="grid grid-cols-2 gap-4 mb-6">
          {niveau && (
            <div className="bg-white/60 rounded-xl p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <GraduationCap size={14} strokeWidth={1.5} className="text-coral" />
                <span className="text-xs font-bold text-nuit/40 uppercase tracking-wide">Niveau</span>
              </div>
              <span className="font-bold text-nuit">{niveau}</span>
            </div>
          )}
          {recherche && (
            <div className="bg-white/60 rounded-xl p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <Briefcase size={14} strokeWidth={1.5} className="text-mandarine" />
                <span className="text-xs font-bold text-nuit/40 uppercase tracking-wide">Je cherche</span>
              </div>
              <span className="font-bold text-nuit">{recherche}</span>
            </div>
          )}
        </div>

        <div className="mb-5">
          <div className="flex items-center gap-1.5 mb-3">
            <Heart size={16} strokeWidth={1.5} className="text-yoou-rose" />
            <span className="text-xs font-bold text-nuit/50 uppercase tracking-wide">Mes valeurs</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {profile.valeurs.map((v, i) => (
              <Badge key={v} label={v} color={(['yoou-rose', 'coral', 'mandarine', 'soleil'] as const)[i % 4]} />
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-1.5 mb-3">
            <Star size={16} strokeWidth={1.5} className="text-mandarine" />
            <span className="text-xs font-bold text-nuit/50 uppercase tracking-wide">Mes soft skills</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {profile.softSkills.map((s, i) => (
              <Badge key={s} label={s} color={(['mandarine', 'coral', 'yoou-rose', 'nuit'] as const)[i % 4]} />
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="font-bold text-nuit mb-4">Mes points forts</h2>
        <ul className="flex flex-col gap-3">
          {profile.pointsForts.map((pf) => (
            <li key={pf} className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-yoou-rose mt-2 shrink-0" />
              <span className="text-nuit/80 font-medium">{pf}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 text-center">
        <Link
          href="/onboarding"
          className="text-sm text-nuit/50 hover:text-nuit font-semibold transition-colors"
        >
          Refaire le questionnaire pour mettre à jour
        </Link>
      </div>
    </div>
  );
}

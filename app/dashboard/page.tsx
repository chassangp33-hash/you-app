'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { LayoutDashboard, Trophy, BookOpen, TrendingUp, Bell, ChevronRight, User, Users, Briefcase, Home, Tag } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { getGamification, GamificationData } from '@/lib/storage';
import { getLevelFromXP, BADGES } from '@/lib/gamification';
import Badge from '@/components/ui/Badge';
import ProgressBar from '@/components/ui/ProgressBar';

const radarData = [
  { subject: 'Moi', value: 70 },
  { subject: 'Relations', value: 40 },
  { subject: 'Avenir', value: 60 },
  { subject: 'Logement', value: 30 },
  { subject: 'Bons plans', value: 50 },
  { subject: 'Kit adulte', value: 20 },
  { subject: 'Bien-être', value: 65 },
  { subject: 'Progression', value: 45 },
];

const piliers = [
  { label: 'Moi', href: '/moi', color: 'yoou-rose', icon: <User size={18} strokeWidth={1.5} />, progress: 70 },
  { label: 'Relations', href: '/relations', color: 'mandarine', icon: <Users size={18} strokeWidth={1.5} />, progress: 40 },
  { label: 'Mon avenir', href: '/avenir', color: 'coral', icon: <Briefcase size={18} strokeWidth={1.5} />, progress: 60 },
  { label: 'Logement', href: '/logement', color: 'soleil', icon: <Home size={18} strokeWidth={1.5} />, progress: 30 },
  { label: 'Bons plans', href: '/bons-plans', color: 'mandarine', icon: <Tag size={18} strokeWidth={1.5} />, progress: 50 },
  { label: 'Kit adulte', href: '/kit-adulte', color: 'coral', icon: <BookOpen size={18} strokeWidth={1.5} />, progress: 20 },
];

export default function DashboardPage() {
  const [gamification, setGamificationState] = useState<GamificationData>({ xp: 0, badges: [], quizzesCompleted: [], sectionsVisited: [] });

  useEffect(() => {
    setGamificationState(getGamification());
  }, []);

  const levelInfo = getLevelFromXP(gamification.xp);
  const xpToNext = levelInfo.nextLevelXP - gamification.xp;
  const prevLevelXP = levelInfo.level === 1 ? 0 : [0, 100, 250, 500, 900][levelInfo.level - 2];
  const levelProgress = Math.min(100, Math.round(((gamification.xp - prevLevelXP) / (levelInfo.nextLevelXP - prevLevelXP)) * 100));

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <LayoutDashboard size={28} strokeWidth={1.5} className="text-nuit" />
        <div>
          <h1 className="text-2xl font-bold text-nuit">Mon tableau de bord</h1>
          <p className="text-sm text-nuit/50">Ma vie en un coup d&apos;oeil</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Roue de vie */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="font-bold text-nuit mb-4">Roue de vie</h2>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#1A1A2E20" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fontWeight: 600, fill: '#1A1A2E99' }} />
              <Radar name="Moi" dataKey="value" stroke="#FF4FA3" fill="#FF4FA3" fillOpacity={0.25} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* XP & Niveau */}
        <div className="bg-white rounded-2xl shadow-sm p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Trophy size={20} strokeWidth={1.5} className="text-soleil" />
              <h2 className="font-bold text-nuit">Mon niveau</h2>
            </div>
            <p className="text-4xl font-extrabold text-nuit">{gamification.xp} XP</p>
            <p className="text-sm text-nuit/50 mt-1">Niveau {levelInfo.level} — {levelInfo.label}</p>
          </div>
          <div className="mt-4">
            <ProgressBar value={levelProgress} color="coral" label={`${xpToNext} XP pour le niveau suivant`} showPercent />
          </div>
          <div className="mt-4">
            <p className="text-sm font-semibold text-nuit/50 mb-2">Badges débloqués</p>
            <div className="flex flex-wrap gap-2">
              {gamification.badges.length === 0 && (
                <span className="text-sm text-nuit/30">Aucun badge encore</span>
              )}
              {gamification.badges.map((badgeId) => {
                const badge = BADGES[badgeId];
                if (!badge) return null;
                return (
                  <Badge key={badgeId} label={badge.label} color="mandarine" icon={<Trophy size={12} strokeWidth={1.5} />} />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Progression par pilier */}
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <h2 className="font-bold text-nuit mb-5">Progression par pilier</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {piliers.map(({ label, href, color, icon, progress }) => (
            <Link key={href} href={href} className="flex items-center gap-3 group">
              <div className={`w-9 h-9 rounded-xl bg-${color}/10 text-${color} flex items-center justify-center shrink-0`}>
                {icon}
              </div>
              <div className="flex-1 min-w-0">
                <ProgressBar value={progress} color={color} label={label} showPercent />
              </div>
              <ChevronRight size={16} strokeWidth={1.5} className="text-nuit/30 group-hover:text-nuit/60 shrink-0" />
            </Link>
          ))}
        </div>
      </div>

      {/* Liens rapides */}
      <div className="grid grid-cols-3 gap-3">
        <Link href="/dashboard/journal" className="bg-white rounded-2xl shadow-sm p-4 flex flex-col items-center gap-2 hover:shadow-md transition-shadow">
          <BookOpen size={22} strokeWidth={1.5} className="text-yoou-rose" />
          <span className="text-sm font-semibold text-nuit text-center">Journal</span>
        </Link>
        <Link href="/dashboard/progression" className="bg-white rounded-2xl shadow-sm p-4 flex flex-col items-center gap-2 hover:shadow-md transition-shadow">
          <TrendingUp size={22} strokeWidth={1.5} className="text-coral" />
          <span className="text-sm font-semibold text-nuit text-center">Progression</span>
        </Link>
        <Link href="/dashboard/alertes" className="bg-white rounded-2xl shadow-sm p-4 flex flex-col items-center gap-2 hover:shadow-md transition-shadow">
          <Bell size={22} strokeWidth={1.5} className="text-mandarine" />
          <span className="text-sm font-semibold text-nuit text-center">Alertes</span>
        </Link>
      </div>
    </div>
  );
}

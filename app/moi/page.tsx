import { User, Brain, Heart, Star, UserCheck } from 'lucide-react';
import PilierCard from '@/components/ui/PilierCard';

const cards = [
  {
    title: 'Ma personnalité',
    description: 'Découvre ton archétype et tes traits caractéristiques',
    icon: <Brain size={24} strokeWidth={1.5} />,
    href: '/moi/personnalite',
    color: 'yoou-rose',
  },
  {
    title: 'Mes valeurs',
    description: 'Identifie ce qui te tient vraiment à cœur',
    icon: <Heart size={24} strokeWidth={1.5} />,
    href: '/moi/valeurs',
    color: 'yoou-rose',
  },
  {
    title: 'Mes soft skills',
    description: 'Tes compétences humaines prêtes à valoriser',
    icon: <Star size={24} strokeWidth={1.5} />,
    href: '/moi/soft-skills',
    color: 'yoou-rose',
  },
  {
    title: 'Ma carte identité',
    description: 'Ton profil complet en un seul regard',
    icon: <UserCheck size={24} strokeWidth={1.5} />,
    href: '/moi/carte',
    color: 'yoou-rose',
  },
];

export default function MoiPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-2">
        <User size={28} strokeWidth={1.5} className="text-yoou-rose" />
        <h1 className="text-2xl font-bold text-nuit">Moi</h1>
      </div>
      <p className="text-nuit/50 mb-8 ml-11">Explore qui tu es vraiment</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {cards.map((card) => (
          <PilierCard key={card.href} {...card} />
        ))}
      </div>
    </div>
  );
}

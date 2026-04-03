import { Briefcase, Target, FileText, PenLine, Search } from 'lucide-react';
import PilierCard from '@/components/ui/PilierCard';

const cards = [
  { title: 'Quiz métiers', description: 'Découvre 3 familles de métiers qui te correspondent', icon: <Target size={24} strokeWidth={1.5} />, href: '/avenir/quiz-metiers', color: 'coral' },
  { title: 'Mon CV', description: 'Crée et télécharge ton CV professionnel', icon: <FileText size={24} strokeWidth={1.5} />, href: '/avenir/cv', color: 'coral' },
  { title: 'Lettre de motivation', description: '3 templates personnalisables selon ton objectif', icon: <PenLine size={24} strokeWidth={1.5} />, href: '/avenir/lettre-motiv', color: 'coral' },
  { title: 'Agrégateur d\'offres', description: 'Accès direct aux meilleures plateformes d\'emploi', icon: <Search size={24} strokeWidth={1.5} />, href: '/avenir/agregateur', color: 'coral' },
];

export default function AvenirPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-2">
        <Briefcase size={28} strokeWidth={1.5} className="text-coral" />
        <h1 className="text-2xl font-bold text-nuit">Mon avenir</h1>
      </div>
      <p className="text-nuit/50 mb-8 ml-11">Construis ton parcours professionnel</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {cards.map((card) => <PilierCard key={card.href} {...card} />)}
      </div>
    </div>
  );
}

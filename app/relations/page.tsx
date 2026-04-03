import { Users, MessageCircle, Heart, Handshake, Shield } from 'lucide-react';
import PilierCard from '@/components/ui/PilierCard';

const cards = [
  { title: 'Mon style social', description: 'Découvre comment tu communiques avec les autres', icon: <MessageCircle size={24} strokeWidth={1.5} />, href: '/relations/style-social', color: 'mandarine' },
  { title: 'Mes besoins relationnels', description: 'Quiz bienveillant sur tes relations amoureuses', icon: <Heart size={24} strokeWidth={1.5} />, href: '/relations/dating', color: 'mandarine' },
  { title: 'Mes langages de l\'amour', description: 'Les 5 langages de Chapman pour mieux te comprendre', icon: <Handshake size={24} strokeWidth={1.5} />, href: '/relations/love-languages', color: 'mandarine' },
  { title: 'Gestion des conflits', description: 'Ton style de résolution de conflits + conseils', icon: <Shield size={24} strokeWidth={1.5} />, href: '/relations/conflits', color: 'mandarine' },
];

export default function RelationsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-2">
        <Users size={28} strokeWidth={1.5} className="text-mandarine" />
        <h1 className="text-2xl font-bold text-nuit">Relations</h1>
      </div>
      <p className="text-nuit/50 mb-8 ml-11">Comprends comment tu te connectes aux autres</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {cards.map((card) => <PilierCard key={card.href} {...card} />)}
      </div>
    </div>
  );
}

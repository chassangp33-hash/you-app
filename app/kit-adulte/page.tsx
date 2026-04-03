import { BookOpen, Receipt, FileCheck, Shield, Phone, Mic, DollarSign, Network } from 'lucide-react';
import PilierCard from '@/components/ui/PilierCard';

const adminCards = [
  { title: 'Comprendre ma fiche de paie', description: 'Brut, net, cotisations — tout comprendre', icon: <Receipt size={24} strokeWidth={1.5} />, href: '/kit-adulte/admin/fiche-paie', color: 'coral' },
  { title: 'Déclaration d\'impôts', description: 'Checklist et liens officiels impots.gouv.fr', icon: <FileCheck size={24} strokeWidth={1.5} />, href: '/kit-adulte/admin/impots', color: 'coral' },
  { title: 'Demande CAF / APL', description: 'Étapes pour obtenir tes aides au logement', icon: <Shield size={24} strokeWidth={1.5} />, href: '/kit-adulte/admin/caf', color: 'coral' },
  { title: 'Sécurité sociale', description: 'FAQ sur tes droits et remboursements', icon: <BookOpen size={24} strokeWidth={1.5} />, href: '/kit-adulte/admin/secu', color: 'coral' },
];

const coursProCards = [
  { title: 'Passer des appels pro', description: 'Script type pour appels professionnels', icon: <Phone size={24} strokeWidth={1.5} />, href: '/kit-adulte/cours-pro/appels', color: 'coral' },
  { title: 'Réussir son entretien', description: 'Préparation depuis ton profil Yoou', icon: <Mic size={24} strokeWidth={1.5} />, href: '/kit-adulte/cours-pro/entretien', color: 'coral' },
  { title: 'Négocier son salaire', description: 'Fourchettes + script de négociation', icon: <DollarSign size={24} strokeWidth={1.5} />, href: '/kit-adulte/cours-pro/negociation', color: 'coral' },
  { title: 'Développer son réseau', description: 'Templates LinkedIn et stratégie réseau', icon: <Network size={24} strokeWidth={1.5} />, href: '/kit-adulte/cours-pro/reseautage', color: 'coral' },
];

export default function KitAdultePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-2">
        <BookOpen size={28} strokeWidth={1.5} className="text-coral" />
        <h1 className="text-2xl font-bold text-nuit">Kit adulte</h1>
      </div>
      <p className="text-nuit/50 mb-8 ml-11">Tout ce qu&apos;on aurait dû t&apos;apprendre</p>

      <div className="mb-8">
        <h2 className="text-lg font-bold text-nuit mb-4">Admin & Vie pratique</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {adminCards.map((card) => <PilierCard key={card.href} {...card} />)}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-nuit mb-4">Cours pro</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {coursProCards.map((card) => <PilierCard key={card.href} {...card} />)}
        </div>
      </div>
    </div>
  );
}

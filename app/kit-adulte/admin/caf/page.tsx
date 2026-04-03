import { Shield, ExternalLink, CheckCircle } from 'lucide-react';

const ETAPES = [
  { num: '01', label: 'Créer ton espace CAF', desc: 'Rends-toi sur caf.fr et crée ton compte avec ton numéro de sécurité sociale.' },
  { num: '02', label: 'Vérifier ton éligibilité', desc: 'Les APL sont accessibles pour les locataires, colocataires, et résidents en foyer. Le logement doit être ta résidence principale.' },
  { num: '03', label: 'Rassembler les documents', desc: 'Bail de location, RIB, avis de situation CAF du propriétaire, justificatif d\'identité, dernier avis d\'imposition.' },
  { num: '04', label: 'Faire ta demande en ligne', desc: 'Sur caf.fr > "Mes démarches" > "Faire une demande d\'aide au logement". La démarche prend environ 20 minutes.' },
  { num: '05', label: 'Suivre ta demande', desc: 'Tu recevras une confirmation par email. La CAF a 2 à 4 semaines pour traiter ton dossier. Tu peux suivre l\'avancement sur ton espace.' },
  { num: '06', label: 'Recevoir tes APL', desc: 'Les APL sont versées directement à ton propriétaire (tiers payant) ou sur ton compte bancaire selon le mode choisi.' },
];

const LIENS = [
  { label: 'caf.fr — Faire ma demande d\'APL', url: 'https://www.caf.fr/allocataires/aides-et-demarches/droits-et-prestations/se-loger/l-aide-au-logement/faire-une-demande-d-aide-au-logement' },
  { label: 'Simulateur APL CAF', url: 'https://wwwd.caf.fr/wps/portal/caffr/aidesetservices/lesservicesenligne/estimervosdroits/lelogement' },
  { label: 'Numéro de sécurité sociale — Comment l\'obtenir', url: 'https://www.ameli.fr/assure/droits-demarches/vie-personnelle/numero-securite-sociale/numero-securite-sociale' },
];

export default function CafPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Shield size={28} strokeWidth={1.5} className="text-coral" />
        <div>
          <h1 className="text-2xl font-bold text-nuit">CAF & Aides logement</h1>
          <p className="text-sm text-nuit/50">Comment obtenir tes APL étape par étape</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <h2 className="font-bold text-nuit mb-5">Les 6 étapes</h2>
        <div className="flex flex-col gap-5">
          {ETAPES.map((etape) => (
            <div key={etape.num} className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-coral/10 flex items-center justify-center text-coral font-extrabold text-sm shrink-0">{etape.num}</div>
              <div>
                <p className="font-bold text-nuit">{etape.label}</p>
                <p className="text-sm text-nuit/70 font-medium mt-0.5">{etape.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <h2 className="font-bold text-nuit mb-4">Documents nécessaires</h2>
        <div className="flex flex-col gap-2">
          {['Bail de location signé', 'Pièce d\'identité', 'RIB', 'Dernier avis d\'imposition (ou avis de non-imposition)', 'Numéro de sécurité sociale', 'Coordonnées bancaires du propriétaire (si tiers payant)'].map((doc) => (
            <div key={doc} className="flex items-center gap-3">
              <CheckCircle size={16} strokeWidth={1.5} className="text-coral shrink-0" />
              <span className="text-sm font-medium text-nuit/80">{doc}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="font-bold text-nuit mb-4">Liens officiels</h2>
        <div className="flex flex-col gap-3">
          {LIENS.map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-semibold text-coral hover:text-mandarine transition-colors">
              <ExternalLink size={14} strokeWidth={1.5} />
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { FileText, Printer, CheckCircle } from 'lucide-react';
import { getCV, setCV, CVData, getOnboarding } from '@/lib/storage';
import { generateProfile } from '@/lib/profile';
import { unlockBadge, addXP } from '@/lib/gamification';
import CVBuilder from '@/components/cv/CVBuilder';
import CVPreview from '@/components/cv/CVPreview';

const DEFAULT_CV: CVData = {
  prenom: '', poste: '', ville: '', email: '', linkedin: '',
  accroche: '',
  experiences: [],
  formations: [],
  competencesTech: [],
  langues: '', interets: '',
};

export default function CVPage() {
  const [cvData, setCVData] = useState<CVData>(DEFAULT_CV);
  const [softSkills, setSoftSkills] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = getCV();
    if (stored) setCVData(stored);
    const answers = getOnboarding();
    if (answers) {
      const profile = generateProfile(answers);
      setSoftSkills(profile.softSkills);
      if (!stored?.prenom) {
        // Pre-fill with onboarding data
      }
    }
    setMounted(true);
  }, []);

  function handleChange(data: CVData) {
    setCVData(data);
    setSaved(false);
  }

  function handleSave() {
    setCV(cvData);
    unlockBadge('cv_builder');
    addXP(100);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  function handlePrint() {
    window.print();
  }

  if (!mounted) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <FileText size={28} strokeWidth={1.5} className="text-coral" />
          <div>
            <h1 className="text-2xl font-bold text-nuit">Mon CV</h1>
            <p className="text-sm text-nuit/50">Remplis et télécharge ton CV professionnel</p>
          </div>
        </div>
        <div className="flex items-center gap-2 no-print">
          <button
            onClick={handleSave}
            className={`flex items-center gap-2 font-bold rounded-full px-5 py-2.5 text-sm transition-all ${saved ? 'bg-coral/10 text-coral' : 'bg-gradient-to-r from-yoou-rose to-mandarine text-white hover:shadow-md'}`}
          >
            {saved ? <CheckCircle size={16} strokeWidth={1.5} /> : null}
            {saved ? 'Sauvegardé' : 'Sauvegarder'}
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 border-2 border-nuit/10 text-nuit/60 font-bold rounded-full px-5 py-2.5 text-sm hover:border-coral hover:text-coral transition-all"
          >
            <Printer size={16} strokeWidth={1.5} />
            Imprimer / PDF
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 no-print">
        {(['edit', 'preview'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-full font-bold text-sm transition-all ${activeTab === tab ? 'bg-coral text-white' : 'bg-white text-nuit/50 hover:text-nuit border-2 border-nuit/10'}`}
          >
            {tab === 'edit' ? 'Éditer' : 'Aperçu'}
          </button>
        ))}
      </div>

      <div className={activeTab === 'edit' ? 'block' : 'hidden'}>
        <CVBuilder data={cvData} onChange={handleChange} />
      </div>

      <div className={activeTab === 'preview' ? 'block' : 'hidden'}>
        <CVPreview data={cvData} softSkills={softSkills} />
      </div>

      {/* Print view (always rendered but hidden) */}
      <div className="hidden print:block">
        <CVPreview data={cvData} softSkills={softSkills} />
      </div>
    </div>
  );
}

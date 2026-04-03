'use client';

import { useEffect, useState, useCallback } from 'react';
import { getCV, setCV, getOnboarding, CVData } from '@/lib/storage';
import { generateProfile, Profile } from '@/lib/profile';
import CVPreview from '@/components/CVPreview';

const DEFAULT_CV: CVData = {
  prenom: '',
  poste: '',
  ville: '',
  email: '',
  linkedin: '',
  accroche: '',
  experiences: [{ titre: '', entreprise: '', dates: '', description: '' }],
  formations: [{ diplome: '', ecole: '', annee: '' }],
  competencesTech: [],
  langues: '',
  interets: '',
};

type ActiveTab = 'edit' | 'preview';

export default function CVPage() {
  const [cv, setCv] = useState<CVData>(DEFAULT_CV);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>('edit');
  const [tagInput, setTagInput] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedCV = getCV();
    const answers = getOnboarding();

    let profileData: Profile | null = null;
    if (answers) {
      profileData = generateProfile(answers);
      setProfile(profileData);
    }

    if (savedCV) {
      setCv(savedCV);
    } else if (profileData) {
      setCv((prev) => ({
        ...prev,
        accroche: profileData!.paragraphe,
      }));
    }

    setMounted(true);
  }, []);

  const saveCV = useCallback((data: CVData) => {
    setCV(data);
  }, []);

  function update(field: keyof CVData, value: CVData[keyof CVData]) {
    setCv((prev) => {
      const updated = { ...prev, [field]: value };
      saveCV(updated);
      return updated;
    });
  }

  function updateExperience(index: number, field: string, value: string) {
    const updated = cv.experiences.map((exp, i) =>
      i === index ? { ...exp, [field]: value } : exp
    );
    update('experiences', updated);
  }

  function addExperience() {
    update('experiences', [
      ...cv.experiences,
      { titre: '', entreprise: '', dates: '', description: '' },
    ]);
  }

  function removeExperience(index: number) {
    update('experiences', cv.experiences.filter((_, i) => i !== index));
  }

  function updateFormation(index: number, field: string, value: string) {
    const updated = cv.formations.map((form, i) =>
      i === index ? { ...form, [field]: value } : form
    );
    update('formations', updated);
  }

  function addFormation() {
    update('formations', [...cv.formations, { diplome: '', ecole: '', annee: '' }]);
  }

  function removeFormation(index: number) {
    update('formations', cv.formations.filter((_, i) => i !== index));
  }

  function handleTagKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      const newTag = tagInput.trim();
      if (!cv.competencesTech.includes(newTag)) {
        update('competencesTech', [...cv.competencesTech, newTag]);
      }
      setTagInput('');
    }
  }

  function removeTag(tag: string) {
    update('competencesTech', cv.competencesTech.filter((t) => t !== tag));
  }

  function handlePrint() {
    window.print();
  }

  if (!mounted) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="animate-pulse text-nuit/40 font-semibold">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Header page */}
      <div className="flex items-center justify-between mb-6 no-print">
        <div>
          <h1 className="text-2xl font-extrabold text-nuit">Mon CV</h1>
          <p className="text-sm text-nuit/50">Remplis les champs et prévisualise ton CV en temps réel.</p>
        </div>
        <button
          onClick={handlePrint}
          className="bg-gradient-to-r from-coral to-mandarine text-white font-bold rounded-full px-6 py-3 text-sm hover:shadow-lg transition-all hidden md:block"
        >
          Télécharger en PDF
        </button>
      </div>

      {/* Mobile tabs */}
      <div className="flex md:hidden bg-white rounded-2xl p-1 mb-4 shadow-sm no-print">
        {(['edit', 'preview'] as ActiveTab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 rounded-xl text-sm font-bold transition-all ${
              activeTab === tab
                ? 'bg-coral text-white shadow-sm'
                : 'text-nuit/50 hover:text-nuit'
            }`}
          >
            {tab === 'edit' ? 'Éditer' : 'Aperçu'}
          </button>
        ))}
      </div>

      <div className="flex gap-6">
        {/* Formulaire */}
        <div className={`flex-1 flex flex-col gap-4 no-print ${activeTab === 'preview' ? 'hidden md:flex' : 'flex'}`}>

          {/* Identité */}
          <Section title="Identité">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Prénom" value={cv.prenom} onChange={(v) => update('prenom', v)} placeholder="Camille" />
              <Field label="Poste visé" value={cv.poste} onChange={(v) => update('poste', v)} placeholder="Chargé·e de communication" />
              <Field label="Ville" value={cv.ville} onChange={(v) => update('ville', v)} placeholder="Paris" />
              <Field label="Email" value={cv.email} onChange={(v) => update('email', v)} placeholder="camille@email.com" type="email" />
              <Field label="LinkedIn" value={cv.linkedin} onChange={(v) => update('linkedin', v)} placeholder="linkedin.com/in/camille" className="sm:col-span-2" />
            </div>
          </Section>

          {/* Accroche */}
          <Section title="Accroche">
            <textarea
              value={cv.accroche}
              onChange={(e) => update('accroche', e.target.value)}
              placeholder="Décris-toi en 2-3 phrases. Qui tu es, ce qui te motive, ce que tu apportes..."
              rows={4}
              className="w-full rounded-xl border border-nuit/10 bg-creme px-4 py-3 text-sm text-nuit placeholder:text-nuit/30 focus:outline-none focus:ring-2 focus:ring-coral/40 resize-none"
            />
          </Section>

          {/* Expériences */}
          <Section title="Expériences">
            {cv.experiences.map((exp, i) => (
              <div key={i} className="border border-nuit/10 rounded-2xl p-4 flex flex-col gap-3 relative">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field label="Intitulé du poste" value={exp.titre} onChange={(v) => updateExperience(i, 'titre', v)} placeholder="Stagiaire marketing" />
                  <Field label="Entreprise" value={exp.entreprise} onChange={(v) => updateExperience(i, 'entreprise', v)} placeholder="Acme Corp" />
                  <Field label="Dates" value={exp.dates} onChange={(v) => updateExperience(i, 'dates', v)} placeholder="Juin – Août 2024" className="sm:col-span-2" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-nuit/40 mb-1">Description</label>
                  <textarea
                    value={exp.description}
                    onChange={(e) => updateExperience(i, 'description', e.target.value)}
                    placeholder="Tes missions, réalisations, résultats..."
                    rows={3}
                    className="w-full rounded-xl border border-nuit/10 bg-creme px-4 py-3 text-sm text-nuit placeholder:text-nuit/30 focus:outline-none focus:ring-2 focus:ring-coral/40 resize-none"
                  />
                </div>
                {cv.experiences.length > 1 && (
                  <button
                    onClick={() => removeExperience(i)}
                    className="absolute top-3 right-3 text-nuit/20 hover:text-coral text-xs font-bold transition-colors"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
            <button
              onClick={addExperience}
              className="w-full border-2 border-dashed border-nuit/20 rounded-2xl py-3 text-sm font-semibold text-nuit/40 hover:border-coral hover:text-coral transition-all"
            >
              + Ajouter une expérience
            </button>
          </Section>

          {/* Formations */}
          <Section title="Formations">
            {cv.formations.map((form, i) => (
              <div key={i} className="border border-nuit/10 rounded-2xl p-4 flex flex-col gap-3 relative">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <Field label="Diplôme" value={form.diplome} onChange={(v) => updateFormation(i, 'diplome', v)} placeholder="BTS Communication" className="sm:col-span-2" />
                  <Field label="Année" value={form.annee} onChange={(v) => updateFormation(i, 'annee', v)} placeholder="2024" />
                  <Field label="École" value={form.ecole} onChange={(v) => updateFormation(i, 'ecole', v)} placeholder="Lycée Jean Moulin" className="sm:col-span-3" />
                </div>
                {cv.formations.length > 1 && (
                  <button
                    onClick={() => removeFormation(i)}
                    className="absolute top-3 right-3 text-nuit/20 hover:text-coral text-xs font-bold transition-colors"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
            <button
              onClick={addFormation}
              className="w-full border-2 border-dashed border-nuit/20 rounded-2xl py-3 text-sm font-semibold text-nuit/40 hover:border-coral hover:text-coral transition-all"
            >
              + Ajouter une formation
            </button>
          </Section>

          {/* Compétences tech */}
          <Section title="Compétences">
            <div className="flex flex-wrap gap-2 mb-3">
              {cv.competencesTech.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1 px-3 py-1 rounded-full bg-nuit/5 text-nuit text-xs font-semibold border border-nuit/10"
                >
                  {tag}
                  <button onClick={() => removeTag(tag)} className="text-nuit/30 hover:text-coral ml-1 transition-colors">✕</button>
                </span>
              ))}
            </div>
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagKeyDown}
              placeholder="Tape une compétence et appuie sur Entrée... (ex: Figma, Excel, Python)"
              className="w-full rounded-xl border border-nuit/10 bg-creme px-4 py-3 text-sm text-nuit placeholder:text-nuit/30 focus:outline-none focus:ring-2 focus:ring-coral/40"
            />
          </Section>

          {/* Langues + Intérêts */}
          <Section title="Langues & Centres d'intérêt">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-nuit/40 mb-1">Langues</label>
                <textarea
                  value={cv.langues}
                  onChange={(e) => update('langues', e.target.value)}
                  placeholder="Français (natif), Anglais (B2), Espagnol (A2)"
                  rows={3}
                  className="w-full rounded-xl border border-nuit/10 bg-creme px-4 py-3 text-sm text-nuit placeholder:text-nuit/30 focus:outline-none focus:ring-2 focus:ring-coral/40 resize-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-nuit/40 mb-1">Centres d&apos;intérêt</label>
                <textarea
                  value={cv.interets}
                  onChange={(e) => update('interets', e.target.value)}
                  placeholder="Design graphique, Photographie, Running, Bénévolat..."
                  rows={3}
                  className="w-full rounded-xl border border-nuit/10 bg-creme px-4 py-3 text-sm text-nuit placeholder:text-nuit/30 focus:outline-none focus:ring-2 focus:ring-coral/40 resize-none"
                />
              </div>
            </div>
          </Section>

          {/* Bouton mobile */}
          <button
            onClick={handlePrint}
            className="w-full bg-gradient-to-r from-coral to-mandarine text-white font-bold rounded-full px-6 py-4 text-sm hover:shadow-lg transition-all md:hidden"
          >
            Télécharger en PDF
          </button>
        </div>

        {/* Preview */}
        <div className={`w-full md:w-[50%] lg:w-[45%] flex-shrink-0 ${activeTab === 'edit' ? 'hidden md:block' : 'block'}`}>
          <div className="sticky top-20">
            <CVPreview data={cv} profile={profile} />
          </div>
        </div>
      </div>
    </div>
  );
}

// Composants internes

interface FieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  className?: string;
}

function Field({ label, value, onChange, placeholder, type = 'text', className = '' }: FieldProps) {
  return (
    <div className={className}>
      <label className="block text-xs font-bold text-nuit/40 mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-nuit/10 bg-creme px-4 py-2.5 text-sm text-nuit placeholder:text-nuit/30 focus:outline-none focus:ring-2 focus:ring-coral/40"
      />
    </div>
  );
}

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

function Section({ title, children }: SectionProps) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm flex flex-col gap-4">
      <h2 className="text-sm font-extrabold text-nuit/50 uppercase tracking-widest">{title}</h2>
      {children}
    </div>
  );
}

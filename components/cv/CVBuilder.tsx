'use client';

import { User, Briefcase, GraduationCap, Star, Globe, Heart, FileText, Plus, Trash2 } from 'lucide-react';
import { CVData } from '@/lib/storage';

interface CVBuilderProps {
  data: CVData;
  onChange: (data: CVData) => void;
}

export default function CVBuilder({ data, onChange }: CVBuilderProps) {
  function update(field: keyof CVData, value: CVData[keyof CVData]) {
    onChange({ ...data, [field]: value });
  }

  function addExperience() {
    onChange({ ...data, experiences: [...data.experiences, { titre: '', entreprise: '', dates: '', description: '' }] });
  }

  function updateExperience(i: number, field: string, value: string) {
    const exps = data.experiences.map((e, idx) => idx === i ? { ...e, [field]: value } : e);
    onChange({ ...data, experiences: exps });
  }

  function removeExperience(i: number) {
    onChange({ ...data, experiences: data.experiences.filter((_, idx) => idx !== i) });
  }

  function addFormation() {
    onChange({ ...data, formations: [...data.formations, { diplome: '', ecole: '', annee: '' }] });
  }

  function updateFormation(i: number, field: string, value: string) {
    const fors = data.formations.map((f, idx) => idx === i ? { ...f, [field]: value } : f);
    onChange({ ...data, formations: fors });
  }

  function removeFormation(i: number) {
    onChange({ ...data, formations: data.formations.filter((_, idx) => idx !== i) });
  }

  const inputClass = "w-full border-2 border-nuit/10 rounded-xl px-3 py-2.5 text-nuit font-medium focus:outline-none focus:border-coral transition-colors text-sm";
  const labelClass = "text-xs font-bold text-nuit/50 uppercase tracking-wide mb-1 block";

  return (
    <div className="flex flex-col gap-6">
      {/* Infos personnelles */}
      <section className="bg-white rounded-2xl shadow-sm p-5">
        <div className="flex items-center gap-2 mb-4">
          <User size={18} strokeWidth={1.5} className="text-coral" />
          <h2 className="font-bold text-nuit">Informations personnelles</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>Prénom</label>
            <input className={inputClass} value={data.prenom} onChange={(e) => update('prenom', e.target.value)} placeholder="Ton prénom" />
          </div>
          <div>
            <label className={labelClass}>Poste recherché</label>
            <input className={inputClass} value={data.poste} onChange={(e) => update('poste', e.target.value)} placeholder="Ex: Designer UX" />
          </div>
          <div>
            <label className={labelClass}>Ville</label>
            <input className={inputClass} value={data.ville} onChange={(e) => update('ville', e.target.value)} placeholder="Paris" />
          </div>
          <div>
            <label className={labelClass}>Email</label>
            <input className={inputClass} type="email" value={data.email} onChange={(e) => update('email', e.target.value)} placeholder="ton@email.com" />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>LinkedIn</label>
            <input className={inputClass} value={data.linkedin} onChange={(e) => update('linkedin', e.target.value)} placeholder="linkedin.com/in/tonprofil" />
          </div>
        </div>
      </section>

      {/* Accroche */}
      <section className="bg-white rounded-2xl shadow-sm p-5">
        <div className="flex items-center gap-2 mb-4">
          <FileText size={18} strokeWidth={1.5} className="text-coral" />
          <h2 className="font-bold text-nuit">Accroche</h2>
        </div>
        <textarea
          className={`${inputClass} h-24 resize-none`}
          value={data.accroche}
          onChange={(e) => update('accroche', e.target.value)}
          placeholder="2-3 phrases percutantes qui résument qui tu es et ce que tu cherches..."
        />
      </section>

      {/* Expériences */}
      <section className="bg-white rounded-2xl shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Briefcase size={18} strokeWidth={1.5} className="text-coral" />
            <h2 className="font-bold text-nuit">Expériences</h2>
          </div>
          <button onClick={addExperience} className="flex items-center gap-1 text-xs font-bold text-coral hover:text-mandarine transition-colors">
            <Plus size={14} strokeWidth={2} />
            Ajouter
          </button>
        </div>
        <div className="flex flex-col gap-4">
          {data.experiences.map((exp, i) => (
            <div key={i} className="border-2 border-nuit/5 rounded-xl p-4 relative">
              <button onClick={() => removeExperience(i)} className="absolute top-3 right-3 text-nuit/20 hover:text-coral transition-colors">
                <Trash2 size={14} strokeWidth={1.5} />
              </button>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Titre du poste</label>
                  <input className={inputClass} value={exp.titre} onChange={(e) => updateExperience(i, 'titre', e.target.value)} placeholder="Ex: Stagiaire marketing" />
                </div>
                <div>
                  <label className={labelClass}>Entreprise</label>
                  <input className={inputClass} value={exp.entreprise} onChange={(e) => updateExperience(i, 'entreprise', e.target.value)} placeholder="Nom de l'entreprise" />
                </div>
                <div>
                  <label className={labelClass}>Dates</label>
                  <input className={inputClass} value={exp.dates} onChange={(e) => updateExperience(i, 'dates', e.target.value)} placeholder="Jan 2024 — Juin 2024" />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Description</label>
                  <textarea className={`${inputClass} h-20 resize-none`} value={exp.description} onChange={(e) => updateExperience(i, 'description', e.target.value)} placeholder="Décris tes missions et réalisations..." />
                </div>
              </div>
            </div>
          ))}
          {data.experiences.length === 0 && (
            <p className="text-sm text-nuit/30 font-medium text-center py-4">Clique sur Ajouter pour ta première expérience</p>
          )}
        </div>
      </section>

      {/* Formations */}
      <section className="bg-white rounded-2xl shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <GraduationCap size={18} strokeWidth={1.5} className="text-coral" />
            <h2 className="font-bold text-nuit">Formations</h2>
          </div>
          <button onClick={addFormation} className="flex items-center gap-1 text-xs font-bold text-coral hover:text-mandarine transition-colors">
            <Plus size={14} strokeWidth={2} />
            Ajouter
          </button>
        </div>
        <div className="flex flex-col gap-4">
          {data.formations.map((f, i) => (
            <div key={i} className="border-2 border-nuit/5 rounded-xl p-4 relative">
              <button onClick={() => removeFormation(i)} className="absolute top-3 right-3 text-nuit/20 hover:text-coral transition-colors">
                <Trash2 size={14} strokeWidth={1.5} />
              </button>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className={labelClass}>Diplôme</label>
                  <input className={inputClass} value={f.diplome} onChange={(e) => updateFormation(i, 'diplome', e.target.value)} placeholder="Ex: BTS Communication" />
                </div>
                <div>
                  <label className={labelClass}>Année</label>
                  <input className={inputClass} value={f.annee} onChange={(e) => updateFormation(i, 'annee', e.target.value)} placeholder="2024" />
                </div>
                <div className="sm:col-span-3">
                  <label className={labelClass}>École / Université</label>
                  <input className={inputClass} value={f.ecole} onChange={(e) => updateFormation(i, 'ecole', e.target.value)} placeholder="Nom de l'établissement" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Compétences */}
      <section className="bg-white rounded-2xl shadow-sm p-5">
        <div className="flex items-center gap-2 mb-4">
          <Star size={18} strokeWidth={1.5} className="text-coral" />
          <h2 className="font-bold text-nuit">Compétences techniques</h2>
        </div>
        <label className={labelClass}>Séparées par des virgules</label>
        <input
          className={inputClass}
          value={data.competencesTech.join(', ')}
          onChange={(e) => update('competencesTech', e.target.value.split(',').map((s) => s.trim()).filter(Boolean))}
          placeholder="Ex: Figma, Adobe XD, HTML/CSS, Notion"
        />
      </section>

      {/* Langues & intérêts */}
      <section className="bg-white rounded-2xl shadow-sm p-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Globe size={16} strokeWidth={1.5} className="text-coral" />
              <h2 className="font-bold text-nuit">Langues</h2>
            </div>
            <input className={inputClass} value={data.langues} onChange={(e) => update('langues', e.target.value)} placeholder="Français natif, Anglais B2" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Heart size={16} strokeWidth={1.5} className="text-coral" />
              <h2 className="font-bold text-nuit">Centres d&apos;intérêt</h2>
            </div>
            <input className={inputClass} value={data.interets} onChange={(e) => update('interets', e.target.value)} placeholder="Photographie, musique, bénévolat" />
          </div>
        </div>
      </section>
    </div>
  );
}

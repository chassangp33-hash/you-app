'use client';

import { useEffect, useState } from 'react';
import { Bell, Plus, Trash2 } from 'lucide-react';

interface Alerte {
  id: string;
  label: string;
  date: string;
}

const STORAGE_KEY = 'yoou_alertes';

function getAlertes(): Alerte[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function saveAlertes(alertes: Alerte[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(alertes));
}

export default function AlertesPage() {
  const [alertes, setAlertes] = useState<Alerte[]>([]);
  const [label, setLabel] = useState('');
  const [date, setDate] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setAlertes(getAlertes());
    setMounted(true);
  }, []);

  function handleAdd() {
    if (!label.trim() || !date) return;
    const alerte: Alerte = { id: Date.now().toString(), label: label.trim(), date };
    const updated = [...alertes, alerte].sort((a, b) => a.date.localeCompare(b.date));
    setAlertes(updated);
    saveAlertes(updated);
    setLabel('');
    setDate('');
  }

  function handleDelete(id: string) {
    const updated = alertes.filter((a) => a.id !== id);
    setAlertes(updated);
    saveAlertes(updated);
  }

  if (!mounted) return null;

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Bell size={28} strokeWidth={1.5} className="text-mandarine" />
        <div>
          <h1 className="text-2xl font-bold text-nuit">Mes rappels</h1>
          <p className="text-sm text-nuit/50">Configure tes alertes importantes</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <h2 className="font-bold text-nuit mb-4">Ajouter un rappel</h2>
        <div className="flex flex-col gap-3">
          <input
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="Ex : Déposer ma demande CAF"
            className="w-full border-2 border-nuit/10 rounded-xl px-4 py-3 text-nuit placeholder-nuit/30 font-medium focus:outline-none focus:border-mandarine transition-colors"
          />
          <input
            type="date"
            value={date}
            min={today}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border-2 border-nuit/10 rounded-xl px-4 py-3 text-nuit font-medium focus:outline-none focus:border-mandarine transition-colors"
          />
          <button
            onClick={handleAdd}
            disabled={!label.trim() || !date}
            className="flex items-center gap-2 bg-gradient-to-r from-yoou-rose to-mandarine text-white font-bold rounded-full px-6 py-2.5 text-sm disabled:opacity-40 hover:shadow-md transition-all self-start"
          >
            <Plus size={16} strokeWidth={2} />
            Ajouter
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {alertes.length === 0 && (
          <div className="text-center py-16 text-nuit/30">
            <Bell size={40} strokeWidth={1} className="mx-auto mb-3" />
            <p className="font-medium">Aucun rappel configuré</p>
          </div>
        )}
        {alertes.map((alerte) => {
          const isPast = alerte.date < today;
          return (
            <div key={alerte.id} className={`bg-white rounded-2xl shadow-sm p-5 flex items-center justify-between gap-3 ${isPast ? 'opacity-60' : ''}`}>
              <div className="flex items-center gap-3">
                <Bell size={18} strokeWidth={1.5} className={isPast ? 'text-nuit/30' : 'text-mandarine'} />
                <div>
                  <p className="font-semibold text-nuit">{alerte.label}</p>
                  <p className="text-xs text-nuit/50 mt-0.5">
                    {new Date(alerte.date + 'T00:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                    {isPast && ' — passé'}
                  </p>
                </div>
              </div>
              <button onClick={() => handleDelete(alerte.id)} className="text-nuit/20 hover:text-coral transition-colors shrink-0">
                <Trash2 size={16} strokeWidth={1.5} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

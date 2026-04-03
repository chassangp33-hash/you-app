'use client';

import { useEffect, useState } from 'react';
import { BookOpen, Plus, Trash2 } from 'lucide-react';
import { getJournal, setJournal, JournalEntry } from '@/lib/storage';
import { addXP } from '@/lib/gamification';

export default function JournalPage() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [newContent, setNewContent] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setEntries(getJournal());
    setMounted(true);
  }, []);

  function handleAdd() {
    if (!newContent.trim()) return;
    const entry: JournalEntry = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
      content: newContent.trim(),
    };
    const updated = [entry, ...entries];
    setEntries(updated);
    setJournal(updated);
    addXP(20);
    setNewContent('');
  }

  function handleDelete(id: string) {
    const updated = entries.filter((e) => e.id !== id);
    setEntries(updated);
    setJournal(updated);
  }

  if (!mounted) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <BookOpen size={28} strokeWidth={1.5} className="text-yoou-rose" />
        <div>
          <h1 className="text-2xl font-bold text-nuit">Mon journal</h1>
          <p className="text-sm text-nuit/50">Tes pensées, tes progrès</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <textarea
          value={newContent}
          onChange={(e) => setNewContent(e.target.value)}
          placeholder="Qu'est-ce qui te passe par la tête aujourd'hui ?"
          className="w-full h-32 resize-none border-2 border-nuit/10 rounded-xl p-4 text-nuit placeholder-nuit/30 font-medium focus:outline-none focus:border-yoou-rose transition-colors"
        />
        <button
          onClick={handleAdd}
          disabled={!newContent.trim()}
          className="mt-3 flex items-center gap-2 bg-gradient-to-r from-yoou-rose to-mandarine text-white font-bold rounded-full px-6 py-2.5 text-sm disabled:opacity-40 hover:shadow-md transition-all"
        >
          <Plus size={16} strokeWidth={2} />
          Enregistrer
        </button>
      </div>

      <div className="flex flex-col gap-4">
        {entries.length === 0 && (
          <div className="text-center py-16 text-nuit/30">
            <BookOpen size={40} strokeWidth={1} className="mx-auto mb-3" />
            <p className="font-medium">Pas encore d&apos;entrées. Commence à écrire !</p>
          </div>
        )}
        {entries.map((entry) => (
          <div key={entry.id} className="bg-white rounded-2xl shadow-sm p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <p className="text-xs font-semibold text-nuit/40 mb-2">{entry.date}</p>
                <p className="text-nuit font-medium whitespace-pre-wrap">{entry.content}</p>
              </div>
              <button
                onClick={() => handleDelete(entry.id)}
                className="text-nuit/20 hover:text-coral transition-colors shrink-0 mt-0.5"
              >
                <Trash2 size={16} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

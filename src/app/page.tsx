"use client";
import React, { useState } from 'react';
import { translations } from '@/lib/i18n';
import { calculateLevel, getProgress } from '@/lib/xp-engine';
import { Mic, Globe, Award, Heart } from 'lucide-react';

export default function Home() {
  const [lang, setLang] = useState<'fr' | 'en'>('fr');
  const [xp, setXp] = useState(1200);
  const [isListening, setIsListening] = useState(false);
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans">
      <nav className="flex justify-between items-center max-w-4xl mx-auto mb-12">
        <h1 className="text-2xl font-black text-blue-700 uppercase tracking-tighter">{t.hero.title}</h1>
        <button onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')} className="bg-white px-4 py-2 rounded-full shadow-sm font-bold text-xs uppercase tracking-widest border border-slate-200 hover:bg-slate-50 transition-all">
          <Globe size={14} className="inline mr-2"/> {lang}
        </button>
      </nav>

      <main className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
        <div className="bg-white p-12 rounded-[3rem] shadow-xl border border-blue-50 flex flex-col items-center justify-center min-h-[400px]">
          <button 
            onClick={() => setIsListening(!isListening)}
            className={`p-12 rounded-full transition-all duration-500 ${isListening ? 'bg-red-500 animate-pulse ring-8 ring-red-100' : 'bg-blue-600 shadow-xl shadow-blue-200'}`}
          >
            <Mic size={48} color="white" />
          </button>
          <p className="mt-8 text-2xl font-black text-slate-800 tracking-tight">{isListening ? t.voice.active : t.voice.idle}</p>
        </div>

        <div className="space-y-6">
          <div className="bg-indigo-900 text-white p-8 rounded-[3rem] shadow-2xl relative overflow-hidden">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] opacity-60 mb-6">{t.xp.title}</h2>
            <div className="text-6xl font-black mb-4">{xp} <span className="text-xl opacity-40">XP</span></div>
            <div className="h-4 bg-white/10 rounded-full overflow-hidden border border-white/5">
              <div className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 transition-all duration-1000" style={{ width: `${getProgress(xp)}%` }}></div>
            </div>
            <p className="mt-4 text-sm font-bold opacity-70 italic">Niveau {calculateLevel(xp)} — {Math.round(getProgress(xp))}% vers le prochain palier</p>
            <div className="grid grid-cols-2 gap-3 mt-8">
              <button onClick={() => setXp(x => x + 15)} className="bg-white/10 hover:bg-white/20 p-4 rounded-2xl border border-white/10 transition-all text-xs font-bold flex flex-col items-center gap-2">
                <Heart size={18} className="text-pink-400"/> {t.xp.gratitude}
              </button>
              <button onClick={() => setXp(x => x + 50)} className="bg-white/10 hover:bg-white/20 p-4 rounded-2xl border border-white/10 transition-all text-xs font-bold flex flex-col items-center gap-2">
                <Award size={18} className="text-blue-300"/> {t.xp.meeting}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

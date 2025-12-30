import React from 'react';
import { Achievement } from '../types.ts';

interface AchievementScreenProps {
  t: any;
  onBack: () => void;
}

const ALL_POSSIBLE_ACHIEVEMENTS = [
  { id: 'start', icon: '🚩' },
  { id: 'bronze', icon: '🥉' },
  { id: 'silver', icon: '🥈' },
  { id: 'gold', icon: '🥇' },
  { id: 'diamond', icon: '💎' },
  { id: 'platinum', icon: '🟣' },
  { id: 'master', icon: '👑' },
  { id: 'infinite', icon: '🌀' },
  { id: 'god', icon: '🌌' },
  { id: 'new_record', icon: '🚀' }
];

const AchievementScreen: React.FC<AchievementScreenProps> = ({ t, onBack }) => {
  const saved = localStorage.getItem('cf-achievements');
  const unlocked: Achievement[] = saved ? JSON.parse(saved) : [];
  const unlockedMap = new Map(unlocked.map(a => [a.id, a]));

  return (
    <div className="absolute inset-0 bg-slate-950 z-[150] flex flex-col p-6 overflow-y-auto custom-scrollbar animate-in slide-in-from-right duration-500">
      <div className="max-w-4xl mx-auto w-full">
        <header className="flex items-center justify-between mb-8 sticky top-0 bg-slate-950 py-4 z-10 border-b border-white/10">
          <h2 className="text-white font-orbitron text-2xl md:text-3xl font-black tracking-tighter uppercase">
            {t.achievements_title}
          </h2>
          <button 
            onClick={onBack}
            className="p-3 bg-slate-900 hover:bg-slate-800 text-white font-orbitron text-xs rounded-xl border border-white/10 transition-all active:scale-95"
          >
            VOLTAR
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-12">
          {ALL_POSSIBLE_ACHIEVEMENTS.map(pa => {
            const data = unlockedMap.get(pa.id);
            const isUnlocked = !!data;
            const achInfo = t.ach_list[pa.id] || { name: pa.id, desc: '' };
            
            return (
              <div 
                key={pa.id}
                className={`p-5 rounded-2xl border-2 transition-all flex items-center gap-5 
                  ${isUnlocked 
                    ? 'bg-slate-900 border-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,0.15)]' 
                    : 'bg-slate-900/40 border-slate-800 opacity-60'
                  }`}
              >
                {/* Medal/Trophy Container */}
                <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl shrink-0 transition-transform duration-500
                  ${isUnlocked 
                    ? 'bg-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.4)] animate-pulse scale-110' 
                    : 'bg-slate-800/50 opacity-30 grayscale-[0.5] scale-90'
                  }`}>
                  {pa.icon}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className={`font-orbitron font-bold text-sm uppercase tracking-tighter ${isUnlocked ? 'text-white' : 'text-slate-500'}`}>
                      {achInfo.name}
                    </h4>
                    {!isUnlocked && <span className="text-[10px]">🔒</span>}
                  </div>
                  <p className="text-slate-500 text-[11px] leading-tight mb-2">
                    {achInfo.desc}
                  </p>
                  {isUnlocked && (
                    <div className="flex items-center gap-3 text-[9px] font-orbitron uppercase tracking-widest text-cyan-500/80">
                      <span>Score: {data.score}</span>
                      <span>•</span>
                      <span>{new Date(data.unlockedAt).toLocaleDateString()}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AchievementScreen;
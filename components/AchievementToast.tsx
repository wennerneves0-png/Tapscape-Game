import React, { useEffect } from 'react';
import { Achievement } from '../types.ts';

interface AchievementToastProps {
  achievement: Achievement;
  t: any;
  onClose: () => void;
}

const AchievementToast: React.FC<AchievementToastProps> = ({ achievement, t, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 4500);
    return () => clearTimeout(timer);
  }, [onClose]);

  const achInfo = t.ach_list[achievement.id] || { name: achievement.name, desc: achievement.description };

  return (
    <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[300] w-full max-sm px-4 animate-in slide-in-from-top-10 duration-700">
      <div className="bg-slate-900/95 backdrop-blur-2xl border-2 border-yellow-500/60 rounded-3xl p-5 flex items-center gap-5 shadow-[0_0_40px_rgba(234,179,8,0.3)] ring-1 ring-white/10">
        <div className="text-4xl filter drop-shadow-[0_0_10px_rgba(234,179,8,0.8)] animate-pulse">🏆</div>
        <div className="flex-1">
          <p className="text-yellow-500 font-orbitron text-[11px] uppercase tracking-[0.2em] font-black leading-none mb-1.5">
            {t.achievement_unlocked}
          </p>
          <h4 className="text-white font-orbitron font-black text-lg uppercase tracking-tighter leading-tight">
            {achInfo.name}
          </h4>
          <p className="text-slate-400 text-[12px] leading-tight font-medium">
            {achInfo.desc}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AchievementToast;
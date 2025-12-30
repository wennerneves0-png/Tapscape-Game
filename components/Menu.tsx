import React, { useState } from 'react';
import { GameMode, Achievement } from '../types.ts';
import { getMedalInfo } from '../App.tsx';

interface MenuProps {
  onStart: (mode: GameMode) => void;
  onOpenAchievements: () => void;
  playerName: string;
  isNameSaved: boolean;
  onSaveName: (name: string) => void;
  t: any;
}

const Menu: React.FC<MenuProps> = ({ onStart, onOpenAchievements, playerName, isNameSaved, onSaveName, t }) => {
  const [localName, setLocalName] = useState(playerName);

  const getHighScore = (mode: GameMode) => {
    const saved = localStorage.getItem(`cf-best-${mode}`);
    return saved ? parseInt(saved, 10) : 0;
  };

  const getAchievementsCount = () => {
    const saved = localStorage.getItem('cf-achievements');
    const list: Achievement[] = saved ? JSON.parse(saved) : [];
    return list.length;
  };

  const renderModeButton = (mode: GameMode, label: string, desc: string, bgColor: string) => {
    const score = getHighScore(mode);
    const medal = getMedalInfo(score);
    
    return (
      <button 
        onClick={(e) => { e.stopPropagation(); onStart(mode); }}
        className={`group relative p-4 ${bgColor} rounded-xl transition-all hover:scale-[1.02] active:scale-95 flex justify-between items-center border border-white/10 shadow-lg`}
      >
        <div className="text-left flex items-center gap-3">
          {medal && <div className="text-2xl drop-shadow-md">{medal.icon}</div>}
          <div>
            <span className="block font-orbitron font-black text-lg text-white uppercase leading-none">{label}</span>
            <span className="text-[9px] text-white/60 font-orbitron uppercase tracking-wider">{desc}</span>
          </div>
        </div>
        <div className="text-right">
          <span className="text-white/40 font-orbitron text-[9px] block uppercase">{t.best_label}</span>
          <span className="font-orbitron font-bold text-white text-xl leading-none">{score}</span>
        </div>
      </button>
    );
  };

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center animate-in fade-in slide-in-from-bottom-10 duration-500 z-30 overflow-y-auto custom-scrollbar">
      <div className="mb-8">
        <h1 className="text-white font-orbitron text-5xl md:text-8xl font-black tracking-tighter mb-2 leading-tight">
          CLIQUE <span className="text-red-500">&</span> FUGA
        </h1>
        <div className="w-32 h-1 bg-red-600 mx-auto rounded-full" />
      </div>

      {!isNameSaved ? (
        <div className="w-full max-w-xs md:max-w-md animate-in fade-in zoom-in duration-300">
          <p className="text-slate-400 text-base md:text-lg mb-6 font-light">
            {t.nick_instruction}
          </p>
          <div className="flex flex-col gap-3">
            <input 
              type="text" 
              placeholder={t.nick_placeholder}
              value={localName}
              onChange={(e) => setLocalName(e.target.value.substring(0, 10))}
              className="w-full bg-black border border-slate-700 rounded-xl p-4 text-center font-orbitron text-white text-lg outline-none focus:border-red-500 transition-all shadow-[0_0_15px_rgba(255,0,0,0.1)]"
            />
            <button 
              onClick={(e) => { e.stopPropagation(); onSaveName(localName); }}
              className="w-full py-4 bg-red-600 hover:bg-red-500 text-white font-orbitron font-bold rounded-xl transition-all shadow-lg active:scale-95 text-sm uppercase tracking-widest"
            >
              {t.save_nick}
            </button>
          </div>
        </div>
      ) : (
        <div className="animate-in fade-in slide-in-from-top-4 duration-500 w-full max-w-sm">
          <div className="mb-8 flex flex-col items-center">
            <span className="text-slate-500 font-orbitron text-[10px] uppercase tracking-[0.3em]">{t.agent_label}</span>
            <span className="text-cyan-400 font-orbitron text-2xl font-bold">{playerName}</span>
            
            <div className="flex items-center gap-2 mt-2">
              <button 
                onClick={(e) => { e.stopPropagation(); onOpenAchievements(); }}
                className="text-[10px] bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 px-3 py-1 rounded-full font-orbitron uppercase text-cyan-400 transition-all active:scale-95"
              >
                🏆 {getAchievementsCount()} Conquistas
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); localStorage.removeItem('player-name'); window.location.reload(); }} 
                className="text-[9px] text-slate-600 hover:text-slate-400 font-orbitron uppercase transition-colors"
              >
                {t.change_profile}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3 w-full">
            {renderModeButton(GameMode.PRINCIPIANTE, 'Principiante', t.mode_beginner_desc, 'bg-emerald-600/90 hover:bg-emerald-500')}
            {renderModeButton(GameMode.CAOTICO, 'Caótico', t.mode_chaotic_desc, 'bg-orange-600/90 hover:bg-orange-500')}
            {renderModeButton(GameMode.EXPERT, 'Expert', t.mode_expert_desc, 'bg-red-700/90 hover:bg-red-600')}
          </div>
        </div>
      )}

      <div className="mt-8 text-slate-600 text-[9px] font-orbitron tracking-widest uppercase opacity-50">
        Não clique nos impostores • Mantenha o foco
      </div>
    </div>
  );
};

export default Menu;
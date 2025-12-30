import React, { useEffect, useState } from 'react';
import { GoogleGenAI, GenerateContentResponse } from '@google/genai';
import { GameMode } from '../types.ts';
import { getMedalInfo } from '../App.tsx';

interface GameOverProps {
  score: number;
  mode: GameMode;
  t: any;
  continueCount: number;
  onRestart: () => void;
  onContinue: () => void;
  onGoToMenu: () => void;
}

const GameOver: React.FC<GameOverProps> = ({ score, mode, t, continueCount, onRestart, onContinue, onGoToMenu }) => {
  const [aiCoachMsg, setAiCoachMsg] = useState(t.default_coach);
  const best = parseInt(localStorage.getItem(`cf-best-${mode}`) || '0');
  const medal = getMedalInfo(score);
  const chancesLeft = 3 - continueCount;

  useEffect(() => {
    let isMounted = true;
    
    const fetchWithRetry = async (fn: () => Promise<GenerateContentResponse>, retries = 2, delay = 2000): Promise<GenerateContentResponse> => {
      try {
        return await fn();
      } catch (error: any) {
        const isQuotaError = error?.message?.includes('429') || error?.status === 429 || error?.code === 429;
        if (retries > 0 && isQuotaError) {
          await new Promise(resolve => setTimeout(resolve, delay));
          return fetchWithRetry(fn, retries - 1, delay * 2);
        }
        throw error;
      }
    };

    const getAiComment = async () => {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await fetchWithRetry(() => 
          ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: t.ai_prompt(score, mode, best)
          })
        );
        
        const text = response.text;
        if (isMounted && text) {
          setAiCoachMsg(text.trim());
        }
      } catch (e) {
        if (isMounted) {
          setAiCoachMsg(t.default_coach);
        }
      }
    };
    
    getAiComment();
    return () => { isMounted = false; };
  }, [score, mode, best, t]);

  return (
    <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-xl flex items-center justify-center z-[100] p-6 animate-in fade-in zoom-in duration-300">
      <div className="max-w-lg w-full text-center space-y-6 flex flex-col items-center">
        <h2 className="text-white font-orbitron text-5xl md:text-6xl font-black tracking-tighter uppercase leading-none drop-shadow-lg">{t.game_over}</h2>
        
        <p className="text-slate-400 italic text-sm px-8 min-h-[3em] flex items-center justify-center max-w-md">
          {aiCoachMsg}
        </p>

        {medal && (
          <div className="flex flex-col items-center animate-in zoom-in delay-200 duration-700 bg-white/5 p-8 rounded-full aspect-square justify-center border border-white/10 shadow-[0_0_50px_rgba(255,255,255,0.05)]">
            <span className="text-slate-500 font-orbitron text-[9px] uppercase tracking-[0.4em] mb-2 font-black">{t.medal_label}</span>
            <div className={`text-7xl mb-1 ${medal.glow} animate-pulse`}>{medal.icon}</div>
            <span className={`font-orbitron font-black text-2xl uppercase tracking-tighter ${medal.color}`}>{medal.name}</span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 w-full">
          <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl">
            <span className="block text-slate-500 text-[10px] font-orbitron uppercase tracking-widest font-black">{t.score_label}</span>
            <span className="text-white text-5xl font-orbitron font-black leading-none">{score}</span>
          </div>
          <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl">
            <span className="block text-slate-500 text-[10px] font-orbitron uppercase tracking-widest font-black">{t.best_label}</span>
            <span className="text-white text-5xl font-orbitron font-black leading-none">{best}</span>
          </div>
        </div>

        <div className="space-y-4 flex flex-col items-center w-full">
          {chancesLeft > 0 && score > 0 ? (
            <div className="w-full space-y-3">
              <button 
                onClick={onContinue}
                className="w-full py-6 bg-orange-600 hover:bg-orange-500 text-white font-orbitron font-black rounded-2xl text-[10px] md:text-xs px-4 uppercase tracking-tighter shadow-[0_0_30px_rgba(249,115,22,0.5)] transition-all active:scale-95 animate-pulse"
              >
                {t.continue_mission}
              </button>
              <div className="flex items-center justify-center gap-2">
                <div className="h-px w-8 bg-slate-800"></div>
                <p className="text-[10px] font-orbitron uppercase text-slate-500 tracking-[0.2em] font-black">
                  {t.chances_label} {chancesLeft} / 3
                </p>
                <div className="h-px w-8 bg-slate-800"></div>
              </div>
            </div>
          ) : score > 0 && (
            <div className="py-4 px-6 bg-red-900/20 border border-red-500/30 rounded-2xl">
              <p className="text-[11px] font-orbitron uppercase text-red-500 font-black tracking-widest">
                ⚠ {t.limit_reached}
              </p>
            </div>
          )}
          
          <button 
            onClick={onRestart}
            className="w-full py-5 bg-red-600 hover:bg-red-500 text-white font-orbitron font-black rounded-2xl text-sm uppercase tracking-[0.3em] shadow-xl transition-all active:scale-95"
          >
            {t.restart_mission}
          </button>
          
          <button 
            onClick={onGoToMenu}
            className="w-full py-4 bg-slate-800/50 hover:bg-slate-700/50 text-slate-400 font-orbitron font-bold rounded-2xl text-[10px] uppercase tracking-[0.2em] transition-all border border-slate-700/50"
          >
            {t.back_to_menu}
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameOver;
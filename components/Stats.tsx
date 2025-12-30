
import React from 'react';

interface StatsProps {
  score: number;
  timeLeft: number;
  maxTime: number;
  playerName: string;
  t: any;
}

const Stats: React.FC<StatsProps> = ({ score, timeLeft, maxTime, playerName, t }) => {
  const percentage = (timeLeft / maxTime) * 100;
  
  const getBarColor = () => {
    if (percentage < 30) return 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.8)]';
    if (percentage < 60) return 'bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.6)]';
    return 'bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.6)]';
  };

  return (
    <div className="absolute top-0 left-0 w-full z-40 pointer-events-none p-4 md:p-8 pt-[calc(1rem+env(safe-area-inset-top))]">
      <div className="flex flex-col items-center w-full relative">
        
        {/* Central Score: Destaque máximo conforme solicitado */}
        <div className="flex flex-col items-center mb-2">
          <span className="text-cyan-500/60 text-[11px] font-orbitron tracking-[0.4em] uppercase font-black">{t.score_label}</span>
          <div className="text-white text-7xl md:text-9xl font-orbitron font-black drop-shadow-[0_0_25px_rgba(255,255,255,0.3)] leading-none -mt-1">
            {score}
          </div>
          <span className="text-slate-500 text-[10px] font-orbitron uppercase tracking-widest mt-1 font-bold opacity-60">
            OPERADOR: {playerName || 'REC_00'}
          </span>
        </div>

        {/* Info Bar (Time & Progress) */}
        <div className="w-full max-w-2xl mt-4">
          <div className="flex justify-between items-end mb-1 px-1">
            <span className="text-red-500/70 text-[10px] font-orbitron tracking-widest uppercase font-black">{t.time_label}</span>
            <div className="text-white text-2xl md:text-3xl font-orbitron font-bold tabular-nums drop-shadow-sm">
              {(timeLeft / 1000).toFixed(2)}s
            </div>
          </div>
          
          <div className="w-full h-3 bg-slate-900/90 rounded-full overflow-hidden border border-slate-800 backdrop-blur-md shadow-2xl">
            <div 
              className={`h-full transition-all duration-75 ease-linear ${getBarColor()}`}
              style={{ width: `${Math.max(0, percentage)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;

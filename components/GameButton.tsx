import React from 'react';
import { Position } from '../types.ts';

interface GameButtonProps {
  position: Position;
  scale: number;
  isCorrect: boolean;
  t: any;
  onClick: (e: React.MouseEvent) => void;
}

const GameButton: React.FC<GameButtonProps> = ({ position, scale, isCorrect, t, onClick }) => {
  const buttonStyle = isCorrect 
    ? 'bg-[#bf360c] border-[#ff5722] shadow-[0_4px_0_#870000] active:shadow-none' 
    : 'bg-[#ff8f00] border-[#ffb300] shadow-[0_4px_0_#c56000] active:shadow-none';

  return (
    <button
      onClick={onClick}
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: `translate(-50%, -50%) scale(${scale})`,
      }}
      className={`absolute px-4 py-2.5 md:px-6 md:py-3.5 rounded-xl border-2 transition-all duration-100 ease-out active:translate-y-1 group overflow-hidden z-10 ${buttonStyle}`}
    >
      <div className="relative z-10 flex flex-col items-center justify-center whitespace-nowrap">
        <span className="font-orbitron font-black text-white text-sm md:text-base tracking-tight uppercase drop-shadow-sm">
          {isCorrect ? t.click_btn : t.no_btn}
        </span>
      </div>
      
      {isCorrect && (
        <div className="absolute inset-0 bg-white/5 animate-pulse pointer-events-none" />
      )}
      
      <div className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-200" />
    </button>
  );
};

export default GameButton;
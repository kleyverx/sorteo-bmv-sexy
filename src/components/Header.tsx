import React from 'react';
import type { RaffleConfig } from '../types/raffle';
import { Sparkles, Trophy } from 'lucide-react';

interface HeaderProps {
  config: RaffleConfig;
  availableCount: number;
  totalCount: number;
}

export const Header: React.FC<HeaderProps> = ({ config, availableCount, totalCount }) => {
  return (
    <header className="relative flex flex-col items-center justify-center text-center pt-3 pb-2 z-10">
      {/* Top Small Tag */}
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/40 border border-raffa-cyan/40 text-xs font-semibold text-raffa-cyan shadow-sm backdrop-blur-md mb-1">
        <Sparkles className="w-3.5 h-3.5 text-raffa-cyan animate-pulse" />
        <span className="tracking-wider uppercase">Sorteo 100% Aleatorio</span>
        <span className="w-1.5 h-1.5 rounded-full bg-raffa-cyan animate-ping" />
      </div>

      {/* Main Title Container */}
      <div className="relative inline-block my-1 select-none">
        {/* BIG WHITE BOLD HEADLINE */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight uppercase text-white drop-shadow-[0_6px_15px_rgba(0,0,0,0.85)] leading-none font-display">
          {config.title || 'GRAN RIFA'}
        </h1>

        {/* Script Badge Overlay (BMV Sexy) */}
        {config.subtitle && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-[-6deg] z-20 pointer-events-none">
            <span className="font-delight text-2xl sm:text-4xl md:text-5xl font-bold text-raffa-hotpink bg-black/70 px-4 py-0.5 rounded-2xl border border-raffa-hotpink/80 shadow-neon-pink whitespace-nowrap text-shadow-pink block">
              {config.subtitle}
            </span>
          </div>
        )}
      </div>

      {/* Counter Summary Pills */}
      <div className="flex items-center gap-2 mt-2 text-xs sm:text-sm font-medium">
        <span className="px-3 py-1 rounded-lg bg-black/35 border border-white/20 text-white/90 backdrop-blur-sm">
          Total: <strong className="text-white font-bold">{totalCount}</strong> números
        </span>
        <span className="px-3 py-1 rounded-lg bg-emerald-950/40 border border-emerald-400/40 text-emerald-300 backdrop-blur-sm flex items-center gap-1">
          <Trophy className="w-3.5 h-3.5 text-emerald-400" />
          Disponibles: <strong className="font-bold">{availableCount}</strong>
        </span>
      </div>
    </header>
  );
};


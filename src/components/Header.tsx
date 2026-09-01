import React from 'react';
import type { RaffleConfig } from '../types/raffle';
import { Trophy } from 'lucide-react';
import { BmvLogo } from './BmvLogo';

interface HeaderProps {
  config: RaffleConfig;
  availableCount: number;
  totalCount: number;
}

export const Header: React.FC<HeaderProps> = ({ config, availableCount, totalCount }) => {
  return (
    <header className="relative flex flex-col items-center justify-center text-center pt-2 pb-2 z-10 w-full">
      {/* 1. Official BMV Sexy SVG Logo */}
      <div className="flex items-center justify-center mt-3 mb-1 w-full">
        <BmvLogo className="w-64 sm:w-80 md:w-[26rem]" />
      </div>

      {/* 2. Below the BMV Logo: GRAN RIFA headline */}
      <div className="relative inline-block mt-1 mb-2 select-none">
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight sm:tracking-wide uppercase text-white drop-shadow-[0_6px_20px_rgba(0,0,0,0.95)] leading-none font-display">
          {config.title || 'GRAN RIFA'}
        </h1>
        {/* Subtle glowing accent underline */}
        <div className="h-1 w-24 sm:w-36 mx-auto mt-2 rounded-full bg-gradient-to-r from-transparent via-raffa-cyan to-transparent shadow-[0_0_12px_#5fbca4]" />
      </div>

      {/* Counter Summary Pills */}
      <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm font-medium">
        <span className="px-3 py-1 rounded-lg bg-black/40 border border-white/20 text-white/90 backdrop-blur-sm">
          Total: <strong className="text-white font-bold">{totalCount}</strong> números
        </span>
        <span className="px-3 py-1 rounded-lg bg-emerald-950/50 border border-emerald-400/40 text-emerald-300 backdrop-blur-sm flex items-center gap-1">
          <Trophy className="w-3.5 h-3.5 text-emerald-400" />
          Disponibles: <strong className="font-bold">{availableCount}</strong>
        </span>
      </div>
    </header>
  );
};



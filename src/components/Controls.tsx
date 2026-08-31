import React from 'react';
import { Play, RotateCcw, Settings, History, Volume2, VolumeX, Loader2 } from 'lucide-react';
import type { RaffleStatus } from '../types/raffle';

interface ControlsProps {
  status: RaffleStatus;
  soundEnabled: boolean;
  historyCount: number;
  onStartDraw: () => void;
  onReset: () => void;
  onOpenSettings: () => void;
  onOpenHistory: () => void;
  onToggleSound: () => void;
}

export const Controls: React.FC<ControlsProps> = ({
  status,
  soundEnabled,
  historyCount,
  onStartDraw,
  onReset,
  onOpenSettings,
  onOpenHistory,
  onToggleSound,
}) => {
  const isSpinning = status === 'spinning' || status === 'revealing';

  return (
    <div className="w-full max-w-xl mx-auto px-4 py-3 flex flex-col items-center gap-3 z-10">
      {/* BIG PRIMARY DRAW BUTTON */}
      <button
        onClick={onStartDraw}
        disabled={isSpinning}
        className={`
          w-full py-4 sm:py-5 px-6 rounded-2xl font-black text-lg sm:text-2xl tracking-wide uppercase
          flex items-center justify-center gap-3 transition-all duration-200 transform
          ${isSpinning
            ? 'bg-raffa-hotpink/70 text-white cursor-wait scale-98 shadow-inner'
            : 'bg-gradient-to-r from-raffa-hotpink via-rose-500 to-raffa-vibrant hover:from-pink-500 hover:to-rose-600 active:scale-95 text-white shadow-neon-pink hover:shadow-[0_0_35px_rgba(255,42,133,0.9)]'
          }
        `}
        style={{ fontFamily: '"Acumin Pro Wide", "Acumin Pro", sans-serif' }}
      >
        {isSpinning ? (
          <>
            <Loader2 className="w-7 h-7 animate-spin text-white" />
            <span>¡Sorteando al Azar...!</span>
          </>
        ) : (
          <>
            <Play className="w-7 h-7 fill-white stroke-none" />
            <span>¡SORTEAR GANADOR!</span>
          </>
        )}
      </button>

      {/* SECONDARY TOOLBAR BUTTONS */}
      <div className="flex items-center justify-between w-full gap-2">
        {/* Settings Button */}
        <button
          onClick={onOpenSettings}
          disabled={isSpinning}
          className="flex-1 py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs sm:text-sm font-semibold text-white/90 flex items-center justify-center gap-1.5 transition-all active:scale-95 disabled:opacity-50"
        >
          <Settings className="w-4 h-4 text-raffa-cyan" />
          <span>Ajustes</span>
        </button>

        {/* History Button */}
        <button
          onClick={onOpenHistory}
          disabled={isSpinning}
          className="flex-1 py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs sm:text-sm font-semibold text-white/90 flex items-center justify-center gap-1.5 transition-all active:scale-95 relative disabled:opacity-50"
        >
          <History className="w-4 h-4 text-yellow-300" />
          <span>Ganadores</span>
          {historyCount > 0 && (
            <span className="ml-1 px-1.5 py-0.2 rounded-full bg-raffa-hotpink text-[10px] font-black text-white">
              {historyCount}
            </span>
          )}
        </button>

        {/* Reset Button */}
        <button
          onClick={onReset}
          disabled={isSpinning}
          className="py-2.5 px-3.5 rounded-xl bg-white/10 hover:bg-red-500/20 border border-white/20 hover:border-red-400/40 text-xs sm:text-sm font-semibold text-white/90 flex items-center justify-center gap-1.5 transition-all active:scale-95 disabled:opacity-50"
          title="Reiniciar Números"
        >
          <RotateCcw className="w-4 h-4 text-rose-300" />
          <span className="hidden sm:inline">Reiniciar</span>
        </button>

        {/* Sound Toggle Button */}
        <button
          onClick={onToggleSound}
          className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white/90 transition-all active:scale-95"
          title={soundEnabled ? 'Silenciar sonidos' : 'Activar sonidos'}
        >
          {soundEnabled ? (
            <Volume2 className="w-4 h-4 text-emerald-400" />
          ) : (
            <VolumeX className="w-4 h-4 text-white/40" />
          )}
        </button>
      </div>
    </div>
  );
};


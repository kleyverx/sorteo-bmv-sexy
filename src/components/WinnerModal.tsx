import React, { useState } from 'react';
import type { RaffleItem } from '../types/raffle';
import { Sparkles, Trophy, RotateCcw, Share2, Check, X, PartyPopper } from 'lucide-react';

interface WinnerModalProps {
  winner: RaffleItem | null;
  isOpen: boolean;
  onClose: () => void;
  onNextDraw: () => void;
  onFireConfetti: () => void;
  onFireFireworks: () => void;
}

export const WinnerModal: React.FC<WinnerModalProps> = ({
  winner,
  isOpen,
  onClose,
  onNextDraw,
  onFireConfetti,
  onFireFireworks,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !winner) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`¡El número ganador es el ${winner.value}! 🎉`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access is denied outside HTTPS / without a user gesture.
      alert(`¡El número ganador es el ${winner.value}! 🎉`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      {/* Modal Card */}
      <div className="relative w-full max-w-md rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-raffa-dark via-raffa-bg to-raffa-crimson border-2 border-yellow-400 shadow-neon-gold flex flex-col items-center text-center overflow-hidden">
        {/* Glow ambient */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 bg-yellow-400/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-64 h-64 bg-raffa-cyan/25 rounded-full blur-3xl pointer-events-none" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/80 transition-colors"
          title="Cerrar"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Trophy & Sparkles */}
        <div className="relative mb-3">
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-yellow-500 to-amber-300 flex items-center justify-center shadow-neon-gold animate-bounce-short">
            <Trophy className="w-10 h-10 text-black stroke-[2.5]" />
          </div>
          <Sparkles className="w-6 h-6 text-yellow-300 absolute -top-1 -right-1 animate-ping" />
        </div>

        {/* Header Typography */}
        <p className="text-sm uppercase tracking-widest text-yellow-300 font-bold mb-1 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4" />
          ¡RESULTADO OFICIAL!
          <Sparkles className="w-4 h-4" />
        </p>
        <h2 className="font-delight text-3xl sm:text-4xl text-white drop-shadow-md mb-3">
          ¡Tenemos Ganador!
        </h2>

        {/* BIG WINNER NUMBER DISPLAY */}
        <div className="my-4 relative group">
          <div className="px-8 pt-4 pb-8 rounded-3xl bg-gradient-to-br from-yellow-300 via-amber-400 to-yellow-500 border-4 border-white shadow-[0_0_50px_rgba(255,215,0,0.8)] transform transition-transform hover:scale-105">
            <span
              className="text-6xl sm:text-8xl font-black text-gray-950 tracking-tighter"
              style={{ fontFamily: '"Acumin Pro Wide", "Acumin Pro", sans-serif' }}
            >
              {winner.value}
            </span>
          </div>
          <span className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 px-4 py-0.5 rounded-full bg-black/90 text-yellow-300 text-xs font-bold uppercase tracking-wider border border-yellow-400/50 shadow-md">
            Número Premiado
          </span>
        </div>

        <p className="text-white/90 text-sm mt-3 mb-6 max-w-xs">
          ¡Felicidades al afortunado poseedor del número{' '}
          <strong className="text-yellow-300 text-base">{winner.value}</strong>!
        </p>

        {/* Confetti Triggers Bar */}
        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={onFireConfetti}
            className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white flex items-center gap-1.5 transition-all active:scale-95"
          >
            <PartyPopper className="w-3.5 h-3.5 text-raffa-hotpink" />
            Más Confeti
          </button>
          <button
            onClick={onFireFireworks}
            className="px-3 py-1.5 rounded-xl bg-purple-900/40 hover:bg-purple-800/60 border border-purple-400/40 text-xs font-semibold text-purple-200 flex items-center gap-1.5 transition-all active:scale-95 shadow-sm"
          >
            <span className="text-sm">😈</span>
            Fuegos Diablito
          </button>
        </div>

        {/* Actions Button Row */}
        <div className="w-full flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={() => void handleCopy()}
            className="w-full sm:w-1/2 py-3 px-4 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>¡Copiado!</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4" />
                <span>Compartir</span>
              </>
            )}
          </button>

          <button
            onClick={() => {
              onClose();
              onNextDraw();
            }}
            className="w-full sm:w-1/2 py-3 px-4 rounded-2xl bg-gradient-to-r from-raffa-cyan to-raffa-electric hover:from-[#7ee2ca] hover:to-[#48a890] text-black font-extrabold text-sm flex items-center justify-center gap-2 shadow-neon-blue transition-all active:scale-95"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Siguiente Sorteo</span>
          </button>
        </div>
      </div>
    </div>
  );
};


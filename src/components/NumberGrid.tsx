import React from 'react';
import type { RaffleItem } from '../types/raffle';

interface NumberGridProps {
  items: RaffleItem[];
  currentIndex: number | null;
  status: string;
  onToggleMark: (id: number) => void;
}

export const NumberGrid: React.FC<NumberGridProps> = ({
  items,
  currentIndex,
  status,
  onToggleMark,
}) => {
  // Compute column class based on count
  const isLargeSet = items.length > 50;
  const gridColsClass = isLargeSet
    ? 'grid-cols-5 sm:grid-cols-8 md:grid-cols-10'
    : 'grid-cols-5'; // Default 5 columns just like the flyer

  return (
    <div className="w-full max-w-xl mx-auto px-3 sm:px-4 py-2 z-10">
      <div className="relative rounded-3xl p-3 sm:p-5 glass-panel border border-white/20 shadow-2xl backdrop-blur-xl">
        {/* Subtle decorative inner corner glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-raffa-hotpink/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-raffa-cyan/20 rounded-full blur-2xl pointer-events-none" />

        {/* Grid layout */}
        <div className={`grid ${gridColsClass} gap-2 sm:gap-3 relative z-10`}>
          {items.map((item, index) => {
            const isActive = currentIndex === index;
            const isWinner = item.isWinner;
            const isDrawn = item.isDrawn;

            return (
              <button
                key={item.id}
                onClick={() => onToggleMark(item.id)}
                disabled={status === 'spinning'}
                title={`Número ${item.value}${isDrawn ? ' (Marcado/Sorteado)' : ''}`}
                className={`
                  relative aspect-square rounded-2xl flex flex-col items-center justify-center
                  transition-all duration-150 select-none group
                  ${isActive
                    ? 'scale-110 z-30 bg-gradient-to-br from-raffa-cyan via-white to-raffa-electric border-2 border-white shadow-neon-blue'
                    : isWinner
                    ? 'bg-gradient-to-br from-yellow-300 via-amber-400 to-yellow-600 border-2 border-yellow-200 shadow-neon-gold z-20 scale-105'
                    : isDrawn
                    ? 'bg-black/40 border border-white/10 opacity-70'
                    : 'glass-tile hover:border-raffa-cyan/60 hover:bg-white/15 active:scale-95'
                  }
                  ${isDrawn ? 'tile-strikethrough' : ''}
                `}
              >
                {/* Active Indicator Pulse Ring */}
                {isActive && (
                  <span className="absolute -inset-1 rounded-2xl bg-raffa-cyan/60 blur-sm animate-ping pointer-events-none" />
                )}

                {/* Number Content */}
                <span
                  className={`
                    font-black tracking-tight leading-none text-center transition-all
                    ${items.length > 50 ? 'text-base sm:text-xl' : 'text-2xl sm:text-4xl'}
                    ${isActive
                      ? 'text-gray-900 font-extrabold scale-110'
                      : isWinner
                      ? 'text-black font-extrabold'
                      : isDrawn
                      ? 'text-white/40 line-through'
                      : 'text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-[#5fbca4] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]'
                    }
                  `}
                  style={{
                    fontFamily: '"Acumin Pro Wide", "Acumin Pro", "Montserrat", sans-serif',
                    textShadow: isActive ? 'none' : isWinner ? '0 0 10px rgba(255,255,255,0.8)' : undefined,
                  }}
                >
                  {item.value}
                </span>

                {/* Small indicator dot for drawn status */}
                {isDrawn && !isWinner && (
                  <span className="absolute bottom-1.5 w-1.5 h-1.5 rounded-full bg-raffa-cyan/80" />
                )}

                {/* Winner Crown/Star Icon */}
                {isWinner && (
                  <span className="absolute -top-2.5 -right-2 text-sm drop-shadow-md animate-bounce-short">
                    👑
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};


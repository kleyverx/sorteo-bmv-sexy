import React, { useState } from 'react';
import type { WinnerRecord } from '../types/raffle';
import { X, Trash2, Copy, Check, Trophy, Clock } from 'lucide-react';

interface HistoryModalProps {
  history: WinnerRecord[];
  isOpen: boolean;
  onClose: () => void;
  onClear: () => void;
}

export const HistoryModal: React.FC<HistoryModalProps> = ({
  history,
  isOpen,
  onClose,
  onClear,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyList = async () => {
    if (history.length === 0) return;
    const text = history
      .map((h, i) => `#${history.length - i} -> Ganador: Número ${h.item.value} (${h.timestamp})`)
      .join('\n');
    try {
      await navigator.clipboard.writeText(`🏆 LISTA DE GANADORES:\n${text}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access is denied outside HTTPS / without a user gesture.
      alert(`🏆 LISTA DE GANADORES:\n${text}`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md max-h-[85vh] rounded-3xl p-6 bg-gradient-to-b from-[#3a0012] to-[#1a0008] border border-white/20 shadow-2xl flex flex-col text-white">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-400" />
            <h2 className="text-xl font-bold font-display">Historial de Ganadores</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto py-4 space-y-2.5 my-2">
          {history.length === 0 ? (
            <div className="py-12 text-center text-white/50 text-sm flex flex-col items-center gap-2">
              <Trophy className="w-10 h-10 text-white/20 stroke-1" />
              <p>Aún no se ha realizado ningún sorteo.</p>
              <p className="text-xs text-white/40">¡Presiona "SORTEAR GANADOR" para comenzar!</p>
            </div>
          ) : (
            history.map((record, index) => (
              <div
                key={record.id}
                className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/10 hover:border-raffa-cyan/40 transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-500 text-black font-black text-xs flex items-center justify-center shadow">
                    #{history.length - index}
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white flex items-center gap-1">
                      <span>Número Ganador:</span>
                      <span className="text-base text-yellow-300 font-extrabold px-1.5 py-0.2 rounded bg-black/40">
                        {record.item.value}
                      </span>
                    </div>
                    <div className="text-[11px] text-white/50 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3" />
                      <span>{record.timestamp}</span>
                    </div>
                  </div>
                </div>
                <span className="text-xl">🎉</span>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {history.length > 0 && (
          <div className="pt-3 border-t border-white/10 flex gap-2">
            <button
              onClick={onClear}
              className="flex-1 py-2.5 rounded-xl bg-red-950/40 hover:bg-red-900/60 border border-red-500/30 text-red-300 font-semibold text-xs flex items-center justify-center gap-1.5 transition-all"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Limpiar Historial</span>
            </button>

            <button
              onClick={() => void handleCopyList()}
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-raffa-cyan to-raffa-electric text-black font-bold text-xs flex items-center justify-center gap-1.5 shadow-neon-blue transition-all"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>¡Lista Copiada!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copiar Todo</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};


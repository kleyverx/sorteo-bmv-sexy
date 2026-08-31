import React, { useState } from 'react';
import type { RaffleConfig } from '../types/raffle';
import { X, Save, Sliders, Hash, ListPlus, Volume2 } from 'lucide-react';

interface SettingsModalProps {
  config: RaffleConfig;
  isOpen: boolean;
  onClose: () => void;
  onSave: (newConfig: Partial<RaffleConfig>) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  config,
  isOpen,
  onClose,
  onSave,
}) => {
  const [totalNumbers, setTotalNumbers] = useState(config.totalNumbers);
  const [startNumber, setStartNumber] = useState(config.startNumber);
  const [title, setTitle] = useState(config.title);
  const [subtitle, setSubtitle] = useState(config.subtitle);
  const [footerText, setFooterText] = useState(config.footerText);
  const [spinDuration, setSpinDuration] = useState(config.spinDuration / 1000);
  const [excludeDrawn, setExcludeDrawn] = useState(config.excludeDrawn);
  const [soundEnabled, setSoundEnabled] = useState(config.soundEnabled);
  const [isCustomMode, setIsCustomMode] = useState(config.isCustomMode);
  const [customListText, setCustomListText] = useState(config.customList.join(', '));

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const customItems = isCustomMode
      ? customListText
          .split(/[\n,]+/)
          .map(s => s.trim())
          .filter(Boolean)
      : [];

    onSave({
      totalNumbers: Math.max(2, Math.min(200, Number(totalNumbers) || 30)),
      startNumber: Number(startNumber) || 1,
      title: title.trim() || 'GRAN RIFA',
      subtitle: subtitle.trim(),
      footerText: footerText.trim(),
      spinDuration: Math.max(1.5, Math.min(12, Number(spinDuration) || 4.5)) * 1000,
      excludeDrawn,
      soundEnabled,
      isCustomMode,
      customList: customItems,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg max-h-[90vh] rounded-3xl p-6 bg-gradient-to-b from-[#400014] to-[#1f0009] border border-white/20 shadow-2xl overflow-y-auto flex flex-col text-white">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-raffa-cyan" />
            <h2 className="text-xl font-bold text-white font-display">Ajustes del Sorteo</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Settings Form */}
        <form onSubmit={handleSave} className="mt-4 space-y-4 text-sm">
          {/* Titles Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-white/70 mb-1">
                Título Principal
              </label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="GRAN RIFA"
                className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-white font-bold placeholder-white/40 focus:outline-none focus:border-raffa-cyan"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/70 mb-1">
                Subtítulo / Letras Cursiva
              </label>
              <input
                type="text"
                value={subtitle}
                onChange={e => setSubtitle(e.target.value)}
                placeholder="BMV Sexy"
                className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-white font-bold placeholder-white/40 focus:outline-none focus:border-raffa-hotpink"
              />
            </div>
          </div>

          {/* Mode Tabs */}
          <div className="flex rounded-xl bg-black/40 p-1 border border-white/10">
            <button
              type="button"
              onClick={() => setIsCustomMode(false)}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                !isCustomMode ? 'bg-raffa-crimson text-white shadow' : 'text-white/60 hover:text-white'
              }`}
            >
              <Hash className="w-3.5 h-3.5" />
              <span>Rango de Números (1 al 30)</span>
            </button>
            <button
              type="button"
              onClick={() => setIsCustomMode(true)}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                isCustomMode ? 'bg-raffa-crimson text-white shadow' : 'text-white/60 hover:text-white'
              }`}
            >
              <ListPlus className="w-3.5 h-3.5" />
              <span>Lista Personalizada / Nombres</span>
            </button>
          </div>

          {!isCustomMode ? (
            <div className="grid grid-cols-2 gap-3 p-3 rounded-2xl bg-white/5 border border-white/10">
              <div>
                <label className="block text-xs font-semibold text-white/70 mb-1">
                  Cantidad de Números
                </label>
                <input
                  type="number"
                  min="2"
                  max="150"
                  value={totalNumbers}
                  onChange={e => setTotalNumbers(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-white font-bold text-center focus:outline-none focus:border-raffa-cyan"
                />
                <span className="text-[11px] text-white/50 block mt-0.5">Por defecto: 30</span>
              </div>
              <div>
                <label className="block text-xs font-semibold text-white/70 mb-1">
                  Número Inicial
                </label>
                <input
                  type="number"
                  min="0"
                  max="9999"
                  value={startNumber}
                  onChange={e => setStartNumber(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-white font-bold text-center focus:outline-none focus:border-raffa-cyan"
                />
                <span className="text-[11px] text-white/50 block mt-0.5">Por defecto: 1</span>
              </div>
            </div>
          ) : (
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
              <label className="block text-xs font-semibold text-white/70 mb-1">
                Escribe números o nombres separados por coma o salto de línea:
              </label>
              <textarea
                rows={3}
                value={customListText}
                onChange={e => setCustomListText(e.target.value)}
                placeholder="1, 2, 3, 4, 5... o Juan, Carlos, María..."
                className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-white font-mono text-xs focus:outline-none focus:border-raffa-cyan"
              />
            </div>
          )}

          {/* Spin Duration */}
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-semibold text-white/70">
                Duración del Giro / Suspenso
              </label>
              <span className="text-xs font-bold text-raffa-cyan">{spinDuration} segundos</span>
            </div>
            <input
              type="range"
              min="2"
              max="10"
              step="0.5"
              value={spinDuration}
              onChange={e => setSpinDuration(Number(e.target.value))}
              className="w-full accent-raffa-hotpink cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-white/40 mt-1">
              <span>Rápido (2s)</span>
              <span>Medio (4.5s)</span>
              <span>Suspenso Épico (10s)</span>
            </div>
          </div>

          {/* Toggles */}
          <div className="space-y-2.5 p-3 rounded-2xl bg-white/5 border border-white/10">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs font-semibold text-white/90">
                Excluir números ya sorteados (No repetir)
              </span>
              <input
                type="checkbox"
                checked={excludeDrawn}
                onChange={e => setExcludeDrawn(e.target.checked)}
                className="w-4 h-4 rounded accent-raffa-hotpink cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs font-semibold text-white/90 flex items-center gap-1">
                <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                Efectos de Sonido (Ruleta y Fanfarria)
              </span>
              <input
                type="checkbox"
                checked={soundEnabled}
                onChange={e => setSoundEnabled(e.target.checked)}
                className="w-4 h-4 rounded accent-raffa-hotpink cursor-pointer"
              />
            </label>
          </div>

          {/* Footer Text Config */}
          <div>
            <label className="block text-xs font-semibold text-white/70 mb-1">
              Texto del Mensaje Inferior
            </label>
            <input
              type="text"
              value={footerText}
              onChange={e => setFooterText(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-xs text-white focus:outline-none focus:border-raffa-cyan"
            />
          </div>

          {/* Actions */}
          <div className="pt-2 flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold transition-all text-xs"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-raffa-hotpink to-raffa-crimson hover:from-pink-500 hover:to-rose-600 text-white font-bold shadow-neon-pink transition-all text-xs flex items-center justify-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              <span>Guardar y Aplicar</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};


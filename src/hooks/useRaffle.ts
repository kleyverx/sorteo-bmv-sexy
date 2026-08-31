import { useState, useRef, useCallback, useEffect } from 'react';
import type { RaffleItem, RaffleConfig, WinnerRecord, RaffleStatus } from '../types/raffle';
import { useSoundEffects } from './useSoundEffects';

const DEFAULT_CONFIG: RaffleConfig = {
  totalNumbers: 30,
  startNumber: 1,
  customList: [],
  isCustomMode: false,
  title: 'GRAN RIFA',
  subtitle: 'BMV Sexy',
  footerText: 'Concluida la lista atentos a la fecha del sorteo 🙂 actívense con los pagos gracias 😁',
  spinDuration: 4500, // 4.5 seconds default
  excludeDrawn: true,
  soundEnabled: true,
};

function generateInitialItems(config: RaffleConfig): RaffleItem[] {
  if (config.isCustomMode && config.customList.length > 0) {
    return config.customList.map((val, idx) => ({
      id: idx + 1,
      value: val.trim(),
      isWinner: false,
      isDrawn: false,
      isEliminated: false,
    }));
  }

  const items: RaffleItem[] = [];
  for (let i = 0; i < config.totalNumbers; i++) {
    const num = config.startNumber + i;
    items.push({
      id: num,
      value: num,
      isWinner: false,
      isDrawn: false,
      isEliminated: false,
    });
  }
  return items;
}

export function useRaffle(onWinCallback?: (winner: RaffleItem) => void) {
  const [config, setConfig] = useState<RaffleConfig>(() => {
    const saved = localStorage.getItem('gran_rifa_config');
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return DEFAULT_CONFIG;
  });

  const [items, setItems] = useState<RaffleItem[]>(() => generateInitialItems(config));
  const [status, setStatus] = useState<RaffleStatus>('idle');
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);
  const [winner, setWinner] = useState<RaffleItem | null>(null);
  const [winnersHistory, setWinnersHistory] = useState<WinnerRecord[]>(() => {
    const saved = localStorage.getItem('gran_rifa_history');
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return [];
  });

  const sound = useSoundEffects(config.soundEnabled);
  const animTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Save config and history
  useEffect(() => {
    localStorage.setItem('gran_rifa_config', JSON.stringify(config));
  }, [config]);

  useEffect(() => {
    localStorage.setItem('gran_rifa_history', JSON.stringify(winnersHistory));
  }, [winnersHistory]);

  // Update items when config changes
  const updateConfig = useCallback((newConfig: Partial<RaffleConfig>) => {
    setConfig(prev => {
      const updated = { ...prev, ...newConfig };
      // If total, startNumber, or customList changes, regenerate items
      if (
        newConfig.totalNumbers !== undefined ||
        newConfig.startNumber !== undefined ||
        newConfig.customList !== undefined ||
        newConfig.isCustomMode !== undefined
      ) {
        setItems(generateInitialItems(updated));
        setCurrentIndex(null);
        setWinner(null);
      }
      return updated;
    });
  }, []);

  // Toggle item manually (for marking/striking through as in flyer)
  const toggleItemMark = useCallback((id: number) => {
    if (status === 'spinning') return;
    sound.playClick();
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, isDrawn: !item.isDrawn };
      }
      return item;
    }));
  }, [status, sound]);

  // Main Draw / Roulette logic
  const startDraw = useCallback(() => {
    if (status === 'spinning') return;

    // Determine eligible items
    const availablePool = config.excludeDrawn
      ? items.filter(item => !item.isDrawn && !item.isWinner)
      : items;

    if (availablePool.length === 0) {
      alert('¡Todos los números ya han salido o están marcados! Reinicia la lista o desactiva "Excluir números ya sorteados".');
      return;
    }

    // Pick random target from available pool
    const randomWinner = availablePool[Math.floor(Math.random() * availablePool.length)];
    const targetItemIndex = items.findIndex(item => item.id === randomWinner.id);

    setStatus('spinning');
    setWinner(null);
    sound.playWhoosh();

    const totalSteps = 35 + Math.floor(Math.random() * 15); // Total jumps before landing
    let currentStep = 0;
    let activePointer = currentIndex ?? 0;

    const stepBaseDelay = Math.max(25, (config.spinDuration / (totalSteps * 1.6)));

    function step() {
      currentStep++;
      activePointer = (activePointer + 1) % items.length;

      // On final step, ensure we land directly on targetItemIndex
      if (currentStep >= totalSteps) {
        activePointer = targetItemIndex;
        setCurrentIndex(activePointer);
        sound.playTick(1.5);

        // Transition to winning state
        setStatus('revealing');
        animTimeoutRef.current = setTimeout(() => {
          const finalWonItem = items[activePointer];
          setWinner(finalWonItem);
          setStatus('won');
          sound.playWinFanfare();

          // Mark item as drawn & winner
          setItems(prev => prev.map((it, idx) => {
            if (idx === activePointer) {
              return { ...it, isWinner: true, isDrawn: true };
            }
            return it;
          }));

          // Add to history
          setWinnersHistory(prev => [
            {
              id: `${Date.now()}-${finalWonItem.id}`,
              item: finalWonItem,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
              order: prev.length + 1,
            },
            ...prev,
          ]);

          if (onWinCallback) {
            onWinCallback(finalWonItem);
          }
        }, 500);

        return;
      }

      setCurrentIndex(activePointer);

      // Trigger heartbeat suspense in final deceleration steps
      const stepsRemaining = totalSteps - currentStep;
      if (stepsRemaining === 4 || stepsRemaining === 2) {
        sound.playHeartbeat();
      }

      // Pitch slightly as it decelerates
      const progress = currentStep / totalSteps;
      const pitchMod = 0.8 + progress * 0.6;
      sound.playTick(pitchMod);

      // Ease-out deceleration curve
      const ease = Math.pow(progress, 2.5);
      const nextDelay = stepBaseDelay + ease * (stepBaseDelay * 7);

      animTimeoutRef.current = setTimeout(step, nextDelay);
    }

    step();
  }, [status, config, items, currentIndex, sound, onWinCallback]);

  // Reset entire raffle
  const resetRaffle = useCallback(() => {
    if (status === 'spinning') return;
    if (animTimeoutRef.current) clearTimeout(animTimeoutRef.current);
    sound.playClick();
    setItems(generateInitialItems(config));
    setCurrentIndex(null);
    setWinner(null);
    setStatus('idle');
  }, [status, config, sound]);

  // Clear history
  const clearHistory = useCallback(() => {
    sound.playClick();
    setWinnersHistory([]);
  }, [sound]);

  // Close winner modal
  const dismissWinnerModal = useCallback(() => {
    sound.playClick();
    setStatus('idle');
  }, [sound]);

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (animTimeoutRef.current) clearTimeout(animTimeoutRef.current);
    };
  }, []);

  return {
    items,
    config,
    status,
    currentIndex,
    winner,
    winnersHistory,
    updateConfig,
    toggleItemMark,
    startDraw,
    resetRaffle,
    clearHistory,
    dismissWinnerModal,
    sound,
  };
}


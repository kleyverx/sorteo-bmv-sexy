import { useRef, useState, useCallback } from 'react';
import { Confetti, type ConfettiRef } from './components/Confetti';
import { DecorativeElements } from './components/DecorativeElements';
import { Header } from './components/Header';
import { NumberGrid } from './components/NumberGrid';
import { Controls } from './components/Controls';
import { FooterBanner } from './components/FooterBanner';
import { WinnerModal } from './components/WinnerModal';
import { SettingsModal } from './components/SettingsModal';
import { HistoryModal } from './components/HistoryModal';
import { useRaffle } from './hooks/useRaffle';
import { useViewerCount } from './hooks/useViewerCount';
import { LiveViewersBadge } from './components/LiveViewersBadge';
import { LiveBroadcastOverlay } from './components/LiveBroadcastOverlay';
import type { RaffleItem } from './types/raffle';

export function App() {
  const confettiRef = useRef<ConfettiRef>(null);
  const { liveViewers, totalVisits, newViewerJoined } = useViewerCount();

  // Modals state
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Trigger celebration confetti
  const triggerCelebration = useCallback(() => {
    confettiRef.current?.fireFireworks();
    confettiRef.current?.fireSideCannons();
  }, []);

  const handleWin = useCallback((_item: RaffleItem) => {
    // Fire confetti when a winner is drawn
    triggerCelebration();
  }, [triggerCelebration]);

  const {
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
  } = useRaffle(handleWin);

  const availableCount = items.filter(it => !it.isDrawn && !it.isWinner).length;

  return (
    <div className="min-h-screen relative flex flex-col justify-between overflow-x-hidden font-acumin">
      {/* MagicUI Confetti Canvas Layer */}
      <Confetti ref={confettiRef} manualstart />

      {/* Decorative Lights and Glass Flyer Accents */}
      <DecorativeElements />

      {/* Live Stream Broadcast Overlay (Timer, Fullscreen, Live Chat) */}
      <LiveBroadcastOverlay />

      {/* Main Container */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-between w-full max-w-4xl mx-auto px-2 sm:px-4">
        {/* Live Active Viewers & Total Visits Badge */}
        <LiveViewersBadge
          liveViewers={liveViewers}
          totalVisits={totalVisits}
          newViewerJoined={newViewerJoined}
        />

        {/* Header */}
        <Header
          config={config}
          availableCount={availableCount}
          totalCount={items.length}
        />

        {/* 30-Number Grid */}
        <NumberGrid
          items={items}
          currentIndex={currentIndex}
          status={status}
          onToggleMark={toggleItemMark}
        />

        {/* Controls */}
        <Controls
          status={status}
          soundEnabled={config.soundEnabled}
          historyCount={winnersHistory.length}
          onStartDraw={startDraw}
          onReset={resetRaffle}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onOpenHistory={() => setIsHistoryOpen(true)}
          onToggleSound={() => updateConfig({ soundEnabled: !config.soundEnabled })}
        />

        {/* Footer Announcement & Reaction Bar */}
        <FooterBanner
          message={config.footerText}
          onReactEmoji={(emoji) => {
            if (emoji === '😈') {
              confettiRef.current?.fireFireworks();
            } else if (emoji === '🎉' || emoji === '🔥') {
              confettiRef.current?.fire({ particleCount: 35, spread: 70 });
            }
          }}
        />
      </main>

      {/* Winner Celebration Modal */}
      <WinnerModal
        winner={winner}
        isOpen={status === 'won'}
        onClose={dismissWinnerModal}
        onNextDraw={startDraw}
        onFireConfetti={() => confettiRef.current?.fire({ particleCount: 80, spread: 100 })}
        onFireFireworks={() => confettiRef.current?.fireFireworks()}
      />

      {/* Settings Modal */}
      <SettingsModal
        config={config}
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onSave={updateConfig}
      />

      {/* History Modal */}
      <HistoryModal
        history={winnersHistory}
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        onClear={clearHistory}
      />
    </div>
  );
}

export default App;

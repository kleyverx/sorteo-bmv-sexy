import React, { useRef, useState } from 'react';

interface FooterBannerProps {
  message: string;
  onReactEmoji?: (emoji: string) => void;
}

export const FooterBanner: React.FC<FooterBannerProps> = ({ message, onReactEmoji }) => {
  const [floatingEmojis, setFloatingEmojis] = useState<{ id: number; emoji: string; x: number }[]>([]);
  const nextEmojiId = useRef(0);

  const handleEmojiClick = (emoji: string, e: React.MouseEvent) => {
    if (onReactEmoji) onReactEmoji(emoji);
    
    // Create floating reaction
    const rect = e.currentTarget.getBoundingClientRect();
    const newId = nextEmojiId.current++;
    setFloatingEmojis(prev => [...prev, { id: newId, emoji, x: rect.left + rect.width / 2 }]);

    setTimeout(() => {
      setFloatingEmojis(prev => prev.filter(item => item.id !== newId));
    }, 1500);
  };

  return (
    <footer className="w-full max-w-xl mx-auto px-4 pb-6 pt-2 z-10 select-none">
      {/* Notice box */}
      <div className="rounded-2xl p-3 bg-black/45 backdrop-blur-md border border-white/15 text-center text-xs sm:text-sm text-white/90 shadow-lg">
        <p className="leading-relaxed font-medium">
          {message || 'Concluida la lista atentos a la fecha del sorteo 🙂 actívense con los pagos gracias 😁'}
        </p>
      </div>

      {/* Story-like Interactive Reaction Bar */}
      <div className="mt-3 flex items-center justify-between px-4 py-2.5 rounded-full bg-black/50 backdrop-blur-md border border-white/15">
        <span className="text-xs text-white/60 font-medium">Reaccionar al sorteo:</span>
        <div className="flex items-center gap-3">
          {['😈', '😍', '😂', '🔥', '🎉'].map((emoji) => (
            <button
              key={emoji}
              onClick={(e) => handleEmojiClick(emoji, e)}
              className="text-lg hover:scale-130 active:scale-95 transition-transform p-0.5 focus:outline-none"
            >
              {emoji}
            </button>
          ))}
        </div>
      </div>

      {/* Floating Emojis Animation */}
      {floatingEmojis.map(({ id, emoji, x }) => (
        <span
          key={id}
          className="fixed bottom-14 text-3xl pointer-events-none z-50 animate-bounce-short"
          style={{
            left: `${x}px`,
            animation: 'floatUp 1.2s forwards ease-out',
          }}
        >
          {emoji}
        </span>
      ))}
    </footer>
  );
};


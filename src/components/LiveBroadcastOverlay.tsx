import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, Maximize, Minimize } from 'lucide-react';

interface ChatMessage {
  id: string;
  user: string;
  avatar: string;
  text: string;
  badge?: string;
  color: string;
}

const INITIAL_SIMULATED_MESSAGES: ChatMessage[] = [
  { id: '1', user: 'Carlos_V', avatar: '😎', text: '¡Vamos con toda la fe en el 17! 🤞', color: '#5fbca4' },
  { id: '2', user: 'Maria_G', avatar: '🌸', text: '¡Qué emoción el live! Suerte a todos 🔥', color: '#e02451' },
  { id: '3', user: 'Dani_Sexy', avatar: '😈', text: '¡Llegaron los diablitos morados! 😈😈', color: '#a855f7' },
  { id: '4', user: 'Kleyver_Fan', avatar: '💎', text: '¡Presente en la Gran Rifa BMV Sexy!', badge: 'VIP', color: '#ffd700' },
];

const RANDOM_NAMES = ['Andrea_P', 'Lucas99', 'Gaby_Love', 'Roberto_C', 'Sofia_M', 'Juancho', 'Valeria_K', 'Alex_BMV'];
const RANDOM_PHRASES = [
  '¡Vamos mi número! 🙏',
  '¡El 24 se viene! 🚀',
  '¡Qué buena animación! 👏',
  '¡Giren la ruleta yaaa! 🎰',
  '¡Saludos desde el live! ❤️',
  '😈😈😈',
  '¡Suerte a todos los que pagaron! 😁',
  '¡Que nerviooos! 😱',
];

export const LiveBroadcastOverlay: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_SIMULATED_MESSAGES);
  const [inputVal, setInputVal] = useState('');
  const [isChatOpen, setIsChatOpen] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [streamSeconds, setStreamSeconds] = useState(148); // initial elapsed
  const chatScrollRef = useRef<HTMLDivElement>(null);

  // Stream timer
  useEffect(() => {
    const timer = setInterval(() => {
      setStreamSeconds(s => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (totalSec: number) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return `${hrs > 0 ? `${hrs}:` : ''}${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Simulate incoming live chat messages
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.45) {
        const randUser = RANDOM_NAMES[Math.floor(Math.random() * RANDOM_NAMES.length)];
        const randText = RANDOM_PHRASES[Math.floor(Math.random() * RANDOM_PHRASES.length)];
        const colors = ['#e02451', '#5fbca4', '#a855f7', '#ffd700', '#38bdf8'];
        const randColor = colors[Math.floor(Math.random() * colors.length)];

        const newMsg: ChatMessage = {
          id: `${Date.now()}-${Math.random()}`,
          user: randUser,
          avatar: ['😎', '🔥', '✨', '😈', '💃', '🚀', '❤️'][Math.floor(Math.random() * 7)],
          text: randText,
          color: randColor,
        };

        setMessages(prev => [...prev.slice(-15), newMsg]);
      }
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Auto scroll to latest message
  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, isChatOpen]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userMsg: ChatMessage = {
      id: `${Date.now()}`,
      user: 'Tú',
      avatar: '🌟',
      text: inputVal.trim(),
      badge: 'Host',
      color: '#ffd700',
    };

    setMessages(prev => [...prev, userMsg]);
    setInputVal('');
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  return (
    <>
      {/* Top Stream Status Bar */}
      <div className="fixed top-2 left-4 z-40 flex items-center gap-2 select-none">
        <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-[11px] font-bold text-white shadow-md">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span className="text-red-400 font-extrabold uppercase">LIVE</span>
          <span className="text-white/60">|</span>
          <span className="font-mono text-white/90">{formatTime(streamSeconds)}</span>
        </div>

        {/* Fullscreen broadcast toggle */}
        <button
          onClick={toggleFullscreen}
          className="p-1.5 rounded-full bg-black/50 hover:bg-black/70 border border-white/20 text-white/80 transition-colors"
          title={isFullscreen ? 'Salir de pantalla completa' : 'Modo Transmisión Pantalla Completa'}
        >
          {isFullscreen ? <Minimize className="w-3.5 h-3.5" /> : <Maximize className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Floating Live Chat Box on Lower Left (Desktop & Mobile bottom-overlay) */}
      <div className="fixed bottom-20 left-3 sm:left-4 z-30 w-72 sm:w-80 max-w-[calc(100vw-24px)] pointer-events-auto">
        <div className="flex items-center justify-between mb-1.5">
          <button
            onClick={() => setIsChatOpen(!isChatOpen)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs font-bold text-white/90 hover:bg-black/80 transition-all shadow-md"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#5fbca4]" />
            <span>Chat del Live</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          </button>
        </div>

        {isChatOpen && (
          <div className="rounded-2xl p-2.5 bg-black/65 backdrop-blur-lg border border-white/15 shadow-2xl flex flex-col gap-2">
            {/* Scrollable Messages Stream */}
            <div
              ref={chatScrollRef}
              className="max-h-36 sm:max-h-44 overflow-y-auto space-y-1.5 pr-1 scrollbar-thin text-xs"
            >
              {messages.map(msg => (
                <div
                  key={msg.id}
                  className="flex items-start gap-1.5 py-0.5 px-1.5 rounded-lg hover:bg-white/5 transition-colors"
                >
                  <span className="text-sm">{msg.avatar}</span>
                  <div className="leading-tight break-words flex-1">
                    <span
                      className="font-bold mr-1"
                      style={{ color: msg.color }}
                    >
                      {msg.user}
                      {msg.badge && (
                        <span className="ml-1 px-1 py-0.1 text-[9px] rounded bg-yellow-400 text-black font-extrabold">
                          {msg.badge}
                        </span>
                      )}
                      :
                    </span>
                    <span className="text-white/90 text-[11px]">{msg.text}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Comment Input */}
            <form onSubmit={handleSendMessage} className="flex items-center gap-1.5 pt-1 border-t border-white/10">
              <input
                type="text"
                value={inputVal}
                onChange={e => setInputVal(e.target.value)}
                placeholder="Enviar mensaje al live..."
                className="flex-1 px-2.5 py-1.5 rounded-xl bg-white/10 border border-white/20 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#5fbca4]"
              />
              <button
                type="submit"
                className="p-1.5 rounded-xl bg-[#5fbca4] hover:bg-[#48a890] text-black transition-all active:scale-95 shadow-sm"
              >
                <Send className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </form>
          </div>
        )}
      </div>
    </>
  );
};

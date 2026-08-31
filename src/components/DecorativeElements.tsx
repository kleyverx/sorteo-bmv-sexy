import React from 'react';

export const DecorativeElements: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Top Ambient Glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-b from-raffa-hotpink/30 via-raffa-vibrant/20 to-transparent blur-3xl rounded-full" />
      
      {/* Cyan Light Accents */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-raffa-cyan/15 blur-[100px] rounded-full" />
      <div className="absolute top-1/3 -right-20 w-72 h-72 bg-raffa-cyan/15 blur-[100px] rounded-full" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-96 h-48 bg-raffa-hotpink/20 blur-[90px] rounded-full" />

      {/* Stylized Glass Bottle Accents on Left and Right (inspired by flyer) */}
      <div className="hidden lg:flex flex-col items-center absolute left-8 top-32 opacity-85 select-none animate-bounce-short">
        <div className="w-14 h-56 rounded-full border-2 border-white/40 bg-gradient-to-b from-white/30 via-white/10 to-raffa-cyan/80 backdrop-blur-md shadow-neon-blue flex flex-col items-center justify-between p-2 relative overflow-hidden">
          <div className="w-full h-1/2 bg-gradient-to-b from-white/60 to-transparent rounded-t-full" />
          <div className="absolute bottom-0 inset-x-0 h-2/5 bg-gradient-to-t from-[#205e4f] via-raffa-cyan to-transparent rounded-b-full shadow-inner" />
          <div className="w-2 h-2 rounded-full bg-white shadow-glow mb-1" />
        </div>
      </div>

      <div className="hidden lg:flex flex-col items-center absolute right-8 top-32 opacity-85 select-none animate-bounce-short" style={{ animationDelay: '0.5s' }}>
        <div className="w-14 h-56 rounded-full border-2 border-white/40 bg-gradient-to-b from-white/30 via-white/10 to-raffa-cyan/80 backdrop-blur-md shadow-neon-blue flex flex-col items-center justify-between p-2 relative overflow-hidden">
          <div className="w-full h-1/2 bg-gradient-to-b from-white/60 to-transparent rounded-t-full" />
          <div className="absolute bottom-0 inset-x-0 h-2/5 bg-gradient-to-t from-[#205e4f] via-raffa-cyan to-transparent rounded-b-full shadow-inner" />
          <div className="w-2 h-2 rounded-full bg-white shadow-glow mb-1" />
        </div>
      </div>
    </div>
  );
};


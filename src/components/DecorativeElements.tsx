import React from 'react';

export const DecorativeElements: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Top Left Crimson/Magenta Glow */}
      <div className="absolute -top-24 -left-20 w-[450px] h-[450px] bg-[#e02451]/25 blur-[120px] rounded-full" />
      
      {/* Bottom Right Mint/Teal Glow */}
      <div className="absolute -bottom-24 -right-20 w-[480px] h-[480px] bg-[#5fbca4]/25 blur-[130px] rounded-full" />

      {/* Center Subtle Aurora Blend */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-[#e02451]/15 to-[#5fbca4]/15 blur-[100px] rounded-full opacity-60 pointer-events-none" />

      {/* Stylized Glass Accents on Left and Right (matching flyer theme) */}
      <div className="hidden lg:flex flex-col items-center absolute left-8 top-32 opacity-90 select-none animate-bounce-short">
        <div className="w-14 h-56 rounded-full border-2 border-white/40 bg-gradient-to-b from-white/30 via-white/10 to-[#5fbca4]/80 backdrop-blur-md shadow-neon-blue flex flex-col items-center justify-between p-2 relative overflow-hidden">
          <div className="w-full h-1/2 bg-gradient-to-b from-white/60 to-transparent rounded-t-full" />
          <div className="absolute bottom-0 inset-x-0 h-2/5 bg-gradient-to-t from-[#1d6353] via-[#5fbca4] to-transparent rounded-b-full shadow-inner" />
          <div className="w-2 h-2 rounded-full bg-white shadow-glow mb-1" />
        </div>
      </div>

      <div className="hidden lg:flex flex-col items-center absolute right-8 top-32 opacity-90 select-none animate-bounce-short" style={{ animationDelay: '0.6s' }}>
        <div className="w-14 h-56 rounded-full border-2 border-white/40 bg-gradient-to-b from-white/30 via-white/10 to-[#5fbca4]/80 backdrop-blur-md shadow-neon-blue flex flex-col items-center justify-between p-2 relative overflow-hidden">
          <div className="w-full h-1/2 bg-gradient-to-b from-white/60 to-transparent rounded-t-full" />
          <div className="absolute bottom-0 inset-x-0 h-2/5 bg-gradient-to-t from-[#1d6353] via-[#5fbca4] to-transparent rounded-b-full shadow-inner" />
          <div className="w-2 h-2 rounded-full bg-white shadow-glow mb-1" />
        </div>
      </div>
    </div>
  );
};

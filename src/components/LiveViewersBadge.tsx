import React from 'react';
import { Eye, Users, Radio } from 'lucide-react';

interface LiveViewersBadgeProps {
  liveViewers: number;
  totalVisits: number;
  newViewerJoined: boolean;
}

export const LiveViewersBadge: React.FC<LiveViewersBadgeProps> = ({
  liveViewers,
  totalVisits,
  newViewerJoined,
}) => {
  return (
    <div className="w-full max-w-xl mx-auto px-4 pt-2 flex flex-col items-center gap-1.5 z-20 select-none">
      <div className="flex items-center justify-between w-full gap-2">
        {/* Live Broadcast Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/70 border border-red-500/50 text-red-300 text-xs font-bold backdrop-blur-md shadow-sm">
          <Radio className="w-3.5 h-3.5 text-red-500 animate-pulse" />
          <span className="tracking-wider uppercase">EN VIVO</span>
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
        </div>

        {/* Live Active Viewers */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 border border-[#5fbca4]/40 text-xs font-semibold text-[#5fbca4] backdrop-blur-md shadow-sm">
          <Eye className="w-3.5 h-3.5 text-[#5fbca4] animate-pulse" />
          <span>
            <strong className="font-extrabold text-white">{liveViewers}</strong> viendo ahora
          </span>
        </div>

        {/* Total Visits Counter */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 border border-white/20 text-xs font-semibold text-white/80 backdrop-blur-md shadow-sm">
          <Users className="w-3.5 h-3.5 text-yellow-300" />
          <span>
            <strong className="font-extrabold text-white">{totalVisits}</strong> visitas
          </span>
        </div>
      </div>

      {/* Dynamic Toast popup when someone enters */}
      {newViewerJoined && (
        <div className="animate-bounce-short inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-gradient-to-r from-[#e02451]/90 to-[#5fbca4]/90 border border-white/40 text-[11px] font-bold text-white shadow-lg backdrop-blur-md">
          <span>👋</span>
          <span>¡Un nuevo espectador se acaba de unir al sorteo!</span>
        </div>
      )}
    </div>
  );
};

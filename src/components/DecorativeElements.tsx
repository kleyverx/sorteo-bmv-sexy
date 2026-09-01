import React from 'react';

type PrizeSpot = {
  /** Tailwind position + size classes for this copy of the prize photo. */
  position: string;
  size: string;
  rotate: number;
  opacity: number;
  delay: string;
};

/**
 * A loose scatter of the raffled product across the backdrop: a few large copies near the
 * top corners and smaller, fainter ones further down, so it reads as a pattern instead of
 * a pair of props. Everything sits behind the content and is hidden on small screens,
 * where the flyer column already fills the viewport.
 */
const PRIZE_PATTERN: PrizeSpot[] = [
  { position: 'top-16 left-2 xl:left-8', size: 'w-44 xl:w-56', rotate: -8, opacity: 0.95, delay: '0s' },
  { position: 'top-16 right-2 xl:right-8', size: 'w-44 xl:w-56', rotate: 8, opacity: 0.95, delay: '3s' },
  { position: 'top-[46%] -left-10 xl:left-0', size: 'w-28 xl:w-36', rotate: 14, opacity: 0.4, delay: '1.5s' },
  { position: 'top-[44%] -right-10 xl:right-0', size: 'w-28 xl:w-36', rotate: -14, opacity: 0.4, delay: '4.5s' },
  { position: 'bottom-10 left-6 xl:left-16', size: 'w-32 xl:w-44', rotate: 18, opacity: 0.6, delay: '2.2s' },
  { position: 'bottom-16 right-6 xl:right-16', size: 'w-32 xl:w-44', rotate: -18, opacity: 0.6, delay: '5.2s' },
];

const PrizePhoto: React.FC<{ spot: PrizeSpot }> = ({ spot }) => (
  <img
    src="/image.png"
    alt=""
    aria-hidden="true"
    width={512}
    height={512}
    loading="lazy"
    decoding="async"
    className={`hidden lg:block absolute ${spot.position} ${spot.size} h-auto select-none drop-shadow-[0_18px_30px_rgba(0,0,0,0.5)]`}
    style={{
      opacity: spot.opacity,
      transform: `rotate(${spot.rotate}deg)`,
      animation: 'floatSide 6s ease-in-out infinite',
      animationDelay: spot.delay,
    }}
  />
);

export const DecorativeElements: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Top Left Crimson/Magenta Glow */}
      <div className="absolute -top-24 -left-20 w-[450px] h-[450px] bg-[#e02451]/25 blur-[120px] rounded-full" />

      {/* Bottom Right Mint/Teal Glow */}
      <div className="absolute -bottom-24 -right-20 w-[480px] h-[480px] bg-[#5fbca4]/25 blur-[130px] rounded-full" />

      {/* Center Subtle Aurora Blend */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-[#e02451]/15 to-[#5fbca4]/15 blur-[100px] rounded-full opacity-60 pointer-events-none" />

      {/* Prize photos scattered around the flyer (replaces the old CSS stand-in bars) */}
      {PRIZE_PATTERN.map(spot => (
        <PrizePhoto key={spot.position} spot={spot} />
      ))}
    </div>
  );
};

import { useState, useEffect } from 'react';

export function useViewerCount() {
  const [totalVisits, setTotalVisits] = useState<number>(() => {
    const saved = localStorage.getItem('gran_rifa_visits');
    return saved ? Math.max(1, parseInt(saved, 10)) : 1;
  });

  const [liveViewers, setLiveViewers] = useState<number>(() => {
    // Initial dynamic baseline based on time or random realistic room size
    return Math.floor(Math.random() * 8) + 12; // 12-20 live viewers baseline
  });

  const [newViewerJoined, setNewViewerJoined] = useState<boolean>(false);

  // 1. Track Total Visits with persistent storage & public counter fallback
  useEffect(() => {
    const recordVisit = async () => {
      // Increment local count
      const updated = totalVisits + 1;
      setTotalVisits(updated);
      localStorage.setItem('gran_rifa_visits', updated.toString());

      // Attempt public lightweight counter API for shared counts
      try {
        const res = await fetch('https://api.counterapi.dev/v1/sorteo-bmv-sexy/visits/up');
        if (res.ok) {
          const data = await res.json();
          if (data && typeof data.count === 'number') {
            setTotalVisits(data.count);
          }
        }
      } catch {
        // Safe offline fallback
      }
    };

    recordVisit();
  }, []);

  // 2. Simulate Realistic Live Viewers presence fluctuation (like Instagram/TikTok Live)
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveViewers(prev => {
        const change = Math.floor(Math.random() * 5) - 2; // -2, -1, 0, 1, 2
        const next = Math.max(3, prev + change);
        
        // Occasionally trigger a "New viewer joined" ping
        if (change > 0 && Math.random() > 0.65) {
          setNewViewerJoined(true);
          setTimeout(() => setNewViewerJoined(false), 3000);
        }

        return next;
      });
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return { liveViewers, totalVisits, newViewerJoined };
}

import { useEffect, useRef } from 'react';
import { useSortingStore } from '@/store/sortingStore';

/**
 * Drives single-algorithm playback and race-mode ticks from speed setting.
 * Reusable animation driver for future visualizer modules.
 */
export const useSortingAnimation = () => {
  const status = useSortingStore((s) => s.status);
  const speed = useSortingStore((s) => s.speed);
  const autoPlay = useSortingStore((s) => s.autoPlay);
  const raceActive = useSortingStore((s) => s.race.active);
  const tick = useSortingStore((s) => s.tick);
  const tickRace = useSortingStore((s) => s.tickRace);
  const getDelay = useSortingStore((s) => s.getDelay);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const clear = () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };

    clear();

    const shouldPlay = (status === 'playing' && autoPlay) || raceActive;
    if (!shouldPlay) return clear;

    const loop = () => {
      if (raceActive) {
        tickRace();
      } else {
        tick();
      }
      timerRef.current = setTimeout(loop, getDelay());
    };

    timerRef.current = setTimeout(loop, getDelay());
    return clear;
  }, [status, speed, autoPlay, raceActive, tick, tickRace, getDelay]);
};

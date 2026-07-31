import { useEffect, useRef } from 'react';
import type { PlaybackStatus } from '@/utils/linear/types';
import { speedToDelay } from '@/utils/linear/helpers';

interface UseStepAnimationOptions {
  status: PlaybackStatus;
  autoPlay: boolean;
  speed: number;
  tick: () => void;
}

/** Shared step-playback driver for linear DS visualizers. */
export const useStepAnimation = ({
  status,
  autoPlay,
  speed,
  tick,
}: UseStepAnimationOptions) => {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const clear = () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };

    clear();
    if (status !== 'playing' || !autoPlay) return clear;

    const loop = () => {
      tick();
      timerRef.current = setTimeout(loop, speedToDelay(speed));
    };

    timerRef.current = setTimeout(loop, speedToDelay(speed));
    return clear;
  }, [status, autoPlay, speed, tick]);
};

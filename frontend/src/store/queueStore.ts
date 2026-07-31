import { create } from 'zustand';
import type { PlaybackStatus } from '@/utils/linear/types';
import { randomValues } from '@/utils/linear/helpers';
import {
  createPlaybackActions,
  initialPlayback,
} from '@/utils/linear/playback';
import type { QueueStep } from '@/utils/queue/types';
import {
  clearQueue,
  dequeue,
  enqueue,
  peekFront,
  peekRear,
} from '@/utils/queue/operations';

interface QueueState {
  items: number[];
  valueInput: string;
  error: string | null;
  operationsCount: number;
  steps: QueueStep[];
  currentStep: number;
  status: PlaybackStatus;
  speed: number;
  autoPlay: boolean;
  startedAt: number | null;
  elapsedMs: number;

  setValueInput: (v: string) => void;
  setSpeed: (speed: number) => void;
  setAutoPlay: (v: boolean) => void;
  generateRandom: () => void;
  resetStructure: () => void;
  runEnqueue: (value: number) => void;
  runDequeue: () => void;
  runFront: () => void;
  runRear: () => void;
  runClear: () => void;
  loadSteps: (steps: QueueStep[], autoStart?: boolean) => void;
  play: () => void;
  pause: () => void;
  resume: () => void;
  resetPlayback: () => void;
  stepForward: () => void;
  stepBackward: () => void;
  tick: () => void;
  getDisplayItems: () => number[];
  getCurrentStep: () => QueueStep | null;
}

const commitItems = (step: QueueStep) => ({
  items: [...step.items],
});

export const useQueueStore = create<QueueState>((set, get) => {
  const playback = createPlaybackActions<QueueStep, QueueState>(
    set,
    get,
    commitItems
  );

  const startOp = (steps: QueueStep[]) => {
    set({ operationsCount: get().operationsCount + 1 });
    playback.loadSteps(steps, true);
  };

  return {
    items: randomValues(4),
    valueInput: '',
    error: null,
    operationsCount: 0,
    ...initialPlayback<QueueStep>(),

    setValueInput: (v) => set({ valueInput: v, error: null }),
    ...playback,

    generateRandom: () => {
      set({
        items: randomValues(5),
        operationsCount: 0,
        ...initialPlayback<QueueStep>(),
        speed: get().speed,
        autoPlay: get().autoPlay,
        error: null,
      });
    },

    resetStructure: () => {
      set({
        items: [],
        operationsCount: 0,
        ...initialPlayback<QueueStep>(),
        speed: get().speed,
        autoPlay: get().autoPlay,
        error: null,
      });
    },

    runEnqueue: (value) => startOp(enqueue(get().items, value)),
    runDequeue: () => startOp(dequeue(get().items)),
    runFront: () => startOp(peekFront(get().items)),
    runRear: () => startOp(peekRear(get().items)),
    runClear: () => startOp(clearQueue(get().items)),

    getDisplayItems: () => {
      const { steps, currentStep, items, status } = get();
      if (steps.length && status !== 'idle') {
        return steps[currentStep]?.items ?? items;
      }
      return items;
    },

    getCurrentStep: () => {
      const { steps, currentStep } = get();
      return steps[currentStep] ?? null;
    },
  };
});

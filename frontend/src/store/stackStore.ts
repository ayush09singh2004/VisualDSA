import { create } from 'zustand';
import type { PlaybackStatus } from '@/utils/linear/types';
import { randomValues } from '@/utils/linear/helpers';
import {
  createPlaybackActions,
  initialPlayback,
} from '@/utils/linear/playback';
import type { StackStep } from '@/utils/stack/types';
import {
  clearStack,
  peekStack,
  popStack,
  pushStack,
} from '@/utils/stack/operations';

interface StackState {
  items: number[];
  valueInput: string;
  error: string | null;
  operationsCount: number;
  steps: StackStep[];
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
  runPush: (value: number) => void;
  runPop: () => void;
  runPeek: () => void;
  runClear: () => void;
  loadSteps: (steps: StackStep[], autoStart?: boolean) => void;
  play: () => void;
  pause: () => void;
  resume: () => void;
  resetPlayback: () => void;
  stepForward: () => void;
  stepBackward: () => void;
  tick: () => void;
  getDisplayItems: () => number[];
  getCurrentStep: () => StackStep | null;
}

const commitItems = (step: StackStep) => ({
  items: [...step.items],
});

export const useStackStore = create<StackState>((set, get) => {
  const playback = createPlaybackActions<StackStep, StackState>(
    set,
    get,
    commitItems
  );

  const startOp = (steps: StackStep[]) => {
    set({ operationsCount: get().operationsCount + 1 });
    playback.loadSteps(steps, true);
  };

  return {
    items: randomValues(4),
    valueInput: '',
    error: null,
    operationsCount: 0,
    ...initialPlayback<StackStep>(),

    setValueInput: (v) => set({ valueInput: v, error: null }),
    ...playback,

    generateRandom: () => {
      set({
        items: randomValues(5),
        operationsCount: 0,
        ...initialPlayback<StackStep>(),
        speed: get().speed,
        autoPlay: get().autoPlay,
        error: null,
      });
    },

    resetStructure: () => {
      set({
        items: [],
        operationsCount: 0,
        ...initialPlayback<StackStep>(),
        speed: get().speed,
        autoPlay: get().autoPlay,
        error: null,
      });
    },

    runPush: (value) => startOp(pushStack(get().items, value)),
    runPop: () => startOp(popStack(get().items)),
    runPeek: () => startOp(peekStack(get().items)),
    runClear: () => startOp(clearStack(get().items)),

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

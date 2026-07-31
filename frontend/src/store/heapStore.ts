import { create } from 'zustand';
import type { PlaybackStatus } from '@/utils/linear/types';
import {
  createPlaybackActions,
  initialPlayback,
} from '@/utils/linear/playback';
import type { TreeStep } from '@/utils/tree/types';
import { treeFromHeapArray } from '@/utils/tree/helpers';
import {
  buildHeap,
  clearHeap,
  extractRoot,
  generateRandomHeap,
  heapifyHeap,
  insertHeap,
  type HeapType,
} from '@/utils/heap/operations';

interface HeapState {
  heapType: HeapType;
  array: number[];
  valueInput: string;
  steps: TreeStep[];
  currentStep: number;
  status: PlaybackStatus;
  speed: number;
  autoPlay: boolean;
  startedAt: number | null;
  elapsedMs: number;

  setHeapType: (t: HeapType) => void;
  setValueInput: (v: string) => void;
  setSpeed: (n: number) => void;
  setAutoPlay: (v: boolean) => void;
  generateRandom: () => void;
  resetStructure: () => void;
  runInsert: (value: number) => void;
  runExtract: () => void;
  runHeapify: () => void;
  runBuild: () => void;
  runClear: () => void;
  loadSteps: (steps: TreeStep[], autoStart?: boolean) => void;
  play: () => void;
  pause: () => void;
  resume: () => void;
  resetPlayback: () => void;
  stepForward: () => void;
  stepBackward: () => void;
  tick: () => void;
  getDisplayArray: () => number[];
  getCurrentStep: () => TreeStep | null;
  getDisplayRoot: () => ReturnType<typeof treeFromHeapArray>;
}

const commit = (step: TreeStep) => ({
  array: step.heapArray ? [...step.heapArray] : [],
});

export const useHeapStore = create<HeapState>((set, get) => {
  const playback = createPlaybackActions<TreeStep, HeapState>(set, get, commit);
  const start = (steps: TreeStep[]) => playback.loadSteps(steps, true);
  const initial = generateRandomHeap(7, 'min');

  return {
    heapType: 'min',
    array: initial.array,
    valueInput: '',
    ...initialPlayback<TreeStep>(),
    setHeapType: (t) => {
      const built = generateRandomHeap(get().array.length || 7, t);
      set({
        heapType: t,
        array: built.array,
        ...initialPlayback<TreeStep>(),
        speed: get().speed,
        autoPlay: get().autoPlay,
      });
    },
    setValueInput: (v) => set({ valueInput: v }),
    ...playback,
    generateRandom: () => {
      const { heapType, speed, autoPlay } = get();
      const built = generateRandomHeap(8, heapType);
      set({
        array: built.array,
        ...initialPlayback<TreeStep>(),
        speed,
        autoPlay,
      });
    },
    resetStructure: () =>
      set({
        array: [],
        ...initialPlayback<TreeStep>(),
        speed: get().speed,
        autoPlay: get().autoPlay,
      }),
    runInsert: (value) =>
      start(insertHeap(get().array, value, get().heapType)),
    runExtract: () => start(extractRoot(get().array, get().heapType)),
    runHeapify: () => start(heapifyHeap(get().array, get().heapType)),
    runBuild: () => start(buildHeap(get().array, get().heapType)),
    runClear: () => start(clearHeap(get().array, get().heapType)),
    getDisplayArray: () => {
      const { steps, currentStep, array, status } = get();
      if (steps.length && status !== 'idle') {
        return steps[currentStep]?.heapArray ?? array;
      }
      return array;
    },
    getCurrentStep: () => {
      const { steps, currentStep } = get();
      return steps[currentStep] ?? null;
    },
    getDisplayRoot: () => treeFromHeapArray(get().getDisplayArray()),
  };
});

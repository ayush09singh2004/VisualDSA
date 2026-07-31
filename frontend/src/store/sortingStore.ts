import { create } from 'zustand';
import type {
  PlaybackStatus,
  RaceAlgorithmResult,
  RaceState,
  SortingAlgorithmId,
  SortStep,
} from '@/utils/sorting/types';
import {
  DEFAULT_ARRAY_SIZE,
  DEFAULT_SPEED,
  RACE_ALGORITHM_IDS,
  SORTING_ALGORITHMS,
} from '@/utils/sorting/info';
import {
  generateRandomArray,
  parseCustomArray,
  speedToDelay,
} from '@/utils/sorting/arrayHelpers';
import { runSortingAlgorithm } from '@/utils/sorting/algorithms';

interface SortingState {
  algorithm: SortingAlgorithmId;
  array: number[];
  arraySize: number;
  speed: number;
  autoPlay: boolean;
  customInput: string;
  steps: SortStep[];
  currentStep: number;
  status: PlaybackStatus;
  startedAt: number | null;
  elapsedMs: number;
  race: RaceState;
  error: string | null;

  setAlgorithm: (id: SortingAlgorithmId) => void;
  setArraySize: (size: number) => void;
  setSpeed: (speed: number) => void;
  setAutoPlay: (value: boolean) => void;
  setCustomInput: (value: string) => void;
  generateArray: () => void;
  applyCustomArray: () => boolean;
  prepare: () => void;
  play: () => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
  stepForward: () => void;
  stepBackward: () => void;
  tick: () => void;
  getDelay: () => number;
  startRace: () => void;
  tickRace: () => void;
  stopRace: () => void;
  resetRace: () => void;
}

const emptyRace = (): RaceState => ({
  active: false,
  algorithms: [],
  winner: null,
  sharedArray: [],
  startedAt: null,
});

const buildSteps = (algorithm: SortingAlgorithmId, array: number[]) =>
  runSortingAlgorithm(algorithm, array);

const initialArray = generateRandomArray(DEFAULT_ARRAY_SIZE);

export const useSortingStore = create<SortingState>((set, get) => ({
  algorithm: 'bubble',
  array: initialArray,
  arraySize: DEFAULT_ARRAY_SIZE,
  speed: DEFAULT_SPEED,
  autoPlay: true,
  customInput: initialArray.join(', '),
  steps: [],
  currentStep: 0,
  status: 'idle',
  startedAt: null,
  elapsedMs: 0,
  race: emptyRace(),
  error: null,

  setAlgorithm: (id) => {
    const { array, status } = get();
    if (status === 'playing') return;
    set({
      algorithm: id,
      steps: buildSteps(id, array),
      currentStep: 0,
      status: 'idle',
      startedAt: null,
      elapsedMs: 0,
      error: null,
    });
  },

  setArraySize: (size) => {
    const array = generateRandomArray(size);
    const { algorithm, status } = get();
    if (status === 'playing') return;
    set({
      arraySize: size,
      array,
      steps: buildSteps(algorithm, array),
      currentStep: 0,
      status: 'idle',
      startedAt: null,
      elapsedMs: 0,
      customInput: array.join(', '),
      error: null,
    });
  },

  setSpeed: (speed) => set({ speed }),

  setAutoPlay: (value) => set({ autoPlay: value }),

  setCustomInput: (value) => set({ customInput: value, error: null }),

  generateArray: () => {
    const { arraySize, algorithm } = get();
    const array = generateRandomArray(arraySize);
    set({
      array,
      steps: buildSteps(algorithm, array),
      currentStep: 0,
      status: 'idle',
      startedAt: null,
      elapsedMs: 0,
      customInput: array.join(', '),
      error: null,
      race: emptyRace(),
    });
  },

  applyCustomArray: () => {
    const { customInput, algorithm } = get();
    const parsed = parseCustomArray(customInput);
    if (!parsed.ok) {
      set({ error: parsed.error });
      return false;
    }
    set({
      array: parsed.values,
      arraySize: parsed.values.length,
      steps: buildSteps(algorithm, parsed.values),
      currentStep: 0,
      status: 'idle',
      startedAt: null,
      elapsedMs: 0,
      error: null,
      race: emptyRace(),
    });
    return true;
  },

  prepare: () => {
    const { algorithm, array } = get();
    set({
      steps: buildSteps(algorithm, array),
      currentStep: 0,
      status: 'idle',
      startedAt: null,
      elapsedMs: 0,
    });
  },

  play: () => {
    const state = get();
    if (state.race.active) return;
    let steps = state.steps;
    if (steps.length === 0) {
      steps = buildSteps(state.algorithm, state.array);
    }
    set({
      steps,
      status: 'playing',
      currentStep: 0,
      startedAt: performance.now(),
      elapsedMs: 0,
    });
  },

  pause: () => {
    const { status, startedAt, elapsedMs } = get();
    if (status !== 'playing' || !startedAt) return;
    set({
      status: 'paused',
      elapsedMs: elapsedMs + (performance.now() - startedAt),
      startedAt: null,
    });
  },

  resume: () => {
    const { status, currentStep, steps } = get();
    if (status !== 'paused') return;
    if (currentStep >= steps.length - 1) {
      set({ status: 'finished' });
      return;
    }
    set({ status: 'playing', startedAt: performance.now() });
  },

  reset: () => {
    const { algorithm, array } = get();
    set({
      steps: buildSteps(algorithm, array),
      currentStep: 0,
      status: 'idle',
      startedAt: null,
      elapsedMs: 0,
      error: null,
    });
  },

  stepForward: () => {
    const { currentStep, steps, status, startedAt, elapsedMs } = get();
    if (steps.length === 0) return;
    if (currentStep >= steps.length - 1) {
      const extra =
        status === 'playing' && startedAt
          ? performance.now() - startedAt
          : 0;
      set({
        status: 'finished',
        startedAt: null,
        elapsedMs: elapsedMs + extra,
      });
      return;
    }
    set({
      currentStep: currentStep + 1,
      status: status === 'idle' ? 'paused' : status,
    });
  },

  stepBackward: () => {
    const { currentStep, status } = get();
    if (currentStep <= 0) return;
    set({
      currentStep: currentStep - 1,
      status: status === 'playing' ? 'paused' : status === 'finished' ? 'paused' : status,
      startedAt: null,
    });
  },

  tick: () => {
    const { status, currentStep, steps, startedAt, elapsedMs } = get();
    if (status !== 'playing') return;

    if (currentStep >= steps.length - 1) {
      const extra = startedAt ? performance.now() - startedAt : 0;
      set({
        status: 'finished',
        startedAt: null,
        elapsedMs: elapsedMs + extra,
      });
      return;
    }

    set({ currentStep: currentStep + 1 });
  },

  getDelay: () => speedToDelay(get().speed),

  startRace: () => {
    const { array } = get();
    const startedAt = performance.now();
    const algorithms: RaceAlgorithmResult[] = RACE_ALGORITHM_IDS.map((id) => {
      const steps = runSortingAlgorithm(id, array);
      return {
        id,
        name: SORTING_ALGORITHMS[id].name,
        steps,
        currentStep: 0,
        comparisons: 0,
        swaps: 0,
        executionTimeMs: 0,
        completed: false,
        progress: 0,
      };
    });

    set({
      status: 'idle',
      race: {
        active: true,
        algorithms,
        winner: null,
        sharedArray: [...array],
        startedAt,
      },
    });
  },

  tickRace: () => {
    const { race } = get();
    if (!race.active || !race.startedAt) return;

    const now = performance.now();
    let winner = race.winner;

    const algorithms = race.algorithms.map((algo) => {
      if (algo.completed) return algo;

      const nextStep = Math.min(algo.currentStep + 1, algo.steps.length - 1);
      const step = algo.steps[nextStep];
      const completed = nextStep >= algo.steps.length - 1;
      const progress =
        algo.steps.length <= 1
          ? 100
          : Math.round((nextStep / (algo.steps.length - 1)) * 100);

      if (completed && !winner) {
        winner = algo.id;
      }

      return {
        ...algo,
        currentStep: nextStep,
        comparisons: step?.comparisons ?? algo.comparisons,
        swaps: step?.swaps ?? algo.swaps,
        executionTimeMs: completed
          ? algo.executionTimeMs || now - (race.startedAt as number)
          : now - (race.startedAt as number),
        completed,
        progress,
      };
    });

    const allDone = algorithms.every((a) => a.completed);

    set({
      race: {
        ...race,
        algorithms,
        winner,
        active: !allDone,
      },
    });
  },

  stopRace: () => {
    set((state) => ({
      race: { ...state.race, active: false },
    }));
  },

  resetRace: () => set({ race: emptyRace() }),
}));

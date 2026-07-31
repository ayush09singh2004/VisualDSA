import type { PlaybackStatus } from './types';

export interface PlaybackSlice<TStep> {
  steps: TStep[];
  currentStep: number;
  status: PlaybackStatus;
  speed: number;
  autoPlay: boolean;
  startedAt: number | null;
  elapsedMs: number;
}

export const initialPlayback = <TStep>(): PlaybackSlice<TStep> => ({
  steps: [],
  currentStep: 0,
  status: 'idle',
  speed: 50,
  autoPlay: true,
  startedAt: null,
  elapsedMs: 0,
});

type SetFn<T> = (
  partial: Partial<T> | ((state: T) => Partial<T>)
) => void;

type GetFn<T> = () => T;

type PlaybackState<TStep> = PlaybackSlice<TStep> & {
  commitFromStep?: (step: TStep) => void;
};

export const createPlaybackActions = <
  TStep,
  TState extends PlaybackState<TStep>,
>(
  set: SetFn<TState>,
  get: GetFn<TState>,
  onFinish?: (finalStep: TStep) => Partial<TState> | void
) => ({
  setSpeed: (speed: number) => set({ speed } as Partial<TState>),
  setAutoPlay: (autoPlay: boolean) => set({ autoPlay } as Partial<TState>),

  loadSteps: (steps: TStep[], autoStart = true) => {
    set({
      steps,
      currentStep: 0,
      status: autoStart ? 'playing' : 'idle',
      startedAt: autoStart ? performance.now() : null,
      elapsedMs: 0,
    } as Partial<TState>);
  },

  play: () => {
    const { steps } = get();
    if (steps.length === 0) return;
    set({
      status: 'playing',
      currentStep: 0,
      startedAt: performance.now(),
      elapsedMs: 0,
    } as Partial<TState>);
  },

  pause: () => {
    const { status, startedAt, elapsedMs } = get();
    if (status !== 'playing' || !startedAt) return;
    set({
      status: 'paused',
      elapsedMs: elapsedMs + (performance.now() - startedAt),
      startedAt: null,
    } as Partial<TState>);
  },

  resume: () => {
    const { status, currentStep, steps } = get();
    if (status !== 'paused') return;
    if (currentStep >= steps.length - 1) {
      set({ status: 'finished' } as Partial<TState>);
      return;
    }
    set({ status: 'playing', startedAt: performance.now() } as Partial<TState>);
  },

  resetPlayback: () => {
    set({
      currentStep: 0,
      status: 'idle',
      startedAt: null,
      elapsedMs: 0,
      steps: [],
    } as unknown as Partial<TState>);
  },

  stepForward: () => {
    const { currentStep, steps, status, startedAt, elapsedMs } = get();
    if (steps.length === 0) return;
    if (currentStep >= steps.length - 1) {
      const extra =
        status === 'playing' && startedAt
          ? performance.now() - startedAt
          : 0;
      const finalStep = steps[steps.length - 1];
      const extraState = onFinish?.(finalStep) ?? {};
      set({
        status: 'finished',
        startedAt: null,
        elapsedMs: elapsedMs + extra,
        ...extraState,
      } as Partial<TState>);
      return;
    }
    set({
      currentStep: currentStep + 1,
      status: status === 'idle' ? 'paused' : status,
    } as Partial<TState>);
  },

  stepBackward: () => {
    const { currentStep, status } = get();
    if (currentStep <= 0) return;
    set({
      currentStep: currentStep - 1,
      status:
        status === 'playing'
          ? 'paused'
          : status === 'finished'
            ? 'paused'
            : status,
      startedAt: null,
    } as Partial<TState>);
  },

  tick: () => {
    const { status, currentStep, steps, startedAt, elapsedMs } = get();
    if (status !== 'playing') return;

    if (currentStep >= steps.length - 1) {
      const extra = startedAt ? performance.now() - startedAt : 0;
      const finalStep = steps[steps.length - 1];
      const extraState = onFinish?.(finalStep) ?? {};
      set({
        status: 'finished',
        startedAt: null,
        elapsedMs: elapsedMs + extra,
        ...extraState,
      } as Partial<TState>);
      return;
    }

    set({ currentStep: currentStep + 1 } as Partial<TState>);
  },
});

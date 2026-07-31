export type SortingAlgorithmId =
  | 'bubble'
  | 'selection'
  | 'insertion'
  | 'merge'
  | 'quick'
  | 'heap';

export type BarHighlight = 'default' | 'comparing' | 'swapping' | 'sorted' | 'pivot';

export interface SortStep {
  array: number[];
  comparing: number[];
  swapping: number[];
  sorted: number[];
  pivot: number[];
  explanation: string;
  comparisons: number;
  swaps: number;
}

export interface AlgorithmComplexity {
  id: SortingAlgorithmId;
  name: string;
  best: string;
  average: string;
  worst: string;
  space: string;
  stable: boolean;
  inPlace: boolean;
  description: string;
}

export type PlaybackStatus = 'idle' | 'playing' | 'paused' | 'finished';

export interface RaceAlgorithmResult {
  id: SortingAlgorithmId;
  name: string;
  steps: SortStep[];
  currentStep: number;
  comparisons: number;
  swaps: number;
  executionTimeMs: number;
  completed: boolean;
  progress: number;
}

export interface RaceState {
  active: boolean;
  algorithms: RaceAlgorithmResult[];
  winner: SortingAlgorithmId | null;
  sharedArray: number[];
  startedAt: number | null;
}

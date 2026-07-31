export type PlaybackStatus = 'idle' | 'playing' | 'paused' | 'finished';

export interface LinearStepBase {
  explanation: string;
  operation: string;
  timeComplexity: string;
  spaceComplexity: string;
  visited: number;
}

export interface StatItem {
  label: string;
  value: string | number;
}

export interface ComplexityInfo {
  time: string;
  space: string;
  operation: string;
  visited: number;
  executionMs: number;
}

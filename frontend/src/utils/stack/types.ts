import type { LinearStepBase } from '@/utils/linear/types';

export type StackOp = 'push' | 'pop' | 'peek' | 'clear' | 'idle';

export interface StackStep extends LinearStepBase {
  items: number[];
  highlightTop: boolean;
  animatingIndex: number | null;
  action: 'none' | 'push' | 'pop' | 'peek';
}

import type { LinearStepBase } from '@/utils/linear/types';

export type QueueOp = 'enqueue' | 'dequeue' | 'front' | 'rear' | 'clear' | 'idle';

export interface QueueStep extends LinearStepBase {
  items: number[];
  highlightFront: boolean;
  highlightRear: boolean;
  animatingIndex: number | null;
  action: 'none' | 'enqueue' | 'dequeue' | 'front' | 'rear';
}

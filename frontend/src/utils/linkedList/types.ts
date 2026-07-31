import type { LinearStepBase } from '@/utils/linear/types';

export interface ListNode {
  id: string;
  value: number;
}

export type LinkedListOp =
  | 'insert-head'
  | 'insert-tail'
  | 'insert-index'
  | 'delete-value'
  | 'delete-index'
  | 'search'
  | 'reverse'
  | 'clear'
  | 'idle';

export interface LinkedListStep extends LinearStepBase {
  nodes: ListNode[];
  highlight: number[];
  pointerFrom: number | null;
  pointerTo: number | null;
  creating: number | null;
  deleting: number | null;
}

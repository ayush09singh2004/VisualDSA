import type { LinearStepBase } from '@/utils/linear/types';

export interface TreeNode {
  id: string;
  value: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

export interface LayoutNode {
  id: string;
  value: number;
  x: number;
  y: number;
  depth: number;
}

export interface LayoutEdge {
  id: string;
  fromId: string;
  toId: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface TreeLayout {
  nodes: LayoutNode[];
  edges: LayoutEdge[];
  width: number;
  height: number;
}

export type TraversalType = 'preorder' | 'inorder' | 'postorder' | 'levelorder';

export interface TreeStep extends LinearStepBase {
  root: TreeNode | null;
  highlightIds: string[];
  pathIds: string[];
  comparingIds: string[];
  insertingId: string | null;
  deletingId: string | null;
  comparisons: number;
  swaps: number;
  traversal: string;
  heapArray?: number[];
  heapType?: 'min' | 'max';
  heapHighlightIndices?: number[];
}

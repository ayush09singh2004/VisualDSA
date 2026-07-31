import type { LinearStepBase } from '@/utils/linear/types';

export type PathAlgorithmId = 'bfs' | 'dfs' | 'dijkstra' | 'astar';
export type MazeType = 'recursive' | 'random';
export type DrawMode = 'wall' | 'erase' | 'weight' | 'start' | 'end';

export type CellKind = 'empty' | 'wall' | 'weight' | 'start' | 'end';

export interface GridCell {
  row: number;
  col: number;
  kind: CellKind;
  weight: number;
}

export interface CellCoord {
  row: number;
  col: number;
}

export interface PathStep extends LinearStepBase {
  visitedCells: string[];
  currentCell: string | null;
  pathCells: string[];
  wallOverlay: string[];
  queueSize: number;
  pathLength: number;
}

export const WEIGHT_COST = 5;
export const DEFAULT_COST = 1;

export const ALGORITHM_INFO: Record<
  PathAlgorithmId,
  { name: string; time: string; space: string }
> = {
  bfs: { name: 'BFS', time: 'O(V + E)', space: 'O(V)' },
  dfs: { name: 'DFS', time: 'O(V + E)', space: 'O(V)' },
  dijkstra: { name: "Dijkstra", time: 'O((V + E) log V)', space: 'O(V)' },
  astar: { name: 'A*', time: 'O((V + E) log V)', space: 'O(V)' },
};

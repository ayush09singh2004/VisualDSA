import type { GridCell, PathAlgorithmId, PathStep } from '../types';
import { runBFS } from './bfs';
import { runDFS } from './dfs';
import { runDijkstra } from './dijkstra';
import { runAStar } from './astar';

export const runPathAlgorithm = (
  id: PathAlgorithmId,
  grid: GridCell[][]
): PathStep[] => {
  switch (id) {
    case 'bfs':
      return runBFS(grid);
    case 'dfs':
      return runDFS(grid);
    case 'dijkstra':
      return runDijkstra(grid);
    case 'astar':
      return runAStar(grid);
    default:
      return [];
  }
};

export { runBFS, runDFS, runDijkstra, runAStar };

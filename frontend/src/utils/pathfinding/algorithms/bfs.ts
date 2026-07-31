import type { GridCell, PathStep } from '../types';
import {
  cellKey,
  createPathStep,
  findCell,
  getNeighbors,
  isWalkable,
  reconstructPath,
} from '../helpers';

export const runBFS = (grid: GridCell[][]): PathStep[] => {
  const steps: PathStep[] = [];
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;
  const start = findCell(grid, 'start');
  const end = findCell(grid, 'end');

  if (!start || !end) {
    return [
      createPathStep({
        explanation: 'Start or end node is missing.',
        operation: 'BFS',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
      }),
    ];
  }

  const startKey = cellKey(start.row, start.col);
  const endKey = cellKey(end.row, end.col);
  const visited = new Set<string>([startKey]);
  const cameFrom = new Map<string, string | null>([[startKey, null]]);
  const queue: string[] = [startKey];

  steps.push(
    createPathStep({
      explanation: `Starting BFS from (${start.row}, ${start.col}). Current cell added to queue.`,
      operation: 'BFS',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      currentCell: startKey,
      visitedCells: [startKey],
      queueSize: 1,
    })
  );

  while (queue.length) {
    const current = queue.shift()!;
    const [r, c] = current.split('-').map(Number);

    steps.push(
      createPathStep({
        explanation: `Dequeued current cell (${r}, ${c}).`,
        operation: 'BFS',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
        currentCell: current,
        visitedCells: [...visited],
        queueSize: queue.length,
      })
    );

    if (current === endKey) {
      const path = reconstructPath(cameFrom, endKey);
      steps.push(
        createPathStep({
          explanation: 'Destination reached. Backtracking shortest path.',
          operation: 'BFS',
          timeComplexity: 'O(V + E)',
          spaceComplexity: 'O(V)',
          currentCell: current,
          visitedCells: [...visited],
          pathCells: path,
          pathLength: Math.max(0, path.length - 1),
          queueSize: queue.length,
        })
      );
      return steps;
    }

    for (const n of getNeighbors(r, c, rows, cols)) {
      const key = cellKey(n.row, n.col);
      if (visited.has(key) || !isWalkable(grid[n.row][n.col])) continue;
      visited.add(key);
      cameFrom.set(key, current);
      queue.push(key);
      steps.push(
        createPathStep({
          explanation: `Neighbor discovered at (${n.row}, ${n.col}) and added to queue.`,
          operation: 'BFS',
          timeComplexity: 'O(V + E)',
          spaceComplexity: 'O(V)',
          currentCell: key,
          visitedCells: [...visited],
          queueSize: queue.length,
        })
      );
    }
  }

  steps.push(
    createPathStep({
      explanation: 'No path exists from start to end.',
      operation: 'BFS',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      visitedCells: [...visited],
      queueSize: 0,
    })
  );

  return steps;
};

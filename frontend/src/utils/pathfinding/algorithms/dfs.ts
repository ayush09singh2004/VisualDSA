import type { GridCell, PathStep } from '../types';
import {
  cellKey,
  createPathStep,
  findCell,
  getNeighbors,
  isWalkable,
  reconstructPath,
} from '../helpers';

export const runDFS = (grid: GridCell[][]): PathStep[] => {
  const steps: PathStep[] = [];
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;
  const start = findCell(grid, 'start');
  const end = findCell(grid, 'end');

  if (!start || !end) {
    return [
      createPathStep({
        explanation: 'Start or end node is missing.',
        operation: 'DFS',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
      }),
    ];
  }

  const startKey = cellKey(start.row, start.col);
  const endKey = cellKey(end.row, end.col);
  const visited = new Set<string>();
  const cameFrom = new Map<string, string | null>();
  const stack: string[] = [startKey];
  cameFrom.set(startKey, null);

  steps.push(
    createPathStep({
      explanation: `Starting DFS from (${start.row}, ${start.col}). Current cell added to stack.`,
      operation: 'DFS',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      currentCell: startKey,
      queueSize: 1,
    })
  );

  while (stack.length) {
    const current = stack.pop()!;
    if (visited.has(current)) continue;
    visited.add(current);
    const [r, c] = current.split('-').map(Number);

    steps.push(
      createPathStep({
        explanation: `Visiting cell (${r}, ${c}) from the stack.`,
        operation: 'DFS',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
        currentCell: current,
        visitedCells: [...visited],
        queueSize: stack.length,
      })
    );

    if (current === endKey) {
      const path = reconstructPath(cameFrom, endKey);
      steps.push(
        createPathStep({
          explanation: 'Destination reached. Backtracking path.',
          operation: 'DFS',
          timeComplexity: 'O(V + E)',
          spaceComplexity: 'O(V)',
          currentCell: current,
          visitedCells: [...visited],
          pathCells: path,
          pathLength: Math.max(0, path.length - 1),
          queueSize: stack.length,
        })
      );
      return steps;
    }

    const neighbors = getNeighbors(r, c, rows, cols).reverse();
    for (const n of neighbors) {
      const key = cellKey(n.row, n.col);
      if (visited.has(key) || !isWalkable(grid[n.row][n.col])) continue;
      if (!cameFrom.has(key)) cameFrom.set(key, current);
      stack.push(key);
      steps.push(
        createPathStep({
          explanation: `Neighbor discovered at (${n.row}, ${n.col}) and pushed to stack.`,
          operation: 'DFS',
          timeComplexity: 'O(V + E)',
          spaceComplexity: 'O(V)',
          currentCell: key,
          visitedCells: [...visited],
          queueSize: stack.length,
        })
      );
    }
  }

  steps.push(
    createPathStep({
      explanation: 'No path found with DFS.',
      operation: 'DFS',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      visitedCells: [...visited],
      queueSize: 0,
    })
  );

  return steps;
};

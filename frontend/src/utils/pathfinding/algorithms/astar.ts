import type { GridCell, PathStep } from '../types';
import {
  cellCost,
  cellKey,
  createPathStep,
  findCell,
  getNeighbors,
  isWalkable,
  reconstructPath,
} from '../helpers';

const heuristic = (r: number, c: number, er: number, ec: number) =>
  Math.abs(r - er) + Math.abs(c - ec);

export const runAStar = (grid: GridCell[][]): PathStep[] => {
  const steps: PathStep[] = [];
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;
  const start = findCell(grid, 'start');
  const end = findCell(grid, 'end');

  if (!start || !end) {
    return [
      createPathStep({
        explanation: 'Start or end node is missing.',
        operation: 'A*',
        timeComplexity: 'O((V + E) log V)',
        spaceComplexity: 'O(V)',
      }),
    ];
  }

  const startKey = cellKey(start.row, start.col);
  const endKey = cellKey(end.row, end.col);
  const gScore = new Map<string, number>([[startKey, 0]]);
  const fScore = new Map<string, number>([
    [startKey, heuristic(start.row, start.col, end.row, end.col)],
  ]);
  const cameFrom = new Map<string, string | null>([[startKey, null]]);
  const open = new Set<string>([startKey]);
  const closed = new Set<string>();

  steps.push(
    createPathStep({
      explanation: `Starting A* from (${start.row}, ${start.col}). Current cell added to open set.`,
      operation: 'A*',
      timeComplexity: 'O((V + E) log V)',
      spaceComplexity: 'O(V)',
      currentCell: startKey,
      queueSize: 1,
    })
  );

  while (open.size) {
    let current: string | null = null;
    let bestF = Infinity;
    for (const key of open) {
      const f = fScore.get(key) ?? Infinity;
      if (f < bestF) {
        bestF = f;
        current = key;
      }
    }
    if (!current) break;

    open.delete(current);
    closed.add(current);
    const [r, c] = current.split('-').map(Number);

    steps.push(
      createPathStep({
        explanation: `Expanding cell (${r}, ${c}) with f-score ${bestF}.`,
        operation: 'A*',
        timeComplexity: 'O((V + E) log V)',
        spaceComplexity: 'O(V)',
        currentCell: current,
        visitedCells: [...closed],
        queueSize: open.size,
      })
    );

    if (current === endKey) {
      const path = reconstructPath(cameFrom, endKey);
      steps.push(
        createPathStep({
          explanation: 'Destination reached. Backtracking shortest path.',
          operation: 'A*',
          timeComplexity: 'O((V + E) log V)',
          spaceComplexity: 'O(V)',
          currentCell: current,
          visitedCells: [...closed],
          pathCells: path,
          pathLength: Math.max(0, path.length - 1),
          queueSize: open.size,
        })
      );
      return steps;
    }

    for (const n of getNeighbors(r, c, rows, cols)) {
      const key = cellKey(n.row, n.col);
      if (closed.has(key) || !isWalkable(grid[n.row][n.col])) continue;

      const tentative =
        (gScore.get(current) ?? Infinity) + cellCost(grid[n.row][n.col]);

      if (tentative < (gScore.get(key) ?? Infinity)) {
        cameFrom.set(key, current);
        gScore.set(key, tentative);
        fScore.set(
          key,
          tentative + heuristic(n.row, n.col, end.row, end.col)
        );
        open.add(key);
        steps.push(
          createPathStep({
            explanation: `Neighbor discovered at (${n.row}, ${n.col}). Updating shortest distance / f-score.`,
            operation: 'A*',
            timeComplexity: 'O((V + E) log V)',
            spaceComplexity: 'O(V)',
            currentCell: key,
            visitedCells: [...closed],
            queueSize: open.size,
          })
        );
      }
    }
  }

  steps.push(
    createPathStep({
      explanation: 'No path found with A*.',
      operation: 'A*',
      timeComplexity: 'O((V + E) log V)',
      spaceComplexity: 'O(V)',
      visitedCells: [...closed],
      queueSize: 0,
    })
  );

  return steps;
};

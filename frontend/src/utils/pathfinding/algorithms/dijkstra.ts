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

export const runDijkstra = (grid: GridCell[][]): PathStep[] => {
  const steps: PathStep[] = [];
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;
  const start = findCell(grid, 'start');
  const end = findCell(grid, 'end');

  if (!start || !end) {
    return [
      createPathStep({
        explanation: 'Start or end node is missing.',
        operation: 'Dijkstra',
        timeComplexity: 'O((V + E) log V)',
        spaceComplexity: 'O(V)',
      }),
    ];
  }

  const startKey = cellKey(start.row, start.col);
  const endKey = cellKey(end.row, end.col);
  const dist = new Map<string, number>();
  const cameFrom = new Map<string, string | null>();
  const visited = new Set<string>();

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      dist.set(cellKey(r, c), Infinity);
    }
  }
  dist.set(startKey, 0);
  cameFrom.set(startKey, null);

  steps.push(
    createPathStep({
      explanation: `Starting Dijkstra from (${start.row}, ${start.col}).`,
      operation: 'Dijkstra',
      timeComplexity: 'O((V + E) log V)',
      spaceComplexity: 'O(V)',
      currentCell: startKey,
      visitedCells: [],
      queueSize: rows * cols,
    })
  );

  while (visited.size < rows * cols) {
    let u: string | null = null;
    let best = Infinity;
    for (const [key, d] of dist) {
      if (!visited.has(key) && d < best) {
        best = d;
        u = key;
      }
    }
    if (u === null || best === Infinity) break;

    visited.add(u);
    const [r, c] = u.split('-').map(Number);

    steps.push(
      createPathStep({
        explanation: `Selected cell (${r}, ${c}) with distance ${best}.`,
        operation: 'Dijkstra',
        timeComplexity: 'O((V + E) log V)',
        spaceComplexity: 'O(V)',
        currentCell: u,
        visitedCells: [...visited],
        queueSize: rows * cols - visited.size,
      })
    );

    if (u === endKey) {
      const path = reconstructPath(cameFrom, endKey);
      steps.push(
        createPathStep({
          explanation: 'Destination reached. Backtracking shortest path.',
          operation: 'Dijkstra',
          timeComplexity: 'O((V + E) log V)',
          spaceComplexity: 'O(V)',
          currentCell: u,
          visitedCells: [...visited],
          pathCells: path,
          pathLength: Math.max(0, path.length - 1),
          queueSize: 0,
        })
      );
      return steps;
    }

    if (!isWalkable(grid[r][c]) && u !== startKey) continue;

    for (const n of getNeighbors(r, c, rows, cols)) {
      const key = cellKey(n.row, n.col);
      if (visited.has(key) || !isWalkable(grid[n.row][n.col])) continue;
      const alt = best + cellCost(grid[n.row][n.col]);
      if (alt < (dist.get(key) ?? Infinity)) {
        dist.set(key, alt);
        cameFrom.set(key, u);
        steps.push(
          createPathStep({
            explanation: `Updating shortest distance of (${n.row}, ${n.col}) to ${alt}.`,
            operation: 'Dijkstra',
            timeComplexity: 'O((V + E) log V)',
            spaceComplexity: 'O(V)',
            currentCell: key,
            visitedCells: [...visited],
            queueSize: rows * cols - visited.size,
          })
        );
      }
    }
  }

  steps.push(
    createPathStep({
      explanation: 'No path found with Dijkstra.',
      operation: 'Dijkstra',
      timeComplexity: 'O((V + E) log V)',
      spaceComplexity: 'O(V)',
      visitedCells: [...visited],
      queueSize: 0,
    })
  );

  return steps;
};

import type { GridCell, PathStep } from '../types';
import { cellKey, createPathStep, findCell } from '../helpers';

export const generateRandomMazeSteps = (grid: GridCell[][]): PathStep[] => {
  const steps: PathStep[] = [];
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;
  const start = findCell(grid, 'start');
  const end = findCell(grid, 'end');
  const walls: string[] = [];

  steps.push(
    createPathStep({
      explanation: 'Generating a random maze by placing walls with probability.',
      operation: 'Random Maze',
      timeComplexity: 'O(R × C)',
      spaceComplexity: 'O(R × C)',
    })
  );

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (start && r === start.row && c === start.col) continue;
      if (end && r === end.row && c === end.col) continue;
      if (Math.random() < 0.28) {
        const key = cellKey(r, c);
        walls.push(key);
        if (walls.length % 8 === 0) {
          steps.push(
            createPathStep({
              explanation: `Placing wall at (${r}, ${c}).`,
              operation: 'Random Maze',
              timeComplexity: 'O(R × C)',
              spaceComplexity: 'O(R × C)',
              wallOverlay: [...walls],
              currentCell: key,
            })
          );
        }
      }
    }
  }

  steps.push(
    createPathStep({
      explanation: `Random maze complete. Placed ${walls.length} wall(s).`,
      operation: 'Random Maze',
      timeComplexity: 'O(R × C)',
      spaceComplexity: 'O(R × C)',
      wallOverlay: [...walls],
    })
  );

  return steps;
};

export const applyWallOverlay = (
  grid: GridCell[][],
  walls: string[]
): GridCell[][] => {
  const next = grid.map((row) => row.map((cell) => ({ ...cell })));
  const start = findCell(next, 'start');
  const end = findCell(next, 'end');

  for (const row of next) {
    for (const cell of row) {
      if (cell.kind === 'wall') {
        cell.kind = 'empty';
        cell.weight = 1;
      }
    }
  }

  for (const key of walls) {
    const [r, c] = key.split('-').map(Number);
    if (
      start && start.row === r && start.col === c
    )
      continue;
    if (end && end.row === r && end.col === c) continue;
    if (next[r]?.[c]) {
      next[r][c].kind = 'wall';
      next[r][c].weight = 1;
    }
  }
  return next;
};

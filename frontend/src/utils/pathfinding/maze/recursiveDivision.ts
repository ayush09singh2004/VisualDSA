import type { GridCell, PathStep } from '../types';
import { cellKey, createPathStep, findCell } from '../helpers';

const isStartOrEnd = (
  r: number,
  c: number,
  start: { row: number; col: number } | null,
  end: { row: number; col: number } | null
) =>
  (start && start.row === r && start.col === c) ||
  (end && end.row === r && end.col === c);

export const generateRecursiveDivisionSteps = (
  grid: GridCell[][]
): PathStep[] => {
  const steps: PathStep[] = [];
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;
  const start = findCell(grid, 'start');
  const end = findCell(grid, 'end');
  const walls: string[] = [];
  let sinceLastStep = 0;

  const pushWall = (r: number, c: number, note: string, force = false) => {
    if (r < 0 || c < 0 || r >= rows || c >= cols) return;
    if (isStartOrEnd(r, c, start, end)) return;
    const key = cellKey(r, c);
    if (walls.includes(key)) return;
    walls.push(key);
    sinceLastStep++;
    if (force || sinceLastStep >= 4) {
      sinceLastStep = 0;
      steps.push(
        createPathStep({
          explanation: note,
          operation: 'Recursive Division',
          timeComplexity: 'O(R × C)',
          spaceComplexity: 'O(R × C)',
          wallOverlay: [...walls],
          currentCell: key,
        })
      );
    }
  };

  steps.push(
    createPathStep({
      explanation: 'Starting Recursive Division maze generation.',
      operation: 'Recursive Division',
      timeComplexity: 'O(R × C)',
      spaceComplexity: 'O(R × C)',
    })
  );

  // Outer boundary
  for (let c = 0; c < cols; c++) {
    pushWall(0, c, `Drawing top boundary wall at (0, ${c}).`);
    pushWall(rows - 1, c, `Drawing bottom boundary wall at (${rows - 1}, ${c}).`);
  }
  for (let r = 0; r < rows; r++) {
    pushWall(r, 0, `Drawing left boundary wall at (${r}, 0).`);
    pushWall(r, cols - 1, `Drawing right boundary wall at (${r}, ${cols - 1}).`);
  }

  const divide = (
    r0: number,
    c0: number,
    r1: number,
    c1: number,
    orientation: 'H' | 'V'
  ) => {
    const height = r1 - r0;
    const width = c1 - c0;
    if (height < 2 || width < 2) return;

    const horizontal =
      orientation === 'H'
        ? true
        : orientation === 'V'
          ? false
          : height > width;

    if (horizontal) {
      const wallRow =
        r0 + 1 + 2 * Math.floor(Math.random() * Math.floor(height / 2));
      const passage =
        c0 + 2 * Math.floor(Math.random() * Math.floor((width + 1) / 2));
      for (let c = c0; c <= c1; c++) {
        if (c === passage) continue;
        pushWall(
          wallRow,
          c,
          `Drawing horizontal division wall at (${wallRow}, ${c}).`
        );
      }
      divide(r0, c0, wallRow - 1, c1, chooseOrientation(wallRow - r0, width));
      divide(wallRow + 1, c0, r1, c1, chooseOrientation(r1 - wallRow, width));
    } else {
      const wallCol =
        c0 + 1 + 2 * Math.floor(Math.random() * Math.floor(width / 2));
      const passage =
        r0 + 2 * Math.floor(Math.random() * Math.floor((height + 1) / 2));
      for (let r = r0; r <= r1; r++) {
        if (r === passage) continue;
        pushWall(
          r,
          wallCol,
          `Drawing vertical division wall at (${r}, ${wallCol}).`
        );
      }
      divide(r0, c0, r1, wallCol - 1, chooseOrientation(height, wallCol - c0));
      divide(r0, wallCol + 1, r1, c1, chooseOrientation(height, c1 - wallCol));
    }
  };

  const chooseOrientation = (h: number, w: number): 'H' | 'V' => {
    if (h < w) return 'V';
    if (w < h) return 'H';
    return Math.random() < 0.5 ? 'H' : 'V';
  };

  divide(1, 1, rows - 2, cols - 2, chooseOrientation(rows - 2, cols - 2));

  // Thin out steps if too many - keep every Nth for performance but final state full
  // Actually maze can generate many steps; for UX we already push each wall.
  // For large grids this could be huge - sample intermediate steps in store later if needed.

  steps.push(
    createPathStep({
      explanation: `Recursive Division complete. Built ${walls.length} wall(s).`,
      operation: 'Recursive Division',
      timeComplexity: 'O(R × C)',
      spaceComplexity: 'O(R × C)',
      wallOverlay: [...walls],
    })
  );

  return steps;
};

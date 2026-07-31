import type { CellCoord, CellKind, GridCell, PathStep } from './types';
import { DEFAULT_COST, WEIGHT_COST } from './types';

export const cellKey = (row: number, col: number): string => `${row}-${col}`;

export const parseKey = (key: string): CellCoord => {
  const [row, col] = key.split('-').map(Number);
  return { row, col };
};

export const createEmptyGrid = (
  rows: number,
  cols: number,
  start: CellCoord,
  end: CellCoord
): GridCell[][] => {
  const grid: GridCell[][] = [];
  for (let r = 0; r < rows; r++) {
    const row: GridCell[] = [];
    for (let c = 0; c < cols; c++) {
      let kind: CellKind = 'empty';
      if (r === start.row && c === start.col) kind = 'start';
      else if (r === end.row && c === end.col) kind = 'end';
      row.push({
        row: r,
        col: c,
        kind,
        weight: DEFAULT_COST,
      });
    }
    grid.push(row);
  }
  return grid;
};

export const cloneGrid = (grid: GridCell[][]): GridCell[][] =>
  grid.map((row) => row.map((cell) => ({ ...cell })));

export const getNeighbors = (
  row: number,
  col: number,
  rows: number,
  cols: number
): CellCoord[] => {
  const dirs = [
    { row: -1, col: 0 },
    { row: 1, col: 0 },
    { row: 0, col: -1 },
    { row: 0, col: 1 },
  ];
  return dirs
    .map((d) => ({ row: row + d.row, col: col + d.col }))
    .filter((n) => n.row >= 0 && n.row < rows && n.col >= 0 && n.col < cols);
};

export const findCell = (
  grid: GridCell[][],
  kind: CellKind
): CellCoord | null => {
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      if (grid[r][c].kind === kind) return { row: r, col: c };
    }
  }
  return null;
};

export const isWalkable = (cell: GridCell): boolean => cell.kind !== 'wall';

export const cellCost = (cell: GridCell): number =>
  cell.kind === 'weight' ? cell.weight : DEFAULT_COST;

export const createPathStep = (
  partial: Partial<PathStep> &
    Pick<
      PathStep,
      'explanation' | 'operation' | 'timeComplexity' | 'spaceComplexity'
    >
): PathStep => ({
  explanation: partial.explanation,
  operation: partial.operation,
  timeComplexity: partial.timeComplexity,
  spaceComplexity: partial.spaceComplexity,
  visited: partial.visited ?? partial.visitedCells?.length ?? 0,
  visitedCells: partial.visitedCells ?? [],
  currentCell: partial.currentCell ?? null,
  pathCells: partial.pathCells ?? [],
  wallOverlay: partial.wallOverlay ?? [],
  queueSize: partial.queueSize ?? 0,
  pathLength: partial.pathLength ?? 0,
});

export const reconstructPath = (
  cameFrom: Map<string, string | null>,
  endKey: string
): string[] => {
  const path: string[] = [];
  let current: string | null = endKey;
  while (current) {
    path.unshift(current);
    current = cameFrom.get(current) ?? null;
  }
  return path;
};

export const defaultStartEnd = (
  rows: number,
  cols: number
): { start: CellCoord; end: CellCoord } => ({
  start: { row: Math.floor(rows / 2), col: Math.floor(cols * 0.2) },
  end: { row: Math.floor(rows / 2), col: Math.floor(cols * 0.8) },
});

export const clearPathVisualOnly = (grid: GridCell[][]): GridCell[][] =>
  cloneGrid(grid);

export const clearWalls = (grid: GridCell[][]): GridCell[][] => {
  const next = cloneGrid(grid);
  for (const row of next) {
    for (const cell of row) {
      if (cell.kind === 'wall' || cell.kind === 'weight') {
        cell.kind = 'empty';
        cell.weight = DEFAULT_COST;
      }
    }
  }
  return next;
};

export const setCellKind = (
  grid: GridCell[][],
  row: number,
  col: number,
  kind: CellKind
): GridCell[][] => {
  const next = cloneGrid(grid);
  const rows = next.length;
  const cols = next[0]?.length ?? 0;
  if (row < 0 || col < 0 || row >= rows || col >= cols) return grid;

  if (kind === 'start' || kind === 'end') {
    for (const r of next) {
      for (const c of r) {
        if (c.kind === kind) {
          c.kind = 'empty';
          c.weight = DEFAULT_COST;
        }
      }
    }
  }

  const target = next[row][col];
  if (
    (kind === 'wall' || kind === 'weight' || kind === 'empty') &&
    (target.kind === 'start' || target.kind === 'end')
  ) {
    return grid;
  }

  target.kind = kind;
  target.weight = kind === 'weight' ? WEIGHT_COST : DEFAULT_COST;
  return next;
};

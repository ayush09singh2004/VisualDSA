import { create } from 'zustand';
import type { PlaybackStatus } from '@/utils/linear/types';
import {
  createPlaybackActions,
  initialPlayback,
} from '@/utils/linear/playback';
import type {
  DrawMode,
  GridCell,
  MazeType,
  PathAlgorithmId,
  PathStep,
} from '@/utils/pathfinding/types';
import {
  clearWalls,
  createEmptyGrid,
  defaultStartEnd,
  setCellKind,
} from '@/utils/pathfinding/helpers';
import { runPathAlgorithm } from '@/utils/pathfinding/algorithms';
import {
  applyWallOverlay,
  generateRandomMazeSteps,
  generateRecursiveDivisionSteps,
} from '@/utils/pathfinding/maze';

const ROWS = 19;
const COLS = 39;

interface PathfindingState {
  rows: number;
  cols: number;
  grid: GridCell[][];
  algorithm: PathAlgorithmId;
  drawMode: DrawMode;
  isDrawing: boolean;
  dragTarget: 'start' | 'end' | null;
  steps: PathStep[];
  currentStep: number;
  status: PlaybackStatus;
  speed: number;
  autoPlay: boolean;
  startedAt: number | null;
  elapsedMs: number;
  isMazeRun: boolean;

  setAlgorithm: (id: PathAlgorithmId) => void;
  setDrawMode: (mode: DrawMode) => void;
  setIsDrawing: (v: boolean) => void;
  paintCell: (row: number, col: number) => void;
  startDrag: (row: number, col: number) => void;
  dragTo: (row: number, col: number) => void;
  endDrag: () => void;
  clearPath: () => void;
  clearWallsGrid: () => void;
  resetGrid: () => void;
  generateRandomWeights: () => void;
  runMaze: (type: MazeType) => void;
  runAlgorithm: () => void;
  commitMazeFromStep: (step: PathStep) => void;
  setSpeed: (n: number) => void;
  setAutoPlay: (v: boolean) => void;
  loadSteps: (steps: PathStep[], autoStart?: boolean) => void;
  play: () => void;
  pause: () => void;
  resume: () => void;
  resetPlayback: () => void;
  stepForward: () => void;
  stepBackward: () => void;
  tick: () => void;
  getCurrentStep: () => PathStep | null;
}

const buildInitialGrid = () => {
  const { start, end } = defaultStartEnd(ROWS, COLS);
  return createEmptyGrid(ROWS, COLS, start, end);
};

export const usePathfindingStore = create<PathfindingState>((set, get) => {
  const playback = createPlaybackActions<PathStep, PathfindingState>(
    set,
    get,
    (finalStep) => {
      if (get().isMazeRun && finalStep.wallOverlay.length) {
        return {
          grid: applyWallOverlay(get().grid, finalStep.wallOverlay),
          isMazeRun: false,
        };
      }
      return { isMazeRun: false };
    }
  );

  return {
    rows: ROWS,
    cols: COLS,
    grid: buildInitialGrid(),
    algorithm: 'astar',
    drawMode: 'wall',
    isDrawing: false,
    dragTarget: null,
    isMazeRun: false,
    ...initialPlayback<PathStep>(),

    setAlgorithm: (id) => set({ algorithm: id }),
    setDrawMode: (mode) => set({ drawMode: mode }),
    setIsDrawing: (v) => set({ isDrawing: v }),

    paintCell: (row, col) => {
      if (get().status === 'playing') return;
      const { drawMode, grid } = get();
      const cell = grid[row]?.[col];
      if (!cell) return;

      if (drawMode === 'start' || drawMode === 'end') {
        set({
          grid: setCellKind(grid, row, col, drawMode),
          ...initialPlayback<PathStep>(),
          speed: get().speed,
          autoPlay: get().autoPlay,
        });
        return;
      }

      if (cell.kind === 'start' || cell.kind === 'end') return;

      let kind: 'wall' | 'erase' | 'weight' = drawMode as 'wall' | 'erase' | 'weight';
      if (kind === 'erase') {
        set({
          grid: setCellKind(grid, row, col, 'empty'),
          ...initialPlayback<PathStep>(),
          speed: get().speed,
          autoPlay: get().autoPlay,
        });
        return;
      }

      set({
        grid: setCellKind(grid, row, col, kind === 'weight' ? 'weight' : 'wall'),
        ...initialPlayback<PathStep>(),
        speed: get().speed,
        autoPlay: get().autoPlay,
      });
    },

    startDrag: (row, col) => {
      const cell = get().grid[row]?.[col];
      if (!cell) return;
      if (cell.kind === 'start') set({ dragTarget: 'start' });
      else if (cell.kind === 'end') set({ dragTarget: 'end' });
      else {
        set({ isDrawing: true });
        get().paintCell(row, col);
      }
    },

    dragTo: (row, col) => {
      const { dragTarget, isDrawing } = get();
      if (dragTarget) {
        set({
          grid: setCellKind(get().grid, row, col, dragTarget),
          ...initialPlayback<PathStep>(),
          speed: get().speed,
          autoPlay: get().autoPlay,
        });
        return;
      }
      if (isDrawing) get().paintCell(row, col);
    },

    endDrag: () => set({ isDrawing: false, dragTarget: null }),

    clearPath: () =>
      set({
        ...initialPlayback<PathStep>(),
        speed: get().speed,
        autoPlay: get().autoPlay,
        isMazeRun: false,
      }),

    clearWallsGrid: () =>
      set({
        grid: clearWalls(get().grid),
        ...initialPlayback<PathStep>(),
        speed: get().speed,
        autoPlay: get().autoPlay,
        isMazeRun: false,
      }),

    resetGrid: () =>
      set({
        grid: buildInitialGrid(),
        ...initialPlayback<PathStep>(),
        speed: get().speed,
        autoPlay: get().autoPlay,
        isMazeRun: false,
      }),

    generateRandomWeights: () => {
      const grid = get().grid.map((row) =>
        row.map((cell) => {
          if (cell.kind === 'start' || cell.kind === 'end' || cell.kind === 'wall')
            return { ...cell };
          if (Math.random() < 0.18) {
            return { ...cell, kind: 'weight' as const, weight: 5 };
          }
          return { ...cell, kind: 'empty' as const, weight: 1 };
        })
      );
      set({
        grid,
        ...initialPlayback<PathStep>(),
        speed: get().speed,
        autoPlay: get().autoPlay,
      });
    },

    runMaze: (type) => {
      const base = clearWalls(get().grid);
      set({ grid: base });
      const steps =
        type === 'recursive'
          ? generateRecursiveDivisionSteps(base)
          : generateRandomMazeSteps(base);
      set({ isMazeRun: true });
      playback.loadSteps(steps, true);
    },

    runAlgorithm: () => {
      const steps = runPathAlgorithm(get().algorithm, get().grid);
      set({ isMazeRun: false });
      playback.loadSteps(steps, true);
    },

    commitMazeFromStep: (step) => {
      if (!step.wallOverlay.length) return;
      set({ grid: applyWallOverlay(get().grid, step.wallOverlay) });
    },

    ...playback,

    getCurrentStep: () => {
      const { steps, currentStep } = get();
      return steps[currentStep] ?? null;
    },
  };
});

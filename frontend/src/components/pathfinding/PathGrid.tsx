import { memo, useCallback, type PointerEvent } from 'react';
import { cn } from '@/utils/helpers';
import type { GridCell, PathStep } from '@/utils/pathfinding/types';
import { cellKey } from '@/utils/pathfinding/helpers';
import { usePathfindingStore } from '@/store/pathfindingStore';

interface PathGridProps {
  grid: GridCell[][];
  step: PathStep | null;
}

const cellClass = (
  cell: GridCell,
  step: PathStep | null
): string => {
  const key = cellKey(cell.row, cell.col);
  const isVisited = step?.visitedCells.includes(key);
  const isCurrent = step?.currentCell === key;
  const isPath = step?.pathCells.includes(key);
  const isMazeWall = step?.wallOverlay.includes(key);

  if (cell.kind === 'start') return 'bg-emerald-500 shadow-emerald-500/40';
  if (cell.kind === 'end') return 'bg-rose-500 shadow-rose-500/40';
  if (isPath) return 'bg-amber-400 shadow-amber-400/30';
  if (isCurrent) return 'bg-primary shadow-primary/40 scale-105 z-10';
  if (isVisited) return 'bg-sky-500/70';
  if (cell.kind === 'wall' || isMazeWall) return 'bg-slate-800 border-slate-700';
  if (cell.kind === 'weight') return 'bg-violet-500/50';
  return 'bg-white/5 hover:bg-white/10';
};

const PathCell = memo(
  ({
    cell,
    step,
  }: {
    cell: GridCell;
    step: PathStep | null;
  }) => {
    const startDrag = usePathfindingStore((s) => s.startDrag);
    const dragTo = usePathfindingStore((s) => s.dragTo);
    const endDrag = usePathfindingStore((s) => s.endDrag);
    const status = usePathfindingStore((s) => s.status);

    const onPointerDown = useCallback(
      (e: PointerEvent<HTMLDivElement>) => {
        if (status === 'playing') return;
        e.preventDefault();
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        startDrag(cell.row, cell.col);
      },
      [status, startDrag, cell.row, cell.col]
    );

    const onPointerEnter = useCallback(() => {
      if (status === 'playing') return;
      dragTo(cell.row, cell.col);
    }, [status, dragTo, cell.row, cell.col]);

    return (
      <div
        onPointerDown={onPointerDown}
        onPointerEnter={onPointerEnter}
        onPointerUp={endDrag}
        className={cn(
          'aspect-square rounded-[3px] border border-white/5 transition-colors duration-150 cursor-crosshair touch-none',
          cellClass(cell, step)
        )}
        title={`(${cell.row}, ${cell.col}) ${cell.kind}`}
      />
    );
  }
);

PathCell.displayName = 'PathCell';

export const PathGrid = ({ grid, step }: PathGridProps) => {
  const endDrag = usePathfindingStore((s) => s.endDrag);

  // During maze animation, show walls from overlay on empty grid base
  const displayGrid = grid;

  return (
    <div
      className="w-full overflow-auto select-none"
      onPointerLeave={endDrag}
      onPointerUp={endDrag}
    >
      <div
        className="grid gap-[2px] min-w-[640px] sm:min-w-0"
        style={{
          gridTemplateColumns: `repeat(${grid[0]?.length ?? 0}, minmax(0, 1fr))`,
        }}
      >
        {displayGrid.flatMap((row) =>
          row.map((cell) => (
            <PathCell
              key={cellKey(cell.row, cell.col)}
              cell={cell}
              step={step}
            />
          ))
        )}
      </div>
    </div>
  );
};

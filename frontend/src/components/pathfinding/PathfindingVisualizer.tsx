import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui';
import {
  StatsPanel,
  ComplexityPanel,
  StepExplanationPanel,
} from '@/components/linear';
import { PathGrid } from './PathGrid';
import { PathControls } from './PathControls';
import { usePathfindingStore } from '@/store/pathfindingStore';
import { useStepAnimation } from '@/hooks/useStepAnimation';
import { useRestoreSavedVisualization } from '@/hooks/useSavedVisualization';
import { SaveVisualizationButton } from '@/components/saved/SaveVisualizationButton';
import { ALGORITHM_INFO } from '@/utils/pathfinding/types';
import { parseKey } from '@/utils/pathfinding/helpers';

export const PathfindingVisualizer = () => {
  useRestoreSavedVisualization('path-finding');

  const grid = usePathfindingStore((s) => s.grid);
  const algorithm = usePathfindingStore((s) => s.algorithm);
  const status = usePathfindingStore((s) => s.status);
  const speed = usePathfindingStore((s) => s.speed);
  const autoPlay = usePathfindingStore((s) => s.autoPlay);
  const tick = usePathfindingStore((s) => s.tick);
  const steps = usePathfindingStore((s) => s.steps);
  const currentStep = usePathfindingStore((s) => s.currentStep);
  const startedAt = usePathfindingStore((s) => s.startedAt);
  const elapsedMs = usePathfindingStore((s) => s.elapsedMs);
  const getCurrentStep = usePathfindingStore((s) => s.getCurrentStep);

  const [displayMs, setDisplayMs] = useState(0);
  const step = getCurrentStep();
  const meta = ALGORITHM_INFO[algorithm];

  useStepAnimation({ status, autoPlay, speed, tick });

  useEffect(() => {
    if (status !== 'playing' || !startedAt) {
      setDisplayMs(elapsedMs);
      return;
    }
    const id = window.setInterval(() => {
      setDisplayMs(elapsedMs + (performance.now() - startedAt));
    }, 100);
    return () => clearInterval(id);
  }, [status, startedAt, elapsedMs]);

  const currentLabel = step?.currentCell
    ? (() => {
        const { row, col } = parseKey(step.currentCell);
        return `(${row}, ${col})`;
      })()
    : '—';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-5 max-w-[1400px] mx-auto"
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">
            Path Finding Visualizer
          </h1>
          <p className="text-sm text-gray-400">
            Draw walls, generate mazes, and watch BFS, DFS, Dijkstra, and A*
            explore the grid.
          </p>
        </div>
        <SaveVisualizationButton module="path-finding" />
      </div>

      <PathControls />

      <Card glass className="space-y-4">
        <div className="flex flex-wrap gap-3 text-[10px] sm:text-xs text-gray-400">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-emerald-500" /> Start
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-rose-500" /> End
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-slate-800 border border-white/10" />{' '}
            Wall
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-violet-500/50" /> Weight
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-sky-500/70" /> Visited
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-amber-400" /> Path
          </span>
        </div>
        <PathGrid grid={grid} step={step} />
      </Card>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2">
          <StepExplanationPanel
            explanation={
              step?.explanation ||
              'Choose an algorithm and press Visualize, or generate a maze first.'
            }
          />
        </div>
        <div className="space-y-5">
          <ComplexityPanel
            info={{
              time: step?.timeComplexity || meta.time,
              space: step?.spaceComplexity || meta.space,
              operation: step?.operation || meta.name,
              visited: step?.visitedCells.length ?? 0,
              executionMs: displayMs,
            }}
          />
          <StatsPanel
            stats={[
              {
                label: 'Visited Cells',
                value: step?.visitedCells.length ?? 0,
              },
              { label: 'Path Length', value: step?.pathLength ?? 0 },
              {
                label: 'Execution Time',
                value: `${(displayMs / 1000).toFixed(2)}s`,
              },
              { label: 'Queue Size', value: step?.queueSize ?? 0 },
              { label: 'Current Cell', value: currentLabel },
            ]}
            progress={
              steps.length
                ? (currentStep / Math.max(steps.length - 1, 1)) * 100
                : 0
            }
          />
        </div>
      </div>
    </motion.div>
  );
};

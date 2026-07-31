import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  StatsPanel,
  ComplexityPanel,
  StepExplanationPanel,
} from '@/components/linear';
import { GraphCanvas } from './GraphCanvas';
import { GraphToolbar } from './GraphToolbar';
import { GraphAlgorithmControls } from './GraphAlgorithmControls';
import { GraphInfoPanel } from './GraphInfoPanel';
import { useGraphStore } from '@/store/graphStore';
import { useStepAnimation } from '@/hooks/useStepAnimation';
import { useRestoreSavedVisualization } from '@/hooks/useSavedVisualization';
import { SaveVisualizationButton } from '@/components/saved/SaveVisualizationButton';
import { ALGORITHM_META } from '@/utils/graph/helpers';

export const GraphVisualizer = () => {
  useRestoreSavedVisualization('graph');

  const status = useGraphStore((s) => s.status);
  const speed = useGraphStore((s) => s.speed);
  const autoPlay = useGraphStore((s) => s.autoPlay);
  const tick = useGraphStore((s) => s.tick);
  const steps = useGraphStore((s) => s.steps);
  const currentStep = useGraphStore((s) => s.currentStep);
  const startedAt = useGraphStore((s) => s.startedAt);
  const elapsedMs = useGraphStore((s) => s.elapsedMs);
  const selectedAlgorithm = useGraphStore((s) => s.selectedAlgorithm);
  const nodes = useGraphStore((s) => s.nodes);
  const getCurrentStep = useGraphStore((s) => s.getCurrentStep);

  const [displayMs, setDisplayMs] = useState(0);
  const step = getCurrentStep();
  const meta = ALGORITHM_META[selectedAlgorithm];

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

  const currentNodeLabel = step?.currentNodeId
    ? nodes.find((n) => n.id === step.currentNodeId)?.data.label ?? '—'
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
            Graph Visualizer
          </h1>
          <p className="text-sm text-gray-400">
            Build custom graphs and run BFS, DFS, Dijkstra, MST, and more with live
            animations.
          </p>
        </div>
        <SaveVisualizationButton module="graph" />
      </div>

      <GraphToolbar />
      <GraphAlgorithmControls />
      <GraphCanvas />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 space-y-5">
          <StepExplanationPanel
            explanation={
              step?.explanation ||
              'Build a graph, pick an algorithm, then press Run Algorithm.'
            }
          />
        </div>
        <div className="space-y-5">
          <ComplexityPanel
            info={{
              time: step?.timeComplexity || meta.time,
              space: step?.spaceComplexity || meta.space,
              operation: step?.operation || meta.name,
              visited: step?.visitedNodeIds.length ?? 0,
              executionMs: displayMs,
            }}
          />
          <StatsPanel
            title="Live Stats"
            stats={[
              {
                label: 'Visited Nodes',
                value: step?.visitedNodeIds.length ?? 0,
              },
              { label: 'Current Node', value: currentNodeLabel },
              {
                label: 'Current Edge',
                value: step?.currentEdgeId ? 'active' : '—',
              },
              {
                label: 'Execution Time',
                value: `${(displayMs / 1000).toFixed(2)}s`,
              },
              {
                label: 'Edges Traversed',
                value: step?.edgesTraversed ?? 0,
              },
              {
                label: 'Nodes Traversed',
                value: step?.nodesTraversed ?? 0,
              },
            ]}
            progress={
              steps.length
                ? (currentStep / Math.max(steps.length - 1, 1)) * 100
                : 0
            }
          />
          <GraphInfoPanel />
        </div>
      </div>
    </motion.div>
  );
};

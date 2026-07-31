import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Card, Input } from '@/components/ui';
import {
  PlaybackControls,
  QuickAction,
  StatsPanel,
  ComplexityPanel,
  StepExplanationPanel,
} from '@/components/linear';
import { TreeRenderer } from '@/components/tree';
import {
  useBinaryTreeStore,
  getBinaryTreeStats,
} from '@/store/binaryTreeStore';
import { useStepAnimation } from '@/hooks/useStepAnimation';
import { useRestoreSavedVisualization } from '@/hooks/useSavedVisualization';
import { SaveVisualizationButton } from '@/components/saved/SaveVisualizationButton';
import { parseNumber } from '@/utils/linear/helpers';
import type { TraversalType } from '@/utils/tree/types';

const TRAVERSALS: { id: TraversalType; label: string }[] = [
  { id: 'preorder', label: 'Preorder' },
  { id: 'inorder', label: 'Inorder' },
  { id: 'postorder', label: 'Postorder' },
  { id: 'levelorder', label: 'Level Order' },
];

export const BinaryTreeVisualizer = () => {
  useRestoreSavedVisualization('binary-tree');

  const status = useBinaryTreeStore((s) => s.status);
  const speed = useBinaryTreeStore((s) => s.speed);
  const autoPlay = useBinaryTreeStore((s) => s.autoPlay);
  const tick = useBinaryTreeStore((s) => s.tick);
  const valueInput = useBinaryTreeStore((s) => s.valueInput);
  const steps = useBinaryTreeStore((s) => s.steps);
  const currentStep = useBinaryTreeStore((s) => s.currentStep);
  const startedAt = useBinaryTreeStore((s) => s.startedAt);
  const elapsedMs = useBinaryTreeStore((s) => s.elapsedMs);

  const setValueInput = useBinaryTreeStore((s) => s.setValueInput);
  const setSpeed = useBinaryTreeStore((s) => s.setSpeed);
  const setAutoPlay = useBinaryTreeStore((s) => s.setAutoPlay);
  const generateRandom = useBinaryTreeStore((s) => s.generateRandom);
  const resetStructure = useBinaryTreeStore((s) => s.resetStructure);
  const runInsert = useBinaryTreeStore((s) => s.runInsert);
  const runDelete = useBinaryTreeStore((s) => s.runDelete);
  const runSearch = useBinaryTreeStore((s) => s.runSearch);
  const runClear = useBinaryTreeStore((s) => s.runClear);
  const runTraversal = useBinaryTreeStore((s) => s.runTraversal);
  const play = useBinaryTreeStore((s) => s.play);
  const pause = useBinaryTreeStore((s) => s.pause);
  const resume = useBinaryTreeStore((s) => s.resume);
  const resetPlayback = useBinaryTreeStore((s) => s.resetPlayback);
  const stepForward = useBinaryTreeStore((s) => s.stepForward);
  const stepBackward = useBinaryTreeStore((s) => s.stepBackward);
  const getDisplayRoot = useBinaryTreeStore((s) => s.getDisplayRoot);
  const getCurrentStep = useBinaryTreeStore((s) => s.getCurrentStep);

  const [displayMs, setDisplayMs] = useState(0);
  const step = getCurrentStep();
  const displayRoot = getDisplayRoot();
  const stats = getBinaryTreeStats(displayRoot);
  const busy = status === 'playing';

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

  const requireValue = () => {
    const parsed = parseNumber(valueInput, { min: -999, max: 999 });
    if (!parsed.ok) {
      toast.error(parsed.error);
      return null;
    }
    return parsed.value;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-5 max-w-[1400px] mx-auto"
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">
            Binary Tree Visualizer
          </h1>
          <p className="text-sm text-gray-400">
            Level-order insert, delete, search, and classic traversals.
          </p>
        </div>
        <SaveVisualizationButton module="binary-tree" />
      </div>

      <PlaybackControls
        status={status}
        speed={speed}
        autoPlay={autoPlay}
        onPlay={play}
        onPause={pause}
        onResume={resume}
        onReset={() => {
          resetPlayback();
          resetStructure();
          toast.success('Tree reset');
        }}
        onStepForward={stepForward}
        onStepBackward={stepBackward}
        onSpeedChange={setSpeed}
        onAutoPlayChange={setAutoPlay}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
          <Input
            label="Value"
            placeholder="e.g. 25"
            value={valueInput}
            disabled={busy}
            onChange={(e) => setValueInput(e.target.value)}
          />
          <div className="flex flex-wrap gap-2">
            <QuickAction
              label="Insert"
              disabled={busy}
              onClick={() => {
                const v = requireValue();
                if (v !== null) runInsert(v);
              }}
            />
            <QuickAction
              label="Delete"
              disabled={busy}
              variant="danger"
              onClick={() => {
                const v = requireValue();
                if (v !== null) runDelete(v);
              }}
            />
            <QuickAction
              label="Search"
              disabled={busy}
              onClick={() => {
                const v = requireValue();
                if (v !== null) runSearch(v);
              }}
            />
            <QuickAction label="Clear" disabled={busy} variant="ghost" onClick={runClear} />
            <QuickAction
              label="Random"
              disabled={busy}
              variant="secondary"
              onClick={() => {
                generateRandom();
                toast.success('Random tree generated');
              }}
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-2 pt-1">
          {TRAVERSALS.map((t) => (
            <QuickAction
              key={t.id}
              label={t.label}
              disabled={busy}
              variant="outline"
              onClick={() => runTraversal(t.id)}
            />
          ))}
        </div>
      </PlaybackControls>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 space-y-5">
          <Card glass>
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
              Visualization
            </h3>
            <TreeRenderer root={displayRoot} step={step} />
          </Card>
          <StepExplanationPanel
            explanation={
              step?.explanation ||
              'Insert a node or run a traversal to begin.'
            }
          />
        </div>
        <div className="space-y-5">
          <ComplexityPanel
            info={{
              time: step?.timeComplexity || 'O(n)',
              space: step?.spaceComplexity || 'O(n)',
              operation: step?.operation || 'Idle',
              visited: step?.visited ?? 0,
              executionMs: displayMs,
            }}
          />
          <StatsPanel
            stats={[
              { label: 'Current Height', value: stats.height },
              { label: 'Total Nodes', value: stats.nodes },
              { label: 'Visited Nodes', value: step?.visited ?? 0 },
              {
                label: 'Execution Time',
                value: `${(displayMs / 1000).toFixed(2)}s`,
              },
              {
                label: 'Current Traversal',
                value: step?.traversal || '—',
              },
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

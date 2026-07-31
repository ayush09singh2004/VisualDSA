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
import { useBSTStore, getBSTStats } from '@/store/bstStore';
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

export const BSTVisualizer = () => {
  useRestoreSavedVisualization('bst');

  const status = useBSTStore((s) => s.status);
  const speed = useBSTStore((s) => s.speed);
  const autoPlay = useBSTStore((s) => s.autoPlay);
  const tick = useBSTStore((s) => s.tick);
  const valueInput = useBSTStore((s) => s.valueInput);
  const steps = useBSTStore((s) => s.steps);
  const currentStep = useBSTStore((s) => s.currentStep);
  const startedAt = useBSTStore((s) => s.startedAt);
  const elapsedMs = useBSTStore((s) => s.elapsedMs);

  const setValueInput = useBSTStore((s) => s.setValueInput);
  const setSpeed = useBSTStore((s) => s.setSpeed);
  const setAutoPlay = useBSTStore((s) => s.setAutoPlay);
  const generateRandom = useBSTStore((s) => s.generateRandom);
  const resetStructure = useBSTStore((s) => s.resetStructure);
  const runInsert = useBSTStore((s) => s.runInsert);
  const runDelete = useBSTStore((s) => s.runDelete);
  const runSearch = useBSTStore((s) => s.runSearch);
  const runClear = useBSTStore((s) => s.runClear);
  const runTraversal = useBSTStore((s) => s.runTraversal);
  const play = useBSTStore((s) => s.play);
  const pause = useBSTStore((s) => s.pause);
  const resume = useBSTStore((s) => s.resume);
  const resetPlayback = useBSTStore((s) => s.resetPlayback);
  const stepForward = useBSTStore((s) => s.stepForward);
  const stepBackward = useBSTStore((s) => s.stepBackward);
  const getDisplayRoot = useBSTStore((s) => s.getDisplayRoot);
  const getCurrentStep = useBSTStore((s) => s.getCurrentStep);

  const [displayMs, setDisplayMs] = useState(0);
  const step = getCurrentStep();
  const displayRoot = getDisplayRoot();
  const stats = getBSTStats(displayRoot);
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
            Binary Search Tree
          </h1>
          <p className="text-sm text-gray-400">
            Animated comparisons, path highlighting, and BST deletions.
          </p>
        </div>
        <SaveVisualizationButton module="bst" />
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
          toast.success('BST reset');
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
              label="Random BST"
              disabled={busy}
              variant="secondary"
              onClick={() => {
                generateRandom();
                toast.success('Random BST generated');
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
              'Insert or search to watch BST comparisons.'
            }
          />
        </div>
        <div className="space-y-5">
          <ComplexityPanel
            info={{
              time: step?.timeComplexity || 'O(h)',
              space: step?.spaceComplexity || 'O(1)',
              operation: step?.operation || 'Idle',
              visited: step?.visited ?? 0,
              executionMs: displayMs,
            }}
          />
          <StatsPanel
            stats={[
              { label: 'Tree Height', value: stats.height },
              { label: 'Total Nodes', value: stats.nodes },
              { label: 'Comparisons', value: step?.comparisons ?? 0 },
              {
                label: 'Execution Time',
                value: `${(displayMs / 1000).toFixed(2)}s`,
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

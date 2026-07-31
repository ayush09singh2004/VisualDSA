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
import { TreeRenderer, HeapArrayView } from '@/components/tree';
import { useHeapStore } from '@/store/heapStore';
import { useStepAnimation } from '@/hooks/useStepAnimation';
import { useRestoreSavedVisualization } from '@/hooks/useSavedVisualization';
import { SaveVisualizationButton } from '@/components/saved/SaveVisualizationButton';
import { parseNumber } from '@/utils/linear/helpers';
import { heapHeightFromSize } from '@/utils/tree/helpers';
import { cn } from '@/utils/helpers';

export const HeapVisualizer = () => {
  useRestoreSavedVisualization('heap');

  const heapType = useHeapStore((s) => s.heapType);
  const status = useHeapStore((s) => s.status);
  const speed = useHeapStore((s) => s.speed);
  const autoPlay = useHeapStore((s) => s.autoPlay);
  const tick = useHeapStore((s) => s.tick);
  const valueInput = useHeapStore((s) => s.valueInput);
  const steps = useHeapStore((s) => s.steps);
  const currentStep = useHeapStore((s) => s.currentStep);
  const startedAt = useHeapStore((s) => s.startedAt);
  const elapsedMs = useHeapStore((s) => s.elapsedMs);

  const setHeapType = useHeapStore((s) => s.setHeapType);
  const setValueInput = useHeapStore((s) => s.setValueInput);
  const setSpeed = useHeapStore((s) => s.setSpeed);
  const setAutoPlay = useHeapStore((s) => s.setAutoPlay);
  const generateRandom = useHeapStore((s) => s.generateRandom);
  const resetStructure = useHeapStore((s) => s.resetStructure);
  const runInsert = useHeapStore((s) => s.runInsert);
  const runExtract = useHeapStore((s) => s.runExtract);
  const runHeapify = useHeapStore((s) => s.runHeapify);
  const runBuild = useHeapStore((s) => s.runBuild);
  const runClear = useHeapStore((s) => s.runClear);
  const play = useHeapStore((s) => s.play);
  const pause = useHeapStore((s) => s.pause);
  const resume = useHeapStore((s) => s.resume);
  const resetPlayback = useHeapStore((s) => s.resetPlayback);
  const stepForward = useHeapStore((s) => s.stepForward);
  const stepBackward = useHeapStore((s) => s.stepBackward);
  const getDisplayArray = useHeapStore((s) => s.getDisplayArray);
  const getCurrentStep = useHeapStore((s) => s.getCurrentStep);
  const getDisplayRoot = useHeapStore((s) => s.getDisplayRoot);

  const [displayMs, setDisplayMs] = useState(0);
  const step = getCurrentStep();
  const displayArray = getDisplayArray();
  const displayRoot = getDisplayRoot();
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-5 max-w-[1400px] mx-auto"
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">
            Heap Visualizer
          </h1>
          <p className="text-sm text-gray-400">
            Min / Max heap with tree view, array view, and heapify animations.
          </p>
        </div>
        <SaveVisualizationButton module="heap" />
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
          toast.success('Heap reset');
        }}
        onStepForward={stepForward}
        onStepBackward={stepBackward}
        onSpeedChange={setSpeed}
        onAutoPlayChange={setAutoPlay}
      >
        <div className="flex flex-wrap gap-2 mb-3">
          {(['min', 'max'] as const).map((t) => (
            <button
              key={t}
              disabled={busy}
              onClick={() => setHeapType(t)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-sm font-medium border transition-all',
                heapType === t
                  ? 'bg-primary/15 text-primary border-primary/40'
                  : 'text-gray-400 border-white/10 hover:text-white',
                busy && 'opacity-50 cursor-not-allowed'
              )}
            >
              {t === 'min' ? 'Min Heap' : 'Max Heap'}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
          <Input
            label="Value"
            placeholder="e.g. 40"
            value={valueInput}
            disabled={busy}
            onChange={(e) => setValueInput(e.target.value)}
          />
          <div className="flex flex-wrap gap-2">
            <QuickAction
              label="Insert"
              disabled={busy}
              onClick={() => {
                const parsed = parseNumber(valueInput, { min: -999, max: 999 });
                if (!parsed.ok) {
                  toast.error(parsed.error);
                  return;
                }
                runInsert(parsed.value);
              }}
            />
            <QuickAction
              label={heapType === 'min' ? 'Extract Min' : 'Extract Max'}
              disabled={busy}
              variant="danger"
              onClick={runExtract}
            />
            <QuickAction label="Delete Root" disabled={busy} variant="danger" onClick={runExtract} />
            <QuickAction label="Heapify" disabled={busy} onClick={runHeapify} />
            <QuickAction label="Build Heap" disabled={busy} onClick={runBuild} />
            <QuickAction label="Clear" disabled={busy} variant="ghost" onClick={runClear} />
            <QuickAction
              label="Random"
              disabled={busy}
              variant="secondary"
              onClick={() => {
                generateRandom();
                toast.success('Random heap generated');
              }}
            />
          </div>
        </div>
      </PlaybackControls>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 space-y-5">
          <Card glass>
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
              Tree View
            </h3>
            <TreeRenderer root={displayRoot} step={step} />
          </Card>
          <Card glass>
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
              Array View
            </h3>
            <HeapArrayView array={displayArray} step={step} />
          </Card>
          <StepExplanationPanel
            explanation={
              step?.explanation ||
              'Insert values or heapify to animate the heap.'
            }
          />
        </div>
        <div className="space-y-5">
          <ComplexityPanel
            info={{
              time: step?.timeComplexity || 'O(log n)',
              space: step?.spaceComplexity || 'O(1)',
              operation: step?.operation || 'Idle',
              visited: step?.visited ?? 0,
              executionMs: displayMs,
            }}
          />
          <StatsPanel
            stats={[
              { label: 'Heap Size', value: displayArray.length },
              {
                label: 'Tree Height',
                value: heapHeightFromSize(displayArray.length),
              },
              { label: 'Swaps', value: step?.swaps ?? 0 },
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

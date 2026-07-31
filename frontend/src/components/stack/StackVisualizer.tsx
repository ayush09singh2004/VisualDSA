import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui';
import {
  StatsPanel,
  StepExplanationPanel,
  ComplexityPanel,
} from '@/components/linear';
import { StackCanvas } from './StackCanvas';
import { StackControls } from './StackControls';
import { useStackStore } from '@/store/stackStore';
import { useStepAnimation } from '@/hooks/useStepAnimation';
import { useRestoreSavedVisualization } from '@/hooks/useSavedVisualization';
import { SaveVisualizationButton } from '@/components/saved/SaveVisualizationButton';

export const StackVisualizer = () => {
  useRestoreSavedVisualization('stack');

  const status = useStackStore((s) => s.status);
  const speed = useStackStore((s) => s.speed);
  const autoPlay = useStackStore((s) => s.autoPlay);
  const tick = useStackStore((s) => s.tick);
  const steps = useStackStore((s) => s.steps);
  const currentStep = useStackStore((s) => s.currentStep);
  const startedAt = useStackStore((s) => s.startedAt);
  const elapsedMs = useStackStore((s) => s.elapsedMs);
  const operationsCount = useStackStore((s) => s.operationsCount);
  const getDisplayItems = useStackStore((s) => s.getDisplayItems);
  const getCurrentStep = useStackStore((s) => s.getCurrentStep);

  const [displayMs, setDisplayMs] = useState(0);
  const step = getCurrentStep();
  const displayItems = getDisplayItems();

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

  const top =
    displayItems.length > 0 ? displayItems[displayItems.length - 1] : '—';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-5 max-w-[1400px] mx-auto"
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">
            Stack Visualizer
          </h1>
          <p className="text-sm text-gray-400">
            LIFO operations with push, pop, and peek animations.
          </p>
        </div>
        <SaveVisualizationButton module="stack" />
      </div>

      <StackControls />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 space-y-5">
          <Card glass>
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-6">
              Visualization
            </h3>
            <StackCanvas items={displayItems} step={step} />
          </Card>
          <StepExplanationPanel
            explanation={
              step?.explanation || 'Push a value or pop from the top to begin.'
            }
          />
        </div>

        <div className="space-y-5">
          <ComplexityPanel
            info={{
              time: step?.timeComplexity || 'O(1)',
              space: step?.spaceComplexity || 'O(1)',
              operation: step?.operation || 'Idle',
              visited: step?.visited ?? 0,
              executionMs: displayMs,
            }}
          />
          <StatsPanel
            stats={[
              { label: 'Current Size', value: displayItems.length },
              { label: 'Top Element', value: top },
              { label: 'Operations Count', value: operationsCount },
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

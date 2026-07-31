import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui';
import {
  ComplexityPanel,
  StatsPanel,
  StepExplanationPanel,
} from '@/components/linear';
import { LinkedListCanvas } from './LinkedListCanvas';
import { LinkedListControls } from './LinkedListControls';
import { useLinkedListStore } from '@/store/linkedListStore';
import { useStepAnimation } from '@/hooks/useStepAnimation';
import { useRestoreSavedVisualization } from '@/hooks/useSavedVisualization';
import { SaveVisualizationButton } from '@/components/saved/SaveVisualizationButton';

export const LinkedListVisualizer = () => {
  useRestoreSavedVisualization('linked-list');

  const status = useLinkedListStore((s) => s.status);
  const speed = useLinkedListStore((s) => s.speed);
  const autoPlay = useLinkedListStore((s) => s.autoPlay);
  const tick = useLinkedListStore((s) => s.tick);
  const nodes = useLinkedListStore((s) => s.nodes);
  const steps = useLinkedListStore((s) => s.steps);
  const currentStep = useLinkedListStore((s) => s.currentStep);
  const startedAt = useLinkedListStore((s) => s.startedAt);
  const elapsedMs = useLinkedListStore((s) => s.elapsedMs);
  const getDisplayNodes = useLinkedListStore((s) => s.getDisplayNodes);
  const getCurrentStep = useLinkedListStore((s) => s.getCurrentStep);

  const [displayMs, setDisplayMs] = useState(0);
  const step = getCurrentStep();
  const displayNodes = getDisplayNodes();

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

  const progress = steps.length
    ? (currentStep / Math.max(steps.length - 1, 1)) * 100
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-5 max-w-[1400px] mx-auto"
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">
            Linked List Visualizer
          </h1>
          <p className="text-sm text-gray-400">
            Singly linked list operations with animated pointer updates.
          </p>
        </div>
        <SaveVisualizationButton module="linked-list" />
      </div>

      <LinkedListControls />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 space-y-5">
          <Card glass>
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-6">
              Visualization
            </h3>
            <LinkedListCanvas nodes={displayNodes} step={step} />
          </Card>
          <StepExplanationPanel
            explanation={
              step?.explanation ||
              'Choose an operation to animate the singly linked list.'
            }
          />
        </div>

        <div className="space-y-5">
          <ComplexityPanel
            info={{
              time: step?.timeComplexity || 'O(1) – O(n)',
              space: step?.spaceComplexity || 'O(1)',
              operation: step?.operation || 'Idle',
              visited: step?.visited ?? 0,
              executionMs: displayMs,
            }}
          />
          <StatsPanel
            stats={[
              { label: 'Nodes', value: (step?.nodes ?? nodes).length },
              { label: 'Current Step', value: steps.length ? currentStep + 1 : 0 },
              { label: 'Total Steps', value: steps.length },
              {
                label: 'Head',
                value: (step?.nodes ?? nodes)[0]?.value ?? 'NULL',
              },
            ]}
            progress={progress}
          />
        </div>
      </div>
    </motion.div>
  );
};

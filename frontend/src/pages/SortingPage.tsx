import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  SortingControls,
  SortingCanvas,
  AlgorithmInfoPanel,
  LiveStatsPanel,
  StepExplanationPanel,
  RaceModePanel,
} from '@/components/sorting';
import { useSortingStore } from '@/store/sortingStore';
import { useSortingAnimation } from '@/hooks/useSortingAnimation';
import { useRestoreSavedVisualization } from '@/hooks/useSavedVisualization';
import { SaveVisualizationButton } from '@/components/saved/SaveVisualizationButton';

export const SortingPage = () => {
  const algorithm = useSortingStore((s) => s.algorithm);
  const prepare = useSortingStore((s) => s.prepare);
  const generateArray = useSortingStore((s) => s.generateArray);
  const status = useSortingStore((s) => s.status);
  const startedAt = useSortingStore((s) => s.startedAt);
  const elapsedMs = useSortingStore((s) => s.elapsedMs);
  const [displayMs, setDisplayMs] = useState(0);

  useRestoreSavedVisualization('sorting');
  useSortingAnimation();

  useEffect(() => {
    prepare();
    if (useSortingStore.getState().array.length === 0) {
      generateArray();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
            Sorting Visualizer
          </h1>
          <p className="text-sm text-gray-400">
            Watch sorting algorithms step by step — or race them side by side.
          </p>
        </div>
        <SaveVisualizationButton module="sorting" />
      </div>

      <SortingControls />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 space-y-5">
          <SortingCanvas />
          <RaceModePanel />
          <StepExplanationPanel />
        </div>

        <div className="space-y-5">
          <AlgorithmInfoPanel algorithm={algorithm} />
          <LiveStatsPanel displayMs={displayMs} />
        </div>
      </div>
    </motion.div>
  );
};

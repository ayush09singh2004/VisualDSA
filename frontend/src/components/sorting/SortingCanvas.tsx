import { Card } from '@/components/ui';
import { ArrayBars } from './ArrayBars';
import { useSortingStore } from '@/store/sortingStore';

export const SortingCanvas = () => {
  const steps = useSortingStore((s) => s.steps);
  const currentStep = useSortingStore((s) => s.currentStep);
  const array = useSortingStore((s) => s.array);
  const raceActive = useSortingStore((s) => s.race.active);

  if (raceActive) return null;

  const step = steps[currentStep] ?? null;

  return (
    <Card glass className="relative overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
          Visualization
        </h3>
        <div className="flex flex-wrap gap-3 text-[10px] sm:text-xs text-gray-400">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-blue-500" /> Comparing
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-red-500" /> Swapping
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" /> Sorted
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-amber-400" /> Pivot
          </span>
        </div>
      </div>
      <ArrayBars step={step} fallbackArray={array} />
    </Card>
  );
};

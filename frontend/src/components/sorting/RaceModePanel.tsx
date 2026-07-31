import { Trophy } from 'lucide-react';
import { Card } from '@/components/ui';
import { ArrayBars } from './ArrayBars';
import { useSortingStore } from '@/store/sortingStore';
import { SORTING_ALGORITHMS } from '@/utils/sorting/info';
import { cn } from '@/utils/helpers';

export const RaceModePanel = () => {
  const race = useSortingStore((s) => s.race);

  if (!race.active && race.algorithms.length === 0) return null;

  return (
    <Card glass className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-white">Algorithm Race Mode</h3>
          <p className="text-sm text-gray-400">
            Same array · Bubble · Merge · Quick · Heap
          </p>
        </div>
        {race.winner && (
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-semibold">
            <Trophy size={16} />
            Winner: {SORTING_ALGORITHMS[race.winner].name}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {race.algorithms.map((algo) => {
          const step = algo.steps[algo.currentStep] ?? null;
          const isWinner = race.winner === algo.id;

          return (
            <div
              key={algo.id}
              className={cn(
                'rounded-2xl border p-4 space-y-3',
                isWinner
                  ? 'border-emerald-500/40 bg-emerald-500/5'
                  : 'border-white/10 bg-white/[0.02]'
              )}
            >
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-white text-sm">
                  {algo.name}
                </h4>
                <span
                  className={cn(
                    'text-xs font-medium px-2 py-0.5 rounded-md',
                    algo.completed
                      ? 'bg-emerald-500/15 text-emerald-400'
                      : 'bg-primary/15 text-primary'
                  )}
                >
                  {algo.completed ? 'Done' : `${algo.progress}%`}
                </span>
              </div>

              <ArrayBars
                step={step}
                fallbackArray={race.sharedArray}
                compact
              />

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-white/5 px-2 py-1.5">
                  <p className="text-[10px] text-gray-500">Comparisons</p>
                  <p className="text-xs font-semibold text-white tabular-nums">
                    {algo.comparisons}
                  </p>
                </div>
                <div className="rounded-lg bg-white/5 px-2 py-1.5">
                  <p className="text-[10px] text-gray-500">Swaps</p>
                  <p className="text-xs font-semibold text-white tabular-nums">
                    {algo.swaps}
                  </p>
                </div>
                <div className="rounded-lg bg-white/5 px-2 py-1.5">
                  <p className="text-[10px] text-gray-500">Time</p>
                  <p className="text-xs font-semibold text-white tabular-nums">
                    {(algo.executionTimeMs / 1000).toFixed(2)}s
                  </p>
                </div>
              </div>

              <div className="h-1 rounded-full bg-white/5 overflow-hidden">
                <div
                  className={cn(
                    'h-full rounded-full transition-all duration-150',
                    isWinner ? 'bg-emerald-500' : 'bg-primary'
                  )}
                  style={{ width: `${algo.progress}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

import { Card } from '@/components/ui';
import { useSortingStore } from '@/store/sortingStore';

interface LiveStatsPanelProps {
  displayMs?: number;
}

export const LiveStatsPanel = ({ displayMs = 0 }: LiveStatsPanelProps) => {
  const steps = useSortingStore((s) => s.steps);
  const currentStep = useSortingStore((s) => s.currentStep);

  const step = steps[currentStep];

  const stats = [
    { label: 'Comparisons', value: step?.comparisons ?? 0 },
    { label: 'Swaps', value: step?.swaps ?? 0 },
    {
      label: 'Execution Time',
      value: `${(displayMs / 1000).toFixed(2)}s`,
    },
    { label: 'Current Step', value: steps.length ? currentStep + 1 : 0 },
    { label: 'Total Steps', value: steps.length },
  ];

  return (
    <Card glass>
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
        Live Stats
      </h3>
      <div className="space-y-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex items-center justify-between text-sm"
          >
            <span className="text-gray-400">{stat.label}</span>
            <span className="font-semibold text-white tabular-nums">
              {stat.value}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-3 border-t border-white/10">
        <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
          <span>Progress</span>
          <span>
            {steps.length
              ? Math.round((currentStep / Math.max(steps.length - 1, 1)) * 100)
              : 0}
            %
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-200"
            style={{
              width: `${
                steps.length
                  ? (currentStep / Math.max(steps.length - 1, 1)) * 100
                  : 0
              }%`,
            }}
          />
        </div>
      </div>
    </Card>
  );
};

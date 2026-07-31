import { Card } from '@/components/ui';
import type { StatItem } from '@/utils/linear/types';

interface StatsPanelProps {
  title?: string;
  stats: StatItem[];
  progress?: number;
}

export const StatsPanel = ({
  title = 'Live Stats',
  stats,
  progress,
}: StatsPanelProps) => {
  return (
    <Card glass>
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
        {title}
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
      {typeof progress === 'number' && (
        <div className="mt-4 pt-3 border-t border-white/10">
          <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-200"
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            />
          </div>
        </div>
      )}
    </Card>
  );
};

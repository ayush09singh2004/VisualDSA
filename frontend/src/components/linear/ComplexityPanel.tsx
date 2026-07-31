import { Card } from '@/components/ui';
import type { ComplexityInfo } from '@/utils/linear/types';

interface ComplexityPanelProps {
  info: ComplexityInfo;
}

export const ComplexityPanel = ({ info }: ComplexityPanelProps) => {
  const rows = [
    { label: 'Time Complexity', value: info.time },
    { label: 'Space Complexity', value: info.space },
    { label: 'Current Operation', value: info.operation || '—' },
    { label: 'Visited Nodes', value: info.visited },
    {
      label: 'Execution Time',
      value: `${(info.executionMs / 1000).toFixed(2)}s`,
    },
  ];

  return (
    <Card glass>
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
        Complexity Panel
      </h3>
      <div className="space-y-3">
        {rows.map((row) => (
          <div
            key={row.label}
            className="rounded-xl bg-white/5 border border-white/5 px-3 py-2"
          >
            <p className="text-[10px] uppercase tracking-wider text-gray-500">
              {row.label}
            </p>
            <p className="text-sm font-semibold text-primary mt-0.5 break-all">
              {row.value}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
};

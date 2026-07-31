import { Card } from '@/components/ui';
import { SORTING_ALGORITHMS } from '@/utils/sorting/info';
import type { SortingAlgorithmId } from '@/utils/sorting/types';

interface AlgorithmInfoPanelProps {
  algorithm: SortingAlgorithmId;
}

export const AlgorithmInfoPanel = ({ algorithm }: AlgorithmInfoPanelProps) => {
  const info = SORTING_ALGORITHMS[algorithm];

  const rows = [
    { label: 'Best', value: info.best },
    { label: 'Average', value: info.average },
    { label: 'Worst', value: info.worst },
    { label: 'Space', value: info.space },
    { label: 'Stable', value: info.stable ? 'Yes' : 'No' },
    { label: 'In-Place', value: info.inPlace ? 'Yes' : 'No' },
  ];

  return (
    <Card glass className="h-full">
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
        Algorithm Info
      </h3>
      <h2 className="text-xl font-bold text-white mb-3">{info.name}</h2>
      <p className="text-sm text-gray-400 leading-relaxed mb-5">
        {info.description}
      </p>
      <div className="grid grid-cols-2 gap-2">
        {rows.map((row) => (
          <div
            key={row.label}
            className="rounded-xl bg-white/5 border border-white/5 px-3 py-2"
          >
            <p className="text-[10px] uppercase tracking-wider text-gray-500">
              {row.label}
            </p>
            <p className="text-sm font-semibold text-primary mt-0.5">
              {row.value}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
};

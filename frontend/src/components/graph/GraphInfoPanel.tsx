import { Card } from '@/components/ui';
import { useGraphStore } from '@/store/graphStore';
import {
  countConnectedComponents,
  graphDensity,
} from '@/utils/graph/helpers';

export const GraphInfoPanel = () => {
  const nodes = useGraphStore((s) => s.nodes);
  const edges = useGraphStore((s) => s.edges);
  const settings = useGraphStore((s) => s.settings);

  const components = countConnectedComponents(nodes, edges, settings);
  const density = graphDensity(nodes.length, edges.length, settings.directed);
  const type = [
    settings.directed ? 'Directed' : 'Undirected',
    settings.weighted ? 'Weighted' : 'Unweighted',
  ].join(' · ');

  const rows = [
    { label: 'Total Nodes', value: nodes.length },
    { label: 'Total Edges', value: edges.length },
    { label: 'Graph Type', value: type },
    { label: 'Connected Components', value: components },
    { label: 'Density', value: density },
  ];

  return (
    <Card glass>
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
        Graph Information
      </h3>
      <div className="space-y-3">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between text-sm gap-3"
          >
            <span className="text-gray-400">{row.label}</span>
            <span className="font-semibold text-white text-right">
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
};

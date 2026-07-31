import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { cn } from '@/utils/helpers';
import type { GraphNodeData } from '@/utils/graph/types';

const statusStyles: Record<GraphNodeData['status'], string> = {
  default: 'border-white/25 bg-[#16161f] text-white',
  current: 'border-primary bg-primary text-white shadow-lg shadow-primary/40 scale-110',
  visited: 'border-accent bg-accent/30 text-white',
  start: 'border-emerald-400 bg-emerald-500/20 text-emerald-200',
  end: 'border-amber-400 bg-amber-500/20 text-amber-200',
  path: 'border-cyan-400 bg-cyan-500/25 text-cyan-100',
};

export const GraphNode = memo(({ data, selected }: NodeProps) => {
  const nodeData = data as GraphNodeData;

  return (
    <div
      className={cn(
        'w-12 h-12 rounded-full border-2 flex items-center justify-center text-sm font-bold transition-all duration-200',
        statusStyles[nodeData.status] ?? statusStyles.default,
        selected && 'ring-2 ring-primary/60'
      )}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!w-2 !h-2 !bg-primary !border-0"
      />
      {nodeData.label}
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-2 !h-2 !bg-primary !border-0"
      />
    </div>
  );
});

GraphNode.displayName = 'GraphNode';

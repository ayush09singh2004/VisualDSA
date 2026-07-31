import { memo } from 'react';
import {
  BaseEdge,
  EdgeLabelRenderer,
  getBezierPath,
  type EdgeProps,
} from '@xyflow/react';
import type { GraphEdgeData } from '@/utils/graph/types';

const strokeFor = (status: GraphEdgeData['status']) => {
  switch (status) {
    case 'active':
      return '#3B82F6';
    case 'mst':
      return '#10B981';
    case 'path':
      return '#22D3EE';
    case 'rejected':
      return '#EF4444';
    default:
      return 'rgba(255,255,255,0.35)';
  }
};

export const GraphEdge = memo(
  ({
    id,
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    markerEnd,
    data,
    selected,
  }: EdgeProps) => {
    const edgeData = data as GraphEdgeData | undefined;
    const [path, labelX, labelY] = getBezierPath({
      sourceX,
      sourceY,
      targetX,
      targetY,
      sourcePosition,
      targetPosition,
    });

    const status = edgeData?.status ?? 'default';
    const stroke = selected ? '#8B5CF6' : strokeFor(status);

    return (
      <>
        <BaseEdge
          id={id}
          path={path}
          markerEnd={markerEnd}
          style={{
            stroke,
            strokeWidth: status === 'default' ? 1.75 : 2.75,
          }}
        />
        {edgeData?.weighted && (
          <EdgeLabelRenderer>
            <div
              className="nodrag nopan absolute text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-[#12121a] border border-white/10 text-gray-200"
              style={{
                transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
                pointerEvents: 'all',
              }}
            >
              {edgeData.weight}
            </div>
          </EdgeLabelRenderer>
        )}
      </>
    );
  }
);

GraphEdge.displayName = 'GraphEdge';

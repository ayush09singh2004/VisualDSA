import { useMemo } from 'react';
import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  type NodeTypes,
  type EdgeTypes,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { GraphNode } from './GraphNode';
import { GraphEdge } from './GraphEdge';
import { useGraphStore } from '@/store/graphStore';
import { applyStepHighlights } from '@/utils/graph/helpers';

const nodeTypes: NodeTypes = { graphNode: GraphNode };
const edgeTypes: EdgeTypes = { graphEdge: GraphEdge };

export const GraphCanvas = () => {
  const nodes = useGraphStore((s) => s.nodes);
  const edges = useGraphStore((s) => s.edges);
  const status = useGraphStore((s) => s.status);
  const startNodeId = useGraphStore((s) => s.startNodeId);
  const endNodeId = useGraphStore((s) => s.endNodeId);
  const getCurrentStep = useGraphStore((s) => s.getCurrentStep);
  const onNodesChange = useGraphStore((s) => s.onNodesChange);
  const onEdgesChange = useGraphStore((s) => s.onEdgesChange);
  const onConnect = useGraphStore((s) => s.onConnect);
  const currentStepIndex = useGraphStore((s) => s.currentStep);
  const stepsLen = useGraphStore((s) => s.steps.length);

  const step = getCurrentStep();

  const highlighted = useMemo(
    () =>
      applyStepHighlights(
        nodes,
        edges,
        status === 'idle' && !stepsLen ? null : step,
        startNodeId,
        endNodeId
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [nodes, edges, step, status, startNodeId, endNodeId, currentStepIndex, stepsLen]
  );

  return (
    <div className="h-[420px] sm:h-[520px] w-full rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a0f]">
      <ReactFlow
        nodes={highlighted.nodes}
        edges={highlighted.edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        nodesDraggable={status !== 'playing'}
        nodesConnectable={status !== 'playing'}
        elementsSelectable={status !== 'playing'}
        proOptions={{ hideAttribution: true }}
        colorMode="dark"
      >
        <Background gap={18} size={1} color="rgba(255,255,255,0.05)" />
        <Controls className="!bg-[#16161f] !border-white/10 !shadow-none" />
        <MiniMap
          className="!bg-[#12121a] !border-white/10"
          nodeColor={() => '#3B82F6'}
          maskColor="rgba(0,0,0,0.6)"
        />
      </ReactFlow>
    </div>
  );
};

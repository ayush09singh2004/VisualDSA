import type { Edge, Node } from '@xyflow/react';
import type {
  GraphAlgorithmId,
  GraphEdgeData,
  GraphNodeData,
  GraphSettings,
  GraphStep,
} from '../types';
import { runBFS } from './bfs';
import { runDFS } from './dfs';
import { runDijkstra } from './dijkstra';
import { runPrim } from './prim';
import { runKruskal } from './kruskal';
import { runTopologicalSort } from './topological';
import { runCycleDetection } from './cycleDetection';

export const runGraphAlgorithm = (
  algorithm: GraphAlgorithmId,
  nodes: Node<GraphNodeData>[],
  edges: Edge<GraphEdgeData>[],
  settings: GraphSettings,
  startNodeId: string | null,
  endNodeId: string | null
): GraphStep[] => {
  const start = startNodeId ?? nodes[0]?.id;
  if (!start && algorithm !== 'kruskal' && algorithm !== 'topological' && algorithm !== 'cycle') {
    return [];
  }

  switch (algorithm) {
    case 'bfs':
      return runBFS(nodes, edges, settings, start!);
    case 'dfs':
      return runDFS(nodes, edges, settings, start!);
    case 'dijkstra':
      return runDijkstra(nodes, edges, settings, start!, endNodeId);
    case 'prim':
      return runPrim(nodes, edges, settings, start!);
    case 'kruskal':
      return runKruskal(nodes, edges, settings);
    case 'topological':
      return runTopologicalSort(nodes, edges, settings);
    case 'cycle':
      return runCycleDetection(nodes, edges, settings);
    default:
      return [];
  }
};

export {
  runBFS,
  runDFS,
  runDijkstra,
  runPrim,
  runKruskal,
  runTopologicalSort,
  runCycleDetection,
};

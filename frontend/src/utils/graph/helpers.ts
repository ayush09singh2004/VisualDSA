import type { Edge, Node } from '@xyflow/react';
import { uid } from '@/utils/linear/helpers';
import type {
  AdjacencyList,
  GraphEdgeData,
  GraphNodeData,
  GraphSettings,
  GraphStep,
} from './types';

export const createGraphStep = (
  partial: Partial<GraphStep> &
    Pick<
      GraphStep,
      'explanation' | 'operation' | 'timeComplexity' | 'spaceComplexity'
    >
): GraphStep => ({
  explanation: partial.explanation,
  operation: partial.operation,
  timeComplexity: partial.timeComplexity,
  spaceComplexity: partial.spaceComplexity,
  visited: partial.visited ?? partial.visitedNodeIds?.length ?? 0,
  currentNodeId: partial.currentNodeId ?? null,
  currentEdgeId: partial.currentEdgeId ?? null,
  visitedNodeIds: partial.visitedNodeIds ?? [],
  activeEdgeIds: partial.activeEdgeIds ?? [],
  mstEdgeIds: partial.mstEdgeIds ?? [],
  pathNodeIds: partial.pathNodeIds ?? [],
  pathEdgeIds: partial.pathEdgeIds ?? [],
  rejectedEdgeIds: partial.rejectedEdgeIds ?? [],
  distances: partial.distances ?? {},
  edgesTraversed: partial.edgesTraversed ?? 0,
  nodesTraversed: partial.nodesTraversed ?? 0,
});

export const makeNode = (
  label: string,
  position?: { x: number; y: number }
): Node<GraphNodeData> => ({
  id: uid(),
  type: 'graphNode',
  position: position ?? {
    x: 120 + Math.random() * 420,
    y: 80 + Math.random() * 320,
  },
  data: { label, status: 'default' },
});

export const makeEdge = (
  source: string,
  target: string,
  settings: GraphSettings,
  weight = 1
): Edge<GraphEdgeData> => ({
  id: `e_${source}_${target}_${uid()}`,
  source,
  target,
  type: 'graphEdge',
  animated: false,
  data: {
    weight,
    status: 'default',
    directed: settings.directed,
    weighted: settings.weighted,
  },
  markerEnd: settings.directed ? { type: 'arrowclosed' as const } : undefined,
});

export const buildAdjacencyList = (
  nodes: Node<GraphNodeData>[],
  edges: Edge<GraphEdgeData>[],
  settings: GraphSettings
): AdjacencyList => {
  const adj: AdjacencyList = {};
  nodes.forEach((n) => {
    adj[n.id] = [];
  });

  edges.forEach((e) => {
    const weight = e.data?.weight ?? 1;
    adj[e.source]?.push({ to: e.target, weight, edgeId: e.id });
    if (!settings.directed) {
      adj[e.target]?.push({ to: e.source, weight, edgeId: e.id });
    }
  });

  return adj;
};

export const countConnectedComponents = (
  nodes: Node<GraphNodeData>[],
  edges: Edge<GraphEdgeData>[],
  settings: GraphSettings
): number => {
  if (!nodes.length) return 0;
  const adj = buildAdjacencyList(nodes, edges, {
    ...settings,
    directed: false,
  });
  const visited = new Set<string>();
  let components = 0;

  const dfs = (id: string) => {
    visited.add(id);
    for (const { to } of adj[id] ?? []) {
      if (!visited.has(to)) dfs(to);
    }
  };

  for (const node of nodes) {
    if (!visited.has(node.id)) {
      components++;
      dfs(node.id);
    }
  }

  return components;
};

export const graphDensity = (nodeCount: number, edgeCount: number, directed: boolean): number => {
  if (nodeCount < 2) return 0;
  const max = directed
    ? nodeCount * (nodeCount - 1)
    : (nodeCount * (nodeCount - 1)) / 2;
  return max === 0 ? 0 : Number((edgeCount / max).toFixed(3));
};

export const applyStepHighlights = (
  nodes: Node<GraphNodeData>[],
  edges: Edge<GraphEdgeData>[],
  step: GraphStep | null,
  startNodeId: string | null,
  endNodeId: string | null
): { nodes: Node<GraphNodeData>[]; edges: Edge<GraphEdgeData>[] } => {
  if (!step) {
    return {
      nodes: nodes.map((n) => ({
        ...n,
        data: {
          ...n.data,
          status:
            n.id === startNodeId
              ? 'start'
              : n.id === endNodeId
                ? 'end'
                : 'default',
        },
      })),
      edges: edges.map((e) => ({
        ...e,
        data: { ...e.data!, status: 'default' },
        animated: false,
      })),
    };
  }

  const visited = new Set(step.visitedNodeIds);
  const pathNodes = new Set(step.pathNodeIds);
  const activeEdges = new Set(step.activeEdgeIds);
  const mstEdges = new Set(step.mstEdgeIds);
  const pathEdges = new Set(step.pathEdgeIds);
  const rejected = new Set(step.rejectedEdgeIds);

  return {
    nodes: nodes.map((n) => {
      let status: GraphNodeData['status'] = 'default';
      if (n.id === step.currentNodeId) status = 'current';
      else if (pathNodes.has(n.id)) status = 'path';
      else if (visited.has(n.id)) status = 'visited';
      else if (n.id === startNodeId) status = 'start';
      else if (n.id === endNodeId) status = 'end';

      return { ...n, data: { ...n.data, status } };
    }),
    edges: edges.map((e) => {
      let status: GraphEdgeData['status'] = 'default';
      if (e.id === step.currentEdgeId || activeEdges.has(e.id)) status = 'active';
      else if (pathEdges.has(e.id)) status = 'path';
      else if (mstEdges.has(e.id)) status = 'mst';
      else if (rejected.has(e.id)) status = 'rejected';

      return {
        ...e,
        data: { ...e.data!, status },
        animated: status === 'active' || status === 'path',
      };
    }),
  };
};

export const generateRandomGraph = (
  settings: GraphSettings,
  nodeCount = 6
): { nodes: Node<GraphNodeData>[]; edges: Edge<GraphEdgeData>[] } => {
  const labels = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const nodes: Node<GraphNodeData>[] = [];
  const cx = 340;
  const cy = 240;
  const radius = 160;

  for (let i = 0; i < nodeCount; i++) {
    const angle = (2 * Math.PI * i) / nodeCount - Math.PI / 2;
    nodes.push(
      makeNode(labels[i] ?? `N${i}`, {
        x: cx + radius * Math.cos(angle),
        y: cy + radius * Math.sin(angle),
      })
    );
  }

  const edges: Edge<GraphEdgeData>[] = [];
  const used = new Set<string>();

  const addEdge = (a: number, b: number) => {
    const key = settings.directed ? `${a}->${b}` : [a, b].sort().join('-');
    if (used.has(key) || a === b) return;
    used.add(key);
    const weight = settings.weighted
      ? Math.floor(Math.random() * 9) + 1
      : 1;
    edges.push(makeEdge(nodes[a].id, nodes[b].id, settings, weight));
  };

  // ring + some chords for connectivity
  for (let i = 0; i < nodeCount; i++) {
    addEdge(i, (i + 1) % nodeCount);
  }
  for (let i = 0; i < nodeCount; i++) {
    if (Math.random() > 0.45) {
      const j = Math.floor(Math.random() * nodeCount);
      addEdge(i, j);
    }
  }

  return { nodes, edges };
};

export const ALGORITHM_META: Record<
  string,
  { name: string; time: string; space: string }
> = {
  bfs: { name: 'BFS', time: 'O(V + E)', space: 'O(V)' },
  dfs: { name: 'DFS', time: 'O(V + E)', space: 'O(V)' },
  dijkstra: { name: "Dijkstra", time: 'O((V + E) log V)', space: 'O(V)' },
  prim: { name: 'Prim MST', time: 'O((V + E) log V)', space: 'O(V)' },
  kruskal: { name: 'Kruskal MST', time: 'O(E log E)', space: 'O(V)' },
  topological: { name: 'Topological Sort', time: 'O(V + E)', space: 'O(V)' },
  cycle: { name: 'Cycle Detection', time: 'O(V + E)', space: 'O(V)' },
};

import type { LinearStepBase } from '@/utils/linear/types';

export type GraphNodeStatus =
  | 'default'
  | 'current'
  | 'visited'
  | 'start'
  | 'end'
  | 'path';

export type GraphEdgeStatus =
  | 'default'
  | 'active'
  | 'mst'
  | 'rejected'
  | 'path';

export interface GraphNodeData extends Record<string, unknown> {
  label: string;
  status: GraphNodeStatus;
}

export interface GraphEdgeData extends Record<string, unknown> {
  weight: number;
  status: GraphEdgeStatus;
  directed: boolean;
  weighted: boolean;
}

export interface GraphSettings {
  directed: boolean;
  weighted: boolean;
}

export type GraphAlgorithmId =
  | 'bfs'
  | 'dfs'
  | 'dijkstra'
  | 'prim'
  | 'kruskal'
  | 'topological'
  | 'cycle';

export interface GraphStep extends LinearStepBase {
  currentNodeId: string | null;
  currentEdgeId: string | null;
  visitedNodeIds: string[];
  activeEdgeIds: string[];
  mstEdgeIds: string[];
  pathNodeIds: string[];
  pathEdgeIds: string[];
  rejectedEdgeIds: string[];
  distances: Record<string, number>;
  edgesTraversed: number;
  nodesTraversed: number;
}

export interface GraphSnapshot {
  version: 1;
  settings: GraphSettings;
  nodes: Array<{
    id: string;
    label: string;
    x: number;
    y: number;
  }>;
  edges: Array<{
    id: string;
    source: string;
    target: string;
    weight: number;
  }>;
}

export interface AdjacencyEdge {
  to: string;
  weight: number;
  edgeId: string;
}

export type AdjacencyList = Record<string, AdjacencyEdge[]>;

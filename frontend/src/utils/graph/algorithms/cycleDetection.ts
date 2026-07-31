import type { Edge, Node } from '@xyflow/react';
import type { GraphEdgeData, GraphNodeData, GraphSettings, GraphStep } from '../types';
import { buildAdjacencyList, createGraphStep } from '../helpers';

export const runCycleDetection = (
  nodes: Node<GraphNodeData>[],
  edges: Edge<GraphEdgeData>[],
  settings: GraphSettings
): GraphStep[] => {
  const steps: GraphStep[] = [];
  const adj = buildAdjacencyList(nodes, edges, settings);
  const label = (id: string) =>
    nodes.find((n) => n.id === id)?.data.label ?? id;
  let edgesTraversed = 0;
  let found = false;

  steps.push(
    createGraphStep({
      explanation: `Starting cycle detection (${settings.directed ? 'directed' : 'undirected'}).`,
      operation: 'Cycle Detection',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
    })
  );

  if (settings.directed) {
    const WHITE = 0;
    const GRAY = 1;
    const BLACK = 2;
    const color: Record<string, number> = {};
    nodes.forEach((n) => {
      color[n.id] = WHITE;
    });

    const dfs = (u: string, path: string[]): boolean => {
      color[u] = GRAY;
      steps.push(
        createGraphStep({
          explanation: `Visiting ${label(u)} (recursion stack).`,
          operation: 'Cycle Detection',
          timeComplexity: 'O(V + E)',
          spaceComplexity: 'O(V)',
          currentNodeId: u,
          visitedNodeIds: Object.keys(color).filter((id) => color[id] !== WHITE),
          pathNodeIds: [...path, u],
          nodesTraversed: Object.values(color).filter((c) => c !== WHITE).length,
          edgesTraversed,
        })
      );

      for (const { to, edgeId } of adj[u] ?? []) {
        edgesTraversed++;
        steps.push(
          createGraphStep({
            explanation: `Checking edge ${label(u)} → ${label(to)}.`,
            operation: 'Cycle Detection',
            timeComplexity: 'O(V + E)',
            spaceComplexity: 'O(V)',
            currentNodeId: u,
            currentEdgeId: edgeId,
            activeEdgeIds: [edgeId],
            visitedNodeIds: Object.keys(color).filter((id) => color[id] !== WHITE),
            pathNodeIds: [...path, u],
            edgesTraversed,
            nodesTraversed: Object.values(color).filter((c) => c !== WHITE).length,
          })
        );

        if (color[to] === GRAY) {
          found = true;
          steps.push(
            createGraphStep({
              explanation: `Cycle found via back edge ${label(u)} → ${label(to)}.`,
              operation: 'Cycle Detection',
              timeComplexity: 'O(V + E)',
              spaceComplexity: 'O(V)',
              currentNodeId: to,
              currentEdgeId: edgeId,
              activeEdgeIds: [edgeId],
              pathNodeIds: [...path, u, to],
              pathEdgeIds: [edgeId],
              visitedNodeIds: Object.keys(color).filter((id) => color[id] !== WHITE),
              edgesTraversed,
              nodesTraversed: Object.values(color).filter((c) => c !== WHITE).length,
            })
          );
          return true;
        }
        if (color[to] === WHITE && dfs(to, [...path, u])) return true;
      }

      color[u] = BLACK;
      return false;
    };

    for (const n of nodes) {
      if (color[n.id] === WHITE && dfs(n.id, [])) break;
    }
  } else {
    const visited = new Set<string>();

    const dfs = (u: string, parent: string | null): boolean => {
      visited.add(u);
      steps.push(
        createGraphStep({
          explanation: `Visiting ${label(u)}.`,
          operation: 'Cycle Detection',
          timeComplexity: 'O(V + E)',
          spaceComplexity: 'O(V)',
          currentNodeId: u,
          visitedNodeIds: [...visited],
          nodesTraversed: visited.size,
          edgesTraversed,
        })
      );

      for (const { to, edgeId } of adj[u] ?? []) {
        edgesTraversed++;
        if (to === parent) continue;
        steps.push(
          createGraphStep({
            explanation: `Checking edge ${label(u)}–${label(to)}.`,
            operation: 'Cycle Detection',
            timeComplexity: 'O(V + E)',
            spaceComplexity: 'O(V)',
            currentNodeId: u,
            currentEdgeId: edgeId,
            activeEdgeIds: [edgeId],
            visitedNodeIds: [...visited],
            edgesTraversed,
            nodesTraversed: visited.size,
          })
        );

        if (visited.has(to)) {
          found = true;
          steps.push(
            createGraphStep({
              explanation: `Cycle found involving edge ${label(u)}–${label(to)}.`,
              operation: 'Cycle Detection',
              timeComplexity: 'O(V + E)',
              spaceComplexity: 'O(V)',
              currentNodeId: to,
              currentEdgeId: edgeId,
              pathEdgeIds: [edgeId],
              pathNodeIds: [u, to],
              visitedNodeIds: [...visited],
              edgesTraversed,
              nodesTraversed: visited.size,
            })
          );
          return true;
        }
        if (dfs(to, u)) return true;
      }
      return false;
    };

    for (const n of nodes) {
      if (!visited.has(n.id) && dfs(n.id, null)) break;
    }
  }

  steps.push(
    createGraphStep({
      explanation: found ? 'Cycle detected in the graph.' : 'No cycle detected.',
      operation: 'Cycle Detection',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      edgesTraversed,
    })
  );

  return steps;
};

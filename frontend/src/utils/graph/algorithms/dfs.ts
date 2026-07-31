import type { Edge, Node } from '@xyflow/react';
import type { GraphEdgeData, GraphNodeData, GraphSettings, GraphStep } from '../types';
import { buildAdjacencyList, createGraphStep } from '../helpers';

export const runDFS = (
  nodes: Node<GraphNodeData>[],
  edges: Edge<GraphEdgeData>[],
  settings: GraphSettings,
  startId: string
): GraphStep[] => {
  const steps: GraphStep[] = [];
  const adj = buildAdjacencyList(nodes, edges, settings);
  const visited = new Set<string>();
  const label = (id: string) =>
    nodes.find((n) => n.id === id)?.data.label ?? id;
  let edgesTraversed = 0;

  steps.push(
    createGraphStep({
      explanation: `Starting DFS from node ${label(startId)}.`,
      operation: 'DFS',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      currentNodeId: startId,
    })
  );

  const dfs = (current: string) => {
    visited.add(current);
    steps.push(
      createGraphStep({
        explanation: `Visiting node ${label(current)}.`,
        operation: 'DFS',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
        currentNodeId: current,
        visitedNodeIds: [...visited],
        nodesTraversed: visited.size,
        edgesTraversed,
      })
    );

    for (const { to, edgeId } of adj[current] ?? []) {
      edgesTraversed++;
      steps.push(
        createGraphStep({
          explanation: `Exploring edge from ${label(current)} to ${label(to)}.`,
          operation: 'DFS',
          timeComplexity: 'O(V + E)',
          spaceComplexity: 'O(V)',
          currentNodeId: current,
          currentEdgeId: edgeId,
          activeEdgeIds: [edgeId],
          visitedNodeIds: [...visited],
          nodesTraversed: visited.size,
          edgesTraversed,
        })
      );

      if (!visited.has(to)) {
        steps.push(
          createGraphStep({
            explanation: `Visited node ${label(to)} because it is adjacent to ${label(current)}.`,
            operation: 'DFS',
            timeComplexity: 'O(V + E)',
            spaceComplexity: 'O(V)',
            currentNodeId: to,
            currentEdgeId: edgeId,
            activeEdgeIds: [edgeId],
            visitedNodeIds: [...visited, to],
            nodesTraversed: visited.size + 1,
            edgesTraversed,
          })
        );
        dfs(to);
      } else {
        steps.push(
          createGraphStep({
            explanation: `Skipping ${label(to)} — already visited.`,
            operation: 'DFS',
            timeComplexity: 'O(V + E)',
            spaceComplexity: 'O(V)',
            currentNodeId: current,
            currentEdgeId: edgeId,
            visitedNodeIds: [...visited],
            nodesTraversed: visited.size,
            edgesTraversed,
          })
        );
      }
    }
  };

  if (!nodes.some((n) => n.id === startId)) {
    steps.push(
      createGraphStep({
        explanation: 'Start node not found.',
        operation: 'DFS',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
      })
    );
    return steps;
  }

  dfs(startId);

  steps.push(
    createGraphStep({
      explanation: `DFS complete. Visited ${visited.size} node(s).`,
      operation: 'DFS',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      visitedNodeIds: [...visited],
      nodesTraversed: visited.size,
      edgesTraversed,
    })
  );

  return steps;
};

import type { Edge, Node } from '@xyflow/react';
import type { GraphEdgeData, GraphNodeData, GraphSettings, GraphStep } from '../types';
import { buildAdjacencyList, createGraphStep } from '../helpers';

export const runBFS = (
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
      explanation: `Starting BFS from node ${label(startId)}.`,
      operation: 'BFS',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      currentNodeId: startId,
    })
  );

  if (!nodes.some((n) => n.id === startId)) {
    steps.push(
      createGraphStep({
        explanation: 'Start node not found.',
        operation: 'BFS',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
      })
    );
    return steps;
  }

  const queue: string[] = [startId];
  visited.add(startId);

  steps.push(
    createGraphStep({
      explanation: `Enqueued start node ${label(startId)}.`,
      operation: 'BFS',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      currentNodeId: startId,
      visitedNodeIds: [...visited],
      nodesTraversed: visited.size,
    })
  );

  while (queue.length) {
    const current = queue.shift()!;
    steps.push(
      createGraphStep({
        explanation: `Dequeued and visiting node ${label(current)}.`,
        operation: 'BFS',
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
          explanation: `Inspecting edge from ${label(current)} to ${label(to)}.`,
          operation: 'BFS',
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
        visited.add(to);
        queue.push(to);
        steps.push(
          createGraphStep({
            explanation: `Visited node ${label(to)} because it is adjacent to ${label(current)}.`,
            operation: 'BFS',
            timeComplexity: 'O(V + E)',
            spaceComplexity: 'O(V)',
            currentNodeId: to,
            currentEdgeId: edgeId,
            activeEdgeIds: [edgeId],
            visitedNodeIds: [...visited],
            nodesTraversed: visited.size,
            edgesTraversed,
          })
        );
      } else {
        steps.push(
          createGraphStep({
            explanation: `Skipping ${label(to)} — already visited.`,
            operation: 'BFS',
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
  }

  steps.push(
    createGraphStep({
      explanation: `BFS complete. Visited ${visited.size} node(s).`,
      operation: 'BFS',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      visitedNodeIds: [...visited],
      nodesTraversed: visited.size,
      edgesTraversed,
    })
  );

  return steps;
};

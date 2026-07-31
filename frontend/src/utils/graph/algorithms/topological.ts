import type { Edge, Node } from '@xyflow/react';
import type { GraphEdgeData, GraphNodeData, GraphSettings, GraphStep } from '../types';
import { buildAdjacencyList, createGraphStep } from '../helpers';

export const runTopologicalSort = (
  nodes: Node<GraphNodeData>[],
  edges: Edge<GraphEdgeData>[],
  settings: GraphSettings
): GraphStep[] => {
  const steps: GraphStep[] = [];
  const label = (id: string) =>
    nodes.find((n) => n.id === id)?.data.label ?? id;

  if (!settings.directed) {
    steps.push(
      createGraphStep({
        explanation: 'Topological sort requires a directed graph. Switch to Directed.',
        operation: 'Topological Sort',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
      })
    );
    return steps;
  }

  const adj = buildAdjacencyList(nodes, edges, settings);
  const indegree: Record<string, number> = {};
  nodes.forEach((n) => {
    indegree[n.id] = 0;
  });
  edges.forEach((e) => {
    indegree[e.target] = (indegree[e.target] ?? 0) + 1;
  });

  const queue = nodes.filter((n) => indegree[n.id] === 0).map((n) => n.id);
  const order: string[] = [];
  let edgesTraversed = 0;

  steps.push(
    createGraphStep({
      explanation: `Starting Kahn's topological sort. Initial queue: ${queue.map(label).join(', ') || 'empty'}.`,
      operation: 'Topological Sort',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
    })
  );

  while (queue.length) {
    const u = queue.shift()!;
    order.push(u);
    steps.push(
      createGraphStep({
        explanation: `Selected node ${label(u)} (indegree 0). Order so far: ${order.map(label).join(' → ')}.`,
        operation: 'Topological Sort',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
        currentNodeId: u,
        visitedNodeIds: [...order],
        pathNodeIds: [...order],
        nodesTraversed: order.length,
        edgesTraversed,
      })
    );

    for (const { to, edgeId } of adj[u] ?? []) {
      edgesTraversed++;
      indegree[to]--;
      steps.push(
        createGraphStep({
          explanation: `Reduced indegree of ${label(to)} to ${indegree[to]} via edge from ${label(u)}.`,
          operation: 'Topological Sort',
          timeComplexity: 'O(V + E)',
          spaceComplexity: 'O(V)',
          currentNodeId: to,
          currentEdgeId: edgeId,
          activeEdgeIds: [edgeId],
          visitedNodeIds: [...order],
          pathNodeIds: [...order],
          nodesTraversed: order.length,
          edgesTraversed,
        })
      );
      if (indegree[to] === 0) {
        queue.push(to);
        steps.push(
          createGraphStep({
            explanation: `Node ${label(to)} now has indegree 0 — enqueued.`,
            operation: 'Topological Sort',
            timeComplexity: 'O(V + E)',
            spaceComplexity: 'O(V)',
            currentNodeId: to,
            visitedNodeIds: [...order],
            pathNodeIds: [...order],
            nodesTraversed: order.length,
            edgesTraversed,
          })
        );
      }
    }
  }

  if (order.length !== nodes.length) {
    steps.push(
      createGraphStep({
        explanation: 'Cycle detected — topological sort is not possible.',
        operation: 'Topological Sort',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
        visitedNodeIds: [...order],
        pathNodeIds: [...order],
        nodesTraversed: order.length,
        edgesTraversed,
      })
    );
  } else {
    steps.push(
      createGraphStep({
        explanation: `Topological order: ${order.map(label).join(' → ')}.`,
        operation: 'Topological Sort',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
        visitedNodeIds: [...order],
        pathNodeIds: [...order],
        nodesTraversed: order.length,
        edgesTraversed,
      })
    );
  }

  return steps;
};

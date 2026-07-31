import type { Edge, Node } from '@xyflow/react';
import type { GraphEdgeData, GraphNodeData, GraphSettings, GraphStep } from '../types';
import { buildAdjacencyList, createGraphStep } from '../helpers';

export const runDijkstra = (
  nodes: Node<GraphNodeData>[],
  edges: Edge<GraphEdgeData>[],
  settings: GraphSettings,
  startId: string,
  endId: string | null
): GraphStep[] => {
  const steps: GraphStep[] = [];
  const adj = buildAdjacencyList(nodes, edges, settings);
  const label = (id: string) =>
    nodes.find((n) => n.id === id)?.data.label ?? id;
  const dist: Record<string, number> = {};
  const prev: Record<string, string | null> = {};
  const visited = new Set<string>();
  let edgesTraversed = 0;

  nodes.forEach((n) => {
    dist[n.id] = Infinity;
    prev[n.id] = null;
  });
  dist[startId] = 0;

  steps.push(
    createGraphStep({
      explanation: `Starting Dijkstra from ${label(startId)}${endId ? ` to ${label(endId)}` : ''}.`,
      operation: 'Dijkstra',
      timeComplexity: 'O((V + E) log V)',
      spaceComplexity: 'O(V)',
      currentNodeId: startId,
      distances: { ...dist },
    })
  );

  while (visited.size < nodes.length) {
    let u: string | null = null;
    let best = Infinity;
    for (const n of nodes) {
      if (!visited.has(n.id) && dist[n.id] < best) {
        best = dist[n.id];
        u = n.id;
      }
    }

    if (u === null || best === Infinity) break;
    visited.add(u);

    steps.push(
      createGraphStep({
        explanation: `Selected node ${label(u)} with current distance ${dist[u] === Infinity ? '∞' : dist[u]}.`,
        operation: 'Dijkstra',
        timeComplexity: 'O((V + E) log V)',
        spaceComplexity: 'O(V)',
        currentNodeId: u,
        visitedNodeIds: [...visited],
        distances: { ...dist },
        nodesTraversed: visited.size,
        edgesTraversed,
      })
    );

    if (endId && u === endId) break;

    for (const { to, weight, edgeId } of adj[u] ?? []) {
      edgesTraversed++;
      steps.push(
        createGraphStep({
          explanation: `Relaxing edge ${label(u)} → ${label(to)} (weight ${weight}).`,
          operation: 'Dijkstra',
          timeComplexity: 'O((V + E) log V)',
          spaceComplexity: 'O(V)',
          currentNodeId: u,
          currentEdgeId: edgeId,
          activeEdgeIds: [edgeId],
          visitedNodeIds: [...visited],
          distances: { ...dist },
          nodesTraversed: visited.size,
          edgesTraversed,
        })
      );

      if (!visited.has(to) && dist[u] + weight < dist[to]) {
        dist[to] = dist[u] + weight;
        prev[to] = u;
        steps.push(
          createGraphStep({
            explanation: `Current shortest distance to ${label(to)} updated to ${dist[to]}.`,
            operation: 'Dijkstra',
            timeComplexity: 'O((V + E) log V)',
            spaceComplexity: 'O(V)',
            currentNodeId: to,
            currentEdgeId: edgeId,
            activeEdgeIds: [edgeId],
            visitedNodeIds: [...visited],
            distances: { ...dist },
            nodesTraversed: visited.size,
            edgesTraversed,
          })
        );
      }
    }
  }

  const pathNodeIds: string[] = [];
  const pathEdgeIds: string[] = [];
  if (endId && dist[endId] !== Infinity) {
    let cur: string | null = endId;
    while (cur) {
      pathNodeIds.unshift(cur);
      const parentId: string | null = prev[cur] ?? null;
      if (parentId) {
        const edge = edges.find(
          (e) =>
            (e.source === parentId && e.target === cur) ||
            (!settings.directed && e.source === cur && e.target === parentId)
        );
        if (edge) pathEdgeIds.unshift(edge.id);
      }
      cur = parentId;
    }
  }

  steps.push(
    createGraphStep({
      explanation: endId
        ? dist[endId] === Infinity
          ? `No path found from ${label(startId)} to ${label(endId)}.`
          : `Shortest path distance to ${label(endId)} is ${dist[endId]}.`
        : `Dijkstra complete from ${label(startId)}.`,
      operation: 'Dijkstra',
      timeComplexity: 'O((V + E) log V)',
      spaceComplexity: 'O(V)',
      visitedNodeIds: [...visited],
      pathNodeIds,
      pathEdgeIds,
      distances: { ...dist },
      nodesTraversed: visited.size,
      edgesTraversed,
    })
  );

  return steps;
};

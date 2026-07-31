import type { Edge, Node } from '@xyflow/react';
import type { GraphEdgeData, GraphNodeData, GraphSettings, GraphStep } from '../types';
import { buildAdjacencyList, createGraphStep } from '../helpers';

export const runPrim = (
  nodes: Node<GraphNodeData>[],
  edges: Edge<GraphEdgeData>[],
  settings: GraphSettings,
  startId: string
): GraphStep[] => {
  const steps: GraphStep[] = [];
  const undirected = { ...settings, directed: false };
  const adj = buildAdjacencyList(nodes, edges, undirected);
  const label = (id: string) =>
    nodes.find((n) => n.id === id)?.data.label ?? id;
  const inMST = new Set<string>();
  const mstEdgeIds: string[] = [];
  let edgesTraversed = 0;

  steps.push(
    createGraphStep({
      explanation: `Starting Prim MST from ${label(startId)}.`,
      operation: 'Prim MST',
      timeComplexity: 'O((V + E) log V)',
      spaceComplexity: 'O(V)',
      currentNodeId: startId,
    })
  );

  if (!nodes.length) {
    steps.push(
      createGraphStep({
        explanation: 'Graph is empty.',
        operation: 'Prim MST',
        timeComplexity: 'O((V + E) log V)',
        spaceComplexity: 'O(V)',
      })
    );
    return steps;
  }

  inMST.add(startId);
  steps.push(
    createGraphStep({
      explanation: `Added ${label(startId)} to the MST.`,
      operation: 'Prim MST',
      timeComplexity: 'O((V + E) log V)',
      spaceComplexity: 'O(V)',
      currentNodeId: startId,
      visitedNodeIds: [...inMST],
      mstEdgeIds: [...mstEdgeIds],
      nodesTraversed: inMST.size,
    })
  );

  while (inMST.size < nodes.length) {
    let best: { from: string; to: string; weight: number; edgeId: string } | null =
      null;

    for (const u of inMST) {
      for (const { to, weight, edgeId } of adj[u] ?? []) {
        edgesTraversed++;
        if (inMST.has(to)) continue;
        steps.push(
          createGraphStep({
            explanation: `Considering edge ${label(u)}–${label(to)} with weight ${weight}.`,
            operation: 'Prim MST',
            timeComplexity: 'O((V + E) log V)',
            spaceComplexity: 'O(V)',
            currentNodeId: u,
            currentEdgeId: edgeId,
            activeEdgeIds: [edgeId],
            visitedNodeIds: [...inMST],
            mstEdgeIds: [...mstEdgeIds],
            nodesTraversed: inMST.size,
            edgesTraversed,
          })
        );
        if (!best || weight < best.weight) {
          best = { from: u, to, weight, edgeId };
        }
      }
    }

    if (!best) {
      steps.push(
        createGraphStep({
          explanation: 'Graph is disconnected. MST cannot cover all nodes.',
          operation: 'Prim MST',
          timeComplexity: 'O((V + E) log V)',
          spaceComplexity: 'O(V)',
          visitedNodeIds: [...inMST],
          mstEdgeIds: [...mstEdgeIds],
          nodesTraversed: inMST.size,
          edgesTraversed,
        })
      );
      break;
    }

    inMST.add(best.to);
    mstEdgeIds.push(best.edgeId);
    steps.push(
      createGraphStep({
        explanation: `Added edge (${label(best.from)},${label(best.to)}) into MST.`,
        operation: 'Prim MST',
        timeComplexity: 'O((V + E) log V)',
        spaceComplexity: 'O(V)',
        currentNodeId: best.to,
        currentEdgeId: best.edgeId,
        activeEdgeIds: [best.edgeId],
        visitedNodeIds: [...inMST],
        mstEdgeIds: [...mstEdgeIds],
        nodesTraversed: inMST.size,
        edgesTraversed,
      })
    );
  }

  steps.push(
    createGraphStep({
      explanation: `Prim complete. MST has ${mstEdgeIds.length} edge(s).`,
      operation: 'Prim MST',
      timeComplexity: 'O((V + E) log V)',
      spaceComplexity: 'O(V)',
      visitedNodeIds: [...inMST],
      mstEdgeIds: [...mstEdgeIds],
      nodesTraversed: inMST.size,
      edgesTraversed,
    })
  );

  return steps;
};

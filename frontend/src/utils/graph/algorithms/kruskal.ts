import type { Edge, Node } from '@xyflow/react';
import type { GraphEdgeData, GraphNodeData, GraphSettings, GraphStep } from '../types';
import { createGraphStep } from '../helpers';

class UnionFind {
  parent: Record<string, string> = {};
  rank: Record<string, number> = {};

  constructor(ids: string[]) {
    ids.forEach((id) => {
      this.parent[id] = id;
      this.rank[id] = 0;
    });
  }

  find(x: string): string {
    if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]);
    return this.parent[x];
  }

  union(a: string, b: string): boolean {
    const ra = this.find(a);
    const rb = this.find(b);
    if (ra === rb) return false;
    if (this.rank[ra] < this.rank[rb]) this.parent[ra] = rb;
    else if (this.rank[ra] > this.rank[rb]) this.parent[rb] = ra;
    else {
      this.parent[rb] = ra;
      this.rank[ra]++;
    }
    return true;
  }
}

export const runKruskal = (
  nodes: Node<GraphNodeData>[],
  edges: Edge<GraphEdgeData>[],
  _settings: GraphSettings
): GraphStep[] => {
  const steps: GraphStep[] = [];
  const label = (id: string) =>
    nodes.find((n) => n.id === id)?.data.label ?? id;
  const uf = new UnionFind(nodes.map((n) => n.id));
  const sorted = [...edges].sort(
    (a, b) => (a.data?.weight ?? 1) - (b.data?.weight ?? 1)
  );
  const mstEdgeIds: string[] = [];
  const rejected: string[] = [];
  let edgesTraversed = 0;

  steps.push(
    createGraphStep({
      explanation: 'Starting Kruskal MST. Sorting edges by weight.',
      operation: 'Kruskal MST',
      timeComplexity: 'O(E log E)',
      spaceComplexity: 'O(V)',
    })
  );

  for (const edge of sorted) {
    edgesTraversed++;
    const w = edge.data?.weight ?? 1;
    steps.push(
      createGraphStep({
        explanation: `Considering edge ${label(edge.source)}–${label(edge.target)} (weight ${w}).`,
        operation: 'Kruskal MST',
        timeComplexity: 'O(E log E)',
        spaceComplexity: 'O(V)',
        currentEdgeId: edge.id,
        activeEdgeIds: [edge.id],
        mstEdgeIds: [...mstEdgeIds],
        rejectedEdgeIds: [...rejected],
        edgesTraversed,
        nodesTraversed: mstEdgeIds.length + 1,
      })
    );

    if (uf.union(edge.source, edge.target)) {
      mstEdgeIds.push(edge.id);
      steps.push(
        createGraphStep({
          explanation: `Added edge (${label(edge.source)},${label(edge.target)}) into MST.`,
          operation: 'Kruskal MST',
          timeComplexity: 'O(E log E)',
          spaceComplexity: 'O(V)',
          currentEdgeId: edge.id,
          activeEdgeIds: [edge.id],
          mstEdgeIds: [...mstEdgeIds],
          rejectedEdgeIds: [...rejected],
          edgesTraversed,
          nodesTraversed: mstEdgeIds.length + 1,
        })
      );
    } else {
      rejected.push(edge.id);
      steps.push(
        createGraphStep({
          explanation: 'Skipping edge because it forms a cycle.',
          operation: 'Kruskal MST',
          timeComplexity: 'O(E log E)',
          spaceComplexity: 'O(V)',
          currentEdgeId: edge.id,
          rejectedEdgeIds: [...rejected],
          mstEdgeIds: [...mstEdgeIds],
          edgesTraversed,
          nodesTraversed: mstEdgeIds.length + 1,
        })
      );
    }

    if (mstEdgeIds.length === nodes.length - 1) break;
  }

  steps.push(
    createGraphStep({
      explanation: `Kruskal complete. MST has ${mstEdgeIds.length} edge(s).`,
      operation: 'Kruskal MST',
      timeComplexity: 'O(E log E)',
      spaceComplexity: 'O(V)',
      mstEdgeIds: [...mstEdgeIds],
      rejectedEdgeIds: [...rejected],
      edgesTraversed,
      nodesTraversed: mstEdgeIds.length + 1,
    })
  );

  return steps;
};

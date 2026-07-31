import type { LayoutEdge, LayoutNode, TreeLayout, TreeNode } from './types';

const NODE_GAP_X = 70;
const LEVEL_GAP_Y = 90;
const PADDING = 40;

interface Positioned {
  id: string;
  value: number;
  depth: number;
  x: number;
  y: number;
  left: Positioned | null;
  right: Positioned | null;
}

const assignInorderX = (
  node: TreeNode | null,
  depth: number,
  counter: { x: number }
): Positioned | null => {
  if (!node) return null;
  const left = assignInorderX(node.left, depth + 1, counter);
  const x = counter.x;
  counter.x += 1;
  const right = assignInorderX(node.right, depth + 1, counter);
  return {
    id: node.id,
    value: node.value,
    depth,
    x,
    y: depth,
    left,
    right,
  };
};

const flatten = (
  node: Positioned | null,
  nodes: LayoutNode[],
  edges: LayoutEdge[],
  minX: { v: number },
  maxX: { v: number },
  maxDepth: { v: number }
) => {
  if (!node) return;
  const px = node.x * NODE_GAP_X;
  const py = node.y * LEVEL_GAP_Y;
  minX.v = Math.min(minX.v, px);
  maxX.v = Math.max(maxX.v, px);
  maxDepth.v = Math.max(maxDepth.v, node.depth);

  nodes.push({
    id: node.id,
    value: node.value,
    x: px,
    y: py,
    depth: node.depth,
  });

  if (node.left) {
    edges.push({
      id: `${node.id}-${node.left.id}`,
      fromId: node.id,
      toId: node.left.id,
      x1: px,
      y1: py,
      x2: node.left.x * NODE_GAP_X,
      y2: node.left.y * LEVEL_GAP_Y,
    });
    flatten(node.left, nodes, edges, minX, maxX, maxDepth);
  }
  if (node.right) {
    edges.push({
      id: `${node.id}-${node.right.id}`,
      fromId: node.id,
      toId: node.right.id,
      x1: px,
      y1: py,
      x2: node.right.x * NODE_GAP_X,
      y2: node.right.y * LEVEL_GAP_Y,
    });
    flatten(node.right, nodes, edges, minX, maxX, maxDepth);
  }
};

export const computeTreeLayout = (root: TreeNode | null): TreeLayout => {
  if (!root) {
    return { nodes: [], edges: [], width: 200, height: 160 };
  }

  const positioned = assignInorderX(root, 0, { x: 0 });
  const nodes: LayoutNode[] = [];
  const edges: LayoutEdge[] = [];
  const minX = { v: Infinity };
  const maxX = { v: -Infinity };
  const maxDepth = { v: 0 };
  flatten(positioned, nodes, edges, minX, maxX, maxDepth);

  const offsetX = PADDING - minX.v;
  const offsetY = PADDING;

  const normalizedNodes = nodes.map((n) => ({
    ...n,
    x: n.x + offsetX,
    y: n.y + offsetY,
  }));

  const normalizedEdges = edges.map((e) => ({
    ...e,
    x1: e.x1 + offsetX,
    y1: e.y1 + offsetY,
    x2: e.x2 + offsetX,
    y2: e.y2 + offsetY,
  }));

  return {
    nodes: normalizedNodes,
    edges: normalizedEdges,
    width: Math.max(200, maxX.v - minX.v + PADDING * 2 + 60),
    height: Math.max(160, maxDepth.v * LEVEL_GAP_Y + PADDING * 2 + 60),
  };
};

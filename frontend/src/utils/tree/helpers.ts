import { uid } from '@/utils/linear/helpers';
import type { TreeNode, TreeStep } from './types';

export const createTreeNode = (value: number): TreeNode => ({
  id: uid(),
  value,
  left: null,
  right: null,
});

export const cloneTree = (root: TreeNode | null): TreeNode | null => {
  if (!root) return null;
  return {
    id: root.id,
    value: root.value,
    left: cloneTree(root.left),
    right: cloneTree(root.right),
  };
};

export const countNodes = (root: TreeNode | null): number => {
  if (!root) return 0;
  return 1 + countNodes(root.left) + countNodes(root.right);
};

export const treeHeight = (root: TreeNode | null): number => {
  if (!root) return 0;
  return 1 + Math.max(treeHeight(root.left), treeHeight(root.right));
};

export const findNode = (
  root: TreeNode | null,
  value: number
): TreeNode | null => {
  if (!root) return null;
  if (root.value === value) return root;
  return findNode(root.left, value) || findNode(root.right, value);
};

export const findNodeById = (
  root: TreeNode | null,
  id: string
): TreeNode | null => {
  if (!root) return null;
  if (root.id === id) return root;
  return findNodeById(root.left, id) || findNodeById(root.right, id);
};

export const toLevelOrderArray = (root: TreeNode | null): (number | null)[] => {
  if (!root) return [];
  const result: (number | null)[] = [];
  const queue: (TreeNode | null)[] = [root];
  while (queue.length) {
    const node = queue.shift()!;
    if (!node) {
      result.push(null);
      continue;
    }
    result.push(node.value);
    queue.push(node.left);
    queue.push(node.right);
  }
  while (result.length && result[result.length - 1] === null) result.pop();
  return result;
};

export const buildTreeFromLevelOrder = (
  values: (number | null)[]
): TreeNode | null => {
  if (!values.length || values[0] === null || values[0] === undefined) {
    return null;
  }
  const root = createTreeNode(values[0]);
  const queue: TreeNode[] = [root];
  let i = 1;
  while (queue.length && i < values.length) {
    const node = queue.shift()!;
    if (i < values.length && values[i] !== null && values[i] !== undefined) {
      node.left = createTreeNode(values[i] as number);
      queue.push(node.left);
    }
    i++;
    if (i < values.length && values[i] !== null && values[i] !== undefined) {
      node.right = createTreeNode(values[i] as number);
      queue.push(node.right);
    }
    i++;
  }
  return root;
};

export const createTreeStep = (
  root: TreeNode | null,
  partial: Partial<TreeStep> &
    Pick<
      TreeStep,
      'explanation' | 'operation' | 'timeComplexity' | 'spaceComplexity' | 'visited'
    >
): TreeStep => ({
  root: cloneTree(root),
  highlightIds: partial.highlightIds ?? [],
  pathIds: partial.pathIds ?? [],
  comparingIds: partial.comparingIds ?? [],
  insertingId: partial.insertingId ?? null,
  deletingId: partial.deletingId ?? null,
  comparisons: partial.comparisons ?? 0,
  swaps: partial.swaps ?? 0,
  traversal: partial.traversal ?? '',
  heapArray: partial.heapArray ? [...partial.heapArray] : undefined,
  heapType: partial.heapType,
  heapHighlightIndices: partial.heapHighlightIndices
    ? [...partial.heapHighlightIndices]
    : undefined,
  explanation: partial.explanation,
  operation: partial.operation,
  timeComplexity: partial.timeComplexity,
  spaceComplexity: partial.spaceComplexity,
  visited: partial.visited,
});

export const heapHeightFromSize = (size: number): number => {
  if (size <= 0) return 0;
  return Math.floor(Math.log2(size)) + 1;
};

export const treeFromHeapArray = (arr: number[]): TreeNode | null => {
  if (!arr.length) return null;
  const nodes: (TreeNode | null)[] = arr.map((value) => createTreeNode(value));
  for (let i = 0; i < nodes.length; i++) {
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    if (nodes[i]) {
      nodes[i]!.left = left < nodes.length ? nodes[left] : null;
      nodes[i]!.right = right < nodes.length ? nodes[right] : null;
    }
  }
  return nodes[0];
};

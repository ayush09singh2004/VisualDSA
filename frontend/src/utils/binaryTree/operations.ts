import { randomValues } from '@/utils/linear/helpers';
import type { TreeNode, TreeStep } from '@/utils/tree/types';
import {
  buildTreeFromLevelOrder,
  cloneTree,
  createTreeNode,
  createTreeStep,
  findNode,
} from '@/utils/tree/helpers';

export const insertLevelOrder = (
  root: TreeNode | null,
  value: number
): TreeStep[] => {
  const steps: TreeStep[] = [];
  let tree = cloneTree(root);
  let visited = 0;

  steps.push(
    createTreeStep(tree, {
      explanation: `Preparing to insert node ${value} using level order.`,
      operation: 'Insert Node',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      visited: 0,
    })
  );

  if (!tree) {
    tree = createTreeNode(value);
    steps.push(
      createTreeStep(tree, {
        highlightIds: [tree.id],
        insertingId: tree.id,
        explanation: `Inserted node ${value} as the root.`,
        operation: 'Insert Node',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        visited: 1,
      })
    );
    return steps;
  }

  const queue: TreeNode[] = [tree];
  while (queue.length) {
    const node = queue.shift()!;
    visited++;
    steps.push(
      createTreeStep(tree, {
        highlightIds: [node.id],
        pathIds: [node.id],
        explanation: `Checking node ${node.value} for an empty child slot.`,
        operation: 'Insert Node',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        visited,
      })
    );

    if (!node.left) {
      node.left = createTreeNode(value);
      steps.push(
        createTreeStep(tree, {
          highlightIds: [node.id, node.left.id],
          insertingId: node.left.id,
          pathIds: [node.left.id],
          explanation: `Inserted node ${value} as left child of ${node.value}.`,
          operation: 'Insert Node',
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(n)',
          visited,
        })
      );
      return steps;
    }
    queue.push(node.left);

    if (!node.right) {
      node.right = createTreeNode(value);
      steps.push(
        createTreeStep(tree, {
          highlightIds: [node.id, node.right.id],
          insertingId: node.right.id,
          pathIds: [node.right.id],
          explanation: `Inserted node ${value} as right child of ${node.value}.`,
          operation: 'Insert Node',
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(n)',
          visited,
        })
      );
      return steps;
    }
    queue.push(node.right);
  }

  return steps;
};

const findDeepestRightmost = (
  root: TreeNode
): { parent: TreeNode | null; node: TreeNode } => {
  const queue: { parent: TreeNode | null; node: TreeNode }[] = [
    { parent: null, node: root },
  ];
  let last = queue[0];
  while (queue.length) {
    last = queue.shift()!;
    if (last.node.left) queue.push({ parent: last.node, node: last.node.left });
    if (last.node.right)
      queue.push({ parent: last.node, node: last.node.right });
  }
  return last;
};

export const deleteBinaryTreeNode = (
  root: TreeNode | null,
  value: number
): TreeStep[] => {
  const steps: TreeStep[] = [];
  let tree = cloneTree(root);
  let visited = 0;

  steps.push(
    createTreeStep(tree, {
      explanation: `Preparing to delete node ${value}.`,
      operation: 'Delete Node',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      visited: 0,
    })
  );

  if (!tree) {
    steps.push(
      createTreeStep(tree, {
        explanation: 'Tree is empty. Nothing to delete.',
        operation: 'Delete Node',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        visited: 0,
      })
    );
    return steps;
  }

  const target = findNode(tree, value);
  if (!target) {
    // traverse to show search failure
    const queue: TreeNode[] = [tree];
    while (queue.length) {
      const node = queue.shift()!;
      visited++;
      steps.push(
        createTreeStep(tree, {
          highlightIds: [node.id],
          explanation: `Comparing ${node.value} with target ${value}.`,
          operation: 'Delete Node',
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(n)',
          visited,
        })
      );
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    steps.push(
      createTreeStep(tree, {
        explanation: `Node ${value} not found in the tree.`,
        operation: 'Delete Node',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        visited,
      })
    );
    return steps;
  }

  steps.push(
    createTreeStep(tree, {
      highlightIds: [target.id],
      deletingId: target.id,
      explanation: `Found node ${value} to delete.`,
      operation: 'Delete Node',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      visited: 1,
    })
  );

  if (!tree.left && !tree.right) {
    steps.push(
      createTreeStep(null, {
        explanation: `Deleted the only node ${value}. Tree is now empty.`,
        operation: 'Delete Node',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        visited: 1,
      })
    );
    return steps;
  }

  const deepest = findDeepestRightmost(tree);
  steps.push(
    createTreeStep(tree, {
      highlightIds: [target.id, deepest.node.id],
      explanation: `Deleting deepest node ${deepest.node.value} to replace ${value}.`,
      operation: 'Delete Node',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      visited: 2,
      deletingId: deepest.node.id,
    })
  );

  target.value = deepest.node.value;
  steps.push(
    createTreeStep(tree, {
      highlightIds: [target.id],
      explanation: `Replaced deleted node with deepest value ${deepest.node.value}.`,
      operation: 'Delete Node',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      visited: 2,
    })
  );

  if (!deepest.parent) {
    tree = null;
  } else if (deepest.parent.left?.id === deepest.node.id) {
    deepest.parent.left = null;
  } else {
    deepest.parent.right = null;
  }

  steps.push(
    createTreeStep(tree, {
      explanation: `Deleted deepest node. Tree updated.`,
      operation: 'Delete Node',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      visited: 2,
    })
  );

  return steps;
};

export const searchBinaryTree = (
  root: TreeNode | null,
  value: number
): TreeStep[] => {
  const steps: TreeStep[] = [];
  const tree = cloneTree(root);
  let visited = 0;

  steps.push(
    createTreeStep(tree, {
      explanation: `Searching for node ${value}.`,
      operation: 'Search Node',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      visited: 0,
    })
  );

  if (!tree) {
    steps.push(
      createTreeStep(tree, {
        explanation: 'Tree is empty. Search failed.',
        operation: 'Search Node',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        visited: 0,
      })
    );
    return steps;
  }

  const queue: TreeNode[] = [tree];
  while (queue.length) {
    const node = queue.shift()!;
    visited++;
    steps.push(
      createTreeStep(tree, {
        highlightIds: [node.id],
        pathIds: [node.id],
        comparingIds: [node.id],
        explanation: `Comparing ${node.value} with target ${value}.`,
        operation: 'Search Node',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        visited,
        comparisons: visited,
      })
    );
    if (node.value === value) {
      steps.push(
        createTreeStep(tree, {
          highlightIds: [node.id],
          explanation: `Node found: ${value}.`,
          operation: 'Search Node',
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(n)',
          visited,
          comparisons: visited,
        })
      );
      return steps;
    }
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }

  steps.push(
    createTreeStep(tree, {
      explanation: `Node ${value} was not found.`,
      operation: 'Search Node',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      visited,
      comparisons: visited,
    })
  );

  return steps;
};

export const clearBinaryTree = (root: TreeNode | null): TreeStep[] => {
  const tree = cloneTree(root);
  const steps: TreeStep[] = [];
  steps.push(
    createTreeStep(tree, {
      explanation: tree
        ? 'Clearing the entire binary tree.'
        : 'Tree is already empty.',
      operation: 'Clear Tree',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: 0,
    })
  );
  if (tree) {
    steps.push(
      createTreeStep(null, {
        explanation: 'Tree cleared.',
        operation: 'Clear Tree',
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        visited: 0,
      })
    );
  }
  return steps;
};

export const generateRandomBinaryTree = (size = 7): TreeNode | null => {
  const values = randomValues(size, 1, 99);
  return buildTreeFromLevelOrder(values);
};

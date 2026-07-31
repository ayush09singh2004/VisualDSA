import { randomValues } from '@/utils/linear/helpers';
import type { TreeNode, TreeStep } from '@/utils/tree/types';
import {
  cloneTree,
  createTreeNode,
  createTreeStep,
} from '@/utils/tree/helpers';

export const insertBST = (
  root: TreeNode | null,
  value: number
): TreeStep[] => {
  const steps: TreeStep[] = [];
  let tree = cloneTree(root);
  let comparisons = 0;
  let visited = 0;
  const path: string[] = [];

  steps.push(
    createTreeStep(tree, {
      explanation: `Preparing to insert ${value} into the BST.`,
      operation: 'Insert',
      timeComplexity: 'O(h)',
      spaceComplexity: 'O(1)',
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
        operation: 'Insert',
        timeComplexity: 'O(h)',
        spaceComplexity: 'O(1)',
        visited: 1,
      })
    );
    return steps;
  }

  let current: TreeNode | null = tree;
  let parent: TreeNode | null = null;

  while (current) {
    visited++;
    comparisons++;
    path.push(current.id);
    parent = current;

    steps.push(
      createTreeStep(tree, {
        highlightIds: [current.id],
        comparingIds: [current.id],
        pathIds: [...path],
        comparisons,
        explanation:
          value === current.value
            ? `${value} equals ${current.value}. Duplicate ignored.`
            : value < current.value
              ? `${value} is less than ${current.value}. Moving to left subtree.`
              : `${value} is greater than ${current.value}. Moving to right subtree.`,
        operation: 'Insert',
        timeComplexity: 'O(h)',
        spaceComplexity: 'O(1)',
        visited,
      })
    );

    if (value === current.value) {
      steps.push(
        createTreeStep(tree, {
          highlightIds: [current.id],
          pathIds: [...path],
          comparisons,
          explanation: `Value ${value} already exists in the BST.`,
          operation: 'Insert',
          timeComplexity: 'O(h)',
          spaceComplexity: 'O(1)',
          visited,
        })
      );
      return steps;
    }

    current = value < current.value ? current.left : current.right;
  }

  const newNode = createTreeNode(value);
  if (parent) {
    if (value < parent.value) parent.left = newNode;
    else parent.right = newNode;
  }

  steps.push(
    createTreeStep(tree, {
      highlightIds: [newNode.id, parent!.id],
      insertingId: newNode.id,
      pathIds: [...path, newNode.id],
      comparisons,
      explanation: `Inserted node ${value} under parent ${parent!.value}.`,
      operation: 'Insert',
      timeComplexity: 'O(h)',
      spaceComplexity: 'O(1)',
      visited,
    })
  );

  return steps;
};

export const searchBST = (
  root: TreeNode | null,
  value: number
): TreeStep[] => {
  const steps: TreeStep[] = [];
  const tree = cloneTree(root);
  let comparisons = 0;
  let visited = 0;
  const path: string[] = [];

  steps.push(
    createTreeStep(tree, {
      explanation: `Searching for ${value} in the BST.`,
      operation: 'Search',
      timeComplexity: 'O(h)',
      spaceComplexity: 'O(1)',
      visited: 0,
    })
  );

  let current = tree;
  while (current) {
    visited++;
    comparisons++;
    path.push(current.id);

    steps.push(
      createTreeStep(tree, {
        highlightIds: [current.id],
        comparingIds: [current.id],
        pathIds: [...path],
        comparisons,
        explanation:
          value === current.value
            ? `Node found: ${value}.`
            : value < current.value
              ? `${value} is less than ${current.value}. Moving to left subtree.`
              : `${value} is greater than ${current.value}. Moving to right subtree.`,
        operation: 'Search',
        timeComplexity: 'O(h)',
        spaceComplexity: 'O(1)',
        visited,
      })
    );

    if (value === current.value) return steps;
    current = value < current.value ? current.left : current.right;
  }

  steps.push(
    createTreeStep(tree, {
      pathIds: [...path],
      comparisons,
      explanation: `Node ${value} was not found.`,
      operation: 'Search',
      timeComplexity: 'O(h)',
      spaceComplexity: 'O(1)',
      visited,
    })
  );

  return steps;
};

const minNode = (node: TreeNode): TreeNode => {
  let current = node;
  while (current.left) current = current.left;
  return current;
};

export const deleteBST = (
  root: TreeNode | null,
  value: number
): TreeStep[] => {
  const steps: TreeStep[] = [];
  let tree = cloneTree(root);
  let comparisons = 0;
  let visited = 0;
  const path: string[] = [];

  steps.push(
    createTreeStep(tree, {
      explanation: `Preparing to delete ${value} from the BST.`,
      operation: 'Delete',
      timeComplexity: 'O(h)',
      spaceComplexity: 'O(h)',
      visited: 0,
    })
  );

  const deleteRec = (node: TreeNode | null, val: number): TreeNode | null => {
    if (!node) {
      steps.push(
        createTreeStep(tree, {
          pathIds: [...path],
          comparisons,
          explanation: `Node ${val} was not found.`,
          operation: 'Delete',
          timeComplexity: 'O(h)',
          spaceComplexity: 'O(h)',
          visited,
        })
      );
      return null;
    }

    visited++;
    comparisons++;
    path.push(node.id);

    steps.push(
      createTreeStep(tree, {
        highlightIds: [node.id],
        comparingIds: [node.id],
        pathIds: [...path],
        comparisons,
        explanation:
          val < node.value
            ? `${val} is less than ${node.value}. Moving to left subtree.`
            : val > node.value
              ? `${val} is greater than ${node.value}. Moving to right subtree.`
              : `Node found: ${val}. Preparing deletion.`,
        operation: 'Delete',
        timeComplexity: 'O(h)',
        spaceComplexity: 'O(h)',
        visited,
      })
    );

    if (val < node.value) {
      node.left = deleteRec(node.left, val);
      return node;
    }
    if (val > node.value) {
      node.right = deleteRec(node.right, val);
      return node;
    }

    // found
    steps.push(
      createTreeStep(tree, {
        highlightIds: [node.id],
        deletingId: node.id,
        pathIds: [...path],
        comparisons,
        explanation: `Deleting node ${val}.`,
        operation: 'Delete',
        timeComplexity: 'O(h)',
        spaceComplexity: 'O(h)',
        visited,
      })
    );

    if (!node.left) return node.right;
    if (!node.right) return node.left;

    const successor = minNode(node.right);
    steps.push(
      createTreeStep(tree, {
        highlightIds: [node.id, successor.id],
        pathIds: [...path, successor.id],
        comparisons,
        explanation: `Replacing node with inorder successor ${successor.value}.`,
        operation: 'Delete',
        timeComplexity: 'O(h)',
        spaceComplexity: 'O(h)',
        visited,
      })
    );

    node.value = successor.value;
    node.right = deleteRec(node.right, successor.value);
    return node;
  };

  tree = deleteRec(tree, value);

  steps.push(
    createTreeStep(tree, {
      comparisons,
      explanation: `Delete operation finished for value ${value}.`,
      operation: 'Delete',
      timeComplexity: 'O(h)',
      spaceComplexity: 'O(h)',
      visited,
    })
  );

  return steps;
};

export const clearBST = (root: TreeNode | null): TreeStep[] => {
  const tree = cloneTree(root);
  const steps: TreeStep[] = [
    createTreeStep(tree, {
      explanation: tree ? 'Clearing the BST.' : 'BST is already empty.',
      operation: 'Clear',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: 0,
    }),
  ];
  if (tree) {
    steps.push(
      createTreeStep(null, {
        explanation: 'BST cleared.',
        operation: 'Clear',
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        visited: 0,
      })
    );
  }
  return steps;
};

export const generateRandomBST = (size = 7): TreeNode | null => {
  const values = randomValues(size, 1, 99);
  let root: TreeNode | null = null;
  for (const v of values) {
    const steps = insertBST(root, v);
    root = steps[steps.length - 1]?.root ?? root;
  }
  return root;
};

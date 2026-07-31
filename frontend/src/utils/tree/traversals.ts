import type { TraversalType, TreeNode, TreeStep } from './types';
import { createTreeStep } from './helpers';

export const generateTraversalSteps = (
  root: TreeNode | null,
  type: TraversalType
): TreeStep[] => {
  const steps: TreeStep[] = [];
  let visited = 0;
  const orderLabel =
    type === 'preorder'
      ? 'Preorder'
      : type === 'inorder'
        ? 'Inorder'
        : type === 'postorder'
          ? 'Postorder'
          : 'Level Order';

  steps.push(
    createTreeStep(root, {
      explanation: `Starting ${orderLabel} traversal.`,
      operation: `${orderLabel} Traversal`,
      timeComplexity: 'O(n)',
      spaceComplexity: type === 'levelorder' ? 'O(n)' : 'O(h)',
      visited: 0,
      traversal: orderLabel,
    })
  );

  if (!root) {
    steps.push(
      createTreeStep(root, {
        explanation: 'Tree is empty. Nothing to traverse.',
        operation: `${orderLabel} Traversal`,
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        visited: 0,
        traversal: orderLabel,
      })
    );
    return steps;
  }

  const visit = (node: TreeNode, note: string) => {
    visited++;
    steps.push(
      createTreeStep(root, {
        highlightIds: [node.id],
        pathIds: [node.id],
        explanation: note,
        operation: `${orderLabel} Traversal`,
        timeComplexity: 'O(n)',
        spaceComplexity: type === 'levelorder' ? 'O(n)' : 'O(h)',
        visited,
        traversal: orderLabel,
      })
    );
  };

  const preorder = (node: TreeNode | null) => {
    if (!node) return;
    visit(node, `Visiting node ${node.value} (root of subtree).`);
    if (node.left) {
      steps.push(
        createTreeStep(root, {
          highlightIds: [node.id, node.left.id],
          pathIds: [node.left.id],
          explanation: `Traversing left subtree of node ${node.value}.`,
          operation: `${orderLabel} Traversal`,
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(h)',
          visited,
          traversal: orderLabel,
        })
      );
    }
    preorder(node.left);
    if (node.right) {
      steps.push(
        createTreeStep(root, {
          highlightIds: [node.id, node.right.id],
          pathIds: [node.right.id],
          explanation: `Traversing right subtree of node ${node.value}.`,
          operation: `${orderLabel} Traversal`,
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(h)',
          visited,
          traversal: orderLabel,
        })
      );
    }
    preorder(node.right);
  };

  const inorder = (node: TreeNode | null) => {
    if (!node) return;
    if (node.left) {
      steps.push(
        createTreeStep(root, {
          highlightIds: [node.id],
          pathIds: [node.left.id],
          explanation: `Visiting left child of node ${node.value}.`,
          operation: `${orderLabel} Traversal`,
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(h)',
          visited,
          traversal: orderLabel,
        })
      );
    }
    inorder(node.left);
    visit(node, `Visiting node ${node.value} (inorder).`);
    if (node.right) {
      steps.push(
        createTreeStep(root, {
          highlightIds: [node.id],
          pathIds: [node.right.id],
          explanation: `Traversing right subtree of node ${node.value}.`,
          operation: `${orderLabel} Traversal`,
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(h)',
          visited,
          traversal: orderLabel,
        })
      );
    }
    inorder(node.right);
  };

  const postorder = (node: TreeNode | null) => {
    if (!node) return;
    if (node.left) {
      steps.push(
        createTreeStep(root, {
          highlightIds: [node.id],
          pathIds: [node.left.id],
          explanation: `Visiting left child of node ${node.value}.`,
          operation: `${orderLabel} Traversal`,
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(h)',
          visited,
          traversal: orderLabel,
        })
      );
    }
    postorder(node.left);
    if (node.right) {
      steps.push(
        createTreeStep(root, {
          highlightIds: [node.id],
          pathIds: [node.right.id],
          explanation: `Traversing right subtree of node ${node.value}.`,
          operation: `${orderLabel} Traversal`,
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(h)',
          visited,
          traversal: orderLabel,
        })
      );
    }
    postorder(node.right);
    visit(node, `Visiting node ${node.value} (postorder).`);
  };

  const levelOrder = () => {
    const queue: TreeNode[] = [root];
    while (queue.length) {
      const node = queue.shift()!;
      visit(node, `Visiting node ${node.value} (level order).`);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  };

  if (type === 'preorder') preorder(root);
  else if (type === 'inorder') inorder(root);
  else if (type === 'postorder') postorder(root);
  else levelOrder();

  steps.push(
    createTreeStep(root, {
      explanation: `${orderLabel} traversal complete. Visited ${visited} node(s).`,
      operation: `${orderLabel} Traversal`,
      timeComplexity: 'O(n)',
      spaceComplexity: type === 'levelorder' ? 'O(n)' : 'O(h)',
      visited,
      traversal: orderLabel,
    })
  );

  return steps;
};

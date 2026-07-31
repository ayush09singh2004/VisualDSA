import { randomValues } from '@/utils/linear/helpers';
import type { TreeStep } from '@/utils/tree/types';
import {
  createTreeStep,
  heapHeightFromSize,
  treeFromHeapArray,
} from '@/utils/tree/helpers';

export type HeapType = 'min' | 'max';

const parent = (i: number) => Math.floor((i - 1) / 2);
const left = (i: number) => 2 * i + 1;
const right = (i: number) => 2 * i + 2;

const shouldSwap = (a: number, b: number, type: HeapType) =>
  type === 'min' ? a > b : a < b;

const snapshot = (
  arr: number[],
  type: HeapType,
  partial: Parameters<typeof createTreeStep>[1] & {
    heapHighlightIndices?: number[];
  }
): TreeStep => {
  const root = treeFromHeapArray(arr);
  return createTreeStep(root, {
    ...partial,
    heapArray: [...arr],
    heapType: type,
    heapHighlightIndices: partial.heapHighlightIndices,
  });
};

export const insertHeap = (
  arr: number[],
  value: number,
  type: HeapType
): TreeStep[] => {
  const heap = [...arr];
  const steps: TreeStep[] = [];
  let comparisons = 0;
  let swaps = 0;

  steps.push(
    snapshot(heap, type, {
      explanation: `Preparing to insert value ${value} into ${type} heap.`,
      operation: 'Insert',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      visited: 0,
    })
  );

  heap.push(value);
  let i = heap.length - 1;
  const root = treeFromHeapArray(heap);
  const ids = collectIds(root);

  steps.push(
    snapshot(heap, type, {
      highlightIds: ids[i] ? [ids[i]] : [],
      insertingId: ids[i] ?? null,
      heapHighlightIndices: [i],
      explanation: `Inserted value ${value} at the end of the heap array.`,
      operation: 'Insert',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      visited: 1,
      comparisons,
      swaps,
    })
  );

  while (i > 0) {
    const p = parent(i);
    comparisons++;
    const currentRoot = treeFromHeapArray(heap);
    const currentIds = collectIds(currentRoot);

    steps.push(
      snapshot(heap, type, {
        highlightIds: [currentIds[i], currentIds[p]].filter(Boolean),
        comparingIds: [currentIds[i], currentIds[p]].filter(Boolean),
        heapHighlightIndices: [i, p],
        comparisons,
        swaps,
        explanation: `Comparing parent ${heap[p]} with child ${heap[i]}.`,
        operation: 'Insert',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        visited: comparisons,
      })
    );

    if (shouldSwap(heap[p], heap[i], type)) {
      swaps++;
      steps.push(
        snapshot(heap, type, {
          highlightIds: [currentIds[i], currentIds[p]].filter(Boolean),
          heapHighlightIndices: [i, p],
          comparisons,
          swaps,
          explanation: `Swapping because heap property is violated.`,
          operation: 'Insert',
          timeComplexity: 'O(log n)',
          spaceComplexity: 'O(1)',
          visited: comparisons,
        })
      );
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
      steps.push(
        snapshot(heap, type, {
          heapHighlightIndices: [i],
          comparisons,
          swaps,
          explanation: `Swap complete. Continuing bubble-up.`,
          operation: 'Insert',
          timeComplexity: 'O(log n)',
          spaceComplexity: 'O(1)',
          visited: comparisons,
        })
      );
    } else {
      steps.push(
        snapshot(heap, type, {
          heapHighlightIndices: [i, p],
          comparisons,
          swaps,
          explanation: `Heap property satisfied. Insert complete.`,
          operation: 'Insert',
          timeComplexity: 'O(log n)',
          spaceComplexity: 'O(1)',
          visited: comparisons,
        })
      );
      break;
    }
  }

  steps.push(
    snapshot(heap, type, {
      comparisons,
      swaps,
      explanation: `Inserted ${value}. Heapify (bubble-up) completed.`,
      operation: 'Insert',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      visited: comparisons,
    })
  );

  return steps;
};

const collectIds = (
  root: ReturnType<typeof treeFromHeapArray>
): string[] => {
  if (!root) return [];
  const ids: string[] = [];
  const queue = [root];
  while (queue.length) {
    const node = queue.shift()!;
    ids.push(node.id);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return ids;
};

const heapifyDown = (
  heap: number[],
  type: HeapType,
  start: number,
  steps: TreeStep[],
  counters: { comparisons: number; swaps: number }
) => {
  let i = start;
  const n = heap.length;

  while (true) {
    const l = left(i);
    const r = right(i);
    let target = i;

    if (l < n) {
      counters.comparisons++;
      const ids = collectIds(treeFromHeapArray(heap));
      steps.push(
        snapshot(heap, type, {
          highlightIds: [ids[i], ids[l]].filter(Boolean),
          comparingIds: [ids[i], ids[l]].filter(Boolean),
          heapHighlightIndices: [i, l],
          comparisons: counters.comparisons,
          swaps: counters.swaps,
          explanation: `Comparing parent ${heap[i]} with left child ${heap[l]}.`,
          operation: 'Heapify',
          timeComplexity: 'O(log n)',
          spaceComplexity: 'O(1)',
          visited: counters.comparisons,
        })
      );
      if (shouldSwap(heap[target], heap[l], type)) target = l;
    }

    if (r < n) {
      counters.comparisons++;
      const ids = collectIds(treeFromHeapArray(heap));
      steps.push(
        snapshot(heap, type, {
          highlightIds: [ids[target], ids[r]].filter(Boolean),
          comparingIds: [ids[target], ids[r]].filter(Boolean),
          heapHighlightIndices: [target, r],
          comparisons: counters.comparisons,
          swaps: counters.swaps,
          explanation: `Comparing ${heap[target]} with right child ${heap[r]}.`,
          operation: 'Heapify',
          timeComplexity: 'O(log n)',
          spaceComplexity: 'O(1)',
          visited: counters.comparisons,
        })
      );
      if (shouldSwap(heap[target], heap[r], type)) target = r;
    }

    if (target === i) break;

    counters.swaps++;
    const ids = collectIds(treeFromHeapArray(heap));
    steps.push(
      snapshot(heap, type, {
        highlightIds: [ids[i], ids[target]].filter(Boolean),
        heapHighlightIndices: [i, target],
        comparisons: counters.comparisons,
        swaps: counters.swaps,
        explanation: `Swapping because heap property is violated.`,
        operation: 'Heapify',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        visited: counters.comparisons,
      })
    );
    [heap[i], heap[target]] = [heap[target], heap[i]];
    i = target;
  }
};

export const extractRoot = (
  arr: number[],
  type: HeapType
): TreeStep[] => {
  const heap = [...arr];
  const steps: TreeStep[] = [];
  const counters = { comparisons: 0, swaps: 0 };
  const label = type === 'min' ? 'Extract Min' : 'Extract Max';

  steps.push(
    snapshot(heap, type, {
      explanation: `Preparing to ${label.toLowerCase()}.`,
      operation: label,
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      visited: 0,
    })
  );

  if (!heap.length) {
    steps.push(
      snapshot(heap, type, {
        explanation: 'Heap is empty. Nothing to extract.',
        operation: label,
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        visited: 0,
      })
    );
    return steps;
  }

  const rootVal = heap[0];
  const ids = collectIds(treeFromHeapArray(heap));
  steps.push(
    snapshot(heap, type, {
      highlightIds: ids[0] ? [ids[0]] : [],
      deletingId: ids[0] ?? null,
      explanation: `Deleting root ${rootVal}.`,
      operation: 'Delete Root',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      visited: 1,
    })
  );

  const last = heap.pop()!;
  if (heap.length === 0) {
    steps.push(
      snapshot(heap, type, {
        explanation: `Extracted ${rootVal}. Heap is now empty.`,
        operation: label,
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        visited: 1,
      })
    );
    return steps;
  }

  heap[0] = last;
  steps.push(
    snapshot(heap, type, {
      explanation: `Moved last element ${last} to root. Starting heapify.`,
      operation: 'Heapify',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      visited: 1,
    })
  );

  heapifyDown(heap, type, 0, steps, counters);

  steps.push(
    snapshot(heap, type, {
      comparisons: counters.comparisons,
      swaps: counters.swaps,
      explanation: `Extracted ${rootVal}. Heapify completed.`,
      operation: label,
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      visited: counters.comparisons,
    })
  );

  return steps;
};

export const heapifyHeap = (arr: number[], type: HeapType): TreeStep[] => {
  const heap = [...arr];
  const steps: TreeStep[] = [];
  const counters = { comparisons: 0, swaps: 0 };

  steps.push(
    snapshot(heap, type, {
      explanation: `Starting heapify on the entire ${type} heap.`,
      operation: 'Heapify',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      visited: 0,
    })
  );

  for (let i = Math.floor(heap.length / 2) - 1; i >= 0; i--) {
    steps.push(
      snapshot(heap, type, {
        explanation: `Heapify started from node index ${i} (value ${heap[i]}).`,
        operation: 'Heapify',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        visited: counters.comparisons,
        comparisons: counters.comparisons,
        swaps: counters.swaps,
      })
    );
    heapifyDown(heap, type, i, steps, counters);
  }

  steps.push(
    snapshot(heap, type, {
      comparisons: counters.comparisons,
      swaps: counters.swaps,
      explanation: 'Heapify completed.',
      operation: 'Heapify',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      visited: counters.comparisons,
    })
  );

  return steps;
};

export const buildHeap = (values: number[], type: HeapType): TreeStep[] => {
  const steps: TreeStep[] = [];
  steps.push(
    snapshot([...values], type, {
      explanation: `Building ${type} heap from array [${values.join(', ')}].`,
      operation: 'Build Heap',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      visited: 0,
    })
  );
  return [...steps, ...heapifyHeap(values, type)];
};

export const clearHeap = (arr: number[], type: HeapType): TreeStep[] => {
  const steps: TreeStep[] = [
    snapshot(arr, type, {
      explanation: arr.length
        ? `Clearing ${type} heap of size ${arr.length}.`
        : 'Heap is already empty.',
      operation: 'Clear Heap',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: 0,
    }),
  ];
  if (arr.length) {
    steps.push(
      snapshot([], type, {
        explanation: 'Heap cleared.',
        operation: 'Clear Heap',
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        visited: 0,
      })
    );
  }
  return steps;
};

export const generateRandomHeap = (
  size = 7,
  type: HeapType
): { array: number[]; steps: TreeStep[] } => {
  const values = randomValues(size, 1, 99);
  const steps = buildHeap(values, type);
  const array = steps[steps.length - 1]?.heapArray ?? values;
  return { array, steps };
};

export const getHeapStats = (arr: number[]) => ({
  size: arr.length,
  height: heapHeightFromSize(arr.length),
});

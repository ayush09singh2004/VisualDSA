import type { SortStep } from '../types';
import { createStep } from '../arrayHelpers';

export const heapSort = (input: number[]): SortStep[] => {
  const arr = [...input];
  const steps: SortStep[] = [];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  const sorted: number[] = [];

  steps.push(
    createStep(arr, {
      explanation: 'Starting Heap Sort. Building a max-heap, then extracting maxima.',
      comparisons,
      swaps,
    })
  );

  const heapify = (size: number, root: number) => {
    steps.push(
      createStep(arr, {
        comparing: [root],
        sorted: [...sorted],
        explanation: `Heapify started from node ${root} (value ${arr[root]}).`,
        comparisons,
        swaps,
      })
    );

    let largest = root;
    const left = 2 * root + 1;
    const right = 2 * root + 2;

    if (left < size) {
      comparisons++;
      steps.push(
        createStep(arr, {
          comparing: [largest, left],
          sorted: [...sorted],
          explanation: `Comparing parent ${arr[largest]} with left child ${arr[left]}.`,
          comparisons,
          swaps,
        })
      );
      if (arr[left] > arr[largest]) {
        largest = left;
      }
    }

    if (right < size) {
      comparisons++;
      steps.push(
        createStep(arr, {
          comparing: [largest, right],
          sorted: [...sorted],
          explanation: `Comparing ${arr[largest]} with right child ${arr[right]}.`,
          comparisons,
          swaps,
        })
      );
      if (arr[right] > arr[largest]) {
        largest = right;
      }
    }

    if (largest !== root) {
      swaps++;
      steps.push(
        createStep(arr, {
          swapping: [root, largest],
          sorted: [...sorted],
          explanation: `Swapping ${arr[root]} with ${arr[largest]} to restore heap property.`,
          comparisons,
          swaps,
        })
      );
      [arr[root], arr[largest]] = [arr[largest], arr[root]];
      steps.push(
        createStep(arr, {
          swapping: [root, largest],
          sorted: [...sorted],
          explanation: `Heap property restored at node ${root}. Continuing heapify.`,
          comparisons,
          swaps,
        })
      );
      heapify(size, largest);
    }
  };

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    steps.push(
      createStep(arr, {
        comparing: [i],
        explanation: `Building max-heap. Heapifying subtree rooted at index ${i}.`,
        comparisons,
        swaps,
      })
    );
    heapify(n, i);
  }

  steps.push(
    createStep(arr, {
      explanation: 'Max-heap built successfully. Extracting elements to sort.',
      comparisons,
      swaps,
    })
  );

  for (let i = n - 1; i > 0; i--) {
    swaps++;
    steps.push(
      createStep(arr, {
        swapping: [0, i],
        sorted: [...sorted],
        explanation: `Moving max element ${arr[0]} to sorted position ${i}.`,
        comparisons,
        swaps,
      })
    );
    [arr[0], arr[i]] = [arr[i], arr[0]];
    sorted.unshift(i);

    steps.push(
      createStep(arr, {
        sorted: [...sorted],
        explanation: `${arr[i]} placed at the end. Heapify the reduced heap.`,
        comparisons,
        swaps,
      })
    );

    heapify(i, 0);
  }

  sorted.unshift(0);
  steps.push(
    createStep(arr, {
      sorted: Array.from({ length: n }, (_, idx) => idx),
      explanation: 'Heap Sort complete. Array is fully sorted.',
      comparisons,
      swaps,
    })
  );

  return steps;
};

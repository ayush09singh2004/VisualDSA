import type { SortStep } from '../types';
import { createStep } from '../arrayHelpers';

export const bubbleSort = (input: number[]): SortStep[] => {
  const arr = [...input];
  const steps: SortStep[] = [];
  const n = arr.length;
  const sorted: number[] = [];
  let comparisons = 0;
  let swaps = 0;

  steps.push(
    createStep(arr, {
      explanation: 'Starting Bubble Sort. Adjacent elements will be compared and swapped if out of order.',
      comparisons,
      swaps,
    })
  );

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;

    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;
      steps.push(
        createStep(arr, {
          comparing: [j, j + 1],
          sorted: [...sorted],
          explanation: `Comparing ${arr[j]} and ${arr[j + 1]}.`,
          comparisons,
          swaps,
        })
      );

      if (arr[j] > arr[j + 1]) {
        swaps++;
        steps.push(
          createStep(arr, {
            swapping: [j, j + 1],
            sorted: [...sorted],
            explanation: `Swapping because ${arr[j]} is greater than ${arr[j + 1]}.`,
            comparisons,
            swaps,
          })
        );
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
        steps.push(
          createStep(arr, {
            swapping: [j, j + 1],
            sorted: [...sorted],
            explanation: `Swapped ${arr[j + 1]} and ${arr[j]}.`,
            comparisons,
            swaps,
          })
        );
      }
    }

    sorted.unshift(n - 1 - i);
    steps.push(
      createStep(arr, {
        sorted: [...sorted],
        explanation: `${arr[n - 1 - i]} is now in its final sorted position.`,
        comparisons,
        swaps,
      })
    );

    if (!swapped) {
      for (let k = 0; k < n - i - 1; k++) {
        if (!sorted.includes(k)) sorted.push(k);
      }
      steps.push(
        createStep(arr, {
          sorted: Array.from({ length: n }, (_, idx) => idx),
          explanation: 'No swaps in this pass. Array is already sorted. Early exit.',
          comparisons,
          swaps,
        })
      );
      break;
    }
  }

  if (sorted.length < n) {
    steps.push(
      createStep(arr, {
        sorted: Array.from({ length: n }, (_, idx) => idx),
        explanation: 'Bubble Sort complete. Array is fully sorted.',
        comparisons,
        swaps,
      })
    );
  }

  return steps;
};

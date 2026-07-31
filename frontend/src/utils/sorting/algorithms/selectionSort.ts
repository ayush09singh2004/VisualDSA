import type { SortStep } from '../types';
import { createStep } from '../arrayHelpers';

export const selectionSort = (input: number[]): SortStep[] => {
  const arr = [...input];
  const steps: SortStep[] = [];
  const n = arr.length;
  const sorted: number[] = [];
  let comparisons = 0;
  let swaps = 0;

  steps.push(
    createStep(arr, {
      explanation: 'Starting Selection Sort. Finding the minimum in the unsorted portion each pass.',
      comparisons,
      swaps,
    })
  );

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;

    steps.push(
      createStep(arr, {
        comparing: [i],
        sorted: [...sorted],
        explanation: `Starting new pass from index ${i}. Current minimum candidate is ${arr[i]}.`,
        comparisons,
        swaps,
      })
    );

    for (let j = i + 1; j < n; j++) {
      comparisons++;
      steps.push(
        createStep(arr, {
          comparing: [minIdx, j],
          sorted: [...sorted],
          explanation: `Comparing current minimum ${arr[minIdx]} with ${arr[j]}.`,
          comparisons,
          swaps,
        })
      );

      if (arr[j] < arr[minIdx]) {
        minIdx = j;
        steps.push(
          createStep(arr, {
            comparing: [minIdx],
            sorted: [...sorted],
            explanation: `New minimum found: ${arr[minIdx]} at index ${minIdx}.`,
            comparisons,
            swaps,
          })
        );
      }
    }

    if (minIdx !== i) {
      swaps++;
      steps.push(
        createStep(arr, {
          swapping: [i, minIdx],
          sorted: [...sorted],
          explanation: `Swapping ${arr[i]} with minimum ${arr[minIdx]}.`,
          comparisons,
          swaps,
        })
      );
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      steps.push(
        createStep(arr, {
          swapping: [i, minIdx],
          sorted: [...sorted],
          explanation: `Placed ${arr[i]} at sorted position ${i}.`,
          comparisons,
          swaps,
        })
      );
    } else {
      steps.push(
        createStep(arr, {
          sorted: [...sorted, i],
          explanation: `${arr[i]} is already in the correct position.`,
          comparisons,
          swaps,
        })
      );
    }

    sorted.push(i);
    steps.push(
      createStep(arr, {
        sorted: [...sorted],
        explanation: `${arr[i]} is locked in sorted position.`,
        comparisons,
        swaps,
      })
    );
  }

  sorted.push(n - 1);
  steps.push(
    createStep(arr, {
      sorted: Array.from({ length: n }, (_, idx) => idx),
      explanation: 'Selection Sort complete. Array is fully sorted.',
      comparisons,
      swaps,
    })
  );

  return steps;
};

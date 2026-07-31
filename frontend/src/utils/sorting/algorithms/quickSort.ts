import type { SortStep } from '../types';
import { createStep } from '../arrayHelpers';

export const quickSort = (input: number[]): SortStep[] => {
  const arr = [...input];
  const steps: SortStep[] = [];
  const sortedSet = new Set<number>();
  let comparisons = 0;
  let swaps = 0;

  steps.push(
    createStep(arr, {
      explanation: 'Starting Quick Sort. Selecting pivots and partitioning around them.',
      comparisons,
      swaps,
    })
  );

  const partition = (low: number, high: number): number => {
    const pivotValue = arr[high];
    steps.push(
      createStep(arr, {
        pivot: [high],
        sorted: [...sortedSet],
        explanation: `Pivot selected as ${pivotValue} at index ${high}.`,
        comparisons,
        swaps,
      })
    );

    let i = low - 1;

    for (let j = low; j < high; j++) {
      comparisons++;
      steps.push(
        createStep(arr, {
          comparing: [j, high],
          pivot: [high],
          sorted: [...sortedSet],
          explanation: `Comparing ${arr[j]} with pivot ${pivotValue}.`,
          comparisons,
          swaps,
        })
      );

      if (arr[j] < pivotValue) {
        i++;
        if (i !== j) {
          swaps++;
          steps.push(
            createStep(arr, {
              swapping: [i, j],
              pivot: [high],
              sorted: [...sortedSet],
              explanation: `Swapping ${arr[i]} and ${arr[j]} because ${arr[j]} is less than pivot ${pivotValue}.`,
              comparisons,
              swaps,
            })
          );
          [arr[i], arr[j]] = [arr[j], arr[i]];
          steps.push(
            createStep(arr, {
              swapping: [i, j],
              pivot: [high],
              sorted: [...sortedSet],
              explanation: `Moved ${arr[i]} to the left partition.`,
              comparisons,
              swaps,
            })
          );
        }
      }
    }

    swaps++;
    steps.push(
      createStep(arr, {
        swapping: [i + 1, high],
        pivot: [high],
        sorted: [...sortedSet],
        explanation: `Placing pivot ${pivotValue} into its correct position at index ${i + 1}.`,
        comparisons,
        swaps,
      })
    );
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    sortedSet.add(i + 1);

    steps.push(
      createStep(arr, {
        pivot: [i + 1],
        sorted: [...sortedSet],
        explanation: `Pivot ${arr[i + 1]} is now in its final sorted position.`,
        comparisons,
        swaps,
      })
    );

    return i + 1;
  };

  const sort = (low: number, high: number) => {
    if (low < high) {
      const pi = partition(low, high);
      sort(low, pi - 1);
      sort(pi + 1, high);
    } else if (low === high) {
      sortedSet.add(low);
      steps.push(
        createStep(arr, {
          sorted: [...sortedSet],
          explanation: `Single element ${arr[low]} at index ${low} is sorted.`,
          comparisons,
          swaps,
        })
      );
    }
  };

  if (arr.length > 0) {
    sort(0, arr.length - 1);
  }

  steps.push(
    createStep(arr, {
      sorted: Array.from({ length: arr.length }, (_, idx) => idx),
      explanation: 'Quick Sort complete. Array is fully sorted.',
      comparisons,
      swaps,
    })
  );

  return steps;
};

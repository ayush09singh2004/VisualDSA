import type { SortStep } from '../types';
import { createStep } from '../arrayHelpers';

export const insertionSort = (input: number[]): SortStep[] => {
  const arr = [...input];
  const steps: SortStep[] = [];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;

  steps.push(
    createStep(arr, {
      sorted: [0],
      explanation: 'Starting Insertion Sort. First element is considered sorted.',
      comparisons,
      swaps,
    })
  );

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;

    steps.push(
      createStep(arr, {
        comparing: [i],
        sorted: Array.from({ length: i }, (_, idx) => idx),
        explanation: `Picking ${key} to insert into the sorted portion.`,
        comparisons,
        swaps,
      })
    );

    while (j >= 0) {
      comparisons++;
      steps.push(
        createStep(arr, {
          comparing: [j, j + 1],
          sorted: Array.from({ length: i }, (_, idx) => idx).filter((idx) => idx !== j + 1),
          explanation: `Comparing ${arr[j]} with key ${key}.`,
          comparisons,
          swaps,
        })
      );

      if (arr[j] > key) {
        swaps++;
        steps.push(
          createStep(arr, {
            swapping: [j, j + 1],
            explanation: `Shifting ${arr[j]} one position right because it is greater than ${key}.`,
            comparisons,
            swaps,
          })
        );
        arr[j + 1] = arr[j];
        steps.push(
          createStep(arr, {
            swapping: [j, j + 1],
            explanation: `Shifted ${arr[j + 1]} to index ${j + 1}.`,
            comparisons,
            swaps,
          })
        );
        j--;
      } else {
        steps.push(
          createStep(arr, {
            comparing: [j, j + 1],
            explanation: `${arr[j]} is not greater than ${key}. Correct position found.`,
            comparisons,
            swaps,
          })
        );
        break;
      }
    }

    arr[j + 1] = key;
    steps.push(
      createStep(arr, {
        sorted: Array.from({ length: i + 1 }, (_, idx) => idx),
        explanation: `Inserted ${key} at index ${j + 1}.`,
        comparisons,
        swaps,
      })
    );
  }

  steps.push(
    createStep(arr, {
      sorted: Array.from({ length: n }, (_, idx) => idx),
      explanation: 'Insertion Sort complete. Array is fully sorted.',
      comparisons,
      swaps,
    })
  );

  return steps;
};

import type { SortStep } from '../types';
import { createStep } from '../arrayHelpers';

export const mergeSort = (input: number[]): SortStep[] => {
  const arr = [...input];
  const steps: SortStep[] = [];
  let comparisons = 0;
  let swaps = 0;

  steps.push(
    createStep(arr, {
      explanation: 'Starting Merge Sort. Dividing the array into halves recursively.',
      comparisons,
      swaps,
    })
  );

  const merge = (left: number, mid: number, right: number) => {
    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);

    steps.push(
      createStep(arr, {
        comparing: Array.from({ length: right - left + 1 }, (_, i) => left + i),
        explanation: `Merging two sorted arrays from index ${left} to ${mid} and ${mid + 1} to ${right}.`,
        comparisons,
        swaps,
      })
    );

    let i = 0;
    let j = 0;
    let k = left;

    while (i < leftArr.length && j < rightArr.length) {
      comparisons++;
      steps.push(
        createStep(arr, {
          comparing: [left + i > mid ? mid : left + i, mid + 1 + j > right ? right : mid + 1 + j].filter(
            (idx, pos, self) => self.indexOf(idx) === pos
          ),
          explanation: `Comparing ${leftArr[i]} and ${rightArr[j]} while merging.`,
          comparisons,
          swaps,
        })
      );

      if (leftArr[i] <= rightArr[j]) {
        arr[k] = leftArr[i];
        steps.push(
          createStep(arr, {
            swapping: [k],
            explanation: `Placing ${leftArr[i]} into position ${k}.`,
            comparisons,
            swaps,
          })
        );
        i++;
      } else {
        swaps++;
        arr[k] = rightArr[j];
        steps.push(
          createStep(arr, {
            swapping: [k],
            explanation: `Placing ${rightArr[j]} into position ${k}.`,
            comparisons,
            swaps,
          })
        );
        j++;
      }
      k++;
    }

    while (i < leftArr.length) {
      arr[k] = leftArr[i];
      steps.push(
        createStep(arr, {
          swapping: [k],
          explanation: `Copying remaining left value ${leftArr[i]} to position ${k}.`,
          comparisons,
          swaps,
        })
      );
      i++;
      k++;
    }

    while (j < rightArr.length) {
      arr[k] = rightArr[j];
      steps.push(
        createStep(arr, {
          swapping: [k],
          explanation: `Copying remaining right value ${rightArr[j]} to position ${k}.`,
          comparisons,
          swaps,
        })
      );
      j++;
      k++;
    }

    steps.push(
      createStep(arr, {
        comparing: Array.from({ length: right - left + 1 }, (_, idx) => left + idx),
        explanation: `Merged segment from index ${left} to ${right} is now sorted.`,
        comparisons,
        swaps,
      })
    );
  };

  const sort = (left: number, right: number) => {
    if (left >= right) return;

    const mid = Math.floor((left + right) / 2);
    steps.push(
      createStep(arr, {
        comparing: [left, mid, right],
        explanation: `Dividing range [${left}..${right}] at midpoint ${mid}.`,
        comparisons,
        swaps,
      })
    );

    sort(left, mid);
    sort(mid + 1, right);
    merge(left, mid, right);
  };

  sort(0, arr.length - 1);

  steps.push(
    createStep(arr, {
      sorted: Array.from({ length: arr.length }, (_, idx) => idx),
      explanation: 'Merge Sort complete. Array is fully sorted.',
      comparisons,
      swaps,
    })
  );

  return steps;
};

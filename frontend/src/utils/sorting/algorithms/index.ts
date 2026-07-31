import type { SortingAlgorithmId, SortStep } from '../types';
import { bubbleSort } from './bubbleSort';
import { selectionSort } from './selectionSort';
import { insertionSort } from './insertionSort';
import { mergeSort } from './mergeSort';
import { quickSort } from './quickSort';
import { heapSort } from './heapSort';

type SortFn = (input: number[]) => SortStep[];

const ALGORITHMS: Record<SortingAlgorithmId, SortFn> = {
  bubble: bubbleSort,
  selection: selectionSort,
  insertion: insertionSort,
  merge: mergeSort,
  quick: quickSort,
  heap: heapSort,
};

export const runSortingAlgorithm = (
  id: SortingAlgorithmId,
  array: number[]
): SortStep[] => {
  return ALGORITHMS[id](array);
};

export {
  bubbleSort,
  selectionSort,
  insertionSort,
  mergeSort,
  quickSort,
  heapSort,
};

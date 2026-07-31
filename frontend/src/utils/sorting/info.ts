import type { AlgorithmComplexity, SortingAlgorithmId } from './types';

export const SORTING_ALGORITHMS: Record<SortingAlgorithmId, AlgorithmComplexity> = {
  bubble: {
    id: 'bubble',
    name: 'Bubble Sort',
    best: 'O(n)',
    average: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
    stable: true,
    inPlace: true,
    description:
      'Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order. Larger values "bubble" to the end.',
  },
  selection: {
    id: 'selection',
    name: 'Selection Sort',
    best: 'O(n²)',
    average: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
    stable: false,
    inPlace: true,
    description:
      'Finds the minimum element in the unsorted portion and swaps it with the first unsorted element, growing a sorted prefix.',
  },
  insertion: {
    id: 'insertion',
    name: 'Insertion Sort',
    best: 'O(n)',
    average: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
    stable: true,
    inPlace: true,
    description:
      'Builds a sorted array one element at a time by inserting each new element into its correct position among previously sorted elements.',
  },
  merge: {
    id: 'merge',
    name: 'Merge Sort',
    best: 'O(n log n)',
    average: 'O(n log n)',
    worst: 'O(n log n)',
    space: 'O(n)',
    stable: true,
    inPlace: false,
    description:
      'Divides the array into halves, sorts each half recursively, then merges the sorted halves into a single sorted array.',
  },
  quick: {
    id: 'quick',
    name: 'Quick Sort',
    best: 'O(n log n)',
    average: 'O(n log n)',
    worst: 'O(n²)',
    space: 'O(log n)',
    stable: false,
    inPlace: true,
    description:
      'Picks a pivot, partitions elements around it, then recursively sorts the partitions. Fast average case with in-place partitioning.',
  },
  heap: {
    id: 'heap',
    name: 'Heap Sort',
    best: 'O(n log n)',
    average: 'O(n log n)',
    worst: 'O(n log n)',
    space: 'O(1)',
    stable: false,
    inPlace: true,
    description:
      'Builds a max-heap from the array, then repeatedly extracts the maximum element to grow a sorted suffix at the end.',
  },
};

export const RACE_ALGORITHM_IDS: SortingAlgorithmId[] = [
  'bubble',
  'merge',
  'quick',
  'heap',
];

export const DEFAULT_ARRAY_SIZE = 30;
export const MIN_ARRAY_SIZE = 5;
export const MAX_ARRAY_SIZE = 80;
export const MIN_VALUE = 5;
export const MAX_VALUE = 100;
export const DEFAULT_SPEED = 50; // 1-100, higher = faster

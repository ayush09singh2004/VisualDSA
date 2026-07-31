import type { AlgorithmCard } from '@/types';

export const ALGORITHM_CARDS: AlgorithmCard[] = [
  {
    id: 'sorting',
    title: 'Sorting Visualizer',
    description: 'Visualize bubble, merge, quick, and other sorting algorithms step by step.',
    path: '/algorithms/sorting',
    icon: 'ArrowUpDown',
    color: '#3B82F6',
  },
  {
    id: 'linked-list',
    title: 'Linked List',
    description: 'Explore singly and doubly linked list operations interactively.',
    path: '/algorithms/linked-list',
    icon: 'Link',
    color: '#8B5CF6',
  },
  {
    id: 'stack',
    title: 'Stack',
    description: 'Understand LIFO operations with push, pop, and peek visualizations.',
    path: '/algorithms/stack',
    icon: 'Layers',
    color: '#06B6D4',
  },
  {
    id: 'queue',
    title: 'Queue',
    description: 'Learn FIFO operations with enqueue and dequeue animations.',
    path: '/algorithms/queue',
    icon: 'ListOrdered',
    color: '#10B981',
  },
  {
    id: 'binary-tree',
    title: 'Binary Tree',
    description: 'Traverse and manipulate binary tree structures visually.',
    path: '/algorithms/binary-tree',
    icon: 'GitFork',
    color: '#F59E0B',
  },
  {
    id: 'bst',
    title: 'Binary Search Tree',
    description: 'Insert, delete, and search in a binary search tree.',
    path: '/algorithms/bst',
    icon: 'Network',
    color: '#EF4444',
  },
  {
    id: 'heap',
    title: 'Heap',
    description: 'Visualize min-heap and max-heap operations in real time.',
    path: '/algorithms/heap',
    icon: 'Triangle',
    color: '#EC4899',
  },
  {
    id: 'graph',
    title: 'Graph',
    description: 'Explore BFS, DFS, and graph traversal algorithms.',
    path: '/algorithms/graph',
    icon: 'Share2',
    color: '#6366F1',
  },
  {
    id: 'path-finding',
    title: 'Path Finding',
    description: 'Watch Dijkstra, A*, and other pathfinding algorithms in action.',
    path: '/algorithms/path-finding',
    icon: 'Map',
    color: '#14B8A6',
  },
];

export const TOKEN_KEY = 'visualdsa_token';
export const THEME_KEY = 'visualdsa_theme';

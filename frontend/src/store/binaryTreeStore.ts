import { create } from 'zustand';
import type { PlaybackStatus } from '@/utils/linear/types';
import {
  createPlaybackActions,
  initialPlayback,
} from '@/utils/linear/playback';
import type { TraversalType, TreeNode, TreeStep } from '@/utils/tree/types';
import { countNodes, treeHeight } from '@/utils/tree/helpers';
import { generateTraversalSteps } from '@/utils/tree/traversals';
import {
  clearBinaryTree,
  deleteBinaryTreeNode,
  generateRandomBinaryTree,
  insertLevelOrder,
  searchBinaryTree,
} from '@/utils/binaryTree/operations';

interface BinaryTreeState {
  root: TreeNode | null;
  valueInput: string;
  steps: TreeStep[];
  currentStep: number;
  status: PlaybackStatus;
  speed: number;
  autoPlay: boolean;
  startedAt: number | null;
  elapsedMs: number;

  setValueInput: (v: string) => void;
  setSpeed: (n: number) => void;
  setAutoPlay: (v: boolean) => void;
  generateRandom: () => void;
  resetStructure: () => void;
  runInsert: (value: number) => void;
  runDelete: (value: number) => void;
  runSearch: (value: number) => void;
  runClear: () => void;
  runTraversal: (type: TraversalType) => void;
  loadSteps: (steps: TreeStep[], autoStart?: boolean) => void;
  play: () => void;
  pause: () => void;
  resume: () => void;
  resetPlayback: () => void;
  stepForward: () => void;
  stepBackward: () => void;
  tick: () => void;
  getDisplayRoot: () => TreeNode | null;
  getCurrentStep: () => TreeStep | null;
}

const commit = (step: TreeStep) => ({ root: step.root });

export const useBinaryTreeStore = create<BinaryTreeState>((set, get) => {
  const playback = createPlaybackActions<TreeStep, BinaryTreeState>(
    set,
    get,
    commit
  );

  const start = (steps: TreeStep[]) => playback.loadSteps(steps, true);

  return {
    root: generateRandomBinaryTree(6),
    valueInput: '',
    ...initialPlayback<TreeStep>(),
    setValueInput: (v) => set({ valueInput: v }),
    ...playback,
    generateRandom: () =>
      set({
        root: generateRandomBinaryTree(7),
        ...initialPlayback<TreeStep>(),
        speed: get().speed,
        autoPlay: get().autoPlay,
      }),
    resetStructure: () =>
      set({
        root: null,
        ...initialPlayback<TreeStep>(),
        speed: get().speed,
        autoPlay: get().autoPlay,
      }),
    runInsert: (value) => start(insertLevelOrder(get().root, value)),
    runDelete: (value) => start(deleteBinaryTreeNode(get().root, value)),
    runSearch: (value) => start(searchBinaryTree(get().root, value)),
    runClear: () => start(clearBinaryTree(get().root)),
    runTraversal: (type) => start(generateTraversalSteps(get().root, type)),
    getDisplayRoot: () => {
      const { steps, currentStep, root, status } = get();
      if (steps.length && status !== 'idle') {
        return steps[currentStep]?.root ?? root;
      }
      return root;
    },
    getCurrentStep: () => {
      const { steps, currentStep } = get();
      return steps[currentStep] ?? null;
    },
  };
});

export const getBinaryTreeStats = (root: TreeNode | null) => ({
  height: treeHeight(root),
  nodes: countNodes(root),
});

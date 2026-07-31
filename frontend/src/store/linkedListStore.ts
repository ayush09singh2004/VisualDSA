import { create } from 'zustand';
import type { PlaybackStatus } from '@/utils/linear/types';
import { randomValues } from '@/utils/linear/helpers';
import {
  createPlaybackActions,
  initialPlayback,
} from '@/utils/linear/playback';
import type { LinkedListStep, ListNode } from '@/utils/linkedList/types';
import {
  clearList,
  createNodesFromValues,
  deleteByIndex,
  deleteByValue,
  insertAtHead,
  insertAtIndex,
  insertAtTail,
  reverseList,
  searchValue,
} from '@/utils/linkedList/operations';

interface LinkedListState {
  nodes: ListNode[];
  valueInput: string;
  indexInput: string;
  error: string | null;
  steps: LinkedListStep[];
  currentStep: number;
  status: PlaybackStatus;
  speed: number;
  autoPlay: boolean;
  startedAt: number | null;
  elapsedMs: number;

  setValueInput: (v: string) => void;
  setIndexInput: (v: string) => void;
  setSpeed: (speed: number) => void;
  setAutoPlay: (v: boolean) => void;
  generateRandom: () => void;
  resetStructure: () => void;
  runInsertHead: (value: number) => void;
  runInsertTail: (value: number) => void;
  runInsertIndex: (value: number, index: number) => void;
  runDeleteValue: (value: number) => void;
  runDeleteIndex: (index: number) => void;
  runSearch: (value: number) => void;
  runReverse: () => void;
  runClear: () => void;
  loadSteps: (steps: LinkedListStep[], autoStart?: boolean) => void;
  play: () => void;
  pause: () => void;
  resume: () => void;
  resetPlayback: () => void;
  stepForward: () => void;
  stepBackward: () => void;
  tick: () => void;
  getDisplayNodes: () => ListNode[];
  getCurrentStep: () => LinkedListStep | null;
}

const commitNodes = (step: LinkedListStep) => ({
  nodes: step.nodes.map((n) => ({ ...n })),
});

export const useLinkedListStore = create<LinkedListState>((set, get) => {
  const playback = createPlaybackActions<LinkedListStep, LinkedListState>(
    set,
    get,
    commitNodes
  );

  const startOp = (steps: LinkedListStep[]) => {
    playback.loadSteps(steps, true);
  };

  return {
    nodes: createNodesFromValues(randomValues(5)),
    valueInput: '',
    indexInput: '',
    error: null,
    ...initialPlayback<LinkedListStep>(),

    setValueInput: (v) => set({ valueInput: v, error: null }),
    setIndexInput: (v) => set({ indexInput: v, error: null }),

    ...playback,

    generateRandom: () => {
      const nodes = createNodesFromValues(randomValues(6));
      set({
        nodes,
        ...initialPlayback<LinkedListStep>(),
        speed: get().speed,
        autoPlay: get().autoPlay,
        error: null,
      });
    },

    resetStructure: () => {
      set({
        nodes: [],
        ...initialPlayback<LinkedListStep>(),
        speed: get().speed,
        autoPlay: get().autoPlay,
        error: null,
      });
    },

    runInsertHead: (value) => startOp(insertAtHead(get().nodes, value)),
    runInsertTail: (value) => startOp(insertAtTail(get().nodes, value)),
    runInsertIndex: (value, index) =>
      startOp(insertAtIndex(get().nodes, value, index)),
    runDeleteValue: (value) => startOp(deleteByValue(get().nodes, value)),
    runDeleteIndex: (index) => startOp(deleteByIndex(get().nodes, index)),
    runSearch: (value) => startOp(searchValue(get().nodes, value)),
    runReverse: () => startOp(reverseList(get().nodes)),
    runClear: () => startOp(clearList(get().nodes)),

    getDisplayNodes: () => {
      const { steps, currentStep, nodes, status } = get();
      if (steps.length && status !== 'idle') {
        return steps[currentStep]?.nodes ?? nodes;
      }
      return nodes;
    },

    getCurrentStep: () => {
      const { steps, currentStep } = get();
      return steps[currentStep] ?? null;
    },
  };
});

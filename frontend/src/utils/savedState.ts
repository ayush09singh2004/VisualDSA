import type { ModuleType } from '@/types';
import { useSortingStore } from '@/store/sortingStore';
import { useLinkedListStore } from '@/store/linkedListStore';
import { useStackStore } from '@/store/stackStore';
import { useQueueStore } from '@/store/queueStore';
import { useBinaryTreeStore } from '@/store/binaryTreeStore';
import { useBSTStore } from '@/store/bstStore';
import { useHeapStore } from '@/store/heapStore';
import { useGraphStore } from '@/store/graphStore';
import { usePathfindingStore } from '@/store/pathfindingStore';
import type { SortingAlgorithmId } from '@/utils/sorting/types';
import type { PathAlgorithmId, DrawMode, GridCell } from '@/utils/pathfinding/types';
import type { HeapType } from '@/utils/heap/operations';
import type { GraphAlgorithmId, GraphSettings } from '@/utils/graph/types';
import type { ListNode } from '@/utils/linkedList/types';
import type { TreeNode } from '@/utils/tree/types';
import type { Node, Edge } from '@xyflow/react';
import type { GraphNodeData, GraphEdgeData } from '@/utils/graph/types';
import { SORTING_ALGORITHMS } from '@/utils/sorting/info';
import { ALGORITHM_META } from '@/utils/graph/helpers';
import { ALGORITHM_INFO } from '@/utils/pathfinding/types';
import { findCell } from '@/utils/pathfinding/helpers';

export interface CapturedVisualization {
  module: ModuleType;
  algorithm: string;
  state: Record<string, unknown>;
}

const resetPlayback = () => ({
  steps: [] as [],
  currentStep: 0,
  status: 'idle' as const,
  startedAt: null as number | null,
  elapsedMs: 0,
});

export const captureVisualizationState = (
  module: ModuleType
): CapturedVisualization => {
  switch (module) {
    case 'sorting': {
      const s = useSortingStore.getState();
      return {
        module,
        algorithm: SORTING_ALGORITHMS[s.algorithm]?.name || s.algorithm,
        state: {
          algorithm: s.algorithm,
          array: s.array,
          arraySize: s.arraySize,
          speed: s.speed,
          autoPlay: s.autoPlay,
          customInput: s.customInput,
        },
      };
    }
    case 'linked-list': {
      const s = useLinkedListStore.getState();
      return {
        module,
        algorithm: 'Singly Linked List',
        state: {
          nodes: s.nodes,
          valueInput: s.valueInput,
          indexInput: s.indexInput,
          speed: s.speed,
          autoPlay: s.autoPlay,
        },
      };
    }
    case 'stack': {
      const s = useStackStore.getState();
      return {
        module,
        algorithm: 'Stack',
        state: {
          items: s.items,
          valueInput: s.valueInput,
          operationsCount: s.operationsCount,
          speed: s.speed,
          autoPlay: s.autoPlay,
        },
      };
    }
    case 'queue': {
      const s = useQueueStore.getState();
      return {
        module,
        algorithm: 'Queue',
        state: {
          items: s.items,
          valueInput: s.valueInput,
          operationsCount: s.operationsCount,
          speed: s.speed,
          autoPlay: s.autoPlay,
        },
      };
    }
    case 'binary-tree': {
      const s = useBinaryTreeStore.getState();
      return {
        module,
        algorithm: 'Binary Tree',
        state: {
          root: s.root,
          valueInput: s.valueInput,
          speed: s.speed,
          autoPlay: s.autoPlay,
        },
      };
    }
    case 'bst': {
      const s = useBSTStore.getState();
      return {
        module,
        algorithm: 'BST',
        state: {
          root: s.root,
          valueInput: s.valueInput,
          speed: s.speed,
          autoPlay: s.autoPlay,
        },
      };
    }
    case 'heap': {
      const s = useHeapStore.getState();
      return {
        module,
        algorithm: s.heapType === 'min' ? 'Min Heap' : 'Max Heap',
        state: {
          heapType: s.heapType,
          array: s.array,
          valueInput: s.valueInput,
          speed: s.speed,
          autoPlay: s.autoPlay,
        },
      };
    }
    case 'graph': {
      const s = useGraphStore.getState();
      return {
        module,
        algorithm:
          ALGORITHM_META[s.selectedAlgorithm]?.name || s.selectedAlgorithm,
        state: {
          nodes: s.nodes,
          edges: s.edges,
          settings: s.settings,
          selectedAlgorithm: s.selectedAlgorithm,
          startNodeId: s.startNodeId,
          endNodeId: s.endNodeId,
          mode: s.mode,
          labelInput: s.labelInput,
          weightInput: s.weightInput,
          speed: s.speed,
          autoPlay: s.autoPlay,
        },
      };
    }
    case 'path-finding': {
      const s = usePathfindingStore.getState();
      const start = findCell(s.grid, 'start');
      const end = findCell(s.grid, 'end');
      return {
        module,
        algorithm: ALGORITHM_INFO[s.algorithm]?.name || s.algorithm,
        state: {
          rows: s.rows,
          cols: s.cols,
          grid: s.grid,
          algorithm: s.algorithm,
          drawMode: s.drawMode,
          startNode: start,
          endNode: end,
          speed: s.speed,
          autoPlay: s.autoPlay,
        },
      };
    }
    default:
      return { module, algorithm: '', state: {} };
  }
};

export const restoreVisualizationState = (
  module: ModuleType,
  state: Record<string, unknown>
): void => {
  switch (module) {
    case 'sorting':
      useSortingStore.setState({
        algorithm: (state.algorithm as SortingAlgorithmId) || 'bubble',
        array: (state.array as number[]) || [],
        arraySize: (state.arraySize as number) || 30,
        customInput: (state.customInput as string) || '',
        error: null,
        race: {
          active: false,
          algorithms: [],
          winner: null,
          sharedArray: [],
          startedAt: null,
        },
        ...resetPlayback(),
        speed: (state.speed as number) ?? 50,
        autoPlay: (state.autoPlay as boolean) ?? true,
      });
      useSortingStore.getState().prepare();
      break;
    case 'linked-list':
      useLinkedListStore.setState({
        nodes: (state.nodes as ListNode[]) || [],
        valueInput: (state.valueInput as string) || '',
        indexInput: (state.indexInput as string) || '',
        error: null,
        ...resetPlayback(),
        speed: (state.speed as number) ?? 50,
        autoPlay: (state.autoPlay as boolean) ?? true,
      });
      break;
    case 'stack':
      useStackStore.setState({
        items: (state.items as number[]) || [],
        valueInput: (state.valueInput as string) || '',
        operationsCount: (state.operationsCount as number) || 0,
        error: null,
        ...resetPlayback(),
        speed: (state.speed as number) ?? 50,
        autoPlay: (state.autoPlay as boolean) ?? true,
      });
      break;
    case 'queue':
      useQueueStore.setState({
        items: (state.items as number[]) || [],
        valueInput: (state.valueInput as string) || '',
        operationsCount: (state.operationsCount as number) || 0,
        error: null,
        ...resetPlayback(),
        speed: (state.speed as number) ?? 50,
        autoPlay: (state.autoPlay as boolean) ?? true,
      });
      break;
    case 'binary-tree':
      useBinaryTreeStore.setState({
        root: (state.root as TreeNode | null) ?? null,
        valueInput: (state.valueInput as string) || '',
        ...resetPlayback(),
        speed: (state.speed as number) ?? 50,
        autoPlay: (state.autoPlay as boolean) ?? true,
      });
      break;
    case 'bst':
      useBSTStore.setState({
        root: (state.root as TreeNode | null) ?? null,
        valueInput: (state.valueInput as string) || '',
        ...resetPlayback(),
        speed: (state.speed as number) ?? 50,
        autoPlay: (state.autoPlay as boolean) ?? true,
      });
      break;
    case 'heap':
      useHeapStore.setState({
        heapType: (state.heapType as HeapType) || 'min',
        array: (state.array as number[]) || [],
        valueInput: (state.valueInput as string) || '',
        ...resetPlayback(),
        speed: (state.speed as number) ?? 50,
        autoPlay: (state.autoPlay as boolean) ?? true,
      });
      break;
    case 'graph':
      useGraphStore.setState({
        nodes: (state.nodes as Node<GraphNodeData>[]) || [],
        edges: (state.edges as Edge<GraphEdgeData>[]) || [],
        settings: (state.settings as GraphSettings) || {
          directed: false,
          weighted: true,
        },
        selectedAlgorithm:
          (state.selectedAlgorithm as GraphAlgorithmId) || 'bfs',
        startNodeId: (state.startNodeId as string | null) ?? null,
        endNodeId: (state.endNodeId as string | null) ?? null,
        mode: (state.mode as 'build' | 'run') || 'build',
        labelInput: (state.labelInput as string) || '',
        weightInput: (state.weightInput as string) || '1',
        connectSource: null,
        ...resetPlayback(),
        speed: (state.speed as number) ?? 50,
        autoPlay: (state.autoPlay as boolean) ?? true,
      });
      break;
    case 'path-finding':
      usePathfindingStore.setState({
        rows: (state.rows as number) || 19,
        cols: (state.cols as number) || 39,
        grid: (state.grid as GridCell[][]) || [],
        algorithm: (state.algorithm as PathAlgorithmId) || 'astar',
        drawMode: (state.drawMode as DrawMode) || 'wall',
        isDrawing: false,
        dragTarget: null,
        isMazeRun: false,
        ...resetPlayback(),
        speed: (state.speed as number) ?? 50,
        autoPlay: (state.autoPlay as boolean) ?? true,
      });
      break;
  }
};

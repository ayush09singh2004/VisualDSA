import { create } from 'zustand';
import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  type Connection,
  type Edge,
  type EdgeChange,
  type Node,
  type NodeChange,
} from '@xyflow/react';
import type { PlaybackStatus } from '@/utils/linear/types';
import {
  createPlaybackActions,
  initialPlayback,
} from '@/utils/linear/playback';
import type {
  GraphAlgorithmId,
  GraphEdgeData,
  GraphNodeData,
  GraphSettings,
  GraphStep,
} from '@/utils/graph/types';
import {
  generateRandomGraph,
  makeEdge,
  makeNode,
} from '@/utils/graph/helpers';
import { exportGraphJSON, importGraphJSON } from '@/utils/graph/importExport';
import { runGraphAlgorithm } from '@/utils/graph/algorithms';

interface GraphState {
  nodes: Node<GraphNodeData>[];
  edges: Edge<GraphEdgeData>[];
  settings: GraphSettings;
  selectedAlgorithm: GraphAlgorithmId;
  startNodeId: string | null;
  endNodeId: string | null;
  connectSource: string | null;
  mode: 'build' | 'run';
  labelInput: string;
  weightInput: string;
  steps: GraphStep[];
  currentStep: number;
  status: PlaybackStatus;
  speed: number;
  autoPlay: boolean;
  startedAt: number | null;
  elapsedMs: number;

  onNodesChange: (changes: NodeChange<Node<GraphNodeData>>[]) => void;
  onEdgesChange: (changes: EdgeChange<Edge<GraphEdgeData>>[]) => void;
  onConnect: (connection: Connection) => void;
  setSettings: (partial: Partial<GraphSettings>) => void;
  setAlgorithm: (id: GraphAlgorithmId) => void;
  setStartNodeId: (id: string | null) => void;
  setEndNodeId: (id: string | null) => void;
  setLabelInput: (v: string) => void;
  setWeightInput: (v: string) => void;
  setMode: (mode: 'build' | 'run') => void;
  addNode: () => void;
  deleteSelected: () => void;
  renameSelectedNode: () => void;
  setEdgeWeight: (edgeId: string, weight: number) => void;
  beginConnectFrom: (nodeId: string) => void;
  clearGraph: () => void;
  generateRandom: () => void;
  runAlgorithm: () => void;
  exportJSON: () => string;
  importJSON: (json: string) => { ok: boolean; error?: string };
  setSpeed: (n: number) => void;
  setAutoPlay: (v: boolean) => void;
  loadSteps: (steps: GraphStep[], autoStart?: boolean) => void;
  play: () => void;
  pause: () => void;
  resume: () => void;
  resetPlayback: () => void;
  stepForward: () => void;
  stepBackward: () => void;
  tick: () => void;
  getCurrentStep: () => GraphStep | null;
}

const initial = generateRandomGraph({ directed: false, weighted: true }, 6);

export const useGraphStore = create<GraphState>((set, get) => {
  const playback = createPlaybackActions<GraphStep, GraphState>(set, get);

  return {
    nodes: initial.nodes,
    edges: initial.edges,
    settings: { directed: false, weighted: true },
    selectedAlgorithm: 'bfs',
    startNodeId: initial.nodes[0]?.id ?? null,
    endNodeId: initial.nodes[initial.nodes.length - 1]?.id ?? null,
    connectSource: null,
    mode: 'build',
    labelInput: '',
    weightInput: '1',
    ...initialPlayback<GraphStep>(),

    onNodesChange: (changes) => {
      if (get().status === 'playing') return;
      set({ nodes: applyNodeChanges(changes, get().nodes) });
    },

    onEdgesChange: (changes) => {
      if (get().status === 'playing') return;
      set({ edges: applyEdgeChanges(changes, get().edges) });
    },

    onConnect: (connection) => {
      const { settings, weightInput, status } = get();
      if (status === 'playing') return;
      if (!connection.source || !connection.target) return;
      const weight = settings.weighted
        ? Number(weightInput) || 1
        : 1;
      const edge = makeEdge(
        connection.source,
        connection.target,
        settings,
        weight
      );
      set({
        edges: addEdge(edge, get().edges) as Edge<GraphEdgeData>[],
        connectSource: null,
      });
    },

    setSettings: (partial) => {
      const settings = { ...get().settings, ...partial };
      set({
        settings,
        edges: get().edges.map((e) => ({
          ...e,
          data: {
            ...e.data!,
            directed: settings.directed,
            weighted: settings.weighted,
            weight: settings.weighted ? e.data?.weight ?? 1 : 1,
          },
          markerEnd: settings.directed
            ? { type: 'arrowclosed' as const }
            : undefined,
        })),
        ...initialPlayback<GraphStep>(),
        speed: get().speed,
        autoPlay: get().autoPlay,
      });
    },

    setAlgorithm: (id) => set({ selectedAlgorithm: id }),
    setStartNodeId: (id) => set({ startNodeId: id }),
    setEndNodeId: (id) => set({ endNodeId: id }),
    setLabelInput: (v) => set({ labelInput: v }),
    setWeightInput: (v) => set({ weightInput: v }),
    setMode: (mode) => set({ mode }),

    addNode: () => {
      const { nodes, labelInput } = get();
      const label =
        labelInput.trim() ||
        String.fromCharCode(65 + (nodes.length % 26));
      const node = makeNode(label);
      set({
        nodes: [...nodes, node],
        labelInput: '',
        startNodeId: get().startNodeId ?? node.id,
      });
    },

    deleteSelected: () => {
      const nodes = get().nodes.filter((n) => !n.selected);
      const nodeIds = new Set(nodes.map((n) => n.id));
      const edges = get().edges.filter(
        (e) => !e.selected && nodeIds.has(e.source) && nodeIds.has(e.target)
      );
      set({
        nodes,
        edges,
        startNodeId: nodeIds.has(get().startNodeId ?? '')
          ? get().startNodeId
          : nodes[0]?.id ?? null,
        endNodeId: nodeIds.has(get().endNodeId ?? '')
          ? get().endNodeId
          : nodes[nodes.length - 1]?.id ?? null,
      });
    },

    renameSelectedNode: () => {
      const { labelInput, nodes } = get();
      if (!labelInput.trim()) return;
      set({
        nodes: nodes.map((n) =>
          n.selected
            ? { ...n, data: { ...n.data, label: labelInput.trim() } }
            : n
        ),
        labelInput: '',
      });
    },

    setEdgeWeight: (edgeId, weight) => {
      set({
        edges: get().edges.map((e) =>
          e.id === edgeId
            ? { ...e, data: { ...e.data!, weight } }
            : e
        ),
      });
    },

    beginConnectFrom: (nodeId) => set({ connectSource: nodeId }),

    clearGraph: () =>
      set({
        nodes: [],
        edges: [],
        startNodeId: null,
        endNodeId: null,
        ...initialPlayback<GraphStep>(),
        speed: get().speed,
        autoPlay: get().autoPlay,
      }),

    generateRandom: () => {
      const { settings, speed, autoPlay } = get();
      const graph = generateRandomGraph(settings, 6);
      set({
        nodes: graph.nodes,
        edges: graph.edges,
        startNodeId: graph.nodes[0]?.id ?? null,
        endNodeId: graph.nodes[graph.nodes.length - 1]?.id ?? null,
        ...initialPlayback<GraphStep>(),
        speed,
        autoPlay,
      });
    },

    runAlgorithm: () => {
      const {
        selectedAlgorithm,
        nodes,
        edges,
        settings,
        startNodeId,
        endNodeId,
      } = get();
      const steps = runGraphAlgorithm(
        selectedAlgorithm,
        nodes,
        edges,
        settings,
        startNodeId,
        endNodeId
      );
      if (!steps.length) return;
      set({ mode: 'run' });
      playback.loadSteps(steps, true);
    },

    exportJSON: () =>
      exportGraphJSON(get().nodes, get().edges, get().settings),

    importJSON: (json) => {
      const result = importGraphJSON(json);
      if (!result.ok) return { ok: false, error: result.error };
      set({
        nodes: result.nodes,
        edges: result.edges,
        settings: result.settings,
        startNodeId: result.nodes[0]?.id ?? null,
        endNodeId: result.nodes[result.nodes.length - 1]?.id ?? null,
        ...initialPlayback<GraphStep>(),
        speed: get().speed,
        autoPlay: get().autoPlay,
      });
      return { ok: true };
    },

    ...playback,

    getCurrentStep: () => {
      const { steps, currentStep } = get();
      return steps[currentStep] ?? null;
    },
  };
});

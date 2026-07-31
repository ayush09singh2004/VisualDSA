import type { Edge, Node } from '@xyflow/react';
import type {
  GraphEdgeData,
  GraphNodeData,
  GraphSettings,
  GraphSnapshot,
} from './types';
import { makeEdge, makeNode } from './helpers';

type LooseNode = {
  id?: string | number;
  label?: string | number;
  name?: string | number;
  x?: number;
  y?: number;
  position?: { x?: number; y?: number };
};

type LooseEdge = {
  id?: string;
  source?: string | number;
  target?: string | number;
  from?: string | number;
  to?: string | number;
  weight?: number;
};

type LooseGraph = {
  version?: number;
  settings?: Partial<GraphSettings> & Record<string, unknown>;
  directed?: boolean;
  weighted?: boolean;
  nodes?: LooseNode[];
  edges?: LooseEdge[];
};

export const exportGraphJSON = (
  nodes: Node<GraphNodeData>[],
  edges: Edge<GraphEdgeData>[],
  settings: GraphSettings
): string => {
  const snapshot: GraphSnapshot = {
    version: 1,
    settings,
    nodes: nodes.map((n) => ({
      id: n.id,
      label: n.data.label,
      x: n.position.x,
      y: n.position.y,
    })),
    edges: edges.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
      weight: e.data?.weight ?? 1,
    })),
  };
  return JSON.stringify(snapshot, null, 2);
};

const tryParse = (text: string): unknown | null => {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
};

/** Quote bare keys: nodes: → "nodes": */
const quoteKeys = (text: string): string =>
  text.replace(
    /([{,]\s*|^\s*)([A-Za-z_][\w]*)\s*:/gm,
    '$1"$2":'
  );

/** Drop unmatched trailing } and add missing ones. */
const balanceBraces = (text: string): string => {
  let depth = 0;
  let out = '';
  for (const ch of text) {
    if (ch === '{') {
      depth += 1;
      out += ch;
    } else if (ch === '}') {
      if (depth > 0) {
        depth -= 1;
        out += ch;
      }
    } else {
      out += ch;
    }
  }
  return out + '}'.repeat(depth);
};

/**
 * Accepts strict JSON and common loose pastes:
 * - missing outer { }
 * - unquoted keys (nodes:, edges:)
 * - extra trailing braces / leading junk
 * - markdown fences
 */
const normalizeGraphJsonText = (raw: string): string => {
  let text = raw.trim();
  if (!text) return text;

  text = text
    .replace(/^```(?:json|js|javascript)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  // Drop leading junk before first useful token
  const useful = text.search(/[{[]|nodes\s*:|"nodes"\s*:/i);
  if (useful > 0) text = text.slice(useful);

  const candidates: string[] = [];

  const push = (value: string) => {
    const v = value.trim();
    if (v && !candidates.includes(v)) candidates.push(v);
  };

  push(text);

  let repaired = quoteKeys(text);
  push(repaired);

  // Wrap if it looks like nodes/edges body without outer object
  if (!repaired.trimStart().startsWith('{')) {
    repaired = `{${repaired}`;
  }
  repaired = balanceBraces(repaired);
  repaired = repaired.replace(/,\s*([\]}])/g, '$1');
  push(repaired);

  // Also try slicing from first { to matching end after repairs
  const start = repaired.indexOf('{');
  if (start >= 0) {
    push(balanceBraces(repaired.slice(start)));
  }

  for (const candidate of candidates) {
    if (tryParse(candidate) !== null) return candidate;
  }

  return repaired;
};

const layoutPosition = (
  index: number,
  total: number,
  existing?: { x?: number; y?: number }
): { x: number; y: number } => {
  if (
    existing &&
    Number.isFinite(existing.x) &&
    Number.isFinite(existing.y)
  ) {
    return { x: Number(existing.x), y: Number(existing.y) };
  }

  const count = Math.max(total, 1);
  const radius = 40 + count * 28;
  const angle = (2 * Math.PI * index) / count - Math.PI / 2;
  return {
    x: 360 + radius * Math.cos(angle),
    y: 260 + radius * Math.sin(angle),
  };
};

export const importGraphJSON = (
  json: string
):
  | {
      ok: true;
      nodes: Node<GraphNodeData>[];
      edges: Edge<GraphEdgeData>[];
      settings: GraphSettings;
    }
  | { ok: false; error: string } => {
  try {
    const text = normalizeGraphJsonText(json);
    const parsed = tryParse(text);
    if (!parsed || typeof parsed !== 'object') {
      return {
        ok: false,
        error:
          'Could not read JSON. Use: { "nodes": [...], "edges": [...] }',
      };
    }

    // Unwrap common containers: { graph: {...} }, { data: {...} }, etc.
    let data = parsed as LooseGraph & Record<string, unknown>;
    const wrapperKeys = ['graph', 'data', 'payload', 'result', 'body'] as const;
    for (const key of wrapperKeys) {
      const inner = data[key];
      if (
        inner &&
        typeof inner === 'object' &&
        !Array.isArray(inner) &&
        (Array.isArray((inner as LooseGraph).nodes) ||
          Array.isArray((inner as LooseGraph).edges))
      ) {
        data = inner as LooseGraph & Record<string, unknown>;
        break;
      }
    }

    if (!Array.isArray(data.nodes) || !Array.isArray(data.edges)) {
      return {
        ok: false,
        error:
          'JSON must include "nodes" and "edges" arrays (top-level or under "graph")',
      };
    }

    if (data.nodes.length === 0) {
      return { ok: false, error: 'Graph must include at least one node' };
    }

    const hasExplicitWeights = data.edges.some(
      (e) => e.weight !== undefined && e.weight !== null
    );

    const settings: GraphSettings = {
      directed: Boolean(data.settings?.directed ?? data.directed ?? false),
      weighted: Boolean(
        data.settings?.weighted ?? data.weighted ?? hasExplicitWeights
      ),
    };

    const nodes: Node<GraphNodeData>[] = data.nodes.map((n, index) => {
      const id = String(n.id ?? n.label ?? n.name ?? `n${index + 1}`);
      const label = String(n.label ?? n.name ?? n.id ?? id);
      const pos = layoutPosition(index, data.nodes!.length, {
        x: n.x ?? n.position?.x,
        y: n.y ?? n.position?.y,
      });
      return {
        ...makeNode(label, pos),
        id,
      };
    });

    const nodeIds = new Set(nodes.map((n) => n.id));
    const edges: Edge<GraphEdgeData>[] = [];

    for (let i = 0; i < data.edges.length; i++) {
      const e = data.edges[i];
      const source = String(e.source ?? e.from ?? '');
      const target = String(e.target ?? e.to ?? '');

      if (!source || !target) {
        return {
          ok: false,
          error: `Edge ${i + 1} needs source and target`,
        };
      }
      if (!nodeIds.has(source) || !nodeIds.has(target)) {
        return {
          ok: false,
          error: `Edge references missing node: ${source} → ${target}`,
        };
      }

      const edge = makeEdge(
        source,
        target,
        settings,
        Number(e.weight) > 0 ? Number(e.weight) : 1
      );
      if (e.id) edge.id = String(e.id);
      edges.push(edge);
    }

    return { ok: true, nodes, edges, settings };
  } catch {
    return {
      ok: false,
      error: 'Failed to parse JSON — check brackets and commas',
    };
  }
};

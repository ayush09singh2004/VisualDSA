import { useState } from 'react';
import toast from 'react-hot-toast';
import { ClipboardPaste, Download, Upload, Trash2, Plus, Shuffle } from 'lucide-react';
import { Button, Card, Input, Modal } from '@/components/ui';
import { QuickAction } from '@/components/linear';
import { useGraphStore } from '@/store/graphStore';
import { cn } from '@/utils/helpers';

const PLACEHOLDER_JSON = `{
  "graph": {
    "directed": false,
    "nodes": [
      { "id": "A", "label": "Node A" },
      { "id": "B", "label": "Node B" },
      { "id": "C", "label": "Node C" }
    ],
    "edges": [
      { "source": "A", "target": "B", "weight": 5 },
      { "source": "B", "target": "C", "weight": 2 }
    ]
  }
}`;

export const GraphToolbar = () => {
  const settings = useGraphStore((s) => s.settings);
  const labelInput = useGraphStore((s) => s.labelInput);
  const weightInput = useGraphStore((s) => s.weightInput);
  const status = useGraphStore((s) => s.status);
  const edges = useGraphStore((s) => s.edges);

  const setSettings = useGraphStore((s) => s.setSettings);
  const setLabelInput = useGraphStore((s) => s.setLabelInput);
  const setWeightInput = useGraphStore((s) => s.setWeightInput);
  const addNode = useGraphStore((s) => s.addNode);
  const deleteSelected = useGraphStore((s) => s.deleteSelected);
  const renameSelectedNode = useGraphStore((s) => s.renameSelectedNode);
  const clearGraph = useGraphStore((s) => s.clearGraph);
  const generateRandom = useGraphStore((s) => s.generateRandom);
  const exportJSON = useGraphStore((s) => s.exportJSON);
  const importJSON = useGraphStore((s) => s.importJSON);
  const setEdgeWeight = useGraphStore((s) => s.setEdgeWeight);

  const [pasteOpen, setPasteOpen] = useState(false);
  const [pasteText, setPasteText] = useState('');

  const busy = status === 'playing';
  const selectedEdge = edges.find((e) => e.selected);

  const applyImport = (text: string) => {
    const result = importJSON(text);
    if (!result.ok) {
      toast.error(result.error || 'Import failed');
      return false;
    }
    toast.success('Graph imported');
    return true;
  };

  const handleExport = () => {
    const json = exportJSON();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'visualdsa-graph.json';
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Graph exported');
  };

  const handleImportFile = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json,.json';
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      const text = await file.text();
      applyImport(text);
    };
    input.click();
  };

  const handlePasteImport = () => {
    if (!pasteText.trim()) {
      toast.error('Paste JSON first');
      return;
    }
    if (applyImport(pasteText)) {
      setPasteText('');
      setPasteOpen(false);
    }
  };

  return (
    <>
      <Card glass className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            disabled={busy}
            onClick={() => setSettings({ directed: !settings.directed })}
            className={cn(
              'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border transition-all',
              settings.directed
                ? 'bg-primary/15 text-primary border-primary/40'
                : 'text-gray-400 border-white/10'
            )}
          >
            {settings.directed ? 'Directed' : 'Undirected'}
          </button>
          <button
            disabled={busy}
            onClick={() => setSettings({ weighted: !settings.weighted })}
            className={cn(
              'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border transition-all',
              settings.weighted
                ? 'bg-accent/15 text-accent border-accent/40'
                : 'text-gray-400 border-white/10'
            )}
          >
            {settings.weighted ? 'Weighted' : 'Unweighted'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
          <Input
            label="Node Label"
            placeholder="e.g. A"
            value={labelInput}
            disabled={busy}
            onChange={(e) => setLabelInput(e.target.value)}
          />
          <Input
            label="Edge Weight"
            placeholder="1"
            value={weightInput}
            disabled={busy || !settings.weighted}
            onChange={(e) => setWeightInput(e.target.value)}
          />
          <div className="flex flex-wrap gap-2 sm:col-span-2">
            <Button size="sm" disabled={busy} onClick={addNode}>
              <Plus size={14} /> Add Node
            </Button>
            <QuickAction
              label="Rename Selected"
              disabled={busy}
              onClick={() => {
                renameSelectedNode();
                toast.success('Node renamed');
              }}
            />
            <QuickAction
              label="Delete Selected"
              disabled={busy}
              variant="danger"
              onClick={() => {
                deleteSelected();
                toast.success('Deleted selection');
              }}
            />
            {selectedEdge && settings.weighted && (
              <QuickAction
                label="Apply Weight"
                disabled={busy}
                onClick={() => {
                  const w = Number(weightInput);
                  if (!Number.isFinite(w) || w <= 0) {
                    toast.error('Weight must be a positive number');
                    return;
                  }
                  setEdgeWeight(selectedEdge.id, w);
                  toast.success('Weight updated');
                }}
              />
            )}
          </div>
        </div>

        <p className="text-xs text-gray-500">
          Drag nodes to reposition. Connect nodes by dragging from a handle to
          another node. Select items then delete/rename/edit weight.
        </p>

        <div className="flex flex-wrap gap-2 pt-1 border-t border-white/10">
          <Button
            size="sm"
            variant="secondary"
            disabled={busy}
            onClick={() => {
              generateRandom();
              toast.success('Random graph generated');
            }}
          >
            <Shuffle size={14} /> Random Graph
          </Button>
          <Button
            size="sm"
            variant="ghost"
            disabled={busy}
            onClick={() => {
              clearGraph();
              toast.success('Graph cleared');
            }}
          >
            <Trash2 size={14} /> Clear
          </Button>
          <Button size="sm" variant="outline" disabled={busy} onClick={handleExport}>
            <Download size={14} /> Export JSON
          </Button>
          <Button size="sm" variant="outline" disabled={busy} onClick={handleImportFile}>
            <Upload size={14} /> Import JSON
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={busy}
            onClick={() => setPasteOpen(true)}
          >
            <ClipboardPaste size={14} /> Paste JSON
          </Button>
        </div>
      </Card>

      <Modal
        isOpen={pasteOpen}
        onClose={() => setPasteOpen(false)}
        title="Paste Graph JSON"
        size="lg"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-400">
            Paste graph JSON below. Loose formats work too (unquoted keys, missing
            braces). Ideal shape:
          </p>
          <pre className="text-[10px] sm:text-xs text-gray-500 bg-black/30 rounded-lg px-3 py-2 overflow-x-auto font-mono">
{`{ "nodes": [...], "edges": [...] }`}
          </pre>
          <textarea
            value={pasteText}
            onChange={(e) => setPasteText(e.target.value)}
            placeholder={PLACEHOLDER_JSON}
            rows={14}
            spellCheck={false}
            className="w-full px-4 py-3 rounded-xl text-xs sm:text-sm font-mono text-white bg-white/5 border border-white/10 placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all resize-y min-h-[220px]"
          />
          <div className="flex flex-wrap justify-end gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setPasteText('')}
            >
              Clear
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => setPasteOpen(false)}
            >
              Cancel
            </Button>
            <Button type="button" onClick={handlePasteImport}>
              <ClipboardPaste size={16} />
              Import
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

import toast from 'react-hot-toast';
import { PlaybackControls, QuickAction } from '@/components/linear';
import { useGraphStore } from '@/store/graphStore';
import type { GraphAlgorithmId } from '@/utils/graph/types';
import { ALGORITHM_META } from '@/utils/graph/helpers';
import { cn } from '@/utils/helpers';

const ALGORITHMS: GraphAlgorithmId[] = [
  'bfs',
  'dfs',
  'dijkstra',
  'prim',
  'kruskal',
  'topological',
  'cycle',
];

export const GraphAlgorithmControls = () => {
  const nodes = useGraphStore((s) => s.nodes);
  const selectedAlgorithm = useGraphStore((s) => s.selectedAlgorithm);
  const startNodeId = useGraphStore((s) => s.startNodeId);
  const endNodeId = useGraphStore((s) => s.endNodeId);
  const status = useGraphStore((s) => s.status);
  const speed = useGraphStore((s) => s.speed);
  const autoPlay = useGraphStore((s) => s.autoPlay);

  const setAlgorithm = useGraphStore((s) => s.setAlgorithm);
  const setStartNodeId = useGraphStore((s) => s.setStartNodeId);
  const setEndNodeId = useGraphStore((s) => s.setEndNodeId);
  const runAlgorithm = useGraphStore((s) => s.runAlgorithm);
  const setSpeed = useGraphStore((s) => s.setSpeed);
  const setAutoPlay = useGraphStore((s) => s.setAutoPlay);
  const play = useGraphStore((s) => s.play);
  const pause = useGraphStore((s) => s.pause);
  const resume = useGraphStore((s) => s.resume);
  const resetPlayback = useGraphStore((s) => s.resetPlayback);
  const stepForward = useGraphStore((s) => s.stepForward);
  const stepBackward = useGraphStore((s) => s.stepBackward);

  const busy = status === 'playing';
  const needsStart = !['kruskal', 'topological', 'cycle'].includes(
    selectedAlgorithm
  );
  const needsEnd = selectedAlgorithm === 'dijkstra';

  return (
    <PlaybackControls
      status={status}
      speed={speed}
      autoPlay={autoPlay}
      onPlay={play}
      onPause={pause}
      onResume={resume}
      onReset={() => {
        resetPlayback();
        toast.success('Algorithm reset');
      }}
      onStepForward={stepForward}
      onStepBackward={stepBackward}
      onSpeedChange={setSpeed}
      onAutoPlayChange={setAutoPlay}
    >
      <div className="flex flex-wrap gap-2 mb-3">
        {ALGORITHMS.map((id) => (
          <button
            key={id}
            disabled={busy}
            onClick={() => setAlgorithm(id)}
            className={cn(
              'px-3 py-1.5 rounded-lg text-xs font-medium border transition-all',
              selectedAlgorithm === id
                ? 'bg-primary/15 text-primary border-primary/40'
                : 'text-gray-400 border-white/10 hover:text-white',
              busy && 'opacity-50 cursor-not-allowed'
            )}
          >
            {ALGORITHM_META[id].name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
        {needsStart && (
          <label className="block space-y-1.5">
            <span className="text-sm font-medium text-gray-300">Start Node</span>
            <select
              className="w-full px-3 py-2.5 rounded-xl text-sm bg-white/5 border border-white/10 text-white"
              value={startNodeId ?? ''}
              disabled={busy}
              onChange={(e) => setStartNodeId(e.target.value || null)}
            >
              <option value="">Select…</option>
              {nodes.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.data.label}
                </option>
              ))}
            </select>
          </label>
        )}

        {needsEnd && (
          <label className="block space-y-1.5">
            <span className="text-sm font-medium text-gray-300">
              Destination Node
            </span>
            <select
              className="w-full px-3 py-2.5 rounded-xl text-sm bg-white/5 border border-white/10 text-white"
              value={endNodeId ?? ''}
              disabled={busy}
              onChange={(e) => setEndNodeId(e.target.value || null)}
            >
              <option value="">Select…</option>
              {nodes.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.data.label}
                </option>
              ))}
            </select>
          </label>
        )}

        <div className="flex items-end">
          <QuickAction
            label="Run Algorithm"
            disabled={busy || (needsStart && !startNodeId)}
            variant="primary"
            onClick={() => {
              if (needsStart && !startNodeId) {
                toast.error('Select a start node');
                return;
              }
              runAlgorithm();
              toast.success(`Running ${ALGORITHM_META[selectedAlgorithm].name}`);
            }}
          />
        </div>
      </div>
    </PlaybackControls>
  );
};

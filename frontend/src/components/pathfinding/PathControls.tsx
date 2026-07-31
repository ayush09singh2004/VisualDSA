import toast from 'react-hot-toast';
import { Card } from '@/components/ui';
import { PlaybackControls, QuickAction } from '@/components/linear';
import { usePathfindingStore } from '@/store/pathfindingStore';
import type { DrawMode, PathAlgorithmId } from '@/utils/pathfinding/types';
import { ALGORITHM_INFO } from '@/utils/pathfinding/types';
import { cn } from '@/utils/helpers';

const ALGORITHMS: PathAlgorithmId[] = ['bfs', 'dfs', 'dijkstra', 'astar'];
const MODES: { id: DrawMode; label: string }[] = [
  { id: 'wall', label: 'Draw Walls' },
  { id: 'erase', label: 'Erase' },
  { id: 'weight', label: 'Weights' },
  { id: 'start', label: 'Set Start' },
  { id: 'end', label: 'Set End' },
];

export const PathControls = () => {
  const algorithm = usePathfindingStore((s) => s.algorithm);
  const drawMode = usePathfindingStore((s) => s.drawMode);
  const status = usePathfindingStore((s) => s.status);
  const speed = usePathfindingStore((s) => s.speed);
  const autoPlay = usePathfindingStore((s) => s.autoPlay);

  const setAlgorithm = usePathfindingStore((s) => s.setAlgorithm);
  const setDrawMode = usePathfindingStore((s) => s.setDrawMode);
  const clearPath = usePathfindingStore((s) => s.clearPath);
  const clearWallsGrid = usePathfindingStore((s) => s.clearWallsGrid);
  const resetGrid = usePathfindingStore((s) => s.resetGrid);
  const generateRandomWeights = usePathfindingStore(
    (s) => s.generateRandomWeights
  );
  const runMaze = usePathfindingStore((s) => s.runMaze);
  const runAlgorithm = usePathfindingStore((s) => s.runAlgorithm);
  const setSpeed = usePathfindingStore((s) => s.setSpeed);
  const setAutoPlay = usePathfindingStore((s) => s.setAutoPlay);
  const play = usePathfindingStore((s) => s.play);
  const pause = usePathfindingStore((s) => s.pause);
  const resume = usePathfindingStore((s) => s.resume);
  const resetPlayback = usePathfindingStore((s) => s.resetPlayback);
  const stepForward = usePathfindingStore((s) => s.stepForward);
  const stepBackward = usePathfindingStore((s) => s.stepBackward);

  const busy = status === 'playing';

  return (
    <div className="space-y-4">
      <Card glass className="space-y-4">
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            Algorithm
          </p>
          <div className="flex flex-wrap gap-2">
            {ALGORITHMS.map((id) => (
              <button
                key={id}
                disabled={busy}
                onClick={() => setAlgorithm(id)}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border transition-all',
                  algorithm === id
                    ? 'bg-primary/15 text-primary border-primary/40'
                    : 'text-gray-400 border-white/10 hover:text-white',
                  busy && 'opacity-50 cursor-not-allowed'
                )}
              >
                {ALGORITHM_INFO[id].name}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            Draw Mode
          </p>
          <div className="flex flex-wrap gap-2">
            {MODES.map((m) => (
              <button
                key={m.id}
                disabled={busy}
                onClick={() => setDrawMode(m.id)}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-xs font-medium border transition-all',
                  drawMode === m.id
                    ? 'bg-accent/15 text-accent border-accent/40'
                    : 'text-gray-400 border-white/10 hover:text-white',
                  busy && 'opacity-50 cursor-not-allowed'
                )}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <QuickAction
            label="Visualize"
            disabled={busy}
            variant="primary"
            onClick={() => {
              runAlgorithm();
              toast.success(`Running ${ALGORITHM_INFO[algorithm].name}`);
            }}
          />
          <QuickAction
            label="Recursive Maze"
            disabled={busy}
            variant="secondary"
            onClick={() => {
              runMaze('recursive');
              toast.success('Generating recursive maze');
            }}
          />
          <QuickAction
            label="Random Maze"
            disabled={busy}
            variant="secondary"
            onClick={() => {
              runMaze('random');
              toast.success('Generating random maze');
            }}
          />
          <QuickAction
            label="Random Weights"
            disabled={busy}
            onClick={() => {
              generateRandomWeights();
              toast.success('Weighted cells added');
            }}
          />
          <QuickAction
            label="Clear Path"
            disabled={busy}
            variant="ghost"
            onClick={() => {
              clearPath();
              toast.success('Path cleared');
            }}
          />
          <QuickAction
            label="Clear Walls"
            disabled={busy}
            variant="ghost"
            onClick={() => {
              clearWallsGrid();
              toast.success('Walls cleared');
            }}
          />
          <QuickAction
            label="Reset Grid"
            disabled={busy}
            variant="danger"
            onClick={() => {
              resetGrid();
              toast.success('Grid reset');
            }}
          />
        </div>
      </Card>

      <PlaybackControls
        status={status}
        speed={speed}
        autoPlay={autoPlay}
        onPlay={play}
        onPause={pause}
        onResume={resume}
        onReset={() => {
          resetPlayback();
          clearPath();
        }}
        onStepForward={stepForward}
        onStepBackward={stepBackward}
        onSpeedChange={setSpeed}
        onAutoPlayChange={setAutoPlay}
      />
    </div>
  );
};

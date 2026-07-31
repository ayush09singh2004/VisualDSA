import {
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  SkipBack,
  Shuffle,
  FastForward,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { Button, Input, Card } from '@/components/ui';
import { useSortingStore } from '@/store/sortingStore';
import { SORTING_ALGORITHMS, MIN_ARRAY_SIZE, MAX_ARRAY_SIZE } from '@/utils/sorting/info';
import type { SortingAlgorithmId } from '@/utils/sorting/types';
import { cn } from '@/utils/helpers';

export const SortingControls = () => {
  const algorithm = useSortingStore((s) => s.algorithm);
  const arraySize = useSortingStore((s) => s.arraySize);
  const speed = useSortingStore((s) => s.speed);
  const autoPlay = useSortingStore((s) => s.autoPlay);
  const customInput = useSortingStore((s) => s.customInput);
  const status = useSortingStore((s) => s.status);
  const error = useSortingStore((s) => s.error);
  const raceActive = useSortingStore((s) => s.race.active);

  const setAlgorithm = useSortingStore((s) => s.setAlgorithm);
  const setArraySize = useSortingStore((s) => s.setArraySize);
  const setSpeed = useSortingStore((s) => s.setSpeed);
  const setAutoPlay = useSortingStore((s) => s.setAutoPlay);
  const setCustomInput = useSortingStore((s) => s.setCustomInput);
  const generateArray = useSortingStore((s) => s.generateArray);
  const applyCustomArray = useSortingStore((s) => s.applyCustomArray);
  const play = useSortingStore((s) => s.play);
  const pause = useSortingStore((s) => s.pause);
  const resume = useSortingStore((s) => s.resume);
  const reset = useSortingStore((s) => s.reset);
  const stepForward = useSortingStore((s) => s.stepForward);
  const stepBackward = useSortingStore((s) => s.stepBackward);
  const startRace = useSortingStore((s) => s.startRace);
  const resetRace = useSortingStore((s) => s.resetRace);

  const busy = status === 'playing' || raceActive;

  const handleApplyCustom = () => {
    const ok = applyCustomArray();
    if (ok) toast.success('Custom array applied');
    else toast.error(useSortingStore.getState().error || 'Invalid input');
  };

  return (
    <Card glass className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(SORTING_ALGORITHMS) as SortingAlgorithmId[]).map((id) => (
          <button
            key={id}
            disabled={busy}
            onClick={() => setAlgorithm(id)}
            className={cn(
              'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all border',
              algorithm === id
                ? 'bg-primary/15 text-primary border-primary/40'
                : 'text-gray-400 border-white/10 hover:border-white/20 hover:text-white',
              busy && 'opacity-50 cursor-not-allowed'
            )}
          >
            {SORTING_ALGORITHMS[id].name.replace(' Sort', '')}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-medium text-gray-400">
            Array Size: {arraySize}
          </label>
          <input
            type="range"
            min={MIN_ARRAY_SIZE}
            max={MAX_ARRAY_SIZE}
            value={arraySize}
            disabled={busy}
            onChange={(e) => setArraySize(Number(e.target.value))}
            className="w-full accent-primary"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-medium text-gray-400">
            Animation Speed: {speed}
          </label>
          <input
            type="range"
            min={1}
            max={100}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-full accent-accent"
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          label="Custom Array"
          placeholder="e.g. 5,2,9,1,7"
          value={customInput}
          disabled={busy}
          onChange={(e) => setCustomInput(e.target.value)}
          error={error || undefined}
          hint="Comma or space separated numbers (1–200)"
        />
        <div className="flex items-end gap-2 shrink-0">
          <Button
            variant="outline"
            size="md"
            disabled={busy}
            onClick={handleApplyCustom}
          >
            Apply
          </Button>
          <Button
            variant="secondary"
            size="md"
            disabled={busy}
            onClick={() => {
              generateArray();
              toast.success('Random array generated');
            }}
          >
            <Shuffle size={16} />
            Random
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {status !== 'playing' ? (
          <Button
            size="sm"
            disabled={raceActive}
            onClick={() => {
              if (status === 'paused') resume();
              else play();
            }}
          >
            <Play size={14} />
            {status === 'paused' ? 'Resume' : 'Play'}
          </Button>
        ) : (
          <Button size="sm" variant="outline" onClick={pause}>
            <Pause size={14} />
            Pause
          </Button>
        )}

        <Button size="sm" variant="ghost" disabled={raceActive} onClick={reset}>
          <RotateCcw size={14} />
          Reset
        </Button>

        <Button
          size="sm"
          variant="ghost"
          disabled={busy}
          onClick={stepBackward}
        >
          <SkipBack size={14} />
          Step Back
        </Button>

        <Button
          size="sm"
          variant="ghost"
          disabled={raceActive || status === 'finished'}
          onClick={stepForward}
        >
          <SkipForward size={14} />
          Step Forward
        </Button>

        <label className="flex items-center gap-2 ml-auto text-xs text-gray-400 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={autoPlay}
            onChange={(e) => setAutoPlay(e.target.checked)}
            className="accent-primary"
          />
          Auto Play
        </label>
      </div>

      <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
        <Button
          size="sm"
          variant="secondary"
          disabled={status === 'playing'}
          onClick={() => {
            resetRace();
            startRace();
            toast.success('Race mode started');
          }}
        >
          <FastForward size={14} />
          Race Mode
        </Button>
        {raceActive && (
          <Button size="sm" variant="outline" onClick={resetRace}>
            Exit Race
          </Button>
        )}
      </div>
    </Card>
  );
};

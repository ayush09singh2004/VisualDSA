import toast from 'react-hot-toast';
import { PlaybackControls, QuickAction } from '@/components/linear';
import { Input } from '@/components/ui';
import { useQueueStore } from '@/store/queueStore';
import { parseNumber } from '@/utils/linear/helpers';

export const QueueControls = () => {
  const valueInput = useQueueStore((s) => s.valueInput);
  const status = useQueueStore((s) => s.status);
  const speed = useQueueStore((s) => s.speed);
  const autoPlay = useQueueStore((s) => s.autoPlay);

  const setValueInput = useQueueStore((s) => s.setValueInput);
  const setSpeed = useQueueStore((s) => s.setSpeed);
  const setAutoPlay = useQueueStore((s) => s.setAutoPlay);
  const generateRandom = useQueueStore((s) => s.generateRandom);
  const resetStructure = useQueueStore((s) => s.resetStructure);
  const runEnqueue = useQueueStore((s) => s.runEnqueue);
  const runDequeue = useQueueStore((s) => s.runDequeue);
  const runFront = useQueueStore((s) => s.runFront);
  const runRear = useQueueStore((s) => s.runRear);
  const runClear = useQueueStore((s) => s.runClear);
  const play = useQueueStore((s) => s.play);
  const pause = useQueueStore((s) => s.pause);
  const resume = useQueueStore((s) => s.resume);
  const resetPlayback = useQueueStore((s) => s.resetPlayback);
  const stepForward = useQueueStore((s) => s.stepForward);
  const stepBackward = useQueueStore((s) => s.stepBackward);

  const busy = status === 'playing';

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
        resetStructure();
        toast.success('Queue reset');
      }}
      onStepForward={stepForward}
      onStepBackward={stepBackward}
      onSpeedChange={setSpeed}
      onAutoPlayChange={setAutoPlay}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
        <Input
          label="Value"
          placeholder="e.g. 12"
          value={valueInput}
          disabled={busy}
          onChange={(e) => setValueInput(e.target.value)}
        />
        <div className="flex flex-wrap gap-2">
          <QuickAction
            label="Enqueue"
            disabled={busy}
            onClick={() => {
              const parsed = parseNumber(valueInput, { min: -999, max: 999 });
              if (!parsed.ok) {
                toast.error(parsed.error);
                return;
              }
              runEnqueue(parsed.value);
            }}
          />
          <QuickAction
            label="Dequeue"
            disabled={busy}
            variant="danger"
            onClick={runDequeue}
          />
          <QuickAction label="Front" disabled={busy} onClick={runFront} />
          <QuickAction label="Rear" disabled={busy} onClick={runRear} />
          <QuickAction label="Clear" disabled={busy} variant="ghost" onClick={runClear} />
          <QuickAction
            label="Random"
            disabled={busy}
            variant="secondary"
            onClick={() => {
              generateRandom();
              toast.success('Random queue generated');
            }}
          />
        </div>
      </div>
    </PlaybackControls>
  );
};

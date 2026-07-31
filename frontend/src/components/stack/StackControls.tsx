import toast from 'react-hot-toast';
import { PlaybackControls, QuickAction } from '@/components/linear';
import { Input } from '@/components/ui';
import { useStackStore } from '@/store/stackStore';
import { parseNumber } from '@/utils/linear/helpers';

export const StackControls = () => {
  const valueInput = useStackStore((s) => s.valueInput);
  const status = useStackStore((s) => s.status);
  const speed = useStackStore((s) => s.speed);
  const autoPlay = useStackStore((s) => s.autoPlay);

  const setValueInput = useStackStore((s) => s.setValueInput);
  const setSpeed = useStackStore((s) => s.setSpeed);
  const setAutoPlay = useStackStore((s) => s.setAutoPlay);
  const generateRandom = useStackStore((s) => s.generateRandom);
  const resetStructure = useStackStore((s) => s.resetStructure);
  const runPush = useStackStore((s) => s.runPush);
  const runPop = useStackStore((s) => s.runPop);
  const runPeek = useStackStore((s) => s.runPeek);
  const runClear = useStackStore((s) => s.runClear);
  const play = useStackStore((s) => s.play);
  const pause = useStackStore((s) => s.pause);
  const resume = useStackStore((s) => s.resume);
  const resetPlayback = useStackStore((s) => s.resetPlayback);
  const stepForward = useStackStore((s) => s.stepForward);
  const stepBackward = useStackStore((s) => s.stepBackward);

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
        toast.success('Stack reset');
      }}
      onStepForward={stepForward}
      onStepBackward={stepBackward}
      onSpeedChange={setSpeed}
      onAutoPlayChange={setAutoPlay}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
        <Input
          label="Value"
          placeholder="e.g. 18"
          value={valueInput}
          disabled={busy}
          onChange={(e) => setValueInput(e.target.value)}
        />
        <div className="flex flex-wrap gap-2">
          <QuickAction
            label="Push"
            disabled={busy}
            onClick={() => {
              const parsed = parseNumber(valueInput, { min: -999, max: 999 });
              if (!parsed.ok) {
                toast.error(parsed.error);
                return;
              }
              runPush(parsed.value);
            }}
          />
          <QuickAction label="Pop" disabled={busy} variant="danger" onClick={runPop} />
          <QuickAction label="Peek" disabled={busy} onClick={runPeek} />
          <QuickAction label="Clear" disabled={busy} variant="ghost" onClick={runClear} />
          <QuickAction
            label="Random"
            disabled={busy}
            variant="secondary"
            onClick={() => {
              generateRandom();
              toast.success('Random stack generated');
            }}
          />
        </div>
      </div>
    </PlaybackControls>
  );
};

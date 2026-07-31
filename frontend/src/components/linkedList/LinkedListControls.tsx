import toast from 'react-hot-toast';
import {
  PlaybackControls,
  ValueIndexInputs,
  QuickAction,
} from '@/components/linear';
import { useLinkedListStore } from '@/store/linkedListStore';
import { parseIndex, parseNumber } from '@/utils/linear/helpers';

export const LinkedListControls = () => {
  const valueInput = useLinkedListStore((s) => s.valueInput);
  const indexInput = useLinkedListStore((s) => s.indexInput);
  const error = useLinkedListStore((s) => s.error);
  const status = useLinkedListStore((s) => s.status);
  const speed = useLinkedListStore((s) => s.speed);
  const autoPlay = useLinkedListStore((s) => s.autoPlay);
  const nodes = useLinkedListStore((s) => s.nodes);

  const setValueInput = useLinkedListStore((s) => s.setValueInput);
  const setIndexInput = useLinkedListStore((s) => s.setIndexInput);
  const setSpeed = useLinkedListStore((s) => s.setSpeed);
  const setAutoPlay = useLinkedListStore((s) => s.setAutoPlay);
  const generateRandom = useLinkedListStore((s) => s.generateRandom);
  const resetStructure = useLinkedListStore((s) => s.resetStructure);
  const runInsertHead = useLinkedListStore((s) => s.runInsertHead);
  const runInsertTail = useLinkedListStore((s) => s.runInsertTail);
  const runInsertIndex = useLinkedListStore((s) => s.runInsertIndex);
  const runDeleteValue = useLinkedListStore((s) => s.runDeleteValue);
  const runDeleteIndex = useLinkedListStore((s) => s.runDeleteIndex);
  const runSearch = useLinkedListStore((s) => s.runSearch);
  const runReverse = useLinkedListStore((s) => s.runReverse);
  const runClear = useLinkedListStore((s) => s.runClear);
  const play = useLinkedListStore((s) => s.play);
  const pause = useLinkedListStore((s) => s.pause);
  const resume = useLinkedListStore((s) => s.resume);
  const resetPlayback = useLinkedListStore((s) => s.resetPlayback);
  const stepForward = useLinkedListStore((s) => s.stepForward);
  const stepBackward = useLinkedListStore((s) => s.stepBackward);

  const busy = status === 'playing';

  const requireValue = () => {
    const parsed = parseNumber(valueInput, { min: -999, max: 999 });
    if (!parsed.ok) {
      toast.error(parsed.error);
      return null;
    }
    return parsed.value;
  };

  return (
    <PlaybackControls
      status={status}
      speed={speed}
      autoPlay={autoPlay}
      busy={busy && false}
      onPlay={play}
      onPause={pause}
      onResume={resume}
      onReset={() => {
        resetPlayback();
        resetStructure();
        toast.success('List reset');
      }}
      onStepForward={stepForward}
      onStepBackward={stepBackward}
      onSpeedChange={setSpeed}
      onAutoPlayChange={setAutoPlay}
    >
      <ValueIndexInputs
        value={valueInput}
        index={indexInput}
        onValueChange={setValueInput}
        onIndexChange={setIndexInput}
        valueError={error || undefined}
        disabled={busy}
      />

      <div className="flex flex-wrap gap-2">
        <QuickAction
          label="Insert Head"
          disabled={busy}
          onClick={() => {
            const v = requireValue();
            if (v !== null) runInsertHead(v);
          }}
        />
        <QuickAction
          label="Insert Tail"
          disabled={busy}
          onClick={() => {
            const v = requireValue();
            if (v !== null) runInsertTail(v);
          }}
        />
        <QuickAction
          label="Insert at Index"
          disabled={busy}
          onClick={() => {
            const v = requireValue();
            if (v === null) return;
            const idx = parseIndex(indexInput, nodes.length + 1);
            if (!idx.ok) {
              toast.error(idx.error);
              return;
            }
            runInsertIndex(v, idx.value);
          }}
        />
        <QuickAction
          label="Delete by Value"
          disabled={busy}
          variant="danger"
          onClick={() => {
            const v = requireValue();
            if (v !== null) runDeleteValue(v);
          }}
        />
        <QuickAction
          label="Delete by Index"
          disabled={busy}
          variant="danger"
          onClick={() => {
            const idx = parseIndex(indexInput, Math.max(nodes.length, 1));
            if (!idx.ok) {
              toast.error(idx.error);
              return;
            }
            if (nodes.length === 0) {
              toast.error('List is empty');
              return;
            }
            runDeleteIndex(idx.value);
          }}
        />
        <QuickAction
          label="Search"
          disabled={busy}
          onClick={() => {
            const v = requireValue();
            if (v !== null) runSearch(v);
          }}
        />
        <QuickAction
          label="Reverse"
          disabled={busy}
          variant="secondary"
          onClick={runReverse}
        />
        <QuickAction
          label="Clear List"
          disabled={busy}
          variant="ghost"
          onClick={runClear}
        />
        <QuickAction
          label="Random List"
          disabled={busy}
          variant="secondary"
          onClick={() => {
            generateRandom();
            toast.success('Random list generated');
          }}
        />
      </div>
    </PlaybackControls>
  );
};

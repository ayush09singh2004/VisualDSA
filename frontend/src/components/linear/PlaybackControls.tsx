import type { ReactNode } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import { Button, Card } from '@/components/ui';
import type { PlaybackStatus } from '@/utils/linear/types';

interface PlaybackControlsProps {
  status: PlaybackStatus;
  speed: number;
  autoPlay: boolean;
  busy?: boolean;
  onPlay: () => void;
  onPause: () => void;
  onResume: () => void;
  onReset: () => void;
  onStepForward: () => void;
  onStepBackward: () => void;
  onSpeedChange: (speed: number) => void;
  onAutoPlayChange: (value: boolean) => void;
  children?: ReactNode;
}

export const PlaybackControls = ({
  status,
  speed,
  autoPlay,
  busy = false,
  onPlay,
  onPause,
  onResume,
  onReset,
  onStepForward,
  onStepBackward,
  onSpeedChange,
  onAutoPlayChange,
  children,
}: PlaybackControlsProps) => {
  return (
    <Card glass className="space-y-4">
      {children}

      <div className="space-y-2">
        <label className="text-xs font-medium text-gray-400">
          Animation Speed: {speed}
        </label>
        <input
          type="range"
          min={1}
          max={100}
          value={speed}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
          className="w-full accent-primary"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {status !== 'playing' ? (
          <Button
            size="sm"
            disabled={busy}
            onClick={() => {
              if (status === 'paused') onResume();
              else onPlay();
            }}
          >
            <Play size={14} />
            {status === 'paused' ? 'Resume' : 'Play'}
          </Button>
        ) : (
          <Button size="sm" variant="outline" onClick={onPause}>
            <Pause size={14} />
            Pause
          </Button>
        )}

        <Button size="sm" variant="ghost" onClick={onReset}>
          <RotateCcw size={14} />
          Reset
        </Button>

        <Button size="sm" variant="ghost" onClick={onStepBackward}>
          <SkipBack size={14} />
          Step Back
        </Button>

        <Button
          size="sm"
          variant="ghost"
          disabled={status === 'finished'}
          onClick={onStepForward}
        >
          <SkipForward size={14} />
          Step Forward
        </Button>

        <label className="flex items-center gap-2 ml-auto text-xs text-gray-400 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={autoPlay}
            onChange={(e) => onAutoPlayChange(e.target.checked)}
            className="accent-primary"
          />
          Auto Play
        </label>
      </div>
    </Card>
  );
};

import { motion } from 'framer-motion';
import { cn } from '@/utils/helpers';
import type { SortStep } from '@/utils/sorting/types';

interface ArrayBarsProps {
  step: SortStep | null;
  fallbackArray: number[];
  compact?: boolean;
  className?: string;
}

const getBarColor = (
  index: number,
  step: SortStep | null
): string => {
  if (!step) return 'bg-primary/70';
  if (step.sorted.includes(index)) return 'bg-emerald-500';
  if (step.swapping.includes(index)) return 'bg-red-500';
  if (step.comparing.includes(index)) return 'bg-blue-500';
  if (step.pivot.includes(index)) return 'bg-amber-400';
  return 'bg-primary/60';
};

export const ArrayBars = ({
  step,
  fallbackArray,
  compact = false,
  className,
}: ArrayBarsProps) => {
  const array = step?.array ?? fallbackArray;
  const max = Math.max(...array, 1);

  return (
    <div
      className={cn(
        'flex items-end justify-center gap-[2px] sm:gap-1 w-full',
        compact ? 'h-36 sm:h-44' : 'h-52 sm:h-72 md:h-80',
        className
      )}
    >
      {array.map((value, index) => {
        const heightPct = (value / max) * 100;
        return (
          <motion.div
            key={`${index}-${array.length}`}
            layout
            initial={false}
            animate={{
              height: `${heightPct}%`,
              opacity: 1,
            }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className={cn(
              'relative flex-1 min-w-[3px] max-w-8 rounded-t-sm sm:rounded-t-md',
              getBarColor(index, step)
            )}
            title={`${value}`}
          >
            {!compact && array.length <= 40 && (
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] sm:text-[10px] text-gray-400 tabular-nums hidden sm:block">
                {value}
              </span>
            )}
          </motion.div>
        );
      })}
    </div>
  );
};

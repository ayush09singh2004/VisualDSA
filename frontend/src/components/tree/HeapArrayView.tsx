import { motion } from 'framer-motion';
import { cn } from '@/utils/helpers';
import type { TreeStep } from '@/utils/tree/types';

interface HeapArrayViewProps {
  array: number[];
  step?: TreeStep | null;
}

export const HeapArrayView = ({ array, step }: HeapArrayViewProps) => {
  const display = step?.heapArray ?? array;
  const highlighted = new Set(step?.heapHighlightIndices ?? []);

  return (
    <div className="flex flex-wrap gap-2">
      {display.length === 0 ? (
        <p className="text-sm text-gray-500">Array is empty</p>
      ) : (
        display.map((value, index) => (
          <motion.div
            key={`${index}-${value}-${display.length}`}
            layout
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              'w-12 h-12 rounded-xl border flex flex-col items-center justify-center',
              highlighted.has(index)
                ? 'border-primary bg-primary/15 text-primary'
                : 'border-white/10 bg-white/5 text-white'
            )}
          >
            <span className="text-sm font-bold tabular-nums">{value}</span>
            <span className="text-[9px] text-gray-500">[{index}]</span>
          </motion.div>
        ))
      )}
    </div>
  );
};

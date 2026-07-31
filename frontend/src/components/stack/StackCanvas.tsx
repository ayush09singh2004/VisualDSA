import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/helpers';
import type { StackStep } from '@/utils/stack/types';

interface StackCanvasProps {
  items: number[];
  step: StackStep | null;
}

export const StackCanvas = ({ items, step }: StackCanvasProps) => {
  const display = step?.items ?? items;
  // Visual stack: top of stack at the top of the column
  const visual = [...display].reverse();

  return (
    <div className="flex flex-col items-center gap-3 min-h-[320px]">
      <div className="text-xs font-semibold text-primary px-2 py-1 rounded-lg bg-primary/10 border border-primary/20">
        TOP
      </div>

      <div className="flex flex-col items-center gap-2 w-full max-w-xs flex-1 justify-start">
        <AnimatePresence mode="popLayout">
          {display.length === 0 ? (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm text-gray-500 py-8"
            >
              Stack is empty
            </motion.p>
          ) : (
            visual.map((value, visualIndex) => {
              const realIndex = display.length - 1 - visualIndex;
              const isTop = realIndex === display.length - 1;
              const highlighted =
                (step?.highlightTop && isTop) ||
                step?.animatingIndex === realIndex;

              return (
                <motion.div
                  key={`${realIndex}-${value}-${display.length}`}
                  layout
                  initial={{ opacity: 0, y: -24, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -30, scale: 0.85 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className={cn(
                    'w-full rounded-xl border px-4 py-3 text-center transition-colors',
                    highlighted
                      ? 'border-primary bg-primary/20 shadow-lg shadow-primary/20'
                      : 'border-white/10 bg-white/5'
                  )}
                >
                  <p className="text-lg font-bold text-white tabular-nums">
                    {value}
                  </p>
                  {isTop && (
                    <p className="text-[10px] text-primary mt-0.5 font-medium">
                      ← top
                    </p>
                  )}
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>

      <div className="w-full max-w-xs h-2 rounded-b-xl bg-white/10 border border-white/10" />
      <p className="text-[10px] text-gray-500 uppercase tracking-wider">Base</p>
    </div>
  );
};

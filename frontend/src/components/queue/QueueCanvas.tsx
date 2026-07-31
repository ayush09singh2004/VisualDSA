import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/helpers';
import type { QueueStep } from '@/utils/queue/types';

interface QueueCanvasProps {
  items: number[];
  step: QueueStep | null;
}

export const QueueCanvas = ({ items, step }: QueueCanvasProps) => {
  const display = step?.items ?? items;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-emerald-400 px-2 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
          FRONT
        </span>
        <span className="font-semibold text-amber-400 px-2 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20">
          REAR
        </span>
      </div>

      <div className="overflow-x-auto">
        <div className="flex items-center gap-2 sm:gap-3 min-h-[120px] px-1">
          <AnimatePresence mode="popLayout">
            {display.length === 0 ? (
              <motion.p
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-sm text-gray-500 px-4"
              >
                Queue is empty
              </motion.p>
            ) : (
              display.map((value, index) => {
                const isFront = index === 0;
                const isRear = index === display.length - 1;
                const highlighted =
                  (step?.highlightFront && isFront) ||
                  (step?.highlightRear && isRear) ||
                  step?.animatingIndex === index;

                return (
                  <motion.div
                    key={`${index}-${value}-${display.length}`}
                    layout
                    initial={{ opacity: 0, x: 24, scale: 0.9 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -24, scale: 0.85 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    className={cn(
                      'shrink-0 rounded-2xl border px-5 py-4 min-w-[72px] text-center transition-colors',
                      highlighted
                        ? isFront && step?.highlightFront
                          ? 'border-emerald-500/50 bg-emerald-500/15 shadow-lg shadow-emerald-500/10'
                          : isRear && step?.highlightRear
                            ? 'border-amber-500/50 bg-amber-500/15 shadow-lg shadow-amber-500/10'
                            : 'border-primary bg-primary/15'
                        : 'border-white/10 bg-white/5'
                    )}
                  >
                    <p className="text-lg font-bold text-white tabular-nums">
                      {value}
                    </p>
                    <p className="text-[10px] text-gray-500 mt-1">
                      {isFront && isRear
                        ? 'front & rear'
                        : isFront
                          ? 'front'
                          : isRear
                            ? 'rear'
                            : `i=${index}`}
                    </p>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

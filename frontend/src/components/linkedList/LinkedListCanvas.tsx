import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/utils/helpers';
import type { LinkedListStep, ListNode } from '@/utils/linkedList/types';

interface LinkedListCanvasProps {
  nodes: ListNode[];
  step: LinkedListStep | null;
}

export const LinkedListCanvas = ({ nodes, step }: LinkedListCanvasProps) => {
  const display = step?.nodes ?? nodes;

  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex items-center gap-2 sm:gap-3 min-h-[140px] px-1">
        <div className="shrink-0 text-xs font-semibold text-primary px-2 py-1 rounded-lg bg-primary/10 border border-primary/20">
          HEAD
        </div>

        <AnimatePresence mode="popLayout">
          {display.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm text-gray-500 px-4"
            >
              NULL (empty list)
            </motion.div>
          ) : (
            display.map((node, index) => {
              const highlighted = step?.highlight.includes(index);
              const creating = step?.creating === index;
              const deleting = step?.deleting === index;
              const isPointerFrom = step?.pointerFrom === index;

              return (
                <motion.div
                  key={node.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8, y: -12 }}
                  animate={{
                    opacity: deleting ? 0.35 : 1,
                    scale: creating ? 1.05 : 1,
                    y: 0,
                  }}
                  exit={{ opacity: 0, scale: 0.8, x: -20 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                  className="flex items-center gap-2 sm:gap-3"
                >
                  <div
                    className={cn(
                      'rounded-2xl border px-3 py-3 sm:px-4 min-w-[88px] text-center transition-colors',
                      highlighted || creating
                        ? 'border-primary bg-primary/15 shadow-lg shadow-primary/20'
                        : deleting
                          ? 'border-red-500/50 bg-red-500/10'
                          : 'border-white/10 bg-white/5'
                    )}
                  >
                    <p className="text-[10px] uppercase tracking-wider text-gray-500 mb-1">
                      Value
                    </p>
                    <p className="text-lg font-bold text-white tabular-nums">
                      {node.value}
                    </p>
                    <div className="mt-2 pt-2 border-t border-white/10">
                      <p className="text-[10px] text-gray-500">Next</p>
                      <p className="text-xs text-primary font-medium">
                        {index === display.length - 1 ? 'NULL' : '→'}
                      </p>
                    </div>
                  </div>

                  {index < display.length - 1 && (
                    <ArrowRight
                      size={18}
                      className={cn(
                        'shrink-0 transition-colors',
                        isPointerFrom ? 'text-amber-400' : 'text-gray-600'
                      )}
                    />
                  )}
                </motion.div>
              );
            })
          )}
        </AnimatePresence>

        {display.length > 0 && (
          <>
            <ArrowRight size={18} className="text-gray-600 shrink-0" />
            <div className="shrink-0 text-xs font-semibold text-gray-500 px-2 py-1 rounded-lg bg-white/5 border border-white/10">
              NULL
            </div>
          </>
        )}
      </div>
    </div>
  );
};

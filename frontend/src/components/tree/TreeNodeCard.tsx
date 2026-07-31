import { motion } from 'framer-motion';
import { cn } from '@/utils/helpers';

interface TreeNodeCardProps {
  id: string;
  value: number;
  x: number;
  y: number;
  highlighted?: boolean;
  onPath?: boolean;
  comparing?: boolean;
  inserting?: boolean;
  deleting?: boolean;
}

const NODE_SIZE = 48;

export const TreeNodeCard = ({
  value,
  x,
  y,
  highlighted,
  onPath,
  comparing,
  inserting,
  deleting,
}: TreeNodeCardProps) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{
        opacity: deleting ? 0.4 : 1,
        scale: inserting ? 1.1 : 1,
        x: x - NODE_SIZE / 2,
        y: y - NODE_SIZE / 2,
      }}
      exit={{ opacity: 0, scale: 0.5 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className={cn(
        'absolute flex items-center justify-center rounded-full border-2 text-sm font-bold tabular-nums shadow-lg',
        highlighted || inserting
          ? 'border-primary bg-primary text-white shadow-primary/30'
          : comparing
            ? 'border-amber-400 bg-amber-400/20 text-amber-200'
            : onPath
              ? 'border-accent bg-accent/20 text-white'
              : deleting
                ? 'border-red-500 bg-red-500/20 text-red-300'
                : 'border-white/20 bg-surface-elevated text-white'
      )}
      style={{ width: NODE_SIZE, height: NODE_SIZE }}
    >
      {value}
    </motion.div>
  );
};

export const NODE_RADIUS = NODE_SIZE / 2;

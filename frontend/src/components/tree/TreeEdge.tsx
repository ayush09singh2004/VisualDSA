import { motion } from 'framer-motion';
import { cn } from '@/utils/helpers';

interface TreeEdgeProps {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  active?: boolean;
}

export const TreeEdge = ({ x1, y1, x2, y2, active }: TreeEdgeProps) => {
  return (
    <motion.line
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 0.25 }}
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      className={cn(active ? 'stroke-primary' : 'stroke-white/20')}
      strokeWidth={active ? 2.5 : 1.75}
      strokeLinecap="round"
    />
  );
};

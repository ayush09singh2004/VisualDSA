import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpDown,
  Link2,
  Layers,
  ListOrdered,
  GitFork,
  Network,
  Triangle,
  Share2,
  Map,
  type LucideIcon,
} from 'lucide-react';
import { Card } from '@/components/ui';
import type { AlgorithmCard } from '@/types';

const iconMap: Record<string, LucideIcon> = {
  ArrowUpDown,
  Link: Link2,
  Layers,
  ListOrdered,
  GitFork,
  Network,
  Triangle,
  Share2,
  Map,
};

interface AlgorithmCardItemProps {
  algorithm: AlgorithmCard;
  index?: number;
}

export const AlgorithmCardItem = ({
  algorithm,
  index = 0,
}: AlgorithmCardItemProps) => {
  const Icon = iconMap[algorithm.icon] || ArrowUpDown;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link to={algorithm.path}>
        <Card hover className="h-full group">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
            style={{ backgroundColor: `${algorithm.color}20` }}
          >
            <Icon size={22} style={{ color: algorithm.color }} />
          </div>
          <h3 className="text-base font-semibold text-white mb-2 group-hover:text-primary transition-colors">
            {algorithm.title}
          </h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            {algorithm.description}
          </p>
        </Card>
      </Link>
    </motion.div>
  );
};

import { motion } from 'framer-motion';
import { Construction } from 'lucide-react';
import { Card } from '@/components/ui';
import { ALGORITHM_CARDS } from '@/utils/constants';
import type { AlgorithmType } from '@/types';

interface PlaceholderPageProps {
  algorithmId: AlgorithmType;
}

export const PlaceholderPage = ({ algorithmId }: PlaceholderPageProps) => {
  const algorithm = ALGORITHM_CARDS.find((a) => a.id === algorithmId);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-center min-h-[60vh]"
    >
      <Card glass padding="lg" className="max-w-lg w-full text-center">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <Construction size={28} className="text-primary" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">
          {algorithm?.title || 'Visualizer'}
        </h1>
        <p className="text-lg text-primary font-medium mb-4">
          Coming in Phase 2
        </p>
        <p className="text-sm text-gray-400 leading-relaxed">
          {algorithm?.description ||
            'This visualizer is under development and will be available soon.'}
        </p>
      </Card>
    </motion.div>
  );
};

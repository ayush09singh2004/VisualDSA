import { motion } from 'framer-motion';
import { ALGORITHM_CARDS } from '@/utils/constants';
import { AlgorithmCardItem } from '@/components/dashboard/AlgorithmCardItem';

export const AlgorithmsPage = () => {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
        Algorithms
      </h1>
      <p className="text-gray-400 mb-8">
        Browse all available algorithm visualizers.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {ALGORITHM_CARDS.map((algo, i) => (
          <AlgorithmCardItem key={algo.id} algorithm={algo} index={i} />
        ))}
      </div>
    </motion.div>
  );
};

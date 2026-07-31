import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Bookmark } from 'lucide-react';
import { ALGORITHM_CARDS } from '@/utils/constants';
import { AlgorithmCardItem } from '@/components/dashboard/AlgorithmCardItem';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui';

export const DashboardPage = () => {
  const { user } = useAuthStore();

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            Welcome back, {user?.name?.split(' ')[0] || 'Learner'}
          </h1>
          <p className="text-gray-400">
            Choose an algorithm visualizer, or open your saved work anytime.
          </p>
        </div>
        <Link to="/saved">
          <Button variant="outline" size="sm">
            <Bookmark size={14} />
            Saved Visualizations
          </Button>
        </Link>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {ALGORITHM_CARDS.map((algo, i) => (
          <AlgorithmCardItem key={algo.id} algorithm={algo} index={i} />
        ))}
      </div>
    </div>
  );
};

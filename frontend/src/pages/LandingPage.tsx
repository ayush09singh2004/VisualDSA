import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Code2,
  Zap,
  Eye,
  BookOpen,
  ArrowRight,
  ExternalLink,
  Play,
} from 'lucide-react';
import { Button, Card } from '@/components/ui';
import { ALGORITHM_CARDS } from '@/utils/constants';
import { AlgorithmCardItem } from '@/components/dashboard/AlgorithmCardItem';
import { useAuthStore } from '@/store/authStore';

const features = [
  {
    icon: Eye,
    title: 'Visual Learning',
    description:
      'Watch algorithms come alive with step-by-step animations that make complex concepts crystal clear.',
  },
  {
    icon: Zap,
    title: 'Interactive Controls',
    description:
      'Pause, rewind, and control the speed of every visualization. Learn at your own pace.',
  },
  {
    icon: BookOpen,
    title: 'Comprehensive Coverage',
    description:
      'From sorting to pathfinding — explore 9+ core DSA topics with dedicated visualizers.',
  },
  {
    icon: Code2,
    title: 'Save & Revisit',
    description:
      'Save your custom inputs and visualizations to revisit and share your learning progress.',
  },
];

export const LandingPage = () => {
  const { isAuthenticated } = useAuthStore();
  const ctaLink = isAuthenticated ? '/dashboard' : '/register';

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/15 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent" />
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-primary text-sm font-medium mb-8">
              <Play size={14} />
              Interactive DSA Visualizer
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6">
              Visual
              <span className="gradient-text">DSA</span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-300 font-medium mb-4 max-w-2xl mx-auto">
              Interactive Data Structures & Algorithms Visualizer
            </p>
            <p className="text-base sm:text-lg text-gray-400 mb-10 max-w-xl mx-auto">
              Master DSA through beautiful, interactive visualizations. See how
              algorithms work — one step at a time.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to={ctaLink}>
                <Button size="lg" className="min-w-[180px]">
                  Get Started
                  <ArrowRight size={18} />
                </Button>
              </Link>
              <Link to={isAuthenticated ? '/algorithms' : '/login'}>
                <Button variant="outline" size="lg" className="min-w-[180px]">
                  Explore Algorithms
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Why VisualDSA?
            </h2>
            <p className="text-gray-400 max-w-lg mx-auto">
              Designed for learners who want to truly understand algorithms, not
              just memorize them.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card hover className="h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon size={22} className="text-primary" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Algorithm Categories Preview */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Algorithm Categories
            </h2>
            <p className="text-gray-400 max-w-lg mx-auto">
              Explore our growing library of interactive algorithm visualizers.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ALGORITHM_CARDS.slice(0, 6).map((algo, i) => (
              <AlgorithmCardItem key={algo.id} algorithm={algo} index={i} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to={isAuthenticated ? '/dashboard' : '/register'}>
              <Button variant="outline">
                View All Algorithms
                <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Card
              glass
              padding="lg"
              className="text-center relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10" />
              <div className="relative">
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Ready to start learning?
                </h2>
                <p className="text-gray-400 mb-8 max-w-md mx-auto">
                  Join VisualDSA and transform the way you understand data
                  structures and algorithms.
                </p>
                <Link to={ctaLink}>
                  <Button size="lg">
                    {isAuthenticated ? 'Go to Dashboard' : 'Create Free Account'}
                    <ArrowRight size={18} />
                  </Button>
                </Link>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Code2 size={14} className="text-white" />
              </div>
              <span className="text-sm font-bold text-white">
                Visual<span className="text-primary">DSA</span>
              </span>
            </div>
            <p className="text-sm text-gray-500">
              &copy; {new Date().getFullYear()} VisualDSA. Built for learners.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <ExternalLink size={18} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

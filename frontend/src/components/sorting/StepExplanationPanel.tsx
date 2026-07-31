import { MessageSquare } from 'lucide-react';
import { Card } from '@/components/ui';
import { useSortingStore } from '@/store/sortingStore';

export const StepExplanationPanel = () => {
  const steps = useSortingStore((s) => s.steps);
  const currentStep = useSortingStore((s) => s.currentStep);
  const explanation =
    steps[currentStep]?.explanation ||
    'Generate an array and press Play to begin.';

  return (
    <Card glass>
      <div className="flex items-center gap-2 mb-3">
        <MessageSquare size={16} className="text-primary" />
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
          Step Explanation
        </h3>
      </div>
      <p className="text-sm sm:text-base text-white leading-relaxed min-h-[3rem]">
        {explanation}
      </p>
    </Card>
  );
};

import { MessageSquare } from 'lucide-react';
import { Card } from '@/components/ui';

interface StepExplanationPanelProps {
  explanation: string;
}

export const StepExplanationPanel = ({
  explanation,
}: StepExplanationPanelProps) => {
  return (
    <Card glass>
      <div className="flex items-center gap-2 mb-3">
        <MessageSquare size={16} className="text-primary" />
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
          Step Explanation
        </h3>
      </div>
      <p className="text-sm sm:text-base text-white leading-relaxed min-h-[3rem]">
        {explanation || 'Perform an operation to begin.'}
      </p>
    </Card>
  );
};

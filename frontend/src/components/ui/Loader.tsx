import { Spinner } from './Spinner';
import { cn } from '@/utils/helpers';

interface LoaderProps {
  fullScreen?: boolean;
  text?: string;
  className?: string;
}

export const Loader = ({
  fullScreen = false,
  text = 'Loading...',
  className,
}: LoaderProps) => {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-4',
        fullScreen && 'fixed inset-0 z-50 bg-surface/80 backdrop-blur-sm',
        !fullScreen && 'py-20',
        className
      )}
    >
      <Spinner size="lg" />
      {text && <p className="text-sm text-gray-400">{text}</p>}
    </div>
  );
};

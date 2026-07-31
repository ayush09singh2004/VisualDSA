import { cn } from '@/utils/helpers';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
}

export const Skeleton = ({
  className,
  variant = 'rectangular',
  width,
  height,
}: SkeletonProps) => {
  return (
    <div
      className={cn(
        'animate-pulse bg-white/5',
        variant === 'text' && 'h-4 rounded-md',
        variant === 'circular' && 'rounded-full',
        variant === 'rectangular' && 'rounded-xl',
        className
      )}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
};

export const SkeletonCard = () => (
  <div className="glass rounded-2xl border border-white/10 p-6 space-y-4">
    <Skeleton variant="circular" width={48} height={48} />
    <Skeleton variant="text" className="w-3/4" />
    <Skeleton variant="text" className="w-full" />
    <Skeleton variant="text" className="w-1/2" />
  </div>
);

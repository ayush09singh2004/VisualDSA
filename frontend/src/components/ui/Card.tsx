import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/helpers';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hover?: boolean;
  glass?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddingStyles = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export const Card = ({
  children,
  className,
  hover = false,
  glass = true,
  padding = 'md',
  ...props
}: CardProps) => {
  return (
    <div
      className={cn(
        'rounded-2xl border border-white/10',
        glass && 'glass',
        !glass && 'bg-surface-elevated',
        hover &&
          'transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 cursor-pointer',
        paddingStyles[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

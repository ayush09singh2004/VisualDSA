import type { ReactNode } from 'react';
import { Input, Button } from '@/components/ui';

interface ValueIndexInputsProps {
  value: string;
  index: string;
  onValueChange: (v: string) => void;
  onIndexChange: (v: string) => void;
  valueError?: string;
  indexError?: string;
  disabled?: boolean;
  showIndex?: boolean;
  actions?: ReactNode;
}

export const ValueIndexInputs = ({
  value,
  index,
  onValueChange,
  onIndexChange,
  valueError,
  indexError,
  disabled,
  showIndex = true,
  actions,
}: ValueIndexInputsProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 items-end">
      <Input
        label="Value"
        placeholder="e.g. 25"
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        error={valueError}
        disabled={disabled}
      />
      {showIndex && (
        <Input
          label="Index"
          placeholder="e.g. 2"
          value={index}
          onChange={(e) => onIndexChange(e.target.value)}
          error={indexError}
          disabled={disabled}
        />
      )}
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
};

interface QuickActionProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
}

export const QuickAction = ({
  label,
  onClick,
  disabled,
  variant = 'outline',
}: QuickActionProps) => (
  <Button size="sm" variant={variant} disabled={disabled} onClick={onClick}>
    {label}
  </Button>
);

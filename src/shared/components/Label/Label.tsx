import type { ComponentProps } from 'react';
import { cn } from '../../utils/cn';

export const Label = ({ className, ...props }: ComponentProps<'label'>) => (
  <label
    data-slot="label"
    className={cn(
      'text-foreground text-sm leading-none font-medium select-none peer-disabled:cursor-not-allowed peer-disabled:opacity-50 peer-data-disabled:cursor-not-allowed peer-data-disabled:opacity-50',
      className,
    )}
    {...props}
  />
);

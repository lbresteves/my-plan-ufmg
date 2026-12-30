import type { ComponentProps } from 'react';
import { cn } from '../../utils/cn';

export const Card = ({ className, ...props }: ComponentProps<'div'>) => (
  <div
    className={cn(
      'border-border bg-card text-card-foreground flex flex-col gap-6 rounded-xl border p-6 shadow-sm',
      className,
    )}
    {...props}
  />
);

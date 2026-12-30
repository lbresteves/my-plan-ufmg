import { Pressable } from '@shared/components';
import { styled } from '@shared/utils';

export const DayButton = styled(
  Pressable,
  'border-border rounded-full border px-2.5 py-1 text-xs font-medium transition-colors',
  {
    variants: {
      isActive: {
        true: 'border-foreground bg-foreground text-background',
        false: 'bg-background text-muted-foreground hover:text-foreground',
      },
    },
  },
);

import { styled } from '../../utils/styled';

export const Chip = styled('span', 'inline-flex w-fit items-center rounded-full px-2 py-0.5 text-xs font-medium', {
  variants: {
    tone: {
      neutral: 'bg-foreground/8 text-foreground',
      brand: 'bg-brand-soft text-brand-soft-foreground',
      warning: 'bg-warning-soft text-warning',
    },
  },
  defaultVariants: { tone: 'neutral' },
});

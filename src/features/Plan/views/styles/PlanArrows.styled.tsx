import { styled } from '@shared/utils';

export const ArrowCanvas = styled('svg', 'pointer-events-none absolute inset-0 size-full overflow-visible');

export const ArrowPath = styled('path', 'fill-none transition-opacity', {
  variants: {
    look: {
      quiet: 'stroke-arrow opacity-50',
      faded: 'stroke-arrow opacity-10',
      active: 'stroke-foreground stroke-2',
      broken: 'stroke-warning stroke-2',
    },
  },
});

export const ArrowHead = styled('path', '', {
  variants: { look: { quiet: 'fill-arrow', active: 'fill-foreground', broken: 'fill-warning' } },
});

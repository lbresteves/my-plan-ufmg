import { Pressable, ViewContent } from '@shared/components';
import { styled } from '@shared/utils';

export const MapContainer = styled(ViewContent, 'relative');

export const RowBox = styled(ViewContent, 'border-border border-b px-3 pt-6 pb-4 transition-colors last:border-b-0', {
  variants: {
    drop: {
      idle: '',
      allowed: 'bg-success/5',
      problem: 'bg-warning-soft/60',
      locked: 'opacity-50',
    },
    isOver: { true: 'outline-foreground/40 outline-2 -outline-offset-2 outline-dashed' },
  },
});

export const RowHeader = styled(ViewContent, 'w-28 shrink-0');
export const RowCards = styled(ViewContent, 'gap-y-6');
export const RowFooter = styled(ViewContent, 'pl-32');

export const AddCardButton = styled(
  Pressable,
  'text-muted-foreground hover:border-brand hover:text-brand border-border bg-card relative z-10 min-h-24 w-12 rounded-md border border-dashed transition-colors',
);

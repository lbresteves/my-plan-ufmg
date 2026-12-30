import { Card, Pressable, ViewContent } from '@shared/components';
import { styled } from '@shared/utils';

export const PanelCard = styled(Card, 'gap-2 p-4 transition-shadow', {
  variants: { isDropTarget: { true: 'ring-foreground/40 ring-2' } },
});

export const DayHeaders = styled(ViewContent, 'ml-12 grid grid-cols-6 text-center');
export const PanelBody = styled(ViewContent, 'h-168');
export const HourColumn = styled(ViewContent, 'relative w-12 shrink-0');
export const HourLabel = styled('span', 'text-muted-foreground absolute right-2 -translate-y-1/2 text-xs');
export const DayGrid = styled(ViewContent, 'relative grid flex-1 grid-cols-6');
export const HourLine = styled(ViewContent, 'border-border absolute inset-x-0 border-t');
export const DayColumn = styled(ViewContent, 'border-border relative border-l');

export const BlockBox = styled(
  ViewContent,
  'border-border absolute overflow-hidden rounded-sm border py-1 pr-1 pl-3 shadow-xs',
  {
    variants: {
      isConflict: {
        true: 'border-card bg-destructive text-brand-foreground',
        false: 'bg-secondary text-foreground',
      },
      isPreview: { true: 'border-foreground border-dashed opacity-75' },
    },
  },
);

export const BlockRemove = styled(
  Pressable,
  'absolute top-0.5 right-0.5 size-5 rounded-full *:size-3.5 hover:bg-black/15',
);

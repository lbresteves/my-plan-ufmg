import { ViewContent } from '@shared/components';
import { styled } from '@shared/utils';
import { RowBox } from './PlanMap.styled';

// Same drop colors as the map
export const ListRow = styled(RowBox, 'p-4');

export const ItemBox = styled(ViewContent, 'border-border relative overflow-hidden rounded-md border pr-2 pl-4', {
  variants: {
    tone: {
      high: 'bg-tone-high',
      passed: 'bg-tone-passed',
      failed: 'bg-tone-failed',
      exempt: 'bg-tone-exempt',
      withdrawn: 'bg-card border-dashed',
      planned: 'bg-tone-planned',
    },
    isMovable: { true: 'cursor-grab active:cursor-grabbing' },
    isSelected: { true: 'ring-foreground ring-2' },
  },
});

export const ItemButton = styled(
  ViewContent,
  'focus-visible:ring-ring min-w-0 rounded-sm py-2.5 outline-none focus-visible:ring-2',
  { variants: { isMovable: { false: 'cursor-pointer' } } },
);

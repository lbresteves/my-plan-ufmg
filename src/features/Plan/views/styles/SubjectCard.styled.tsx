import { Pressable, Typography, ViewContent } from '@shared/components';
import { styled } from '@shared/utils';

export const CardBox = styled(
  ViewContent,
  'group border-border focus-visible:ring-ring relative z-10 min-h-24 w-38 shrink-0 cursor-pointer overflow-hidden rounded-md border py-2 pr-2 pl-4 shadow-xs transition outline-none hover:shadow-md focus-visible:ring-2',
  {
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
      isFaded: { true: 'opacity-30' },
      isSlot: { true: 'cursor-default border-dashed' },
    },
  },
);

export const SubjectName = styled(Typography, 'line-clamp-3 leading-snug font-medium');
export const GroupName = styled(Typography, 'line-clamp-2 leading-tight italic');
export const CardFooter = styled(ViewContent, 'mt-auto pt-1');

export const RemoveButton = styled(
  Pressable,
  'bg-card text-muted-foreground hover:text-destructive absolute top-1 right-1 size-6 rounded-full opacity-0 shadow-sm transition-opacity *:size-3.5 group-focus-within:opacity-100 group-hover:opacity-100',
);

export const WarningIcon = styled('span', 'text-warning *:size-4');

import { Card, ViewContent } from '@shared/components';
import { styled } from '@shared/utils';

export const CatalogCard = styled(Card, 'sticky top-4 h-fit w-90 shrink-0 gap-3 p-4');
export const CatalogList = styled(ViewContent, 'max-h-168 overflow-y-auto pr-1');
export const SubjectBox = styled(
  ViewContent,
  'border-border relative shrink-0 overflow-hidden rounded-md border p-3 pl-5',
);

export const SectionBox = styled(
  ViewContent,
  'border-border bg-background hover:border-foreground/40 focus-visible:ring-ring cursor-grab rounded-sm border px-3 py-2 transition outline-none focus-visible:ring-2 active:cursor-grabbing',
  {
    variants: {
      isChosen: { true: 'border-foreground bg-foreground text-background hover:border-foreground' },
      isConflict: { true: 'border-destructive text-destructive' },
    },
  },
);

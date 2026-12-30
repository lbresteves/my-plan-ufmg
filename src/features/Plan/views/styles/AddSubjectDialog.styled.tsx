import { ViewContent } from '@shared/components';
import { styled } from '@shared/utils';

export const FilterGrid = styled(ViewContent, 'grid grid-cols-3 gap-2');
export const ResultList = styled(ViewContent, 'h-80 overflow-y-auto pr-1');
export const ResultItem = styled(
  ViewContent,
  'border-border relative shrink-0 overflow-hidden rounded-md border p-3 pl-5',
);

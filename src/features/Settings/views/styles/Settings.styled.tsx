import { ViewContent } from '@shared/components';
import { styled } from '@shared/utils';

export const FieldGrid = styled(ViewContent, 'grid grid-cols-2 gap-4 lg:grid-cols-4');
export const GroupRow = styled(ViewContent, 'grid grid-cols-[2fr_1fr_1fr_1fr_auto] items-end gap-3');
export const SlotRow = styled(ViewContent, 'grid grid-cols-[1fr_3fr_1fr_auto] items-end gap-3');
export const SubjectRow = styled(
  ViewContent,
  'border-border relative shrink-0 overflow-hidden rounded-md border p-3 pl-5',
);
export const SubjectList = styled(ViewContent, 'max-h-160 overflow-y-auto pr-1');
export const ColorInput = styled(
  'input',
  'border-border h-10 w-14 cursor-pointer rounded-sm border bg-transparent p-1',
);
export const FileInput = styled('input', 'sr-only');

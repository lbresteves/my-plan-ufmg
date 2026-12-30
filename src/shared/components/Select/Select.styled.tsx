import { styled } from '../../utils/styled';

// The browser's own select: accessible and enough for short lists
export const SelectField = styled(
  'select',
  'border-input bg-background text-foreground focus-visible:ring-ring h-10 w-full min-w-0 cursor-pointer rounded-md border px-3 text-sm outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50',
);

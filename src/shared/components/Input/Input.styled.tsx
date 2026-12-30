import { styled } from '../../utils/styled';
import { Pressable } from '../Pressable/Pressable';
import { ViewContent } from '../ViewContent/ViewContent';

export const InputContainer = styled(ViewContent, 'relative w-full');

export const InputField = styled(
  'input',
  'border-input bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-ring aria-invalid:border-destructive flex h-10 w-full min-w-0 rounded-md border px-3 py-2 text-sm transition-colors outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      hasLeftIcon: { true: 'pl-9' },
      hasRightIcon: { true: 'pr-10' },
    },
  },
);

export const LeftIconContainer = styled(
  ViewContent,
  'text-muted-foreground pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 *:size-4',
);

export const RightIconButton = styled(
  Pressable,
  'text-muted-foreground hover:text-foreground absolute top-1/2 right-2 size-6 -translate-y-1/2 rounded-sm *:size-4',
);

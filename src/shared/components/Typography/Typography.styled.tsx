import type { HTMLAttributes } from 'react';
import { styled } from '../../utils/styled';

export type TTypographyTag = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';

interface ITextElementProps extends Omit<HTMLAttributes<HTMLElement>, 'color'> {
  as?: TTypographyTag;
}

const TextElement = ({ as: Tag = 'p', ...props }: ITextElementProps) => <Tag {...props} />;

export const TypographyText = styled(TextElement, '', {
  variants: {
    variant: {
      title: 'text-2xl font-semibold tracking-tight',
      subtitle: 'text-lg font-semibold',
      body: 'text-sm',
      label: 'text-sm font-medium',
      caption: 'text-xs',
    },
    color: {
      default: 'text-foreground',
      muted: 'text-muted-foreground',
      primary: 'text-primary',
      destructive: 'text-destructive',
      inherit: 'text-inherit',
    },
    align: { left: 'text-left', center: 'text-center', right: 'text-right' },
    truncate: { true: 'truncate' },
  },
  defaultVariants: { variant: 'body', color: 'default' },
});

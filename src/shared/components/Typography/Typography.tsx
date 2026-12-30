import type { ComponentProps } from 'react';
import { TypographyText, type TTypographyTag } from './Typography.styled';

export interface ITypographyProps extends ComponentProps<typeof TypographyText> {
  as?: TTypographyTag;
}

type TTypographyVariant = NonNullable<ITypographyProps['variant']>;

const TAG_BY_VARIANT: Record<TTypographyVariant, TTypographyTag> = {
  title: 'h1',
  subtitle: 'h2',
  body: 'p',
  label: 'span',
  caption: 'span',
};

export const Typography = ({ variant, as, ...props }: ITypographyProps) => (
  <TypographyText variant={variant} as={as ?? TAG_BY_VARIANT[variant ?? 'body']} {...props} />
);

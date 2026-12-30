import type { HTMLAttributes, Ref } from 'react';
import { cn } from '../../utils/cn';
import { layoutVariants, splitLayoutProps, type TLayoutProps } from '../../utils/layoutVariants';

type TViewContentElement =
  'div' | 'section' | 'article' | 'header' | 'footer' | 'main' | 'aside' | 'nav' | 'ul' | 'ol' | 'li' | 'form';

export interface IViewContentProps extends HTMLAttributes<HTMLElement>, TLayoutProps {
  as?: TViewContentElement;
  noValidate?: boolean;
  ref?: Ref<HTMLElement>;
}

export const ViewContent = ({ as: Tag = 'div', className, ...props }: IViewContentProps) => {
  const { layout, rest } = splitLayoutProps(props);

  return <Tag className={cn(layoutVariants(layout), className)} {...(rest as HTMLAttributes<HTMLElement>)} />;
};

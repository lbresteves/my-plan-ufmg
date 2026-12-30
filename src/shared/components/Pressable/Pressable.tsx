import type { ButtonHTMLAttributes, Ref } from 'react';
import { cn } from '../../utils/cn';
import { layoutVariants, splitLayoutProps, type TLayoutProps } from '../../utils/layoutVariants';
import { PressableButton } from './Pressable.styled';

export interface IPressableProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'>, TLayoutProps {
  onPress?: ButtonHTMLAttributes<HTMLButtonElement>['onClick'];
  ref?: Ref<HTMLButtonElement>;
}

export const Pressable = ({ className, onPress, type = 'button', ...props }: IPressableProps) => {
  const { layout, rest } = splitLayoutProps(props);

  return <PressableButton type={type} onClick={onPress} className={cn(layoutVariants(layout), className)} {...rest} />;
};

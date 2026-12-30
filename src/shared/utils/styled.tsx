import type { ComponentProps, ElementType } from 'react';
import { cva } from 'class-variance-authority';
import { cn } from './cn';

type TVariantSchema = Record<string, Record<string, string>>;

type TStringToBoolean<T> = T extends 'true' | 'false' ? boolean : T;

type TVariantProps<V extends TVariantSchema> = {
  [K in keyof V]?: TStringToBoolean<keyof V[K]>;
};

interface IStyledConfig<V extends TVariantSchema> {
  variants?: V;
  defaultVariants?: TVariantProps<V>;
}

/**
 * Creates a component with Tailwind classes, for the screens' `.styled.tsx` files.
 *
 * export const ItemContainer = styled(Pressable, 'rounded-xl p-3', {
 *   variants: { isSelected: { true: 'bg-primary/40', false: 'bg-card' } },
 * });
 *
 * Variant props are consumed here and never reach the DOM.
 */
export const styled = <T extends ElementType, V extends TVariantSchema = Record<never, never>>(
  Component: T,
  base: string,
  config?: IStyledConfig<V>,
) => {
  const getClasses = cva(base, config as never);
  const variantKeys = Object.keys(config?.variants ?? {});

  const StyledComponent = ({ className, ...props }: ComponentProps<T> & TVariantProps<V>) => {
    const variantProps: Record<string, unknown> = {};
    const forwardedProps: Record<string, unknown> = {};

    Object.entries(props).forEach(([key, value]) => {
      if (variantKeys.includes(key)) variantProps[key] = value;
      else forwardedProps[key] = value;
    });

    const Tag = Component as ElementType;
    return <Tag className={cn(getClasses(variantProps as never), className)} {...forwardedProps} />;
  };

  StyledComponent.displayName = `Styled(${typeof Component === 'string' ? Component : ((Component as { displayName?: string; name?: string }).displayName ?? (Component as { name?: string }).name)})`;

  return StyledComponent;
};

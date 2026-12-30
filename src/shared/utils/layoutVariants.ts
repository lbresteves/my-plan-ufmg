import { cva, type VariantProps } from 'class-variance-authority';

/**
 * Layout props shared by ViewContent and Pressable.
 * Classes are written out in full: Tailwind only generates classes it finds in the code.
 */
export const layoutVariants = cva('flex', {
  variants: {
    flexRow: { true: 'flex-row', false: 'flex-col' },
    centerX: { true: '' },
    centerY: { true: '' },
    fit: { true: 'flex-1' },
    wrap: { true: 'flex-wrap' },
    justify: {
      start: 'justify-start',
      center: 'justify-center',
      end: 'justify-end',
      between: 'justify-between',
    },
    gap: { 0: 'gap-0', 1: 'gap-1', 2: 'gap-2', 3: 'gap-3', 4: 'gap-4', 6: 'gap-6', 8: 'gap-8', 12: 'gap-12' },
    padding: { 0: 'p-0', 1: 'p-1', 2: 'p-2', 3: 'p-3', 4: 'p-4', 6: 'p-6', 8: 'p-8', 12: 'p-12' },
  },
  // In a row, centerY aligns the cross axis; in a column, centerX does
  compoundVariants: [
    { flexRow: true, centerX: true, class: 'justify-center' },
    { flexRow: true, centerY: true, class: 'items-center' },
    { flexRow: false, centerX: true, class: 'items-center' },
    { flexRow: false, centerY: true, class: 'justify-center' },
  ],
  defaultVariants: { flexRow: false },
});

export type TLayoutProps = VariantProps<typeof layoutVariants>;

const LAYOUT_KEYS = ['flexRow', 'centerX', 'centerY', 'fit', 'wrap', 'justify', 'gap', 'padding'] as const;

/** Splits layout props from the rest, so they never reach the DOM. */
export const splitLayoutProps = <P extends TLayoutProps>(props: P) => {
  const layout: TLayoutProps = {};
  const rest: Record<string, unknown> = {};

  Object.entries(props).forEach(([key, value]) => {
    if ((LAYOUT_KEYS as readonly string[]).includes(key)) (layout as Record<string, unknown>)[key] = value;
    else rest[key] = value;
  });

  return { layout, rest: rest as Omit<P, keyof TLayoutProps> };
};

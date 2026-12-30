import type { KeyboardEvent } from 'react';

/**
 * Makes a draggable box act like a button. Firefox does not drag a real <button>,
 * and the card also has another button inside it.
 */
export const toPressProps = (onPress: () => void) => ({
  role: 'button',
  tabIndex: 0,
  onClick: onPress,
  onKeyDown: (event: KeyboardEvent) => {
    if (event.target !== event.currentTarget || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    onPress();
  },
});

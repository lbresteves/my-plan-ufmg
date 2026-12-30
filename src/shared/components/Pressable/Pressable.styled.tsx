import { styled } from '../../utils/styled';

export const PressableButton = styled(
  'button',
  'focus-visible:ring-ring cursor-pointer text-left outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50',
);

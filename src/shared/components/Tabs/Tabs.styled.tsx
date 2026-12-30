import { styled } from '../../utils/styled';
import { Pressable } from '../Pressable/Pressable';
import { ViewContent } from '../ViewContent/ViewContent';

export const TabsContainer = styled(ViewContent, 'bg-muted w-fit rounded-md p-1');

export const TabButton = styled(Pressable, 'rounded-sm px-4 py-1.5 text-sm font-medium transition-colors', {
  variants: {
    isActive: {
      true: 'bg-card text-foreground shadow-sm',
      false: 'text-muted-foreground hover:text-foreground',
    },
  },
});

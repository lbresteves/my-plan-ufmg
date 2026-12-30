import { NavLink } from 'react-router';
import { ViewContent } from '@shared/components';
import { styled } from '@shared/utils';

export const PageContainer = styled(ViewContent, 'mx-auto min-h-screen max-w-screen-2xl px-6 pb-10');
export const PageHeader = styled(ViewContent, 'py-4');
export const Logo = styled('img', 'size-8');

export const NavItem = styled(
  NavLink,
  'text-muted-foreground hover:bg-accent hover:text-foreground aria-[current=page]:bg-foreground aria-[current=page]:text-background focus-visible:ring-ring rounded-full px-4 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-2',
);

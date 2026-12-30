import { Undo2 } from 'lucide-react';
import { Outlet } from 'react-router';
import { useCourseColors, useCourseStore } from '@features/Course';
import { PLAN_PATHS } from '@features/Plan';
import { PROGRESS_PATHS } from '@features/Progress';
import { SCHEDULE_PATHS } from '@features/Schedule';
import { SETTINGS_PATHS } from '@features/Settings';
import { Button, Typography, ViewContent } from '@shared/components';
import { Logo, NavItem, PageContainer, PageHeader } from './styles/AppLayout.styled';

const NAV_ITEMS = [
  { to: PLAN_PATHS.plan, label: 'Plano' },
  { to: SCHEDULE_PATHS.schedule, label: 'Montar horário' },
  { to: PROGRESS_PATHS.progress, label: 'Progresso' },
  { to: SETTINGS_PATHS.settings, label: 'Configurações' },
];

export const AppLayout = () => {
  useCourseColors();
  const undo = useCourseStore((state) => state.undo);
  const canUndo = useCourseStore((state) => state.history.length > 0);

  return (
    <PageContainer>
      <PageHeader as="header" flexRow wrap centerY justify="between" gap={4}>
        <ViewContent flexRow centerY gap={2}>
          <Logo src="/logo.svg" alt="" />
          <Typography variant="subtitle" as="span">
            my-plan
          </Typography>
        </ViewContent>
        <ViewContent as="nav" flexRow wrap gap={1}>
          {NAV_ITEMS.map((item) => (
            <NavItem key={item.to} to={item.to} end>
              {item.label}
            </NavItem>
          ))}
        </ViewContent>
        <Button variant="outline" disabled={!canUndo} onClick={undo}>
          <Undo2 /> Desfazer
        </Button>
      </PageHeader>
      <main>
        <Outlet />
      </main>
    </PageContainer>
  );
};

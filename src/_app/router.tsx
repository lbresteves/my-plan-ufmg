import { createBrowserRouter, Navigate } from 'react-router';
import { PLAN_PATHS, PlanScreen } from '@features/Plan';
import { PROGRESS_PATHS, ProgressScreen } from '@features/Progress';
import { SCHEDULE_PATHS, ScheduleScreen } from '@features/Schedule';
import { SETTINGS_PATHS, SettingsScreen } from '@features/Settings';
import { AppLayout } from './layout/AppLayout';

export const router = createBrowserRouter([
  {
    Component: AppLayout,
    children: [
      { path: PLAN_PATHS.plan, Component: PlanScreen },
      { path: SCHEDULE_PATHS.schedule, Component: ScheduleScreen },
      { path: PROGRESS_PATHS.progress, Component: ProgressScreen },
      { path: SETTINGS_PATHS.settings, Component: SettingsScreen },
    ],
  },
  { path: '*', element: <Navigate to={PLAN_PATHS.plan} replace /> },
]);

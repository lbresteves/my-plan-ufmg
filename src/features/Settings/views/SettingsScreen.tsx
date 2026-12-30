import { useState } from 'react';
import { Tabs, Typography, ViewContent } from '@shared/components';
import { SETTINGS_TABS, type TSettingsTab } from '../utils/constants';
import { SettingsTabAppearance } from './SettingsTabAppearance';
import { SettingsTabCourse } from './SettingsTabCourse';
import { SettingsTabData } from './SettingsTabData';
import { SettingsTabGroups } from './SettingsTabGroups';
import { SettingsTabSubjects } from './SettingsTabSubjects';
import { SettingsTabTrails } from './SettingsTabTrails';

const TAB_CONTENT = {
  course: SettingsTabCourse,
  groups: SettingsTabGroups,
  subjects: SettingsTabSubjects,
  trails: SettingsTabTrails,
  appearance: SettingsTabAppearance,
  data: SettingsTabData,
};

export const SettingsScreen = () => {
  const [tab, setTab] = useState<TSettingsTab>('course');
  const Content = TAB_CONTENT[tab];

  return (
    <ViewContent gap={4}>
      <Typography variant="title">Configurações</Typography>
      <Tabs label="Seções" tabs={SETTINGS_TABS} value={tab} onChange={setTab} />
      <Content />
    </ViewContent>
  );
};

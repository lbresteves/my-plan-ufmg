import type { IPreferences } from '@features/Course';

export const SETTINGS_PATHS = { settings: '/configuracoes' } as const;

export type TSettingsTab = 'course' | 'groups' | 'subjects' | 'trails' | 'appearance' | 'data';

export const SETTINGS_TABS: readonly { value: TSettingsTab; label: string }[] = [
  { value: 'course', label: 'Curso' },
  { value: 'groups', label: 'Grupos' },
  { value: 'subjects', label: 'Matérias' },
  { value: 'trails', label: 'Trilhas' },
  { value: 'appearance', label: 'Notas e cores' },
  { value: 'data', label: 'Dados' },
];

export const COLOR_LABEL: Record<keyof IPreferences['colors'], string> = {
  required: 'Obrigatória',
  elective: 'Optativa',
  extra: 'Horas extras',
  humanities: 'Humanidades',
  extracurricular: 'Extracurricular',
  high: 'Nota alta',
  passed: 'Aprovada',
  failed: 'Reprovada',
  exempt: 'Dispensada',
  planned: 'Planejada',
};

export const KIND_COLORS = ['required', 'elective', 'extra', 'humanities', 'extracurricular'] as const;
export const TONE_COLORS = ['high', 'passed', 'failed', 'exempt', 'planned'] as const;

import type { IPreferences, TDay, TKind, TSectionKind, TStatus } from '../types/course';

export const DAYS: readonly TDay[] = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

export const KIND_LABEL: Record<TKind | 'extracurricular', string> = {
  required: 'Obrigatória',
  elective: 'Optativa',
  extra: 'Horas extras',
  humanities: 'Humanidades',
  extracurricular: 'Extracurricular',
};

export const STATUS_LABEL: Record<TStatus, string> = {
  passed: 'Aprovada',
  failed: 'Reprovada',
  exempt: 'Dispensada',
  withdrawn: 'Trancada',
  ongoing: 'Cursando',
  planned: 'Planejada',
};

export const SECTION_KIND_LABEL: Record<TSectionKind, string> = {
  theory: 'Teórica',
  practice: 'Prática',
  mixed: 'Teórico-prática',
};

export const DEFAULT_PREFERENCES: IPreferences = {
  highGrade: 80,
  areArrowsAlwaysVisible: true,
  colors: {
    required: '#c8102e',
    elective: '#1b5a8c',
    extra: '#dba400',
    humanities: '#7a4ba8',
    extracurricular: '#8c8787',
    high: '#e2f5e8',
    passed: '#aedabd',
    failed: '#f9cfa4',
    exempt: '#e9e7e7',
    planned: '#ffffff',
  },
};

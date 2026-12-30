export const SCHEDULE_PATHS = { schedule: '/horario' } as const;

export type TCatalogScope = 'plan' | 'all';

export const CATALOG_SCOPES: readonly { value: TCatalogScope; label: string }[] = [
  { value: 'plan', label: 'Do meu plano' },
  { value: 'all', label: 'Todas' },
];

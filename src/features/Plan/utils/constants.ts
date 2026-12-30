import type { TPlanTab, TPlanView } from '../types/plan';

export const PLAN_PATHS = { plan: '/' } as const;

export const PLAN_TABS: readonly { value: TPlanTab; label: string }[] = [
  { value: 'mine', label: 'Meu plano' },
  { value: 'ideal', label: 'Grade ideal' },
];

export const PLAN_VIEWS: readonly { value: TPlanView; label: string }[] = [
  { value: 'map', label: 'Mapa' },
  { value: 'list', label: 'Lista' },
];

export const PLAN_DESCRIPTION: Record<TPlanTab, string> = {
  mine: 'Clique numa matéria para ver o caminho dela. Arraste as planejadas para trocar de semestre.',
  ideal: 'O que a regulamentação do curso sugere para quem segue em dia. Em verde, o que já foi feito ou dispensado.',
};

/** Clicks inside these keep the card selected. */
export const KEEP_SELECTION = '[data-keep-selection], [data-slot^="dialog"]';

import type { TKind } from '@features/Course';

export type TTone = 'high' | 'passed' | 'failed' | 'exempt' | 'withdrawn' | 'planned';
export type TPlanTab = 'mine' | 'ideal';
export type TPlanView = 'map' | 'list';

export interface IPlanCard {
  key: string;
  /** null: hours of a group with no specific subject, in the ideal plan */
  code: string | null;
  name: string;
  hours: number;
  kind: TKind | 'extracurricular';
  /** Only when the group is not obvious from the color */
  groupName: string | null;
  tone: TTone;
  /** Grade or situation */
  result: string | null;
  warnings: string[];
  /** Set only on the cards that can be moved and taken out of the plan */
  editableRecordId: string | null;
}

export interface IPlanRow {
  key: string;
  title: string;
  subtitle: string;
  badge: string | null;
  cards: IPlanCard[];
  hours: number;
  average: number | null;
  progressText: string;
  warnings: string[];
  canAdd: boolean;
}

export interface IPlanEdge {
  id: string;
  from: string;
  to: string;
  fromCode: string;
  toCode: string;
  isBroken: boolean;
}

export type TPlanDialog =
  | { type: 'details'; code: string }
  | { type: 'add'; semester: string }
  | { type: 'subject'; code: string }
  | { type: 'create'; semester: string }
  | null;

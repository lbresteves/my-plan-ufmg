import type { IMeeting, IOffering, ISubject } from '@features/Course';

export interface IBlock {
  id: string;
  offering: IOffering;
  meeting: IMeeting;
  isConflict: boolean;
  /** Being dragged: shows where it would land */
  isPreview: boolean;
  /** Overlapping blocks share the width of the day */
  lane: number;
  laneCount: number;
}

export interface IConflict {
  id: string;
  text: string;
}

export interface ICatalogItem {
  code: string;
  subject: ISubject | undefined;
  offerings: IOffering[];
  missing: string[];
}

import type { IPreferences, IRecord } from '@features/Course';
import type { TTone } from '../types/plan';

/** `grade` may come from the older subject that gave an exemption. */
export const toneOf = ({ status }: IRecord, grade: number | null, { highGrade }: IPreferences): TTone => {
  if (status === 'ongoing') return 'planned';
  if (status === 'passed' || (status === 'exempt' && grade !== null)) {
    return grade !== null && grade >= highGrade ? 'high' : 'passed';
  }
  return status;
};

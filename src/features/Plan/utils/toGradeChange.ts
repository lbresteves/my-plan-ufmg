import type { IRecord } from '@features/Course';

/** Typing a grade also settles the situation: passed or failed. Returns null when nothing changed. */
export const toGradeChange = (record: IRecord, text: string, passingGrade: number): Partial<IRecord> | null => {
  const grade = text === '' ? null : Math.min(100, Number(text));
  if (grade === record.grade) return null;
  if (grade === null || record.status === 'exempt' || record.status === 'withdrawn') return { grade };
  return { grade, status: grade >= passingGrade ? 'passed' : 'failed' };
};

import type { ICourseData, IGroup, IRecord, ISubject } from '../types/course';
import { isOpen } from './semesters';

type TProgressSource = Pick<ICourseData, 'course' | 'groups'>;

export interface IGroupProgress {
  group: IGroup;
  /** Hours that count, up to the group's limit */
  hours: number;
  /** Hours above the limit, that do not count */
  excess: number;
}

export const isEarned = (record: IRecord) => record.status === 'passed' || record.status === 'exempt';

export const toSubjectMap = (subjects: ISubject[]) => new Map(subjects.map((subject) => [subject.code, subject]));

/** Subjects of the records, once each: only the repeatable ones count again. */
export const toCountedSubjects = (records: IRecord[], subjects: Map<string, ISubject>) => {
  const seen = new Set<string>();
  return records.flatMap((record) => {
    const subject = subjects.get(record.code);
    if (!subject || (seen.has(subject.code) && !subject.isRepeatable)) return [];
    seen.add(subject.code);
    return [subject];
  });
};

/** Hours of a list, with each group's limit and the limits that some groups share. */
export const getProgress = (
  items: { groupId: string | null; hours: number }[],
  { course, groups }: TProgressSource,
) => {
  const byGroup: IGroupProgress[] = groups.map((group) => {
    const taken = items.filter((item) => item.groupId === group.id).reduce((sum, item) => sum + item.hours, 0);
    const hours = Math.min(taken, group.maxHours);
    return { group, hours, excess: taken - hours };
  });

  const sharedExcess = course.sharedLimits.reduce((excess, limit) => {
    const hours = byGroup.filter(({ group }) => limit.groupIds.includes(group.id)).reduce((sum, g) => sum + g.hours, 0);
    return excess + Math.max(0, hours - limit.hours);
  }, 0);

  const hours = byGroup.reduce((sum, group) => sum + group.hours, 0) - sharedExcess;
  return { byGroup, hours, sharedExcess, percent: (hours / course.totalHours) * 100 };
};

/** Progress at the end of a semester, counting what is done and, optionally, what is planned. */
export const getRecordsProgress = (
  data: ICourseData,
  subjects: Map<string, ISubject>,
  { until, hasPlanned }: { until?: string; hasPlanned: boolean },
) => {
  const counted = data.records.filter(
    (record) => (!until || record.semester <= until) && (isEarned(record) || (hasPlanned && isOpen(record))),
  );
  return getProgress(toCountedSubjects(counted, subjects), data);
};

/** Average weighted by hours. Failed ones count; exempt, withdrawn and extracurricular do not. */
export const getAverage = (records: IRecord[], subjects: Map<string, ISubject>) => {
  const graded = records.flatMap((record) => {
    const subject = subjects.get(record.code);
    const isCounted = record.status === 'passed' || record.status === 'failed';
    const isExtracurricular = !subject?.groupId && !record.equivalentTo;
    if (!subject || !isCounted || isExtracurricular || record.grade === null) return [];
    return [{ hours: subject.hours, grade: record.grade }];
  });
  const hours = graded.reduce((sum, item) => sum + item.hours, 0);
  return hours ? graded.reduce((sum, item) => sum + item.grade * item.hours, 0) / hours : null;
};

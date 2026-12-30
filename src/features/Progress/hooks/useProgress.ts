import { useMemo } from 'react';
import {
  getAverage,
  getRecordsProgress,
  isEarned,
  isOpen,
  toCountedSubjects,
  useCourseData,
  useSubjectMap,
  type ISubject,
} from '@features/Course';

const sumExtension = (subjects: ISubject[]) =>
  subjects.filter((subject) => subject.isExtension).reduce((sum, subject) => sum + subject.hours, 0);

const sumHours = (subjects: ISubject[]) => subjects.reduce((sum, subject) => sum + subject.hours, 0);

export const useProgress = () => {
  const data = useCourseData();
  const subjects = useSubjectMap();

  return useMemo(() => {
    const done = getRecordsProgress(data, subjects, { hasPlanned: false });
    const withPlan = getRecordsProgress(data, subjects, { hasPlanned: true });
    const doneSubjects = toCountedSubjects(data.records.filter(isEarned), subjects);
    const allSubjects = toCountedSubjects(
      data.records.filter((record) => isEarned(record) || isOpen(record)),
      subjects,
    );

    return {
      course: data.course,
      done,
      withPlan,
      average: getAverage(data.records, subjects),
      extension: { done: sumExtension(doneSubjects), withPlan: sumExtension(allSubjects) },
      groups: withPlan.byGroup.map(({ group, hours, excess }, index) => ({
        group,
        done: done.byGroup[index]?.hours ?? 0,
        planned: hours - (done.byGroup[index]?.hours ?? 0),
        excess,
      })),
      sharedLimits: data.course.sharedLimits.map((limit) => {
        const sum = ({ byGroup }: typeof done) =>
          byGroup
            .filter(({ group }) => limit.groupIds.includes(group.id))
            .reduce((total, item) => total + item.hours, 0);
        return {
          names: data.groups.filter((group) => limit.groupIds.includes(group.id)).map((group) => group.name),
          hours: limit.hours,
          done: sum(done),
          planned: sum(withPlan) - sum(done),
        };
      }),
      trails: data.trails.map((trail) => ({
        trail,
        done: sumHours(doneSubjects.filter((subject) => trail.codes.includes(subject.code))),
        withPlan: sumHours(allSubjects.filter((subject) => trail.codes.includes(subject.code))),
        total: sumHours(trail.codes.flatMap((code) => subjects.get(code) ?? [])),
      })),
    };
  }, [data, subjects]);
};

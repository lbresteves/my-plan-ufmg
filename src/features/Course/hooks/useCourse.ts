import { useMemo } from 'react';
import { useCourseStore } from '../store/courseStore';
import type { ISubject } from '../types/course';
import { toSubjectMap } from '../utils/progress';

export const useCourseData = () => useCourseStore((state) => state.data);

export const useSubjectMap = () => {
  const subjects = useCourseStore((state) => state.data.subjects);
  return useMemo(() => toSubjectMap(subjects), [subjects]);
};

/** Kind and group name of a subject, for the color and the label of its card. */
export const useSubjectGroup = () => {
  const groups = useCourseStore((state) => state.data.groups);
  return useMemo(() => {
    const byId = new Map(groups.map((group) => [group.id, group]));
    return (subject: Pick<ISubject, 'groupId'> | undefined) => {
      const group = byId.get(subject?.groupId ?? '');
      return { group, kind: group?.kind ?? ('extracurricular' as const) };
    };
  }, [groups]);
};

import { useMemo, useState } from 'react';
import {
  getMissingPrerequisites,
  isEarned,
  isOnDays,
  isOpen,
  useCourseData,
  type IOffering,
  type TDay,
} from '@features/Course';
import { matchesSearch } from '@shared/utils';

interface IFilters {
  search: string;
  groupId: string;
  trailId: string;
  isOfferedOnly: boolean;
  days: TDay[];
}

const NO_FILTERS: IFilters = { search: '', groupId: '', trailId: '', isOfferedOnly: false, days: [] };

export const useSubjectSearch = (semester: string) => {
  const { subjects, records, trails, offerings } = useCourseData();
  const [filters, setFilters] = useState(NO_FILTERS);

  const offered = useMemo(() => {
    const byCode = new Map<string, IOffering[]>();
    offerings
      .filter((item) => item.semester === semester)
      .forEach((item) => byCode.set(item.code, [...(byCode.get(item.code) ?? []), item]));
    return byCode;
  }, [offerings, semester]);
  const hasOfferings = offered.size > 0;

  const results = useMemo(() => {
    const taken = new Set(records.filter((item) => isEarned(item) || isOpen(item)).map((item) => item.code));
    // The days only make sense where there are sections to look at
    const days = hasOfferings ? filters.days : [];
    const getSections = (code: string) => (offered.get(code) ?? []).filter((item) => isOnDays(item, days));
    const trail = trails.find((item) => item.id === filters.trailId);

    return subjects
      .filter(
        (subject) =>
          matchesSearch(filters.search, subject.code, subject.name) &&
          (!filters.groupId || subject.groupId === filters.groupId) &&
          (!trail || trail.codes.includes(subject.code)) &&
          (!filters.isOfferedOnly || !hasOfferings || offered.has(subject.code)) &&
          (!days.length || getSections(subject.code).length > 0),
      )
      .map((subject) => ({
        subject,
        missing: getMissingPrerequisites(subject, records, semester),
        sections: days.length ? getSections(subject.code) : [],
        isInPlan: taken.has(subject.code) && !subject.isRepeatable,
      }))
      .sort((a, b) => Number(a.isInPlan) - Number(b.isInPlan));
  }, [subjects, records, trails, offered, hasOfferings, semester, filters]);

  return {
    filters,
    setFilter: (change: Partial<IFilters>) => setFilters((current) => ({ ...current, ...change })),
    results,
    hasOfferings,
  };
};

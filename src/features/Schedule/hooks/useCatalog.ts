import { useMemo, useState } from 'react';
import {
  getMissingPrerequisites,
  isEarned,
  isOnDays,
  useCourseData,
  useSubjectMap,
  type IOffering,
  type TDay,
} from '@features/Course';
import { matchesSearch } from '@shared/utils';
import type { ICatalogItem } from '../types/schedule';
import type { TCatalogScope } from '../utils/constants';
import { hasConflict, isSameChoice } from '../utils/timetable';

interface IFilters {
  scope: TCatalogScope;
  search: string;
  groupId: string;
  days: TDay[];
  isFittingOnly: boolean;
}

const NO_FILTERS: IFilters = { scope: 'plan', search: '', groupId: '', days: [], isFittingOnly: false };

interface ICatalogSource {
  semester: string;
  available: IOffering[];
  chosen: IOffering[];
  planned: Set<string>;
}

/** Offered subjects with their sections, filtered. */
export const useCatalog = ({ semester, available, chosen, planned }: ICatalogSource) => {
  const { records } = useCourseData();
  const subjects = useSubjectMap();
  const [filters, setFilters] = useState(NO_FILTERS);

  const items = useMemo(() => {
    const done = new Set(records.filter(isEarned).map((record) => record.code));
    const byCode = new Map<string, IOffering[]>();
    available.forEach((offering) => {
      const subject = subjects.get(offering.code);
      const isFitting = !chosen.some((item) => !isSameChoice(item, offering) && hasConflict(item, offering));
      const isAddable = !done.has(offering.code) || !!subject?.isRepeatable;
      const isShown =
        (planned.has(offering.code) || (filters.scope === 'all' && isAddable)) &&
        isOnDays(offering, filters.days) &&
        (!filters.groupId || subject?.groupId === filters.groupId) &&
        (!filters.isFittingOnly || isFitting) &&
        matchesSearch(filters.search, offering.code, subject?.name ?? '', offering.topic);
      if (isShown) byCode.set(offering.code, [...(byCode.get(offering.code) ?? []), offering]);
    });

    return [...byCode].map(([code, offerings]): ICatalogItem => {
      const subject = subjects.get(code);
      const missing = subject ? getMissingPrerequisites(subject, records, semester) : [];
      return { code, offerings, subject, missing };
    });
  }, [semester, available, chosen, planned, records, subjects, filters]);

  return {
    items,
    filters,
    setFilter: (change: Partial<IFilters>) => setFilters((current) => ({ ...current, ...change })),
  };
};
